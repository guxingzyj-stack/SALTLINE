'use strict';
// Compare deterministic submission costs. CPU time, GPU time and frames per
// second depend on hardware, so none is used as an acceptance threshold.
// node tests/route-budget.cjs [path to RC25 HTML] [--baseline]
const assert=require('node:assert/strict');
const {T,v_,fv,Pg,su,UM,BM,Sr,slCrewTruckPath}=require('./smoke.cjs').loadGame();
const world={THREE:T,params:{},quality:UM('low'),rng:su(4207),events:BM(),scene:new T.Scene(),mats:Sr.mats()};
world.physics=v_(world);
world.props=fv(world);
world.level=Pg(world,'classic',true);
world.physics.build();
const {root,stream}=world.level;
const all=root.getObjectByName('level-merged').children;
const camera=new T.PerspectiveCamera(74,16/9,.08,900);
const route=[new T.Vector3(-43,0,-17)];
for(const [x,z] of [[-106,-84],[22,30],[-102,84],[22,30]]){
  const target=new T.Vector3(x,0,z);
  const path=slCrewTruckPath(world.physics,route.at(-1),target);
  assert(path?.length&&path.at(-1).distanceTo(target)<5,'未到达任务区');
  route.push(...path);
}
const bytes=[],visible=[],shadows=[],batches=[];
for(let i=1;i<route.length;i++){
  const start=route[i-1],end=route[i],d=end.distanceTo(start);
  const dir=end.clone().sub(start).normalize();
  for(let k=0;k<=d;k+=.34){
    const p=start.clone().lerp(end,k/d);
    camera.position.copy(p).addScaledVector(dir,-5.7).setY(3.55);
    camera.lookAt(p.addScaledVector(dir,2.5).setY(1.31));
    camera.updateMatrixWorld(true);
    stream.update(camera,'low');
    const s=stream.stats;
    bytes.push(s.uploadedBytes);
    visible.push(s.visibleTris);
    shadows.push(s.shadowTris);
    batches.push(s.visibleBatches);
    // Model consumption by the renderer. Do not count pending ranges twice.
    for(const m of all)m.geometry.index?.clearUpdateRanges();
  }
}
function stats(a){
  a.sort((x,y)=>x-y);
  return {mean:Math.round(a.reduce((x,y)=>x+y,0)/a.length),p95:a[Math.floor(a.length*.95)],max:a.at(-1)};
}
const summary={views:bytes.length,updates:stats(bytes),visible:stats(visible),shadows:stats(shadows),
  batches:stats(batches),copyBytes:stream.stats.indexCopyBytes};
console.log('冷链四段路 · 静态场景提交',summary);
if(!process.argv.includes('--baseline')){
  assert(summary.views>1700&&summary.visible.mean>0&&summary.shadows.mean>0);
  assert(summary.updates.p95<1000000&&summary.copyBytes<8000000,'分区传输超出回归预算');
  assert(summary.visible.mean<300000&&summary.batches.mean<200,'场景提交量异常');
}
