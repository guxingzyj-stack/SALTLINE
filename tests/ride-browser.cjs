'use strict';
// node tests/ride-browser.cjs [offline HTML]. Rendered ticks exercise the
// actual boot loop. Fast-forward only quiet intervals between input events.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');

async function exercise(browser,phone){
  const tag=phone?'mobile':'desktop';
  const page=await browser.newPage({offline:true,isMobile:phone,hasTouch:phone,
    viewport:phone?{width:844,height:390}:{width:1280,height:720},
    ...(phone?{userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'}:{})});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))});
  const file=pathToFileURL(process.argv[2]||path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html'));
  file.search='?q=low&step=1&dt=.04&noaudio=1&crew=4&seed=4207';
  async function frame(){
    await page.evaluate(()=>window.__step=1);
    await page.waitForFunction(()=>__step===0,null,{timeout:60000});
    assert.deepEqual(errors,[]);
  }
  const snap=async id=>{
    if(process.env.SL_SHOTS)await page.screenshot({path:path.join(__dirname,'../output/playwright/ride',tag+'-'+id+'.png')});
  };
  const state=()=>page.evaluate(()=>rideState());
  const tick=k=>page.evaluate(count=>advanceRide(count),k);
  const wheel=dy=>page.evaluate(deltaY=>__G.renderer.domElement.dispatchEvent(
    new WheelEvent('wheel',{bubbles:true,cancelable:true,deltaY})),dy);
  const cdp=phone?await page.context().newCDPSession(page):null;
  const contacts=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  async function center(name,id=1){
    const b=await page.locator(name).boundingBox();
    return {x:b.x+b.width/2,y:b.y+b.height/2,id};
  }
  async function brake(count){
    if(phone)await contacts('touchStart',await center('.t-jump'));
    else await page.keyboard.down('Space');
    await tick(count);
    if(phone)await contacts('touchEnd');
    else await page.keyboard.up('Space');
  }
  async function fire(){
    if(phone)await page.locator('.t-fire').tap({timeout:5000});
    else await page.mouse.click(640,360);
    await frame();
  }
  try{
    await page.goto(file.href,{waitUntil:'domcontentloaded',timeout:120000});
    await page.waitForFunction(()=>window.__ready&&window.__step===0&&document.getElementById('boot').hidden,null,{timeout:120000});
    if(phone)await page.touchscreen.tap(400,140);
    await page.evaluate(()=>{
      const {game:g,squad:q,input,weapon:w,camera,combat,enemies,events,player:p,armory}=__G;
      const phase=armory.catalog.find(item=>item.group===5).key;
      g.menus.settings.crewPicks=[phase,phase,phase,phase];
      g.start({mode:'cold',skipIntro:true});
      enemies.clear();
      const shots=[];
      events.on('weapon:fire',event=>{
        if(!q.seated)return;
        const origin=q.car.aimOrigin();
        const dir=camera.getWorldDirection(origin.clone());
        if(event.origin.distanceTo(origin)>1e-5||event.dir.dot(dir)<.95)throw Error('off-axis event');
        const screen=origin.clone().addScaledVector(dir,10).project(camera);
        if(Math.hypot(screen.x,screen.y)>1e-5)throw Error('reticle projection');
        shots.push(q.active.id);
      });
      window.advanceRide=count=>{
        for(let i=0;i<count;i++){
          input.update(.04);g.update(.04);
          if(g.state!=='playing')throw Error(g.state);
          if(!q.seated)p.update(.04);
          if(p.alive)w.update(.04);
          q.capture();q.afterFrame();input.endFrame();
        }
      };
      window.rideState=()=>({
        seat:q.active.seat,id:q.active.id,occupied:q.members.filter(m=>m.seat>=0).length,
        ammo:w.ammo,mag:w.magSize,item:w.current,shots,hits:combat.stats.hits,visible:w.root.visible,
        roof:q.car.chassis.getObjectByName('Roof').rotation.y,
        speed:q.car.speed,course:q.car.yaw,yaw:p.yaw,pitch:p.pitch,zoom:camera.fov,
        subject:q.car.aimOrigin().distanceTo(camera.position),charges:g.orbs.charges,
        aligned:camera.getWorldDirection(q.car.aimOrigin()).dot(p.forward),
        ui:document.documentElement.classList.contains('sl-riding')
      });
      if(!q.car.board())throw Error(q.car.message);
      q.afterFrame();advanceRide(80);
    });
    await frame();await snap('driver');
    const start=await state();
    assert.equal(start.seat,0);
    assert(start.occupied>=2&&!start.visible&&start.ui);
    assert(start.subject>.1&&start.aligned>.99);
    assert(await page.locator('.h-cross:not(.off) .c-dot').isVisible());
    if(phone){
      for(const id of ['.t-ads','.t-reload','.t-fire','.t-belt','.t-jump'])assert(await page.locator(id).isVisible(),id);
      for(const id of ['.t-toss','.t-kits','.t-crouch'])assert(!await page.locator(id).isVisible(),id);
    }
    await page.evaluate(()=>{
      const {camera,squad:q,enemies}=__G;
      const origin=q.car.aimOrigin(),dir=camera.getWorldDirection(origin.clone());
      const at=origin.clone().addScaledVector(dir,4);
      enemies.spawn('gull',at,{passive:true,hover:at.y,patrolRadius:.02});
      if(!enemies.raycast(origin,dir,5))throw Error('test target');
    });
    await fire();
    const hit=await state();
    assert(hit.ammo<start.ammo&&hit.hits>0&&hit.shots[0]===start.id,'driver hit '+JSON.stringify(hit));
    await page.evaluate(()=>__G.enemies.clear());
    if(phone)await page.locator('.t-reload').tap();
    else await page.keyboard.press('r');
    await tick(120);
    const full=await state();assert.equal(full.ammo,full.mag);
    if(phone){
      const stick=await center('.t-stick-hint');
      await contacts('touchStart',stick);
      stick.y-=88;
      await contacts('touchMove',stick);await tick(10);
      await contacts('touchStart',stick,await center('.t-fire',2));
      await frame();await contacts('touchEnd');
    }else{
      await page.keyboard.down('w');await tick(10);await fire();await page.keyboard.up('w');
    }
    const moving=await state();
    assert(moving.speed>0&&moving.ammo<full.ammo);
    await brake(12);
    if(phone)await page.locator('.t-belt [data-slot="2"]').tap();
    else await wheel(50);
    await tick(25);await frame();
    assert.equal((await state()).item,'pistol');
    if(phone)await page.locator('.t-phase').tap();
    else{
      assert(await page.locator('.phase-cell').isVisible());
      await page.keyboard.press('h');
    }
    await frame();
    assert.equal((await state()).charges,start.charges-1);
    if(!phone){
      await page.waitForTimeout(175); // debounce window is 160 ms
      await wheel(-50);await tick(25);
      assert.equal((await state()).item,'rifle');
      await page.keyboard.press('2');await tick(25);
      assert.equal((await state()).item,'pistol');
    }
    await page.evaluate(()=>{
      const q=__G.squad;
      if(!q.choose(q.members.find(m=>m.seat>0).id))throw Error('handoff');
    });
    await frame();await snap('passenger');
    const passenger=await state();
    assert(passenger.seat>0&&passenger.charges===start.charges);
    if(phone)assert(!await page.locator('.t-jump').isVisible());
    if(phone){
      const pos=await center('.t-ads');
      await contacts('touchStart',pos);
      await contacts('touchMove',{...pos,x:pos.x-45,y:pos.y-7});await tick(9);
      await contacts('touchEnd');
    }else{
      await page.mouse.down({button:'right'});await page.mouse.move(720,340);
      await tick(9);await page.mouse.up({button:'right'});
    }
    const aimed=await state();
    assert(Math.abs(aimed.roof-passenger.roof)>.001,'roof did not follow the seated camera');
    assert(Math.abs(aimed.yaw-passenger.yaw)>.02&&aimed.zoom<passenger.zoom&&aimed.subject<.01,'mounted look '+JSON.stringify(aimed));
    await fire();await snap('aim');
    const fired=await state();
    assert(fired.ammo<passenger.ammo&&fired.shots.at(-1)===passenger.id);
    await page.evaluate(()=>__G.game.pause());
    await page.keyboard.press('2');await frame();
    const paused=await state();
    assert.deepEqual(paused.shots,fired.shots);assert.equal(paused.ammo,fired.ammo);
    await page.evaluate(()=>{__G.game.resume();__G.squad.choose(0)});
    await frame();
    const back=await state();
    assert(back.seat===0&&back.charges===start.charges-1&&back.item==='pistol');
    await brake(24);
    if(!phone){
      await page.evaluate(()=>{
        const pad={id:'Test',mapping:'standard',connected:true,axes:[0,0,0,0],
          buttons:Array.from({length:17},()=>({pressed:false,value:0}))};
        Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]});
        dispatchEvent(new Event('gamepadconnected'));
        pad.buttons[7].pressed=true;advanceRide(2);
        pad.buttons[7].pressed=false;advanceRide(2);
        const {weapon:w,squad:q}=__G;
        if(w.ammo===w.magSize)throw Error('gamepad RT');
        pad.buttons[1].pressed=true;advanceRide(2);
        pad.buttons[1].pressed=false;advanceRide(120);
        if(!q.seated||w.ammo!==w.magSize)throw Error('gamepad B');
      });
    }
    await page.evaluate(()=>{if(!__G.squad.car.exit())throw Error(__G.squad.car.message);__G.squad.afterFrame()});
    await frame();
    const end=await state();
    assert(!end.ui&&end.visible&&end.seat<0&&end.zoom>aimed.zoom);
    assert.deepEqual(errors,[]);
    console.log('通过',tag,'驾驶、行车开火、命中、装填、切换、车上技能、乘客瞄准、暂停、换人和下车');
  }catch(err){console.error(tag,errors,await state().catch(()=>null));throw err}
  finally{await page.close()}
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{for(const phone of [true,false])await exercise(browser,phone)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
