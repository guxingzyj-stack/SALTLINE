#!/usr/bin/env node
'use strict';

// Compare spatial acceleration against the original narrow phase, using
// identical geometry, fixed random samples and moving/removable obstacles.
const assert=require('node:assert/strict');
const {T,v_,fv,Pg,UM,su,BM,Sr}=require('./smoke.cjs').loadGame();
for(const scenario of ['classic','expanded','cold']){
  const n={THREE:T,params:{},quality:UM('low'),rng:su(4207),events:BM(),
    scene:new T.Scene(),mats:Sr.mats()};
  const phys=n.physics=v_(n);
  n.props=fv(n);n.level=Pg(n,scenario==='cold'?'classic':scenario,scenario==='cold');phys.build();
  const {minX,minZ,w:columns,h:rows,cell}=phys.nav._grid();
  const reference=v_({...n,params:{spatial:'0'}});
  reference.boxes.push(...phys.boxes);
  reference.build();
  const rng=su(925),range=(a,b)=>a+(b-a)*rng();
  const V=T.Vector3;
  let candidates=0;
  for(let j=0;j<2000;j++){
    const start=new V(range(minX,minX+columns*cell),range(.3,6),range(minZ,minZ+rows*cell));
    const dir=new V(range(-1,1),range(-.4,.5),range(-1,1)).normalize();
    const length=range(.1,52);
    candidates+=phys.spatial.segment(start.x,start.z,dir.x,dir.z,length).length;
    const a=phys.raycast(start,dir,length),b=reference.raycast(start,dir,length);
    assert.equal(a?.dist,b?.dist);assert.equal(a?.box,b?.box);
    const args=[start.x,start.z,start.y];
    assert.equal(phys.groundHeight(...args),reference.groundHeight(...args));
    const p=start.clone(),v=dir.clone().multiplyScalar(5),w=v.clone();
    const result=phys.moveCapsule(p,v,.033),target=reference.moveCapsule(start,w,.033);
    assert.deepEqual(result,target);assert(p.equals(start)&&v.equals(w));
  }
  const pct=candidates/(2000*phys.boxes.length)*100;
  assert(pct<50,'空间查询退化为全表扫描');
  const b=phys.addBox([-43.5,0,-21.5],[-42.5,2,-20.5],{noNav:true});
  b.wreck=1;
  assert(phys.spatial.near(-43,-21).includes(b));
  b.min.set(-10,0,40);b.max.set(-9,2,41);
  assert(phys.spatial.near(-9,40).includes(b));
  phys.removeBox(b);
  assert(!phys.spatial.near(-9,40).includes(b));
  console.log('通过   '+scenario+' 2000 组碰撞、地面与移动对照，动态物体移除，线段平均候选占比 '+pct.toFixed(1)+'%');
}
