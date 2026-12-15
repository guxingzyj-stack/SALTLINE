function slReefTiers(){
 const charts={
  wasp:  [[62,78,102],  [0,.02,.04], 1],
  gull:  [[106,132,156],[.05,.08,.10],1],
  hound: [[210,255,310],[.12,.16,.19],.94],
  turret:[[296,360,425],[.22,.26,.30],.9],
  mech:  [[465,570,695],[.30,.34,.38],.85],
  warden:[[820,1020,1230],[.37,.41,.45],.80],
  boss:  [[2160,2720,3360],[.44,.48,.52],.72]
 };
 const table={};
 for(const [i,key] of ['standard','hard','brutal'].entries()){
  const v=(a,b,c)=>[a,b,c][i];
  const wave=(G,H,W,M,B)=>({gull:G,hound:H,wasp:W,mech:M,warden:B});
  const d=table[key]={
   index:i,label:v("标准","困难","残酷"),brief:v("预警较长，恢复较快","重甲增援，节奏加快","短预警，多点封锁"),
   player:{regenDelay:v(3.8,5,6.25),regenRate:v(22,16,12)},
   ai:{maxTokens:v(2,3,3),maxTokensCrowd:v(2,3,4),tokenGap:v(1.16,.94,.72),exposureUp:v(.105,.13,.155)},
   flow:{
     patrol:v(wave(2,1,1,1,0),wave(2,2,1,1,0),wave(3,2,2,2,0)),
     waves:v([wave(2,1,1,1,0),wave(2,1,2,1,1),wave(3,2,2,1,1),wave(3,2,2,2,1)],
             [wave(2,2,2,1,0),wave(3,2,2,2,1),wave(3,2,2,2,1),wave(3,2,3,2,1)],
             [wave(3,2,2,2,0),wave(3,2,2,2,1),wave(4,2,3,2,1),wave(4,3,3,3,1)]),
     maxAlive:v(8,10,12),spawnStagger:v(.90,.78,.67),pursuitEvery:v(8,6.8,5.8),pursuitExtra:v(4,6,8)
   },
   waveMul:v(.90,1,1.12),holdDelay:v(1,.93,.87),holdArmor:v(.046,.052,.058),
   wasp:{explodeDamage:v(36,43,51),speed:v(10.3,11.55,12.8),fuse:v(.91,.79,.69),chainDamage:70},
   gull:{boltDamage:v(6,8,10),telegraph:v(.71,.58,.5),burst:v(3,3,4),cooldown:v([2.3,3.4],[1.95,2.95],[1.62,2.55]),spreadFar:v(.07,.061,.055),spreadNear:v(.022,.019,.016)},
   hound:{
        shotDamage:v(5,6,8),burst:v(4,4,5),telegraph:v(.63,.53,.45),cooldown:v([2.1,3.3],[1.85,2.75],[1.56,2.45]),spreadFar:v(.118,.105,.085),spreadNear:v(.045,.04,.033),lungeDamage:v(16,21,26),runSpeed:v(4.45,4.9,5.22)
      },
   turret:{shotDamage:v(6,8,9),burst:v(4,5,6),telegraph:v(.78,.65,.56),cooldown:v([2,3.1],[1.82,2.83],[1.66,2.46])},
   mech:{boltDamage:v(9,11,13),burst:v(4,4,5),telegraph:v(.7,.59,.49),cooldown:v([2.2,3.28],[1.9,2.94],[1.65,2.64]),runSpeed:v(3.65,3.98,4.25)},
   warden:{shotDamage:v(19,23,27),lungeDamage:v(26,32,38),telegraph:v(1.28,1.09,.94),cooldown:v([2.65,3.25],[2.25,2.9],[1.96,2.5]),runSpeed:v(3.28,3.65,3.98),rangeMin:6,rangeMax:22},
   boss:{
        boltDamage:v(10,12,14),burst:v(4,5,5),burstGap:v(.165,.152,.143),telegraph:v(.94,.79,.66),cooldown:v([2.8,3.3],[2.4,2.96],[2.17,2.66]),runSpeed:v(2.9,3.25,3.55),strafeSpeed:v(1.63,1.88,2.17),spreadFar:v(.064,.055,.048),spreadNear:v(.025,.022,.019),
      pulseDamage:v(30,36,42),lead:v(1.77,1.48,1.25),rest:v(3.05,2.64,2.32),reach:v(2.12,2.25,2.35),phaseCount:v(2,3,3)}
  };
  for(const [id,[hp,armor,core]] of Object.entries(charts)){
    Object.assign(d[id],{hp:hp[i],armor:armor[i],core});
  }
 }
 return table
}
function slReefApply(g,profile,initial){
 const v=profile[g.type];
 if(!v||!g.alive)return;
 const ratio=initial?1:Math.max(0,Math.min(1,g.hp/Math.max(1,g.maxHp)));
 g.maxHp=v.hp;g.hp=ratio*v.hp;g.armor=v.armor;g.weakScale=v.core;
 if(!g.reefDamage){
   g.reefDamage=g.damage;
   g.damage=function(value,pt,dir,part){
     if(!g.alive||!Number.isFinite(value)||value<=0)return false;
     const loss=value*(part==="weak"?g.weakScale:1-g.armor);
     // Round-off near zero must not add another hit.
     const killed=g.reefDamage(loss+1e-7>=g.hp?g.hp:loss,pt,dir,part);
     if(killed)g.hp=0;
     g.wakeNote?.(pt,loss);
     return killed
   }
 }
}
function slReefScale(tune,d,wave){
 const extra=Math.max(0,wave-1);
 if(!extra)return;
 const health=Math.min(1.76,1+d.holdArmor*extra),force=Math.min(1.35,1+.027*extra),delay=Math.max(.76,1-.017*extra);
 for(const id of ['gull','wasp','hound','turret','mech','warden','boss']){
   const q=tune[id];if(!q)continue;
   q.hp=Math.round(q.hp*health);
   for(const k of ['boltDamage','shotDamage','lungeDamage','explodeDamage','pulseDamage'])if(q[k]!=null)q[k]=Math.round(q[k]*force);
   if(q.cooldown)q.cooldown=q.cooldown.map(t=>t*delay)
 }
}
function slReefMeter(n,box,bar,num){
 const name=box.querySelector(".h-boss-top span");
 const tags={wasp:'黄蜂',gull:'海鸥',hound:'猎犬',turret:'哨戒炮塔',mech:'铁卫',warden:'典狱长',boss:'IG-00'};
 let last=null,until=-1,token=-1,prior="";
 n.events.on('player:hitEnemy',v=>{last=v?.enemy;until=n.time.t+1.65;token=last?.id});
 n.events.on('game:state',v=>{if(v.state==='title'||v.state==='intro')last=null});
 return ()=>{
   const danger=n.enemies?.list?.find?.(e=>e.alive&&e.reefCast?.risk);
   const leader=danger||n.game?.run?.bossObj||n.enemies?.list?.find?.(e=>e.alive&&e.isBoss);
   let target=leader?.alive?leader:(last?.alive&&last.id===token&&n.time.t<until?last:null);
   box.classList.toggle("on",!!target);
   if(!target)return;
   const pct=Math.max(1,Math.min(100,Math.ceil(target.hp/target.maxHp*100-1e-8)));
   const state=target.reefCast?.move;
   const title=tags[target.type]+'  '+((state?.label?state.label+(target.reefCast?.risk?' · 离圈':''):'')||((target.type==='boss'&&target.hp<=target.maxHp/2?'Ⅱ · ':'')+'减伤 '+Math.round(target.armor*100)+'%'));
   const text=title+pct;
   if(text===prior)return;
   prior=text;if(name)name.textContent=title;num.textContent=pct+"%";bar.style.width=pct+"%";
   box.classList.toggle('minor',target.type!=='boss');
   box.classList.toggle('charging',!!state);
 }
}

// Compound ground contacts. Use the same steel surfaces for walking, view rays,
// projectiles and sight queries. Static terrain sampling ignores fallen robots.
