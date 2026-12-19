function gE(n){
  let e=n.renderer&&n.renderer.domElement||document.getElementById("view"),t=document.getElementById("ui"),i=new Set,s=new Set,o={
    key:new Set,mouse:new Set,touch:new Set,pad:new Set
  },r=!1,a=!1,l=0,c=0,u=0,f=[],h=new Set,p=!1;
  const slBlocked={key:new Set,pad:new Set};
  let waitSticks=false;
  function d(ne){
    if(m.device!==ne){
      m.device=ne;
      try{
        document.documentElement.dataset.device=ne
      }catch{}
      n.events.emit("input:device",{
        device:ne
      })
    }
  }
  let m={
    move:{
      x:0,y:0
    },look:{
      dx:0,dy:0
    },fire:!1,ads:!1,sprint:!1,crouch:!1,locked:!1,touch:!1,gamepad:!1,sensitivity:1,invertY:!1,mode:"lock",device:"kbm",assist:1,aimAssist:"mid",adsScale:.62,padName:"",uiPressed(ne){
      return h.has(ne)
    },rumble:Y,down(ne){
      return i.has(ne)&&(r||mE[ne]===1)
    },pressed(ne){
      return s.has(ne)&&(r||mE[ne]===1)
    },handoff(){
      // A held button belongs to the previous controller until released.
      for(const source of ["key","pad"])
        for(const action of o[source])slBlocked[source].add(action);
      for(const source in o)o[source].clear();
      i.clear();s.clear();h.clear();slNoTouch();u=0;_=false;
      m.fire=m.ads=m.crouch=m.sprint=false;
      m.move.x=m.move.y=O=q=0;waitSticks=true;$=false;
    },update:he,endFrame:V,requestLock:w,exitLock:S,setGameplay(ne){
      ne=!!ne;if(ne===r)return;
      r=ne;document.documentElement.dataset.slHudPick=r&&!m.locked?"1":"0";
      if(r){
        if(n.display?.blocked)requestAnimationFrame(n.display.sync);
        // Menu buttons share their physical controls with gameplay actions.
        // Consume both the initial press and any held state until release.
        for(const source of ["key","pad"]){
          for(const action of o[source])slBlocked[source].add(action);
          o[source].clear()
        }
        i.clear();s.clear();
        if(R)slApplyLayout(slCur)
      }else y();
      R?.root.classList.toggle("on",r&&m.touch)
    },routeSlot(right){return slPad?.route[right?1:0]},
    boardGesture:slBoardGesture,cancelBoard:slCancelBoard,setPrompt(ne,paired=false){
      p=!!ne;
      if(!R)return;
      const b=R.btn.interact;
      if(paired!==b.classList.contains("board")){
        slCancelBoard();
        if(slOwner.delete("interact")){v("touch","interact",false);b.classList.remove("active")}
        b.classList.toggle("board",paired)
      }
      b.classList.toggle("on",p)
    },onModeChange(ne){
      f.push(ne)
    },describeMode(){
      return m.mode==="touch"?"触屏控制已启用":m.device==="pad"?"手柄已连接":m.mode==="drag"?"鼠标捕获不可用——移动鼠标转向，贴住屏幕边缘可持续旋转 \xB7 点击开火 \xB7 方向键或 IJKL 也可转向":m.locked?"鼠标已捕获 \u2014 按 Esc 释放":"点击一次以捕获鼠标"
    }
  };
  function x(ne){
    if(m.mode!==ne){
      m.mode=ne;
      for(let ye of f)try{
        ye(ne)
      }catch(Te){
        console.error(Te)
      }
    }
  }
  function v(ne,ye,Te){
    if(!ye)return;
    const blocked=slBlocked[ne];
    if(blocked?.has(ye)){
      if(!Te)blocked.delete(ye);
      return
    }
    let Re=o[ne];
    if(Te){
      if(Re.has(ye))return;
      Re.add(ye),i.has(ye)||(i.add(ye),s.add(ye))
    }else{
      if(!Re.delete(ye))return;
      !o.key.has(ye)&&!o.mouse.has(ye)&&!o.touch.has(ye)&&!o.pad.has(ye)&&i.delete(ye)
    }
  }
  function y(){
    for(let ne in o)o[ne].clear();
    slBlocked.key.clear();slBlocked.pad.clear();
    s.clear(),slNoTouch(),i.clear(),u=0
  }
  addEventListener("keydown",ne=>{
    let ye=ne.code==="KeyF"&&n.squad?.hasAlternate?"alternate":fE[ne.code];
    if(!ye)return;
    let Te=ne.target;
    Te&&(Te.tagName==="INPUT"||Te.tagName==="SELECT"||Te.tagName==="TEXTAREA")||Te&&Te.tagName==="BUTTON"&&(ne.code==="Space"||ne.code==="Enter"||ne.code==="NumpadEnter")||(r&&(ne.code==="Space"||ne.code.startsWith("Arrow")||ne.code==="ControlLeft")&&ne.preventDefault(),!ne.repeat&&(d("kbm"),v("key",ye,!0)))
  }),addEventListener("keyup",ne=>{
    if(ne.code==="KeyF")v("key","alternate",false);
    v("key",fE[ne.code],!1)
  }),addEventListener("blur",()=>{
    slFingers=0;y();n.squad?.cancel()
  });
  let b=ne=>ne===0?"fire":ne===2?"ads":ne===1?"melee":null;
  e.addEventListener("mousedown",ne=>{
    if(!r||m.touch||ne.sourceCapabilities?.firesTouchEvents)return;
    d("kbm"),!m.locked&&m.mode==="lock"&&w(),u|=1<<ne.button,v("mouse",b(ne.button),!0),ne.preventDefault()
  }),addEventListener("mouseup",ne=>{
    u&=~(1<<ne.button),v("mouse",b(ne.button),!1)
  });
  e.addEventListener("wheel",ne=>{
    // The window listener in equipment.js already handles direction and
    // debouncing. A second swap here returns a two-slot kit to its old slot.
    if(r)ne.preventDefault()
  },{
    passive:!1
  }),addEventListener("contextmenu",ne=>{
    (ne.target===e||r)&&ne.preventDefault()
  }),addEventListener("mousemove",ne=>{
    if(!r||m.touch||ne.sourceCapabilities?.firesTouchEvents)return;
    if(!m.locked){E=ne.clientX/Math.max(1,innerWidth);M=ne.clientY/Math.max(1,innerHeight);_=true}
    let ye=ne.movementX||0,Te=ne.movementY||0;
    if(Math.abs(ye)>400||Math.abs(Te)>400)return;
    (ye||Te)&&d("kbm"),m.look.dx+=ye*hE*m.sensitivity,m.look.dy+=Te*hE*m.sensitivity*(m.invertY?-1:1)
  }),document.addEventListener("pointerlockchange",()=>{
    if(m.locked=document.pointerLockElement===e,m.locked)a=!0,l=0,c=0,m.touch||x("lock");
    else{
      o.mouse.clear(),i.delete("fire"),i.delete("ads");
      for(let ne of o.key)i.add(ne);
      u=0
    }
    document.documentElement.dataset.slHudPick=r&&!m.locked?"1":"0",n.events.emit("input:lock",{
      locked:m.locked
    })
  }),document.addEventListener("pointerlockerror",()=>T());
  let E=.5,M=.5,_=!1;
  document.addEventListener("mouseleave",()=>{
    _=!1
  });
  function T(){
    l=0,!(m.locked||m.touch)&&(c++,a||x("drag"))
  }
  function w(){
    if(!(m.touch||m.locked)){
      if(!e.requestPointerLock){
        T();
        return
      }try{
        l=performance.now();
        let ne=e.requestPointerLock();
        ne&&ne.catch&&ne.catch(()=>T())
      }catch{
        T()
      }try{
        e.focus({
          preventScroll:!0
        })
      }catch{}
    }
  }
  function S(){
    try{
      document.pointerLockElement&&document.exitPointerLock()
    }catch{}
  }
  let R=null,z=0,I=-1,L=0,U=0,k=0,C=0,A=-1,F=0,H=0,W=!1,slAdsId=-1,slAdsX=0,slAdsY=0,slCrouch=!1,slSprintLock=!1,slSprintReady=!1,slGyroOn=!1,slGyroLast=null; function slHap(ms=10){
    try{
      navigator.vibrate&&navigator.vibrate(ms)
    }catch{}
  } function slGyroHandler(ev){   if(!slGyroOn||!m.touch||!r||ev.beta==null||ev.gamma==null)return;   let ang=(screen.orientation&&screen.orientation.angle)||window.orientation||0;   let a0=ev.alpha||0,b0=ev.beta||0,g0=ev.gamma||0;   if(!slGyroLast){
      slGyroLast={
        a:a0,b:b0,g:g0
      };
      return
    }   let da=a0-slGyroLast.a;
    da>180&&(da-=360),da<-180&&(da+=360);   let db=b0-slGyroLast.b,dg=g0-slGyroLast.g;   slGyroLast={
      a:a0,b:b0,g:g0
    };   let dx=0,dy=0;   if(ang===90){
      dx=-da;
      dy=dg
    }   else if(ang===-90||ang===270){
      dx=-da;
      dy=-dg
    }   else{
      dx=-da;
      dy=-db
    }   if(Math.abs(dx)>18||Math.abs(dy)>18)return;   let gs=(W?.014:.01)*m.sensitivity*(m.gyroSens||1);   m.look.dx+=dx*gs;
    m.look.dy+=dy*gs*(m.invertY?-1:1); } function slToggleGyro(btn){   if(slGyroOn){
      slGyroOn=!1,slGyroLast=null,removeEventListener("deviceorientation",slGyroHandler),btn.classList.remove("active");
      return
    }   let start=()=>{
      slGyroOn=!0,slGyroLast=null,addEventListener("deviceorientation",slGyroHandler),btn.classList.add("active")
    };   if(typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"){     DeviceOrientationEvent.requestPermission().then(st=>{
        st==="granted"&&start()
      }).catch(()=>{});   }else if(typeof DeviceOrientationEvent<"u"){
      start()
    } } // Scoped to the live input instance. Each touch owns one action until it ends.
