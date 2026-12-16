#!/usr/bin/env node
'use strict';

/*
 * SALTLINE RC25 离线冒烟测试，建议 Node.js 20 或以上，无需安装 npm 包。
 * node tests/smoke.cjs [游戏 HTML 路径] [--all]
 * 只运行自己信任的游戏文件。此脚本执行游戏的内联 JavaScript，不写入游戏或用户存档。
 * --all 会遍历每件装备的所有搭配。测试不依赖浏览器，不覆盖 WebGL 出图和真机触控。
 */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { performance } = require('node:perf_hooks');

const args = process.argv.slice(2);
const full = args.includes('--all');
const source = args.find(x => !x.startsWith('--')) ||
    path.join(__dirname, '..', 'dist', 'SALTLINE-Armory-RC25.html');

function eventTarget() {
  const listeners = new Map();
  return {
    style: {}, dataset: {}, children: [],
    setAttribute(k, v) { this[k] = String(v); },
    appendChild(el) { this.children.push(el); return el; },
    addEventListener(k, fn) {
      if (!listeners.has(k)) listeners.set(k, new Set());
      listeners.get(k).add(fn);
    },
    removeEventListener(k, fn) { listeners.get(k)?.delete(fn); },
    send(k, extra = {}) {
      const ev = { target: this, preventDefault() {}, stopPropagation() {}, ...extra };
      for (const fn of listeners.get(k) || []) fn(ev);
    }
  };
}

// 仅在内存里把最后的浏览器启动语句改为测试入口。其余代码和资源按发布页实际内容加载。
function loadGame({checkMeshes=false}={}) {
  const html = fs.readFileSync(source, 'utf8');
  const js = Array.from(html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/ig),
      m => m[1]).find(code => code.includes('function slHeroPlay('));
  assert(js, '找不到内联游戏脚本');
  const pos = js.lastIndexOf('cL().catch');
  assert(pos > 0, '找不到启动入口，若重命名过函数，请同步更新测试');
  const ui = eventTarget();
  const storage = new Map();
  const ctx = {
    ...eventTarget(), console, performance, atob, btoa, TextEncoder, TextDecoder,
    setInterval() {}, setTimeout() {},
    AbortController, AbortSignal, URL, URLSearchParams, innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1,
    screen: { width: 1280, height: 720 }, location: { search: '', hash: '' },
    navigator: { userAgent: 'SALTLINE-QA', maxTouchPoints: 0 },
    document: {
      ...eventTarget(), head: eventTarget(), body: eventTarget(), documentElement: eventTarget(),
      getElementById: id => id === 'ui' ? ui : eventTarget(),
      createElement: eventTarget, createElementNS: eventTarget
    },
    localStorage: {
      getItem: k => storage.get(k) ?? null,
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: k => storage.delete(k)
    }
  };
  ctx.window = ctx.self = ctx;
  const probe = `globalThis.testAPI = {
    ${checkMeshes?'meshTables:[BTGame.r10Parts,sl12Blocks,slRoleBlocks],readMesh:BTGame.slReadMesh,':''}
    T:ut, rc6Catalog, rc6GeoFor, rc6Clean, slHeroModel, slHeroPlay, v_, fv, Pg, UM, su, BM, Sr, gE, pT, slThumbLayout, audioSample:K6,
    ...(typeof slCrewTruckPath === 'undefined' ? {} : { slCrewTruckPath,slSwitchScenario,slCrewCold,slCrewAI,slCrewSpawn }),
    ...(typeof slPortEntry === 'undefined' ? {} : { slPortEntry,slPortPatrol }),
    ...(typeof slHeroRoster === 'undefined' ? {} : { slHeroRoster, slHeroSelected, slHeroSelect }),
    ...(typeof slMobileDisplay === 'undefined' ? {} : { slMobileDisplay })
  };})();`;
  const key = Object.keys(ctx);
  const code = js.slice(0,pos);
  const script = Function('globalThis', ...key, (checkMeshes ?
      code.replace('return {slReadMesh,getGeo,','return {slReadMesh,r10Parts,getGeo,') : code) + probe);
  script(ctx, ...key.map(k => ctx[k]));
  return { ...ctx.testAPI, ctx, storage };
}

