#!/usr/bin/env node
'use strict';

// node tests/hero-check.cjs [游戏 HTML 路径]
// 直接采样发布页中实战和展厅的两套角色实例，检查模型空间里的姿态。
// 展厅按钮交互、材质和屏幕上的遮挡仍需用浏览器检查。
const assert = require('node:assert/strict');
const { T, rc6Catalog, rc6GeoFor, slHeroModel, slHeroPlay, BM } = require('./smoke.cjs').loadGame();
const material = { uniforms: { skin: { value: 0 } } };

function checkHero(field) {
  const hero = slHeroModel(T, field);
  const { parts, item } = hero, body = Object.values(parts);
  const mode = field ? '第三人称' : '展厅预览';
  let tag = mode, samples = 0, maxStep = 0;
  const point = (key, x, y, z = 0) => new T.Vector3(x, y, z).applyMatrix4(parts[key].matrixWorld);
  const pelvis = () => point('waist', 0, 403);
  // 固定时间后，返回同一状态应恢复每个关节，不能依赖上一帧的变换。
  const snapshot = () => [...body, ...(item.visible ? [item] : [])].map(m => m.matrixWorld.clone());
  function restored(before, label) {
    const now = snapshot();
    assert.equal(now.length, before.length, tag + ' ' + label + ' 显隐异常');
    now.forEach((m, i) => {
      assert(m.elements.every((v, j) => Math.abs(v - before[i].elements[j]) < 1e-5),
        tag + ' ' + label + ' 未回位 ' + (body[i] || item).name);
    });
  }
  function sample(state = {}) {
    hero.pose({ combat: 1, ...state });
    hero.root.updateMatrixWorld(true);
    samples++;
    for (const mesh of [...body, item, hero.cell]) {
      if (!mesh.visible) continue;
      const m = mesh.matrixWorld;
      assert(m.elements.every(Number.isFinite) && m.determinant() > 0,
        tag + ' 变换异常 ' + mesh.name + ' 帧 ' + samples);
    }
    for (const s of [-1, 1]) {
      const side = s < 0 ? 'R' : 'L';
      // 前臂末端和手套袖口各自从绑定姿势变换到场景空间。
      const wrist = point('fore' + side, 141 * s, 415);
      const cuff = s < 0 ? point('handR', -26, 0, 3) : point('handL', -12, -18, -4);
      assert(wrist.distanceTo(cuff) < .5, tag + ' 手腕脱节 ' + side + ' 帧 ' + samples);
      if (field) {
        const ankle = point('shin' + side, 82 * s, 82);
        const boot = point('boot' + side, 82 * s, 82);
        assert(ankle.distanceTo(boot) < .5 && boot.y >= 81.99,
          tag + ' 脚踝脱节或穿地 ' + side + ' 帧 ' + samples);
      }
    }
  }

  function checkCycle(entry) {
    // 对照游戏的两条时钟（单位为秒）。不能用同一个百分比区间代替两种时长。
    const [duration, start, end] = entry.type === 'pistol' ? [1.5, .18, 1.13] : [2.24, .4, 1.44];
    assert.equal(hero.reloadDuration, duration, tag + ' 动作时长与游戏时钟不符');
    const { art, flex, carry } = hero.motion;
    assert.equal(item.material.uniforms.slCarry.value, carry, tag + ' 缺少活动网格变换');
    assert.equal(parts.handL.material.uniforms.slFlex.value, flex, tag + ' 缺少手指动画');
    const identity = new T.Matrix4();
    sample();
    const rest = snapshot(), left = parts.handL.position.clone(), right = parts.handR.position.clone();
    const head = parts.head.quaternion.clone(), chest = parts.chest.quaternion.clone();
    const prev = left.clone(), prevQ = parts.handL.quaternion.clone();
    let reach;
    // 一轮动作等分为 120 帧。角色约高 820 单位，阈值留出不同配装与曲线的变化空间。
    for (let i = 1; i <= 120; i++) {
      sample({ reload: i / 120, reloadWeight: 1 });
      const t = i / 120 * duration, held = t > start && t < end;
      assert.equal(hero.cell.visible, held, tag + ' 交接时机异常，帧 ' + i);
      if (held) {
        assert.equal(hero.cell.parent, parts.handL, tag + ' 交接节点未挂在左手');
        const contact = art.pivot.clone().applyMatrix4(carry).applyMatrix4(item.matrixWorld);
        assert(contact.distanceTo(point('handL', 0, 0)) < .01, tag + ' 活动网格偏离手掌，帧 ' + i);
      } else assert(carry.equals(identity), tag + ' 交接前后未复原网格');
      assert(flex.x >= 0 && flex.x <= 1 && flex.y >= 0 && flex.y <= 1, tag + ' 手指形变越界');
      assert(prevQ.angleTo(parts.handL.quaternion) < .2, tag + ' 手腕转角跳变，帧 ' + i);
      prevQ.copy(parts.handL.quaternion);
      const step = prev.distanceTo(parts.handL.position);
      assert(step < 40, tag + ' 换弹时左手跳变，帧 ' + i);
      maxStep = Math.max(maxStep, step);
      prev.copy(parts.handL.position);
      if (i === 20) assert(right.distanceTo(parts.handR.position) > 12, tag + ' 起势缺失');
      if (i === 50) {
        reach = prev.distanceTo(left);
        assert(reach > 130, tag + ' 左手动作幅度不足');
        assert(head.angleTo(parts.head.quaternion) > .08 &&
               chest.angleTo(parts.chest.quaternion) > .04, tag + ' 缺少头部或躯干联动');
      }
      if (i === 84) {
        const distance = prev.distanceTo(left);
        assert(distance > 20 && distance < reach * .7, tag + ' 缺少收手过渡');
      }
    }
    restored(rest, '动作结束');
    assert.equal(flex.length(), 0, tag + ' 动作结束手指未回位');
    for (const reload of [.18, .42, .7, .91]) {
      for (let i = 12; i >= 0; i--) {
        sample({ reload, reloadWeight: i / 12 });
        if (i < 12) assert(prev.distanceTo(parts.handL.position) < 55, tag + ' 中断时左手跳变');
        prev.copy(parts.handL.position);
      }
      restored(rest, '中断于 ' + reload);
      assert(!hero.cell.visible && carry.equals(identity) && flex.length() === 0,
        tag + ' 动作中断后网格或手指未复原');
    }
  }

  function checkMovement() {
    sample();
    const rest = snapshot(), y = pelvis().y, angle = parts.chest.quaternion.clone();
    sample({ land: 1 });
    assert(pelvis().y < y - 10, tag + ' 落地时重心未下沉');
    for (const key of ['turn', 'kick', 'hurt', 'swap']) {
      sample({ [key]: 1 });
      assert(angle.angleTo(parts.chest.quaternion) > .01, tag + ' 躯干缺少动作 ' + key);
    }
    // 连续扫过各移动方向和俯仰极值，覆盖腾空、落地、转身及动作混合。
    for (let i = 0; i < 120; i++) {
      const t = i / 120, a = t * Math.PI * 2;
      const run = .5 + .5 * Math.cos(4 * a);
      sample({
        time: 8 * t, phase: 9 * a, pitch: Math.sin(3 * a),
        walk: 1, strideX: Math.sin(a), strideZ: Math.cos(a), run, crouch: 1 - run,
        air: Math.max(0, Math.sin(4 * a)), land: Math.max(0, -Math.sin(4 * a)),
        turn: Math.sin(5 * a), kick: Math.abs(Math.sin(13 * a)), hurt: Math.abs(Math.sin(7 * a)),
        swap: Math.max(0, Math.sin(3 * a)), reload: t, reloadWeight: .5 + .5 * Math.cos(2 * a)
      });
    }
    sample();
    restored(rest, '移动与落地结束');
  }

  try {
    sample();
    const empty = snapshot();
    for (const entry of rc6Catalog) {
      tag = mode + ' ' + entry.key;
      const geo = rc6GeoFor(entry.key, entry.base.optic);
      hero.equip(geo, entry, material);
      assert(item.visible && item.geometry === geo, tag + ' 配装未显示');
      checkCycle(entry);
      if (field) checkMovement();
      sample({ reload: .42 });
      hero.equip(null, null, null);
      sample();
      assert(!item.visible && !hero.cell.visible, tag + ' 空手仍显示装备');
      restored(empty, '解除装备');
      sample({ reload: .42, reloadWeight: 1, kick: 1, swap: 1 });
      restored(empty, '空手收到过期动作');
    }
    console.log('通过   ' + mode + '，' + rc6Catalog.length + ' 套配装，' + samples +
      ' 帧姿态，换弹左手最大单帧位移 ' + maxStep.toFixed(2) + ' 个模型单位');
  } finally {
    hero.dispose();
  }
}

