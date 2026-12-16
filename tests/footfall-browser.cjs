'use strict';
// node tests/footfall-browser.cjs [path-to-release.html]
// Deterministic game events isolate footfall rendering from rain and puddle placement.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function check(browser, phone) {
  const page = await browser.newPage({
    offline:true, isMobile:phone, hasTouch:phone, viewport:{ width:728, height:360 },
    ...(phone ? {userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'} : {})
  });
  const errors = [];
  page.on('pageerror', err=>errors.push(String(err)));
  page.on('request', req=>{ if(/^https?:/.test(req.url())) errors.push(req.url()) });
  page.on('console', message=>{
    if(message.type()==='error' || /WebGL: INVALID|GL_INVALID|FRAMEBUFFER_INCOMPLETE/.test(message.text()))
      errors.push(message.text().slice(0,240));
  });
  const url = pathToFileURL(process.argv[2] || path.join(__dirname, '../dist/SALTLINE-Armory-RC25.html'));
  url.search = '?q=low&step=1&dt=0.04&noaudio=1';
  await page.addInitScript(()=>localStorage.setItem('saltline.settings.v1',JSON.stringify({mode:'mission',scenario:'expanded'})));
  await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:120000});
  await page.waitForFunction(()=>window.__ready && __step===0,null,{timeout:120000});
  await page.evaluate(()=>{ __G.game.start({skipIntro:true}); window.__step=3 });
  await page.waitForFunction(()=>__step===0,null,{timeout:90000});
  const result = await page.evaluate(()=>{
    const g=__G, {fx,events,player,render,renderer,game,THREE:T}=g;
    const water=fx.root.getObjectByName('fx_step_water');
    const wet=g.ground?.uniforms?.uWetG || g.mats.uniforms.wet;
    const desc=Object.getOwnPropertyDescriptor(render,'depthTexture');
    let reads=0, changedTarget=false, drawn=[];
    Object.defineProperty(render,'depthTexture',{...desc,get(){
      reads++;
      const before=renderer.getRenderTarget(), tex=desc.get.call(this);
      if(before!==renderer.getRenderTarget()) changedTarget=true;
      return tex;
    }});
    for(const name of ['fx_step_water','fx_lit','fx_add']){
      const mesh=fx.root.getObjectByName(name);
      if(mesh) mesh.onAfterRender=(_renderer,_scene,camera)=>{
        if(camera===g.camera) drawn.push(name);
      };
    }
    function frame(){
      reads=0; drawn=[];
      render.frame(.04);
      return {drawn,reads,gl:renderer.getContext().getError(),advanced:render.advanced};
    }
    function step(pos=player.pos,dt=.04){
      events.emit('player:step',{surface:'water',sprint:true,pos});
      fx.update(dt);
    }
    function land(){
      events.emit('player:land',{surface:'water',speed:7,pos:player.pos});
      fx.update(.04);
    }
    wet.value=1;
    fx.clear(); step();
    const report={phone:g.display.phone,sprint:frame(),particles:fx.stats()};
    if(water){
      const {geometry,material}=water, positions=geometry.getAttribute('position');
      const live=()=>fx.steps.stats().live;
      report.pool=fx.steps.stats();
      report.geometryOk=material.blending===T.NormalBlending && material.transparent && !material.map &&
        material.depthTest && !material.depthWrite && geometry.drawRange.count===3*report.pool.triangles;
      for(let j=0;j<geometry.drawRange.count;j++){
        const k=geometry.index.getX(j);
        if(!Number.isFinite(positions.getX(k)+positions.getY(k)+positions.getZ(k))) report.geometryOk=false;
      }
      game.pause(); step(player.pos,1);
      report.frozen=game.state==='paused' && live()===1;
      game.resume();
      fx.clear(); report.cleared=live();
      const deck=player.pos.clone(); deck.y=1.5;
      step(deck); report.upper=live();
      wet.value=.18; step(); land(); report.dry=live(); wet.value=1;
      for(let j=0;j<25;j++) step(player.pos,.02);
      report.burst=live(); fx.update(.85); report.expired=live();
      land(); report.land=frame(); report.landed=live();
      // Simulate replacing the level object, independently of fx.clear().
      const previous=g.level;
      g.level={...previous}; fx.update(.04); report.replaced=live(); g.level=previous;
      // Explicitly exercise the old particle batches too. Mobile footfalls
      // alone never draw them, so a zero read count alone would prove little.
      fx.clear(); fx.splash(player.pos,.55); fx.update(.04);
      report.splash=frame();
    }else{
      g.params.fxsoft='0';
      report.disabled=frame();
    }
    return {...report,changedTarget,errors:window.__errors};
  });
  await page.close();
  assert.deepEqual(errors,[]);
  assert.deepEqual(result.errors,[]);
  assert.equal(result.phone,phone);
  assert.equal(result.changedTarget,false,'粒子读取深度时更改了渲染目标');
  function verify(frame,names,soft=false){
    assert.equal(frame.gl,0);
    assert.equal(frame.advanced,true);
    assert.deepEqual(frame.drawn.sort(),names.sort());
    assert.equal(frame.reads>0,soft,'深度纹理读取次数 '+frame.reads);
  }
  const sprites=['fx_lit','fx_add'];
  if(phone){
    verify(result.sprint,['fx_step_water']);
    verify(result.land,['fx_step_water']);
    verify(result.splash,sprites);
    assert.equal(result.particles.lit+result.particles.add,0);
    assert(result.geometryOk && result.pool.triangles>0);
    assert.equal(result.pool.live,1);
    assert.equal(result.landed,1);
    assert.equal(result.frozen,true);
    assert.equal(result.burst,4);
    for(const key of ['cleared','upper','dry','expired','replaced']) assert.equal(result[key],0,key);
    console.log('通过   手机模拟，冲刺和落地各绘制一批水花，深度读取为零，暂停和清理正常');
  }else{
    verify(result.sprint,sprites,true);
    verify(result.disabled,sprites);
    assert(result.particles.lit>0 && result.particles.add>0);
    console.log('通过   电脑保留原粒子，深度读取保持渲染目标，关闭软粒子后停止读取');
  }
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try { await check(browser,true); await check(browser,false) } finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1});
