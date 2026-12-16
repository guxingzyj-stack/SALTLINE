function pT(n){
  let e=n.render&&n.render.post||{},t=typeof e.saturation=="number"?e.saturation:1,i=n.player,s=n.level,o=n.hud,r=n.input,a=(Y,he,...V)=>{
    try{
      if(Y&&typeof Y[he]=="function")return Y[he](...V)
    }catch(ne){
      console.error(`[game] ${he
      } threw`,ne)
    }
  },l=hT(n,{
    difficulty(Y){
      h(Y)
    },scenario(Y,coldPort=false){
      slSwitchScenario(n,Y,coldPort)
    },deploy(){
      if(n.display?.deferPlay?.(()=>{r.requestLock();G({})})){
        a(n.audio,"resume");return
      }
      a(n.audio,"resume"),r.requestLock(),G({})
    },resume(){
      xe(!0)
    },restart(){
      a(n.audio,"resume"),r.requestLock(),g.retries++,G({
        quick:!0,keepRetries:!0
      })
    },retry(){
      a(n.audio,"resume"),r.requestLock(),g.retries++,G({
        quick:!0,keepRetries:!0,checkpoint:n.squad?.checkpoint
      })
    },redeploy(){
      a(n.audio,"resume"),r.requestLock(),G({
        quick:!0
      })
    },totitle(){
      r.setGameplay&&r.setGameplay(!1),r.exitLock(),a(n.audio,"setPaused",!1),a(n.audio,"setIntensity",.15),a(n.enemies,"clear"),a(n.weapon,"setVisible",!1),o.setPrompt&&o.setPrompt(null),o.show(!1),o.clearRadio&&o.clearRadio(),i.enabled=!1,i.invulnerable=!1,e.saturation=t,e.flash=e.damage=e.lowHealth=0,l.locationCard(!1),l.show("title"),A("title")
    }
  });
  l.applySettings();
  let c=Y=>JSON.parse(JSON.stringify(Y)),u=()=>n.enemies&&n.enemies.TUNE||null,f={
    flow:c(xi),player:i.tuning?c(i.tuning):null,enemies:null
  };
  function h(Y){
    let he=lb[Y]||lb.standard,V=u();
    V&&!f.enemies&&(f.enemies=c(V));
    let ne=(ye,Te,Re)=>{
      if(!(!ye||!Te)){
        for(let Ue in Te)(typeof Te[Ue]!="object"||Array.isArray(Te[Ue]))&&(ye[Ue]=Array.isArray(Te[Ue])?Te[Ue].slice():Te[Ue]);
        for(let Ue in Re||{})ye[Ue]=Array.isArray(Re[Ue])?Re[Ue].slice():Re[Ue]
      }
    };
    V&&(ne(V,f.enemies,he.ai),ne(V.gull,f.enemies.gull,he.gull),ne(V.hound,f.enemies.hound,he.hound),V.wasp&&ne(V.wasp,f.enemies.wasp,he.wasp),V.warden&&ne(V.warden,f.enemies.warden,he.warden),V.mech&&ne(V.mech,f.enemies.mech,he.mech),V.turret&&ne(V.turret,f.enemies.turret,he.turret),V.boss&&ne(V.boss,f.enemies.boss,he.boss)),ne(i.tuning,f.player,he.player),i.tuning&&r.adsScale&&(i.tuning.adsLook=r.adsScale),Object.assign(xi,c(f.flow),c(he.flow||{})),(()=>{
      let dn=slDn[l.settings&&l.settings.density]||slDn.normal;
      xi.maxAlive=Math.max(4,Math.round(xi.maxAlive*dn.aliveMul));
      xi.pursuitExtra=Math.max(2,Math.round(xi.pursuitExtra*dn.mul));
      xi.spawnStagger=Math.max(.28,xi.spawnStagger/Math.sqrt(dn.mul))
    })(),C.difficulty=lb[Y]?Y:"standard";
 if(V){
    V.reefTier=he.index;
    if(g.mode==="holdout"&&g.wave>0){slReefScale(V,he,g.wave);xi.maxAlive+=cs.extraAlive(g.wave)}
    for(const a of n.enemies.list||[])if(a.alive)slReefApply(a,V,false);
 }
  }
  let p=()=>g.mode==="holdout",pC=()=>g.scenario==="classic",rv=()=>pC()?VuC:Vu,d=Y=>Math.round(Y).toLocaleString("en-US");
  function m(){
    p()&&o.setTally&&o.setTally(g.wave>0?`第 ${g.wave
    } 波 \xB7 ${d(g.score)
    }`:"待命")
  }
  function x(){
    let Y=++g.wave;
    if(Y>1)n.squad?.regroup();
    h(C.difficulty);
    const tier=lb[C.difficulty];
    let _dn=slDn[l.settings&&l.settings.density]||slDn.normal,V=Math.min(48,Math.max(3,Math.round(cs.count(Y)*_dn.mul*tier.waveMul))),ne=Math.round(V*cs.houndShare(Y)),nW=Math.round(V*cs.waspShare(Y)),nB=Y%2===0?Math.min(2,Math.floor(Y/2)):0,ye=[];
    for(let ze=0;
    ze<V;
    ze++)ye.push("gull");
    for(let ze=0;
    ze<ne;
    ze++)ye[Math.min(V-1,1+Math.floor(ze*V/Math.max(1,ne)))]="hound";
    let nM=Math.max(1,Math.round(V*.22));
    for(let ze=0;
    ze<nW;
    ze++)ye[Math.min(V-1,Math.floor((ze+.5)*V/Math.max(1,nW)))]="wasp";
    for(let ze=0;
    ze<nM;
    ze++)ye[Math.min(V-1,Math.floor((ze+.25)*V/Math.max(1,nM)))]="mech";
    for(let ze=0;
    ze<nB;
    ze++)ye.push(ze%2===0?"warden":"mech");
    // Holdout spawns are resolved at entry time. Stationary units in the
    // old port must not prevent a wave from ending in an outer district.
    if(Y%2===0)ye.push("mech","hound");
    const interval=cs.stagger(Y)*tier.holdDelay;
    g.pursuitT=5;
    ye.forEach((type,index)=>g.queue.push({type,at:g.time+1.2+index*interval}));
    g.waveOn=true;
    g.waveHot=30;
    o.warn?.("第 "+Y+" 波 · "+slPortArea(s,i.pos),3.6);
    o.setObjective("守住泊位"),m(),n.events.emit("holdout:wave",{
      wave:Y,count:ye.length
    })
  }
  function v(){
    g.waveOn=!1,g.wavesCleared=g.wave,g.breakT=cs.breather,g.score+=cs.waveBonus*g.wave;
    try{
      rc6Supply(n.weapon.slots||[],cs.resupply,10,6,42,cs.reserveCap)
    }catch{}
    i.heal(cs.heal),slResetSupplies(),g.wave%2===0&&a(n.explosives,"reset"),o.radio&&o.radio(`第 ${g.wave
    } 波已肃清。补给已空投 \u2014 休整 ${cs.breather
    } 秒。`,3.4),o.setObjective("喘口气"),m(),orbs.refill(),n.events.emit("objective:done",{
      id:"wave",index:g.wave,total:g.wave
    })
  }
  function y(Y){
    g.waveOn?!g.queue.length&&se()===0&&v():(g.breakT-=Y,g.breakT<=0?x():g.wave>0&&g.breakT<3.05&&Math.ceil(g.breakT)!==Math.ceil(g.breakT+Y)&&o.message(`第 ${g.wave+1
    } 波将在 ${Math.ceil(g.breakT)
    } 秒后抵达`,1))
  }
  n.events.on("enemy:killed",Y=>{
    if(C.state!=="playing")return;
    salvage.drop(Y);
    if(g.bossAlive&&Y&&Y.enemy&&Y.enemy.isBoss){
      g.bossAlive=!1,g.bossObj=null,o.radio&&o.radio(Vu.bossDown,4.5),o.warn&&o.warn("铁卫指挥官已摧毁 — 登船撤离",3.6),o.setObjective(oe()),J()
    }
    if(p()){
      g.kills++,g.score+=(cs.killScore[Y&&Y.type]||100)*(1+.1*(g.wave-1)),m()
    }
  });
  function b(){
    let Y=0;
    const bestKey=n.squad?.enabled?cs.bestKey+".crew."+n.squad.members.length+"."+g.scenario+"."+C.difficulty:cs.bestKey;
    try{
      Y=+localStorage.getItem(bestKey)||0
    }catch{}
    let he=Math.round(g.score),V=he>Y;
    if(V){
      Y=he;
      try{
        localStorage.setItem(bestKey,String(Y))
      }catch{}
    }
    return{
      waves:g.wavesCleared,kills:g.kills,score:he,best:Y,record:V
    }
  }
  let g={
    time:0,retries:0,relays:[],cut:0,allCut:!1,bossAlive:!1,bossObj:null,queue:[],waveHot:0,alertT:0,pursuitT:0,pursuitLeft:0,contactSaid:!1,lowSaid:!1,extractHint:0,intensity:.15,used:new Map,mode:"mission",scenario:"expanded",wave:0,waveOn:!1,breakT:0,score:0,kills:0,wavesCleared:0
  },E=0,M=xi.introSeconds,_=!1,T=!1,w=0,S=0,R=!1,z="",I=.8,L=new K,U=new K,k=()=>s&&s.objectives||[],C={
    state:"title",flow:xi,run:g,menus:l,holdout:cs,difficulty:"standard",setDifficulty:Y=>h(Y),onLevelChanged(){
      n.squad?.clear();s=n.level,H(),F.t=0;
      salvage.clear();
      orbs.clear();
      slFitSupplies();
      slResetSupplies()
    },start(Y={}){
      G({
        skipIntro:!!Y.skipIntro,quick:!!Y.quick,mode:Y.mode||(["holdout","cold"].includes(n.params.mode)?n.params.mode:null)
      })
    },pause(){
      le()
    },resume(){
      xe(!1)
    },supplyState(){
      return slSupplies.filter(c=>!c.ready).map(c=>({id:c.id,cd:c.cd}))
    },update:re,debugCut(){
      let Y=g.relays.find(he=>!he.cut);
      Y&&ce(Y)
    }
  };
  const salvage=slAmmoPacks(n,g);
  g.ammoDrops=salvage.items;
  const orbs=C.orbs=slOrbSystem(n,()=>C.state==="playing");
  function A(Y){
    let he=C.state;
    if(Y==="title")n.squad?.clear();
    if(Y!=="playing")n.squad?.cancel();
    if(Y==="title"||Y==="dead"||Y==="complete"){
      salvage.clear();
      orbs.clear()
    }else if(Y==="paused")orbs.cancel();
    Y!==he&&(C.state=Y,E=0,n.events.emit("game:state",{
      state:Y,prev:he
    }))
  }
  let F={
    pos:[],look:[],len:1,t:0
  };
  function H(){
    let Y=s&&s.cinematicPath||[];
    if(F.pos=Y.map(V=>new K(...V.pos)),F.look=Y.map(V=>new K(...V.look)),F.pos.length<2){
      let V=s&&s.playerStart&&s.playerStart.pos||new K;
      F.pos=[new K(V.x,2.2,V.z),new K(V.x+8,2,V.z)],F.look=[new K(V.x+30,2.5,V.z-2),new K(V.x+40,3,V.z-2)]
    }
    let he=0;
    for(let V=1;
    V<F.pos.length;
    V++)he+=F.pos[V].distanceTo(F.pos[V-1]);
    F.len=Math.max(he,4)
  }
  function N(Y,he,V){
    let ne=Y.length-1,ye=Hn(he,0,1)*ne,Te=Math.min(ne-1,Math.floor(ye)),Re=ye-Te,Ue=Y[Math.max(0,Te-1)],Ve=Y[Te],ze=Y[Te+1],Ge=Y[Math.min(ne,Te+2)],_e=Re*Re,Ne=_e*Re,ke=(je,Ze,qe,Oe)=>.5*(2*Ze+(-je+qe)*Re+(2*je-5*Ze+4*qe-Oe)*_e+(-je+3*Ze-3*qe+Oe)*Ne);
    return V.set(ke(Ue.x,Ve.x,ze.x,Ge.x),ke(Ue.y,Ve.y,ze.y,Ge.y),ke(Ue.z,Ve.z,ze.z,Ge.z))
  }
  function Z(Y){
    let he=Math.max(26,F.len/xi.titleSpeed);
    // Ease into a return trip instead of fading the entire live preview to
    // black on map selection and each time the camera reaches the pier.
    F.t=(F.t+Y)%(2*he);
    let V=1-Math.abs(1-F.t/he),ne=V*V*(3-2*V),ye=n.camera,Te=n.time.t;
    N(F.pos,ne,L),N(F.look,ne,U),L.x+=Math.sin(Te*.31)*.05,L.y+=Math.sin(Te*.43+1.7)*.035,L.z+=Math.sin(Te*.27+.6)*.05,U.y+=Math.sin(Te*.19)*.12,U.x+=Math.sin(Te*.13+2)*.2,ye.position.copy(L),ye.lookAt(U),ye.rotation.z+=Math.sin(Te*.21)*.006,!n.params.fov&&Math.abs(ye.fov-xi.titleFov)>.01&&(ye.fov=xi.titleFov,ye.updateProjectionMatrix()),e.fade=0
  }
  const slSupRoot=new At,slSupplies=[];
  let slFitSupplies;
  slSupRoot.name="tactical-supplies";
  n.scene&&n.scene.add(slSupRoot);
  (function(){
    let mBody=n.mats&&n.mats.get?n.mats.get("paint_green",{
      vertexColors:!1
    }):new L0({
      color:3097134,roughness:.6,metalness:.25
    });   let mTrim=n.mats&&n.mats.get?n.mats.get("paint_yellow",{
      vertexColors:!1
    }):new L0({
      color:14987050,roughness:.5,metalness:.3
    });   let mDark=n.mats&&n.mats.get?n.mats.get("steel_dark",{
      vertexColors:!1
    }):new L0({
      color:2238248,roughness:.5,metalness:.6
    });
    // One set of shared geometry, still four draws per visible cache.
    const part=(w,h,d,x,y,z,r=0)=>th(r?Ei(w,h,d,r):new R0(w,h,d),{p:[x,y,z]});
    const shell=[part(.93,.397,.57,0,.242,0,.029),part(.938,.082,.578,0,.504,0,.022)];
    const fittings=[part(.952,.064,.594,0,.045,0,.018),part(.96,.03,.594,0,.449,0,.01)];
    const paint=[part(.942,.047,.584,0,.364,0,.009)];
    for(const side of [-1,1]){
      fittings.push(part(.036,.086,.211,.47*side,.229,0),part(.06,.041,.262,.479*side,.253,0));
      shell.push(part(.037,.017,.193,.496*side,.253,0));
      paint.push(part(.191,.044,.012,0,.213,.289*side),part(.044,.158,.014,0,.213,.289*side));
      for(const end of [-1,1]){
        fittings.push(part(.096,.486,.081,.435*side,.271,.257*end),
          part(.091,.164,.037,.287*side,.417,.293*end));
        paint.push(part(.063,.026,.019,.287*side,.392,.315*end));
        shell.push(part(.035,.191,.022,.184*side,.201,.287*end));
      }
      fittings.push(part(.078,.034,.56,.289*side,.541,0));
    }
    paint.push(part(.24,.009,.062,0,.546,0),part(.062,.011,.214,0,.546,0));
    const bodyGeo=Jr(shell),frameGeo=Jr(fittings),paintGeo=Jr(paint);
    const badge=Jr([part(.061,.218,.029,0,0,0),...[-1,1].map(d=>part(.081,.061,.029,d*.071,0,0))]);
    function createSupply(){
      const grp=new At;
      let base=new ht(bodyGeo,mBody),lid=new ht(frameGeo,mDark),stripe=new ht(paintGeo,mTrim);
      base.castShadow=base.receiveShadow=lid.castShadow=lid.receiveShadow=stripe.receiveShadow=true;
      grp.add(base,lid,stripe);
      let bMat=new An({color:new Qe(.15,2.9,1.42)});
      let beacon=new ht(badge,bMat);
      beacon.position.y=.86;
      // Title fly-throughs, paused camera previews and reflections can use
      // different cameras between simulation ticks.
      beacon.onBeforeRender=(_renderer,_scene,camera)=>{
        beacon.quaternion.copy(camera.quaternion);
        beacon.updateMatrixWorld();
      };
      grp.add(beacon);slSupRoot.add(grp);
      return {pos:grp.position,grp,beacon,bMat,ready:true,cd:0,t:0}
    }
    // Seven crates in the original maps, ten on the outer route. Keep
    // inactive meshes out of interaction checks and checkpoint records.
    const pool=[];
    slFitSupplies=()=>{
      slSupplies.length=0;
      while(pool.length<s.supplies.length)pool.push(createSupply());
      pool.forEach((crate,index)=>{
        const site=s.supplies[index];
        crate.grp.visible=!!site;
        if(!site)return;
        crate.id=site.id;crate.label=site.label;crate.pos.copy(site.pos);
        slSupplies.push(crate)
      })
    };
    slFitSupplies()
  })();
  function slResetSupplies(){   for(let c0 of slSupplies){
      c0.ready=!0;
      c0.cd=0;
      c0.t=0;
      c0.bMat.color.setRGB(.15,2.9,1.42);
      c0.beacon.scale.setScalar(1)
    } } function slClaimSupply(c0){   c0.ready=!1;
    c0.cd=45;
    c0.t=0;   c0.bMat.color.setRGB(.45,.28,.12);
    c0.beacon.scale.setScalar(.55);
    orbs.refill(true);   try{     let sl=n.weapon&&n.weapon.slots||[];
      rc6Supply(sl,90,12,8,90);
      for(let s0 of sl){
        if(s0&&Number.isFinite(s0.magSize)&&s0.ammo<s0.magSize)s0.ammo=s0.magSize;
      }   }catch{}   i.heal&&i.heal(45);   i.addShake&&i.addShake(.08);   n.events.emit("ui:click",{});   o.message&&o.message("已补充弹药和投掷物 · 生命 +45",3.2);   J(); } function slNearestSupply(maxD){   let best=null,bd=maxD;   for(let c0 of slSupplies){     if(!c0.ready)continue;     let dx=c0.pos.x-i.pos.x,dz=c0.pos.z-i.pos.z,d0=Math.hypot(dx,dz);     if(d0<bd&&Math.abs(c0.pos.y-i.pos.y)<2.4){
        bd=d0;
        best=c0;
      }   }   return best; } function Q(checkpoint){
    n.squad?.clear();slResetSupplies();
    for(const saved of checkpoint?.supplies||[]){
      const cache=slSupplies.find(c=>c.id===saved.id);
      if(!cache||!(saved.cd>0))continue;
      cache.cd=saved.cd;cache.ready=false;
      cache.bMat.color.setRGB(.45,.28,.12);cache.beacon.scale.setScalar(.55)
    }
    if(a(n.enemies,"clear"),a(n.fx,"clear"),a(n.combat,"reset"),a(n.weapon,"reset"),a(n.explosives,"reset"),g.time=0,g.cut=0,g.allCut=!1,g.bossAlive=!1,g.bossObj=null,g.queue.length=0,g.waveHot=0,g.alertT=0,g.pursuitT=0,g.pursuitLeft=0,g.contactSaid=!1,g.lowSaid=!1,g.extractHint=0,g.used.clear(),g.wave=0,g.waveOn=!1,g.breakT=cs.firstDelay,g.score=0,g.kills=0,g.wavesCleared=0,h(C.difficulty),slApplyEnv(n,l.settings),g.focus=null,g.relays=k().map((Y,he)=>{
      let V=(/([a-z0-9])$/i.exec(String(Y.id||""))||[0,String.fromCharCode(65+he)])[1].toUpperCase();
      return W(Y,"live"),{
        o:Y,id:Y.id||"relay_"+he,short:V,t:0,cut:!1,cutting:!1
      }
    }),i.reset(s.playerStart),o.reset&&o.reset(),salvage.reset(),orbs.reset(),e.saturation=t,e.flash=0,p()||g.mode==="cold"){
      for(let Y of g.relays)W(Y.o,"cut");
      g.relays=[]
    }
    g.entryAt=0;
    o.setRelays?.(0,g.relays.length);o.setTally?.(p()?"待命":null);
    n.squad?.start(g,checkpoint,P);
    J();
    if(!p())ue()
  }
  function W(Y,he){
    try{
      let V=Y&&Y.object&&Y.object.userData;
      V&&typeof V.setState=="function"&&V.setState(he)
    }catch(V){
      console.error("[game] relay setState threw",V)
    }
  }
  let igNextSupplyCheck=0,igSupId="";
  function J(){
    if(g.mode==="cold"){n.squad?.markers();return}
    g.focus=slPortFocus(g,i.pos);
    if(!o.setMarkers)return;
    // The radar and chart retain every site, the world view gets one pointer.
    let Y=(g.focus?[g.focus]:[]).map(he=>({
      id:he.id,short:he.short,label:he.o.label||"Relay "+he.short,pos:he.o.pos,kind:"relay"
    }));
    g.allCut&&g.bossAlive&&g.bossObj&&Y.push({
      id:"boss",short:"BOSS",label:"铁卫指挥官",pos:g.bossObj.pos,kind:"relay"
    }),g.allCut&&!g.bossAlive&&s.extraction&&Y.push({
      id:"extract",short:"EX",label:"接应船",pos:s.extraction.pos,kind:"extract"
    });
    try{
      let lowA=rc6LowSupply(n),lowH=i&&i.health<55;
      if(lowA||lowH){
        let ns=slNearestSupply(90);
        ns&&Y.push({
          id:ns.id,short:"SUP",label:ns.label,pos:ns.pos,kind:"extract"
        })
      }
    }catch{}
    igSupId=Y.find(z=>z.short==="SUP")?.id||"";
    igNextSupplyCheck=g.time+.5;
    o.setMarkers(Y)
  }
  function G({
    skipIntro:Y=!1,quick:he=!1,keepRetries:V=!1,mode:ne=null,checkpoint=null
  }={}){
    if(g.mode=ne||(V||he?g.mode:l.settings.mode)||"mission",g.scenario=g.mode==="cold"?"classic":(V||he?g.scenario:l.settings.scenario)||"expanded",n.level&&slSwitchScenario(n,g.scenario,g.mode==="cold"),V||(g.retries=0),l.show("none"),l.locationCard(!1),a(n.audio,"setPaused",!1),Q(checkpoint),a(n.weapon,"setVisible",!0),R=!1,Y){
      e.fade=0,te();
      return
    }
    i.invulnerable=!0,M=he?xi.retryIntroSeconds:xi.introSeconds,_=he,T=he,i.enabled=!0,r.setGameplay&&r.setGameplay(!0),o.show(!0),o.setObjective(oe()),e.fade=1,a(n.audio,"setIntensity",.15),A("intro")
  }
  function te(){
    i.invulnerable=!1,i.enabled=!0,o.show(!0),r.setGameplay&&r.setGameplay(!0),o.setObjective(oe()),A("playing"),ee(!0)
  }
  function oe(){
    if(g.mode==="cold")return n.squad.objective;
    if(p())return g.waveOn?"守住泊位":g.wave?"喘口气":"机械来袭";
    if(g.allCut&&g.bossAlive)return"击毁铁卫指挥官";
    if(g.allCut)return"登上接应船";
    const focus=slPortFocus(g,i.pos);
    return focus?"中继 "+focus.short+" · "+focus.o.site:"切断港区中继"
  }
  function ee(Y){
    let he=r.describeMode?r.describeMode():"";
    if(l.setLookMode(he),!(!Y&&he===z)){
      if(z=he,r.device==="pad"){
        o.message("",0);
        return
      }
      C.state==="playing"&&(r.mode==="drag"||r.mode==="lock"&&!r.locked&&!n.params.shot&&!n.params.autostart)?o.message(he,r.mode==="drag"?7:4):C.state==="playing"&&r.locked&&o.message("",0)
    }
  }
  r.onModeChange&&r.onModeChange(()=>ee(!1)),n.events.on("input:lock",Y=>{
    if(Y.locked){
      R=!0,ee(!1);
      return
    }(C.state==="playing"||C.state==="intro")&&R&&le(),R=!1
  }),document.addEventListener("visibilitychange",()=>{
    document.hidden&&(C.state==="playing"||C.state==="intro")&&le()
  }),addEventListener("keydown",Y=>{
    if(Y.code!=="Enter"&&Y.code!=="NumpadEnter")return;
    if(Y.repeat||Y.defaultPrevented||Y.ctrlKey||Y.metaKey||Y.altKey||document.hidden)return;
    if(C.state!=="title"||n.studio?.active||n.btRoom||l.panelOpen||n.squad?.settingUp||editingLayout())return;
    const target=Y.target;
    if(target&&target!==window&&target!==document&&target!==document.body&&
       target!==document.documentElement&&target!==n.renderer?.domElement)return;
    Y.preventDefault();
    a(n.audio,"resume"),r.requestLock(),G({})
  });
  function editingLayout(){
    return !!window.__sl?.state?.()?.edit
  }
  // Exit the editor before Escape reaches the settings dialog or pause binding.
  addEventListener("keydown",ev=>{
    if(ev.code!=="Escape"||(!editingLayout()&&!(ev.repeat&&l.panelOpen)))return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    if(!ev.repeat)window.__sl.setEdit(false)
  },true);
  function le(){
    C.state==="intro"&&(l.locationCard(!1),e.fade=0,i.invulnerable=!1,A("playing")),C.state==="playing"&&(r.setGameplay&&r.setGameplay(!1),r.exitLock(),a(n.audio,"setPaused",!0),l.setLookMode(r.mode==="drag"?r.describeMode():r.touch?"":"继续后会重新捕获鼠标。"),o.show(!1),l.show("paused"),w=.35,A("paused"))
  }
  function xe(Y){
    C.state==="paused"&&(l.show("none"),a(n.audio,"setPaused",!1),o.show(!0),r.setGameplay&&r.setGameplay(!0),R=!1,r.requestLock(),A("playing"),setTimeout(()=>ee(!0),700))
  }
  function limit(){
    const ceiling=slPortLimit(n,xi.maxAlive);
    // Keep room for the final character even if objectives are resolved quickly.
    return p()||g.allCut?ceiling:Math.max(3,ceiling-1)
  }
  function q(Y,he,V){
    let ne=null;
    try{
      ne=n.enemies.spawn(Y,he,V)
    }catch(ye){
      console.error("[game] enemies.spawn threw",ye)
    }
    return ne
  }
  function ue(){
    if(g.mode==="cold")return n.squad?.mission?.patrol();
    const density=(slDn[l.settings?.density]||slDn.normal).mul;
    const budget=limit();
    const patrol=slPortPatrol(s,xi.patrol,density,Math.max(3,budget-1));
    for(const {type,zone} of patrol){
      const point=slPortEntry(n,g,type,zone);
      if(point)q(type,point,{state:"patrol"})
    }
    // The core has a small permanent presence, leaving slots for events.
    const fixed=Math.min(2,Math.max(0,budget-se()-1));
    for(const tp of s.turrets.slice(Math.max(0,s.turrets.length-fixed))){
      q("turret",tp.pos.clone(),{state:"patrol",yaw:tp.yaw})
    }
  }
  function de(Y){
    let he=xi.waves[Math.min(Y,xi.waves.length-1)],_dm=(slDn[l.settings&&l.settings.density]||slDn.normal).mul,_sc=n0=>n0>0?Math.max(1,Math.round(n0*_dm)):0,V=[];
    for(let Re=0;
    Re<_sc(he.gull||0);
    Re++)V.push("gull");
    for(let Re=0;
    Re<_sc(he.wasp||0);
    Re++)V.splice(Math.min(V.length,1+Re*2),0,"wasp");
    for(let Re=0;
    Re<_sc(he.hound||0);
    Re++)V.splice(Math.min(V.length,1+Re*2),0,"hound");
    for(let Re=0;
    Re<_sc(he.mech||0);
    Re++)V.splice(Math.min(V.length,1+Re*2),0,"mech");
    for(let Re=0;
    Re<(he.warden?Math.max(1,Math.round(he.warden*Math.min(1.5,_dm))):0);
    Re++)V.push("warden");
    // A new objective replaces unspent reinforcements from the previous
    // district. Keep total mission demand near the pre-expansion pacing.
    g.queue.length=0;
    const count=Math.min(V.length,Math.max(3,Math.ceil(V.length*.78)));
    for(let j=0;j<count;j++){
      const type=V[Math.round(j*(V.length-1)/Math.max(1,count-1))];
      g.queue.push({type,at:g.time+1.8+j*xi.spawnStagger,until:g.time+22+j*xi.spawnStagger});
    }
    g.waveHot=30;
    o.warn?.("区域响应 · "+slPortArea(s,i.pos),2.8)
  }
  function $(Y){
    let he=se();
    for(let V=0;
    V<g.queue.length&&g.time>=g.entryAt;
    V++){
      let ne=g.queue[V];
      if(g.time<ne.at)continue;
      if(ne.until&&g.time>ne.until){g.queue.splice(V--,1);continue}
      if(he>=limit()){
        ne.at=g.time+1;
        continue
      }
      const point=slPortEntry(n,g,ne.type);
      if(!point){
        if((ne.tries=(ne.tries||0)+1)>=6)g.queue.splice(V,1);
        else ne.at=g.time+1;
        break
      }
      if(!q(ne.type,point,{
        state:"alert",target:i.pos
      })&&!n.enemies.stub&&(ne.tries=(ne.tries||0)+1)<6){
        ne.at=g.time+1.5;
        continue
      }
      // A freed group of slots should not release a whole backlog at once.
      g.entryAt=g.time+(p()?cs.stagger(g.wave)*lb[C.difficulty].holdDelay:xi.spawnStagger);
      g.queue.splice(V,1),a(n.enemies,"alert",i.pos,30);
      break
    }
    if(p()&&g.waveOn){
      // Refresh the remaining mobile units after a long crossing. A unit
      // left in another district would otherwise keep its wave open.
      g.pursuitT-=Y;
      if(g.pursuitT<=0){
        g.pursuitT=5;
        if(he>0)a(n.enemies,"alert",i.pos,Infinity)
      }
    }else if(g.allCut){
      if(g.pursuitT-=Y,g.pursuitT<=0&&g.pursuitLeft>0&&!g.queue.length&&he<xi.pursuitMinAlive){
        g.pursuitT=xi.pursuitEvery,g.pursuitLeft--;
        let V=n.rng()<.28?"gull":n.rng()<.52?"wasp":n.rng()<.76?"mech":n.rng()<.90?"warden":"hound";
        g.queue.push({
          type:V,at:g.time+.5
        })
      }
      g.pursuitT<=0&&(g.pursuitT=4,a(n.enemies,"alert",i.pos,90))
    }
  }
  function se(){
    try{
      return n.enemies.aliveCount?n.enemies.aliveCount():n.enemies.list.filter(Y=>Y.alive).length
    }catch{
      return 0
    }
  }
  function fe(Y){
    let he=n.enemies&&n.enemies.list||[];
    for(let V=0;
    V<he.length;
    V++){
      let ne=he[V];
      if(ne&&ne.alive&&ne.pos&&Math.hypot(ne.pos.x-i.pos.x,ne.pos.z-i.pos.z)<Y)return!0
    }
    return!1
  }
  n.events.on("enemy:alert",()=>{
    g.alertT=10,C.state==="playing"&&!g.contactSaid&&(g.contactSaid=!0,o.radio&&o.radio(rv().contact,3.2))
  }),n.events.on("player:hit",()=>{
    g.alertT=Math.max(g.alertT,8)
  }),n.events.on("player:rescued",()=>{
    C.state==="playing"&&o.message("已从海面拉回码头",2.5)
  });
  function me(){
    let Y=null,he=xi.interactRange;
    for(let V of g.relays){
      if(V.cut)continue;
      let ne=V.o.pos.x-i.pos.x,ye=V.o.pos.z-i.pos.z,Te=Math.hypot(ne,ye);
      Te>he||Math.abs((V.o.pos.y||0)-i.pos.y)>2.5||Te>.9&&(ne*i.forward.x+ye*i.forward.z)/(Te*Math.max(.2,Math.hypot(i.forward.x,i.forward.z)))<xi.interactFacing||(Y=V,he=Te)
    }
    return Y
  }
  function ge(Y){
    const cold=g.mode==="cold",busy=n.squad?.busy||n.squad?.seated;
    let he=i.alive&&!busy?me():null;
    for(let ne of g.relays)ne.cut||(ne===he&&r.down("interact")?(ne.cutting||(ne.cutting=!0,W(ne.o,"cutting")),ne.t+=Y/xi.cutSeconds,n.events.emit("objective:progress",{
      id:ne.id,t:Math.min(1,ne.t)
    }),ne.t>=1&&ce(ne)):ne.t>0&&(ne.t=Math.max(0,ne.t-Y*1.6),ne.cutting&&(ne.cutting=!1,W(ne.o,"live"),n.events.emit("objective:progress",{
      id:ne.id,t:0
    }))));
    if(!cold&&g.time>=igNextSupplyCheck){
      igNextSupplyCheck=g.time+.5;
      let need=rc6LowSupply(n)||i.health<55;
      let id=need?slNearestSupply(90)?.id||"":"";
      const focus=slPortFocus(g,i.pos);
      if(focus!==g.focus){J();o.setObjective(oe())}
      else if(id!==igSupId)J()
    }
let slSupNear=null;
    for(let c0 of slSupplies){
      if(!c0.ready){
        c0.cd-=Y;
        if(c0.cd<=0){
          c0.ready=!0;
          c0.cd=0;
          c0.bMat.color.setRGB(.15,2.9,1.42);
          c0.beacon.scale.setScalar(1);
          J()
        }
      }else{
        let pulse=.85+.28*Math.sin(g.time*4.2+c0.pos.x);
        c0.beacon.position.y=.86+Math.sin(g.time*3+c0.pos.z)*.06;
        c0.bMat.color.setRGB(.15*pulse,2.9*pulse,1.42*pulse)
      }
    }
    if(busy)return;
    if(!he&&i.alive){
      slSupNear=slNearestSupply(2.5);
      for(let c0 of slSupplies){
        if(c0===slSupNear&&c0.ready&&r.down("interact")){
          c0.t+=Y/.85;
          c0.t>=1&&slClaimSupply(c0)
        }else if(c0.t>0)c0.t=Math.max(0,c0.t-Y*2.2)
      }
    }
    he&&!he.cut?o.setPrompt&&o.setPrompt("切断中继 "+he.short,Is(he.t)):slSupNear&&slSupNear.ready?o.setPrompt&&o.setPrompt("领取"+slSupNear.label,Is(slSupNear.t)):o.setPrompt&&o.setPrompt(null);
    let V=s.extraction;
    if(!cold&&V&&V.pos){
      let ne=Math.hypot(V.pos.x-i.pos.x,V.pos.z-i.pos.z),ye=ne<(V.radius||2.5)&&Math.abs(V.pos.y-i.pos.y)<3.5;
      ye&&g.allCut&&!g.bossAlive&&i.alive&&!p()?P():ye&&g.allCut&&g.bossAlive&&!p()&&g.extractHint<=0?(g.extractHint=6,o.message("铁卫指挥官仍在封锁航道 — 击毁它后方可登船",3.5)):ye&&!g.allCut&&!p()&&g.extractHint<=0&&(g.extractHint=8,o.message("中继尚未全部切断 — 接应船无法在火力下靠泊",3.5)),g.extractHint=Math.max(0,g.extractHint-Y)
    }
  }
  function ce(Y){
    Y.cut=!0,Y.cutting=!1,Y.t=1,g.cut++,W(Y.o,"cut");
    let he=g.relays.length;
    orbs.refill(),n.events.emit("objective:done",{
      id:Y.id,index:g.cut,total:he
    }),o.setRelays&&o.setRelays(g.cut,he),o.setPrompt&&o.setPrompt(null),i.addShake(.18),(()=>{
      try{
        rc6Supply(n.weapon.slots||[],45,8,5,45);
        i.heal&&i.heal(20);
        o.message&&o.message("终端战术回收：全武器弹药补充 · 生命 +20",2.6)
      }catch{}
    })(),g.cut>=he?(g.queue.length=0,g.allCut=!0,g.pursuitLeft=xi.pursuitExtra,g.pursuitT=12,(function(){
      let bp=new K(slDock.x,0,slDock.z);
      let b0=q("boss",bp,{
        state:"alert",target:i.pos,boss:!0,hp:Bi.boss.hp
      });
      b0&&(g.bossAlive=!0,g.bossObj=b0,o.warn&&o.warn("警报 — IG-00 铁卫指挥官已部署",4.2))
    })(),n.events.emit("objective:all",{}),o.radio&&o.radio(rv().all,4.8)):(de(g.cut-1),o.radio?.(Y.o.site+"已断开。下一处可前往"+slPortFocus(g,i.pos).o.site+"。",3.8)),J(),o.setObjective(oe())
  }
  n.events.on("player:dead",()=>{
    if(n.squad?.enabled&&n.squad.fall())return;
    C.state!=="playing"&&C.state!=="paused"||(r.setGameplay&&r.setGameplay(!1),r.exitLock(),o.setPrompt&&o.setPrompt(null),o.show(!1),o.clearRadio&&o.clearRadio(),l.setDead({
      time:g.time,relays:g.cut,total:g.relays.length,holdout:p()?b():null
    }),A("dead"))
  });
  function P(){
    i.invulnerable=!0,i.enabled=!1,r.setGameplay&&r.setGameplay(!1),r.exitLock(),o.setPrompt&&o.setPrompt(null),o.show(!1),n.events.emit("extraction:reached",{}),o.clearRadio&&o.clearRadio(),o.radio&&o.radio(g.mode==="cold"?"接应完成，全队撤离。":rv().done,2.2);
    let Y=n.combat&&n.combat.stats||{
      shots:0,hits:0,kills:0
    },he=Y.shots>0?Hn(Y.hits/Y.shots,0,1):null,V=(g.time<270?2:g.time<400?1:0)+(he>=.5?2:he>=.3?1:0)+(g.retries===0?1:0),ne=["狼狈","喧闹","稳健","干净","犀利","精准"][V];
    l.setDebrief({
      time:g.time,accuracy:he,kills:Y.kills||0,retries:g.retries,rating:ne
    }),A("complete")
  }
  let D=0;
  function B(Y){
    let lv=r.aimAssist||"mid";
    if(lv==="off"){
      r.assist=1;
      return
    }
    let isKbm=r.device!=="pad"&&r.device!=="touch";
    let aa=({
      low:{
        slow:.8,padSlow:.76,kbmSlow:.88,ang:.075,kbmAng:.048,adsPull:2.8,hipPull:1.6,kbmPull:1.3
      },mid:{
        slow:.58,padSlow:.55,kbmSlow:.76,ang:.13,kbmAng:.075,adsPull:5.4,hipPull:3.6,kbmPull:2.4
      },high:{
        slow:.42,padSlow:.4,kbmSlow:.64,ang:.21,kbmAng:.115,adsPull:9,hipPull:6.2,kbmPull:4.2
      }
    })[lv]||{
      slow:.58,padSlow:.55,kbmSlow:.76,ang:.13,kbmAng:.075,adsPull:5.4,hipPull:3.6,kbmPull:2.4
    };
    if(D-=Y,D<=0){
      D=.045;
      let he=!1;
      try{
        let dir=n.camera.getWorldDirection(L);
        let V=n.enemies.raycast(i.eye,dir,65);
        V&&(he=!n.physics.raycast(i.eye,dir,V.dist))
      }catch{}
      B.target=he?(isKbm?aa.kbmSlow:r.device==="touch"?aa.slow:aa.padSlow):1
    }
    r.assist=j0(r.assist||1,B.target||1,14,Y);
    if(!r.dragLook&&(r.fire||r.ads)&&i.alive&&n.enemies&&n.enemies.list){
      let best=null,bestAng=isKbm?aa.kbmAng:aa.ang,camDir=n.camera.getWorldDirection(L);
      for(let en of n.enemies.list){
        if(!en||!en.alive)continue;
        let ty=en.pos.y+(en.type==="boss"?3.17:en.type==="mech"?1.35:en.type==="warden"?1.64:en.type==="turret"?.65:en.type==="hound"?.62:0);
        let dx=en.pos.x-i.eye.x,dy=ty-i.eye.y,dz=en.pos.z-i.eye.z;
        let dist=Math.hypot(dx,dy,dz);
        if(dist<1.2||dist>55)continue;
        let dot=(dx*camDir.x+dy*camDir.y+dz*camDir.z)/dist;
        let ang=Math.acos(Math.min(1,Math.max(-1,dot)));
        if(ang<bestAng){
          let toE=U.set(dx/dist,dy/dist,dz/dist);
          if(!n.physics.raycast(i.eye,toE,dist-.4)){
            bestAng=ang;
            best={
              x:dx,y:dy,z:dz,d:dist
            }
          }
        }
      }
      if(best){
        let wantYaw=Math.atan2(-best.x,-best.z);
        let wantPitch=Math.asin(Math.min(.95,Math.max(-.95,best.y/best.d)));
        let dyaw=wantYaw-i.yaw;
        while(dyaw>Math.PI)dyaw-=Math.PI*2;
        while(dyaw<-Math.PI)dyaw+=Math.PI*2;
        let dpitch=wantPitch-i.pitch;
        let rate=isKbm?(r.ads?aa.kbmPull:aa.kbmPull*.45):(r.ads?aa.adsPull:aa.hipPull);
        let pull=Math.min(1,Y*rate);
        i.yaw+=dyaw*pull;
        i.pitch=Hn(i.pitch+dpitch*pull,-1.45,1.45)
      }
    }
  }
  n.events.on("weapon:fire",Y=>{
    r.rumble&&r.rumble(Y&&Y.weapon==="pistol"?.35:.18,Y&&Y.weapon==="pistol"?.6:.5,55)
  }),n.events.on("player:hit",Y=>{
    r.rumble&&r.rumble(Math.min(1,.45+(Y.amount||0)/30),.3,160)
  }),n.events.on("explosion",Y=>{
    if(!Y||!Y.pos)return;
    let he=i.pos.distanceTo(Y.pos),V=Is(1-he/22)*Math.min(1.2,Y.size||1);
    V>.05&&r.rumble&&r.rumble(Math.min(1,V),Math.min(1,V*.8),240+200*V)
  }),n.events.on("input:device",()=>{
    ee(!0)
  });
  function X(){
    if(n.squad?.settingUp)return true;
    if(l.screen==="none")return false;
    const back=r.uiPressed?.("back"),start=r.uiPressed?.("start");
    if(editingLayout()){
      if(back||start)window.__sl.setEdit(false);
      return true
    }
    if(back||start){
      if(!l.closePanel()){
        if(C.state==="paused")xe(!1);
        else if(start&&!back)l.primary()
      }
      return true
    }
    if(!r.uiPressed)return false;
    if(r.uiPressed("up"))l.nav(-1);
    else if(r.uiPressed("down"))l.nav(1);
    if(r.uiPressed("left"))l.adjust(-1);
    else if(r.uiPressed("right"))l.adjust(1);
    if(!r.uiPressed("accept"))return false;
    l.accept();
    return true
  }
  function re(Y){
    E+=Y;
    // The same button can mean Start in a menu and pause during gameplay.
    if(X())return false;
    switch(C.state){
      case"title":return Z(Y),!1;
      case"intro":return e.fade=1-ou(.05,Math.min(M,1.3),E),!_&&E>.25&&(_=!0,l.locationCard(!0)),!T&&E>.9&&(T=!0,o.radio&&o.radio(g.mode==="cold"?"车已到位。前往北港冷库取箱，乘车时也能开火。":p()?"守住泊位，迎击来袭机群。利用波次间隙补充物资。":rv().intro,4.2)),r.pressed("pause")?(le(),!1):(E>=M&&(l.locationCard(!1),e.fade=0,te()),!0);
      case"playing":{
        if(g.time+=Y,e.fade=j0(e.fade||0,0,6,Y),w>0&&(w-=Y),r.pressed("pause"))return le(),!1;
        if(n.squad?.enabled)n.squad.update(Y);
        if(C.state!=="playing")return false;
        if(ge(Y),C.state!=="playing")return!0;
        if(i.alive&&!n.squad?.seated)salvage.step();
        orbs.step(Y);
        if(C.state!=="playing")return!0;
        $(Y),p()&&y(Y),g.alertT=Math.max(0,g.alertT-Y),g.waveHot=Math.max(0,g.waveHot-Y);
        let he=se();
        g.waveHot>0&&he===0&&!g.queue.length&&g.waveHot<24&&(g.waveHot=0);
        let V=g.allCut||g.queue.length||g.waveHot>0&&he>0?1:g.alertT>0||he>0&&fe(26)?.6:.15;
        return V!==g.intensity&&(g.intensity=V,a(n.audio,"setIntensity",V)),r.mode==="lock"&&!r.locked&&!r.touch&&r.device!=="pad"&&!n.params.shot&&!n.params.autostart?(I-=Y,I<=0&&(I=6,o.message(r.describeMode(),2.6))):I=1.5,!n.squad?.seated&&!n.squad?.selecting&&B(Y),!g.lowSaid&&i.alive&&i.health<30&&(g.lowSaid=!0,o.radio&&o.radio(rv().low,3)),!0
      }case"paused":return w>0?w-=Y:r.pressed("pause")&&(l.closePanel()||xe(!1)),!1;
      case"dead":return e.saturation=j0(e.saturation??1,.12,2.2,Y),e.fade=j0(e.fade||0,.55,1.4,Y),E>1.5&&l.screen!=="dead"&&(l.show("dead"),a(n.audio,"setIntensity",.15)),!0;
      case"complete":return e.fade=j0(e.fade||0,.72,.9,Y),e.saturation=j0(e.saturation??1,t*.7,1,Y),E>3.3&&l.screen!=="complete"&&(l.show("complete"),a(n.audio,"setIntensity",.15)),!0
    }
    return!1
  }
  return H(),h(l.settings.difficulty),i.enabled=!1,o.show(!1),a(n.weapon,"setVisible",!1),r.setGameplay&&r.setGameplay(!1),a(n.audio,"setIntensity",.15),n.params.shot||n.params.autostart||l.show("title"),C
}
