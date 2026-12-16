'use strict';
// node tests/ride-stability.cjs [offline HTML] [--desktop]
// Sample rendered pixels and shadow callbacks, then all four AI journeys
// at 25 Hz without rendering the uneventful straight sections.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const path=require('node:path'),{pathToFileURL}=require('node:url');

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    const args=process.argv.slice(2),desktop=args.includes('--desktop');
    const file=pathToFileURL(args.find(a=>a!=='--desktop')||path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html'));
    file.search='?q='+(desktop?'high':'low')+'&step=1&dt=.04&noaudio=1&crew=4&seed=4207';
    const page=await browser.newPage(desktop?{offline:true,viewport:{width:960,height:540}}:{offline:true,isMobile:true,hasTouch:true,
      viewport:{width:844,height:390},
      userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(file.href,{waitUntil:'domcontentloaded',timeout:120000});
    await page.waitForFunction(()=>window.__ready&&__step===0&&document.getElementById('boot').hidden,null,{timeout:120000});
    if(!desktop)await page.touchscreen.tap(400,140);
    await page.evaluate(()=>{
      const n=__G,{game:g,squad:q,input,physics,camera,weapon,player}=n;
      g.start({mode:'cold',skipIntro:true});n.enemies.clear();
      const car=q.car,body=car.chassis.children.find(o=>o.name==='Body'&&o.isMesh);
      const record=window.trip={shadows:[],frames:[],legs:[],ticks:0,peak:0,extension:0,times:[]};
      const check=(ok,key)=>{if(!ok)throw Error(key+' '+JSON.stringify(record))};
      const tick=()=>{
        n.time.t+=.04;n.time.frame++;
        input.update(.04);g.update(.04);
        if(!q.seated)player.update(.04);
        weapon.update(.04);q.capture();q.afterFrame();input.endFrame();
        check(g.state==='playing','unexpected state');
      };
      function begin(){
        const start=performance.now();
        check(car.ride(),car.message);record.times.push(+(performance.now()-start).toFixed(2));
        record.boarding=q.members.map(m=>[m.id,m.seat,m.pos.toArray(),m.destination?.toArray()]);
        q.afterFrame();
      }
      // A blocker at the origin must invalidate the precomputed pickup route.
      const {x,z}=car.pos;
      const wall=physics.addBox([x-.4,0,z-.4],[x+.4,3,z+.4]);
      check(!car.ride()&&!q.seated,'stale cached route');physics.removeBox(wall);
      // An expiring fragment at the bay used to cancel the entire leg.
      // It must neither invalidate pickup nor obstruct the first few metres.
      const chip=physics.addBox([x-.3,0,z-2.5],[x+.3,.52,z-1.9],{tag:'salvage/gull',noNav:true});
      chip.wreck=100;
      begin();
      for(let i=0;i<200&&car.speed<7;i++)tick();
      check(car.moving&&car.speed>=7,'vehicle stopped');
      physics.removeBox(chip);
      const root=car.chassis.parent;
      root.traverse(obj=>{if(obj.isMesh&&obj.material.transparent)throw Error('unexpected alpha '+obj.name)});
      const before=body.onBeforeShadow;
      const roof=car.chassis.getObjectByName('Roof'),crown=roof?.getObjectByName('Crown');
      check(crown&&roof.getObjectByName('CrownLight'),'roof is missing');
      record.roof=0;
      body.onBeforeShadow=function(...args){
        before.apply(this,args);
        check(body.geometry.drawRange.count<body.geometry.attributes.position.count,'shadow budget');
        record.shadows.push(n.time.frame);
      };
      crown.onBeforeRender=(_gl,_scene,eye)=>{
        if(eye!==camera)return;
        check(crown.geometry.drawRange.count===Infinity&&body.geometry.drawRange.count===Infinity,
          'colour draw range lost after shadow pass');
        record.roof++;
      };
      body.onBeforeRender=(_gl,_scene,eye)=>{if(eye===camera)record.frames.push(n.time.frame)};
      // Sample the painted chassis, not the HUD, before WebGL returns the
      // default framebuffer to the compositor. Readback is for testing only.
      const gl=n.renderer.getContext(),renderFrame=n.render.frame;
      const patch=new Uint8Array(32*18*4),center=body.geometry.boundingSphere.center.clone();
      record.light=[];record.white=0;
      n.render.frame=function(dt){
        renderFrame.call(this,dt);
        center.copy(body.geometry.boundingSphere.center).applyMatrix4(body.matrixWorld).project(camera);
        const x=Math.round((center.x+1)*.5*gl.drawingBufferWidth)-16;
        const y=Math.round((center.y+1)*.5*gl.drawingBufferHeight)-9;
        check(x>=0&&y>=0&&x+32<=gl.drawingBufferWidth&&y+18<=gl.drawingBufferHeight,'body out of frame');
        gl.readPixels(x,y,32,18,gl.RGBA,gl.UNSIGNED_BYTE,patch);
        check(gl.getError()===gl.NO_ERROR,'readback');
        let light=0,white=0;
        for(let i=0;i<patch.length;i+=4){
          light+=.2126*patch[i]+.7152*patch[i+1]+.0722*patch[i+2];
          if(Math.min(patch[i],patch[i+1],patch[i+2])>235)white++;
        }
        record.light.push(+(light/(32*18)).toFixed(1));
        record.white=Math.max(record.white,white/(32*18))
      };
      window.finishTrip=()=>{
        for(let leg=0;leg<4;leg++){
          if(leg)begin();
          const before=camera.position.clone();
          let arm=before.distanceTo(car.aimOrigin());
          for(let j=0;j<1500;j++){
            if(leg===0&&j===2)check(q.choose(car.driver.id),'driver takeover');
            if(leg===0&&j===3)check(q.choose(0),'passenger takeover');
            tick();
            const origin=car.aimOrigin(),dist=camera.position.distanceTo(origin);
            const jump=camera.position.distanceTo(before);
            record.peak=Math.max(record.peak,jump);
            record.extension=Math.max(record.extension,dist-arm);
            record.ticks++;
            if(car.speed>1&&q.members.some(m=>m.seat<0)){
              record.missing=q.members.map(m=>[m.id,m.seat,m.pos.toArray(),m.destination?.toArray(),m.order,m.busy]);
              check(false,'crew left behind');
            }
            check(!physics.raycast(origin,camera.position.clone().sub(origin).normalize(),dist),'camera clipped');
            check(root.visible&&body.visible&&root.position.distanceTo(car.pos)<1e-6,'lost chassis');
            arm=dist;before.copy(camera.position);
            if(!car.waiting&&!car.destination&&Math.abs(car.speed)<.12)break;
          }
          const distance=car.pos.distanceTo(q.target());
          check(distance<5&&car.exit(),'stalled '+car.message);
          q.afterFrame();record.legs.push(+distance.toFixed(2));
          const action=q.mission.action();
          check(action?.key===(leg%2?'deliver':'take'),'wrong arrival');
          action.run();
          if(leg===1)q.mission.action().alt.run();
          for(let i=0;i<10;i++)tick();
        }
        check(q.delivered===2,'missing cargo');
        delete record.boarding;
        return record;
      };
    });
    await page.evaluate(()=>__step=24);
    await page.waitForFunction(()=>__step===0,null,{timeout:desktop?180000:90000});
    const t=await page.evaluate(()=>finishTrip());
    assert.deepEqual(errors.concat(await page.evaluate(()=>__errors)),[]);
    assert.equal(new Set(t.frames).size,24);
    assert.equal(t.light.length,24);
    assert.equal(t.roof,24);
    assert(t.white<.1&&t.light.every((v,i)=>v>3&&(!i||Math.abs(v-t.light[i-1])<25)),JSON.stringify(t));
    assert(t.frames.every(i=>t.shadows.includes(i)),'chassis shadow lost '+JSON.stringify(t));
    assert(t.peak<1&&t.extension<.2,JSON.stringify(t));
    console.log(desktop?'桌面':'移动','通过    连续 24 帧车身亮度及投影、行驶换人、动态障碍和四段全员接送',t);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
