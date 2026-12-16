'use strict';
// node tests/mission-browser.cjs [path-to-release.html]
// Run the real session, HUD, physics, spawn picker and enemy pools offline.
// Move directly between test positions, hold interact and simulate defeats.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

function exercise({scenario,phone}) {
  const g=window.__G,{game,events,enemies,input,player,physics}=g;
  const {run,menus}=game, settings=menus.settings;
  const zones=scenario==='classic'?['north','west','south','quay']:['south','west','north','quay','yard'];
  const tag=(phone?'手机':'电脑')+' '+scenario;
  function check(ok,msg) { if(!ok) throw Error(tag+' '+msg) }
  check(g.display.phone===phone && !enemies.stub,'设备检测或敌人系统异常');
  const spawned=[],done=[],markers=[],listeners=[];
  let held=false,all=0,escaped=0;
  const down=input.down, setMarkers=g.hud.setMarkers;
  input.down=key=>key==='interact'?held:down.call(input,key);
  g.hud.setMarkers=function(items) {
    markers.splice(0,markers.length,...items.map(m=>m.id));
    return setMarkers.call(this,items);
  };
  const on=(name,fn)=>listeners.push(events.on(name,fn));
  on('enemy:spawn',({enemy})=>{
    const {x,z}=enemy.pos;
    const zone=g.level.zones.find(s=>x>=s.min[0] && x<s.max[0] && z>=s.min[1] && z<s.max[1]);
    spawned.push({type:enemy.type,zone:zone?.name,x,z,time:run.time,dist:Math.hypot(x-player.pos.x,z-player.pos.z)});
  });
  on('objective:done',e=>done.push(e));
  on('objective:all',()=>all++);
  on('extraction:reached',()=>escaped++);
  function advance(seconds,until=()=>false) {
    for(let tick=0;tick<Math.ceil(seconds/.04) && !until();tick++) game.update(.04);
  }
  function approach(site) {
    const angle=site.object.rotation.y;
    player.forward.set(-Math.sin(angle),0,-Math.cos(angle));
    player.pos.copy(site.pos).addScaledVector(player.forward,-1.6);
    if(site.pos.y===0) check(physics.nav.isWalkable(player.pos.x,player.pos.z),site.site+' 正面无法通行');
  }
  function defeatAll() {
    for(const enemy of enemies.list.filter(e=>e.alive)) {
      enemy.alive=false;
      events.emit('enemy:killed',{enemy,type:enemy.type,pos:enemy.pos});
    }
    enemies.clear();
  }
  try {
    Object.assign(settings,{scenario,density:'normal',quality:'low'});
    menus.applySettings('quality');
    game.setDifficulty('standard');
    game.start({mode:'mission',skipIntro:true});
    const {level}=g, {relays}=run;
    check(game.state==='playing' && level.scenario===scenario && run.mode==='mission','地图切换失败');
    check(relays.length===zones.length && relays.every((r,j)=>r.o.zone===zones[j]),'中继数量或路线异常');
    const opening=spawned.filter(m=>m.type!=='turret');
    for(const zone of ['north','west','south']){
      const p=relays.find(r=>r.o.zone===zone).o.pos;
      check(opening.some(m=>m.zone===zone&&Math.hypot(m.x-p.x,m.z-p.z)<23),'中继附近缺少巡逻 '+zone);
    }
    check(opening.every(m=>m.dist>=22) && enemies.aliveCount()<game.flow.maxAlive,'开局缺少缓冲空间');
    const boat=level.extraction.pos;
    player.pos.copy(boat); advance(.6);
    check(game.state==='playing' && run.focus===relays[0],'提前撤离或推荐点错误');
    const order=[1,2,0,3,4].slice(0,relays.length);
    for(const [j,index] of order.entries()) {
      const relay=relays[index];
      approach(relay.o); advance(.6);
      check(run.focus===relay && markers.includes(relay.id),relay.id+' 就近引导失败');
      if(j===0) {
        held=true; advance(.6);
        const partial=relay.t;
        game.pause(); advance(.6);
        check(partial>0 && partial<1 && relay.t===partial,'暂停未冻结进度');
        game.resume(); held=false; advance(.6);
        check(relay.t===0 && !relay.cut,'中断后进度未回退');
      }
      held=true; advance(game.flow.cutSeconds+.12); held=false;
      check(relay.cut && run.cut===j+1 && done.length===j+1 && done[j].id===relay.id &&
        done[j].index===j+1 && done[j].total===zones.length,relay.id+' 交互计数错误');
      check(!markers.includes(relay.id),'已完成的中继仍被引导');
      if(!run.allCut) check(run.queue.length>0 && !all && !run.bossAlive,'过早进入最终阶段');
    }
    check(run.allCut && all===1 && !run.queue.length && run.bossAlive && markers.includes('boss'),'最终阶段未部署');
    check(enemies.aliveCount()<=game.flow.maxAlive,'最终阶段超出人数限制');
    player.pos.copy(boat); advance(.5);
    check(game.state==='playing' && !escaped,'最终阶段提前撤离');
    defeatAll();
    check(!run.bossAlive && markers.includes('extract'),'撤离引导未解锁');
    advance(3.6);
    check(game.state==='complete' && menus.screen==='complete' && escaped===1,'结算失败');

    settings.density='swarm';
    game.setDifficulty('brutal');
    const peaks={};
    for(const [tier,cap] of Object.entries(phone?{low:8,medium:10,high:11,ultra:11}:{high:null})) {
      settings.quality=tier; menus.applySettings('quality');
      check(g.quality.name===tier,'画质切换失败 '+tier);
      if(phone) check(g.quality.msaa===0 && g.quality.planar===0,'手机开启了高开销渲染 '+tier);
      else check(g.quality.planar>0,'桌面反射丢失');
      spawned.length=0;
      game.start({mode:'holdout',skipIntro:true});
      check(!run.relays.length && !run.cut && !run.bossAlive && !enemies.aliveCount(),'固守继承了任务状态');
      advance(5,()=>run.waveOn);
      const size=run.queue.length;
      check(run.wave===1 && !spawned.length && size>11,'首波队列异常');
      for(const zone of ['north','south','west']) {
        approach(level.objectives.find(o=>o.zone===zone));
        const prev=spawned.length;
        advance(3,()=>spawned.length>prev);
        const m=spawned[prev];
        check(m && m.dist>=14 && m.dist<=42,zone+' 入场未跟随当前位置 '+JSON.stringify(m));
      }
      advance(16);
      const peak=peaks[tier]=enemies.aliveCount();
      check(spawned.every(m=>m.type!=='turret' && m.dist>=14),'固守出现固定单位或距离过近');
      check(cap?peak===cap && run.queue.length>0:peak>11 && peak<=game.flow.maxAlive,tier+' 峰值 '+peak);
      const remaining=run.queue.length;
      defeatAll();
      advance(12,()=>!run.queue.length);
      check(!run.queue.length && enemies.aliveCount()===remaining,'空位未补齐');
      check(spawned.every((m,j)=>!j||m.time-spawned[j-1].time>=.5),'队列积压后集中入场');
      defeatAll(); advance(.2);
      check(!run.waveOn && run.wavesCleared===1 && run.kills===size,'首波未结束');
      advance(game.holdout.breather+1,()=>run.waveOn);
      check(run.wave===2 && run.queue.length>0,'休整后未进入第二波');
    }
    return {tag,order:order.map(j=>relays[j].short).join(''),peaks,errors:window.__errors};
  } finally {
    input.down=down; g.hud.setMarkers=setMarkers;
    for(const off of listeners) off();
  }
}

async function checkDevice(browser,phone) {
  const page=await browser.newPage({
    offline:true,isMobile:phone,hasTouch:phone,viewport:{width:728,height:360},
    ...(phone?{userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'}:{})
  });
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())});
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text().slice(0,240))});
  const url=pathToFileURL(process.argv[2] || path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html'));
  url.search='?q=low&step=1&dt=.04&noaudio=1&seed=4207';
  try {
    await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:120000});
    await page.waitForFunction(()=>window.__fatal || (window.__ready && window.__step===0),null,{timeout:120000});
    assert.equal(await page.evaluate(()=>window.__fatal),null);
    for(const scenario of ['expanded','classic']) {
      const result=await page.evaluate(exercise,{scenario,phone});
      assert.deepEqual(result.errors,[]); assert.deepEqual(errors,[]);
      console.log('通过',result.tag,'中继顺序',result.order,'固守峰值',result.peaks);
    }
  } finally { await page.close() }
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try { await checkDevice(browser,true); await checkDevice(browser,false) }
  finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1});
