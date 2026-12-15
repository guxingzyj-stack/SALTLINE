#!/usr/bin/env node
'use strict';

// node tests/handling-check.cjs [游戏 HTML 路径]
// 直接比较发布页中的两套角色实例和实际顶点。着色器编译和镜头遮挡另需在浏览器验收。
const assert = require('node:assert/strict');
const { T, rc6Catalog, rc6GeoFor, slHeroModel, slHeroRoster } = require('./smoke.cjs').loadGame();
const material = { uniforms: { skin: { value: 0 } } };
const pairs = slHeroRoster.map(({ id }) => {
  const field = slHeroModel(T, true), gallery = slHeroModel(T, false);
  field.setRole(id);
  gallery.setRole(id);
  return { id, field, gallery };
});
const styles = new Map(), identity = new T.Matrix4();
let frames = 0, models = 0, maxGap = 0;

// 逐三角形查验活动区，避免同一三角形部分顶点留在原位，部分顶点跟手而产生拉丝。
function inspect(geo, art, tag) {
  const { position, btPanel } = geo.attributes;
  const indices = geo.index.array, bounds = new T.Box3(), p = new T.Vector3();
  assert.equal(btPanel.count, position.count, tag + ' 活动区标记缺失');
  let count = 0;
  for (let i = 0; i < indices.length; i += 3) {
    const active = btPanel.getX(indices[i]) > .5;
    if (active !== (btPanel.getX(indices[i+1]) > .5) || active !== (btPanel.getX(indices[i+2]) > .5)) {
      assert.fail(tag + ' 三角形跨越动画边界');
    }
    if (!active) continue;
    for (let k = i; k < i + 3; k++) bounds.expandByPoint(p.fromBufferAttribute(position, indices[k]));
    count++;
  }
  assert(count > 0 && count * 3 < indices.length && bounds.containsPoint(art.pivot),
    tag + ' 活动区为空或接触点脱离模型');
}

function sample(hero, state, t, times, tag) {
  const { art, carry, flex } = hero.motion;
  const { handL, handR } = hero.parts, item = hero.item;
  const { start, exchange, end, duration } = times;
  hero.pose({ ...state, reload: t / duration });
  hero.root.updateMatrixWorld(true);
  frames++;
  // 用模型空间中的接触基准逆推右手的位置。骨骼和模型必须一起移动、一起转动。
  const grip = art.pivot.clone().applyMatrix4(item.matrix).sub(art.centre.clone().applyQuaternion(item.quaternion));
  assert(grip.distanceTo(handR.position) < .01 && item.quaternion.angleTo(handR.quaternion) < .001,
    tag + ' 右手与模型分离');
  const held = t > start && t < end;
  assert.equal(hero.cell.visible, held, tag + ' 交接时机异常');
  if (held) {
    const contact = art.pivot.clone().applyMatrix4(carry).applyMatrix4(item.matrix);
    const gap = contact.distanceTo(handL.position);
    assert(gap < .01 && Math.abs(carry.determinant() - 1) < 1e-6, tag + ' 活动区变形或脱手');
    maxGap = Math.max(maxGap, gap);
  } else assert(carry.equals(identity), tag + ' 未交接时网格被移动');
  if (Math.min(Math.abs(t - start), Math.abs(t - end)) < .0001) {
    // 在两个交接点的前后都要贴合，不能等切换了控制权再跳到手上。
    const gap = art.pivot.clone().applyMatrix4(item.matrix).distanceTo(handL.position);
    assert(gap < .05 && carry.elements.every((v, i) => Math.abs(v - identity.elements[i]) < .01),
      tag + ' 交接边界跳变 ' + gap);
    assert(flex.x < .01, tag + ' 接触时手指未收拢');
  }
  if (t === exchange) {
    // 蹲姿和左肩视角会压缩路径，比较位移和网格自己的尺寸。
    assert(art.pivot.clone().applyMatrix4(item.matrix).distanceTo(handL.position) > Math.max(60, art.size.length() / 2),
      tag + ' 活动区留在原位');
  }
  if (t === start * .5) assert(flex.x > .5, tag + ' 手指缺少张开动作');
  if (t === 0 || t === duration) {
    // 伸展极限允许左手沿模型长轴滑动，横向和高度仍须贴合。
    const diff = handL.position.clone().sub(handR.position)
      .applyQuaternion(item.quaternion.clone().invert()).sub(art.palm);
    assert(Math.hypot(diff.y, diff.z) < .05 && diff.x < .05 && diff.x >= -70.05,
      tag + ' 左手待机位置偏移 ' + diff.toArray());
    assert.equal(flex.length(), 0, tag + ' 手指未复原');
  }
}

