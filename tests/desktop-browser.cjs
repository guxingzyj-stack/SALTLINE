'use strict';
// Optional Chrome/Playwright checks against the self-contained HTML release.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const sizes = [[800,450],[960,540],[1024,768],[1280,800],[1366,768],[1536,864],
  [1920,1080],[1920,1200],[2560,1440],[3440,1440],[3840,2160],[1280,720]];

async function check(browser) {
  const page = await browser.newPage({offline:true,viewport:{width:1280,height:720}});
  const errors = [];
  page.on('pageerror', e=>errors.push(String(e)));
  page.on('request', req=>{if(/^https?:/.test(req.url())) errors.push(req.url())});
  const file = pathToFileURL(process.argv[2] || path.join(__dirname,'../dist/SALTLINE-Armory-RC21.html'));
  file.search = '?q=medium&step=1&dt=0.05&noaudio=1';
  await page.goto(file.href,{waitUntil:'domcontentloaded',timeout:120000});
  await page.waitForFunction(()=>window.__ready && __step===0,null,{timeout:120000});
  assert.equal(await page.evaluate(()=>__G.display.phone),false);

  // Resize the same window with each menu open. Render a game frame at the
  // final size before making the next mouse or keyboard selection.
  async function layout(name,root,selectors) {
    for (const [width,height] of sizes) {
      await page.setViewportSize({width,height});
      const failures = await root.evaluate((el,selectors)=>{
        const issues=[], seen=[], pane=el.querySelector('.panel-b:not([hidden])');
        if(pane&&pane.scrollWidth>pane.clientWidth+1)issues.push('settings overflow');
        for(const node of el.querySelectorAll(selectors)) {
          const r=node.getBoundingClientRect();
          if(!r.width||!r.height||getComputedStyle(node).visibility==='hidden')continue;
          const label=node.dataset.act||node.innerText.trim().slice(0,12)||node.className;
          if(pane?.contains(node)){
            const box=pane.getBoundingClientRect();
            if(r.top<box.top-1||r.bottom>box.bottom+1)continue;
          }
          if(r.left<-.5||r.top<-.5||r.right>innerWidth+.5||r.bottom>innerHeight+.5)
            issues.push(label+' outside window');
          if(node.scrollWidth>node.clientWidth+1||node.scrollHeight>node.clientHeight+1)
            issues.push(label+' clipped');
          if(node.matches('button:enabled')&&!node.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))
            issues.push(label+' blocked');
          for(const [p,other] of seen) {
            if(Math.min(p.right,r.right)-Math.max(p.left,r.left)>1 &&
               Math.min(p.bottom,r.bottom)-Math.max(p.top,r.top)>1)
              issues.push(label+' overlaps '+other);
          }
          seen.push([r,label]);
        }
        if(!seen.length)issues.push('missing controls');
        return issues;
      },selectors);
      if(failures.length) errors.push([name,width,height,...failures].join(' '));
    }
    await page.evaluate(()=>window.__step=1);
    await page.waitForFunction(()=>__step===0,null,{timeout:60000});
  }
  const title=page.locator('.m-title'), panel=page.locator('.panel'), room=page.locator('#rc6-room');
  const click=(root,action)=>root.locator('[data-act="'+action+'"]:visible').click();
  const key=code=>page.keyboard.press(code);
  const holdout=title.locator('[data-m=holdout]');
  await holdout.click();
  assert.equal(await holdout.getAttribute('aria-pressed'),'true');
  await key('ArrowLeft');
  assert.equal(await holdout.getAttribute('aria-pressed'),'false');
  await key('ArrowRight');
  assert(await title.locator('[data-m=holdout][aria-pressed=true]:focus').count());
  await layout('home',title,'button,.m-word,.m-premise,.m-pick label');
  await click(title,'settings');
  await layout('settings',panel,'.panel-h h2,button');
  await panel.locator('[data-tab=controls]').click();
  assert(await panel.locator('[data-pane=controls]').isVisible());
  await key('Home');
  assert(await panel.locator('[data-tab=settings][aria-selected=true]:focus').count());
  await key('Escape');
  assert(await panel.isHidden());
  assert(await title.locator('[data-act=settings]:focus').count());

  const guideName='敌方图鉴';
  const guide=title.getByRole('button',{name:guideName,exact:true});
  assert.equal(await guide.innerText(),guideName);
  await guide.click();
  const showroom=page.locator('#ig-room');
  assert.equal(await showroom.getAttribute('aria-label'),guideName);
  assert.equal(await showroom.locator('.sg-logo span').innerText(),guideName);
  await layout('showroom',showroom,'.sg-head button,.sg-bar button,nav button,.sg-logo');
  await showroom.locator('nav button').nth(1).click();
  await layout('single mech',showroom,'.sg-head button,.sg-bar button,nav button');
  await showroom.locator('[data-ig=back]').click();
  await click(title,'bt-room');
  const tools='.sf-head button,.sf-quick button,.ah-angles button,.ah-title button,.sf-bar button,'+
    '.sf-tabs button,.sf-commit button,.sf-filter,.sf-pick-info,.sf-commit small,.sf-catalogue button,.sf-catalogue span';
  await layout('fitting',room,tools+',.ah-role,.ah-belt button,.sf-portrait-name,.sf-keys');
  const hero=room.locator('[data-act=hero]'), motion=room.locator('[data-act=motions]'), details=room.locator('[data-act=details]');
  await key('f');
  assert(await motion.isVisible()&&await details.isHidden());
  await key('Escape');
  await room.locator('[data-slot="0"]').click();
  assert(await motion.isHidden()&&await details.isVisible());
  const selected=room.locator('.ah-list [aria-pressed=true]');
  assert(await selected.evaluate(el=>document.activeElement===el));
  await key('Home');assert(await selected.evaluate(el=>!el.previousElementSibling));
  await key('ArrowDown');assert(await selected.evaluate(el=>el.previousElementSibling&&!el.previousElementSibling.previousElementSibling));
  await click(room,'hero');assert(await motion.isVisible()&&await details.isHidden());
  await click(room,'single');assert(await hero.getAttribute('aria-pressed')==='false');
  await click(room,'shortcuts');
  assert(await room.locator('#sf-shortcuts').isVisible());
  await key('Escape');
  assert.equal(await room.getAttribute('data-stage'),'pick');
  assert(await room.locator('#sf-shortcuts').isHidden());
  await room.locator('[data-filter=type]').click();
  assert.equal(await page.locator('select,datalist').count(),0);
  assert.equal(await room.locator('.sf-options [role=option]:visible').count(),7);
  await layout('filters',room,tools+',.sf-options button');
  await room.locator('[data-choice=lmg]').click();
  const matches=room.locator('.ah-list [data-art]');
  assert.equal(await matches.count(),4);
  await click(room,'clear-filters');
  assert.equal(await matches.count(),await page.evaluate(()=>__G.armory.catalog.length));
  assert(await room.locator('[data-filter=type]:focus').count());
  const item=room.locator('[data-art=fx6]');
  await item.click();
  assert.equal(await item.getAttribute('aria-pressed'),'true');
  await click(room,'page0');
  assert.equal(await room.locator('.sf-stat:visible').count(),4);
  await layout('parameters',room,tools+',.sf-panel-head button,.sf-stat button,.sf-stat output,.sf-stat label span');
  await key('Escape');
  assert(await room.locator('.ah-panel').isHidden());
  for(const i of [1,2]){
    await click(room,'page'+i);
    await layout('drawer '+i,room,tools+',.sf-panel-head button,.sf-section button');
    await key('Escape');
  }
  await key('Escape');
  assert.equal(await room.getAttribute('data-stage'),'fit');
  await click(room,'back');
  assert(await title.locator('[data-act=deploy]').isVisible());
  assert.deepEqual(errors,[]);
  console.log('通过   '+sizes.length+' 组桌面布局、设置、敌方图鉴、配装、筛选、三类面板、鼠标选择与键盘导航');
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try { await check(browser) } finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1});
