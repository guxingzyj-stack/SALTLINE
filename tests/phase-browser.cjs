'use strict';
// node tests/phase-browser.cjs [path-to-release.html]
// Real keyboard/touch events, offline Chrome, deterministic game time.
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');

function setup(){
  const {game,armory,input,events,weapon}=__G;
  const ids=armory.catalog.filter(item=>item.group===5).map(item=>item.key);
  if(ids.length!==3)throw Error('相位技能道具数量不符');
  const ordinary=armory.state.ids.filter(id=>!ids.includes(id));
  if(!armory.apply({...armory.state,ids:[...ids,...ordinary.slice(0,2)]}))throw Error('测试配置未生效');
  const casts=[],impacts=[];
  let throws=0;
  events.on('phase:cast',e=>casts.push([weapon.art,e.remaining]));
  events.on('orb:impact',e=>impacts.push(e.phase));
  events.on('orb:throw',()=>throws++);
  const orbs=game.orbs;
  // Advance just the input/session loop so wait times are independent of GPU speed.
  window.phaseTest=(count=1,slot=null)=>{
    if(slot!==null)weapon.equip(weapon.slots[slot].id);
    for(let j=0;j<count;j++){
      input.update(.04);
      game.update(.04);
      input.endFrame();
    }
    return {item:weapon.art,enabled:orbs.phase,stock:[...orbs.stock],charges:orbs.charges,
      recovery:orbs.recover,normalCooldown:orbs.cooldown,flights:orbs.flights.length,
      casts,impacts,throws,state:game.state,crouch:input.crouch};
  };
  game.start({mode:'mission',skipIntro:true});
  return ids;
}

