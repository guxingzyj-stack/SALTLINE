'use strict';
// node tests/crew-support-check.cjs [offline HTML] [--baseline]
// Real squad, navigation, occlusion and poses. Enemies are deterministic
// test doubles so observations exclude player damage, armour and random AI.
const assert=require('node:assert/strict');
const {T,ctx,v_,BM,slCrewAI,slCrewSpawn}=require('./smoke.cjs').loadGame();
ctx.document.createElement=()=>({style:{},append(){},setAttribute(){},remove(){}});
const origin=new T.Vector3(-15,0,0),members=[],hits=[],list=[];
let now=0,smoke=false,traces=0,serial=0;
const n={THREE:T,scene:new T.Scene(),quality:{name:'low'},input:{touch:true},
  events:BM(),weapon:{},render:{},enemies:{list},
  game:{state:'playing',orbs:{blocks:()=>smoke}},
  fx:{tracer(a,b){assert(a.distanceTo(b)>0);traces++}}};
const world=n.physics=v_(n);
world.build();
for(const [id,role] of ['01','06','03','04'].entries()){
  const pos=slCrewSpawn(n,origin,id,0,members);
  members.push({id,role,pos,eye:pos.clone().setY(1.68),vel:new T.Vector3(),alive:true,
    yaw:0,pitch:0,onGround:true,order:'hold',seat:-1,kit:{slots:[],cooldown:0}});
}
const squad=n.squad={members,enabled:true,active:members[0]};
n.player=squad.active;
const ai=slCrewAI(n,squad);
ai.reset();
function tick(steps,dt=.04){
  for(let i=0;i<steps;i++){
    now+=dt;
    ai.update(dt);
    assert.equal(squad.attacker,null,'支援来源残留');
    assert.equal(traces,hits.length,'视觉反馈与支援事件不一致');
  }
}
function target(x,z){
  const e={id:++serial,type:'gull',alive:true,mode:'engage',hp:10000,
    pos:new T.Vector3(origin.x+x,1.6,z),
    damage(value,pt,dir,part){
      const m=squad.attacker;
      assert(m&&m!==squad.active&&m.alive&&!m.destination&&!m.busy&&m.seat!==0);
      assert(pt.equals(e.pos)&&Math.abs(dir.length()-1)<1e-6&&part==='body');
      hits.push({time:now,who:m.id,id:e.id,value});
    }};
  list.push(e);return e;
}
function clear(){
  for(const e of list)e.alive=false;
  list.length=hits.length=traces=0;
  tick(10);
}
const fixed=target(0,-14);
tick(200);
const power=hits.reduce((sum,h)=>sum+h.value,0);
console.log('8 秒，25 Hz，三人支援',{first:hits[0]?.time,hits:hits.length,power});
if(process.argv.includes('--baseline'))process.exit(0);
assert(hits[0].time<=.32&&power>=500&&power<=640,'支援输出超出预期');
assert.equal(new Set(hits.map(h=>h.who)).size,3);
const before=hits.length;
const wall=world.addBox([-23,0,-5],[-7,4,-4]);
tick(40);
world.removeBox(wall);smoke=true;tick(25);
smoke=false;fixed.passive=true;tick(15);
assert.equal(hits.length,before,'墙体、烟幕或被动展示目标未排除');
fixed.passive=false;fixed.mode='patrol';fixed.pos.z=-28;tick(20);
assert.equal(hits.length,before,'远处巡逻目标被提前触发');
fixed.mode='engage';tick(25);
assert(hits.length>before,'远处交战目标未被响应');
clear();

// A close threat can take priority, but an ordinary player tag biases
// the response. Occluding the tagged unit must immediately stop its hits.
const other=target(0,-11),focus=target(0,-15);
n.events.emit('player:hitEnemy',{enemy:focus});
tick(18);
assert(hits.length>=3&&hits.every(h=>h.id===focus.id),'未协助当前玩家');
const screen=world.addBox([-23,0,-13],[-7,4,-12]);
const old=hits.length;
tick(24);
assert(hits.length>old&&hits.slice(old).every(h=>h.id===other.id),'遮挡后未转向可见目标');
world.removeBox(screen);clear();

// Crowded scenes must not force three full scans in a single frame.
const original=world.lineOfSight;
let checks=0,peak=0;
world.lineOfSight=(a,b)=>{checks++;return original(a,b)};
for(let i=0;i<12;i++)target(0,-7-i);
const block=world.addBox([-23,0,-5],[-7,4,-4]);
for(let i=0;i<35;i++){checks=0;tick(1);peak=Math.max(peak,checks)}
assert(peak>0&&peak<=3&&!hits.length,'同帧搜索预算失效');
world.lineOfSight=original;
world.removeBox(block);clear();

const [leader,m1,m2,m3]=members;
// The eye can see above a low ledge while the effect would clip through it.
m2.busy=m3.busy=true;
const high=target(0,-14),lip=world.addBox([-23,0,-5],[-7,m1.eye.y-.06,-4]);
assert(original(m1.eye,high.pos));
tick(26);
assert(!hits.length,'视觉起点位于遮挡物之后');
world.removeBox(lip);clear();
m3.busy=false;
m1.order='follow';m2.busy=true;m3.kit.animation={t:.1,T:1};
const start=m1.pos.clone(),post=world.addBox([-20,0,-5.5],[-16.85,3,-5]);
const hidden=target(0,-18);hidden.los=true;
assert(!original(m1.eye,hidden.pos));
tick(45);
assert(m1.pos.distanceTo(start)>.3&&hits.length&&hits.every(h=>h.who===1),'跟随队员未在队形内避让遮挡');
world.removeBox(post);clear();
m1.order='hold';m2.busy=false;m3.kit.animation=null;
m1.destination=m1.pos.clone();m2.kit.pending={};m3.alive=false;
target(0,-14);tick(25);
assert(!hits.length,'赶往交接点、切换配装或倒地时仍在支援');
m1.destination=m2.kit.pending=null;m3.alive=true;clear();

// Changing leaders near obstacles used to trigger three full route searches
// in one tick. Queuing may delay a path, but must never starve another member.
const find=world.nav.findPath;
const divider=world.addBox([-21,0,-7],[-9,3,-6]);
let paths=0;
world.nav.findPath=(a,b)=>{paths++;return find(a,b)};
for(const m of [m1,m2,m3])m.destination=new T.Vector3(-15,0,-12);
for(let i=1;i<=3;i++){
  tick(1);
  assert.equal(paths,i,'队友重算路线没有分帧');
}
for(const m of [m1,m2,m3])m.destination=null;
world.nav.findPath=find;
world.removeBox(divider);

squad.car={pos:origin,yaw:0,steering:0,speed:5};
for(const [index,m] of members.entries()){
  m.seat=[2,0,1,3][index];
  m.pos.set(origin.x+(m.seat%2?.412:-.412),.4,m.seat>1?.535:-.414);
  m.eye.copy(m.pos);m.eye.y+=1.12;
}
ai.sync();
const right=target(14,0);
target(-7,0);tick(45);
assert(hits.every(h=>h.id===right.id)&&new Set(hits.map(h=>h.who)).size===2,'乘客视角或驾驶员职责错位');
clear();
squad.active=n.player=m2;ai.sync();
target(-15,0);tick(45);
assert(hits.length&&hits.every(h=>h.who===leader.id),'乘车换人后支援归属错误');
ai.clear();
assert.equal(n.scene.children.length,0);
console.log('通过  协同、遮挡、换位、任务优先、驾驶与乘客换人，12 个不可见目标单步最多检查 '+peak+' 次');
