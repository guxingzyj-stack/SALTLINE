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
  const file = pathToFileURL(process.argv[2] || path.join(__dirname,'../dist/SALTLINE-Armory-RC18.html'));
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
          '.ah-title button,.sf-tabs button,.sf-commit button,.ah-stock select,.sf-portrait-nav button,.ah-tools select';
        for(const el of root.querySelectorAll(controls)) {
          const r=el.getBoundingClientRect();
          if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden') continue;
          const key=el.dataset.act || el.dataset.slot || el.className;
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
  await open();
  await page.locator('.m-title [data-act=bt-room]').tap();
  await frame();
  const start=await ids();
  await layout('fit',landscape);
  await tap('change-current');
  await layout('pick',landscape);
  await tap('fx2','art');
  await tap('page2');
  await tap('live');
  await tap('page1');
  assert.equal(await room.locator('[data-act=live]').getAttribute('aria-pressed'),'false');
  await tap('hero');
  await layout('pick',[landscape[1],landscape[3],landscape[9]]);
  await tap('reload');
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
  assert.deepEqual(errors,[]);
  console.log('通过   31 组试装界面布局，横竖屏切换，款式预览、演示、取消、互换及重新加载存档');
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try { await run(browser) } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1});