function checkGeometry(g, tag, attrs) {
  const n = g.attributes.position.count;
  assert(n > 0 && g.index?.count > 0 && g.index.count % 3 === 0, tag + ' 三角网格为空或不完整');
  for (const name of attrs) {
    const a = g.attributes[name];
    assert(a && a.count === n, tag + ' 属性条数不一致 ' + name);
    const data = a.array;
    if (data instanceof Float32Array || data instanceof Float64Array) {
      for (let i = 0; i < data.length; i++) {
        if (!Number.isFinite(data[i])) assert.fail(tag + ' 顶点属性存在无效数值 ' + name);
      }
    }
  }
  const indices = g.index.array;
  for (let i = 0; i < indices.length; i++) {
    if (indices[i] >= n || indices[i] < 0) assert.fail(tag + ' 索引越界 ' + i);
  }
  g.computeBoundingBox();
  assert(!g.boundingBox.isEmpty(), tag + ' 包围盒为空');
}

function checkSaves({ rc6Clean, rc6Catalog }) {
  const keys = new Set(rc6Catalog.map(e => e.key));
  assert.equal(keys.size, rc6Catalog.length, '展品 ID 重复');
  assert.equal(keys.size, 27, 'RC12 目录数量不符');
  const broken = { ids: ['fx6', 'fx6', 'unknown', null], gear: 'invalid',
    tune: { unknown: {}, fx6: { finish: 999, optic: -1 } } };
  const clean = rc6Clean(broken);
  assert.equal(new Set(clean.ids).size, 5);
  assert(clean.ids.every(x => keys.has(x)));
  assert.equal(clean.ids[0], 'fx6');
  assert.equal(clean.gear, 'auto');
  assert(!Object.hasOwn(clean.tune, 'unknown'));
  assert.deepEqual(rc6Clean(JSON.parse(JSON.stringify(clean))), clean);
  console.log('通过   出战槽位与异常存档修复');
}

function checkStride(T, hero) {
  const boot = (s) => new T.Vector3(82*s,82,0)
    .applyMatrix4(hero.parts[s===1?'bootL':'bootR'].matrixWorld);
  let count=0;
  for (let i=0;i<8;i++) {
    const angle=i*Math.PI/4, strideX=Math.sin(angle), strideZ=Math.cos(angle);
    for(const [crouch,run,air] of [[0,0,0],[0,1,0],[1,0,0],[0,0,1]]) {
      const samples=[];
      for(let j=0;j<32;j++) {
        hero.pose({combat:1,walk:1,phase:Math.PI*j/16,strideX,strideZ,crouch,run,air});
        hero.root.updateMatrixWorld(true);
        const left=boot(1),right=boot(-1);
        assert(left.x-right.x >= 77.99,'移动中脚踝交叉');
        assert(Math.min(left.y,right.y)>=81.99,'脚踝低于地面站姿');
        if(!air)assert(Math.abs(Math.min(left.y,right.y)-82)<.01,'移动时双脚同时离地');
        samples.push(left);count++;
      }
      const delta=samples[8].clone().sub(samples[24]);
      if(!air)assert(delta.x*strideX+delta.z*strideZ>60,'迈步方向与速度不符');
      else assert(delta.length()<.01,'腾空时仍在踏步');
    }
  }
  console.log('通过   八向移动、冲刺、蹲姿和腾空，共 '+count+' 次步态检查');
}

