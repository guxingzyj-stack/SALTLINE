#!/usr/bin/env node
'use strict';

// node tests/input-check.cjs [游戏 HTML 路径]
// 使用发布页里的输入、菜单和会话逻辑。只在内存中模拟 DOM、画布与手柄。
const assert = require('node:assert/strict');
const { loadGame } = require('./smoke.cjs');

function installDOM(ctx) {
  const doc = ctx.document, create = doc.createElement;
  ctx.PointerEvent = class {};
  doc.activeElement = doc.body;
  doc.createElement = function element(tag, parent = null) {
    const children = new Map(), classes = new Set();
    const el = Object.assign(create(), {
      tagName: tag.toUpperCase(), parentElement: parent, offsetParent: parent,
      style: { setProperty() {} },
      classList: {
        add: k => classes.add(k), remove: k => classes.delete(k),
        contains: k => classes.has(k),
        toggle(k, on = !classes.has(k)) { if (on) classes.add(k); else classes.delete(k); }
      },
      focus() { doc.activeElement = this; },
      blur() { doc.activeElement = doc.body; },
      insertAdjacentHTML() {}, querySelectorAll() { return []; },
      getContext() { return { fillRect() {}, createRadialGradient: () => ({ addColorStop() {} }) }; },
      contains(other) {
        for (let p = other; p; p = p.parentElement) if (p === this) return true;
        return false;
      },
      querySelector(selector) {
        if (children.has(selector)) return children.get(selector);
        const button = selector.includes('.btn.primary');
        const child = element(button ? 'button' : 'div', this);
        if (selector === '.panel') child.hidden = true;
        if (button) {
          child.dataset.act = { title: 'deploy', paused: 'resume', dead: 'retry' }[this.dataset.screen];
          child.closest = () => child;
          child.click = () => this.send('click', { target: child });
        }
        children.set(selector, child);
        return child;
      }
    });
    return el;
  };
  doc.documentElement = doc.createElement('html');
}

function checkLayout(slThumbLayout) {
  let count=0;
  for(const [w,h,inset,bottom=0] of [[568,320,0],[640,320,0],[667,375,0],[720,360,0],
    [740,328,32,14],[800,360,0],[844,390,35],[844,390,0],[896,414,0],[932,430,44,21],
    [1024,768,0],[1366,768,0]]){
    for(const lefty of [true,false]) for(const size of ['sm','md','lg']) for(const grip of ['duo','claw']){
      const safe={left:inset,right:inset,bottom};
      const {camera,keys,radar,board,run,belt,route}=slThumbLayout(w,h,safe,{size,lefty,grip});
      assert.equal(camera.x<w/2,lefty);
      assert.equal(keys.stick.x>w/2,lefty);
      assert.equal(keys.ads.x,keys.fire.x);
      assert.equal(keys.jump.x,keys.crouch.x);
      if(grip==='duo')assert.equal(keys.fireL.x,keys.stick.x);
      assert(board.w>=84&&board.h>=44&&board.x-board.w/2>=inset&&board.x+board.w/2<=w-inset);
      assert(board.y+board.h/2<=h-bottom&&board.y-board.h/2>=0);
      assert(route[0]?.x<w/2&&route[1]?.x>w/2,'任务方向 '+w+'×'+h+' '+size);
      for(const [name,b] of Object.entries(keys)){
        for(const [id,c] of Object.entries(keys))if(id!==name){
          assert(Math.hypot(c.x-b.x,c.y-b.y)>=(c.w+b.w)/2,'遮挡 '+id+' / '+name+' @ '+w+'×'+h)
        }
        for(const a of [run,belt,radar,board,...route]){
          if(name==='interact'&&a===board)continue;
          const dx=Math.max(0,Math.abs(a.x-b.x)-a.w/2);
          const dy=Math.max(0,Math.abs(a.y-b.y)-a.h/2);
          assert(Math.hypot(dx,dy)>=b.w/2,'提示遮挡 '+name+' @ '+w+'×'+h)
        }
      }
      for(const [name,b] of Object.entries({...keys,radar})){
        const dx=Math.max(0,Math.abs(camera.x-b.x)-camera.w/2);
        const dy=Math.max(0,Math.abs(camera.y-b.y)-camera.h/2);
        assert(Math.hypot(dx,dy)>=b.w/2,'镜头键遮挡 '+name+' @ '+w+'×'+h);
      }
      // A pre-RC24 custom button can already occupy the new default position.
      const {x,y}=keys.phase;
      const moved=slThumbLayout(w,h,safe,{size,lefty,grip},{kits:{x:x/w,y:y/h}}).keys;
      assert(Math.hypot(moved.kits.x-x,moved.kits.y-y)<.01,'旧布局被修改');
      for(const layout of [keys,moved]){
        const p=layout.phase;
        for(const [id,b] of Object.entries(layout)){
          if(id==='phase')continue;
          assert(Math.hypot(p.x-b.x,p.y-b.y)>=(p.w+b.w)*.5,'榴弹遮挡 '+id+' @ '+w+'×'+h);
        }
      }
      count++;
    }
  }
  const custom={fire:{x:.64,y:.67}},saved=JSON.stringify(custom);
  for(const [w,h] of [[844,390],[667,375]]){
    const {board,keys:{fire}}=slThumbLayout(w,h,{}, {},custom);
    assert.equal(JSON.stringify(custom),saved);
    assert.equal(fire.x,w*.64);
    assert(Math.hypot(Math.max(0,Math.abs(board.x-fire.x)-board.w/2),
      Math.max(0,Math.abs(board.y-fire.y)-board.h/2))>=fire.w/2,'上车键遮挡自定义开火');
  }
  console.log('通过   '+count+' 种横屏触控布局、方向标记、上车键与旧布局避让');
}

