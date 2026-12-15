'use strict';
// Optional, with Playwright and Chrome installed. All game requests stay offline.
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const {chromium} = require('playwright');
const landscape = [
  [844,390], [568,320], [812,375,44,21], [568,268,44,13], [932,430,59,21],
  [1024,600], [740,322,34,15], [667,375], [896,414,44,21], [640,280,28,12],
  [780,360], [720,320,44,15]
];
const portrait = [[320,568,0,14,26], [390,844,0,34,47], [430,932,0,34,59], [360,780]];

async function run(browser) {
  const page = await browser.newPage({
    viewport:{width:844,height:390}, offline:true, isMobile:true, hasTouch:true,
    userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'
  });
  const errors = [];
  page.on('pageerror', e=>errors.push(String(e)));
  page.on('request', req=>{if(/^https?:/.test(req.url())) errors.push(req.url())});
  const file = pathToFileURL(process.argv[2] || path.join(__dirname,'../dist/SALTLINE-Armory-RC22.html'));
  file.search = '?q=medium&step=1&noaudio=1&dt=0.0416666666666667';
  async function open() {
    await page.goto(file.href,{waitUntil:'domcontentloaded',timeout:110000});
    await page.waitForFunction(()=>window.__ready===true && __step===0,null,{timeout:90000});
  }
  async function frame() {
    await page.evaluate(()=>window.__step=1);
    await page.waitForFunction(()=>window.__step===0,null,{timeout:30000,polling:50});
  }
  const room = page.locator('#rc6-room');
  const tap = async (name,attr='act')=>{
    await room.locator('[data-'+attr+'="'+name+'"]:visible').tap({timeout:8000});
    await frame();
  };
  const ids = ()=>page.evaluate(()=>__G.armory.state.ids);
  const stored = ()=>page.evaluate(()=>JSON.parse(localStorage.getItem('saltline.armory.v2')).ids);
  async function layout(stage,sizes) {
    for(const [width,height,l=0,b=0,t=0] of sizes) {
      await page.evaluate(([l,b,t])=>{
        for(const [key,v] of Object.entries({sal:l,sar:l,sab:b,sat:t}))
          document.documentElement.style.setProperty('--'+key,v+'px');
      },[l,b,t]);
      await page.setViewportSize({width,height});
      await page.waitForTimeout(180);
      await frame();
      assert.equal(await room.getAttribute('data-stage'),stage);
      const problems = await room.evaluate((root,[l,b,t])=>{
        const issues=[], seen=[];
        // Scrollable item lists are tested separately with real taps.
        const controls = '.ah-role,.ah-belt button,.sf-head button,.sf-quick button,.ah-angles button,'+
          '.ah-title button,.sf-tabs button,.sf-commit button,.ah-stock .sf-filter,.sf-portrait-nav button,'+
          '.sf-bar button,.sf-panel-head button,.sf-stat button';
        const menu=root.querySelector('.sf-options:not([hidden])');
        if(menu){
          const rail=menu.closest('.ah-stock').getBoundingClientRect(), r=menu.getBoundingClientRect();
          const top=root.querySelector('.ah-stock .ah-pick').getBoundingClientRect().bottom;
          if(r.left<rail.left-1||r.right>rail.right+1||r.top<top-1||r.bottom>rail.bottom+1||r.height<30)
            issues.push('filter menu outside list');
          if(menu.scrollWidth>menu.clientWidth+1 ||
             (menu.scrollHeight>menu.clientHeight+1&&!/auto|scroll/.test(getComputedStyle(menu).overflowY)))
            issues.push('unreachable filter options');
          if(r.height>=231&&menu.scrollHeight>menu.clientHeight+1)
            issues.push('unnecessary scrolling in filter options');
          const options=menu.querySelectorAll('[role=option]');
          for(const option of options){
            if(option.offsetHeight<30||option.scrollWidth>option.clientWidth+1)
              issues.push('small or clipped '+option.dataset.choice);
          }
          const previous=menu.scrollTop;
          menu.scrollTop=menu.scrollHeight;
          const last=options[options.length-1], end=last.getBoundingClientRect();
          if(end.bottom>r.bottom+1||!last.contains(document.elementFromPoint(end.x+end.width/2,end.y+end.height/2)))
            issues.push('last filter option out of reach');
          menu.scrollTop=previous;
        }
        const meter=root.querySelector('#sf-page0');
        if(meter.offsetHeight){
          const panel=meter.getBoundingClientRect();
          for(const stat of meter.querySelectorAll('.sf-stat')){
            const r=stat.getBoundingClientRect();
            if(r.top<panel.top-1||r.bottom>panel.bottom+1||stat.scrollWidth>stat.clientWidth+1)
              issues.push('clipped '+stat.innerText);
            for(const btn of stat.querySelectorAll('button')){
              if(btn.offsetHeight<30||btn.getBoundingClientRect().bottom>panel.bottom+1)
                issues.push('small or clipped '+btn.dataset.act)
            }
          }
        }
        for(const el of root.querySelectorAll(controls)) {
          const r=el.getBoundingClientRect();
          if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden') continue;
          const key=el.dataset.act || el.dataset.slot || el.className;
          if(el.dataset.filter&&el.scrollWidth>el.clientWidth+1) issues.push(key+' text overflow');
          const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
          if(!el.disabled&&!el.contains(hit)) issues.push(key+' cannot be tapped');
          if(r.x<l-.5||r.right>innerWidth-l+.5||r.y<t-.5||r.bottom>innerHeight-b+.5)
            issues.push(key+' outside safe area');
          for(const [p,name] of seen) {
            if(Math.min(p.right,r.right)-Math.max(p.x,r.x)>1 && Math.min(p.bottom,r.bottom)-Math.max(p.y,r.y)>1)
              issues.push(key+' overlaps '+name);
          }
          seen.push([r,key]);
        }
        if(!seen.length) issues.push('no controls');
        return issues;
      },[l,b,t]);
      assert.deepEqual(problems,[],[stage,width,height,...problems].join(' '));
    }
  }
  const items=()=>room.locator('.ah-list [data-art]').evaluateAll(rows=>rows.map(el=>el.dataset.art).sort());
  async function filterCases(sizes,slot) {
    const trigger=room.locator('[data-filter=type]'), menu=room.locator('.sf-options:visible');
    const all=await items();
    assert.equal(all.length,await page.evaluate(()=>__G.armory.catalog.length));
    await tap('type','filter');
    assert.equal(await trigger.getAttribute('aria-expanded'),'true');
    assert.equal(await trigger.getAttribute('aria-controls'),await menu.getAttribute('id'));
    assert.equal(await menu.getAttribute('role'),'listbox');
    assert.equal(await menu.locator('[role=option]').count(),7);
    assert(await room.locator('.ah-list').isHidden());
    await layout('pick',sizes);
    await page.keyboard.press('Escape');
    assert.equal(await room.getAttribute('data-stage'),'pick');
    assert.equal(await trigger.getAttribute('aria-expanded'),'false');
    assert(await trigger.evaluate(el=>document.activeElement===el));
    await page.keyboard.press('ArrowDown');
    assert.equal(await menu.count(),1);
    await tap('series','filter');
    assert.equal(await trigger.getAttribute('aria-expanded'),'false');
    assert.equal(await menu.getAttribute('aria-label'),'筛选系列');
    await room.locator('main').tap({timeout:8000});
    assert.equal(await menu.count(),0);
    assert.deepEqual(await items(),all);
    await tap('type','filter');
    if(sizes===landscape){
      await page.keyboard.press('End');
      await page.keyboard.press('Enter');await frame();
    }else await tap('lmg','choice');
    assert.deepEqual(await items(),['bt86','fx6','g6','n6']);
    await tap('series','filter');
    assert.equal(await menu.locator('[role=option]').count(),6);
    assert(await menu.locator('[data-choice="2"]').isDisabled());
    await tap('0','choice');
    assert.deepEqual(await items(),['fx6']);
    await tap('type','filter');
    assert.equal(await menu.locator('[aria-selected=true]').getAttribute('data-choice'),'lmg');
    assert(await menu.locator('[data-choice=pistol]').isDisabled());
    await tap('all','choice');
    assert.deepEqual(await items(),['fx1','fx2','fx3','fx4','fx5','fx6']);
    await tap('cancel-pick');await tap(slot,'slot');
    assert.deepEqual(await items(),all);
  }
  async function swipeFilter() {
    await tap('type','filter');
    await layout('pick',[[568,268,44,13]]);
    const box=room.locator('.sf-options'), bounds=await box.boundingBox();
    const session=await page.context().newCDPSession(page);
    const swipe=(type,dy)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:
      type==='touchEnd'?[]:[{x:bounds.x+bounds.width/2,y:bounds.y+bounds.height-14-dy}]});
    await swipe('touchStart',0);
    for(let d=10;d<=120;d+=10)await swipe('touchMove',d);
    await swipe('touchEnd');
    await session.detach();
    await page.waitForFunction(()=>{
      const el=document.querySelector('.sf-options');
      return !el.hidden&&el.scrollTop>0&&el.scrollTop+el.clientHeight>=el.scrollHeight-1
    },null,{timeout:5000});
    await tap('lmg','choice');
    assert.deepEqual(await items(),['bt86','fx6','g6','n6']);
    await tap('type','filter');await tap('all','choice');
  }
  await open();
  await page.locator('.m-title [data-act=bt-room]').tap();
  await frame();
  assert.equal(await page.locator('select,datalist').count(),0);
  const start=await ids();
  await layout('fit',landscape);
  await tap('change-current');
  await swipeFilter();
  await filterCases(landscape,0);
  assert(!await room.locator('.ah-panel').isVisible());
  assert(await room.locator('main').evaluate(el=>{
    const root=getComputedStyle(el.closest('#rc6-room'));
    return el.clientWidth>(innerWidth-parseFloat(root.paddingLeft)-parseFloat(root.paddingRight))*.70;
  }));
  await tap('fx2','art');
  await tap('page0');
  await layout('pick',landscape);
  const value=()=>room.locator('input[data-stat=damage]').inputValue().then(Number);
  const before=await value();
  await tap('adjust-damage-up');assert.equal(await value(),before+1);
  await tap('adjust-damage-down');assert.equal(await value(),before);
  await tap('adjust-damage-up');await tap('undo');assert.equal(await value(),before);
  await tap('hide-panel');
  await tap('details');await tap('view-body');
  await tap('solo');
  await layout('portrait',[landscape[0]]);
  assert(!await page.evaluate(()=>__G.btRoom.tryOn));
  await tap('details');await tap('view-all');await tap('solo');
  assert.equal(await room.getAttribute('data-stage'),'pick');
  await tap('page2');
  await tap('live');
  await tap('page1');
  assert.equal(await room.locator('[data-act=live]').getAttribute('aria-pressed'),'false');
  await tap('hide-panel');
  await tap('hero');
  await layout('pick',[landscape[1],landscape[3],landscape[9]]);
  await tap('solo');await layout('portrait',[portrait[1]]);
  for(const move of ['walk','strafe','crouch','sprint','gait','reload','ready','idle']){
    await tap('motions');await tap('motion-'+move);
    assert.equal(await room.locator('[data-act=motion-'+move+']').getAttribute('aria-pressed'),'true');
  }
  await tap('views');await tap('rear');await tap('solo');
  await layout('pick',[landscape[0]]);
  assert(await page.evaluate(()=>__G.btRoom.tryOn));
  await tap('motions');await tap('motion-reload');
  await tap('equip');
  const saved=['fx2',...start.slice(1)];
  assert.deepEqual(await ids(),saved);
  assert.deepEqual(await stored(),saved);
  for(const action of ['cancel-pick','equip']) {
    await tap(1,'slot');
    await tap('fx2','art');
    assert.match(await room.locator('[data-act=equip]').innerText(),/互换/);
    await tap(action);
    if(action==='equip') [saved[0],saved[1]]=[saved[1],saved[0]];
    assert.deepEqual(await stored(),saved);
  }
  await tap(4,'slot');
  await tap('fx6','art');
  await page.keyboard.press('Escape');
  assert.deepEqual(await ids(),saved);
  await tap('views');
  await tap('sideHero');
  await tap('role-02');
  await tap('solo');
  await layout('portrait',portrait);
  assert.equal(await page.evaluate(()=>__G.display.blocked),false);
  await tap('role-next');
  assert.match(await room.locator('.sf-portrait-name').innerText(),/03/);
  await tap('solo');
  assert.equal(await page.evaluate(()=>__G.display.blocked),true);
  await layout('fit',[landscape[0]]);
  await tap('back');
  assert.deepEqual(await page.evaluate(()=>window.__errors||[]),[]);
  await open();
  assert.deepEqual(await ids(),saved);
  await page.setViewportSize({width:390,height:700});
  await page.locator('#sl-browse').tap();
  await page.locator('.m-title [data-act=bt-room]').tap();await frame();
  await layout('fit',portrait);
  await tap('role-05');await tap(2,'slot');
  await filterCases(portrait,2);
  await tap('page0');await layout('pick',portrait);
  await tap('hide-panel');await tap('cancel-pick');await tap('back');
  assert.match(await page.locator('.m-title [data-f=title-role]').innerText(),/幽灵/);
  await page.locator('.m-title [data-act=deploy]').tap();await frame();
  assert.equal(await page.evaluate(()=>__G.game.state),'title');
  await page.setViewportSize({width:844,height:390});await frame();
  assert(['intro','playing'].includes(await page.evaluate(()=>__G.game.state)));
  assert.deepEqual(errors,[]);
  console.log('通过   横竖屏布局、游戏内双筛选与键盘操作、完整参数与微调、两种大图、八种动作、视角、互换、存档及横屏出击');
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try { await run(browser) } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1});