let slPad=null,slGrip="duo",slFixed=false,slHold=false,slOwner=new Map();
function slStopRun(){
 slSprintReady=slSprintLock=false;
 if(R){R.sprintPill.classList.remove("on");R.sprintTag.classList.remove("locked")}
}
function slNoTouch(){
 slCancelBoard();
 m.orbUI?.cancelAll?.();n.game?.orbs?.cancel();
 slOwner.clear();slClearFire();slStopRun();slGyroLast=null;
 W=slCrouch=false;A=slAdsId=-1;oe();
 if(R)for(let id in R.btn)if(id!=="gyro")R.btn[id].classList.remove("active");
 m.look.dx=m.look.dy=0;
}
function slMount(ui){
 ui.root.classList.add("sl-pad");
 ui.cameraSlot=document.createElement("div");
 ui.cameraSlot.className="t-camera-slot";
 ui.cameraSlot.textContent="视角 / 换肩";
 ui.root.appendChild(ui.cameraSlot);
 let probe=document.createElement("i");probe.className="sl-safe-probe";ui.root.appendChild(probe);ui.probe=probe;
 for(let id in ui.btn){
  let b=ui.btn[id];b.insertAdjacentHTML("afterbegin",slPadSvg(id));b.type="button";
 }
 ui.hint.classList.add("t-btn");ui.hint.dataset.a="stick";
 ui.btn.interact.insertAdjacentHTML("beforeend",'<small>点乘坐<i> · </i>长按驾驶</small>');
 ui.hint.innerHTML=slPadSvg("stick")+'<b></b><span>移动</span>';
 ui.sprintTag.innerHTML=slPadSvg("run")+'<span>上推锁定</span>';
 ui.run=document.createElement("div");ui.run.className="t-run-hint";ui.run.innerHTML=slPadSvg("run")+'<span>上推疾跑</span>';ui.root.appendChild(ui.run);
 ui.sprintPill.innerHTML=slPadSvg("run")+"停止疾跑";
 slMountBelt(ui);slMountOrbKeys(ui);
 ui.sprintPill.addEventListener("touchstart",ev=>{ev.preventDefault();ev.stopPropagation();if(r&&!slEdit){slStopRun();slHap(7)}},{passive:false});
 ui.btn.stick=ui.hint;
}
// Named inventory buttons share one selection path with the clickable HUD.
const slPickList=[["rifle","步枪"],["pistol","手枪"],["shotgun","霰弹枪"],["railgun","磁轨枪"],["lmg","轻机枪"]];
function slChooseItem(id){
 const w=n.weapon;
 if(!r||slEdit||document.hidden||n.player?.alive===false||!w?.switchTo||!w.slots?.some(slot=>slot.id===id))return false;
 // The last explicit choice wins, even while the previous animation is playing.
 for(let key of ["swap","weapon1","weapon2","weapon3","weapon4","weapon5"])s.delete(key);
 if((w.pending||w.current)===id)return false;
 const ok=w.switchTo(id);
 if(ok&&m.touch)m.thumbSlots(w);
 return !!ok
}
function slMountBelt(ui){
 const belt=document.createElement("div");
 belt.className="t-belt";belt.setAttribute("role","group");belt.setAttribute("aria-label","点选要使用的武器");
 ui.root.appendChild(belt);ui.belt=belt;ui.slots=[];
 slPickList.forEach(([id,name],index)=>{
  const b=document.createElement("button");b.type="button";b.dataset.slot=index+1;b.dataset.item=id;
  b.dataset.shortcut=id==="lmg"?"0":String(index+1);
  b.title=(id==="lmg"?"MG-86 ":"")+name+" · "+b.dataset.shortcut;
  b.setAttribute("aria-label",name);b.setAttribute("aria-pressed","false");
  b.innerHTML='<span>'+name+'</span><img draggable="false" alt="" src="'+slItemArt[id]+'"><div class="t-count"><b>—</b><small></small></div>';
  belt.appendChild(b);
  ui.slots.push({b,id,mag:b.querySelector("b"),reserve:b.querySelector("small"),name});
  let lastDown=-Infinity;
  function pick(ev){
   ev.preventDefault();ev.stopPropagation();
   if(b.hidden||slEdit||!r)return;
   let now=performance.now();
   if(ev.type==="pointerdown"&&ev.button>0)return;
   if(ev.type==="click"){
    // Ignore compatibility clicks synthesized on finger-up, including delayed clicks.
    if(now-lastDown<730&&(ev.pointerType==="touch"||ev.sourceCapabilities?.firesTouchEvents||ev.detail>0&&!ev.pointerType))return
   }else{
    if(ev.type==="pointerdown"&&ev.pointerType==="mouse")return;
    if(ev.type==="touchstart"&&now-lastDown<32&&(n.weapon?.pending||n.weapon?.current)===id)return;
    lastDown=now;
   }
   z=now;d("touch");
   if(slChooseItem(id))slHap(7)
  }
  for(const event of ["pointerdown","touchstart","click"])b.addEventListener(event,pick,{passive:false});
  b.addEventListener("contextmenu",ev=>ev.preventDefault());
 });
}
t.addEventListener("click",ev=>{
 const slot=ev.target?.closest?.(".h-slot[data-pick]");
 if(!slot||!r||m.locked||slEdit||!slot.dataset.pick)return;
 ev.preventDefault();ev.stopPropagation();slChooseItem(slot.dataset.pick);
});
n.events?.on?.("rc6:loadout",ev=>{
 if(R&&m.touch&&ev?.slots)m.thumbSlots({slots:ev.slots,current:n.weapon?.current,pending:n.weapon?.pending})
});
m.thumbSlots=function(w){
 if(!R||!m.touch||!w?.slots)return;
 const chosen=w.pending||w.current;
 for(let j=0;j<R.slots.length;j++){
  const ref=R.slots[j];
  let rec=w.slots[j];
  if(rec?.id!==ref.id)rec=w.slots.find(s0=>s0.id===ref.id);
  if(!rec){if(!ref.b.hidden)ref.b.hidden=true;continue}
  const on=chosen===ref.id,busy=on&&!!w.pending,am=Math.max(0,rec.ammo|0),rs=rec.reserve===Infinity?"∞":String(Math.max(0,rec.reserve|0));
  const title=rc6HudTitle(rec),code=rec.short||"";
  if(!ref.bound||ref.art!==rec.art||ref.optic!==rec.optic||ref.type!==rec.type||ref.name!==title||ref.code!==code){
    ref.bound=true;ref.art=rec.art;ref.optic=rec.optic;ref.type=rec.type;ref.name=title;ref.code=code;
    ref.b.dataset.art=rec.art||"";ref.b.dataset.code=code;
    ref.b.querySelector("span").textContent=code||title;
    ref.b.querySelector("img").src=rc6HudIcon(rec);
    ref.b.title=title+" · "+ref.b.dataset.shortcut;
    ref.amt=-1;
  }
  if(ref.amt===am&&ref.sum===rs&&ref.on===on&&ref.busy===busy&&!ref.b.hidden)continue;
  ref.b.classList.toggle("rc6-wide",String(am).length+rs.length>5);
  ref.b.hidden=false;ref.amt=am;ref.sum=rs;ref.on=on;ref.busy=busy;
  ref.mag.textContent=String(am);ref.reserve.textContent="/"+rs;
  ref.b.classList.toggle("on",on);ref.b.classList.toggle("switching",busy);ref.b.classList.toggle("empty",am===0);
  ref.b.setAttribute("aria-pressed",String(on));
  ref.b.setAttribute("aria-label",ref.name+(busy?"，切换中":on?"，当前使用":"")+" "+am+" / "+rs);
 }
};
// Each fire button retains its own contact until up or cancellation.
// Use one input stream per contact, including browsers that emit both event families.
const slFireContacts=new Map();
function slClearFire(){
 const old=[...slFireContacts.values()];
 slFireContacts.clear();m.dragLook=false;
 for(const p of old){
  p.node.classList.remove("active");
  if(p.kind==="pointer")try{p.node.releasePointerCapture(p.token)}catch(_){}
 }
 v("touch","fire",false)
}
function slBindFire(id,node){
 const opts={passive:false},outside={passive:false,capture:true};
 function consume(ev){if(ev.cancelable!==false)ev.preventDefault();ev.stopPropagation()}
 function start(kind,token,pt){
  if(slFireContacts.has(id)||!r||slEdit||document.hidden)return;
  if(!Number.isFinite(pt.clientX)||!Number.isFinite(pt.clientY))return;
  slFireContacts.set(id,{kind,token,node,x:pt.clientX,y:pt.clientY});
  z=performance.now();d("touch");node.classList.add("active");slHap(10);
  v("touch","fire",true)
 }
 function move(p,pt){
  if(!r||slEdit||!Number.isFinite(pt.clientX)||!Number.isFinite(pt.clientY))return;
  let dx=pt.clientX-p.x,dy=pt.clientY-p.y;
  p.x=pt.clientX;p.y=pt.clientY;
  if(dx||dy)G(dx,dy)
 }
 function finish(cancelled=false){
  slFireContacts.delete(id);node.classList.remove("active");
  v("touch","fire",slFireContacts.size>0);
  if(cancelled&&!i.has("fire"))s.delete("fire")
 }
 function pointer(ev){
  const p=slFireContacts.get(id);
  if(!p||p.kind!=="pointer"||p.token!==ev.pointerId)return;
  if(ev.type==="pointermove"){
   if(ev.pointerType==="mouse"&&ev.buttons===0){finish();return}
   move(p,ev)
  }else finish(ev.type!=="pointerup");
  consume(ev)
 }
 node.addEventListener("pointerdown",ev=>{
  if(slEdit||!r||ev.button>0)return;
  consume(ev);
  if(slFireContacts.has(id))return;
  start("pointer",ev.pointerId,ev);
  try{node.setPointerCapture(ev.pointerId)}catch(_){}
 },opts);
 for(const type of ["pointermove","pointerup","pointercancel"]){
  node.addEventListener(type,pointer,opts);
  // A web view may decline capture. Keep ownership even outside the button.
  addEventListener(type,ev=>{if(ev.target!==node)pointer(ev)},outside)
 }
 node.addEventListener("lostpointercapture",pointer,opts);
 node.addEventListener("touchstart",ev=>{
  if(slEdit||!r)return;
  consume(ev);
  const pt=ev.changedTouches[0];if(pt)start("touch",pt.identifier,pt)
 },opts);
 const touch=ev=>{
  if(slEdit)return;
  const p=slFireContacts.get(id);
  if(!p||p.kind!=="touch")return;
  for(const pt of ev.changedTouches)if(pt.identifier===p.token){
   if(ev.type==="touchmove")move(p,pt);
   else finish(ev.type==="touchcancel");
   consume(ev);break
  }
 };
 for(const type of ["touchmove","touchend","touchcancel"])node.addEventListener(type,touch,opts);
 node.addEventListener("contextmenu",ev=>ev.preventDefault());
 node.addEventListener("dragstart",ev=>ev.preventDefault())
}

