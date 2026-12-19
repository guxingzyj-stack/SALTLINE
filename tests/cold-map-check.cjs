#!/usr/bin/env node
'use strict';
// Test the bundled game in memory. Counts refer to the land footprint,
// before obstacles; check every additional open cell for connectedness.
const assert=require('node:assert/strict');
const {T,v_,fv,Pg,UM,su,BM,Sr,slCrewTruckPath,slCrewCold}=require('./smoke.cjs').loadGame();
const n={THREE:T,params:{},quality:UM('low'),rng:su(4207),events:BM(),scene:new T.Scene(),mats:Sr.mats()};
n.physics=v_(n);n.props=fv(n);
n.level=Pg(n,'classic',true);n.physics.build();
const {nav,boxes}=n.physics,{w,h,minX,minZ,cell,blocked}=nav._grid();
assert.equal(w*h*cell*cell,3*105*120);
assert.equal(n.level.coldPort,true);
assert.equal(n.level.districts.length,6);assert.equal(n.level.zones.length,10);
const tile=p=>Math.floor((p.z-minZ)/cell)*w+Math.floor((p.x-minX)/cell);
const seen=blocked.slice(),queue=[tile(n.level.playerStart.pos)];
assert.equal(seen[queue[0]],0);
seen[queue[0]]=2;
for(let j=0;j<queue.length;j++)for(const offset of [1,-1,w,-w]){
  const next=queue[j]+offset;
  if(seen[next]===0){seen[next]=2;queue.push(next)}
}
let outerCount=0;
for(let i=0;i<seen.length;i++){
  const x=minX+(i%w+.5)*cell,z=minZ+(Math.floor(i/w)+.5)*cell;
  if(!blocked[i]&&(x<-75||Math.abs(z)>60)){
    assert.equal(seen[i],2,'孤立路面 '+[x,z]);outerCount++;
  }
}
assert(outerCount>75000);
for(const {zone,pos,type} of n.level.outerSpawns.concat(n.level.supplies)){
  if(zone)assert.equal(n.level.zones.find(b=>pos.x>=b.min[0]&&pos.x<b.max[0]&&pos.z>=b.min[1]&&pos.z<b.max[1])?.name,zone);
  if(type==='air'){
    assert(!boxes.some(b=>b.min.x<pos.x&&b.max.x>pos.x&&b.min.z<pos.z&&b.max.z>pos.z&&b.min.y<pos.y+1&&b.max.y>pos.y-1),'空中点被占用 '+pos.toArray());
  }else assert.equal(seen[tile(pos)],2,'地面点不可达 '+pos.toArray())
}
console.log('通过   冷链陆地 37,800 m²，新增 '+outerCount+' 个可走网格全部连通，'+n.level.supplies.length+' 处补给和 '+n.level.outerSpawns.length+' 个外围出场点');
const blank=()=>{},run={time:0,queue:[]},active={id:0,seat:-1,alive:true,pos:n.level.playerStart.pos.clone()};
const roster=[active,{},{},{}],patrol=[];
n.input={};n.player=active;n.hud={setTally:blank,setMarkers:blank,setObjective:blank,message:blank,warn:blank};
n.game={run,state:'playing',menus:{settings:{density:'normal'}}};n.enemies={spawn:(type,pos)=>patrol.push({type,pos})};
const car={ready:false,canBoard:()=>false},squad={members:roster,active,enabled:true,car,save:blank};
const mission=slCrewCold(n,squad,blank,0);
mission.patrol();
assert.equal(patrol.length,6);
for(const {pos} of patrol){
  assert(pos.distanceTo(active.pos)>21);
  if(pos.y===0)assert.equal(seen[tile(pos)],2);
}
const lengths=[];
let from=new T.Vector3(-43,0,-17);
function arrive(zone){
  const point=mission.target();
  assert.equal(seen[tile(point)],2,'目标被占用');
  assert.equal(n.level.zones.find(b=>point.x>=b.min[0]&&point.x<b.max[0]&&point.z>=b.min[1]&&point.z<b.max[1])?.name,zone);
  const path=slCrewTruckPath(n.physics,from,point);
  assert(path?.length,'无车辆路径 '+zone);
  let distance=0;
  for(const end of path){distance+=from.distanceTo(end);from=end}
  assert(from.distanceTo(point)<5);lengths.push(Math.round(distance));
  assert(nav.findPath(active.pos,point)?.at(-1).distanceTo(point)<.1);
  active.pos.copy(point);mission.update(1);
  mission.action().run()
}
arrive('freezer');arrive('south');
assert.equal(mission.delivered,1);mission.action().alt.run();
arrive('intermodal');arrive('south');
assert.equal(mission.delivered,2);
mission.action().run();
assert.equal(mission.stage,'hold');
const tick=(count)=>{for(let i=0;i<count;i++){run.time++;mission.update(1);mission.sync()}};
const first=run.queue.length;
assert(first>0);
const shore=mission.target();
assert.equal(seen[tile(shore)],2);
assert(shore.distanceTo(mission.dock)<9&&nav.findPath(active.pos,shore)?.length);
// A driver or an absent squad cannot hold the dock. A squadmate can cover
// the circle, but cannot bypass a station or press it for the player.
active.seat=0;tick(2);assert.equal(mission.timer,0);
active.seat=-1;active.pos.set(-43,0,-17);tick(2);assert.equal(mission.timer,0);
Object.assign(roster[1],{alive:true,seat:-1,pos:shore.clone()});
tick(60);
assert.equal(mission.timer,15);assert.equal(mission.online,0);
assert.equal(run.queue.length,first);assert.equal(mission.action(),null);
active.pos.copy(shore);car.canBoard=()=>true;
const panel=mission.action();assert.equal(panel.key,'shore');
active.pos.copy(mission.dock);panel.run();assert.equal(mission.online,0);
active.pos.copy(shore);panel.run();panel.run();assert.equal(mission.online,1);
car.canBoard=()=>false;tick(1);
const second=run.queue.length,lamp=mission.target();
assert(second>first&&lamp.distanceTo(shore)>5&&lamp.distanceTo(mission.dock)<9);
assert.equal(seen[tile(lamp)],2);assert(nav.findPath(shore,lamp)?.length);
tick(60);assert.equal(mission.timer,30);assert.equal(mission.stage,'hold');
assert.equal(run.queue.length,second);assert.equal(mission.action(),null);
active.pos.copy(lamp);assert.equal(mission.action().key,'lamp');
mission.action().run();tick(1);assert.equal(mission.online,2);
assert(run.queue.length>second);assert(nav.findPath(lamp,n.level.extraction.pos)?.length);
tick(14);assert.equal(mission.timer,44);
tick(1);
assert.equal(mission.stage,'escape');assert.equal(run.queue.length,0);
mission.clear();
// Rebuild from B. No old marker, pending action or queued combat credit.
active.pos.set(22,0,30);
const retry=slCrewCold(n,squad,blank,2);
assert.equal(retry.stage,'call');assert.equal(retry.online,0);
retry.action().run();
function hit(pos){n.events.emit('enemy:killed',{pos})}
hit(shore.clone().set(-106,0,-84));n.game.state='paused';hit(shore);n.game.state='playing';
retry.update(.5);assert.equal(retry.timer,.5);
for(let i=0;i<9;i++)hit(shore);
retry.update(.5);assert.equal(retry.timer,7);
hit(shore);retry.update(1);assert.equal(retry.timer,8);
active.pos.copy(shore);retry.action().run();retry.update(7);
assert.equal(retry.timer,15);assert.equal(retry.target().distanceTo(lamp),0);
hit(lamp);retry.update(1);assert.equal(retry.timer,18);
retry.clear();
console.log('通过   双节点阻断、无人停表、乘车限制、操作优先级、队友守圈、三波独立加速、重试复位');
console.log('通过   四段 AI 路程约 '+lengths.join(' / ')+' 米，首箱、支线、码头三批接应与撤离');
n.physics.boxes.length=0;n.physics.spatial.invalidate();
n.level=Pg(n,'classic');n.physics.build();
const grid=nav._grid();
assert.deepEqual([grid.w,grid.h,grid.minX,grid.minZ],[210,240,-75,-60]);
assert.equal(n.level.districts.length,3);
assert(!nav.isWalkable(-106,-84));
console.log('通过   切回经典泊位后普通模式恢复原边界');
