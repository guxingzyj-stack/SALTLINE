'use strict';
// Real-time, offline play from the title screen. Only browser input is sent.
// No game stepping, injected storage, direct damage or warp to the dock.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');

const file=pathToFileURL(process.argv[2]||path.resolve(__dirname,'../dist/SALTLINE-Armory-RC25.html'));
const output=path.resolve(__dirname,'../output/playwright/cold-retry');
async function attempt(browser,phone){
  const name=phone?'touch':'desktop';
  const page=await browser.newPage({offline:true,isMobile:phone,hasTouch:phone,
    viewport:phone?{width:844,height:390}:{width:1024,height:576},
    ...(phone?{userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'}:{})});
  page.setDefaultTimeout(200000);
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('request',request=>{if(/^https?:/.test(request.url()))errors.push(request.url())});
  const click=selector=>phone?page.locator(selector).tap():page.locator(selector).click();
  const shot=id=>page.screenshot({path:path.join(output,name+'-'+id+'.jpg'),quality:93});
  const read=()=>page.evaluate(()=>{
    const {game,player,weapon,squad}=window.__G;
    return {state:game.state,stage:squad.mission.stage,hp:player.health,ammo:weapon.ammo,
      x:player.pos.x,z:player.pos.z,yaw:player.yaw,count:squad.members.length,
      delivered:squad.delivered,online:squad.mission.online,retries:game.run.retries,errors:window.__errors}
  });
  const touch=phone?await page.context().newCDPSession(page):null;
  const send=(type,...touchPoints)=>touch.send('Input.dispatchTouchEvent',{type,touchPoints});
  async function center(selector){
    const rect=await page.locator(selector).boundingBox();
    assert(rect,selector);
    return {id:1,x:rect.x+rect.width/2,y:rect.y+rect.height/2}
  }
  try{
    await page.goto(file.href,{waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>window.__ready&&document.getElementById('boot').hidden);
    await click('[data-m=cold]');await click('.m-title [data-d=brutal]');
    await click('[data-act=lineup]');await click('.sl-count button[value="1"]');
    await click('.sl-lineup button[value=ok]');await click('[data-act=deploy]');
    await page.waitForFunction(()=>__G.game.state==='playing');
    await page.waitForTimeout(450);
    const start=await read();
    assert.equal(start.count,1);
    if(phone){
      for(const key of ['.t-fire-l','.t-fire']){
        const before=await read();
        await send('touchStart',await center(key));
        try{await page.waitForFunction(ammo=>__G.weapon.ammo<ammo,before.ammo,{timeout:6000})}
        finally{await send('touchEnd')}
        await page.waitForTimeout(250);
        console.log(key,before.ammo,(await read()).ammo)
      }
    }
    // Cross the west yard and stay exposed to the opening patrol.
    const stick=phone?await center('.t-stick-hint'):null;
    if(phone)await send('touchStart',stick);
    else{await page.keyboard.down('s');await page.keyboard.down('a')}
    try{
      for(let i=0;i<135;i++){
        const v=await read();
        if(v.state==='dead'||v.x<=-67.7)break;
        if(phone){
          const x=-68-v.x,z=-27-v.z,len=Math.hypot(x,z);
          const s=Math.sin(v.yaw),c=Math.cos(v.yaw);
          await send('touchMove',{id:1,x:stick.x+60*(x*c-z*s)/len,y:stick.y+60*(x*s+z*c)/len})
        }
        await page.waitForTimeout(140)
      }
    }finally{
      if(phone)await send('touchEnd');
      else{await page.keyboard.up('s');await page.keyboard.up('a')}
    }
    const retry=page.locator('[data-act=retry]');
    await retry.waitFor({state:'visible',timeout:90000});
    await page.waitForTimeout(450);
    const failed=await read();
    assert.equal(failed.state,'dead');assert.equal(failed.hp,0);
    assert.equal(await retry.innerText(),'重试');
    const heading=page.locator('.m-dead .m-h');
    assert.equal(await heading.innerText(),'全员倒地');
    assert.equal(await heading.evaluate(el=>{
      const range=document.createRange();range.selectNodeContents(el);
      return range.getClientRects().length
    }),1,'failure title should fit on one line');
    await shot('failed');await click('[data-act=retry]');
    await page.waitForFunction(()=>__G.game.state==='playing'&&__G.game.run.retries===1);
    await page.waitForTimeout(320);await shot('resumed');
    const back=await read();
    assert.equal(back.stage,'collect');assert.equal(back.delivered,0);assert.equal(back.online,0);
    assert.equal(back.hp,100);assert.equal(back.ammo,start.ammo);assert.equal(back.count,1);
    assert.equal(back.x,start.x);assert.equal(back.z,start.z);
    assert.deepEqual(back.errors,[]);assert.deepEqual(errors,[]);
    console.log('PASS',name,back)
  }catch(e){
    await shot('error').catch(()=>{});throw e
  }finally{await page.context().close()}
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu',
    '--ignore-gpu-blocklist','--enable-unsafe-swiftshader',...(process.platform==='win32'?['--use-angle=d3d11']:[])]});
  try{for(const phone of [false,true])await attempt(browser,phone)}
  finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