// One owner per gesture. Pointer and legacy touch events often arrive together.
function slMountOrbKeys(ui){
 const phase=ui.btn.phase=si("button","t-btn t-phase");
 phase.type="button";phase.dataset.a="phase";
 phase.innerHTML=slPadSvg("phase")+"<span>榴弹</span><b>3</b>";
 ui.root.appendChild(phase);
 const launch=ui.btn.toss,picker=ui.btn.kits,pop=si("div","sl-orb-palette");
 pop.hidden=true;pop.setAttribute("role","group");pop.setAttribute("aria-label","选择投掷物");
 ui.root.appendChild(pop);
 let finger=null,lastPress=-1e4,shown="",menu=false;
 const ctrl=()=>n.game?.orbs,can=()=>!!(r&&!slEdit&&!document.hidden&&n.player?.alive&&n.game?.state==="playing");
 const consume=ev=>{if(ev.cancelable!==false)ev.preventDefault();ev.stopPropagation()};
 const opts={passive:false};
 const plates=[];
 function edge(b,fn){
   let pointerTime=-1e4,pressedAt=-1e4;
   const on=ev=>{
     if(slEdit||!r||ev.button>0)return;
     consume(ev);const now=performance.now();
     if(ev.type==="touchstart"&&now-pointerTime<300||ev.type==="click"&&now-pressedAt<760)return;
     if(!can())return;
     if(ev.type==="pointerdown")pointerTime=now;
     if(ev.type!=="click")pressedAt=now;
     z=now;d("touch");fn()
   };
   for(const e0 of ["pointerdown","touchstart","click"])b.addEventListener(e0,on,opts);
   b.addEventListener("contextmenu",ev=>ev.preventDefault())
 }
 function close(){menu=false;pop.hidden=true;picker.setAttribute("aria-expanded","false")}
 function flip(){
   const api=ctrl();if(!api)return;
   if(api.aiming){api.cancel();finger=null;close();sync();return}
   if(menu){close();return}
   menu=true;pop.hidden=false;picker.setAttribute("aria-expanded","true");sync();slHap(6)
 }
 for(const [j,spec] of slOrbList.entries()){
   const b=si("button","sl-orb-option");
   b.type="button";b.dataset.kit=spec.id;
   b.style.setProperty("--orb",spec.tint);
   b.innerHTML=slPadSvg(spec.icon)+"<strong>"+spec.name+"</strong><span>"+spec.hint+"</span><b>2</b>";
   pop.appendChild(b);plates.push({b,q:b.querySelector("b")});
   edge(b,()=>{if(!menu)return;const api=ctrl();if(api?.select(j)){close();slHap(7)}sync()})
 }
 edge(picker,flip);
 edge(phase,()=>{
   if(!ctrl()?.phase)return;
   close();v("touch","phase",true);v("touch","phase",false)
 });
 function sync(){
   let api=ctrl(),j=api?.selected??0,stock=api?.stock||[2,2,2,2,2],spec=slOrbList[j];
   const aim=!!api?.aiming,cancel=!!api?.aborting,cd=api?.cooldown>0;
   const sig=[j,aim,cancel,cd,...stock,api?.phase,api?.charges,api?.recover>0].join('/');
   if(sig===shown)return;shown=sig;
   phase.hidden=!api?.phase;
   phase.querySelector("b").textContent=String(api?.charges??3);
   phase.setAttribute("aria-label","相位榴弹，剩余"+(api?.charges??3)+"枚");
   phase.classList.toggle("cool",!!api&&(api.recover>0||!api.charges));
   launch.style.setProperty("--orb",spec.tint);
   launch.innerHTML=slPadSvg(spec.icon)+"<span>"+spec.name+"</span><b>"+stock[j]+"</b>";
   launch.setAttribute("aria-label","投掷"+spec.name+"球，剩余"+stock[j]+"个");
   launch.classList.toggle("active",aim);launch.classList.toggle("cool",cd||!stock[j]);
   picker.innerHTML=slPadSvg(aim?"stop":"kits")+"<span>"+(aim?"取消":"选择")+"</span>";
   picker.setAttribute("aria-label",aim?"取消投掷":"选择投掷物");
   picker.classList.toggle('sl-cancel',aim);picker.classList.toggle('sl-over',cancel);
   plates.forEach(({b,q},k)=>{
      b.setAttribute("aria-pressed",String(k===j));
      b.setAttribute("aria-disabled",String(!stock[k]));
      b.setAttribute("aria-label",slOrbList[k].name+"球，"+stock[k]+"个");
      q.textContent=stock[k]+"";
   })
 }
 function begin(kind,token,pt){
   if(!can()||finger||!pt||!Number.isFinite(pt.clientX+pt.clientY))return;
   close();z=performance.now();d("touch");
   const api=ctrl();if(!api)return;
   if(!api.begin("touch")){if(!api.stock[api.selected])flip();return}
   finger={kind,token,x:pt.clientX,y:pt.clientY};slHap(9);sync()
 }
 function apply(pt){
   const api=ctrl(),b=slPad?.keys.kits,f0=finger;
   if(!f0||!b||!api?.aiming||!Number.isFinite(pt.clientX+pt.clientY))return;
   const over=Math.hypot(pt.clientX-b.x,pt.clientY-b.y)<b.w*.61;
   if(!over&&!api.aborting)G(pt.clientX-f0.x,pt.clientY-f0.y);
   f0.x=pt.clientX;f0.y=pt.clientY;
   if(over!==api.aborting){api.aborting=over;if(over)slHap(10);sync()}
 }
 function finish(lost){
   if(!finger)return;
   finger=null;const api=ctrl();
   if(!api)return;
   if(lost||!can()||api.aborting)api.cancel();else api.release("touch");
   sync()
 }
 function pointer(ev){
   if(finger?.kind!=="pointer"||ev.pointerId!==finger.token)return;
   consume(ev);
   if(ev.type==="pointermove"&&!(ev.pointerType==="mouse"&&ev.buttons===0)){apply(ev);return}
   if(ev.type==="pointerup")apply(ev);
   finish(ev.type!=="pointerup")
 }
 launch.addEventListener("pointerdown",ev=>{
   if(slEdit||!r||ev.button>0)return;
   consume(ev);lastPress=performance.now();begin("pointer",ev.pointerId,ev);
   if(finger?.kind==="pointer")try{launch.setPointerCapture(ev.pointerId)}catch(_){}
 },opts);
 for(let name of ["pointermove","pointerup","pointercancel"]){
   launch.addEventListener(name,pointer,opts);
   addEventListener(name,ev=>{if(ev.target!==launch)pointer(ev)},{passive:false,capture:true})
 }
 launch.addEventListener("lostpointercapture",pointer,opts);
 launch.addEventListener("touchstart",ev=>{
   if(slEdit||!r)return;
   consume(ev);
   if(finger||performance.now()-lastPress<140)return;
   let p=ev.changedTouches[0];if(p)begin("touch",p.identifier,p)
 },opts);
 for(const name of ["touchmove","touchend","touchcancel"])launch.addEventListener(name,ev=>{
   if(slEdit)return;consume(ev);
   if(finger?.kind!=="touch")return;
   for(const pt of ev.changedTouches)if(pt.identifier===finger.token){
     if(name!=="touchcancel")apply(pt);
     if(name!=="touchmove")finish(name!=="touchend");
     break
   }
 },opts);
 launch.addEventListener("contextmenu",ev=>ev.preventDefault());
 launch.addEventListener("click",ev=>{
   if(slEdit||!r||ev.detail!==0||performance.now()-lastPress<650)return;
   if(can()&&ctrl()?.begin("touch"))ctrl().release("touch")
 });
 function outside(ev){
   if(!menu||slEdit)return;
   if(ev.target?.closest?.(".sl-orb-palette,.t-kits"))return;
   close()
 }
 addEventListener("pointerdown",outside,true);addEventListener("touchstart",outside,true);
 function cancelAll(){finger=null;close();ctrl()?.cancel();sync()}
 m.orbUI={sync,close,cancelAll};
 addEventListener("resize",cancelAll);addEventListener("orientationchange",cancelAll);
 sync()
}