// 复用实战的时钟、事件与渲染入口，检查传给模型和着色器的数据。
function checkSession() {
  const camera = new T.PerspectiveCamera(74, 16 / 9, .015, 800);
  camera.position.y = 1.68;
  const entry = rc6Catalog[0], geometry = rc6GeoFor(entry.key, entry.base.optic);
  const state = {}, rig = { rc6entry: entry, blackTide: { geometry, material } };
  const player = { pos: new T.Vector3(), alive: true, onGround: true, yaw: 0, pitch: 0 };
  const n = {
    THREE: T, scene: new T.Scene(), camera, viewCamera: camera.clone(), events: BM(), player,
    game: { state: 'playing' }, level: { interiorBoxes: [] }, input: {},
    physics: { raycast() { return null; }, groundHeight() { return 0; } },
    weapon: { current: 'a', rigs: { a: rig }, debug: { S: state } },
    render: { sun: new T.DirectionalLight(), post: { wet: .95 }, frame() {} }
  };
  const ctrl = slHeroPlay(n);
  function tick(count = 1) {
    for (let i = 0; i < count; i++) {
      ctrl.prepare(1 / 60);
      n.render.frame(1 / 60);
      assert(ctrl.active, '第三人称动作测试意外退出');
    }
  }
  tick();
  const { parts, root, item } = ctrl.actor, uniforms = parts.chest.material.uniforms;
  const contacts = root.children.filter(c => c.material?.uniforms?.opacity);
  const proxy = root.children.find(c => c.isInstancedMesh && c.castShadow);
  const hand = parts.handL.position.clone(), offset = () => hand.distanceTo(parts.handL.position);
  const height = () => new T.Vector3(0, 403, 0).applyMatrix4(parts.waist.matrix).y;
  const idle = height();
  assert.equal(contacts.length, 2, '缺失脚底接触阴影');
  assert(proxy && proxy.instanceMatrix.array.every(Number.isFinite), '角色投影矩阵无效');
  const standing = proxy.instanceMatrix.array.slice();
  state.reload = { t: .84, T: 2 };
  tick();
  const reach = offset();
  assert(reach > 130, '换弹进度未驱动实战模型');
  assert(proxy.instanceMatrix.array.some((x, i) => Math.abs(x - standing[i]) > 10),
    '角色投影未跟随动作');
  n.game.state = 'paused';
  tick(10);
  assert(Math.abs(offset() - reach) < 1e-5, '暂停时动作仍在推进');
  n.game.state = 'playing';
  state.reload = null;
  tick();
  assert(offset() < reach && offset() > reach * .45, '中断动作未平滑回收');
  tick(15);
  assert(offset() < 15, '中断后未回到待机动作');
  player.onGround = false;
  tick(15);
  assert(contacts.every(c => !c.visible), '腾空仍有贴地阴影');
  player.onGround = true;
  n.events.emit('player:land', { speed: 7 });
  tick(4);
  assert(height() < idle - 20, '落地事件未驱动缓冲动作');
  tick(50);
  assert(Math.abs(height() - idle) < 5 && contacts.every(c => c.visible), '落地后未恢复站姿或脚影');
  const sky = uniforms.slSky.value.g;
  assert(uniforms.slWet.value > 0 && item.material.uniforms.slWet.value === uniforms.slWet.value,
    '户外潮湿效果未同步到角色和装备');
  const lamp = new T.PointLight(0xffccaa, 4, 5);
  lamp.userData.busy = true;
  lamp.position.set(.4, 1.25, 1);
  n.scene.add(lamp);
  tick();
  assert(uniforms.slGlow.value.r > 0, '附近动态光未影响角色');
  lamp.visible = false;
  n.level.interiorBoxes.push(new T.Box3(new T.Vector3(-2, 0, -2), new T.Vector3(2, 4, 2)));
  tick();
  assert(uniforms.slWet.value === 0 && uniforms.slGlow.value.r === 0 && uniforms.slSky.value.g < sky,
    '进入室内后光照或潮湿效果未恢复');
  ctrl.actor.dispose();
  console.log('通过   实战动作时序、暂停与中断、落地事件、动态投影、脚影及环境光参数');
}

checkHero(true);
checkHero(false);
checkSession();
