'use strict';
// Benchmark CPU handoff and vehicle pose binding using the shipped offline models.
const assert=require('node:assert/strict');
const {T,ctx,slCrewAI,slCrewSpawn,slHeroPlay,slHeroSelected,rc6Catalog,rc6GeoFor,BM}=require('./smoke.cjs').loadGame();
const create=ctx.document.createElement;ctx.document.createElement=()=>Object.assign(create(),{append(){},remove(){}});
const nav={isWalkable:()=>true,clearLine:()=>true};
const rigs=[...rc6Catalog.slice(0,4),rc6Catalog[23]].map(rc6entry=>({rc6entry,blackTide:{
  geometry:rc6GeoFor(rc6entry.key,0),material:{uniforms:{skin:{value:0}}}
}}));
const summarise=list=>[Math.min(...list),list.reduce((n,x)=>n+x,0)/list.length,Math.max(...list)].map(x=>x.toFixed(2));
for(const quality of ['low','high']){
 let floorQueries=0;
 const roles=['06','01','02','03'];
 const members=[],origin=new T.Vector3(),camera=new T.PerspectiveCamera(74,16/9,.015,800);
 const n={THREE:T,scene:new T.Scene(),quality:{name:quality},input:{touch:quality==='low'},
   camera,viewCamera:camera.clone(),render:{lightPool:{lights:[]},sun:new T.DirectionalLight(),post:{wet:.35},frame(){}},
   events:BM(),weapon:{current:'a',rigs:{a:rigs[0]},crewRig:i=>rigs[i],debug:{S:{}}},
   physics:{nav,groundHeight:()=>{floorQueries++;return 0},raycast:()=>null},game:{state:'playing'},enemies:{list:[]}};
 const squad=n.squad={members,enabled:true,rigFor:m=>rigs[m.kit.current],car:{pos:origin,yaw:0,steering:0,speed:0}};
 for(const [id,role] of roles.entries()){
   const pos=slCrewSpawn(n,origin,id,0,members);
   members.push({id,role,pos,eye:pos.clone().setY(1.68),vel:new T.Vector3(),
     kit:{current:id,slots:[{id,art:id},{id:4,art:4}]},
     alive:true,seat:-1,team:'salt',yaw:0,pitch:0,order:'hold',onGround:true});
 }
 n.player={...members[0],team:null};squad.active=members[0];
 const ctrl=n.hero12=slHeroPlay(n),ai=slCrewAI(n,squad);
 rigs[4].blackTide.geometry.boundingSphere=null;
 let start=performance.now();
 ai.reset();
 const init=performance.now()-start;
 assert(rigs[4].blackTide.geometry.boundingSphere,'出发时未预处理备用配装');
 const positions=rigs[4].blackTide.geometry.attributes.position;
 const getX=positions.getX;
 positions.getX=()=>assert.fail('切换时仍在逐顶点扫描备用配装');
 const seen=new Map(),bodies=members.map(m=>squad.packFor(m).parent);
 const riders=bodies.map((body,i)=>body.getObjectByName('SL_Rover / '+roles[i]));
 assert(riders.every(s=>s&&!s.visible),'出发时没有准备好乘车模型');
 function tick(){
   ai.update(.04);ctrl.prepare(.04);n.render.frame(.04)
 }
 const frame=[],handoff=[];
 function swap(i){
   start=performance.now();
   const m=members[i];squad.active=m;
   n.player.pos=m.pos;n.player.eye=m.eye;
   n.camera.position.copy(m.eye);
   n.weapon.rigs.a=squad.rigFor(m);ctrl.handoff({side:'right',enabled:true});
   ai.sync();tick();
   assert.equal(ctrl.actor.role,m.role);
   const elapsed=performance.now()-start;
   const parts=ctrl.actor.parts;
   assert.equal(parts.chest.material.uniforms.slCrewNo.value,m.id+1);
   const ids=Object.values(parts).map(p=>p.geometry.uuid);
   if(seen.has(i))assert.deepEqual(ids,seen.get(i),'换人后重复创建网格');
   seen.set(i,ids);
   if(quality==='low'){
     const shared=squad.controlParts(m);
     assert.equal(shared.chest,parts.chest.geometry);
     assert.equal(shared.pack,undefined);
     assert.equal(shared.head,undefined);
   }
   return elapsed
 }
 const first=swap(0);
 for(let i=0;i<24;i++){
   const m=squad.active;
   m.kit.current=m.kit.current===4?m.id:4;
   handoff.push(swap((i+1)%4));
   for(let j=0;j<4;j++){
    start=performance.now();tick();frame.push(performance.now()-start)
   }
 }
 positions.getX=getX;
 for(const m of members)m.seat=m.id;
 start=performance.now();ai.sync();const board=performance.now()-start;
 for(const [i,body] of bodies.entries()){
   assert.equal(body.getObjectByName('SL_Rover / '+roles[i]),riders[i]);
   assert(riders[i].visible&&!body.getObjectByName('Suit / shadow').visible);
 }
 floorQueries=0;
 const riding=[];
 for(let i=0;i<60;i++){start=performance.now();ai.update(.04);riding.push(performance.now()-start)}
 assert.equal(floorQueries,0,'乘车时仍计算脚影');
 for(const m of members)m.seat=-1;
 start=performance.now();ai.sync();tick();
 const disembark=performance.now()-start;
 console.log(quality,{init,first,handoff:summarise(handoff),frame:summarise(frame),riding:summarise(riding),board,disembark});
 assert(bodies.slice(1).every(body=>body.getObjectByName('Suit / shadow').visible));
 ai.clear();
 squad.enabled=false;squad.active=null;members.length=0;
 ctrl.handoff({side:'right',enabled:true});
 ctrl.prepare(.04);n.render.frame(.04);
 assert.equal(ctrl.actor.role,slHeroSelected());
 const tris=Object.values(ctrl.actor.parts).reduce((sum,p)=>sum+p.geometry.index.count/3,0);
 assert(tris>380000,'退出小队后未恢复完整角色');
 ctrl.actor.dispose();
 assert.equal(n.scene.children.length,0);
}