// A single finger owns boarding. Never inject a generic interact/alternate
// press: the target can become cargo, a casualty or the exit before release.
let slBoard=null;
const slDriveMs=550;
function slCancelBoard(){
 if(!slBoard)return;
 slBoard=null;slOwner.delete("interact");
 R.btn.interact.classList.remove("active")
}
function slBoardInside(pt){
 const b=slBoard.rect;
 return pt.clientX>=b.left-6&&pt.clientX<=b.right+6&&pt.clientY>=b.top-6&&pt.clientY<=b.bottom+6
}
function slBoardGesture(me){
 if(!slBoard)return;
 if(!r||slEdit||document.hidden||me!==slBoard.me)return slCancelBoard();
 const age=slBoard.elapsed??(performance.now()-slBoard.start);
 if(slBoard.elapsed==null&&age<slDriveMs)return;
 slCancelBoard();
 if(age>=slDriveMs){slHap(18);return "drive"}
 // A nearly completed hold is a cancelled drive, never a passenger tap.
 if(age<360)return "ride"
}
function slButtons(Te){
 for(let id in Te.btn){
  if(id==="stick"||id==="phase"||id==="toss"||id==="kits")continue;
  let b=Te.btn[id];
  if(id==="fire"||id==="fireL"){slBindFire(id,b);continue}
  b.addEventListener("touchstart",ev=>{
   ev.preventDefault();ev.stopPropagation();
   let pt=ev.changedTouches[0];
   if(!r||slEdit||!pt||slOwner.has(id)||id==="interact"&&slBoard)return;
   z=performance.now();d("touch");slOwner.set(id,pt.identifier);slHap(7);
   if(id==="gyro"){slToggleGyro(b);return}
   if(id==="ads"){
    W=slHold||!W;
    if(W)slStopRun();
    b.classList.toggle("active",W);
    slAdsId=pt.identifier;slAdsX=pt.clientX;slAdsY=pt.clientY;return
   }
   if(id==="crouch"){
    slCrouch=!slCrouch;if(slCrouch)slStopRun();
    b.classList.toggle("active",slCrouch);return
   }
   b.classList.add("active");
   if(id==="interact"&&b.classList.contains("board")){
    slBoard={me:n.squad.active,start:performance.now(),stamp:ev.timeStamp,rect:b.getBoundingClientRect()};
    return
   }
   v("touch",id,true)
  },{passive:false});
  const release=ev=>{
   ev.preventDefault();ev.stopPropagation();
   if(!slOwner.has(id))return;
   for(let pt of ev.changedTouches){
    if(slOwner.get(id)!==pt.identifier)continue;
    slOwner.delete(id);
    if(id==="gyro"||id==="crouch")return;
    if(id==="ads"){slAdsId=-1;if(slHold||ev.type==="touchcancel"){W=false;b.classList.remove("active")}return}
    b.classList.remove("active");
    if(id==="interact"&&slBoard){
     if(ev.type==="touchcancel"||!slBoardInside(pt))slCancelBoard();
     else slBoard.elapsed=ev.timeStamp-slBoard.stamp;
     return
    }
    v("touch",id,false)
   }
  };
  b.addEventListener("touchend",release,{passive:false});
  b.addEventListener("touchcancel",release,{passive:false});
  b.addEventListener("touchmove",ev=>{
   ev.preventDefault();ev.stopPropagation();if(!r||slEdit)return;
   for(let pt of ev.changedTouches){
    if(id==="interact"&&slBoard&&pt.identifier===slOwner.get(id)&&!slBoardInside(pt))slCancelBoard();
    if(id==="ads"&&pt.identifier===slAdsId){G(pt.clientX-slAdsX,pt.clientY-slAdsY);slAdsX=pt.clientX;slAdsY=pt.clientY}
   }
  },{passive:false});
  b.addEventListener("contextmenu",ev=>ev.preventDefault());
 }
}

