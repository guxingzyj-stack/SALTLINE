#!/usr/bin/env node
'use strict';

// node tests/roster-check.cjs [游戏 HTML 路径]
// 用发布页内的角色资源和渲染控制器，验证从试装到再次出击的完整切换。
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { T, BM, slHeroRoster, slHeroSelected, slHeroSelect, slHeroModel, slHeroPlay,
        rc6Catalog, rc6GeoFor, storage } = require('./smoke.cjs').loadGame();

const roles = ['01', '02', '03', '04', '05', '06'];
const pref = 'saltline.hero.role.v1';
const material = { uniforms: { skin: { value: 0 } } };
// 角色的绑定姿势以靴底为零点，手套以各自局部原点定位。
const anchors = { head: [0, 755, 0], chest: [0, 620, 0], waist: [0, 420, 0], pack: [0, 627, -55] };
for (const [sign, side] of [[1, 'L'], [-1, 'R']]) {
  for (const [part, x, y] of [['arm', 110, 600], ['fore', 141, 470], ['hand', 0, 0],
                              ['thigh', 68, 330], ['shin', 68, 180], ['boot', 82, 50]]) {
    anchors[part + side] = [sign * x, y, 0];
  }
}
assert(slHeroRoster, '请使用包含角色选择的 RC15 游戏页面');
assert.deepEqual(slHeroRoster.map(r => r.id).sort(), roles);
assert(slHeroRoster.every(r => r.name.trim()) && new Set(slHeroRoster.map(r => r.name)).size === 6);
assert.equal(slHeroSelected(), '06', '首次进入应沿用 06');
slHeroSelect('invalid');
assert.equal(slHeroSelected(), '06', '错误编号被选中');

// 比较真实顶点和索引，防止不同角色仅改变编号或材质。
function inspect(hero, id) {
  assert.equal(hero.role, id);
  assert.equal(hero.parts.pack.material.uniforms.slRole.value, Number(id), id + ' 材质编号未更新');
  assert.equal(Object.keys(hero.parts).length, Object.keys(anchors).length);
  const shape = createHash('sha256'), surface = createHash('sha256');
  let triangles = 0;
  const displays = hero.parts.foreL.children.filter(c => c.name === 'Wrist display');
  const hasDisplay = ['02', '03', '04'].includes(id);
  assert.equal(displays.length, hasDisplay ? 1 : 0, id + ' 腕屏缺失或切换后残留');
  const meshes = { ...hero.parts };
  const checks = { ...anchors };
  if (hasDisplay) {
    assert(displays[0].material.transparent, id + ' 腕屏透明材质丢失');
    meshes.display = displays[0];
    checks.display = [180, 463, 15];
  }
  for (const [key, point] of Object.entries(checks)) {
    const tag = id + '/' + key;
    const mesh = meshes[key];
    assert(mesh?.visible && mesh.parent && mesh.material, tag + ' 未挂载');
    const g = mesh.geometry, n = g.attributes.position.count;
    assert(n > 0 && g.index?.count > 0 && g.index.count % 3 === 0, tag + ' 三角网格不完整');
    if (!g.boundingBox) g.computeBoundingBox();
    assert(g.boundingBox.distanceToPoint(new T.Vector3(...point)) < 25, tag + ' 绑定空间位置异常');
    for (const [attr, size] of Object.entries({ position: 3, normal: 3, tint: 3, coat: 4 })) {
      const a = g.attributes[attr];
      assert(a?.count === n && a.itemSize === size, tag + ' 属性条数或维度错误 ' + attr);
      if (a.array instanceof Float32Array) {
        for (let i = 0; i < a.array.length; i++) {
          if (!Number.isFinite(a.array[i])) assert.fail(tag + ' 存在无效数值 ' + attr);
        }
      }
      (attr === 'position' ? shape : surface).update(a.array);
    }
    const indices = g.index.array;
    for (let i = 0; i < indices.length; i++) {
      if (indices[i] >= n || indices[i] < 0) assert.fail(tag + ' 索引越界 ' + i);
    }
    // 字节平面错位仍可能得到正确的包围盒。检查实际三角边，排除散乱的长条面。
    const vertices = g.attributes.position.array;
    let edgeLength = 0;
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i] * 3, b = indices[i + 1] * 3;
      edgeLength += Math.hypot(vertices[a] - vertices[b], vertices[a+1] - vertices[b+1],
        vertices[a+2] - vertices[b+2]);
    }
    const mean = edgeLength * 3 / indices.length;
    assert(mean > .01 && mean < 19, tag + ' 平均边长异常 ' + mean);
    shape.update(indices);
    triangles += indices.length / 3;
  }
  return { shape: shape.digest('hex'), surface: surface.digest('hex'), triangles };
}