function checkModels({ T, rc6Catalog, rc6GeoFor, slHeroModel }) {
  const hero = slHeroModel(T);
  const parts = Object.values(hero.parts);
  assert.equal(parts.length, 16, '主角分组数量不符');
  let tris = 0;
  for (const part of parts) {
    checkGeometry(part.geometry, part.name, ['position', 'normal', 'tint', 'coat']);
    tris += part.geometry.index.count / 3;
  }
  console.log('通过   主角 ' + parts.length + ' 组，' + tris + ' 个三角面');
  const poses = [
    { combat: 0 },
    { combat: 1 },
    { combat: 1, pitch: .98 },
    { combat: 1, pitch: -1 },
    { combat: 1, crouch: 1 }
  ];
  let count = 0, maxGap = 0;
  for (const entry of rc6Catalog) {
    const modes = full ? [0,1,2,3,4,5,6] : [entry.base.optic];
    const signatures = new Set();
    for (const mode of modes) {
      const tag = entry.key + '/' + mode;
      const geo = rc6GeoFor(entry.key, mode);
      checkGeometry(geo, tag, ['position', 'normal', 'tint', 'finish', 'btPanel', 'deco']);
      signatures.add([geo.index.count, geo.attributes.position.count, geo.boundingBox.max.y].join('/'));
      hero.equip(geo, entry, { uniforms: { skin: { value: 0 } } });
      assert(hero.item.visible && hero.item.geometry === geo, tag + ' 试装没有同步');
      for (const pose of poses) {
        hero.pose(pose);
        hero.root.updateMatrixWorld(true);
        for (const mesh of [...parts, hero.item]) {
          const matrix = mesh.matrixWorld;
          assert(matrix.elements.every(Number.isFinite) && matrix.determinant() > 0,
                 tag + ' 变换矩阵错误 ' + mesh.name);
        }
        // 从模型本地空间换算到场景空间，检测手套与前臂的关节是否断开。
        for (const side of ['R', 'L']) {
          const right = side === 'R';
          const wrist = new T.Vector3(right ? -141 : 141, 415, 0)
            .applyMatrix4(hero.parts['fore' + side].matrixWorld);
          const cuff = new T.Vector3(right ? -26 : 16 - 28 * pose.combat, right ? 0 : -18,
                                     right ? 3 : -4).applyMatrix4(hero.parts['hand' + side].matrixWorld);
          const gap = wrist.distanceTo(cuff);
          assert(gap < .5, tag + ' ' + side + ' 手腕间隙过大 ' + gap);
          maxGap = Math.max(maxGap, gap);
        }
      }
      count++;
    }
    if (full) assert(signatures.size > 1, entry.key + ' 选项切换没有改变模型');
  }
  assert.equal(count, full ? 189 : 27);
  checkStride(T,hero);
  hero.dispose();
  console.log('通过   ' + count + ' 种配装，' + count * poses.length +
              ' 次姿态检查，最大腕部偏差 ' + maxGap.toFixed(3) + ' 个模型单位');
}

