'use strict';
// Use the real offline UI, map and session. Deterministic service ticks do not
// advance enemy AI, so these checks measure handoff rules, not combat balance.
const {chromium}=require("playwright");
const path=require("node:path"),{pathToFileURL}=require("node:url");
const assert=require("node:assert/strict");
async function exercise(browser,phone){
 const context=await browser.newContext({offline:true,isMobile:phone,hasTouch:phone,
  viewport:phone?{width:844,height:390}:{width:1152,height:648},
  ...(phone?{userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'}:{})});
 const page=await context.newPage(),errors=[];
 if(phone)await page.addInitScript(()=>localStorage.setItem('saltline.settings.v1',JSON.stringify({mode:'mission',scenario:'expanded',quality:'low'})));
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,420))});
 const file=pathToFileURL(process.argv[2]||path.resolve(__dirname,'../dist/SALTLINE-Armory-RC25.html'));
 file.search='?q=low&step=1&dt=.04&noaudio=1&seed=4207';
 const tag=phone?'mobile':'desktop';
 const shot=async id=>{
   if(process.env.SL_SHOTS){await page.waitForTimeout(120);await page.screenshot({path:path.resolve(__dirname,'../output/playwright/crew',tag+'-'+id+'.png')})}
 };
 const tap=sel=>phone?page.locator(sel).tap({timeout:90000}):page.locator(sel).click({timeout:90000});
 const step=async(count=1)=>{
   await page.evaluate(k=>window.__step=k,count);
   await page.waitForFunction(()=>__step===0,null,{timeout:60000})
 };
 try{
  await page.goto(file.href,{waitUntil:'domcontentloaded',timeout:120000});
  await page.waitForFunction(()=>window.__fatal||window.__ready&&window.__step===0,null,{timeout:120000});
  assert.equal(await page.evaluate(()=>__fatal),null);
  await page.waitForFunction(()=>document.getElementById('boot').hidden);
  assert.equal(await page.evaluate(()=>window.__G.game.menus.settings.mode),phone?'mission':'cold');
  await tap('[data-m="cold"]');
  await shot('menu');
  await tap('[data-act="lineup"]');await shot('plan');
  const job=page.locator('.sl-lineup button.sl-job').first(),oldJob=await job.textContent();
  await tap('.sl-lineup .sl-rows div:nth-child(2) button.sl-job');
  assert.notEqual(await job.textContent(),oldJob);
  await tap('.sl-lineup button[value="ok"]');
  await tap('[data-act="deploy"]');
  await page.evaluate(()=>{
    const g=__G.game;
    for(let i=0;i<300&&g.state==='intro';i++)g.update(.04);
    if(g.state!=='playing'||g.run.mode!=='cold')throw Error('deployment failed '+g.state)
  });
  await step(2);await shot('team');
  await page.evaluate(mobile=>{
    const prompt=document.querySelector('.h-prompt').getBoundingClientRect();
    const alt=document.querySelector('.sl-alternate').getBoundingClientRect();
    if(mobile){
      const button=document.querySelector('.t-interact.on.board');
      if(!button?.offsetWidth||alt.width||document.querySelector('.h-prompt.on')||!button.innerText.includes('长按驾驶'))
        throw Error('expected one touch boarding action');
      return
    }
    if(!alt.width||!prompt.width||alt.left<prompt.right&&alt.right>prompt.left&&alt.top<prompt.bottom&&alt.bottom>prompt.top)
      throw Error('overlap '+JSON.stringify([prompt,alt]))
  },phone);
  if(phone)await tap('.crew-row [data-member="1"]');
  else{
    await page.keyboard.down('Tab');await page.keyboard.press('ArrowRight');
    await shot('switch');await page.keyboard.up('Tab')
  }
  await step();
  assert.equal(await page.evaluate(()=>__G.squad.active.id),1);
  if(phone)await tap('.crew-row [data-member="0"]');
  else{
    await page.keyboard.down('Tab');await page.keyboard.press('ArrowUp');await page.keyboard.up('Tab')
  }
  await step();
  assert.equal(await page.evaluate(()=>__G.squad.active.id),0);
  if(phone)await tap('.t-interact.board');else await page.keyboard.press('f');
  await step(2);await shot('ride');
  assert.ok(await page.evaluate(()=>__G.squad.active.seat>0));
  const live=await page.evaluate(()=>{
    const n=__G,{squad:q,game:g,player:p,input}=n;
    const start=q.car.pos.clone();
    if(q.members[1].role!==g.menus.settings.crewRoles[1]||new Set(q.members.map(m=>m.role)).size!==4)throw Error('roster');
    if(!n.level.coldPort||n.level.districts.length!==6)throw Error('cold port absent');
    const grid=n.physics.nav._grid();
    if(grid.w*grid.h*grid.cell*grid.cell!==37800)throw Error('unexpected port area');
    let onboard=1,peak=0;
    for(let i=0;i<1200;i++){
      n.time.t+=.04;n.time.frame++;
      input.update(.04);g.update(.04);
      if(g.state!=='playing')throw Error('live session '+g.state);
      if(!q.seated){p.update(.04);if(p.alive)n.weapon.update(.04)}
      q.capture();n.enemies.update(.04);n.explosives.update(.04);q.afterFrame();input.endFrame();
      const seats=q.members.filter(m=>m.seat>=0).map(m=>m.seat);
      if(new Set(seats).size!==seats.length)throw Error('duplicate seat');
      onboard=Math.max(onboard,seats.length);
      peak=Math.max(peak,n.enemies.aliveCount());
      if(!q.car.waiting&&Math.abs(q.car.speed)<.12&&!q.car.destination)break
    }
    const distance=q.car.pos.distanceTo(start);
    if(distance<85||q.car.pos.distanceTo(q.target())>=5)throw Error('live car stalled '+q.car.message);
    if(peak<5||peak>7)throw Error('unexpected standard encounter budget '+peak);
    const result={distance:+distance.toFixed(1),onboard,peak,enemies:n.enemies.aliveCount()};
    g.start({mode:'cold',skipIntro:true});return result
  });
  const report=await page.evaluate(()=>{
    const n=window.__G,{game,input,player:p,squad:q,weapon:w}=n;
    const check=(ok,text)=>{if(!ok)throw Error(text+' / '+JSON.stringify({id:q.active?.id,state:game.state,stage:q.mission?.stage,msg:q.car?.message,pos:p.pos.toArray(),v:q.car?.pos.toArray(),seat:q.active?.seat,err:window.__errors}))};
    function tick(k=1){for(let i=0;i<k;i++)game.update(.04)}
    const key=(code,value)=>window.dispatchEvent(new KeyboardEvent(value?'keydown':'keyup',{code}));
    function use(){key('KeyE',true);tick(24);key('KeyE',false);input.endFrame();tick()}
    function alt(){tick();key('KeyF',true);tick();key('KeyF',false);input.endFrame();tick()}
    function wipe(){
      for(const m of q.members.slice())if(m.alive)m.damage(500);
      check(game.state==='dead','full squad loss');
      tick(41)
    }
    function retry(){
      const retries=game.run.retries;
      document.querySelector('[data-act="retry"]').click();
      tick(95);check(game.state==='playing'&&game.run.retries===retries+1,'retry')
    }
    // Isolate the handoff rules here. Full real-time routes are checked
    // separately with keyboard/touch events in an unmodified game.
    function station(name,count){
      p.pos.copy(q.target());tick();
      check(q.mission.action()?.key===name,'station '+name);
      key('KeyE',true);tick(15);key('KeyE',false);tick();
      key('KeyE',true);tick(15);
      check(q.mission.online===count-1,'must hold continuously');
      tick(14);key('KeyE',false);input.endFrame();tick();
      check(q.mission.online===count,'connected '+name)
    }
    function dock(){
      tick(1130);
      check(q.mission.stage==='hold'&&q.mission.timer===15,'waiting cannot skip shore');
      station('shore',1);tick(400);
      check(q.mission.timer===30&&q.mission.stage==='hold','waiting cannot skip beacon');
      station('lamp',2);tick(380);
      check(q.mission.stage==='escape'&&q.delivered===q.checkpoint.delivered,'boat arrived')
    }
    const start=()=>{game.start({mode:'cold',skipIntro:true});tick()};
    check(q.enabled&&q.members.length===4&&game.run.scenario==='classic','start');
    const a=q.active,b=q.members[1],origin=p.pos.clone();
    p.damage(24);w.ammo=1;game.orbs.stock[0]=0;
    key('KeyW',true);input.update(.04);
    check(q.choose(1)&&!q.choose(2),'single pending');
    tick();check(q.active===b&&a.health===76&&a.pos.distanceTo(origin)<.35&&w.ammo!==1&&!input.down('forward'),'transfer '+[a.health,a.pos.distanceTo(origin),w.ammo,input.down('forward')]);
    key('KeyW',false);
    q.choose(0);tick();
    check(p.health===76&&w.ammo===1&&game.orbs.stock[0]===0,'private resources');
    q.choose(1);b.damage(150);tick();check(q.active===a,'target invalid');
    start();
    const nextId=w.slots[1].id;
    w.switchTo(nextId);q.choose(1);tick(25);q.choose(0);tick();
    check(!w.pending&&w.current===nextId,'background visual transition');
    start();
    p.damage(500);check(game.state==='playing'&&q.active.down===15,'down');
    tick(35);const left=q.active.down;
    game.pause();tick(20);check(q.active.down===left,'paused clock');game.resume();
    tick(39);check(q.active.id===0,'early automatic handoff');tick();
    check(q.active.id!==0&&Math.abs(q.members[0].down-12)<.01,'automatic handoff');
    const first=q.members[0];q.members.forEach(m=>m.order='hold');
    p.pos.copy(first.pos);p.pos.x+=1;p.eye.copy(p.pos);p.eye.y+=1.6;
    key('KeyE',true);tick(30);key('KeyE',false);tick();key('KeyE',true);tick(55);
    check(!first.alive,'rescue interrupted');tick(21);key('KeyE',false);
    check(first.alive&&first.revived,'continuous rescue');
    first.damage(200);check(first.retired&&game.state==='playing','one rescue limit');
    wipe();retry();check(q.delivered===0&&q.active.id===0,'retry before first box');
    start();
    use();check(q.seated&&q.active.seat===0,'manual board');
    const initialPos=q.car.pos.clone();
    key('KeyW',true);
    for(let k=0;k<16;k++){input.update(.04);tick();input.endFrame()}
    key('KeyW',false);key('Space',true);input.update(.04);tick(20);
    check(q.car.pos.distanceTo(initialPos)>.1&&Math.abs(q.car.speed)<.12,'manual drive and brake');
    key('Space',false);input.update(.04);input.endFrame();
    use();check(!q.seated,'manual exit');
    start();
    const casualty=q.members[1];casualty.damage(200);
    tick(170);check(casualty.alive&&casualty.revived,'AI rescue');
    start();alt();check(q.seated&&q.active.seat>0,'ride');
    const routes=[];
    function arrive(switchDriver=false){
      let switched=false;
      for(let i=0;i<1800;i++){
        tick();
        if(switchDriver&&!switched&&q.car.speed>2){
          const driver=q.car.driver,passenger=q.active;
          check(q.choose(driver.id),'select driver');tick();
          check(q.active===driver&&driver.seat===0&&passenger.seat>0,'physical seats');
          q.choose(passenger.id);tick();switched=true
        }
        if(!q.car.waiting&&Math.abs(q.car.speed)<.12&&!q.car.destination)break;
      }
      const range=q.car.pos.distanceTo(q.target());
      check(range<5&&(!switchDriver||switched),'arrive '+range);
      routes.push(+range.toFixed(2));use();check(!q.seated,'exit')
    }
    arrive(true);check(!q.car.driver,'driver returns to squad');
    use();check(q.cargo===q.active.id,'pickup');
    alt();check(q.cargo==='car'&&q.seated,'auto load');
    arrive();use();check(q.delivered===1&&q.checkpoint,'delivery A');
    const clock=game.run.time,pointA=q.checkpoint;
    wipe();retry();check(q.delivered===1&&q.cargo==='delivered'&&game.run.time>=clock-1,'retry checkpoint A');
    check(q.members[1].kit.slots[1].reserve!==null,'unlimited resource');
    check(q.car.save().pos.join()===pointA.vehicle.pos.join(),'parking continuity');
    const kit=JSON.stringify(pointA.members[1].kit);
    q.members[1].kit.slots[0].ammo=0;
    check(JSON.stringify(pointA.members[1].kit)===kit,'checkpoint alias');
    use();check(q.mission.stage==='hold','first delivery branch');
    dock();
    p.pos.copy(n.level.extraction.pos);use();
    check(game.state==='complete'&&q.delivered===1,'first box ending');
    tick(90);start();alt();arrive();use();alt();arrive();use();
    check(q.mission.stage==='choice','second run');
    alt();check(q.mission.stage==='collect','accept side');
    alt();check(q.seated,'request second ride');
    arrive();use();check(q.cargo===q.active.id,'second pickup');
    alt();check(q.seated&&q.cargo==='car','second loaded');
    arrive();use();check(q.delivered===2,'delivery B');
    wipe();retry();
    check(q.delivered===2&&q.mission.stage==='call'&&q.cargo==='delivered','retry B');
    use();check(q.mission.stage==='hold','call');
    const before=q.mission.timer;game.pause();tick(20);
    check(q.mission.timer===before,'hold paused');game.resume();
    // Squad AI keeps firing even in these service-only ticks. Its kills
    // advance the dock on the next tick, independently of the run clock.
    const clockStart=game.run.time,dockPos=q.mission.dock;
    let defeats=0,bonus=0;
    const off=n.events.on('enemy:killed',ev=>{
      const pos=ev.pos||ev.enemy?.pos;
      if(pos&&Math.hypot(pos.x-dockPos.x,pos.z-dockPos.z)<=36)defeats++
    });
    for(let frame=1;frame<=100;frame++){
      bonus=Math.min(6,defeats*2);
      tick();
      const expected=before+frame*.04+bonus;
      check(Math.abs(game.run.time-clockStart-frame*.04)<1e-6,'single run clock '+frame);
      check(Math.abs(q.mission.timer-expected)<1e-6,'dock clock '+frame+' expected '+expected+' actual '+q.mission.timer)
    }
    off();
    station('shore',1);wipe();retry();
    check(q.delivered===2&&q.mission.stage==='call'&&!q.mission.online&&!q.mission.timer,'wipe during defense');
    use();dock();
    p.pos.copy(n.level.extraction.pos);tick();check(game.state==='playing','require manual confirmation');
    use();check(game.state==='complete','complete');
    tick(90);
    return {routes,bonus,issues:window.__errors}
  });
  console.log(tag,live,report);assert.deepEqual(report.issues,[]);
  await step();await shot('complete');
  await page.evaluate(()=>{
   const n=window.__G,q=n.squad,g=n.game;
   g.menus.settings.crew=2;
   g.start({mode:'holdout',skipIntro:true});
   if(q.members.length!==2||q.car||q.mission||n.level.coldPort||n.physics.nav._grid().w!==210)throw Error('stale mission');
   for(let i=0;i<125;i++)g.update(.04);
   q.members[1].damage(500);q.members[1].order='hold';
   for(let i=0;i<380;i++)g.update(.04);
   if(!q.members[1].retired||g.state!=='playing')throw Error('personal timeout');
   g.run.queue.length=0;n.enemies.clear();g.update(.04);
   if(!q.members[1].retired||g.run.waveOn)throw Error('rest should not reset');
   for(let i=0;i<300;i++)g.update(.04);
   if(!q.members[1].alive||g.run.wave!==2)throw Error('return on next wave');
   g.menus.settings.crew=1;
   g.start({mode:'mission',skipIntro:true});
   if(q.enabled||q.members.length||!g.run.relays.length)throw Error('solo fallback')
  });
  assert.deepEqual(errors,[]);
 }catch(e){console.error(tag,errors.slice(0,2),await page.evaluate(()=>window.__errors?.slice(0,3)).catch(()=>[]));throw e}
 finally{await context.close()}
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{for(const phone of [false,true])await exercise(browser,phone)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