function J(){   let ne=document.createElement("div");   ne.className="touch";   ne.innerHTML='<div class="t-stick-hint"></div><div class="t-stick"><i class="t-ring"></i><i class="t-nub"></i><div class="t-sprint-tag">上推疾跑</div></div><button class="t-sprint-pill" type="button">疾跑锁定中 · 点击解除</button><button class="t-btn t-fire" data-a="fire" aria-label="开火，按住滑动调整准星"><span>开火</span></button><button class="t-btn t-fire-l" data-a="fireL" aria-label="副开火，按住滑动调整准星"><span>开火</span></button><button class="t-btn t-ads" data-a="ads" aria-label="开镜"><span>开镜</span></button><button class="t-btn t-crouch" data-a="crouch" aria-label="蹲下"><span>蹲</span></button><button class="t-btn t-jump" data-a="jump" aria-label="跳跃"><span>跳</span></button><button class="t-btn t-reload" data-a="reload" aria-label="换弹"><span>换弹</span></button><button class="t-btn t-interact" data-a="interact" aria-label="切断中继"><span>长按切断</span></button><button class="t-btn t-toss" data-a="toss" aria-label="投掷"></button><button class="t-btn t-kits" data-a="kits" aria-label="选择投掷物"></button><button class="t-btn t-gyro" data-a="gyro" aria-label="陀螺仪"><span>陀螺仪</span></button><button class="t-btn t-pause" data-a="pause" aria-label="暂停"><span>II</span></button><div class="t-edit-bar"><span>拖动调整</span><button type="button" data-e="reset">复位</button><button type="button" data-e="done">完成</button></div>';   t.appendChild(ne);   let ye=Re=>ne.querySelector(Re);   let Te={
      root:ne,hint:ye(".t-stick-hint"),stick:ye(".t-stick"),nub:ye(".t-nub"),sprintTag:ye(".t-sprint-tag"),sprintPill:ye(".t-sprint-pill"),btn:{
        fire:ye(".t-fire"),fireL:ye(".t-fire-l"),ads:ye(".t-ads"),crouch:ye(".t-crouch"),reload:ye(".t-reload"),jump:ye(".t-jump"),interact:ye(".t-interact"),gyro:ye(".t-gyro"),pause:ye(".t-pause"),toss:ye(".t-toss"),kits:ye(".t-kits")
      }
    };   slMount(Te);
    slButtons(Te);
    return Te; } function G(ne,ye){
 if(!Number.isFinite(ne)||!Number.isFinite(ye)||(!ne&&!ye))return;
 const dist=Math.hypot(ne,ye),held=slFireContacts.size>0;
 // An identical drag covers an identical angle at any touch sampling rate.
 const gain=held?1:(.78+Math.min(1.08,Math.pow(dist/16,1.25)))*(W?(m.adsScale||.62):1)*(m.assist||1);
 const sc=dE*gain*m.sensitivity*(m.touchSens||1);
 m.look.dx+=ne*sc;m.look.dy+=ye*sc*(m.invertY?-1:1);
 if(held)m.dragLook=true
} function te(){
    m.touch||(m.touch=!0,S(),R||(R=J()),slApplyLayout(slCur),R.root.classList.toggle("on",r),document.documentElement.classList.add("is-touch"),x("touch"),d("touch"))
  } function oe(cancel=false){
 I=-1;k=C=0;
 if(cancel)slStopRun();
 if(slSprintReady&&!W&&!slCrouch){
  slSprintLock=true;
  if(R)R.sprintPill.classList.add("on")
 }
 slSprintReady=false;
 if(R){R.root.classList.remove("moving");R.stick.classList.remove("on");R.hint.classList.remove("hide");R.sprintTag.classList.remove("locked")}
}
function slMove(pt){
 const dist=slPad?slPad.joyDist:x1;
 const dx=pt.clientX-L,dy=pt.clientY-U,rad=Math.hypot(dx,dy);
 const lock=!n.squad?.seated&&!W&&!slCrouch&&dy<-dist*1.55&&Math.abs(dx)<dist*.86;
 if(lock!==slSprintReady){
  if(lock)slHap(12);
  slSprintReady=lock;
  if(R){R.sprintTag.classList.toggle("locked",lock);R.sprintTag.querySelector("span").textContent=lock?"松手锁定":"上推锁定"}
 }
 const mag=Math.min(1,Math.max(0,(rad/dist-.065)/.935));
 k=dx/(rad||1)*mag;C=-dy/(rad||1)*mag;
 if(R)R.nub.style.transform="translate3d("+(k*dist).toFixed(1)+"px,"+(-C*dist).toFixed(1)+"px,0)"
}
// A touch can also produce mouse events on release. Switch back only on a
// mouse press, never on hover, and leave active fingers and the editor alone.
let slFingers=0;
const slCapture={passive:true,capture:true};
function slInputOverlay(){return slEdit||n.btRoom||n.studio?.active}
addEventListener("touchstart",ev=>{
 slFingers=ev.touches.length;z=performance.now();
 if(!slInputOverlay())te()
},slCapture);
for(const type of ["touchend","touchcancel"])addEventListener(type,ev=>{
 slFingers=ev.touches.length;z=performance.now()
},slCapture);
addEventListener(window.PointerEvent?"pointerdown":"mousedown",ev=>{
 if(!m.touch||slFingers||slInputOverlay()||r&&ev.target!==e)return;
 if(ev.isTrusted===false||ev.sourceCapabilities?.firesTouchEvents)return;
 if(ev.type==="pointerdown"?ev.pointerType!=="mouse":performance.now()-z<800)return;
 for(const action of o.touch)v("touch",action,false);
 slNoTouch();m.touch=false;_=false;
 R.root.classList.remove("on");document.documentElement.classList.remove("is-touch");
 x("lock");d("kbm")
},slCapture);
e.addEventListener("touchstart",ev=>{
 ev.preventDefault();if(!r||slEdit)return;
 d("touch");
 for(let pt of ev.changedTouches){
  let joy=slPad&&slPad.keys.stick;
  let inside=joy&&Math.hypot(pt.clientX-joy.x,pt.clientY-joy.y)<joy.w*.72;
  if(inside||(!slFixed&&slZone(pt.clientX)&&pt.clientY>innerHeight*.29)){
   if(I!==-1)continue;
   slStopRun();I=pt.identifier;k=C=0;
   L=slFixed&&joy?joy.x:pt.clientX;U=slFixed&&joy?joy.y:pt.clientY;
   if(R){
    R.root.classList.add("moving");
    R.stick.style.transform="translate3d("+L+"px,"+U+"px,0)";
    R.nub.style.transform="translate3d(0,0,0)";R.stick.classList.add("on");R.hint.classList.add("hide");
    R.sprintTag.querySelector("span").textContent="上推锁定";
   }
   if(slFixed)slMove(pt)
  }else if(A<0){A=pt.identifier;F=pt.clientX;H=pt.clientY}
 }
},{passive:false});
e.addEventListener("touchmove",ev=>{
 ev.preventDefault();if(!r||slEdit)return;
 for(let pt of ev.changedTouches){
  if(pt.identifier===I)slMove(pt);
  else if(pt.identifier===A){G(pt.clientX-F,pt.clientY-H);F=pt.clientX;H=pt.clientY}
 }
},{passive:false});
let ee=ev=>{
 for(let pt of ev.changedTouches){
  if(pt.identifier===I)oe(ev.type==="touchcancel");
  else if(pt.identifier===A)A=-1
 }
};
e.addEventListener("touchend",ee,{passive:false});
e.addEventListener("touchcancel",ee,{passive:false});
/* ==== mobile operation pack (added) ==== */
let slLefty=!1,slEdit=!1,slCur=null,slDrag=null,slWake=null;
function slZone(X){let xx=slPad?(X-slPad.safe.L)/slPad.safe.uw:X/innerWidth;return slLefty?xx>.565:xx<.435}
function slApplyLayout(layout){
 slCancelBoard();
 slCur=layout||null;
 if(!R)return;
 const doc=document.documentElement,Wd=innerWidth,Ht=innerHeight;
 let safe={};
 try{let cs=getComputedStyle(R.probe);safe={left:parseFloat(cs.paddingLeft)||0,right:parseFloat(cs.paddingRight)||0,bottom:parseFloat(cs.paddingBottom)||0,top:parseFloat(cs.paddingTop)||0}}catch(_){}
 const grid=slPad=slThumbLayout(Wd,Ht,safe,{lefty:slLefty,size:doc.dataset.touchSize||"md",grip:slGrip},slCur);
 const px=v=>Math.round(v*100)/100+"px",prop=(k,v)=>doc.style.setProperty("--tp-"+k,px(v));
 doc.dataset.slcustom=slCur?"1":"0";doc.dataset.grip=slGrip;
 let place=(node,b)=>{
  let st=node.style;
  st.setProperty("--pad-x",px(b.x-b.w*.5));st.setProperty("--pad-y",px(b.y-b.h*.5));
  st.setProperty("--pad-w",px(b.w));st.setProperty("--pad-h",px(b.h));
 };
 for(let id in R.btn)place(R.btn[id],grid.keys[id]);
 const card=grid.board;
 prop("board-x",card.x-card.w/2);prop("board-y",card.y-card.h/2);
 prop("board-w",card.w);prop("board-h",card.h);
 const gap=Math.abs(card.x-grid.mid)-card.w/2;
 const shift=Math.max(0,Math.min(82*grid.u,105*grid.u-gap));
 prop("notice-x",grid.mid+(card.x>grid.mid?-shift:shift));
 prop("notice-w",Math.max(108*grid.u,2*(gap+shift-6*grid.u)));
 R.btn.interact.classList.toggle("compact",card.w<Math.max(89,92*grid.u));
 R.btn.interact.style.setProperty("--drive-ms",slDriveMs+"ms");
 place(R.cameraSlot,grid.camera);
 prop("camx",grid.camera.x-grid.camera.w/2);prop("camy",grid.camera.y-grid.camera.h/2);
 place(R.belt,grid.belt);place(R.run,grid.run);place(R.sprintPill,grid.run);place(R.root.querySelector(".t-edit-bar"),grid.edit);
 prop("u",grid.u);prop("mid",grid.mid);prop("base",Ht-grid.safe.uh-grid.safe.T);
 prop("top",grid.safe.T);prop("stick",grid.keys.stick.w);prop("dial",grid.radar.w);
 prop("mapx",grid.radar.x-grid.radar.w/2);prop("mapy",grid.radar.y-grid.radar.h/2);
 prop("objx",grid.obj.x-(slLefty?grid.obj.w:0));prop("objy",grid.obj.y);prop("objw",grid.obj.w);
 prop("bw",grid.belt.w);prop("bh",Ht-grid.belt.y+grid.belt.h/2);
 prop("tape",Math.min(grid.safe.uw*.29,300*grid.u));
 // Reuse the two idle controls while riding. Follow safe area insets,
 // left-handed play and moved buttons without covering the view or the belt.
 prop("speed-x",grid.run.x);prop("speed-y",grid.run.y);
 prop("ride-x",grid.keys.kits.x);prop("ride-y",grid.keys.kits.y);prop("ride-size",grid.keys.kits.w);
}
function slCanDrop(id){
 const b=slPad.keys[id],p=slPad;
 for(let k in p.keys){
  const a=p.keys[k];if(k!==id&&Math.hypot(a.x-b.x,a.y-b.y)<(a.w+b.w)*.5+2)return false
 }
 let reserved=[p.belt,p.edit,p.radar,p.camera,p.run];
 if(id==="stick"){
  for(let k in p.keys){
   let c=p.keys[k];
   if(k!=="stick"&&Math.hypot(Math.max(0,Math.abs(c.x-p.run.x)-p.run.w/2),Math.max(0,Math.abs(c.y-p.run.y)-p.run.h/2))<c.w*.5+1)return false
  }
  for(let a of reserved.slice(0,-1))if(Math.abs(a.x-p.run.x)<(a.w+p.run.w)/2&&Math.abs(a.y-p.run.y)<(a.h+p.run.h)/2)return false
 }
 for(let a of reserved){
  if(Math.hypot(Math.max(0,Math.abs(a.x-b.x)-a.w/2),Math.max(0,Math.abs(a.y-b.y)-a.h/2))<b.w*.5+1)return false
 }
 return true
}
function slBindEdit(){
 if(!R||R.root.__slBound)return;
 R.root.__slBound=true;
 const bar=R.root.querySelector(".t-edit-bar"),note=bar.querySelector("span");
 let armed=0,resetTimer;
 const resetButton=bar.querySelector('[data-e=reset]');
 function disarmReset(){
   clearTimeout(resetTimer);armed=0;
   resetButton.dataset.armed="false";resetButton.textContent="复位"
 }
 bar.disarmReset=disarmReset;
 let guard=ev=>{
  if(!slEdit||ev.target.closest&&ev.target.closest(".t-edit-bar"))return;
  ev.stopPropagation();ev.preventDefault()
 };
 for(let t0 of ["touchstart","touchmove","touchend","touchcancel"])R.root.addEventListener(t0,guard,{capture:true,passive:false});
 R.root.addEventListener("pointerdown",ev=>{
  if(!slEdit||slDrag)return;
  if(ev.target.closest?.(".t-btn"))disarmReset();
  let b=ev.target.closest&&ev.target.closest(".t-btn");
  if(!b||!R.root.contains(b)||!slPad.keys[b.dataset.a])return;
  ev.preventDefault();ev.stopPropagation();
  let q=slPad.keys[b.dataset.a];slDrag={b,id:ev.pointerId,x:q.x-ev.clientX,y:q.y-ev.clientY,start:slCur};
  b.classList.add("grab");try{b.setPointerCapture(ev.pointerId)}catch(_){}
 },{passive:false});
 R.root.addEventListener("pointermove",ev=>{
  if(!slEdit||!slDrag||ev.pointerId!==slDrag.id)return;
  ev.preventDefault();
  let id=slDrag.b.dataset.a,layout={...slCur};
  layout[id]={x:(ev.clientX+slDrag.x)/innerWidth,y:(ev.clientY+slDrag.y)/innerHeight};
  slApplyLayout(layout);
  let ok=slCanDrop(id);slDrag.b.classList.toggle("overlap",!ok);
  note.textContent=ok?"松手放置":"位置重叠";
 },{passive:false});
 function finish(ev){
  if(!slDrag||ev.pointerId!==slDrag.id)return;
  let drag=slDrag,id=drag.b.dataset.a;
  slDrag=null;drag.b.classList.remove("grab","overlap");
  let ok=ev.type==="pointerup"&&slCanDrop(id);
  if(!ok||drag.start===slCur)slApplyLayout(drag.start);
  else{
   let p0=slPad.keys[id];slCur[id]={x:p0.x/innerWidth,y:p0.y/innerHeight};
   window.__sl.onLayoutSave?.(slCur)
  }
  note.textContent=ok?"拖动调整":"已回原位"
 }
 for(let t0 of ["pointerup","pointercancel","lostpointercapture"])R.root.addEventListener(t0,finish);
 bar.addEventListener("click",ev=>{
  let b=ev.target.closest&&ev.target.closest("button");
  if(!b||slDrag)return;
  if(b.dataset.e==="reset"){
   if(performance.now()>=armed){
    armed=performance.now()+3000;
    resetButton.dataset.armed="true";resetButton.textContent="确认复位";
    resetTimer=setTimeout(disarmReset,3000);return
   }
   disarmReset();slApplyLayout(null);window.__sl.onLayoutSave?.(null);note.textContent="已复位"
  }
  else if(b.dataset.e==="done"){slSetEdit(false);window.__sl.onEditDone?.()}
 })
}
function slSetEdit(on){
 if(!on&&slDrag){
  slDrag.b.classList.remove("grab","overlap");
  slApplyLayout(slDrag.start);
  slDrag=null;
 }
 slEdit=!!on;if(slEdit){m.orbUI?.cancelAll?.();slClearFire();if(!R)R=J()}if(!R)return;
 slBindEdit();R.root.querySelector(".t-edit-bar").disarmReset?.();R.root.classList.toggle("edit",slEdit);
 document.documentElement.dataset.touchEdit=slEdit?"1":"0";
 if(slEdit){slApplyLayout(slCur);R.root.querySelector(".t-edit-bar").querySelector("span").textContent="拖动调整"}
}
function slSetLefty(on){slLefty=!!on;document.documentElement.dataset.lefty=slLefty?"1":"0";slApplyLayout(slCur)}
function slSetPad(data){
 slFixed=data.stickMode==="fixed";slHold=data.adsMode==="hold";slGrip=data.grip==="claw"?"claw":"duo";
 let custom=data.manual===false?null:data.layout;
 if(custom&&typeof data.customLefty==="boolean"&&data.customLefty!==slLefty){
  let projected={};
  for(let name in custom)projected[name]={x:1-custom[name].x,y:custom[name].y};
  custom=projected
 }
 slApplyLayout(custom)
}
function slWakeUp(){
    try{
      if(slWake||!navigator.wakeLock||document.hidden)return;
      navigator.wakeLock.request("screen").then(function(w){
        slWake=w;
        try{
          w.addEventListener("release",function(){
            slWake=null
          })
        }catch(e2){}
      }).catch(function(){})
    }catch(err){}
  }
