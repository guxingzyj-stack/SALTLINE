'use strict';
// Optional Chrome/Playwright check against the offline release. Exercise the
// actual camera path and GPU textures rather than duplicating their math here.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function check(browser) {
  const page = await browser.newPage({
    offline:true, isMobile:true, hasTouch:true, viewport:{ width:640, height:320 },
    userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'
  });
  const errors = [];
  page.on('pageerror', err=>errors.push(String(err)));
  page.on('request', req=>{ if(/^https?:/.test(req.url())) errors.push(req.url()) });
  page.on('console', message=>{
    if(message.type()==='error' || /WebGL: INVALID|GL_INVALID|FRAMEBUFFER_INCOMPLETE/.test(message.text()))
      errors.push(message.text().slice(0,240));
  });
  const url = pathToFileURL(process.argv[2] || path.join(__dirname, '../dist/SALTLINE-Armory-RC25.html'));
  url.search = '?q=medium&step=1&dt=0.05&noaudio=1';
  await page.addInitScript(()=>localStorage.setItem('saltline.settings.v1',JSON.stringify({mode:'mission',scenario:'expanded'})));
  await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:120000});
  await page.waitForFunction(()=>window.__ready && __step===0,null,{timeout:120000});
  async function frames(count=2) {
    await page.evaluate(k=>window.__step=k,count);
    await page.waitForFunction(()=>__step===0,null,{timeout:90000,polling:50});
    const report = await page.evaluate(()=>{
      const {renderer,level,game,quality,camera,mats} = __G;
      const {geos,tex,advanced} = __stats();
      return { geos,tex,advanced,aspect:camera.aspect, tier:quality.name, state:game.state,
        map:level.scenario, gl:renderer.getContext().getError(), pending:mats.stats().pending };
    });
    assert.equal(report.gl,0);
    assert(report.advanced);
    assert.deepEqual(errors,[]);
    return report;
  }
  // Sample an entire round trip with camera sway, including the turnarounds.
  const tour = async map=>{
    const result = await page.evaluate(()=>{
      const {game,level,camera,time,physics,THREE,render} = __G;
      const points=level.cinematicPath;
      let length=0;
      for(let j=1;j<points.length;j++)
        length+=new THREE.Vector3(...points[j-1].pos).distanceTo(new THREE.Vector3(...points[j].pos));
      const span=2*Math.max(26,length/game.flow.titleSpeed), dt=span/2400;
      const dir=new THREE.Vector3(), pos=camera.position, nearest=new THREE.Vector3();
      let clearance=100, sight=100, fade=0, jump=0;
      const last=pos.clone();
      for(let j=0;j<2400;j++){
        time.t+=dt;
        game.update(dt);
        jump=Math.max(jump,last.distanceTo(pos));
        last.copy(pos);
        for(const box of physics.boxes){
          const d=nearest.copy(pos).clamp(box.min,box.max).distanceTo(pos);
          clearance=Math.min(clearance,d);
        }
        const hit=physics.raycast(pos,camera.getWorldDirection(dir),10);
        if(hit) sight=Math.min(sight,hit.dist);
        fade=Math.max(fade,render.post.fade);
      }
      return {clearance,sight,fade,jump};
    });
    const info=map+' '+JSON.stringify(result);
    assert(result.clearance>.5 && result.sight>2,info);
    assert(result.fade<.1 && result.jump<1,info);
    console.log('通过   '+map+' 首页往返 2400 个采样点，最小间距 '+result.clearance.toFixed(2)+' m');
  };
  await tour('expanded');
  const previous = {};
  for(const name of ['classic','expanded','classic','expanded','classic','expanded']){
    await page.evaluate(id=>document.querySelector('.m-title [data-sc="'+id+'"]').click(),name);
    const next=await frames();
    assert.equal(next.map,name);
    if(previous[name]){
      assert(next.geos<=previous[name].geos+2 && next.tex<=previous[name].tex,
        'GPU resources accumulated after returning to '+name+' '+JSON.stringify(next));
    }else{
      previous[name]=next;
      if(name==='classic') await tour(name);
    }
  }
  console.log('通过   6 次切图，几何与纹理数量稳定');
  await page.evaluate(()=>__G.game.start({skipIntro:true}));
  const before=await frames(3);
  assert.equal(before.state,'playing');
  // Inspect generated texture pixels directly. Some unused resources from the
  // other level are intentionally not uploaded again after losing the context.
  const samples=()=>page.evaluate(()=>{
    const {mats,renderer}=__G;
    const pixels=[];
    for(const key of ['paint_red','concrete','steel_worn']){
      const mat=mats.get(key);
      for(const texture of [mat.map,mat.normalMap,mat.roughnessMap]){
        const target=texture.renderTarget, sample=new Uint8Array(16);
        renderer.readRenderTargetPixels(target,target.width>>1,target.height>>1,2,2,sample);
        pixels.push(...sample);
      }
    }
    return pixels;
  });
  const original=await samples();
  assert(original.some(x=>x!==0));
  await page.evaluate(()=>{
    const gl=__G.renderer.getContext(), ext=gl.getExtension('WEBGL_lose_context');
    if(!ext) throw Error('WEBGL_lose_context unavailable');
    gl.canvas.addEventListener('webglcontextlost',()=>setTimeout(()=>ext.restoreContext(),250),{once:true});
    gl.canvas.addEventListener('webglcontextrestored',()=>window.didRestore=true,{once:true});
    ext.loseContext();
  });
  await page.waitForFunction(()=>window.didRestore,null,{timeout:90000});
  const after=await frames(3);
  assert.equal(after.state,'paused');
  assert.deepEqual(await samples(),original,'GPU surface data changed after restoration');
  assert.equal(after.pending,0);
  console.log('通过   模拟 WebGL 上下文丢失与恢复，自动暂停，9 张动态材质纹理采样一致');
  for(const [width,height] of [[390,844],[844,390],[568,320]]){
    await page.setViewportSize({width,height});
    assert(Math.abs((await frames()).aspect-width/height)<.001);
    if(width>height){
      const chart=page.locator('.sl-report .sl-port-chart svg');
      const rect=await chart.boundingBox();
      assert(rect&&rect.width>=150&&rect.height>=150&&rect.y>=0&&rect.y+rect.height<=height,
        '暂停页港区图尺寸 '+JSON.stringify(rect));
      assert.equal(await chart.locator('circle').count(),8);
      assert.equal(await chart.locator('.sl-port-relay').count(),await page.evaluate(()=>__G.game.run.relays.filter(r=>!r.cut).length));
      assert(await chart.evaluate(el=>__G.level.districts.every(d=>el.textContent.includes(d.label))));
    }
  }
  console.log('通过   横屏暂停页港区图、三个新区名称、七个补给点和当前位置');
  for(const tier of ['high','low','medium']){
    await page.evaluate(id=>document.querySelector('[data-q="'+id+'"]').click(),tier);
    assert.equal((await frames()).tier,tier);
  }
  await page.evaluate(()=>__G.game.resume());
  assert.equal((await frames()).state,'playing');
  assert.deepEqual(await page.evaluate(()=>window.__errors),[]);
  console.log('通过   恢复后切换尺寸、画质并继续游戏');
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try { await check(browser) } finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1});
