#!/usr/bin/env node
'use strict';

// node tests/scene-budget.cjs [path/to/game.html] [--full]
// Sample submitted triangles. Fixed-step software WebGL cannot measure real FPS.
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const {chromium}=require('playwright');
async function measure(browser){
  const file=process.argv.slice(2).find(arg=>!arg.startsWith('--'))||
    path.join(__dirname,'../dist/SALTLINE-Armory-RC24.html');
  const url=pathToFileURL(file);
  url.search='?q=low&step=1&noaudio=1&dt=0.0416666666666667';
  if(process.argv.includes('--full'))url.searchParams.set('stream','0');
  const page=await browser.newPage({offline:true,isMobile:true,hasTouch:true,deviceScaleFactor:1,
    viewport:{width:640,height:320},userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Mobile Safari/537.36'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))});
  await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:120000});
  await page.waitForFunction(()=>window.__ready&&window.__step===0,null,{timeout:120000});
  const step=async()=>{
    await page.evaluate(()=>window.__step=1);
    await page.waitForFunction(()=>window.__step===0,null,{timeout:90000,polling:50});
  };
  await step();
  const all=[];
  for(const id of ['expanded','classic']){
    await page.evaluate(id=>document.querySelector('.m-title [data-sc="'+id+'"]').click(),id);
    await step();
    const frames=await page.evaluate(()=>{
      const g=window.__G,points=g.level.cinematicPath;
      return [0,3,6,points.length-1].map(i=>{
        const {pos,look}=points[i];
        g.camera.position.fromArray(pos);
        g.camera.lookAt(...look);
        g.camera.updateMatrixWorld(true);
        g.render.frame(.04);
        const {calls,tris,res,quality,advanced}=window.__stats();
        return {i,calls,tris,res,quality,advanced,gl:g.renderer.getContext().getError()};
      });
    });
    for(const f of frames){
      assert.equal(f.quality,'low');assert.equal(f.gl,0);
      assert(f.advanced&&f.tris>0&&f.calls>0);
      assert.deepEqual(f.res,[448,224]);
    }
    all.push(...frames);
    console.log(id,frames.map(f=>f.tris).join(' '));
  }
  assert.deepEqual(errors,[]);
  const average=key=>all.reduce((a,f)=>a+f[key],0)/all.length;
  console.log('8 个固定镜头  平均三角面 '+average('tris')+'  平均绘制调用 '+average('calls'));
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-background-timer-throttling']});
  try{await measure(browser)}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