function slWakeDown(){try{if(slWake){slWake.release();slWake=null}}catch(err){slWake=null}}
setInterval(function(){try{if(r&&!document.hidden)slWakeUp();else if(slWake)slWakeDown()}catch(err){}},900);
document.addEventListener("visibilitychange",function(){try{if(document.hidden){slFingers=0;y();slWakeDown()}else if(r)slWakeUp()}catch(err){}});
addEventListener("resize",function(){try{if(R)slApplyLayout(slCur)}catch(err){}});
addEventListener("orientationchange",function(){try{if(R)slApplyLayout(slCur)}catch(err){}});
try{
    window.__sl={
      isTouch:function(){
        return!!m.touch
      },setPad:slSetPad,setLefty:slSetLefty,setEdit:slSetEdit,setLayout:function(L){
        slApplyLayout(L)
      },setTouchSens:function(v2){
        m.touchSens=+v2||1
      },setGyroSens:function(v2){
        m.gyroSens=+v2||1
      },lockLandscape:function(){n.display?.landscape()},state:function(){
        return{
          grip:slGrip,fixed:slFixed,hold:slHold,lefty:slLefty,edit:slEdit,rotate:!!n.display?.blocked,layout:slCur,wake:!!slWake,touchSens:m.touchSens||1,gyroSens:m.gyroSens||1,touch:!!m.touch,running:!!r
        }
      }
    }
  }catch(err){}
