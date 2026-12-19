'use strict';
// From repo root: node tests/thumb-input.cjs [path/to/RC25.html]
// A fresh offline mobile Chrome. In-page reads are observations only.
// No mutation of game data or timers, no debug commands or synthetic DOM events.
const {chromium}=require('playwright');
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'), {createHash}=require('node:crypto');
const html=path.resolve(process.argv[2]||'dist/SALTLINE-Armory-RC25.html');
const bytes=fs.readFileSync(html),hash=createHash('sha256').update(bytes).digest('hex');
const folder=path.join(__dirname,'../output/rc25-thumb/real',hash.substring(0,10)+'-'+new Date().toISOString().slice(11,19).replaceAll(':',''));
fs.mkdirSync(folder,{recursive:true});
const record=(name,data)=>{const line=JSON.stringify({event:name,at:new Date().toISOString(),...data});fs.appendFileSync(path.join(folder,'events.jsonl'),line+'\n');console.log(line)};
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist',...(process.platform==='win32'?['--use-angle=d3d11']:[])]});
 const p=await browser.newPage({viewport:{width:844,height:390},screen:{width:844,height:390},isMobile:true,hasTouch:true,offline:true,
 userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Mobile Safari/537.36'});
 const c=await p.context().newCDPSession(p),errors=[];
 p.on('pageerror',e=>errors.push(e.stack||String(e)));p.on('request',r=>{if(/^https?:/i.test(r.url()))errors.push(r.url().slice(0,180))});
 const sleep=ms=>p.waitForTimeout(ms), tap=sel=>p.locator(sel).tap({timeout:19000});
 const send=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
 const start=(...a)=>send('touchStart',...a),move=(...a)=>send('touchMove',...a),end=()=>send('touchEnd'),cancel=()=>send('touchCancel');
 const center=async(sel,id=1)=>{
   const r=await p.locator(sel).boundingBox({timeout:5000});assert(r&&r.width>0&&r.height>0,'missing '+sel);
   const x=r.x+r.width/2,y=r.y+r.height/2;assert(x>0&&x<844&&y>0&&y<390,'offscreen '+sel);return {id,x,y}
 };
 const read=()=>p.evaluate(()=>{
  const {game:g,squad:s,player:a,weapon:w,input:i}=__G;
  const btn=document.querySelector('.t-interact'),rnd=v=>Number(v?.toFixed(3));
  return {t:rnd(g.run.time),g:g.state,stage:s.mission?.stage,cargo:s.cargo,crew:s.members.length,
  hp:s.members.map(m=>Math.round(m.health)),id:s.active?.id,seat:s.active?.seat,driver:s.car?.driver?.id??null,
  x:rnd(a.pos.x),z:rnd(a.pos.z),yaw:rnd(a.yaw),ammo:w.ammo,touch:i.touch,move:[rnd(i.move.x),rnd(i.move.y)],
  interact:btn?.offsetWidth?btn.innerText.trim():null,aria:btn?.offsetWidth?btn.getAttribute('aria-label'):null,prompt:document.querySelector('.h-prompt.on .h-plabel')?.textContent,
  alt:document.querySelector('.sl-alternate:not([hidden])')?.textContent,car:[rnd(s.car?.pos.x),rnd(s.car?.pos.z)],
  speed:rnd(s.car?.speed),enroute:!!(s.car?.waiting||s.car?.destination),issues:window.__errors};
 });
 const capture=async(name,v)=>{v=v||await read();record(name,v);await p.screenshot({path:path.join(folder,name+'.jpg'),quality:94,timeout:16000});return v};
 const until=async(pred,timeout=6800,interval=65)=>{
   const began=Date.now();let log=began+7200;
   for(;;){const r=await read();if(pred(r))return r;if(Date.now()>began+timeout||r.g!=='playing')throw Error('wait '+pred+' '+JSON.stringify(r));
    if(Date.now()>log){record('watch',r);log=Date.now()+7200}await sleep(interval)}
 };
 const action=(s,rx)=>rx.test([s.prompt,s.interact,s.aria].join(' '));
 const hold=async(name,rx,pred)=>{
   const ready=await until(s=>action(s,rx),5000);record('before-'+name,ready);
   const pt=await center('.t-interact');const t0=Date.now();await start(pt);
   try{const done=await until(pred,10000,40);record('held-'+name,{wallMs:Date.now()-t0,gameSeconds:+(done.t-ready.t).toFixed(3),...done})}
   finally{await end();await sleep(220)}
   return capture(name)
 };
 const walk=async(x,z)=>{
   let stick=await center('.t-stick-hint');await start(stick);
   try{for(let k=0;k<110;k++){
     const s=await read(),dx=x-s.x,dz=z-s.z,r=Math.hypot(dx,dz),co=Math.cos(s.yaw),si=Math.sin(s.yaw),d=Math.min(45,17*r);
     if(r<1.4||action(s,/提取|取箱/))return;
     await move({id:1,x:stick.x+d*(dx*co-dz*si)/r,y:stick.y+d*(dx*si+dz*co)/r});await sleep(84)
   }}finally{await end();await sleep(210)}
 };
 const shoot=async(name,sel)=>{
   const before=await read();await start(await center(sel));
   try{await until(s=>s.ammo<before.ammo,2600,35);await sleep(135)}
   finally{await end();await sleep(185)}
   const after=await read();record(name,{previousAmmo:before.ammo,...after});assert(after.ammo<before.ammo,name)
 };
 try{
   await c.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
   record('offline-chrome',{html,bytes:bytes.length,sha256:hash,chrome:browser.version(),folder});
   await p.goto(pathToFileURL(html).href,{waitUntil:'domcontentloaded',timeout:165000});
   await p.waitForFunction(()=>window.__ready&&document.getElementById('boot').hidden,null,{timeout:210000});
   record('ready',await p.evaluate(()=>({width:innerWidth,height:innerHeight,online:navigator.onLine,touch:navigator.maxTouchPoints})));
   await tap('[data-m=cold]');await tap('.m-title [data-d=standard]');await tap('[data-act=deploy]');
   await p.waitForFunction(()=>__G.game.state==='playing',null,{timeout:98000});await sleep(440);
   const deployed=await capture('01-spawn');assert.equal(deployed.crew,4);assert.equal(deployed.seat,-1);assert(deployed.touch);
   const board=/上车|驾驶|乘坐/;
   await until(s=>action(s,board));
   const key=await center('.t-interact');await start(key);await sleep(139);await cancel();await sleep(700);
   let v=await capture('02-cancel');assert.equal(v.seat,-1);assert(!v.enroute);assert.deepEqual(v.car,deployed.car);
   await start(key);await move({...key,x:key.x-100});await sleep(610);await end();await sleep(245);
   v=await read();record('slide-away',v);assert.equal(v.seat,-1);assert(!v.enroute);assert.deepEqual(v.car,deployed.car);
   const began=Date.now();await start(key);await sleep(Math.max(0,445-(Date.now()-began)));const elapsed=Date.now()-began;await end();await sleep(290);
   v=await read();record('release-early',{wallMs:elapsed,...v});assert.equal(v.seat,-1);assert(!v.enroute);assert.deepEqual(v.car,deployed.car);
   await shoot('fire-left','.t-fire-l');await shoot('fire-right','.t-fire');
   const stick=await center('.t-stick-hint'),right=await center('.t-fire',2),before=await read();
   await start(stick,right);
   try{
     for(let k=1;k<=4;k++){
       await move({...stick,y:stick.y-16},{...right,x:right.x+k*10,y:right.y-k});await sleep(45)
     }
     v=await until(s=>s.ammo<before.ammo&&s.move[1]>.1&&Math.abs(s.yaw-before.yaw)>.025&&Math.hypot(s.x-before.x,s.z-before.z)>.05,2100);
     await capture('03-two-thumbs',v)
   }finally{await end();await sleep(210)}
   await until(s=>action(s,board),3800);await tap('.t-interact');
   await until(s=>s.seat>0);v=await until(s=>s.seat>0&&s.driver!==null&&s.driver!==s.id&&s.speed>.15,14500);
   await capture('04-passenger',v);
   await shoot('fire-riding','.t-fire');
   assert.equal(v.alt,'请求停车');assert.equal(v.interact,null);
   await tap('.sl-alternate');
   v=await until(s=>s.seat>0&&!s.enroute&&Math.abs(s.speed)<.12&&s.alt==='请队友开车'&&/下车/.test(s.interact));
   await capture('04a-passenger-stop',v);
   await tap('.sl-alternate');
   v=await until(s=>s.seat>0&&s.driver!==null&&s.driver!==s.id&&s.speed>.2&&s.alt==='请求停车',15000);
   await capture('04b-resume',v);assert.equal(v.interact,null);
   v=await until(s=>!s.enroute&&Math.abs(s.speed)<.12,155000,360);
   await capture('05-north',v);assert(v.seat>0&&Math.hypot(v.car[0]+106,v.car[1]+84)<4.2,'arrival');
   v=await hold('06-exit',/下车/,s=>s.seat<0);
   if(!action(v,/提取|取箱/))await walk(-106,-84);
   v=await hold('07-carry',/提取|取箱/,s=>s.stage==='deliver');assert.equal(v.cargo,v.id);
   v=await hold('08-driver',board,s=>s.seat===0);assert.equal(v.driver,v.id);assert.equal(v.cargo,'car');
   const wheel=await center('.t-stick-hint'),pedal=await center('.t-jump',2),reverse={...wheel,y:Math.min(383,wheel.y+45)};
   await start(wheel);
   try{
     await move(reverse);v=await until(s=>s.speed<-.8,4400);
     record('manual-reverse',v);
     await start(reverse,pedal);v=await until(s=>Math.abs(s.speed)<.1&&s.move[1]<-.25,3800);
     await capture('09-braking',v);assert(v.seat===0)
   }finally{await end();await sleep(285)}
   v=await hold('10-dismount',/下车/,s=>s.seat<0);
   assert.equal(v.cargo,'car');assert(v.g==='playing'&&Math.abs(v.speed)<.12);assert.deepEqual(v.issues,[]);assert.deepEqual(errors,[]);
   record('PASS',{sha256:hash,errors,covered:['cancel','slide away','release at 445ms','left fire','right fire','move + drag-fire','tap for AI','riding fire','request stop','resume ride','north stop','exit','carry','hold to drive','reverse','brake under throttle','driver exit']})
 }catch(e){record('FAIL',{error:String(e),errors});await capture('stopped').catch(()=>p.screenshot({path:path.join(folder,'error.jpg')}).catch(()=>{}));process.exitCode=1}
 finally{await browser.close()}
})().catch(e=>{record('fatal',{error:String(e)});process.exitCode=1});
