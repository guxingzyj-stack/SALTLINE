#!/usr/bin/env node
'use strict';

// node tests/map-check.cjs [游戏 HTML 路径]
// 复用发布页中的场景、物件、碰撞和寻路代码。材质使用游戏自带的离线占位实现。
const assert = require('node:assert/strict');
const { T, v_, fv, Pg, UM, su, BM, Sr } = require('./smoke.cjs').loadGame();

function checkMap(scenario) {
  const n = {
    THREE: T, params: {}, quality: UM('low'), rng: su(4207), events: BM(),
    scene: new T.Scene(), mats: Sr.mats()
  };
  n.physics = v_(n);
  n.props = fv(n);
  n.level = Pg(n, scenario);
  n.physics.build();
  const { playerStart, supplies, turrets, enemySpawns, extraction } = n.level;
  const { nav, boxes, groundHeight } = n.physics;

  function checkPath(pos, label) {
    // findPath 在目标被挡时会自动寻找附近的点，必须检查实际终点。
    assert(nav.isWalkable(pos.x, pos.z), label + ' 目标点被占用');
    const end = nav.findPath(playerStart.pos, pos)?.at(-1);
    assert(end && end.x === pos.x && end.z === pos.z, label + ' 从出生点无法抵达');
  }

  function checkSpace(pos, label, radius) {
    const { x, y, z } = pos;
    // 寻路网格只描述地面。高台上的单位改用场景的实体碰撞盒验证。
    assert.equal(groundHeight(x, z, y + 1.2), y, label + ' 地面高度不符');
    for (const { min, max, bulletOnly } of boxes) {
      if (bulletOnly || max.y <= y || min.y >= y + 1.8) continue;
      const dx = Math.max(0, min.x - x, x - max.x);
      const dz = Math.max(0, min.z - z, z - max.z);
      assert(Math.hypot(dx, dz) >= radius, label + ' 与场景障碍重叠');
    }
    if (y < .2) checkPath(pos, label);
  }

  assert.equal(n.level.scenario, scenario);
  assert.equal(supplies.length, 4);
  assert.equal(turrets.length, 4);
  const ids = supplies.map(site => site.id).sort();
  assert.equal(new Set(ids).size, ids.length, '补给箱 ID 重复');
  for (const { label, pos } of supplies) {
    checkSpace(pos, scenario + ' ' + label, Math.hypot(.49, .31));
  }
  turrets.forEach(({ pos }, index) => checkSpace(pos, scenario + ' 固定哨位 ' + (index + 1), .61));
  const ground = enemySpawns.filter(site => site.type === 'ground');
  assert(ground.length > 0);
  ground.forEach(({ pos }, index) => checkPath(pos, scenario + ' 地面增援点 ' + (index + 1)));
  checkPath(extraction.pos, scenario + ' 撤离点');
  console.log('通过   ' + scenario + '  4 个补给箱、4 个固定哨位、' + ground.length + ' 个地面增援点及撤离点');
  return ids;
}

assert.deepEqual(checkMap('classic'), checkMap('expanded'), '切换地图时补给箱 ID 不匹配');