function checkPair(entry, optic, geo, { id, field, gallery }) {
  const tag = id + '/' + entry.key + '/' + optic;
  field.equip(geo, entry, material);
  gallery.equip(geo, entry, material);
  if (id === slHeroRoster[0].id) {
    inspect(geo, field.motion.art, tag);
    models++;
  }
  const [normal, extended, start, exchange, end] = entry.type === 'pistol'
    ? [1.5, 1.9, .18, .48, 1.13] : [2.24, 2.72, .4, .8, 1.44];
  const motion = optic === entry.base.optic ? {} : {
    walk: 1, phase: optic, strideX: Math.sin(optic), strideZ: Math.cos(optic),
    crouch: optic % 2, run: optic % 2 ? 0 : 1, pitch: .75 * Math.cos(optic)
  };
  let ordinary;
  for (const empty of [false, true]) {
    const duration = empty ? extended : normal;
    const times = { duration, start, exchange, end };
    // 取呼吸曲线过零的同一刻，消除两场景待机呼吸幅度的差别。
    const state = { combat: 1, time: .42 / 1.65, empty, ...motion };
    const dt = 1e-5;
    for (const t of [0, start * .5, start-dt, start+dt, (start+exchange)/2, exchange,
                     (exchange+end)/2, end-dt, end+dt, end+.32, duration]) {
      const where = tag + (empty ? ' 空状态 ' : ' 普通 ') + t.toFixed(5);
      sample(field, state, t, times, '实战 ' + where);
      sample(gallery, state, t, times, '展厅 ' + where);
      for (const key of ['handL', 'handR']) {
        const a = field.parts[key], b = gallery.parts[key];
        assert(a.position.distanceTo(b.position) < .01 && a.quaternion.angleTo(b.quaternion) < .001,
          where + ' 两场景姿态不一致 ' + key);
      }
      assert(field.motion.flex.distanceTo(gallery.motion.flex) < .001, where + ' 两场景手指动作不一致');
      if (t === end + .32) {
        if (!empty) ordinary = field.parts.handR.quaternion.clone();
        else assert(ordinary.angleTo(field.parts.handR.quaternion) > .08, where + ' 空状态缺少延长动作');
      }
      if (!empty && t === exchange && optic === entry.base.optic && !styles.has(entry.kind)) {
        styles.set(entry.kind, [field.parts.handL.quaternion.clone(), field.parts.handR.quaternion.clone()]);
      }
      // 肩后构图会改变上身朝向，左右肩分别验证接触点，不要求世界坐标相同。
      for (const shoulderSide of [-1, 1]) {
        sample(field, { ...state, shoulderSide }, t, times, (shoulderSide < 0 ? '左肩 ' : '右肩 ') + where);
        if (t === exchange) {
          assert(gallery.parts.chest.quaternion.angleTo(field.parts.chest.quaternion) > .1,
            where + ' 实战镜头未联动上身 ' + shoulderSide);
        }
      }
    }
  }
}

try {
  for (const entry of rc6Catalog) {
    for (let optic = 0; optic < 7; optic++) {
      const geo = rc6GeoFor(entry.key, optic);
      for (const pair of pairs) checkPair(entry, optic, geo, pair);
    }
  }
  assert.equal(models, 189);
  assert.equal(styles.size, 9);
  // 比较实际转角，避免仅以配置名或模型尺寸判定动作不同。
  for (const [kind, pose] of styles) {
    for (const [other, next] of styles) {
      if (kind === other) continue;
      assert(pose.every((q, i) => q.angleTo(next[i]) > .08), kind + ' 和 ' + other + ' 缺少动作差异');
    }
  }
  console.log('通过   实战左右肩、居中和展厅，' + pairs.length + ' 名角色 × ' + models + ' 种搭配，' +
    styles.size + ' 组动作，普通和空状态共 ' + frames + ' 帧，左手接触点最大偏差 ' +
    maxGap.toFixed(4) + ' 个模型单位');
} finally {
  for (const { field, gallery } of pairs) {
    field.dispose();
    gallery.dispose();
  }
}