function checkCamera({ T, rc6Catalog, rc6GeoFor, slHeroPlay, ctx, storage }) {
  const dt = 1 / 60;
  const camera = new T.PerspectiveCamera(74, 16 / 9, .015, 800);
  const view = camera.clone();
  camera.position.set(0, 1.68, 0);
  view.layers.set(1);
  const pos = camera.position.clone(), rot = camera.quaternion.clone(), mask = view.layers.mask;
  const player = { alive: true, pos: new T.Vector3(), vel: new T.Vector3(), pitch: 0, yaw: 0 };
  const physics = { raycast() { return null; }, boxes: [] };
  const makeRig = key => {
    const e = rc6Catalog.find(row => row.key === key);
    const geometry = rc6GeoFor(key, e.base.optic);
    return { rc6entry: e, blackTide: { geometry, material: { uniforms: { skin: { value: 1 } } } } };
  };
  const weapon = { current: 'a', rigs: { a: makeRig('fx6'), b: makeRig('bt4') } };
  let expected = true, simulateError = false, calls = 0;
  const n = {
    THREE: T, scene: new T.Scene(), game: { state: 'playing' }, camera, viewCamera: view,
    player, physics, weapon, input: { ads: false },
    render: { frame() {
      calls++;
      assert.equal(ctrl.active, expected, '当前视角不符');
      assert.equal(ctrl.actor?.root.visible ?? false, expected);
      assert.equal(view.layers.mask, expected ? 0 : mask, '第一人称图层显隐错误');
      if (expected) {
        assert(camera.position.distanceTo(pos) > .9);
        assert(camera.position.distanceTo(ctrl.hudCamera.position) < 1e-5);
        // The point under the eye camera's centre must stay at the HUD centre
        // even during the transition between shoulders.
        const centre = pos.clone().add(new T.Vector3(0,0,-280)).project(ctrl.hudCamera);
        assert(Math.hypot(centre.x, centre.y) < 1e-6, '换肩造成投影偏移');
        assert(ctrl.actor.item.geometry === weapon.rigs[weapon.current].blackTide.geometry);
      } else assert(camera.position.equals(pos));
      if (simulateError) throw new Error('模拟渲染中断');
    } }
  };
  const ctrl = slHeroPlay(n);
  function tick(third) {
    expected = third;
    const before = calls;
    try { ctrl.prepare(dt); n.render.frame(dt); }
    finally {
      assert.equal(calls, before + 1);
      assert(camera.position.equals(pos) && camera.quaternion.equals(rot), '相机未恢复');
      assert.equal(view.layers.mask, mask);
      assert(!ctrl.actor?.root.visible, '场景中有残留的第三人称模型');
    }
  }
  tick(true);
  assert.equal(ctrl.side,'right');
  assert.equal(ctrl.distance,'standard');
  const standard = ctrl.cameraPos.clone();
  assert(standard.x > 0 && !ctrl.swapButton.hidden);
  for (const ignored of [{ repeat:true }, { ctrlKey:true }, { target:{ tagName:'INPUT' } }]) {
    ctx.send('keydown', { code:'KeyZ', ...ignored });
    assert.equal(ctrl.side,'right');
  }
  ctx.send('keydown', { code:'KeyZ' });
  let previous = standard.x;
  for (let j=0; j<36; j++) {
    tick(true);
    assert(ctrl.cameraPos.x < previous && previous - ctrl.cameraPos.x < .42, '换肩过渡不连续');
    previous = ctrl.cameraPos.x;
  }
  assert(Math.abs(ctrl.cameraPos.x + standard.x) < .001);
  n.input.ads = true; tick(false);
  n.input.ads = false; tick(true);
  assert(ctrl.cameraPos.x < 0 && ctrl.side==='left');
  n.game.state = 'paused';
  ctrl.setDistance('near'); tick(true);
  assert(ctrl.cameraPos.z < standard.z && ctrl.button.hidden && ctrl.swapButton.hidden);
  ctrl.setDistance('far'); tick(true);
  assert(ctrl.cameraPos.z > standard.z && ctrl.cameraPos.x < 0);
  ctrl.setDistance('invalid');
  assert.equal(ctrl.distance, 'far');
  assert.deepEqual(JSON.parse(storage.get('saltline.hero.framing.v1')), {side:'left',distance:'far'});
  ctrl.setDistance('standard'); tick(true);
  n.game.state = 'playing'; tick(true);
  ctrl.swapButton.send('click');
  for (let j=0;j<36;j++) tick(true);
  assert.equal(ctrl.side,'right');
  // A side wall leaves room behind the player. Keep the narrower view steady.
  physics.boxes.push(new T.Box3(new T.Vector3(.62,0,-2),new T.Vector3(2,3,4)));
  for (let j=0;j<36;j++) tick(true);
  const tight = ctrl.cameraPos.clone();
  assert(tight.x < .46 && tight.x > 0 && tight.z > 1.5);
  for (let j=0;j<36;j++) {
    tick(true);
    assert(ctrl.cameraPos.distanceTo(tight) < .001, '贴墙静止时镜头来回伸缩');
  }
  physics.boxes.pop();
  tick(true);
  assert(ctrl.cameraPos.x > tight.x && ctrl.cameraPos.x < standard.x);
  for(let j=0;j<64;j++)tick(true);
  assert(ctrl.cameraPos.distanceTo(standard) < .001);
  ctx.send('keydown', { code: 'KeyB' });
  tick(false);
  assert(ctrl.swapButton.hidden);
  ctx.send('keydown', { code: 'KeyZ' });
  assert.equal(ctrl.side, 'right');
  assert.equal(storage.get('saltline.hero.camera.v1'), 'first');
  ctrl.button.send('click');
  tick(true);
  assert.equal(storage.get('saltline.hero.camera.v1'), 'third');
  n.input.ads = true; tick(false);
  n.input.ads = false; tick(true);
  weapon.current = 'b'; tick(true);
  physics.boxes.push(new T.Box3(new T.Vector3(-2, 0, .4), new T.Vector3(2, 3, 1)));
  tick(false);
  physics.boxes.pop();
  for (let i = 0; i < 18; i++) ctrl.prepare(dt);
  tick(true);
  simulateError = true;
  assert.throws(() => tick(true), /模拟渲染中断/);
  simulateError = false;
  n.game.state = 'title'; tick(false);
  assert(ctrl.button.hidden);
  ctrl.actor.dispose();
  console.log('通过   换肩、三档距离、投影、贴墙稳定性、装备同步、遮挡回退、图层及异常恢复');
}

module.exports = { loadGame };
if (require.main === module) try {
  const api = loadGame();
  checkSaves(api);
  checkModels(api);
  checkCamera(api);
  console.log('PASS   ' + path.basename(source));
} catch (err) {
  console.error('FAIL   ' + err.message);
  console.error(String(err.stack || '').split('\n').filter(x => /^\s+at /.test(x)).slice(0, 6).join('\n'));
  process.exitCode = 1;
}
