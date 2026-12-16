'use strict';
// node tests/district-browser.cjs [release.html] [--capture]
// Fixed views of all six new sites. --capture retains original WebGL frames.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const capture=process.argv.includes('--capture');
const out=path.join(__dirname,'../output/districts');
const shots={
  classic:[
    ['机修车间',[-53.25,2.7,-5.7],[-59.91,2.14,-12.1],48,'noon'],
    ['冷链货站',[-24,2.43,-34],[-18.5,2.93,-46.5],56,'noon'],
    ['铁路货场',[-21.5,5.65,28.9],[-9,5.55,45],54,'dusk']
  ],
  expanded:[
    ['净水工区',[-43,2.38,-.28],[-54.6,3.48,-11.55],53,'noon'],
    ['雷达中心',[-26,4.2,-30.5],[-18,4.55,-47],50,'dusk'],
    ['潮汐电站',[.39,2.57,34.68],[-9.1,2.84,44.3],59,'noon']
  ]
};
async function inspect(browser){
  if(capture)fs.mkdirSync(out,{recursive:true});
  const file=process.argv.slice(2).find(a=>!a.startsWith('--'))||
    path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html');
  const url=pathToFileURL(file);
  url.search='?q=high&step=1&noaudio=1&dt=0.0416666666666667';
  const page=await browser.newPage({offline:true,deviceScaleFactor:1,
    viewport:capture?{width:1280,height:720}:{width:640,height:360}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,240))});
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:120000});
  const ready=()=>page.waitForFunction(()=>window.__ready&&window.__step===0,null,{timeout:120000});
  const step=async()=>{await page.evaluate(()=>window.__step=1);await ready()};
  await ready();await step();
  for(const [id,points] of Object.entries(shots)){
    await page.evaluate(id=>document.querySelector('.m-title [data-sc="'+id+'"]').click(),id);
    await step();
    for(const [label,pos,target,fov,tod] of points){
      const result=await page.evaluate(({label,pos,target,fov,tod,capture})=>{
        const {game,camera,render,level,renderer,ground,scene}=__G;
        const site=level.districts.find(s=>s.label===label);
        const lamps=site.lamps,menu=game.menus;
        Object.assign(menu.settings,{tod,weather:'drizzle'});menu.applySettings('weather');
        camera.position.fromArray(pos);camera.fov=fov;camera.updateProjectionMatrix();
        camera.lookAt(...target);camera.updateMatrixWorld(true);
        render.fade=0;ground.update(.04);render.frame(.04);render.frame(.04);
        const {calls,tris,quality}=__stats();
        const pool=scene.children.filter(l=>l.isPointLight&&'busy' in l.userData);
        const lit=lamps.filter(([x,y,z])=>pool.some(l=>l.position.x===x&&
          l.position.y===y&&l.position.z===z&&l.intensity>0)).length;
        const png=capture?renderer.domElement.toDataURL('image/png'):null;
        return {calls,tris,quality,lit,pool:pool.length,png,error:renderer.getContext().getError()};
      },{label,pos,target,fov,tod,capture});
      assert.equal(result.error,0);assert.equal(result.quality,'high');
      assert.equal(result.pool,6);assert.equal(result.lit,2,label+' 局部灯光');
      assert(result.tris>0&&result.calls>0);
      if(capture)fs.writeFileSync(path.join(out,label+'.png'),Buffer.from(result.png.split(',')[1],'base64'));
      console.log(label,result.tris,'三角面',result.calls,'次绘制，局部灯光 2/2');
    }
    const left=await page.evaluate(()=>{
      const {render,camera,scene}=__G;
      camera.position.set(0,2,0);render.lightPool.update(.04);
      return scene.children.filter(l=>l.isPointLight&&l.userData.busy===false&&l.intensity>0).length;
    });
    assert.equal(left,0,'离开地标后仍有空闲光源点亮');
  }
  assert.deepEqual(errors,[]);
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-background-timer-throttling']});
  try{await inspect(browser)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
