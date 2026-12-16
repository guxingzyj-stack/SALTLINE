'use strict';
// Offline, one page load per input device. Run against the actual release HTML.
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const desktop = [[960,540], [1366,768], [1920,1080], [2560,1440], [1280,720]];
const mobile = [[390,844], [320,568], [568,320], [740,360], [844,390]];

// Run inside Chrome. A long pane is fine as long as its controls are reachable
// and neither the tab rail nor a sticky element covers the bottom row.
function inspect(panel) {
  const pane = panel.querySelector('[data-pane]:not([hidden])');
  const issues = [], visible = node => node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden';
  const box = pane.getBoundingClientRect();
  const label = node => node.id || node.dataset.act || node.innerText.trim().slice(0,16) || node.className;
  const inside = (r,area) => r.left >= area.left-1 && r.right <= area.right+1 &&
    r.top >= area.top-1 && r.bottom <= area.bottom+1;
  const viewport = {left:0, top:0, right:innerWidth, bottom:innerHeight};
  if(!inside(box,viewport) || box.height < 80) issues.push('pane outside viewport');
  if(pane.scrollWidth > pane.clientWidth+1) issues.push('horizontal overflow');
  if(pane.scrollHeight > pane.clientHeight+1 && !/auto|scroll/.test(getComputedStyle(pane).overflowY))
    issues.push('cannot scroll');
  const nodes = [...panel.querySelectorAll('button, label, output, .sl-meter, .panel-note, h2, h3, dt, dd, '+
    '.sl-weather-line :is(time,b,small), [data-f=options-save], .p-toast:not(:empty)')].filter(visible);
  const body = nodes.filter(node => pane.contains(node));
  if(!body.length) return ['empty pane'];
  const saved = pane.scrollTop;
  pane.scrollTop = 0;
  const rects = [];
  for(const node of nodes) {
    const r = node.getBoundingClientRect(), inPane = pane.contains(node);
    // Font ascenders can extend past a line box when overflow is visible.
    const clippedY = node.scrollHeight > node.clientHeight+1 && getComputedStyle(node).overflowY!=='visible';
    if(!r.width || !r.height || node.scrollWidth > node.clientWidth+1 || clippedY)
      issues.push(label(node)+' clipped');
    if(inPane ? (r.left < box.left-1 || r.right > box.right+1 || r.top < box.top-1) : !inside(r,viewport))
      issues.push(label(node)+' outside');
    for(const [other,b] of rects) {
      if(Math.min(r.right,b.right)-Math.max(r.left,b.left)>1 && Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>1)
        issues.push(label(node)+' overlaps '+label(other));
    }
    rects.push([node,r]);
  }
  for(const node of nodes.filter(node=>node.matches('button:enabled,.sl-meter'))) {
    let r = node.getBoundingClientRect();
    if(pane.contains(node) && !inside(r,box)) {
      pane.scrollTop += (r.top + r.bottom - box.top - box.bottom)/2;
      r = node.getBoundingClientRect();
    }
    if(!node.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))
      issues.push(label(node)+' blocked');
  }
  pane.scrollTop = pane.scrollHeight;
  const last = body.reduce((a,b) => a.getBoundingClientRect().bottom > b.getBoundingClientRect().bottom ? a : b);
  if(!inside(last.getBoundingClientRect(),box)) issues.push(label(last)+' unreachable at bottom');
  pane.scrollTop = saved;
  return issues;
}