let le={
    jump:[0],crouch:[1],swap:[3],melee:[11],orbNext:[12],orbPrev:[13],orbThrow:[5],ads:[6],fire:[7],pause:[9],weapon1:[14],weapon2:[15]
  },xe={
    0:"accept",1:"back",9:"start",12:"up",13:"down",14:"left",15:"right"
  },j=typeof navigator<"u"&&!!navigator.getGamepads,O=0,q=0,ue=null,de=0,$=!1,se="",fe=new Uint8Array(20),me=0,ge=0,ce=0,P=(ne,ye=.14)=>{
    let Te=Math.abs(ne);
    return Te<ye?0:Math.sign(ne)*(Te-ye)/(1-ye)
  },D=ne=>!!ne&&(ne.pressed||ne.value>.35);
  addEventListener("gamepadconnected",ne=>{
    j=!0,m.padName=ne.gamepad&&ne.gamepad.id||"gamepad",n.events.emit("input:pad",{
      connected:!0,name:m.padName
    })
  }),addEventListener("gamepaddisconnected",()=>{
    n.game?.orbs?.cancel();
    n.events.emit("input:pad",{
      connected:!1
    })
  });
  function B(){
    let ne;
    try{
      ne=navigator.getGamepads()
    }catch{
      return j=!1,null
    }
    let ye=null;
    for(let Te=0;
    ne&&Te<ne.length;
    Te++){
      let Re=ne[Te];
      if(!(!Re||!Re.connected||Re.buttons.length<10||Re.axes.length<4)){
        if(Re.mapping==="standard")return Re;
        ye||(ye=Re)
      }
    }
    return ye
  }
  let lbAction="";
  function X(){
    lbAction="";m.gamepad=!1,ue=null,$=!1,se="",fe.fill(0);
    slBlocked.pad.clear();
    for(let ne of[...o.pad])v("pad",ne,!1);
    n.squad?.cancel();m.device==="pad"&&d("kbm")
  }
  function re(ne){
    if(O=q=0,h.clear(),!j)return;
    let ye=B();
    if(!ye){
      m.gamepad&&X();
      return
    }
    ue=ye,m.gamepad=!0;
    let Te=P(ye.axes[0]||0),Re=P(ye.axes[1]||0),Ue=P(ye.axes[2]||0),Ve=P(ye.axes[3]||0),ze=!!(Te||Re||Ue||Ve);
    if(waitSticks){
      if(!ze)waitSticks=false;
      else Te=Re=Ue=Ve=0
    }
    if(O=Te,q=-Re,r){
      let _e=Math.min(1,Math.hypot(Ue,Ve));
      de=_e>.92?Math.min(1,de+ne/Cz):Math.max(0,de-ne*6);
      let Ne=_e>0?(.25*_e+.75*_e*_e*_e)/_e:0,ke=Az*(1+(Rz-1)*de)*Ne*m.assist*m.sensitivity*ne;
      m.look.dx+=Ue*ke,m.look.dy+=Ve*ke*.62*(m.invertY?-1:1),D(ye.buttons[10])&&($=!0),q<.55&&($=!1)
    }else $=!1;
    for(let _e=0;
    _e<ye.buttons.length&&_e<20;
    _e++){
      let Ne=D(ye.buttons[_e])?1:0;
      Ne&&!fe[_e]&&(ze=!0,!r&&xe[_e]&&h.add(xe[_e])),fe[_e]=Ne
    }
    const viewButton=ye.mapping==="standard"&&D(ye.buttons[8]);
    if(n.squad?.enabled&&r&&n.squad.members.length>1){
      n.squad.pad(Ue,Ve,viewButton,ne)
    }else v("pad","shoulder",viewButton);
    v("pad","alternate",n.squad?.enabled&&r&&D(ye.buttons[11]));
    let Ge=D(ye.buttons[2]);
    // X is always the exit / parking interaction while seated. The unused
    // crouch button keeps reload available without interrupting a ride.
    const mounted=!!n.squad?.seated;
    if(Ge&&!se)se=p||mounted?"interact":"reload";
    v("pad","interact",Ge&&se==="interact");
    v("pad","reload",Ge&&se==="reload"||mounted&&D(ye.buttons[1]));
    if(!Ge)se="";
    // Bind LB once per press. Changing slots while it is held must not
    // start the other action on the next frame.
    if(!D(ye.buttons[4]))lbAction="";
    else if(!lbAction)lbAction=n.game?.orbs?.phase?"phase":"crouch";
    v("pad","phase",lbAction==="phase");
    for(let _e in le){
      if(mounted&&_e==="crouch"){v("pad","crouch",false);continue}
      if(_e==="melee"&&n.squad?.hasAlternate){v("pad","melee",false);continue}
      let Ne=le[_e],ke=_e==="crouch"&&lbAction==="crouch";
      for(let je=0;
      je<Ne.length;
      je++)D(ye.buttons[Ne[je]])&&(ke=!0);
      v("pad",_e,ke)
    }
    if(v("pad","sprint",$),!r){
      let _e=Math.abs(Re)>.6?Math.sign(Re):0,Ne=performance.now();
      _e!==me?(me=_e,ge=Ne+380,_e&&h.add(_e<0?"up":"down")):_e&&Ne>ge&&(ge=Ne+170,h.add(_e<0?"up":"down"));
      let ke=Math.abs(Te)>.6?Math.sign(Te):0;
      ke!==ce&&(ce=ke,ke&&h.add(ke<0?"left":"right"))
    }
    ze&&d("pad")
  }
  function Y(ne=.5,ye=.5,Te=80){
    if(!(m.device!=="pad"||!ue))try{
      let Re=ue.vibrationActuator;
      if(Re&&Re.playEffect){
        let Ue=Re.playEffect("dual-rumble",{
          startDelay:0,duration:Te,strongMagnitude:Math.min(1,ne),weakMagnitude:Math.min(1,ye)
        });
        Ue&&Ue.catch&&Ue.catch(()=>{})
      }
    }catch{}
  }
  let brakeLabel=false;
  function he(ne){
    if(R){
      const driving=!slEdit&&n.squad?.active?.seat===0;
      if(driving!==brakeLabel){
        brakeLabel=driving;
        R.btn.jump.setAttribute("aria-label",driving?"制动":"跳跃");
      }
    }
    if(re(ne),l&&performance.now()-l>1200&&!m.locked&&T(),r&&_&&!m.locked&&!m.touch&&m.device==="kbm"&&(m.mode==="drag"||l===0)){
      let Ue=E<.12?-(.12-E)/.12:E>.88?(E-.88)/.12:0,Ve=M<.1?-(.1-M)/.1:M>.9?(M-.9)/.1:0;
      m.look.dx+=Ue*2.4*ne*m.sensitivity,m.look.dy+=Ve*1.2*ne*m.sensitivity*(m.invertY?-1:1)
    }
    let ye=0,Te=0,Re=!1;
    if(r){
      ye=(i.has("right")?1:0)-(i.has("left")?1:0),Te=(i.has("forward")?1:0)-(i.has("back")?1:0),Re=i.has("sprint"),I>=0?(ye+=k,Te+=C,!W&&!slCrouch&&Math.hypot(k,C)>.86&&C>.72&&(Re=!0)):slSprintLock&&!W&&!slCrouch&&(Te+=1,Re=!0),ye+=O,Te+=q;
      let Ue=Math.hypot(ye,Te);
      Ue>1&&(ye/=Ue,Te/=Ue);
      let Ve=(i.has("turnR")?1:0)-(i.has("turnL")?1:0),ze=(i.has("turnD")?1:0)-(i.has("turnU")?1:0);
      Ve&&(m.look.dx+=Ve*pE*ne),ze&&(m.look.dy+=ze*pE*.6*ne)
    }
    // A short tap can start and end between two mobile renders.
    m.move.x=ye;m.move.y=Te;
    m.fire=r&&(i.has("fire")||(m.touch||n.squad?.seated)&&s.has("fire"));
    m.ads=r&&(i.has("ads")||W);m.sprint=r&&Re;m.crouch=r&&(i.has("crouch")||slCrouch)
  }
  function V(){
    s.clear(),m.look.dx=0,m.look.dy=0,m.dragLook=false
  }
  return m
}