function motion(hero, geo, tag) {
  let start;
  for (const reload of [0, .5, 1]) {
    hero.pose({ combat: 1, walk: .7, phase: .8, crouch: .25, reload });
    hero.root.updateMatrixWorld(true);
    assert(hero.item.visible && hero.item.geometry === geo, tag + ' 换人后装备丢失');
    assert.equal(hero.cell.visible, reload === .5, tag + ' 动作道具显隐错误');
    assert.equal(hero.cell.parent, hero.parts.handL, tag + ' 动作道具脱离手部');
    for (const mesh of [...Object.values(hero.parts), hero.item, hero.cell]) {
      if (!mesh.visible) continue;
      const m = mesh.matrixWorld;
      assert(m.elements.every(Number.isFinite) && m.determinant() > 0, tag + ' 无效姿态 ' + mesh.name);
    }
    const hand = hero.parts.handL.position;
    if (reload === 0) start = hand.clone();
    else if (reload === .5) assert(start.distanceTo(hand) > 40, tag + ' 左手缺少换弹动作');
    else assert(start.distanceTo(hand) < 1e-5, tag + ' 换弹结束未回位');
  }
}

const savedMeshes = new Map();
const entry = rc6Catalog[0], geo = rc6GeoFor(entry.key, entry.base.optic);
const gallery = slHeroModel(T);
assert.equal(gallery.role, '06');
gallery.equip(geo, entry, material);
let equipped = geo;
try {
  for (const id of roles) {
    slHeroSelect(id);
    assert.equal(slHeroSelected(), id);
    assert.equal(storage.get(pref), id, id + ' 选中角色未保存');
    gallery.setRole(id);
    const data = inspect(gallery, id);
    savedMeshes.set(id, data);
    motion(gallery, equipped, id + ' 切换角色');
    for (const option of rc6Catalog) {
      equipped = rc6GeoFor(option.key, option.base.optic);
      gallery.equip(equipped, option, material);
      motion(gallery, equipped, id + '/' + option.key);
    }
    console.log('通过   ' + id + ' 号，' + data.triangles + ' 个三角面，' + rc6Catalog.length + ' 种配装');
  }
  assert.equal(new Set([...savedMeshes.values()].map(v => v.shape)).size, 6, '角色几何重复');
} finally {
  gallery.dispose();
}

// 复用同一个实战控制器。保持装备不变，排除换装备时恰好重建角色的情况。
const camera = new T.PerspectiveCamera(74, 16 / 9, .015, 800);
camera.position.y = 1.68;
const session = {
  THREE: T, scene: new T.Scene(), camera, viewCamera: camera.clone(), events: BM(), input: {},
  player: { pos: new T.Vector3(), alive: true, onGround: true, yaw: 0, pitch: 0 },
  game: { state: 'title' }, physics: { raycast() { return null; }, groundHeight() { return 0; } },
  weapon: { current: 'a', rigs: { a: { rc6entry: entry, blackTide: { geometry: geo, material } } } },
  render: { sun: new T.DirectionalLight(), frame() {} }
};
const ctrl = slHeroPlay(session);
let lastRelease;
function tick(state) {
  session.game.state = state;
  ctrl.prepare(1 / 60);
  session.render.frame(1 / 60);
  assert.equal(ctrl.active, state === 'playing', state + ' 状态第三人称显隐错误');
}
try {
  for (const id of [...roles, '01']) {
    tick('title');
    slHeroSelect(id);
    const preview = slHeroModel(T);
    try {
      assert.deepEqual(inspect(preview, id), savedMeshes.get(id), id + ' 重新试装资源不一致');
    } finally {
      preview.dispose();
    }
    tick('playing');
    if (lastRelease) assert.equal(lastRelease(), 1, '上一个角色的独立网格未正确释放');
    assert.deepEqual(inspect(ctrl.actor, id), savedMeshes.get(id), id + ' 展厅与实战资源不一致');
    // 实战模型和重新打开的试装窗口共用可选网格。只有最后一个使用者退出时才能释放。
    lastRelease = null;
    if (id !== '06') {
      const head = ctrl.actor.parts.head.geometry;
      let count = 0;
      head.addEventListener('dispose', () => count++);
      lastRelease = () => count;
      const second = slHeroModel(T);
      try {
        assert.equal(second.parts.head.geometry, head, id + ' 试装重复解码同一角色');
      } finally {
        second.dispose();
      }
      assert.equal(count, 0, id + ' 关闭试装时提前释放了实战资源');
    }
    motion(ctrl.actor, geo, id + ' 实战');
    const proxy = ctrl.actor.root.children.filter(m => m.isInstancedMesh && m.castShadow);
    assert.equal(proxy.length, 1, id + ' 切换后投影残留或缺失');
    assert(proxy[0].instanceMatrix.array.every(Number.isFinite), id + ' 投影变换错误');
  }
} finally {
  ctrl.actor?.dispose();
}
assert.equal(lastRelease(), 1, '退出实战后未释放角色网格');
console.log('通过   6 名角色的模型差异、角色存储、试装重开、再出击、换弹回位、腕屏、投影与网格释放检查');