async function exercise(browser,phone) {
  const sizes = phone ? mobile : desktop, [width,height] = sizes[0];
  const page = await browser.newPage({offline:true, hasTouch:phone, isMobile:phone, viewport:{width,height},
    ...(phone ? {userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'} : {})});
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror',err=>errors.push(String(err)));
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text().slice(0,300))});
  page.on('request',req=>{if(/^https?:/.test(req.url())) errors.push(req.url())});
  const file = pathToFileURL(process.argv[2] || path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html'));
  file.search = '?q=low&step=1&dt=.04&noaudio=1&seed=4207';
  const panel = page.locator('.sl-system'), home = page.locator('.m-title'), pause = page.locator('.sl-pause');
  const hit = locator => phone ? locator.tap() : locator.click();
  const act = (root,name) => hit(root.locator('[data-act="'+name+'"]'));
  const key = code => page.keyboard.press(code);
  const tab = name => panel.locator('[data-tab="'+name+'"]');
  const active = async name => {
    assert.equal(await tab(name).getAttribute('aria-selected'),'true',name);
    assert.equal(await panel.locator('[data-pane]:visible').getAttribute('data-pane'),name);
  };
  const stored = async (name,value) => {
    const pair = await page.evaluate(k=>[__G.game.menus.settings[k],JSON.parse(localStorage.getItem('saltline.settings.v1'))[k]],name);
    assert.deepEqual(pair,[value,value],name);
  };
  const pick = async (attr,value,setting) => {
    const button = panel.locator('[data-'+attr+'="'+value+'"]');
    await hit(button);
    assert.equal(await button.getAttribute('aria-pressed'),'true',attr);
    if(setting) await stored(setting,value);
  };
  const layout = async name => {
    const {width,height} = page.viewportSize();
    for(const issue of await panel.evaluate(inspect)) errors.push([width,height,name,issue].join(' '));
  };
  async function adjust(name,setting) {
    const input = panel.locator('#s-'+name), slider = panel.locator('.slider').filter({has:page.locator('#s-'+name)});
    const before = Number(await input.inputValue()), step = name==='vol' ? 5 : Number(await input.getAttribute('step'));
    const delta = before+step > Number(await input.getAttribute('max')) ? -step : step;
    if(phone) {
      await hit(slider.locator('.sl-meter'));
      assert.equal(Number(await input.inputValue()),before,'tap on '+name+' must not jump');
    }
    await hit(slider.locator('button').nth(delta>0 ? 1 : 0));
    const after = Number((before+delta).toFixed(2));
    assert.equal(Number(await input.inputValue()),after,name);
    assert.equal(parseFloat(await slider.locator('output').innerText()),after,name+' readout');
    await stored(setting,name==='vol'?after/100:after);
    await hit(slider.locator('button').nth(delta>0 ? 0 : 1));
    assert.equal(Number(await input.inputValue()),before,name);
  }
  try {
    await page.goto(file.href,{waitUntil:'domcontentloaded',timeout:120000});
    await page.waitForFunction(()=>window.__fatal||window.__ready&&window.__step===0&&document.getElementById('boot').hidden,null,{timeout:120000});
    assert.equal(await page.evaluate(()=>__fatal),null);
    assert.equal(await page.evaluate(()=>__G.display.phone),phone);
    if(phone) await hit(page.locator('#sl-browse'));
    await act(home,'settings');
    await active('settings');
    const tabs = await panel.locator('[data-tab]').evaluateAll(list=>list.map(el=>el.dataset.tab));
    for(const id of ['settings','environment','advanced','touch','controls']) assert(tabs.includes(id),'missing tab '+id);
    for(const [width,height] of sizes) {
      await page.setViewportSize({width,height});
      for(const id of tabs) {
        await hit(tab(id)); await active(id);
        if(process.env.SL_SHOTS && [1366,844,568,390].includes(width)) {
          if(id==='settings'){
            await page.evaluate(()=>window.__step=1);
            await page.waitForFunction(()=>__step===0,null,{timeout:60000});
          }
          await page.screenshot({path:path.resolve(__dirname,'../output/playwright/crew','ui-'+width+'-'+id+'.png'),animations:'disabled'});
        }
        if(phone && width===844 && ['settings','environment'].includes(id)){
          const extra=await panel.locator('[data-pane]:visible').evaluate(el=>el.scrollHeight-el.clientHeight);
          if(extra>1) errors.push(id+' needs '+extra+'px unnecessary vertical scrolling at 844x390');
        }
        if(id==='controls') {
          const devices = panel.locator('[data-device]:visible');
          assert.equal(await devices.getAttribute('data-device'),phone?'touch':'keys');
          const guides = new Set();
          for(const source of ['keys','touch','pad']) {
            await pick('guide',source);
            assert.equal(await devices.getAttribute('data-device'),source);
            const content = panel.locator('[data-pane=controls] .keys:visible');
            assert.equal(await content.count(),1,source);
            guides.add(await content.innerText());
            await layout(id+'/'+source);
          }
          assert.equal(guides.size,3,'device guides must be distinct');
        } else await layout(id);
      }
    }
    if(!phone) {
      await hit(tab('controls'));
      await key('Home'); await active(tabs[0]);
      await key('ArrowDown'); await active(tabs[1]);
      await key('End'); await active(tabs.at(-1));
      await key('ArrowRight'); await active(tabs[0]);
      assert(await tab(tabs[0]).evaluate(el=>el===document.activeElement));
      await key('Shift+Tab');
      assert(await panel.locator('[data-act=reset-settings]:focus').count(),'focus must wrap inside settings');
      await key('Tab');
      assert(await tab(tabs[0]).evaluate(el=>el===document.activeElement));
    }
    await hit(tab('settings'));
    await act(panel,'qpreview');
    assert(await panel.locator('[data-q=low]').isVisible());
    if(phone) await act(panel,'qpreview'); else await key('Escape');
    await active('settings');
    await pick('camera','first');
    assert(await panel.locator('[data-follow=near]').isDisabled());
    await pick('camera','left'); await pick('follow','far');
    assert.deepEqual(await page.evaluate(()=>[__G.hero12.enabled,__G.hero12.side,__G.hero12.distance]),[true,'left','far']);
    await adjust('vol','volume'); await adjust('sens','sens');
    if(!phone) {
      await panel.locator('#s-vol').press('ArrowLeft');
      await stored('volume',.79);
    }
    await hit(tab('environment'));
    await pick('preset','perf'); await stored('weather','clear');
    await pick('d','hard','difficulty');
    await hit(tab('settings'));
    await act(panel,'reset-settings');
    assert(await page.locator('.sl-confirm').isVisible());
    if(phone) await act(page.locator('.sl-confirm'),'decline'); else await key('Escape');
    assert(await page.locator('.sl-confirm').isHidden());
    await stored('difficulty','hard');
    await hit(tab('touch'));
    await pick('grip','claw','grip'); await pick('scope','hold','adsMode');
    await pick('stick','fixed','stickMode'); await pick('tsize','sm','touchSize');
    await act(panel,'lefty'); await stored('lefty',true);
    await adjust('tsens','touchSens'); await adjust('gsens','gyroSens');
    if(phone){
      await act(panel,'layout-edit');
      const bar=page.locator('.touch.edit .t-edit-bar');
      const reset=bar.locator('[data-e=reset]');
      await hit(reset);assert.equal(await reset.getAttribute('data-armed'),'true');
      await hit(reset);assert.equal(await reset.getAttribute('data-armed'),'false');
      await hit(bar.locator('[data-e=done]'));await active('touch');
    }
    if(phone) await act(panel,'close-panel'); else await key('Escape');
    assert(await panel.isHidden());
    if(!phone) assert(await home.locator('[data-act=settings]:focus').count());
    await act(home,'settings-adv'); await active('environment');
    await pick('tod','dawn','tod'); await pick('wx','fog','weather'); await pick('dn','high','density');
    assert.equal(await panel.locator('[data-f=env-clock]').textContent(),'05:42');
    assert.match(await panel.locator('[data-f=env-weather]').textContent(),/拂晓.*浓雾/);
    await hit(tab('advanced'));
    await pick('wf','smooth','weaponFeel');
    await pick('aa','low','aimAssist'); await pick('as','sync','adsSens');
    await adjust('fov','fov'); await act(panel,'invert'); await stored('invertY',true);
    assert(await page.evaluate(()=>__G.input.invertY));
    await act(panel,'close-panel');
    assert.match(await home.locator('[data-f=envsum]').textContent(),/拂晓.*浓雾.*密集/);
    await act(home,'controls'); await active('controls');
    await act(panel,'close-panel');
    await act(home,'deploy');
    // Skip the intro in the session only. Consume the real pause input in
    // one game frame, then leave WebGL stopped while navigating the menus.
    await page.evaluate(()=>{
      const game = __G.game;
      for(let i=0;i<300 && game.state==='intro';i++) game.update(.04);
      if(game.state!=='playing') throw Error('deployment '+game.state);
    });
    if(phone) await hit(page.locator('.touch [data-a=pause]')); else await key('p');
    await page.evaluate(()=>window.__step=1);
    await page.waitForFunction(()=>__step===0,null,{timeout:60000});
    assert.equal(await page.evaluate(()=>__G.game.state),'paused');
    assert(await page.locator('#ui>.comms').isHidden(),'pause overlay should not contain dialogue');
    if(process.env.SL_SHOTS) await page.screenshot({path:path.resolve(__dirname,'../output/playwright/crew','ui-pause-'+page.viewportSize().width+'.png'),animations:'disabled'});
    const clock = await page.evaluate(()=>__G.game.run.time);
    for(const name of ['settings','controls']) {
      await act(pause,name); await active(name); await layout('pause/'+name);
      if(name==='settings') {
        await adjust('vol','volume'); await act(panel,'qpreview');
        await pick('camera','right'); await act(panel,'qpreview');
      }
      if(phone) await act(panel,'close-panel'); else await key('Escape');
      assert(await panel.isHidden() && await pause.isVisible());
      assert.deepEqual(await page.evaluate(()=>[__G.game.state,__G.game.run.time]),['paused',clock]);
    }
    await act(pause,'resume');
    assert.equal(await page.evaluate(()=>__G.game.state),'playing');
    assert.deepEqual(errors,[]);
    console.log('通过   '+(phone?'手机':'桌面')+' '+sizes.length+' 组尺寸，设置分页、操作指南、环境、持久化与暂停返回');
  } finally { await page.close() }
}

(async()=>{
  const browser = await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try {
    const failed = (await Promise.allSettled([exercise(browser,false),exercise(browser,true)]))
      .filter(result=>result.status==='rejected').map(result=>result.reason);
    if(failed.length) throw new AggregateError(failed,'settings UI');
  }
  finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1});
