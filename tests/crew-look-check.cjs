'use strict';
// node tests/crew-look-check.cjs [offline html]
// Real suit parts, rig matrices, seat merge and LOD, without compiling WebGL.
const assert=require('node:assert/strict');
const {T,ctx,slCrewAI,slCrewSpawn,slHeroModel,rc6Catalog,rc6GeoFor,BM}=require('./smoke.cjs').loadGame();
ctx.document.createElement=()=>({style:{},append(){},setAttribute(){},remove(){}});
const camera=new T.PerspectiveCamera(),origin=new T.Vector3(),model=slHeroModel(T,true);
const nav={isWalkable:()=>true,clearLine:()=>true};
const physics={nav,groundHeight:()=>0};
const rigs=rc6Catalog.slice(0,4).map(rc6entry=>({rc6entry,blackTide:{
  geometry:rc6GeoFor(rc6entry.key,0),material:{uniforms:{skin:{value:0}}}
}}));
const roles=[['06','01','02','03'],['02','04','05','06']];
for(const quality of ['low','high']){
  const results=[];
  for(const jobs of roles){
    const members=[];
    const n={THREE:T,physics,scene:new T.Group(),quality:{name:quality},input:{touch:quality==='low'},
      render:{},events:BM(),weapon:{},game:{state:'playing'},enemies:{list:[]}};
    const squad=n.squad={members,enabled:true,rigFor:m=>rigs[m.id]};
    for(const [id,role] of jobs.entries()){
      const pos=slCrewSpawn(n,origin,id,0,members);
      assert(pos&&members.every(m=>m.pos.distanceTo(pos)>1.4),'重叠出生点');
      members.push({id,role,pos,eye:pos.clone().setY(1.68),vel:new T.Vector3(),
        alive:true,seat:-1,team:'salt',yaw:0,pitch:0,order:'hold',onGround:true});
    }
    n.player=squad.active=members[0];
    const ai=slCrewAI(n,squad);ai.reset();
    const root=m=>squad.packFor(m).parent;
    const part=(m,key)=>root(m).getObjectByName(m.role+'  /  '+key);
    function check(m){
      const body=root(m);
      assert(body.visible&&body.getObjectByName('Loadout').visible,'队友配装未显示');
      assert.equal(part(m,'chest').material.uniforms.slCrewNo.value,m.id+1,'背包标识与编队错位');
      assert.equal(part(m,'handL').geometry.attributes.position.count,
        model.parts.handL.geometry.attributes.position.count,'手指索引被重排');
      let triangles=0;
      body.traverseVisible(node=>{
        if(node.isMesh&&!node.isInstancedMesh)triangles+=node.geometry.index.count/3;
      });
      return triangles;
    }
    const mates=members.slice(1);
    const near=mates.map(check);
    for(const sign of [-1,1]){
      camera.position.set(sign*.8,1.5,1.69);
      squad.frameCrew(camera);
      assert(mates.every(m=>root(m).visible),'开场角色挡住肩位镜头');
      const a=mates[0],saved=a.pos.clone();
      a.pos.copy(camera.position).setY(0);
      squad.frameCrew(camera);assert(!root(a).visible,'近景穿过队友');
      a.pos.copy(saved);squad.frameCrew(camera);assert(root(a).visible,'离开近裁切区后未恢复');
    }
    for(const m of mates)m.pos.z-=24;
    for(let i=0;i<56;i++)ai.update(.04);
    const far=mates.map(check);
    for(const [i,m] of mates.entries()){
      assert(far[i]<near[i]*.65,'远景未减面 '+m.role);
      results.push({role:m.role,near:near[i],far:far[i]});
    }
    squad.car={pos:origin,yaw:0,steering:0,speed:0};
    members.forEach(m=>{m.seat=m.id});
    ai.sync();
    for(const m of members){
      const seat=root(m).getObjectByName('SL_Rover / '+m.role);
      assert(seat?.visible&&!squad.packFor(m).visible,'座位模型显示异常');
      assert.equal(seat.material.uniforms.slCrewNo.value,m.id+1);
      assert(seat.material.uniforms.seatPose.value.every(p=>p.elements.every(Number.isFinite)));
    }
    members.forEach(m=>{m.seat=-1;if(m.id)m.pos.z+=24});
    ai.sync();
    assert.deepEqual(mates.map(check),near,'下车后未恢复近景');
    n.player=squad.active=mates[0];ai.sync();
    assert(!root(mates[0]).visible,'切换后出现双人影');
    check(members[0]);
    ai.clear();assert.equal(n.scene.children.length,0,'返回菜单残留队友');
  }
  console.log(quality,results);
}
model.dispose();
