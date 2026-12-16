'use strict';

// node tests/ground-browser.cjs [path-to-release.html] [--phone-only | --sprint]
// Read the final, tone-mapped framebuffer before the browser can discard it.
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const file = process.argv.slice(2).find(arg=>!arg.startsWith('--')) ||
  path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html');

// Injected only in the offline test page. Read before browser compositing.
function installMeter(){
  window.makeGroundMeter=gl=>{
    const width=gl.drawingBufferWidth,rows=Math.floor(gl.drawingBufferHeight/3);
    const count=width*rows,pixels=new Uint8Array(4*count);
    let previous=null;
    return ()=>{
      if(__G.renderer.getRenderTarget()!==null || gl.drawingBufferWidth!==width ||
        Math.floor(gl.drawingBufferHeight/3)!==rows)throw Error('主画面尺寸或渲染目标异常');
      gl.readPixels(0,0,width,rows,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
      let white=0,sum=0;
      for(let j=0;j<pixels.length;j+=4){
        const r=pixels[j],green=pixels[j+1],b=pixels[j+2];
        if(Math.min(r,green,b)>=242)white++;
        sum+=54*r+183*green+19*b;
      }
      const mean=sum/(256*count),delta=previous===null?0:Math.abs(mean-previous);
      previous=mean;
      return {gl:gl.getError(),mean,white:white/count,delta};
    };
  };
}

async function sprint(page){
  await page.touchscreen.tap(365,140);
  await page.evaluate(()=>{
    const g=__G,{game,player,input,render}=g;
    game.menus.settings.weather='storm';
    game.menus.applySettings('weather');
    game.start({skipIntro:true});
    // A continuous puddle on the west road of the expanded map.
    player.pos.set(-44.25,0,-16.25);
    player.yaw=0;player.pitch=-.28;player.invulnerable=true;
    const update=input.update,frame=render.frame,read=makeGroundMeter(g.renderer.getContext());
    const run=window.roadTest={frames:[],running:0,splashes:0};
    g.events.on('player:step',e=>{if(e.surface==='water')run.splashes++});
    input.update=function(dt){
      update.call(this,dt);
      this.move.x=0;this.move.y=1;this.sprint=true;
    };
    render.frame=function(dt){
      const value=frame.call(this,dt);
      run.frames.push(read());
      if(player.sprinting)run.running++;
      return value;
    };
  });
  for(let j=0;j<4;j++){
    await page.evaluate(()=>window.__step=10);
    await page.waitForFunction(()=>__step===0,null,{timeout:90000});
  }
  const data=await page.evaluate(()=>({...roadTest,phone:__G.display.phone,
    distance:-16.25-__G.player.pos.z,errors:window.__errors}));
  const {frames,running,splashes,distance}=data;
  assert.deepEqual(data.errors,[]);
  assert(data.phone && frames.length===40 && running>=35 && distance>9 && splashes>=3);
  assert(frames.every(f=>f.gl===0 && f.white<.03 && f.delta<52 && f.mean>5));
  console.log('通过   手机模拟连续冲刺 40 帧，移动 '+distance.toFixed(2)+' m，'+splashes+' 次涉水，最高近白占比 '+
    (100*Math.max(...frames.map(f=>f.white))).toFixed(3)+'%，最大平均亮度变化 '+Math.max(...frames.map(f=>f.delta)).toFixed(2)+'/255');
}

async function check(browser,phone){
  const running=process.argv.includes('--sprint');
  const page = await browser.newPage({
    offline:true, isMobile:phone, hasTouch:phone, deviceScaleFactor:1,
    viewport:running?{width:720,height:336}:{width:512,height:280},
    ...(phone ? {userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'} : {})
  });
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
  page.on('console',m=>{
    if(m.type()==='error'||/WebGL: INVALID|GL_INVALID|FRAMEBUFFER_INCOMPLETE/.test(m.text()))
      errors.push(m.text().slice(0,240));
  });
  const url=pathToFileURL(file);
  await page.addInitScript(installMeter);
  url.search=running?'?step=1&dt=0.0416666666666667&noaudio=1&q=medium':
    '?step=1&dt=0.04&autostart=1&noaudio=1&q='+(phone?'low':'high');
  await page.addInitScript(()=>localStorage.setItem('saltline.settings.v1',JSON.stringify({mode:'mission',scenario:'expanded'})));
  await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:120000});
  await page.waitForFunction(()=>window.__ready && __step===0,null,{timeout:120000});
  if(running){
    await sprint(page);
    await page.close();
    assert.deepEqual(errors,[]);
    return;
  }
  const run=await page.evaluate(phone=>{
    const g=__G,{ground,render,renderer,camera,player,game,fx}=g;
    const gl=renderer.getContext(),menus=game.menus,dt=.05;
    menus.settings.tod='noon';
    menus.settings.weather='storm';
    menus.applySettings('weather');
    const tiers=phone?['low','medium','high']:['high'];
    const frames=[],cells=new Set();
    const offset=render.sunDir.clone().multiplyScalar(-1.72/render.sunDir.y);
    const read=makeGroundMeter(gl);
    let wet=0;
    for(let i=0;i<27;i++){
      const tier=tiers[Math.floor(i*tiers.length/27)];
      if(g.quality.name!==tier){
        menus.settings.quality=tier;
        menus.applySettings('quality');
      }
      // Strafe through the long puddles near (-13,7), facing the reflected
      // midday sun. A short vertical bob brings the glint in and out of view.
      const x=-7.3-i*.4,z=6.9+.12*Math.sin(.6*i);
      player.pos.set(x,0,z);
      if(ground.isPuddle(x,z)){
        wet++;
        if(i%4===0)g.events.emit('player:step',{surface:'water',sprint:true,pos:player.pos});
      }
      camera.position.set(x+offset.x,1.72+.065*Math.sin(.9*i),z+offset.z);
      camera.rotation.set(-.57+.025*Math.sin(.9*i),Math.atan2(offset.x,offset.z),0,'YXZ');
      cells.add(Math.floor(camera.position.x/8)+','+Math.floor(camera.position.z/8));
      g.time.t+=dt;
      ground.update(dt);fx.update(dt);
      render.frame(dt);
      frames.push({i,tier,actual:g.quality.name,planar:g.quality.planar,msaa:g.quality.msaa,
        active:ground.planar.active,on:ground.uniforms.uReflOn.value,advanced:render.advanced,
        ...read()});
    }
    return {frames,wet,cells:cells.size,phone:g.display.phone,rain:ground.rainLevel,errors:window.__errors};
  },phone);
  await page.close();
  assert.deepEqual(errors,[]);
  assert.deepEqual(run.errors,[]);
  assert.equal(run.phone,phone);
  assert(run.cells>=3 && run.wet>=12 && run.rain>0,JSON.stringify({cells:run.cells,wet:run.wet,rain:run.rain}));
  const device=phone?'手机模拟':'电脑';
  for(const tier of new Set(run.frames.map(f=>f.tier))){
    const frames=run.frames.filter(f=>f.tier===tier);
    const white=Math.max(...frames.map(f=>f.white)),jump=Math.max(...frames.map(f=>f.delta));
    console.log(device,tier,frames.length+' 帧，最高白像素占比 '+(100*white).toFixed(3)+'%，最大平均亮度变化 '+jump.toFixed(2)+'/255');
  }
  for(const f of run.frames){
    const detail=device+' '+JSON.stringify(f);
    assert(f.actual===f.tier && f.gl===0 && f.advanced,detail);
    assert(phone ? f.planar===0 && f.msaa===0 && !f.active && f.on===0 :
      f.planar>0 && f.active && f.on===1,detail);
    // Small highlights are expected. Reject broad flashes, black frames, or
    // large shifts in average luminance, including across quality changes.
    assert(f.white<.05 && f.mean>5 && f.delta<52,detail);
  }
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    await check(browser,true);
    if(!process.argv.includes('--phone-only')&&!process.argv.includes('--sprint'))await check(browser,false);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
