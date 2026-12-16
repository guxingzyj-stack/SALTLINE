#!/usr/bin/env node
'use strict';

// node tests/map-check.cjs [游戏 HTML 路径]
// 复用发布页中的场景、物件、碰撞和寻路代码。材质使用游戏自带的离线占位实现。
const assert = require('node:assert/strict');
const { T, v_, fv, Pg, UM, su, BM, Sr, slPortPatrol, slPortEntry } = require('./smoke.cjs').loadGame();

function checkMap(scenario) {
  const n = {
    THREE: T, params: {}, quality: UM('low'), rng: su(4207), events: BM(),
    scene: new T.Scene(), mats: Sr.mats()
  };
  n.physics = v_(n);
  n.props = fv(n);
  n.level = Pg(n, scenario);
  n.physics.build();
  const { playerStart, supplies, turrets, enemySpawns, extraction, districts, zones, outerSpawns } = n.level;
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
  if(slPortEntry){
    const game={...n,player:{pos:playerStart.pos}};
    for(let seed=1;seed<=64;seed++){
      game.rng=su(seed);game.enemies={list:[]};
      const run={time:0,used:new Map()};
      const patrol=slPortPatrol(n.level,{gull:1,hound:1,mech:1,wasp:1},1,3);
      for(const {type,zone} of patrol){
        const point=slPortEntry(game,run,type,zone),anchor=n.level.objectives.find(o=>o.zone===zone).pos;
        assert(point&&Math.hypot(point.x-anchor.x,point.z-anchor.z)<23,
          scenario+' '+zone+' 巡逻距离不符，种子 '+seed+'，位置 '+point?.toArray());
        assert(Math.hypot(point.x-playerStart.pos.x,point.z-playerStart.pos.z)>=22);
        game.enemies.list.push({pos:point,alive:true})
      }
    }
    console.log('通过   '+scenario+' 三个新区开局的 64 组随机种子')
  }
  const {min:lo,max:hi}=n.physics.bounds;
  assert.equal((hi.x-lo.x)*(hi.z-lo.z),3*80*60);
  const {blocked,w,h,cell,minX,minZ}=nav._grid();
  assert.equal(w*h*cell*cell,3*70*60);
  assert.deepEqual([w,h,minX,minZ],[210,240,-75,-60]);
  assert.equal(zones.length,7);
  assert.equal(districts.length,3);
  const tile=p=>Math.floor((p.z-minZ)/cell)*w+Math.floor((p.x-minX)/cell);
  const seen=blocked.slice(),queue=[tile(playerStart.pos)];
  seen[queue[0]]=2;
  for(let j=0;j<queue.length;j++){
    for(const offset of [1,-1,w,-w]){
      const next=queue[j]+offset;
      if(seen[next]===0){seen[next]=2;queue.push(next)}
    }
  }
  let outerCells=0;
  for(let j=0;j<blocked.length;j++){
    const x=minX+(j%w+.5)*cell,z=minZ+(Math.floor(j/w)+.5)*cell;
    if(blocked[j]||(x>=-40&&Math.abs(z)<30))continue;
    assert.equal(seen[j],2,scenario+' 新区出现孤立路面 '+[x,z]);
    outerCells++;
  }
  assert(outerCells>24000);
  function walkTo(site){
    const pos=playerStart.pos.clone(), velocity=new T.Vector3();
    const route=nav.findPath(pos,site.pos);
    for(const waypoint of route){
      let steps=0;
      while(Math.hypot(pos.x-waypoint.x,pos.z-waypoint.z)>.09){
        assert(++steps<2000,scenario+' 路径停滞 '+site.label);
        velocity.set(waypoint.x-pos.x,0,waypoint.z-pos.z).normalize().multiplyScalar(5);
        velocity.y=-1;
        const moved=n.physics.moveCapsule(pos,velocity,1/60);
        assert(!moved.hitWall && moved.onGround,scenario+' 路径碰撞 '+site.label+' '+pos.toArray());
      }
    }
    assert(pos.distanceTo(site.pos)<.12,site.label+' 未抵达');
  }
  for(const d of districts){
    const site=supplies.find(s=>s.id==='sup_'+d.id);
    assert(site && site.pos.x===d.x && site.pos.z===d.z);
    walkTo(site);
    const relay=n.level.objectives.find(o=>o.zone===d.id);
    assert(relay && relay.site===d.label);
    const pos=relay.pos.clone(),yaw=relay.object.rotation.y;
    pos.x+=1.6*Math.sin(yaw);
    pos.z+=1.6*Math.cos(yaw);
    walkTo({pos,label:relay.label});
  }
  for(const s of outerSpawns){
    const z=zones.find(z=>s.pos.x>=z.min[0]&&s.pos.x<z.max[0]&&s.pos.z>=z.min[1]&&s.pos.z<z.max[1]);
    assert.equal(z?.name,s.zone);
    if(s.type==='ground')checkPath(s.pos,s.zone);
  }
  for(const room of n.level.interiorBoxes){
    const x=room.probeX??(room.min.x+room.max.x)*.5,z=(room.min.z+room.max.z)*.5;
    const y=room.min.y+Math.min(2.4,(room.max.y-room.min.y)*.4);
    assert(!boxes.some(b=>x>b.min.x&&x<b.max.x&&z>b.min.z&&z<b.max.z&&y>b.min.y&&y<b.max.y),
      scenario+' 反射采样点位于实体内部');
  }
  console.log('通过   '+scenario+' 陆地范围 12,600 m²，新增区域 '+outerCells+' 个可走网格全部连通，三处地标补给箱与中继正面步行、室内采样点通过');
  assert.equal(supplies.length, 7);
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
  console.log('通过   ' + scenario + '  7 个补给箱、4 个固定哨位、' + ground.length + ' 个地面增援点及撤离点');
  return ids;
}

assert.deepEqual(checkMap('classic'), checkMap('expanded'), '切换地图时补给箱 ID 不匹配');