function check({ ctx, T, BM, su, Sr, v_, gE, pT, slHeroPlay, slThumbLayout }) {
  checkLayout(slThumbLayout);
  installDOM(ctx);
  const doc = ctx.document, canvas = doc.createElement('canvas');
  const pad = { connected: true, mapping: 'standard', axes: [0, 0, 0, 0],
    buttons: Array.from({ length: 17 }, () => ({ pressed: false })) };
  ctx.navigator.getGamepads = () => [pad];
  const n = {
    THREE: T, renderer: { domElement: canvas }, render: { post: {} }, scene: new T.Scene(),
    camera: new T.PerspectiveCamera(), time: { t: 0 }, events: BM(), params: {}, rng: su(1234),
    hud: Sr.hud(), enemies: Sr.enemies(), weapon: Sr.weapon(), audio: Sr.audio(),
    level: { scenario: 'expanded', playerStart: { pos: new T.Vector3(-33, 0, 18) },
      objectives: [], supplies: [], turrets: [] },
    player: { pos: new T.Vector3(-33, 0, 18), alive: true, health: 100, reset() {} }
  };
  n.physics = v_(n);
  const input = n.input = gE(n);
  const game = n.game = pT(n), menus = game.menus;
  // This fixture has the original single-player level and a stub renderer.
  Object.assign(menus.settings,{mode:'mission',scenario:n.level.scenario});
  const camera = n.hero12 = slHeroPlay(n);
  const A = 0, B = 1, VIEW = 8, START = 9;
  function tick(buttons = [], dt = .05) {
    pad.buttons.forEach((b, i) => { b.pressed = buttons.includes(i); });
    input.update(dt);
    game.update(dt);
    camera.prepare(dt);
    const sample = { state: game.state, jump: input.pressed('jump'), pause: input.pressed('pause'),
      crouch: input.crouch, fire: input.fire, shoulder: input.pressed('shoulder') };
    input.endFrame();
    return sample;
  }
  function click(act) {
    const target = doc.createElement('button', menus.root);
    target.dataset.act = act;
    target.closest = () => target;
    menus.root.send('click', { target });
  }
  function key(code, props = {}) {
    ctx.send('keydown', { target: doc.body, code, ...props });
    ctx.send('keyup', { code });
  }

  click('settings');
  key('Enter');
  assert(menus.panelOpen);
  doc.createElement('input', menus.root.querySelector('.panel')).focus();
  tick([A]);
  assert(menus.panelOpen && game.state === 'title', '设置滑条上的 A 键意外触发出击');
  tick();
  for (const button of [B, START]) {
    ctx.__sl.setEdit(true);
    tick([button]);
    assert(!ctx.__sl.state().edit && menus.panelOpen, '退出布局编辑时误关设置');
    tick();
  }
  ctx.__sl.setEdit(true);
  let consumed = false;
  key('Escape', { stopImmediatePropagation() { consumed = true; } });
  assert(consumed && !ctx.__sl.state().edit && menus.panelOpen);
  tick([START]);
  assert(!menus.panelOpen && game.state === 'title', '设置中的 Start 误触发出击');
  tick();

  for (const start of [START, A]) {
    assert.equal(tick([start]).state, 'intro');
    const held = tick([start]);
    assert(held.state === 'intro' && !held.pause && !held.jump);
    assert.equal(tick([], 3).state, 'playing');
    for (const resume of [B, A, START]) {
      assert.equal(tick([START]).state, 'paused');
      const side = camera.side;
      tick([VIEW]);
      assert.equal(camera.side, side, '暂停中误换肩');
      tick();
      click('settings');
      assert.equal(tick([START]).state, 'paused');
      assert(!menus.panelOpen);
      tick();
      const before = game.run.time;
      assert.equal(tick([resume]).state, 'playing');
      assert.equal(game.run.time, before, '菜单切换当帧推进了游戏时间');
      const held = tick([resume]);
      assert(held.state === 'playing' && !held.jump && !held.crouch && !held.pause);
      tick();
    }
    assert(tick([A]).jump);
    assert(tick([B]).crouch);
    const side = camera.side;
    assert(tick([VIEW]).shoulder);
    assert.notEqual(camera.side, side);
    assert(!tick([VIEW]).shoulder, '持续按住 View 触发多次换肩');
    assert.notEqual(camera.side, side);
    tick();
    key('KeyZ');
    assert.equal(camera.side, side, '按 Z 未切回原先肩位');
    pad.mapping = '';
    assert(!tick([VIEW]).shoulder, '非标准手柄不应自动绑定第 8 键');
    pad.mapping = 'standard';
    tick();
    n.events.emit('player:dead', {});
    tick([], 2);
    assert.equal(tick([START]).state, 'intro', '重试后立即暂停');
    game.pause();
    click('totitle');
    tick();
  }
  console.log('通过   手柄出击、重试、暂停、设置与编辑器返回，长按隔离和 View 键');

  key('Enter', { repeat: true });
  key('Enter', { target: doc.createElement('input') });
  n.btRoom = {};
  key('Enter');
  n.btRoom = null;
  assert.equal(game.state, 'title');
  ctx.send('keydown', { target: canvas, code: 'Enter' });
  assert.equal(game.state, 'intro');
  assert(!tick().fire, '按住 Enter 出击时误触发游戏内动作');
  ctx.send('keyup', { code: 'Enter' });
  tick([], 3);
  ctx.send('keydown', { target: canvas, code: 'Enter' });
  assert(tick().fire);
  ctx.send('keyup', { code: 'Enter' });
  tick();

  const mouse = { type: 'pointerdown', target: canvas, pointerType: 'mouse' };
  ctx.send('touchstart', { touches: [{}] });
  const initialSide=camera.side;
  camera.swapButton.send('touchstart');
  camera.swapButton.send('click',{detail:1});
  assert.notEqual(camera.side,initialSide,'触屏换肩未响应或重复响应');
  ctx.send('pointerdown', mouse);
  assert(input.touch, '仍有手指按下时不应切到鼠标');
  ctx.send('touchend', { touches: [] });
  ctx.send('pointerdown', { ...mouse, sourceCapabilities: { firesTouchEvents: true } });
  assert(input.touch, '触屏兼容事件不应切到鼠标');
  ctx.send('pointerdown', mouse);
  assert(!input.touch && input.device === 'kbm');
  canvas.send('mousedown', { button: 0 });
  assert(tick().fire);
  ctx.send('mouseup', { button: 0 });
  assert(!tick().fire);
  assert.deepEqual(ctx.__errors, []);
  console.log('通过   键盘快捷键和触控、鼠标切换');
}

const game=loadGame();
check(game);
const sample=game.audioSample('phase_chime');
const data=sample.ch[0];
assert.equal(data.length,Math.round(sample.sr*.32));
assert(!sample.loop&&data.every(Number.isFinite));
const peak=data.reduce((a,v)=>Math.max(a,Math.abs(v)),0);
assert(peak>.39&&peak<.41);
console.log('通过   相位提示音采样、音量和时长');
