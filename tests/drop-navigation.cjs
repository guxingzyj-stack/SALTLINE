'use strict';
// node tests/drop-navigation.cjs [RC25 HTML] [--baseline]
// Reproduce the work a drop used to do near a sealed patch of ground.
// Compare answers rather than wall-clock time on a loaded machine.
const assert=require('node:assert/strict');
const {performance}=require('node:perf_hooks');
const {T,v_,fv,Pg,UM,su,BM,Sr}=require('./smoke.cjs').loadGame();
const n={THREE:T,params:{},quality:UM('low'),rng:su(4207),events:BM(),scene:new T.Scene(),mats:Sr.mats()};
n.physics=v_(n);
n.props=fv(n);
n.level=Pg(n,'classic',true);
// An empty copy at the actual size of the outer harbour makes barriers reproducible.
const phys=v_(n),nav=phys.nav;
const pos=(x,z)=>new T.Vector3(x,0,z);
const wall=(x0,z0,x1,z1)=>phys.addBox([x0,0,z0],[x1,2,z1]);
const inside=pos(10,25),outside=pos(-46,-15),open=pos(-12,-27);
wall(6,21,14,21.5);
wall(6,28,14,28.5);
wall(13.5,21,14,28);
let gate=wall(6,21,6.5,28);
const check=process.argv.includes('--baseline')?(a,b)=>!!nav.findPath(a,b):nav.connected;
assert(nav.isWalkable(10,25)&&nav.isWalkable(-46,-15));
const t=performance.now();
for(const x of [9,10,11])assert.equal(check(outside,pos(x,25)),false);
console.log('封闭落点三次连查（毫秒）',+(performance.now()-t).toFixed(2));
if(process.argv.includes('--baseline'))process.exit(0);
assert(!check(inside,outside)&&!nav.findPath(inside,outside));
assert(check(inside,pos(11,26))&&check(outside,open));
assert(nav.findPath(outside,open)?.at(-1).equals(open));
phys.removeBox(gate);
assert(check(outside,inside)&&nav.findPath(outside,inside)?.at(-1).equals(inside));
gate=wall(6,21,6.5,28);
assert(!check(outside,inside)&&!nav.findPath(outside,inside));
assert(check(open,outside));
phys.removeBox(gate);
assert(nav.findPath(outside,inside)&&check(inside,outside));
const ref=v_(n);
ref.boxes.push(...n.physics.boxes);
const rand=su(4305),{minX,minZ,w,h,cell}=n.physics.nav._grid();
for(let i=0;i<64;i++){
  const point=pos(minX+rand()*w*cell,minZ+rand()*h*cell);
  const origin=n.level.playerStart.pos;
  const path=ref.nav.findPath(origin,point);
  assert.equal(n.physics.nav.connected(origin,point),!!path);
  assert.deepEqual(n.physics.nav.findPath(origin,point),path);
}
console.log('通过   封闭地块、动态开闭、重复查询和 64 处外港落点与独立寻路结果一致');