async function check(browser,phone){
  const page=await browser.newPage({
    offline:true,hasTouch:phone,isMobile:phone,viewport:{width:844,height:390},
    ...(phone?{userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'}:{})
  });
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,240))});
  const url=pathToFileURL(process.argv[2]||path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html'));
  url.search='?q=low&step=1&dt=.04&noaudio=1&seed=4207';
  const tick=(count=1,slot=null)=>page.evaluate(([n,i])=>phaseTest(n,i),[count,slot]);
  const badge=page.locator(phone?'.t-phase':'.phase-cell');
  const cast=()=>phone?badge.tap({timeout:5000}):page.keyboard.press('h');
  async function verifyBadge(n,cooling){
    assert(await badge.isVisible(),'未显示相位技能');
    assert.equal(await badge.locator('b').textContent(),String(n));
    assert.equal(await badge.evaluate((el,key)=>el.classList.contains(key),phone?'cool':'empty'),cooling);
  }
  try{
    await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:120000});
    await page.waitForFunction(()=>window.__ready && __step===0,null,{timeout:120000});
    if(phone)await page.touchscreen.tap(400,140);
    const ids=await page.evaluate(setup);
    const start=await tick();
    assert.equal(start.charges,3);
    assert.equal(start.item,ids[0]);
    assert.equal(start.enabled,true);
    await verifyBadge(3,false);
    if(!phone)assert.match(await badge.innerText(),/H/);
    for(let i=0;i<3;i++){
      const before=await tick(1,i);
      assert.equal(before.item,ids[i]);
      assert.equal(before.charges,3-i);
      assert.equal(before.recovery,0);
      await cast();
      const used=await tick();
      assert.equal(used.charges,2-i);
      assert(used.recovery>0);
      assert.equal(used.normalCooldown,0);
      await verifyBadge(2-i,true);
      if(i===0){
        await page.evaluate(()=>__G.game.pause());
        await page.keyboard.press('h');
        const paused=await tick(40);
        assert.equal(paused.state,'paused');
        assert.equal(paused.recovery,used.recovery);
        assert.equal(paused.flights,used.flights);
        assert.deepEqual(paused.casts,used.casts);
        assert.deepEqual(paused.impacts,used.impacts);
        await page.evaluate(()=>__G.game.resume());
        assert.equal((await tick()).state,'playing');
      }
      // A second press during recovery cannot spend another charge.
      await cast();
      const after=await tick(40);
      assert.deepEqual(after.casts,ids.slice(0,i+1).map((key,j)=>[key,2-j]));
      assert.deepEqual(after.impacts,Array(i+1).fill(true));
      assert.deepEqual(after.stock,start.stock);
      assert.equal(after.throws,0);
      assert.equal(after.flights,0);
      await verifyBadge(2-i,i===2);
    }
    await cast();
    assert.equal((await tick()).casts.length,3);
    await page.evaluate(()=>__G.game.debugCut());
    assert.equal((await tick()).charges,1);
    await verifyBadge(1,false);
    for(const slot of [3,4]){
      assert.equal((await tick(1,slot)).enabled,false);
      assert(!(await badge.isVisible()),'普通道具仍显示相位技能');
      await page.keyboard.press('h');
      assert.equal((await tick()).casts.length,3);
    }
    await tick(1,0);
    await verifyBadge(1,false);
    await page.evaluate(()=>__G.player.pos.copy(__G.level.supplies[0].pos));
    await page.keyboard.down('e');
    assert.equal((await tick(25)).charges,3);
    await page.keyboard.up('e');
    await verifyBadge(3,false);
    if(!phone){
      // Inject only the controller's public button state, exercising the
      // game's LB mapping and its once-per-press rule across slot changes.
      await page.evaluate(()=>{
        const pad={id:'Test',mapping:'standard',connected:true,axes:[0,0,0,0],
          buttons:Array.from({length:17},()=>({pressed:false,value:0}))};
        Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]});
        window.lb=pressed=>{pad.buttons[4].pressed=pressed};
        window.dispatchEvent(new Event('gamepadconnected'));
        lb(true);
      });
      assert.equal((await tick(43)).charges,2);
      assert.match(await badge.innerText(),/LB/);
      assert.equal((await tick(1,3)).crouch,false);
      await page.evaluate(()=>lb(false));await tick();
      await page.evaluate(()=>lb(true));
      assert.equal((await tick()).crouch,true);
      assert.equal((await tick(1,0)).charges,2);
      await page.evaluate(()=>lb(false));await tick();
    }
    await cast();
    const active=await tick();
    assert(active.recovery>0);
    await page.evaluate(()=>__G.game.start({mode:'mission',skipIntro:true}));
    const reset=await tick();
    assert.equal(reset.charges,3);
    assert.equal(reset.recovery,0);
    assert.equal(reset.flights,0);
    assert.deepEqual(reset.stock,start.stock);
    await verifyBadge(3,false);
    // The normal inventory and recharge timer must stay independent.
    await cast();
    const phaseOnly=await tick();
    await page.keyboard.down('g');
    await tick();
    await page.keyboard.up('g');
    const both=await tick();
    assert(both.recovery>0 && both.recovery<phaseOnly.recovery && both.normalCooldown>0);
    assert.equal(both.charges,2);
    assert.equal(both.throws,1);
    assert.equal(both.stock.reduce((x,y)=>x+y),start.stock.reduce((x,y)=>x+y)-1);
    const settled=await tick(82);
    assert.equal(settled.impacts.filter(flag=>flag===false).length,1);
    assert.equal(settled.impacts.filter(flag=>flag===true).length,reset.impacts.length+1);
    // Reverse the order. A normal cooldown must not block the phase key,
    // and holding H past its own recovery must never emit a second cast.
    await page.keyboard.down('g');
    await tick();
    await page.keyboard.up('g');
    const normalOnly=await tick();
    assert(normalOnly.normalCooldown>0 && normalOnly.recovery===0);
    assert.equal(normalOnly.throws,2);
    if(phone)await cast();else await page.keyboard.down('h');
    const reverse=await tick();
    assert(reverse.recovery>0 && reverse.normalCooldown>0 && reverse.normalCooldown<normalOnly.normalCooldown);
    assert.equal(reverse.charges,normalOnly.charges-1);
    assert.equal(reverse.casts.length,normalOnly.casts.length+1);
    assert.deepEqual(reverse.stock,normalOnly.stock);
    const held=await tick(40);
    assert.equal(held.recovery,0);
    if(!phone){
      // A second keydown without a keyup reproduces browser auto-repeat.
      await page.keyboard.down('h');
      await tick();
      await page.keyboard.up('h');
    }
    const released=await tick(42);
    assert.equal(released.charges,reverse.charges);
    assert.deepEqual(released.casts,reverse.casts);
    assert.deepEqual(released.stock,reverse.stock);
    assert.equal(released.impacts.filter(flag=>flag===false).length,2);
    assert.equal(released.impacts.filter(flag=>flag===true).length,reset.impacts.length+2);
    await verifyBadge(1,false);
    assert.deepEqual(await page.evaluate(()=>window.__errors),[]);
    assert.deepEqual(errors,[]);
    console.log('通过',phone?'手机轻点':'键盘 H 长按与模拟手柄 LB','三种相位道具、切换、双向独立冷却、单次触发和结算、暂停、补给与重开');
  }finally{await page.close()}
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{await check(browser,true);await check(browser,false)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
