'use strict';
// Run with node tests/lineup-browser.cjs [offline html]. Use SL_SHOTS=1 for review frames.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
async function check(browser,phone){
  const tag=phone?'mobile':'desktop',errors=[];
  const page=await browser.newPage({offline:true,isMobile:phone,hasTouch:phone,
    viewport:phone?{width:844,height:390}:{width:1366,height:768},
    ...(phone?{userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'}:{})});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))});
  const file=pathToFileURL(process.argv[2]||path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html'));
  file.search='?q=low&step=1&dt=.04&noaudio=1&seed=4207';
  const tap=css=>phone?page.locator(css).tap({timeout:12000}):page.locator(css).click({timeout:12000});
  const snap=async name=>{
    if(process.env.SL_SHOTS)await page.screenshot({path:path.join(__dirname,'../output/playwright/lineup',tag+'-'+name+'.png')})
  };
  const open=async()=>{
    await page.goto(file.href,{waitUntil:'domcontentloaded',timeout:120000});
    await page.waitForFunction(()=>window.__ready&&window.__step===0&&document.getElementById('boot').hidden,null,{timeout:120000});
    await tap('[data-m=cold]');await tap('[data-act=lineup]');
    await page.waitForFunction(()=>[...document.querySelectorAll('.lu-member img')].every(el=>el.naturalWidth>70))
  };
  const bounds=async()=>{
    const issues=await page.evaluate(()=>[...document.querySelectorAll('.sl-lineup,.sl-rows,.sl-rows>div,.lu-member,.lu-loadout,.lu-issued,button.sl-job,.lu-grid,.lu-option,.sl-lineup footer')].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(el=>[el.className,el.clientWidth,el.scrollWidth]));
    assert.deepEqual(issues,[])
  };
  const pick='.sl-rows>div:first-child .lu-loadout';
  try{
    await open();await snap('setup');await bounds();
    const initial=await page.locator(pick).getAttribute('data-art');
    await tap(pick);await bounds();await snap('grid');
    assert.equal(await page.locator('.lu-option').count(),26);
    await tap('.lu-picker nav button:nth-child(3)');
    assert.equal(await page.locator('.lu-option').count(),3);
    await tap('.lu-option[data-art=n5]');
    assert.equal(await page.locator(pick).getAttribute('data-art'),'n5');
    await tap('.sl-lineup [value=cancel]');await tap('[data-act=lineup]');
    assert.equal(await page.locator(pick).getAttribute('data-art'),initial);
    await tap(pick);await tap('.lu-option[data-art=n5]');
    if(phone){
      for(const [width,height] of [[667,375],[568,320],[360,725],[844,390]]){
        await page.setViewportSize({width,height});await page.waitForTimeout(180);await snap('w'+width);await bounds()
      }
    }
    await tap('.sl-lineup [value=ok]');await page.reload({waitUntil:'domcontentloaded',timeout:120000});
    await page.waitForFunction(()=>window.__ready&&window.__step===0&&document.getElementById('boot').hidden,null,{timeout:120000});
    if(phone)await page.touchscreen.tap(400,140);
    await page.evaluate(()=>{
      const {game:g,squad:q,weapon:w,armory,input:r}=__G;
      if(g.menus.settings.crewPicks?.[0]!=='n5')throw Error('choice not persisted');
      window.oldPresets=JSON.stringify(armory.state);
      g.start({mode:'cold',skipIntro:true});
      window.runTick=k=>{
        for(let i=0;i<k;i++){
          r.update(.04);g.update(.04);w.update(.04);q.capture();q.afterFrame();r.endFrame()
        }
      };
      runTick(2);
      for(const m of q.members){
        const ids=m.kit.slots.map(s=>s.art);
        if(ids.length!==2||new Set(ids).size!==2||q.rigFor(m).slot.art!==ids[0])throw Error('pair '+m.id)
      }
      if(w.slots.length!==2||w.slots[1].art!=='n5'||w.switchTo('lmg'))throw Error('slots')
    });
    await page.evaluate(()=>window.__step=1);
    await page.waitForFunction(()=>__step===0,null,{timeout:60000});await snap('field');
    assert.equal(await page.locator(phone?'.t-belt button:visible':'.h-slot:visible').count(),2);
    assert.equal(await page.locator('.crew-row .sl-portrait img').count(),4);
    const free=await page.evaluate(()=>document.querySelector('.crew-strip').getBoundingClientRect().top-
      document.querySelector('.h-obj').getBoundingClientRect().bottom);
    assert.ok(free>=4,'roster clearance '+free);
    if(phone)await tap('.t-belt button[data-slot="2"]');else await page.keyboard.press('2');
    await page.evaluate(()=>runTick(28));
    assert.equal(await page.evaluate(()=>__G.weapon.art),'n5');
    if(phone)await tap('.t-phase');else await page.keyboard.press('h');
    const list=await page.evaluate(()=>{
      const {game:g,squad:q,weapon:w,armory}=__G;
      runTick(2);
      if(g.orbs.charges!==2)throw Error('phase on foot');
      w.ammo=7;
      const move=id=>{if(!q.choose(id))throw Error('handoff '+id);runTick(1)};
      const pairs=q.members.map(m=>m.kit.slots.map(s=>s.art));
      for(const id of [1,2,3,0]){
        move(id);
        if(w.slots.some((s,i)=>s.art!==pairs[id][i])||w.slots.length!==2)throw Error('stale slot');
        if(id&&g.orbs.charges!==3)throw Error('shared charges')
      }
      if(w.ammo!==7||g.orbs.charges!==2||w.art!=='n5')throw Error('lost private loadout');
      g.menus.settings.crew=1;
      g.start({mode:'mission',skipIntro:true});runTick(1);
      if(w.slots.length!==5||!w.slots.every((s,i)=>s.art===armory.state.ids[i])||JSON.stringify(armory.state)!==oldPresets)throw Error('solo presets');
      return pairs
    });
    assert.deepEqual(errors,[]);
    console.log(tag,'OK',JSON.stringify(list))
  }catch(e){console.error(tag,errors);await snap('error');throw e}
  finally{await page.close()}
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{for(const phone of [false,true])await check(browser,phone)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
