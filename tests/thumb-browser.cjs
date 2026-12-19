'use strict';
// Offline Chrome with touch events. Step frames to check input between renders.
const {chromium}=require('playwright');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const file=pathToFileURL(path.resolve(process.argv[2]||'dist/SALTLINE-Armory-RC25.html'));
file.search='?q=low&step=1&dt=.04&noaudio=1&crew=4&seed=4207';
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({offline:true,isMobile:true,hasTouch:true,viewport:{width:896,height:414},
   userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'});
 const errors=[],cdp=await page.context().newCDPSession(page);
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url().slice(0,100))});
 const send=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
 const point=async(selector,id=1)=>{
   const b=await page.locator(selector).boundingBox();
   assert(b&&b.width&&b.height,selector);
   return {id,x:b.x+b.width/2,y:b.y+b.height/2}
 };
 const frames=async(n=1)=>{
   await page.evaluate(n=>window.__step=n,n);
   await page.waitForFunction(()=>__step===0,null,{timeout:45000})
 };
 const shot=async name=>{
   if(process.env.SL_SHOTS)await page.screenshot({path:'output/rc25-thumb/'+name+'.png'})
 };
 try{
   await page.goto(file.href,{waitUntil:'domcontentloaded',timeout:150000});
   await page.waitForFunction(()=>window.__ready&&window.__step===0&&document.getElementById('boot').hidden,null,{timeout:150000});
   await page.locator('[data-m="cold"]').tap();
   await page.locator('[data-act="deploy"]').tap();
   await page.evaluate(()=>{const g=__G.game;for(let i=0;i<300&&g.state==='intro';i++)g.update(.04)});
   await frames(2);
   for(const [width,height,lefty=false,grip='duo',size='md'] of [
     [896,414],[844,390,true],[667,375],[568,320,false,'duo','lg'],
     [740,328,true,'claw'],[1024,768,false,'duo','lg'],[844,390]
   ]){
     const name=[width,height,lefty?'left':'right',grip,size].join('-');
     await page.setViewportSize({width,height});
     await page.evaluate(({lefty,grip,size})=>{
       document.documentElement.dataset.touchSize=size;
       __sl.setLefty(lefty);__sl.setPad({grip});window.dispatchEvent(new Event('resize'))
     },{lefty,grip,size});
     await frames(2);
     await shot(name);
     const issues=await page.evaluate(()=>{
       const nodes=[...document.querySelectorAll('.sl-pad .t-btn:not(.t-stick-hint),.crew-strip button,#sl-camera-tools button')];
       const errors=[];
       for(const b of nodes){
         const r=b.getBoundingClientRect();
         if(!r.width||!r.height)continue;
         const target=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
         if(!b.contains(target))errors.push([b.className,target?.className]);
         if(r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight)errors.push('offscreen '+b.className)
       }
       if(document.querySelector('.sl-alternate').offsetWidth||document.querySelector('.h-prompt.on'))errors.push('duplicate action');
       const button=document.querySelector('.t-interact.board.on');
       if(!button?.offsetWidth||button.scrollWidth>button.clientWidth+1||button.scrollHeight>button.clientHeight+1)errors.push('boarding label');
       return errors
     });
     console.log(name,JSON.stringify(issues));errors.push(...issues)
     if(width===844&&lefty){
       const stick=await point('.t-stick-hint'),ads=await point('.t-ads',2);
       assert(stick.x>width/2&&ads.x<width/2);
       const yaw=await page.evaluate(()=>__G.player.yaw);
       await send('touchStart',stick,ads);
       await send('touchMove',{...stick,y:stick.y-17},{...ads,x:ads.x+34});
       await frames();
       assert(await page.evaluate(start=>__G.input.ads&&__G.input.move.y>.12&&Math.abs(__G.player.yaw-start)>.005,yaw),'mirrored walk + drag ADS');
       await send('touchEnd');await page.locator('.t-ads').tap();await frames();
       assert(await page.evaluate(()=>!__G.input.ads&&!__G.input.move.y),'ADS and stick release')
     }
   }
   const ammo=()=>page.evaluate(()=>__G.weapon.ammo);
   for(const selector of ['.t-fire-l','.t-fire']){
     const a=await ammo(),fire=await point(selector);
     await send('touchStart',fire);await send('touchCancel');await frames();
     assert.equal(await ammo(),a,'cancelled quick fire');
     await send('touchStart',fire);await send('touchEnd');await frames(4);
     assert.equal(await ammo(),a-1,'one shot for a between-frame tap on '+selector)
   }
   const button=await point('.t-interact.board'),seat=()=>page.evaluate(()=>__G.squad.active.seat);
   await send('touchStart',button);
   await send('touchMove',{...button,x:button.x-100});
   await send('touchMove',button);await send('touchEnd');await frames();
   assert.equal(await seat(),-1,'sliding off and back must cancel');
   await send('touchStart',button);await send('touchCancel');await frames();
   assert.equal(await seat(),-1,'touchcancel');
   await send('touchStart',button);await page.waitForTimeout(640);await frames();
   assert.equal(await seat(),0,'hold to drive');
   await send('touchEnd');await frames(2);assert.equal(await seat(),0,'release after drive');
   await shot('driver');
   assert.deepEqual(errors,[]);
   console.log('PASS offline touch geometry, cancellation and drive')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
