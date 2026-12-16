async function I5(n){
  let e={
    brass:4,glove_fabric:3
  },t=B=>n.mats.get(B,{
    triplanar:!0,vertexColors:!0,scale:e[B]||1
  }),i=(B,X)=>{
    let re=new ht(B,X);
    return re.castShadow=!1,re.receiveShadow=!0,re.frustumCulled=!1,re
  },s=(B,X,re,Y,he)=>{
    let V=new L0({
      color:new Qe(X[0],X[1],X[2]),roughness:re,metalness:Y,vertexColors:!0
    });
    return V.name=B,he>=0&&_E(V,he),V
  },o={
    ano:s("pac9_anodised",[.0085,.009,.0105],.4,.45,0),plain:s("pac9_matte",[1,1,1],.92,0,4),steel:s("pac9_phosphate",[.016,.016,.0165],.5,.7,1),poly:s("pac9_polymer",[.0125,.0128,.0135],.62,0,2),tan:s("pac9_polymer_tan",[.105,.08,.05],.62,0,2),slide:s("pac4_nitride",[.008,.0083,.0092],.36,.55,0),dots:new L0({
      color:new Qe(.3,.42,.3),emissive:new Qe(.16,.5,.2),emissiveIntensity:.55,roughness:.35,metalness:0
    }),fab:t("glove_fabric"),brass:t("brass")
  };
  o.dots.name="pac4_tritium";
  let r=n.rng&&n.rng.fork?n.rng.fork():Math.random,a={
    t:0,cooldown:0,prevFire:!1,dryDone:!1,fireQ:0,autoReload:-1,reload:null,burst:0,lastShot:-9,bloom:0,heat:0,smoke:0,smokeTick:0,adsLin:0,adsE:0,sprintT:0,reloadW:0,rackW:0,finger:0,flashT:0,flashDur:.05,recPhase:0,wasGround:!0,lastVy:0,spreadS:.0125,idleT:0,inspect:-1,hol:0,adsWant:!1,spWant:!1,urgent:!1,antYT:0,antRT:0,gait:0,gOffT:0,gOff:pn(9,1),stride:{
      x:1.55,v:0,w:14,z:1
    },spd:0,stepEv:0,jumpEv:0,landEv:-1,landSide:1,lpR:0,lpF:0,breath:0,exert:0,wallT:0,wallK:0,adsV:pn(23,.75),adsS:pn(9,1),spV:pn(17,1),rwS:pn(45,1),rkS:pn(45,1),wall:pn(10,1),amt:pn(13,1),kZ:pn(44,.55),kP:pn(36,.5),kY:pn(30,.45),kR:pn(31,.42),kX:pn(40,.5),kU:pn(40,.5),swY:pn(13.5,.64),swP:pn(13.5,.64),jY:pn(20.5,.56),jP:pn(20.5,.56),jR:pn(20.5,.56),inZ:pn(15,.48),inX:pn(15,.48),inP:pn(15,.48),inR:pn(15,.48),stance:pn(13,1),stance2:pn(5.5,1),bump:pn(24.5,.61),antY:pn(50,.8),antR:pn(50,.8)
  };
  n.events&&n.events.on&&(n.events.on("player:step",()=>{
    a.stepEv=1
  }),n.events.on("player:jump",()=>{
    a.jumpEv=1
  }),n.events.on("player:land",B=>{
    a.landEv=B&&B.speed>0?B.speed:0
  }));
  let l={
    freeze:!1,pause:!1,reloadT:null,empty:!1,flash:!1,noFire:!1,ads:!1,sprint:!1,noIdle:!1
  };
  l.S=a;
  let c={
    t:0,T:0,empty:!1,rig:null,seated:!1,fresh:!1,f:null
  },u={
    active:!1,phase:"",t:0,fresh:!1,from:null,to:null
  };
  function f(B,X,re,Y){
    if(B.t<re||B.f[X])return!1;
    B.f[X]=1,X==="magin"&&h(B);
    let he={
      phase:X,empty:B.empty,weapon:B.rig.id
    };
    return Y&&Object.assign(he,Y),n.events.emit("weapon:reload",he),!0
  }
  function h(B){
    let X=B.rig.slot,re=Math.min(X.magSize-X.ammo,X.reserve);
    X.ammo+=re,X.reserve-=re,B.seated=!0
  }
  let p=vS(n,Ro),d={
    G:n,S:a,mats:o,mk:i,rng:r,ev:f,arms:p
  };
  function makeShotgun(ctx){
  let w=wS(ctx);
  w.id="shotgun";
  w.name="BR-12 破门霰弹";
  w.slot={id:"shotgun",name:"BR-12 霰弹枪",ammo:8,magSize:8,reserve:32};
  w.def={
      magSize:8,reserve:32,rpm:86,damage:18,pellets:8,range:65,auto:!1,adsTime:.2,inspect:!0,flashLight:76,flashScale:1.6,smoke:!0,spread:{
        hip:.056,ads:.03,moveHip:.02,moveAds:.01,bloomHip:.024,bloomAds:.012,air:.036,crouch:.008,shot:.24,decay:2.5
      }
    };
  w.muzzle=[0,.016,-.585];
  w.eject=[.024,.008,-.028];
  w.sight=[0,.048,-.03];
  if(w.flash)w.flash.position.fromArray(w.muzzle);

  let baseShot=w.shot,baseRec=w.recoil;
  w.shot=function(empty){baseShot&&baseShot.call(w,empty);w._pumpT=.42};
  w.recoil=function(b0,k0,pl){baseRec.call(w,b0,k0*1.85,pl);pl&&pl.addShake&&pl.addShake(.075)};
  return w;
} function makeRailgun(ctx){
  let w=wS(ctx);
  w.id="railgun";
  w.name="SR-40 磁轨狙击";
  w.slot={id:"railgun",name:"SR-40 磁轨狙击",ammo:5,magSize:5,reserve:20};
  w.def={
      magSize:5,reserve:20,rpm:54,damage:125,pellets:1,pierce:3,range:380,auto:!1,adsTime:.2,inspect:!0,flashLight:105,flashScale:1.35,flashColor:3463423,smoke:!0,spread:{
        hip:.016,ads:.00012,moveHip:.016,moveAds:.001,bloomHip:.012,bloomAds:.0012,air:.024,crouch:.003,shot:.32,decay:2.1
      }
    };
  w.muzzle=[0,.010,-.838];
  w.eject=[.024,.011,-.052];
  w.sight=[0,.090,-.088];
  w.views=Uy.map(vw=>({...vw,ADS:{p:[0,-.090,-.128],r:[0,0,0]}}));

  /* =====================================================================
     WEAPON #1 GRADE PBR SHADERS + 3D VOXEL CAVITY AO (sy) + BATCHING (Fs)
     ===================================================================== */
  w._charge=1;w._shotGlow=0;
  let baseShot=w.shot,baseRec=w.recoil;
  w.shot=function(empty){baseShot&&baseShot.call(w,empty);w._charge=0;w._shotGlow=1};
  w.recoil=function(b0,k0,pl){baseRec.call(w,b0,k0*2.15,pl);pl&&pl.addShake&&pl.addShake(.095)};
  return w;
} function rc6MakeHeavy(){
 const mg=wS(d);
 mg.id="lmg";mg.slot={id:"lmg",name:"MG-86 风暴",ammo:60,magSize:60,reserve:180};
 mg.def={...mg.def,magSize:60,reserve:180,damage:21,spread:{...mg.def.spread}};
 return mg;
}
const v={},y=[],rc6Pool=new Map();
function rc6Build(id,config){
 const entry=rc6ByKey.get(id);
 const optic=config.tune[id]?.optic??entry.base.optic;
 const cacheId=id+"/"+optic;
 if(rc6Pool.has(cacheId))return rc6Pool.get(cacheId);
 const w=entry.type==="lmg"?rc6MakeHeavy():entry.type==="railgun"?makeRailgun(d):entry.type==="shotgun"?makeShotgun(d):entry.type==="pistol"?zS(d):wS(d);
 w.rc6entry=entry;w.rc7optic=optic;w.rc6fit=rc6FitFor(entry,optic);w.rc6base={...w.def,spread:{...w.def.spread}};
 BTGame.dress(w,d);
 w.root.traverse(o=>o.layers.set(Ro));w.root.visible=false;
 rc6Pool.set(cacheId,w);
 return w;
}
function rc6Configure(w,idx,config){
 const e=w.rc6entry,values=config.tune[e.key]||e.base,raw=w.rc6base;
 const stable=100/values.stability,spread={...raw.spread};
 for(const k of ["hip","ads","moveHip","moveAds","bloomHip","bloomAds","air","crouch"])if(Number.isFinite(spread[k]))spread[k]*=stable;
 Object.assign(w.def,{damage:values.damage,rpm:values.rpm,magSize:values.magSize,reserve:e.reserve,spread});
 w.rc6stable=stable;w.blackTide.material.uniforms.skin.value=values.finish;
 const title=e.code+" "+e.name;
 w.name=title;w.root.name="SALTLINE / "+title;
 Object.assign(w.slot,{id:rc6Slots[idx],name:title,short:e.code,art:e.key,optic:w.rc7optic,type:e.type,magSize:values.magSize,ammo:values.magSize,reserve:e.reserve});
 return w
}
// Cache one graphic per distinct preset. Ammunition, transitions and timers
// belong to each crew member. The HUD only knows about the two active slots.
const crewArt=new Map();
function keepRigs(rigs){
 BTGame.rc7Hold(rigs.map(a=>a.blackTide.geometry));
 for(const [k,item] of rc6Pool){
   if(rigs.includes(item))continue;
   item.blackTide.material.dispose();
   const layer=item.root.getObjectByName("Black Tide · glass");
   layer?.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
   rc6Pool.delete(k)
 }
}
function attachRigs(rigs,boot=false){
 if(!boot){I();j();u.active=false;E.pending=null}
 for(const item of y){item.root.visible=false;n.camera.remove(item.root)}
 for(const id of rc6Slots)delete v[id];
 y.length=0;
 rigs.forEach((rig,i)=>{
   rig.slot.id=rc6Slots[i];
   rig.root.visible=false;
   n.camera.add(rig.root);
   y[i]=v[rc6Slots[i]]=rig;
 });
 if(!boot){
   E.slots.splice(0,E.slots.length,...y.map(rig=>rig.slot));
   M(E.view)
 }
}
function rc6Bind(next,boot=false){
 const rigs=next.ids.map(id=>rc6Build(id,next));
 crewArt.clear();
 rigs.forEach((rig,i)=>rc6Configure(rig,i,next));
 attachRigs(rigs,boot);
 keepRigs(rigs);
 if(!boot){E.info=rc6Info();T();E.snap();E.setVisible(g)}
}
function beginSquad(members){
 const config=n.armory.state;
 // Drop the old pins before building the new set. At most eight models
 // belong to the squad, within the ten entry geometry cache.
 BTGame.rc7Hold([]);
 for(const member of members)for(const {art} of member.kit.slots){
   if(!crewArt.has(art))crewArt.set(art,rc6Configure(rc6Build(art,config),0,config))
 }
 keepRigs([...crewArt.values()])
}
function endSquad(){
 if(!crewArt.size)return;
 BTGame.rc7Hold([]);
 rc6Bind(n.armory.state);
 n.events.emit("rc6:loadout",{slots:E.slots})
}
function rc6Info(){
 return {tris:y[0].info.tris,meshes:y[0].info.meshes,pistol:y[1].info,shotgun:y[2].info,railgun:y[3].info,lmg:y[4].info}
}
n.armory=rc6Create(n,rc6Bind);rc6Bind(n.armory.state,true);
for(const B of y)console.log("[weapon]",B.name,B.info.tris,"tris");
let b=y[0],g=!0,slWheelT=0;
  addEventListener("wheel",ev=>{
    if((!g&&!n.squad?.seated)||n.squad?.selecting||n.game?.state!=="playing"||!n.player.alive)return;
    let now=performance.now();
    if(now-slWheelT<160)return;
    slWheelT=now;
    let cur=u.active?u.to:b,idx=y.indexOf(cur),dir=ev.deltaY>0?1:-1;
    U(y[(idx+dir+y.length)%y.length].slot.id)
  },{
    passive:!0
  });
  let E={
    state:"idle",ads:0,spread:.0125,railCharge:1,debug:l,slots:y.map(item=>item.slot),rigs:v,pending:null,arms:p,info:rc6Info(),update:O,reset:T,switchTo:U,swap(){
      let cur=u.active?u.to:b,idx=y.indexOf(cur);
      return U(y[(idx+1)%y.length].slot.id)
    },equip(B){
      v[B]&&(I(),u.active=!1,E.pending=null,a.hol=0,_(v[B]),p.snap())
    },beginSquad,endSquad,crewRig(art){return crewArt.get(art)},saveKit(){
      // Store numbers and slot identifiers only. The whole squad shares one render rig.
      return {current:E.current,slots:E.slots.map(({id,art,ammo,reserve})=>({id,art,ammo,reserve})),
        cooldown:a.cooldown,autoReload:a.autoReload,
        animation:a.reload?{t:c.t,T:c.T,empty:c.empty,seated:c.seated,f:{...c.f}}:null,
        pending:u.active?{to:u.to.slot.id,phase:u.phase,t:u.t}:null}
    },loadKit(kit){
      if(crewArt.size)attachRigs(kit.slots.map(slot=>crewArt.get(slot.art)));
      E.equip(kit.current);
      for(const slot of kit.slots){
        const item=v[slot.id];
        item.slot.ammo=Math.min(item.slot.magSize,slot.ammo);
        item.slot.reserve=slot.reserve;
        item.reset();item.syncArt()
      }
      a.prevFire=false;a.cooldown=kit.cooldown;a.autoReload=kit.autoReload;
      a.lastShot=-9;E.ads=0;E.state="idle";
      if(kit.animation){
        Object.assign(c,kit.animation,{rig:b,fresh:false,f:{...kit.animation.f}});
        a.reload=c;E.state="reloading";
      }else if(kit.pending){
        Object.assign(u,kit.pending,{active:true,fresh:false,from:b,to:v[kit.pending.to]});
        E.pending=kit.pending.to;E.state="switching"
      }
      E.snap()
    },setVisible(B){
      g=!!B,b.root.visible=g,p.setVisible(g)
    },muzzleWorld:S,reloadNow:z,addAmmo(B){
      b.slot.reserve+=B
    },setWetness(B){
      iy.value=kh.value=Math.max(0,Math.min(1,+B||0))
    },snap(){
      let B=n.player,X=(!!B.sprinting||l.sprint)&&!n.input.fire&&!n.input.ads&&!a.reload;
      a.adsLin=(n.input.ads||l.ads)&&!u.active?1:0,a.adsE=Ot(a.adsLin),E.ads=a.adsE,a.adsWant=a.adsLin>0,a.sprintT=X?1:0,a.spWant=X;
      for(let re of DS)Xn(a[re]);
      Xn(a.adsV,a.adsLin),Xn(a.adsS,a.adsLin),Xn(a.spV,a.sprintT),Xn(a.rwS,a.reloadW),Xn(a.rkS,a.rackW),a.lpR=0,a.lpF=0,a.gait+=a.gOff.x,Xn(a.gOff),a.gOffT=0,a.stepEv=0,a.jumpEv=0,a.landEv=-1,a.wasGround=B.onGround!==!1,Xn(a.stance,B.crouching?1:0),Xn(a.stance2,B.crouching?1:0),a.wallK=0,a.antYT=0,a.antRT=0;
      for(let re of y)re.snapArms&&re.snapArms();
      p.snap()
    },view:1,setView:M
  };
  function M(B){
    B=Math.max(1,Math.min(3,Math.round(+B)||1)),E.view=B;
    for(let X of y)X.setView&&X.setView(B-1);
    return B
  }
  Object.defineProperties(E,{
    name:{
      enumerable:!0,get:()=>b.slot.name
    },ammo:{
      enumerable:!0,get:()=>b.slot.ammo,set:B=>{
        b.slot.ammo=B
      }
    },magSize:{
      enumerable:!0,get:()=>b.slot.magSize
    },reserve:{
      enumerable:!0,get:()=>b.slot.reserve,set:B=>{
        b.slot.reserve=B
      }
    },damage:{
      enumerable:!0,get:()=>b.def.damage
    },rpm:{
      enumerable:!0,get:()=>b.def.rpm
    },current:{
      enumerable:!0,get:()=>b.slot.id
    },type:{
      enumerable:true,get:()=>b.id
    },art:{
      enumerable:true,get:()=>b.slot.art
    },root:{
      enumerable:!0,get:()=>b.root
    }
  });
  function _(B){
    b.flash&&(b.flash.visible=!1),b.root.visible=!1,finishBtExit(),b=B,b.root.visible=g;
    let X=B.motion;
    for(let re of UD)a[re].w=X.recoil.spr[re][0],a[re].z=X.recoil.spr[re][1],Xn(a[re]);
    for(let re of["swY","swP"])a[re].w=X.sway.spr[0],a[re].z=X.sway.spr[1];
    for(let re of["jY","jP","jR"])a[re].w=X.air.spr[0],a[re].z=X.air.spr[1];
    for(let re of["inZ","inX","inP","inR"])a[re].w=X.inertia.spr[0],a[re].z=X.inertia.spr[1];
    Xn(a.adsV),Xn(a.adsS),Xn(a.rwS),Xn(a.rkS),Xn(a.antY),Xn(a.antR),a.antYT=0,a.antRT=0,a.adsWant=!1,a.reloadW=0,a.rackW=0,a.cooldown=0,a.fireQ=0,a.dryDone=!1,a.burst=0,a.bloom=0,a.heat=0,a.smoke=0,a.flashT=0,a.finger=0,a.adsLin=0,a.adsE=0,a.inspect=-1,a.idleT=0,a.autoReload=-1
  }
  function T(){
    finishBtExit(),j(),p.snap();
    for(let B of y)B.slot.ammo=B.def.magSize,B.slot.reserve=B.def.reserve,B.reset(),B.syncArt(),B.flash&&(B.flash.visible=!1);
    a.reload=null,u.active=!1,E.pending=null,E.state="idle",E.ads=0,Object.assign(a,{
      prevFire:!1,lastShot:-9,sprintT:0,reloadW:0,rackW:0,hol:0,gait:0,gOffT:0,spd:0,stepEv:0,jumpEv:0,landEv:-1,lpR:0,lpF:0,exert:0,wallK:0,wasGround:!0
    });
    for(let B of DS)Xn(a[B]);
    Xn(a.spV),Xn(a.stance),Xn(a.stance2),Xn(a.gOff),Xn(a.stride,NS.walk),_(y[0])
  }
  function w(B,X){
    if(n.squad?.seated)return n.squad.car.aimMuzzle(X);
    let re=b.root;
    re.updateMatrix(),X.fromArray(B).applyMatrix4(re.matrix);
    let Y=n.camera,he=Math.tan(Y.fov*Math.PI/360)/Math.tan(n.viewCamera.fov*Math.PI/360);
    return X.x*=he,X.y*=he,X.applyQuaternion(Y.quaternion).add(Y.position)
  }
  function S(B=new Js){
    return w(b.muzzle,B)
  }
  function R(B){
    c.t=0,c.fresh=!0,c.T=b.reloadTime(B),c.empty=B,c.rig=b,c.seated=!1,c.f={},a.reload=c,a.autoReload=-1
  }
  function z(){
    let B=b.slot;
    return a.reload||u.active||B.ammo>=B.magSize||B.reserve<=0?!1:(R(B.ammo<=0),n.events.emit("weapon:reload",{
      phase:"start",empty:c.empty,weapon:b.id
    }),!0)
  }
  let btExit=null;
function finishBtExit(){
  if(!btExit)return;
  const exited=btExit;
  btExit=null;
  exited.rig.btFrozen=null;exited.rig.cancelReload(exited.seated);
  exited.rig.syncArt();
}
function I(animate=false){
  if(!animate)finishBtExit();
  const active=a.reload;
  if(!active)return;
  a.reload=null;
  if(!animate){
    p.blend(.22);active.rig.cancelReload(active.seated);active.rig.syncArt();
    return;
  }
  // No more gameplay events. The outgoing hands and panel stay together in model space.
  active.rig.btFrozen={rig:active.rig,t:active.t,empty:active.empty};btExit={rig:active.rig,seated:active.seated,w:a.rwS.x,r:a.rkS.x,tilt:a.antRT,shift:a.antYT};
  Xn(a.rwS,btExit.w);Xn(a.rkS,btExit.r);
}
  function L(B,X,re){
    I(true),a.autoReload=-1,a.inspect=-1,a.fireQ=0,u.active=!0,u.phase="holster",u.t=re,u.fresh=!0,u.from=B,u.to=X,E.pending=X.slot.id,n.events.emit("weapon:switch",{
      from:B.slot.id,to:X.slot.id,phase:"holster"
    })
  }
  function U(B){
    let X=v[B];
    return X?u.active?u.phase==="holster"?u.to===X?!1:(u.to=X,E.pending=X.slot.id,!0):X===b?!1:(L(b,X,oa.holster*(1-Is(u.t/oa.draw))),!0):X===b?!1:(L(b,X,0),!0):!1
  }
  function k(B){
    if(u.fresh?u.fresh=!1:u.t+=B,u.phase==="holster")if(u.t>=oa.holster){
      let X=u.from;
      p.blend(.13),_(u.to),u.phase="draw",u.t=Math.min(u.t-oa.holster,oa.draw*.5),n.events.emit("weapon:switch",{
        from:X.slot.id,to:b.slot.id,phase:"draw"
      }),a.hol=1-oy(u.t/oa.draw,LS)
    }else a.hol=CE(u.t/oa.holster);
    else u.t>=oa.draw?(u.active=!1,E.pending=null,a.hol=0):a.hol=1-oy(u.t/oa.draw,LS)
  }
  let slBeams=[],slBeamGeo=new io(.009,.009,1,10,1),slSheathGeo=new io(.028,.028,1,12,1),slRingGeo=new jn(.045,.0042,6,20);
  slBeamGeo.rotateX(Math.PI/2);
  slSheathGeo.rotateX(Math.PI/2);
  let slUpV=new Js(0,0,1),slMidV=new Js,slDirV=new Js; function spawnRailBeam(fromP,toP){   let len=fromP.distanceTo(toP);
    if(len<.1)return;   let grp=new At;
    grp.frustumCulled=!1;   slMidV.addVectors(fromP,toP).multiplyScalar(.5);   slDirV.subVectors(toP,fromP).normalize();   grp.position.copy(slMidV);   grp.quaternion.setFromUnitVectors(slUpV,slDirV);   let coreMat=new An({
      color:new Qe(1.4,4.8,8.5),transparent:!0,opacity:.98,depthWrite:!1
    });   let sheathMat=new An({
      color:new Qe(.18,2.6,6.4),transparent:!0,opacity:.52,depthWrite:!1
    });   let ringMat=new An({
      color:new Qe(.35,3.8,7.4),transparent:!0,opacity:.85,depthWrite:!1
    });   let core=new ht(slBeamGeo,coreMat);
    core.frustumCulled=!1;
    core.scale.set(1.3,1.3,len);   let sheath=new ht(slSheathGeo,sheathMat);
    sheath.frustumCulled=!1;
    sheath.scale.set(1.15,1.15,len);   grp.add(core,sheath);   let rings=[],nRings=Math.min(14,Math.max(2,Math.floor(len/4.2)));   for(let ri=0;
    ri<nRings;
    ri++){     let frac=(ri+.6)/(nRings+.4)-.5;     let rm=new ht(slRingGeo,ringMat);
      rm.frustumCulled=!1;     rm.position.z=frac*len;     let s0=.65+(ri%3)*.18;
      rm.scale.set(s0,s0,1);     grp.add(rm);
      rings.push({
        m:rm,s0,ph:ri*.12
      });   }   n.scene.add(grp);   slBeams.push({
      grp,core,sheath,rings,coreMat,sheathMat,ringMat,t:0,dur:.38,len
    }); } function updateRailBeams(dt){   for(let bi=slBeams.length-1;
    bi>=0;
    bi--){     let bm=slBeams[bi];
      bm.t+=dt;
      let k=bm.t/bm.dur;     if(k>=1){
        n.scene.remove(bm.grp);
        bm.coreMat.dispose();
        bm.sheathMat.dispose();
        bm.ringMat.dispose();
        slBeams.splice(bi,1);
        continue
      }     let f=1-k,f2=f*f;     bm.coreMat.opacity=f2*.98;     bm.sheathMat.opacity=Math.pow(f,1.5)*.52;     bm.ringMat.opacity=Math.pow(f,1.8)*.82;     let cw=Math.max(.10,f2*1.35),sw=.75+k*1.65;     bm.core.scale.set(cw,cw,bm.len);     bm.sheath.scale.set(sw*(.4+.6*f),sw*(.4+.6*f),bm.len);     for(let ri=0;
      ri<bm.rings.length;
      ri++){       let rg0=bm.rings[ri],rk=Math.min(1,Math.max(0,(k-rg0.ph*.25)/.85));       let rs=rg0.s0+rk*2.6;
        rg0.m.scale.set(rs,rs,1);     }   } } let C=new Js,A=new Js,F=new Js,H=new Js,N=new Js,Z=new Js;
  function Q(){
    let B=n.player,X=n.camera,re=b,Y=re.def;
    re.slot.ammo--,a.burst++,a.lastShot=a.t,a.heat=Math.min(1.3,a.heat+.05);
    let wf=n._weaponFeel||{
      recoil:.9,spread:.9
    },he=E.spread*(wf.spread||1),pels=Y.pellets||1,Te=n.fx;
    if(n.squad?.seated)n.squad.car.aimOrigin(Z);
    else Z.copy(B.eye||X.position);
    S(A);
    if(re.id==="railgun"){   let V=r()*Math.PI*2,ne=Math.tan(he)*Math.sqrt(r());   C.set(Math.cos(V)*ne,Math.sin(V)*ne,-1).normalize().applyQuaternion(X.quaternion);   let wallHit=null;
      try{
        wallHit=n.physics.raycast(Z,C,Y.range)
      }catch{}   let maxD=wallHit?wallHit.dist:Y.range;   let endP=wallHit?F.copy(wallHit.point):F.copy(Z).addScaledVector(C,Y.range);   let curO=Z.clone(),rem=maxD,hits=0,maxP=Y.pierce||3;   const passed=new Set();
      while(hits<maxP&&rem>.4){     let eh=null;
        try{
          eh=n.enemies.raycast(curO,C,rem,passed)
        }catch{}     if(!eh)break;
        passed.add(eh.enemy);     hits++;     let mult=eh.part==="weak"?2.2:1,dmg=Y.damage*mult*(hits===1?1:.82);     let killed=eh.enemy.damage(dmg,eh.point,C,eh.part)===!0;     if(n.combat&&n.combat.stats){
          hits===1&&(n.combat.stats.shots++,n.combat.stats.hits++);
        }     let imp={
          point:eh.point.clone(),normal:eh.normal?eh.normal.clone():C.clone().negate(),dist:eh.dist,surface:"enemy",enemy:eh.enemy,part:eh.part,dir:C,from:"player",killed
        };     n.events.emit("impact",imp);     n.events.emit("player:hitEnemy",{
          enemy:eh.enemy,part:eh.part,killed,weak:eh.part==="weak"
        });     Te&&Te.sparks&&Te.sparks(eh.point,C.clone().negate(),10);     let adv=eh.dist+.01;
        curO.addScaledVector(C,adv);
        rem-=adv;   }   if(hits===0){     if(n.combat&&n.combat.stats)n.combat.stats.shots++;     wallHit&&n.events.emit("impact",{
          point:wallHit.point,normal:wallHit.normal,dist:wallHit.dist,surface:wallHit.surface,enemy:null,dir:C,from:"player",box:wallHit.box
        });   }   spawnRailBeam(A,endP);   Te&&Te.sparks&&Te.sparks(endP,C.clone().negate(),6); }else{   for(let pi=0;
      pi<pels;
      pi++){     let V=r()*Math.PI*2,ne=Math.tan(he)*(pels>1?.22+.78*Math.sqrt(r()):Math.sqrt(r()));     C.set(Math.cos(V)*ne,Math.sin(V)*ne,-1).normalize().applyQuaternion(X.quaternion);     let dmgUse=Y.damage;     if(re.id==="shotgun"){       let dEst=18;       try{
            let lh=n.physics.raycast(Z,C,Y.range),eh=n.enemies.raycast(Z,C,lh?lh.dist:Y.range);
            dEst=eh?eh.dist:lh?lh.dist:Y.range
          }catch{}       dmgUse=Y.damage*(dEst<=12?1.25:dEst>=28?.55:1.25-(dEst-12)/16*.7);     }     let ye=null;
        try{
          ye=n.combat.playerShot(Z,C,{
            damage:dmgUse,range:Y.range
          })
        }catch{}     ye&&ye.point?F.copy(ye.point):F.copy(Z).addScaledVector(C,Y.range);     Te&&Te.tracer&&Te.tracer(A,F);   } }
    Te&&Te.shell&&(w(re.eject,H),N.set(2+r()*1.2,1.2+r()*.8,.5-r()*.6).applyQuaternion(X.quaternion),B.vel&&N.add(B.vel),Te.shell(H,N)),n.render&&n.render.lightPool&&n.render.lightPool.flash(A,Y.flashColor||16756832,Y.flashLight,9,.05),n.events.emit("weapon:fire",{
      origin:Z,dir:C,muzzle:A,ads:a.adsE,weapon:re.id
    }),re.recoil(a.burst,re.rc6stable*u0(1,.55,a.adsE)*(B.crouching?.85:1)*(wf.recoil||1),B),a.bloom=Math.min(1,a.bloom+Y.spread.shot*(wf.spread||1)),a.flashT=a.flashDur=.036+r()*.02;
    let Re=re.flash,Ue=Re.material.uniforms;
    Ue.uSeed.value=r()*100,Ue.uJet.value=(.6+r()*.6)*(Y.auto?1:.25),Re.rotation.z=(r()-.5)*.4;
    let Ve=(.8+r()*.5)*u0(1,.62,a.adsE)*Y.flashScale;
    Re.scale.set(Ve,Ve,Ve*(.8+r()*.5)),re.shot(re.slot.ammo<=0)
  }
  let W={
    active:!1,rig:null,t:0,vel:new Js,w:new Js,rest:!1,sunk:!1,bounces:0,qRest:new St,heard:0
  },J=new St,G=new Js,te=new _0;
  function oe(){
    if(W.active||!g||!b.root.visible)return;
    let B=b,X=B.root,re=n.camera,Y=n.player;
    I(),u.active=!1,E.pending=null,B.flash&&(B.flash.visible=!1),re.updateMatrixWorld(!0),X.updateMatrixWorld(!0),p.startDrop(r);
    let he=Math.tan(re.fov*Math.PI/360)/Math.tan(n.viewCamera.fov*Math.PI/360);
    G.copy(X.position),G.z/=he,G.applyQuaternion(re.quaternion).add(re.position),J.copy(re.quaternion).multiply(X.quaternion),n.scene.add(X),X.position.copy(G),X.quaternion.copy(J),X.traverse(V=>{
      V.layers.set(Ia),V.isMesh&&(V.castShadow=V!==B.flash)
    }),W.vel.set(.35+r()*.3,.5,-.5-r()*.4).applyQuaternion(re.quaternion),Y&&Y.vel&&W.vel.addScaledVector(Y.vel,.6),W.w.set(2.2+r()*1.5,(r()-.5)*3,-(3+r()*2)),Object.assign(W,{
      active:!0,rig:B,t:0,rest:!1,sunk:!1,bounces:0,heard:0
    }),E.state="dropped",n.events.emit("weapon:dropped",{
      weapon:B.id,pos:X.position
    })
  }
  function ee(B,X){
    if(!n.audio||!n.audio.play||W.heard>3)return;
    W.heard++;
    let re=Math.min(1.4,.35+X*.28);
    try{
      n.audio.play("shell_bounce_metal",{
        pos:B.position,gain:re*1.3,pitch:.42+r()*.08
      }),n.audio.play("reload_magout",{
        pos:B.position,gain:re,pitch:.7+r()*.1
      })
    }catch{}
  }
  function le(B){
    if(!W.active)return;
    W.t+=B,p.dropUpdate(B);
    let X=W.rig.root;
    if(W.rest||W.sunk)return;
    let re=Math.max(1,Math.ceil(B/.012)),Y=B/re;
    for(let he=0;
    he<re;
    he++){
      W.vel.y-=13.5*Y;
      let V=Math.hypot(W.vel.x,W.vel.z);
      if(V>.05){
        G.set(W.vel.x/V,0,W.vel.z/V);
        let Te=null;
        try{
          Te=n.physics.raycast(X.position,G,V*Y+.12)
        }catch{
          Te=null
        }
        Te&&(W.vel.x*=-.2,W.vel.z*=-.2)
      }
      X.position.addScaledVector(W.vel,Y),te.set(W.w.x*Y,W.w.y*Y,W.w.z*Y),J.setFromEuler(te),X.quaternion.multiply(J);
      let ne=0;
      try{
        ne=n.physics.groundHeight(X.position.x,X.position.z,X.position.y+.4)
      }catch{
        ne=0
      }
      if(!(ne>-1.5)){
        if(X.position.y<-1.7){
          W.sunk=!0,X.visible=!1;
          try{
            n.fx.splash&&n.fx.splash(X.position,.8)
          }catch{}
        }continue
      }
      let ye=.045;
      if(X.position.y<ne+ye&&W.vel.y<0){
        X.position.y=ne+ye;
        let Te=-W.vel.y;
        if(ee(X,Te),W.bounces++,Te<1.1||W.bounces>=3){
          G.set(0,0,-1).applyQuaternion(X.quaternion);
          let Re=Math.atan2(-G.x,-G.z),Ue=new Js(1,0,0).applyQuaternion(X.quaternion).y>0?1:-1;
          W.qRest.setFromEuler(te.set(0,Re,Ue*(Math.PI/2-.06),"YXZ")),W.rest=!0,W.restT=0,W.vel.set(0,0,0);
          break
        }
        W.vel.y=Te*.3,W.vel.x*=.55,W.vel.z*=.55,W.w.multiplyScalar(.55),W.w.x+=(r()-.5)*3
      }
    }
  }
  function xe(B){
    if(!W.active||!W.rest||W.sunk||(W.restT+=B,W.restT>.5))return;
    let X=W.rig.root;
    X.quaternion.slerp(W.qRest,1-Math.exp(-16*B));
    let re=0;
    try{
      re=n.physics.groundHeight(X.position.x,X.position.z,X.position.y+.4)
    }catch{
      re=0
    }
    X.position.y=j0(X.position.y,re+.024,18,B)
  }
  function j(){
    if(!W.active)return;
    let B=W.rig,X=B.root;
    n.camera.add(X),X.scale.set(1,1,1),p.restore(),X.traverse(re=>{
      re.layers.set(Ro),re.isMesh&&(re.castShadow=!1)
    }),X.visible=!1,W.active=!1,W.rig=null
  }
  function O(B){
    let X=n.player,re=n.input;
    if(X&&re&&!X.alive&&!l.pause&&(W.active||oe(),le(B),xe(B)),!X||!re||!X.alive){
      a.prevFire=!1,b.flash&&(b.flash.visible=!1);
      return
    }
    if(l.pause)return;
    a.t+=B;
    updateRailBeams(B); for(const rg of y)if(rg.id==="railgun"){
   const charging=a.reload&&a.reload.rig===rg&&!a.reload.seated;
   const tgt=charging||!rg.slot.ammo?0:b===rg&&a.cooldown>0?Math.max(0,1-a.cooldown/(60/rg.def.rpm)):1;
   rg._charge+=(tgt-rg._charge)*Math.min(1,B*(tgt>rg._charge?9.5:18));
   rg._shotGlow=Math.max(0,rg._shotGlow-B*4.8);if(rg===b)E.railCharge=rg._charge;
 } let slScoped=false; if(g){
      b.root.visible=!slScoped;
      p.setVisible(!slScoped);
    } !n.squad?.selecting&&re.pressed&&(re.pressed("swap")?E.swap():re.pressed("weapon1")?U("rifle"):re.pressed("weapon2")?U("pistol"):re.pressed("weapon3")?U("shotgun"):re.pressed("weapon4")?U("railgun"):re.pressed("weapon5")&&U("lmg")),u.active&&k(B);
    let Y=b,he=Y.def,V=Y.slot,ne=u.active,ye=!!re.fire&&(g||n.squad?.seated)&&!n.squad?.selecting&&!l.noFire,Te=ye&&!a.prevFire;
    a.prevFire=ye,ye||(a.dryDone=!1);
    let Re=(!!X.sprinting||l.sprint)&&!ye&&!re.ads&&!a.reload;
    if(a.sprintT=j0(a.sprintT,Re?1:0,9,B),a.spWant=Re,a.urgent=!Re&&(ye||!!re.ads||!!a.reload),re.pressed&&re.pressed("reload")&&z(),a.autoReload>=0&&(a.autoReload-=B,a.autoReload<0&&z()),l.reloadT!=null&&!a.reload&&R(l.empty),a.reload){
      let $e=a.reload;
      l.reloadT!=null?$e.t=l.reloadT:$e.fresh?$e.fresh=!1:$e.t+=B,Y.reload($e,$e.t),$e.t>=$e.T&&l.reloadT==null&&(a.reload=null,a.reloadW=0,a.rackW=0,a.antYT=0,a.antRT=0,Y.endReload(),n.events.emit("weapon:reload",{
        phase:"done",empty:$e.empty,weapon:Y.id
      }))
    }else if(btExit){
  const k=Is(u.t/oa.holster),fade=1-k*k*(3-2*k);
  a.reloadW=btExit.w*fade;a.rackW=btExit.r*fade;
  a.antRT=btExit.tilt*fade;a.antYT=btExit.shift*fade;
}else a.reloadW=0,a.rackW=0,a.antYT=0,a.antRT=0;
    a.cooldown-=B;
    let Ue=!a.reload&&!ne&&a.sprintT<.45;
    if(he.auto){
      if(ye&&Ue)if(V.ammo>0){
        let $e=0;
        for(;
        a.cooldown<=0&&V.ammo>0&&$e<3;
        )Q(),a.cooldown+=60/he.rpm,$e++
      }else a.dryDone||(a.dryDone=!0,n.events.emit("weapon:dry",{
        weapon:Y.id
      }),a.bump.v-=.08,V.reserve>0&&(a.autoReload=.32))
    }else Te?a.fireQ=.13:a.fireQ>0&&(a.fireQ-=B),a.fireQ>0&&Ue&&a.cooldown<=0&&(a.fireQ=0,V.ammo>0?(Q(),a.cooldown=60/he.rpm):(n.events.emit("weapon:dry",{
      weapon:Y.id
    }),a.bump.v-=.08,a.cooldown=.12,V.reserve>0&&(a.autoReload=.28)));
    a.cooldown<0&&(a.cooldown=Math.max(a.cooldown,-.001)),a.t-a.lastShot>.24&&(a.burst>0&&(a.recPhase=r()*6.28),a.burst=0),a.bloom=Math.max(0,a.bloom-B*he.spread.decay),he.smoke&&a.t-a.lastShot>.11&&a.t-a.lastShot<.11+B*1.5&&a.heat>.4&&(a.smoke=Math.min(1.6,a.heat*1.3)),a.smoke>0&&(a.smoke-=B,a.smokeTick-=B,a.smokeTick<=0&&n.fx&&n.fx.smoke&&(a.smokeTick=.085,S(A),n.fx.smoke(A,{
      size:.1+a.smoke*.06,life:1.3,rise:.5,count:1,alpha:.22
    }))),a.heat=Math.max(0,a.heat-B*.2);
    let Ve=(!!re.ads||l.ads)&&!a.reload&&!ne&&a.sprintT<.35;
    a.adsLin=Hn(a.adsLin+(Ve?B:-B)/he.adsTime,0,1),a.adsE=Ot(a.adsLin),E.ads=a.adsE,a.adsWant=Ve;
    let ze=X.speed||0,Ge=Is(ze/6),_e=he.spread,Ne=u0(_e.hip,_e.ads,a.adsE)+Ge*u0(_e.moveHip,_e.moveAds,a.adsE)+a.bloom*u0(_e.bloomHip,_e.bloomAds,a.adsE)+(X.onGround===!1?_e.air:0)-(X.crouching?_e.crouch*(1-a.adsE):0);
    a.spreadS=j0(a.spreadS,Ne,18,B),E.spread=a.spreadS,ye||!!re.ads||!!a.reload||ne||ze>.2||re.look&&Math.abs(re.look.dx)+Math.abs(re.look.dy)>.002||a.sprintT>.1?(a.idleT=0,a.inspect>=0&&(a.inspect=Math.max(a.inspect,2.9))):a.idleT+=B,he.inspect&&a.inspect<0&&a.idleT>24&&(a.inspect=0);
    let je=0,Ze=0,qe=0;
    if(a.inspect>=0){
      let $e=a.inspect+=B;
      je=Ot($e/.5)*(1-Ot(($e-1.4)/.5)),Ze=Ot(($e-1.5)/.5)*(1-Ot(($e-2.8)/.5)),qe=Ot($e/.5)*(1-Ot(($e-2.9)/.5)),$e>3.5&&(a.inspect=-1,a.idleT=0)
    }
    E.state=ne?"switching":a.reload?"reloading":a.inspect>=0?"inspect":a.sprintT>.5?"sprinting":a.t-a.lastShot<.14?"firing":"idle",a.finger=j0(a.finger,ye&&Ue||l.flash?1:0,30,B);
    // Timers and inventory still tick in a seat. The hidden arm rig needs no IK or pose work.
    if(n.squad?.seated){a.flashT=0;Y.flash.visible=false;return}
    Y.parts(B,a.finger,!!a.reload);Y.syncArt();
    let Oe=Y.flash,mt=Oe.material.uniforms;
    if(l.flash&&(a.flashT=a.flashDur=.05,mt.uSeed.value=3.7,Oe.scale.setScalar(he.flashScale)),a.flashT-=B,l.flash&&(a.flashT=a.flashDur*.6),mt.uInt.value=a.flashT>0?9.5*Math.sqrt(a.flashT/a.flashDur):a.lastShot===a.t?4.5:0,mt.uHeat.value=he.smoke?Is((a.heat-.45)/.8)*2.2:0,Oe.visible=mt.uInt.value>0||mt.uHeat.value>.02,l.freeze){
      p.update(B,Y,Y.root);
      return
    }
    D(Math.min(B,.1),Y,X,re,je,Ze,qe),p.update(B,Y,Y.root)
  }
  let q=new St,ue=new St,de=new _0,$=new Js,se=new Js,fe=new Js,me=B=>B*(.35+.65*Math.abs(B)),ge=B=>B*(1.6-.6*Math.abs(B)),ce=B=>B*(1.45-.45*Math.abs(B)),P=(B,X)=>{
    Math.abs(B.x-X)<1e-5&&Math.abs(B.v)<1e-4&&Xn(B,X)
  };
  function D(B,X,re,Y,he,V,ne){
    let ye=X.motion,Te=X.pose,Re=Te.HIP,Ue=Te.ADS,Ve=Te.SPRINT,ze=Te.SPRINT_ARC,Ge=Te.RELOAD,_e=Te.RACK,Ne=ye.ads.arc,ke=ye.wall,je=re.onGround!==!1,Ze=re.speed||0,qe=re.vel?re.vel.x:0,Oe=re.vel?re.vel.y:0,mt=re.vel?re.vel.z:0,$e=a.t;
    en(a.adsV,a.adsWant?1:0,B,ye.ads.w,ye.ads.z),P(a.adsV,a.adsWant?1:0),en(a.adsS,a.adsWant?1:0,B),P(a.adsS,a.adsWant?1:0);
    let Ke=a.adsS.x-a.adsV.x,Bt=Ke>0?Ke*Ke*ye.ads.out:0;
    en(a.spV,a.spWant?1:0,B,ye.sprint.spr[0]*(a.urgent?1.5:1),ye.sprint.spr[1]),P(a.spV,a.spWant?1:0),en(a.rwS,a.reloadW,B),P(a.rwS,a.reloadW),en(a.rkS,a.rackW,B),P(a.rkS,a.rackW);
    let Gt=a.adsE,vi=Is(Gt),q0=vi*vi*(3-2*vi),yi=4*Gt*(1-Gt),sn=a.spV.x,P0=4*sn*(1-sn),$t=a.rwS.x,Sn=a.rkS.x,bi=a.hol,oi=ge(bi),xn=me(bi),Zt=ce(bi);
    if(a.wallT-=B,a.wallT<=0&&n.physics&&n.physics.raycast&&re.forward&&re.eye){
      a.wallT=.08;
      let pe=null;
      try{
        pe=n.physics.raycast(re.eye,re.forward,ke.far)
      }catch{
        pe=null
      }
      a.wallK=pe?Ot((ke.far-pe.dist)/(ke.far-ke.near)):0
    }
    en(a.wall,a.wallK,B),P(a.wall,a.wallK);
    let Vs=a.wall.x*(1-.85*q0)*(1-Is(bi*bi)),ws=Re.p[0]+(Ue.p[0]-Re.p[0])*Gt+Ne.p[0]*yi+Ve.p[0]*sn+ze.p[0]*P0+Ge.p[0]*$t+_e.p[0]*Sn+Hh.p[0]*oi+ke.p[0]*Vs-.035*ne,cl=Re.p[1]+(Ue.p[1]-Re.p[1])*Gt+Ne.p[1]*yi+Ve.p[1]*sn+ze.p[1]*P0+Ge.p[1]*$t+_e.p[1]*Sn+Hh.p[1]*xn+ke.p[1]*Vs+.045*ne,I0=Re.p[2]+(Ue.p[2]-Re.p[2])*Gt+Ne.p[2]*yi+Ve.p[2]*sn+ze.p[2]*P0+Ge.p[2]*$t+_e.p[2]*Sn+Hh.p[2]*oi+ke.p[2]*Vs,Kt=Re.r[0]*(1-Gt)+Ne.r[0]*yi+Ve.r[0]*sn+ze.r[0]*P0+Ge.r[0]*$t+_e.r[0]*Sn+Hh.r[0]*Zt+ke.r[0]*Vs+.3*ne,be=Re.r[1]*(1-Gt)+Ne.r[1]*yi+Ve.r[1]*sn+ze.r[1]*P0+Ge.r[1]*$t+_e.r[1]*Sn+Hh.r[1]*Zt+ke.r[1]*Vs+.18*ne+.25*V,Le=Re.r[2]*(1-Gt)+Ne.r[2]*yi+Ve.r[2]*sn+ze.r[2]*P0+Ge.r[2]*$t+_e.r[2]*Sn+Hh.r[2]*Zt+ke.r[2]*Vs-.75*he+.55*V,Fe=0,He=0,De=0,ve=0,we=0,Ae=0,ie=u0(1,ye.ads.pos,q0),ae=u0(1,ye.ads.rot,q0);
    if(!l.noIdle){
      let pe=ye.idle,Ee=a.exert,Me=ie*(1-.5*sn),Ie=ae;
      a.exert=j0(a.exert,re.sprinting?1:0,re.sprinting?.3:.14,B),a.breath+=B*O1*pe.hz*(1+.5*Ee)*(1+.1*sa($e*.11,3)),a.breath>4096&&(a.breath-=651*O1);
      let Ce=a.breath,Ye=(1+.9*Ee)*(1+.2*sa($e*.07,5)),rt=(Math.sin(Ce)+.24*Math.sin(2*Ce+.7))*Ye,Be=(Math.sin(Ce-.6)+.2*Math.sin(2*Ce+.2))*Ye,_t=1.4*sa($e*.09,7),wt=1.4*sa($e*.08,8);
      Fe+=(Math.sin($e*.53+_t)*pe.drift+rt*pe.breathY*.15+sa($e*2.3,12)*pe.noise)*Me,He+=(rt*pe.breathY+Math.sin($e*.83+1.7+wt)*pe.drift*.6+sa($e*1.9,11)*pe.noise)*Me,ve+=(Be*pe.breathP+Math.sin($e*.41+.9+wt)*pe.driftR*.5+sa($e*1.6,13)*pe.noiseR)*Ie,we+=(Math.sin($e*.37+2.2+_t)*pe.driftR+sa($e*1.3,14)*pe.noiseR)*Ie,Ae+=(Math.sin($e*.29+.4-_t)*pe.driftR*.8+sa($e*1.1,15)*pe.noiseR)*Ie
    }{
      let pe=re.tuning&&re.tuning.stride?re.tuning.stride:NS,Ee=en(a.stride,re.crouching?pe.crouch:re.sprinting?pe.sprint:pe.walk,B);
      a.spd=j0(a.spd,Ze,14,B);
      let Me=a.gait+a.gOff.x;
      if(je){
        let Tn=Is(Ze/.5);
        a.gait+=Tn*Ze*B/Ee-(1-Tn)*Math.sin(O1*Me)/O1*(1-Math.exp(-8*B))
      }
      if(a.landEv>=0||!a.wasGround&&je)a.gOffT+=Math.floor(Me)+.35-Me;
      else if(a.stepEv){
        let Tn=Ze*B/Ee,ri=Math.round(Me)-Me-Tn*.5;
        Math.abs(ri)>.55*Tn&&(a.gOffT+=ri-(a.gOffT-a.gOff.x))
      }
      a.stepEv=0,en(a.gOff,a.gOffT,B),a.gait>2048&&(a.gait-=2048),en(a.amt,je?Math.pow(Is(Ze/3.8),.8)*(re.crouching?ye.crouch:1):0,B);
      let Ie=ye.walk,Ce=ye.run,Ye=a.amt.x,rt=a.gait+a.gOff.x-u0(Ie.lag,Ce.lag,sn)*a.spd/Ee,Be=O1*rt-P5,_t=Math.PI*rt,wt=Ye*u0(1,.14,q0),z0=Ye*u0(1,.05,q0),Pi=FS(Be),Lt=Math.sin(_t)+.16*Math.sin(3*_t+.5),o0=Math.sin(Be+P5+2.2)+.25*Math.sin(_t+.4),g0=FS(Be-.55),M0=Math.sin(_t+1.25)+.22*Math.sin(Be+P5),on=Math.sin(_t+.35)+.25*Math.sin(Be+P5+1);
      Fe+=Lt*u0(Ie.x,Ce.x,sn)*wt,He+=Pi*u0(Ie.y,Ce.y,sn)*wt,De+=o0*u0(Ie.z,Ce.z,sn)*wt,ve+=g0*u0(Ie.pitch,Ce.pitch,sn)*z0,we+=M0*u0(Ie.yaw,Ce.yaw,sn)*z0,Ae+=on*u0(Ie.roll,Ce.roll,sn)*z0
    }{
      let pe=ye.inertia,Ee=re.yaw||0,Me=Math.cos(Ee),Ie=Math.sin(Ee),Ce=qe*Me-mt*Ie,Ye=-qe*Ie-mt*Me,rt=1-Math.exp(-B/pe.tau);
      a.lpR+=(Ce-a.lpR)*rt,a.lpF+=(Ye-a.lpF)*rt;
      let Be=Ce-a.lpR,_t=Ye-a.lpF,wt=u0(1,.3,q0),z0=u0(1,.08,q0);
      De+=en(a.inZ,_t*pe.z,B)*wt,Fe+=en(a.inX,-Be*pe.x,B)*wt,ve+=en(a.inP,_t*pe.pitch,B)*z0,Ae+=en(a.inR,-Be*pe.roll-a.lpR*pe.lean*(1-sn),B)*z0
    }{
      let pe=ye.sway,Ee=pe.spr[0]*pe.spr[0]*pe.lag,Me=pe.max*2.5;
      a.swY.v+=Hn(Y.look?Y.look.dx:0,-.35,.35)*Ee,a.swP.v+=Hn(Y.look?Y.look.dy:0,-.35,.35)*Ee*.8,en(a.swY,0,B),en(a.swP,0,B),(a.swY.x>Me||a.swY.x<-Me)&&(a.swY.x=Hn(a.swY.x,-Me,Me),a.swY.v=0),(a.swP.x>Me||a.swP.x<-Me)&&(a.swP.x=Hn(a.swP.x,-Me,Me),a.swP.v=0);
      let Ie=ry(a.swY.x,pe.max),Ce=ry(a.swP.x,pe.max*.75),Ye=u0(1,pe.adsRot,q0),rt=u0(1,pe.adsPos,q0);
      we+=Ie*Ye,Ae-=Ie*pe.roll*Ye,ve+=Ce*Ye,Fe-=Ie*pe.shift*rt,He+=Ce*pe.shift*rt
    }{
      let pe=ye.air,Ee=u0(1,.45,q0),Me=u0(1,.1,q0);
      if(a.wasGround&&!je&&(a.jumpEv||Oe>1)&&(a.jY.v+=pe.jumpY,a.jP.v+=pe.jumpP),!a.wasGround&&je){
        let rt=Hn(Math.max(a.landEv,-a.lastVy),0,14);
        a.landSide=-a.landSide,a.jY.v-=rt*pe.landY,a.jP.v-=rt*pe.landP,a.jR.v+=a.landSide*rt*pe.landR*(.65+.35*r())
      }
      a.wasGround=je,a.jumpEv=0,a.landEv=-1,je||(a.lastVy=Oe);
      let Ie=ye.crouchDip,Ce=re.crouching?1:0,Ye=(en(a.stance,Ce,B,Ie.w[0],1)-en(a.stance2,Ce,B,Ie.w[1],1))*2.4;
      He-=Ye*Ie.y*Ee,ve-=Ye*Ie.pitch*Me,Ae+=Ye*Ie.roll*Me,He+=en(a.jY,je?0:Hn(-Oe*pe.fallY,-.004,.016),B)*Ee,ve+=en(a.jP,je?0:Hn(-Oe*pe.fallP,-.02,.04),B)*Me,Ae+=en(a.jR,0,B)*Me
    }
    en(a.kZ,0,B),en(a.kP,0,B),en(a.kY,0,B),en(a.kR,0,B),en(a.kX,0,B),en(a.kU,0,B),en(a.bump,0,B),en(a.antY,a.antYT,B),en(a.antR,a.antRT,B),ve+=a.kP.x+a.bump.x*1.5,we+=a.kY.x,Ae+=a.kR.x+a.antR.x,He+=a.bump.x*.6+a.antY.x,q.setFromEuler(de.set(Kt,be,Le,"YXZ")),ue.setFromEuler(de.set(ve,we,Ae,"YXZ")),$.fromArray(ye.pivot),se.copy($).applyQuaternion(ue),$.sub(se),fe.set($.x+a.kX.x,$.y+a.kU.x,$.z+a.kZ.x-Bt).applyQuaternion(q),X.root.position.set(ws+Fe+fe.x,cl+He+fe.y,I0+De+fe.z),X.root.quaternion.copy(q).multiply(ue);
    X.btFollow?.(a);
    X.btLens?.(q0,B)
  }
  if(T(),n.params&&n.params.wview&&M(n.params.wview),typeof window<"u"&&n.params&&n.params.shot&&!n.showcase&&window.__setShot){
    let B=window.__setShot;
    window.__setShot=X=>{
      if(X&&X.wview&&M(X.wview),X&&X.wfill&&n.render&&(n.render.viewFill=+X.wfill),X&&(X.wgun||X.wpose)){
        l.pause=!1;
        let re=X.wgun==="pistol"?"pistol":"rifle",Y=X.wpose||"hip",he=Y==="empty";
        a.reload=null,l.reloadT=null,l.empty=!1,l.flash=Y==="fire",l.ads=Y==="ads"||!!X.wads,l.sprint=Y==="sprint";
        for(let V of y)V.slot.ammo=V.def.magSize,V.reset();
        if(E.equip(re),(he||Y==="locked")&&(b.slot.ammo=0,b.setLocked(!0)),(Y==="reload"||he)&&(l.reloadT=X.wt!=null?+X.wt:.6,l.empty=he),E.snap(),O(.016),E.snap(),Y==="switch"){
          U(re==="rifle"?"pistol":"rifle");
          let V=X.wt!=null?+X.wt:.14;
          for(let ne=0;
          ne<V-1e-6;
          ne+=.005)O(.005);
          l.pause=!0
        }
      }
      B(X)
    }
  }
  return E
}
async function BD(n){
  let e=await I5(n);
  n.weapon=e;
  let t=new Js(0,1.68,4),i={
    south:[.28,-.01,1],east:[1,0,.25],north:[-.2,-.01,-1],west:[-1,0,.1],nw:[-.75,-.01,-.65]
  },s={
    rifle:{
      side:[Math.PI,[1.12,1.3,.11],[0,1.235,.11],30],right:[0,[1.12,1.3,-.11],[0,1.235,-.11],30],top:[Math.PI*.86,[.62,1.8,-.42],[0,1.24,.12],32],hands:[Math.PI,[.4,1.4,.02],[.02,1.215,.25],30],rhand:[0,[.36,1.22,.27],[.03,1.16,.09],30],muzzle:[Math.PI,[.26,1.37,.98],[0,1.262,.44],30],optic:[Math.PI,[.2,1.4,-.26],[0,1.31,.02],30],lower:[Math.PI,[.34,1.26,.04],[0,1.2,.03],30]
    },pistol:{
      side:[Math.PI,[.5,1.25,-.03],[0,1.215,-.03],30],right:[0,[.5,1.25,.03],[0,1.215,.03],30],top:[Math.PI*.86,[.2,1.56,-.16],[0,1.25,0],32],hands:[Math.PI*.8,[.3,1.36,-.2],[0,1.2,-.01],30],rear:[Math.PI*.93,[.07,1.33,-.34],[0,1.24,0],30],grip:[0,[.28,1.2,.16],[0,1.19,.05],30],under:[Math.PI,[.26,1.02,-.16],[0,1.17,-.05],30]
    }
  },o=window.__setShot,r=null;
  function a(c,u={}){
    let f=u.wgun==="pistol"?"pistol":"rifle",h=s[f][c];
    r=c,u.wview&&e.setView(u.wview);
    let p=n.input,d=n.player;
    p.ads=!1,p.fire=!1,d.sprinting=!1,d.speed=0,e.debug.pause=!1,e.debug.reloadT=null,e.debug.flash=!1,e.debug.empty=!1,e.debug.freeze=!!h,e.arms.attach(null),e.reset(),e.equip(f);
    for(let E of Object.values(e.rigs))n.camera.add(E.root),E.root.traverse(M=>M.layers.set(Ro));
    let m=e.root,x=e.rigs[f],v=(E,M)=>{
      e.debug.reloadT=+E,e.debug.empty=!!M,M&&(e.ammo=0,x.setLocked(!0))
    },y,b,g;
    if(h)n.scene.add(m),m.position.set(0,1.25,0),m.rotation.set(0,h[0],0,"YXZ"),m.traverse(E=>E.layers.set(Ia)),e.arms.attach(m,x.pose.HIP,Ia),y=h[1],b=h[2],g=h[3],u.wt!=null?v(u.wt,!!u.wempty):u.wempty&&(e.ammo=0,x.setLocked(!0));
    else{
      let E=i[u.wlook]||i.south;
      y=[t.x,t.y,t.z],b=[t.x+E[0]*50,t.y+E[1]*50,t.z+E[2]*50],g=74,c==="ads"&&(p.ads=!0,g=52),c==="sprint"&&(d.sprinting=!0,d.speed=6),c==="fire"&&(e.debug.flash=!0,u.wads&&(p.ads=!0,g=52)),(c==="reload"||c==="empty")&&v(u.wt!=null?u.wt:.62,c==="empty"),c==="locked"&&(e.ammo=0,x.setLocked(!0),u.wads&&(p.ads=!0,g=52))
    }
    if(e.snap(),e.update(.016),e.snap(),c==="switch"){
      e.switchTo(f==="rifle"?"pistol":"rifle");
      let E=u.wt!=null?+u.wt:.14;
      for(let M=0;
      M<E-1e-6;
      M+=.005)e.update(.005);
      e.debug.pause=!0
    }
    return o&&o({
      cam:u.cam||[...y,...b].join(","),fov:u.fov||g,exposure:u.exposure
    }),{
      cam:y,target:b
    }
  }
  window.__setShot=c=>{
    c&&c.wpose?a(c.wpose,c):o&&o(c)
  };
  let l=a(n.params.wpose||"hip",n.params);
  return{
    cam:l.cam,target:l.target,update(c){
      e.update(c),r==="fire"&&(e.debug.flash=!0)
    }
  }
}