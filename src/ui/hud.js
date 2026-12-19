var sb=4,ob=-90,JD=450,QD={
  0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"
},rb=2*Math.PI*19;
function si(n,e,t){
  let i=document.createElement(n);
  return e&&(i.className=e),t!=null&&(i.innerHTML=t),i
}
function sT(n){
  let e=document.getElementById("ui"),t=si("div","hud");
  t.setAttribute("aria-hidden","true");
  let i=si("div","h-compass"),s=si("div","h-tape"),o="";
  for(let he=ob;
  he<=JD;
  he+=5){
    let V=(he-ob)*sb,ne=(he%360+360)%360,ye=ne%45===0,Te=ne%15===0;
    o+=`<i class="${ye?"mj":Te?"md":"mn"
    }" style="left:${V
    }px"></i>`,ye?o+=`<b class="${ne%90===0?"card":"ic"
    }" style="left:${V
    }px">${QD[ne]
    }</b>`:ne%15===0&&(o+=`<b class="num" style="left:${V
    }px">${String(ne).padStart(3,"0")
    }</b>`)
  }
  s.innerHTML=o;
  let r=si("div","h-tape-wrap");
  r.appendChild(s);
  let a=si("div","h-cmarks"),l=si("div","h-heading","000");
  i.append(r,si("i","h-needle"),a,l);
  let c=si("div","h-obj",'<div class="h-k">目标</div><div class="h-obj-t"></div><div class="h-relays"><span>中继</span><i></i><i></i><i></i><b>0/3</b></div>'),u=c.querySelector(".h-obj-t"),f=c.querySelector(".h-relays"),h=f.querySelector("b"),p=f.querySelector("span"),d=[...f.querySelectorAll("i")],m=si("div","h-warn"),slBoss=si("div","h-boss",'<div class="h-boss-top"><span>IG-00   铁卫指挥官  /  BOSS</span><b class="h-boss-pct">100%</b></div><div class="h-boss-bar"><i></i></div>'),slBossFill=slBoss.querySelector(".h-boss-bar i"),slBossPct=slBoss.querySelector(".h-boss-pct"),reefMeter=slReefMeter(n,slBoss,slBossFill,slBossPct),x=si("div","h-cross",'<i class="c-t"></i><i class="c-b"></i><i class="c-l"></i><i class="c-r"></i><i class="c-dot"></i>'),slRing=si("div","h-cring"),slScope=si("div","h-scope",'<div class="h-scope-inner"><svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="168" fill="none" stroke="rgba(108,226,255,.32)" stroke-width="1.2"/><circle cx="200" cy="200" r="142" fill="none" stroke="rgba(108,226,255,.55)" stroke-width="1"/><path d="M 18 200 L 118 200 M 282 200 L 382 200 M 200 18 L 200 118 M 200 282 L 200 382" stroke="rgba(6,12,18,.95)" stroke-width="4.2"/><path d="M 18 200 L 178 200 M 222 200 L 382 200 M 200 18 L 200 178 M 200 222 L 200 382" stroke="rgba(114,229,255,.72)" stroke-width="1"/><path d="M 140 195 L 140 205 M 160 196 L 160 204 M 240 196 L 240 204 M 260 195 L 260 205" stroke="rgba(114,229,255,.65)" stroke-width="1"/><path d="M 194 225 L 206 225 M 192 248 L 208 248 M 189 274 L 211 274 M 195 175 L 205 175" stroke="rgba(114,229,255,.65)" stroke-width="1"/><circle cx="200" cy="200" r="14" fill="none" stroke="rgba(255,90,64,.42)" stroke-width=".9" stroke-dasharray="4 4"/><circle cx="200" cy="200" r="2.2" fill="#ff5a40"/></svg></div><div class="h-scope-hud"><div class="h-scope-top"><span>SR-40 磁轨光学 · 2.8×</span><span class="h-scope-lock">锁定目标</span></div><div class="h-scope-bot"><span class="h-scope-rng">测距 ---M</span><span class="h-scope-bar"><i></i></span><span class="h-scope-ammo">05/20</span></div></div>'),slScIn=slScope.querySelector(".h-scope-inner"),slScopeBar=slScope.querySelector(".h-scope-bar i"),slScRng=slScope.querySelector(".h-scope-rng"),slScLock=slScope.querySelector(".h-scope-lock"),slScAmmo=slScope.querySelector(".h-scope-ammo"),slScDir=new K,v=x.querySelectorAll("i"),y=si("div","h-hit","<i></i><i></i><i></i><i></i>"),b=si("div","h-arcs"),g=[];
  for(let he=0;
  he<4;
  he++){
    let V=si("div","h-arc",'<svg viewBox="-100 -100 200 200"><path d="M -38 -84 A 92 92 0 0 1 38 -84" /><path class="tip" d="M -7 -97 L 0 -106 L 7 -97" /></svg>');
    b.appendChild(V),g.push({
      el:V,life:0,src:new K,op:-1,rot:1e9
    })
  }
  let E=si("div","h-prompt",`<svg viewBox="-24 -24 48 48"><circle class="bg" r="19"/><circle class="fg" r="19" stroke-dasharray="${rb.toFixed(2)
  }" stroke-dashoffset="${rb.toFixed(2)
  }" transform="rotate(-90)"/></svg><span class="h-key">E</span><span class="h-plabel"></span>`),M=E.querySelector(".fg"),_=E.querySelector(".h-key"),T=E.querySelector(".h-plabel"),w=si("div","h-feed"),S=si("div","h-msg"),R=si("div","h-health",'<div class="h-k">生命体征</div><div class="h-hp-row"><b class="h-hp-n">100</b><div class="h-hp-bar">'+"<i></i>".repeat(10)+"</div></div>"),z=R.querySelector(".h-hp-n"),I=[...R.querySelectorAll(".h-hp-bar i")],L=si("div","h-ammo",'<div class="h-cue"></div><div class="h-ammo-row"><b class="h-ammo-n">30</b><span class="h-ammo-r">120</span></div><div class="h-pips"></div><div class="h-wname"></div><div class="h-alt"></div>'),U=L.querySelector(".h-ammo-n"),k=L.querySelector(".h-ammo-r"),C=L.querySelector(".h-pips"),A=L.querySelector(".h-wname"),F=L.querySelector(".h-cue"),H=L.querySelector(".h-alt"),N=si("div","h-marks");
n.events?.on?.("rc6:loadout",ev=>{
 if(!ev?.slots)return;
 rc6HudDesktop(H,n.input?.touch?null:ev.slots,n.weapon?.pending||n.weapon?.current);
});
  let rd=si("div","h-radar",'<canvas width="400" height="400"></canvas><div class="h-radar-meta"><span>雷达 45M</span><span>·</span><span>敌情 <b>0</b></span></div><div class="h-radar-leg"><span><i class="lg-g"></i>海鸥</span><span><i class="lg-h"></i>猎犬</span><span><i class="lg-w"></i>黄蜂</span><span><i class="lg-b"></i>典狱长</span></div>'),rdC=rd.querySelector("canvas"),rdCtx=rdC.getContext("2d"),rdCnt=rd.querySelector(".h-radar-meta b"),rdSweep=0,igRadarT=.1,rdOn=!0,rdLastCnt=-1;
  window.addEventListener("keydown",ev=>{
    if(ev.code==="KeyM"&&!ev.repeat){
      rdOn=!rdOn,rd.classList.toggle("hide",!rdOn)
    }
  });
  function rdDraw(dt,pl){
    if(!rdCtx||!rdOn||!pl)return;
    igRadarT+=dt;
    if(igRadarT<1/25)return;
    dt=igRadarT;
    igRadarT=0;
    rdSweep=(rdSweep+dt*1.9)%(Math.PI*2);
    let cw=rdC.width,ch=rdC.height,cx=cw/2,cy=ch/2,rad=cx-10,rng=45;
    rdCtx.clearRect(0,0,cw,ch);
    rdCtx.save();
    rdCtx.beginPath();
    rdCtx.arc(cx,cy,rad,0,Math.PI*2);
    rdCtx.clip();
    rdCtx.strokeStyle="rgba(141,154,163,0.18)";
    rdCtx.lineWidth=1.5;
    for(let k of[.33,.66,1]){
      rdCtx.beginPath();
      rdCtx.arc(cx,cy,rad*k,0,Math.PI*2);
      rdCtx.stroke();
    }
    rdCtx.beginPath();
    rdCtx.moveTo(cx-rad,cy);
    rdCtx.lineTo(cx+rad,cy);
    rdCtx.moveTo(cx,cy-rad);
    rdCtx.lineTo(cx,cy+rad);
    rdCtx.stroke();
    let fov=.65;
    rdCtx.fillStyle="rgba(255,179,71,0.08)";
    rdCtx.beginPath();
    rdCtx.moveTo(cx,cy);
    rdCtx.arc(cx,cy,rad,-Math.PI/2-fov,-Math.PI/2+fov);
    rdCtx.closePath();
    rdCtx.fill();
    let swA=rdSweep-Math.PI/2;
    rdCtx.fillStyle="rgba(255,179,71,0.09)";
    rdCtx.beginPath();
    rdCtx.moveTo(cx,cy);
    rdCtx.arc(cx,cy,rad,swA-.45,swA);
    rdCtx.closePath();
    rdCtx.fill();
    rdCtx.strokeStyle="rgba(255,179,71,0.42)";
    rdCtx.lineWidth=1.5;
    rdCtx.beginPath();
    rdCtx.moveTo(cx,cy);
    rdCtx.lineTo(cx+Math.cos(swA)*rad,cy+Math.sin(swA)*rad);
    rdCtx.stroke();
    let nA=pl.yaw,nx=cx+Math.sin(nA)*(rad-10),ny=cy-Math.cos(nA)*(rad-10);
    rdCtx.fillStyle="rgba(232,228,218,0.72)";
    rdCtx.font="600 19px 'IBM Plex Mono',monospace";
    rdCtx.textAlign="center";
    rdCtx.textBaseline="middle";
    rdCtx.fillText("N",nx,ny);
    const place=slPortArea(n.level,pl.pos);
    if(place!==rd.dataset.area){
      rd.dataset.area=place;
      rd.querySelector(".h-radar-meta span").textContent=place;
    }
    let gm=n.game&&n.game.run;
if(n.game?.orbs?.fields?.length){
 rdCtx.save();
 for(const fx of n.game.orbs.fields){
   const dx=fx.pos.x-pl.pos.x,dz=fx.pos.z-pl.pos.z,ang=Math.atan2(dx,-dz)+pl.yaw,d=Math.hypot(dx,dz),rr=d/rng*rad;
   if(d>rng)continue;
   const px=cx+Math.sin(ang)*rr,py=cy-Math.cos(ang)*rr;
   rdCtx.fillStyle=fx.spec.tint+"38";rdCtx.strokeStyle=fx.spec.tint;rdCtx.lineWidth=2;
   rdCtx.beginPath();rdCtx.arc(px,py,Math.max(3,fx.spec.radius*rad/rng),0,Math.PI*2);rdCtx.fill();rdCtx.stroke()
 }
 rdCtx.restore()
}
if(n.level.districts){
  // Optional service stations use the same symbol as the pause chart.
  const cs=Math.cos(pl.yaw),sn=Math.sin(pl.yaw);
  rdCtx.save();rdCtx.lineWidth=4;rdCtx.strokeStyle="#89efdc";
  for(const d of n.level.districts){
    const dx=d.x-pl.pos.x,dz=d.z-pl.pos.z,dist=Math.hypot(dx,dz);
    if(dist>=rng||dist<3)continue;
    const px=cx+(dx*cs-dz*sn)*rad/rng,py=cy+(dx*sn+dz*cs)*rad/rng;
    rdCtx.beginPath();rdCtx.moveTo(px-8,py);rdCtx.lineTo(px+8,py);
    rdCtx.moveTo(px,py-8);rdCtx.lineTo(px,py+8);rdCtx.stroke();
  }
  rdCtx.restore()
}
if(gm?.ammoDrops){
  const yaw=pl.yaw,sn=Math.sin(yaw),co=Math.cos(yaw);
  rdCtx.save();
  rdCtx.fillStyle="#ffd06a";rdCtx.strokeStyle="#211b13";rdCtx.lineWidth=2.2;
  for(const it of gm.ammoDrops){
    const dx=it.pos.x-pl.pos.x,dz=it.pos.z-pl.pos.z,d2=dx*dx+dz*dz;
    if(d2>625||d2<3.6)continue;
    const px=cx+(dx*co-dz*sn)*rad/rng,py=cy+(dx*sn+dz*co)*rad/rng;
    rdCtx.beginPath();rdCtx.moveTo(px,py-6);
    rdCtx.lineTo(px+6,py);rdCtx.lineTo(px,py+6);rdCtx.lineTo(px-6,py);
    rdCtx.closePath();rdCtx.fill();rdCtx.stroke();
  }
  rdCtx.restore()
}
if(n.squad?.enabled){
  const squad=n.squad;
  const point=(pos,color,size)=>{
    const dx=pos.x-pl.pos.x,dz=pos.z-pl.pos.z,ang=Math.atan2(dx,-dz)+pl.yaw;
    const d=Math.hypot(dx,dz),rr=Math.min(rad-6,d/rng*rad);
    rdCtx.fillStyle=color;rdCtx.beginPath();
    rdCtx.arc(cx+Math.sin(ang)*rr,cy-Math.cos(ang)*rr,size,0,2*Math.PI);rdCtx.fill()
  };
  if(squad.target())point(squad.target(),"#ffbf5e",6);
  if(squad.car?.ready&&!squad.seated)point(squad.car.pos,"#eefaff",4);
  for(const m of squad.members)if(m!==squad.active&&!m.retired&&m.seat<0)
    point(m.pos,m.alive?"#71e6db":"#fb855c",3.6)
}
if(gm&&gm.relays){
      for(let rl of gm.relays){
        if(rl.cut||!rl.o||!rl.o.pos)continue;
        let dx=rl.o.pos.x-pl.pos.x,dz=rl.o.pos.z-pl.pos.z,ang=Math.atan2(dx,-dz)+pl.yaw,d=Math.hypot(dx,dz),rr=Math.min(rad-6,d/rng*rad),px=cx+Math.sin(ang)*rr,py=cy-Math.cos(ang)*rr;
        rdCtx.strokeStyle=rl===gm.focus?"#ffc36a":"#64d2ff";
        rdCtx.lineWidth=rl===gm.focus?3:2;
        rdCtx.strokeRect(px-4.5,py-4.5,9,9);
      }
      if(gm.allCut&&!gm.bossAlive&&n.level&&n.level.extraction&&n.level.extraction.pos){
        let ep=n.level.extraction.pos,dx=ep.x-pl.pos.x,dz=ep.z-pl.pos.z,ang=Math.atan2(dx,-dz)+pl.yaw,d=Math.hypot(dx,dz),rr=Math.min(rad-6,d/rng*rad),px=cx+Math.sin(ang)*rr,py=cy-Math.cos(ang)*rr;
        rdCtx.fillStyle="#4ce890";
        rdCtx.beginPath();
        rdCtx.moveTo(px,py-6);
        rdCtx.lineTo(px+6,py);
        rdCtx.lineTo(px,py+6);
        rdCtx.lineTo(px-6,py);
        rdCtx.closePath();
        rdCtx.fill();
      }
    }
    let elist=n.enemies&&n.enemies.list||[],aliveN=0,tNow=n.time&&n.time.t||0;
    for(let en of elist){
      if(!en||!en.alive||!en.pos)continue;
      aliveN++;
      let dx=en.pos.x-pl.pos.x,dz=en.pos.z-pl.pos.z,dy=en.pos.y-pl.pos.y,ang=Math.atan2(dx,-dz)+pl.yaw,d=Math.hypot(dx,dz),clamped=d>rng,rr=Math.min(rad-6,d/rng*rad),px=cx+Math.sin(ang)*rr,py=cy-Math.cos(ang)*rr,tp=en.type;
      if(tp==="warden"){
        let pls=.75+.35*Math.sin(tNow*7);
        rdCtx.strokeStyle=`rgba(255,46,26,${.55+.35*pls
        })`;
        rdCtx.lineWidth=2.4;
        rdCtx.beginPath();
        rdCtx.arc(px,py,10.5+pls*2,0,Math.PI*2);
        rdCtx.stroke();
        rdCtx.fillStyle="#ff2e1a";
        rdCtx.beginPath();
        rdCtx.arc(px,py,6.5,0,Math.PI*2);
        rdCtx.fill();
        rdCtx.fillStyle="#fff";
        rdCtx.beginPath();
        rdCtx.arc(px,py,2.4,0,Math.PI*2);
        rdCtx.fill();
      }else if(tp==="wasp"){
        let pls=en.arming?(.5+.5*Math.sin(tNow*24)):(.7+.3*Math.sin(tNow*9));
        rdCtx.fillStyle=en.arming?`rgba(255,240,120,${.7+.3*pls
        })`:"#ff3818";
        let sz=clamped?4.5:6.5;
        rdCtx.beginPath();
        rdCtx.moveTo(px,py-sz);
        rdCtx.lineTo(px+sz,py);
        rdCtx.lineTo(px,py+sz);
        rdCtx.lineTo(px-sz,py);
        rdCtx.closePath();
        rdCtx.fill();
      }else if(tp==="gull"){
        rdCtx.fillStyle="#ffb347";
        let sz=clamped?4.5:6;
        rdCtx.beginPath();
        rdCtx.moveTo(px,py-sz);
        rdCtx.lineTo(px+sz*.88,py+sz*.72);
        rdCtx.lineTo(px-sz*.88,py+sz*.72);
        rdCtx.closePath();
        rdCtx.fill();
      }else{
        rdCtx.fillStyle="#ff5a40";
        rdCtx.beginPath();
        rdCtx.arc(px,py,clamped?4:5.5,0,Math.PI*2);
        rdCtx.fill();
      }
      if(dy>2.2){
        rdCtx.fillStyle="rgba(255,255,255,0.75)";
        rdCtx.fillRect(px-1.5,py-10,3,2);
      }
    }
    rdCtx.fillStyle="#e8e4da";
    rdCtx.beginPath();
    rdCtx.moveTo(cx,cy-7);
    rdCtx.lineTo(cx+5,cy+5);
    rdCtx.lineTo(cx,cy+2.5);
    rdCtx.lineTo(cx-5,cy+5);
    rdCtx.closePath();
    rdCtx.fill();
    rdCtx.restore();
    if(aliveN!==rdLastCnt){
      rdLastCnt=aliveN;
      rdCnt.textContent=String(aliveN);
    }
  }
  t.append(N,i,c,m,slBoss,b,x,slRing,slScope,y,E,w,S,R,L,rd),e.appendChild(t);
  let Z=si("div","comms",'<span class="comms-who">控制台</span><span class="comms-t"></span>');
  Z.setAttribute("role","status"),Z.setAttribute("aria-live","polite");
  let Q=Z.querySelector(".comms-t");
  e.appendChild(Z);
  let W=!1,J=420,G=innerWidth,te=innerHeight,oe={
    ammo:-1,mag:-1,reserve:-1,name:null,cue:null,low:null,hp:-1,hpSeg:-1,hurt:null,head:-1,tapeX:1e9,gap:-1,crossOn:null,promptOn:null,promptText:null,promptT:-1,promptKey:null,marksOn:null,done:-1,total:-1
  },ee=[],le="",xe=0,j=0,O=[],q=null,ue=0,de=0,$=0,se=0,fe=0,me=[],ge=[],em=[],ce=new K,P=null,D=-1;
  function B(){
    G=innerWidth,te=innerHeight,J=i.clientWidth||Math.min(420,G*.6),oe.tapeX=1e9,oe.gap=-1;
    for(let he of ge)he.lastC=1e9,he.lastW="";
    for(let he of em)he.lastW=""
  }
  addEventListener("resize",B),n.events.on("player:hitEnemy",he=>{
    X.hitmarker(he&&he.killed?"kill":he&&(he.weak||he.part==="weak")?"weak":"hit"),he&&he.killed&&he.weak&&P&&D===n.time.frame&&!P.weak&&(P.weak=!0,P.el.innerHTML+="<em>弱点</em>")
  }),n.events.on("enemy:killed",he=>{
    let rk=String(he&&(he.type||he.enemy&&he.enemy.type)||"machine").toLowerCase(),nm=(he&&he.enemy&&he.enemy.isBoss?"IG-00 铁卫指挥官":{
      gull:"GULL 海鸥",hound:"HOUND 猎犬",wasp:"WASP 黄蜂",warden:"WARDEN 典狱长",mech:"IG-07 铁卫",turret:"TURRET 哨戒炮塔"
    }[rk])||rk.toUpperCase();
    P=X.feed(`<b>${nm
    }</b> 已击毁`),D=n.time.frame
  }),n.events.on("player:hit",he=>{
    if(!he||!he.fromPos)return;
    let V=g[0];
    for(let ne of g){
      if(ne.life<=0){
        V=ne;
        break
      }
      ne.life<V.life&&(V=ne)
    }
    V.src.copy(he.fromPos),V.life=1.5,V.max=1.5
  });
  let X={
    root:t,show(he){
      he=!!he,he!==W&&(W=he,t.classList.toggle("on",he),he&&B())
    },setObjective(he){
      he=he||"",he!==le&&(le=he,xe=0,j=0,u.textContent="",c.classList.toggle("has",!!he),c.classList.toggle("replay"),c.classList.add("flash"))
    },setTally(he){
      let V=he!=null;
      f.classList.toggle("tally",V),p.textContent=V?he:"中继"
    },setRelays(he,V){
      if(!(he===oe.done&&V===oe.total)){
        if(V!==oe.total){
          d.forEach(ne=>ne.remove()),d=[];
          for(let ne=0;
          ne<V;
          ne++){
            let ye=document.createElement("i");
            f.insertBefore(ye,h),d.push(ye)
          }
        }
        oe.done=he,oe.total=V,d.forEach((ne,ye)=>ne.classList.toggle("cut",ye<he)),h.textContent=`${he
        }/${V
        }`,f.classList.toggle("all",he>=V&&V>0)
      }
    },setMarkers(he){
      for(let V of ge)V.cEl.remove(),V.wEl.remove();
      ge=(he||[]).map(V=>{
        let ne=si("div","h-cm "+(V.kind||"relay"),`<i></i><b>${V.short||""
        }</b><span></span>`),ye=si("div","h-wm "+(V.kind||"relay"),`<i></i><b>${V.short||""
        }</b><span></span>`);
        return a.appendChild(ne),N.appendChild(ye),{
          ...V,cEl:ne,wEl:ye,cDist:ne.querySelector("span"),wDist:ye.querySelector("span"),lastD:-1,lastC:1e9,lastW:"",vis:null
        }
      })
    },setPrompt(he,V=0,paired=false){
      let ne=!!he;
      if(ne!==oe.promptOn||paired!==oe.paired){
        oe.promptOn=ne;oe.paired=paired;
        E.classList.toggle("on",ne&&!paired);
        n.input.setPrompt?.(ne,paired)
      }
      if(!ne)return;
      let ye=n.input.touch?"互动":n.input.device==="pad"?"X":"E";
      ye!==oe.promptKey&&(oe.promptKey=ye,_.textContent=ye,_.classList.toggle("wide",ye.length>1));
      let Te=paired?"上车，点乘坐，长按驾驶":n.input.touch?"长按"+he:"长按 "+ye+"  "+he;
if(Te!==oe.promptText){oe.promptText=Te;T.textContent=Te;
 if(n.input.touch){
          let b=document.querySelector(".t-interact span");
          if(b){
            b.textContent=paired?"上车":n.squad?.enabled?"长按"+he.slice(0,2):he.startsWith("领取")?"长按领取":"长按切断";
            b.parentElement.setAttribute("aria-label",Te)
          }
        }
      }
      let Re=Math.round(V*200)/200;
      Re!==oe.promptT&&(oe.promptT=Re,M.setAttribute("stroke-dashoffset",(rb*(1-Re)).toFixed(2)),E.classList.toggle("busy",Re>0))
    },radio(he,V=4.5){
      he&&O.push({
        text:he,secs:V
      })
    },clearRadio(){
      O.length=0,q=null,Z.classList.remove("on")
    },warn(he,V=3){
      m.textContent=he,se=V,m.classList.toggle("replay"),m.classList.add("on")
    },message(he,V=3){
      S.textContent=he||"",fe=he?V:0,S.classList.toggle("on",!!he)
    },feed(he){
      let V=si("div","h-fl",he);
      w.appendChild(V);
      let ne={
        el:V,life:4.2,weak:!1
      };
      for(me.push(ne);
      me.length>4;
      )me.shift().el.remove();
      return ne
    },hitmarker(he="hit"){
      y.className="h-hit "+he;
      let V=he==="weak"||he==="kill"?1.5:1.15;
      try{
        y.animate([{
          opacity:1,transform:`translate(-50%,-50%) scale(${V
          })`
        },{
          opacity:1,transform:"translate(-50%,-50%) scale(1)",offset:.35
        },{
          opacity:0,transform:"translate(-50%,-50%) scale(0.92)"
        }],{
          duration:he==="kill"?420:240,easing:"ease-out"
        })
      }catch{}
    },reset(){
      O.length=0,q=null,Z.classList.remove("on");
      for(let he of me)he.el.remove();
      me.length=0;
      for(let he of em){
        he.on=!1,he.el.style.display="none"
      }
      for(let he of g)he.life=0;
      se=0,m.classList.remove("on"),X.message(""),X.setPrompt(null),X.setObjective(""),oe.hp=-1
    },update:re
  };
  function re(he){
    if(Y(he),!W)return;
    let V=n.player,ne=n.weapon||{},ye=n.camera,Te=V.ads||0,Re=-V.yaw*180/Math.PI%360;
    Re<0&&(Re+=360);
    let Ue=Math.round((J/2-(Re-ob)*sb)*2)/2;
    Ue!==oe.tapeX&&(oe.tapeX=Ue,s.style.transform=`translate3d(${Ue
    }px,0,0)`);
    let Ve=Math.round(Re)%360;
    Ve!==oe.head&&(oe.head=Ve,l.textContent=String(Ve).padStart(3,"0"));
    let ze=Te<.5;
    n.squad?.drawLabels?.(N);
    let elist=n.enemies&&n.enemies.list||[];
    if(ze!==oe.marksOn&&(oe.marksOn=ze,N.classList.toggle("off",!ze)),ge.length||elist.length){
      ye.updateMatrixWorld(),ye.matrixWorldInverse.copy(ye.matrixWorld).invert();
    }
    if(ge.length){
      let $e=J/2-14;
      for(let Ke of ge){
        let Bt=Ke.pos.x-V.pos.x,Gt=Ke.pos.z-V.pos.z,vi=Math.round(Math.hypot(Bt,Gt));
        if(vi!==Ke.lastD){
          Ke.lastD=vi;
          let oi=vi+"m";
          Ke.cDist.textContent=oi,Ke.wDist.textContent=oi
        }
        let q0=Math.atan2(Bt,-Gt)*180/Math.PI-Re;
        q0=(q0+540)%360-180;
        let yi=Math.round(Math.max(-$e,Math.min($e,q0*sb)));
        yi!==Ke.lastC&&(Ke.lastC=yi,Ke.cEl.style.transform=`translate3d(${yi
        }px,0,0)`,Ke.cEl.classList.toggle("edge",Math.abs(yi)>=$e)),ce.set(Ke.pos.x,Ke.pos.y+(Ke.kind==="extract"?1.2:1.9),Ke.pos.z).project(n.hero12?.hudCamera||ye);
        let sn,P0,$t=!1;
        if(ce.z>1&&($t=!0,ce.x=-ce.x,ce.y=-ce.y),$t||Math.abs(ce.x)>.9||Math.abs(ce.y)>.82){
          $t=!0;
          let oi=Math.max(Math.abs(ce.x)/.9,Math.abs(ce.y)/.82,.001);
          if(ce.x/=oi,ce.y/=oi,ce.z>1){
            let xn=Math.max(Math.abs(ce.x)/.9,Math.abs(ce.y)/.82);
            xn<.999&&(ce.x/=xn,ce.y/=xn)
          }
        }
        sn=Math.round((ce.x*.5+.5)*G),P0=Math.round((-ce.y*.5+.5)*te);
        const slot=$t&&Ke.id==="cold"&&n.input.touch&&Math.abs(ce.x)>.89&&n.input.routeSlot?.(ce.x>0);
        if(slot){sn=Math.round(slot.x);P0=Math.round(slot.y)}
        let Sn=!$t&&Math.hypot(ce.x,ce.y*.6)<.16,bi=sn+","+P0+($t?"o":"")+(vi<3?"n":"")+(Sn?"d":"")+(slot?"s":"");
        if(bi!==Ke.lastW&&Ke.id==="cold"){
          Ke.wEl.classList.toggle("route-side",!!slot);
          Ke.wEl.classList.toggle("route-right",!!slot&&ce.x>0)
        }
        bi!==Ke.lastW&&(Ke.lastW=bi,Ke.wEl.style.transform=`translate3d(${sn
        }px,${P0
        }px,0)`,Ke.wEl.classList.toggle("offscreen",$t),Ke.wEl.classList.toggle("near",vi<3),Ke.wEl.classList.toggle("dim",Sn))
      }
    }{
      let ei=0,enTags={
        gull:"海鸥",hound:"猎犬",wasp:"黄蜂",warden:"典狱长",mech:"铁卫",turret:"炮塔"
      };
      for(let k=0;
      k<elist.length;
      k++){
        let en=elist[k];
        if(!en||!en.alive||!en.pos)continue;
        let mk=em[ei];
        if(!mk){
          let el=si("div","h-wm enemy","<i></i><b></b><span></span>");
          N.appendChild(el),mk={
            el,lbl:el.querySelector("b"),dist:el.querySelector("span"),lastD:-1,lastW:"",lastCls:"",lastTxt:"",on:!1
          },em.push(mk)
        }
        ei++;
        let ty=String(en.type||"enemy").toLowerCase(),isB=!!en.isBoss,cls="h-wm enemy "+(isB?"en-boss":"en-"+ty),txt=isB?"BOSS":(enTags[ty]||ty.toUpperCase());
        cls!==mk.lastCls&&(mk.lastCls=cls,mk.el.className=cls),txt!==mk.lastTxt&&(mk.lastTxt=txt,mk.lbl.textContent=txt);
        let dx=en.pos.x-V.pos.x,dz=en.pos.z-V.pos.z,vi=Math.round(Math.hypot(dx,dz));
        vi!==mk.lastD&&(mk.lastD=vi,mk.dist.textContent=vi+"m");
        let yOff=ty==="gull"||ty==="wasp"?.45:ty==="warden"||ty==="mech"?1.85:1.15;
        ce.set(en.pos.x,en.pos.y+yOff,en.pos.z).project(n.hero12?.hudCamera||ye);
        let off=!1;
        if(ce.z>1&&(off=!0,ce.x=-ce.x,ce.y=-ce.y),off||Math.abs(ce.x)>.92||Math.abs(ce.y)>.86){
          off=!0;
          let sc=Math.max(Math.abs(ce.x)/.92,Math.abs(ce.y)/.86,.001);
          if(ce.x/=sc,ce.y/=sc,ce.z>1){
            let sc2=Math.max(Math.abs(ce.x)/.92,Math.abs(ce.y)/.86);
            sc2<.999&&(ce.x/=sc2,ce.y/=sc2)
          }
        }
        let sx=Math.round((ce.x*.5+.5)*G),sy=Math.round((-ce.y*.5+.5)*te),dim=!off&&Math.hypot(ce.x,ce.y*.6)<.14,key=sx+","+sy+(off?"o":"")+(vi<3?"n":"")+(dim?"d":"");
        if(!mk.on){
          mk.on=!0,mk.el.style.display=""
        }
        key!==mk.lastW&&(mk.lastW=key,mk.el.style.transform=`translate3d(${sx
        }px,${sy
        }px,0)`,mk.el.classList.toggle("offscreen",off),mk.el.classList.toggle("near",vi<3),mk.el.classList.toggle("dim",dim))
      }
      for(let k=ei;
      k<em.length;
      k++){
        if(em[k].on){
          em[k].on=!1,em[k].el.style.display="none"
        }
      }
    }
    let Ge=V.alive&&ne.state!=="reloading_hidden"&&ne.state!=="reloading"&&ne.state!=="switching";
    x.classList.toggle("bt-focus",!n.squad?.seated&&!!ne.rigs?.[ne.current]?.btOnAxis);
    const rc6HudType=ne.slots?.find?.(item=>item.id===ne.current)?.type||ne.current;
    let slScOn=!n.squad?.seated&&!ne.rigs?.[ne.current]?.rc7optic&&rc6HudType==="railgun"&&(V.ads||0)>.89&&V.alive!==!1&&ne.state!=="reloading"&&ne.state!=="switching";
    slScope.classList.toggle("on",slScOn);
    reefMeter();
    if(slScOn){
      if(slScopeBar)slScopeBar.style.transform=`scaleX(${Math.max(0,Math.min(1,ne.railCharge??1)).toFixed(2)
      })`;
      if(slScIn){
        let swx=Math.sin(n.time.t*1.7)*3.2,swy=Math.cos(n.time.t*2.3)*2.2;
        slScIn.style.transform=`translate(calc(-50% + ${swx.toFixed(1)
        }px),calc(-50% + ${swy.toFixed(1)
        }px))`
      }
      if(slScAmmo)slScAmmo.textContent=`${String(Math.max(0,ne.ammo|0)).padStart(2,"0")
      }/${Math.max(0,ne.reserve|0)
      }`;
      if(n.time.frame%3===0&&V.eye&&ye){
        ye.getWorldDirection(slScDir);
        let wh=null,eh=null;
        try{
          wh=n.physics.raycast(V.eye,slScDir,320);
          eh=n.enemies.raycast(V.eye,slScDir,wh?wh.dist:320)
        }catch{}
        let rd=eh?eh.dist:wh?wh.dist:null;
        if(slScRng)slScRng.textContent=rd!=null?`测距 ${rd.toFixed(1)
        }M`:"测距 >320M";
        if(slScLock){
          slScLock.classList.toggle("on",!!eh);
          slScLock.textContent=eh&&eh.part==="weak"?"弱点锁定":"锁定目标"
        }
      }
    }
    let slShowCross=Ge&&!slScOn;
    if(!slShowCross)slRing.classList.remove("on");
    if(slShowCross!==oe.crossOn&&(oe.crossOn=slShowCross,x.classList.toggle("off",!slShowCross)),slShowCross){
      let $e=typeof ne.spread=="number"?ne.spread:.012,Ke=ye.fov*Math.PI/360,Bt=Math.tan($e)/Math.tan(Ke)*(te/2)+4+(V.sprinting?10:0);
      Bt=Math.round(Math.max(4,Math.min(70,Bt))*2)/2;
      let slSgOn=rc6HudType==="shotgun"&&Te<.48;
      slRing.classList.toggle("on",slSgOn);
      if(slSgOn){
        let rd0=Math.round(Math.max(32,Math.min(132,Bt*2.35)));
        slRing.style.width=slRing.style.height=rd0+"px"
      }
      Bt!==oe.gap&&(oe.gap=Bt,v[0].style.transform=`translate3d(-50%,${-Bt
      }px,0) translateY(-100%)`,v[1].style.transform=`translate3d(-50%,${Bt
      }px,0)`,v[2].style.transform=`translate3d(${-Bt
      }px,-50%,0) translateX(-100%)`,v[3].style.transform=`translate3d(${Bt
      }px,-50%,0)`)
    }
    let _e=Math.max(1,ne.magSize|0||30),Ne=Math.max(0,ne.ammo|0),ke=ne.reserve===1/0?9999:Math.max(0,ne.reserve|0);
    if(_e!==oe.mag&&(oe.mag=_e,C.innerHTML="<i></i>".repeat(Math.min(60,_e)),ee=[...C.children],oe.ammo=-1),Ne!==oe.ammo){
      oe.ammo=Ne,U.textContent=String(Ne).padStart(2,"0");
      for(let $e=0;
      $e<ee.length;
      $e++)ee[$e].className=$e*_e<Ne*ee.length?"":"off"
    }
    ke!==oe.reserve&&(oe.reserve=ke,k.textContent=ke>=9999?"\u221E":String(ke).padStart(3,"0")),ne.name!==oe.name&&(oe.name=ne.name,A.textContent=ne.name||"");
    if(n.input.touch&&n.input.thumbSlots)n.input.thumbSlots(ne);
    rc6HudDesktop(H,n.input.touch?null:ne.slots,ne.pending||ne.current);
    const reloadKey=n.input.device==="pad"?(n.squad?.seated?"B":"X"):"R";
    let Ze=Ne<=Math.ceil(_e*.27),qe=ne.state==="reloading"?"装填中":ne.state==="switching"?"":Ne===0?ke>0?n.input.touch?"装填":reloadKey+" \u2014 装填":ne.slots&&ne.slots.length>1?n.input.device==="pad"?"空弹 \u2014 Y 换枪":n.input.touch?"空弹 · 点下方枪位切换":"空弹 \u2014 Q 换枪":"空弹":Ze?"弹药不足":"";
    qe!==oe.cue&&(oe.cue=qe,F.textContent=qe,F.className="h-cue"+(qe?" on":"")+(Ne===0&&ne.state!=="reloading"?" urgent":"")),Ze!==oe.low&&(oe.low=Ze,L.classList.toggle("low",Ze));
    let Oe=Math.max(0,Math.ceil(V.health)),mt=V.health<V.maxHealth-.5;
    if(Oe!==oe.hp){
      oe.hp=Oe,z.textContent=String(Oe);
      let $e=Math.ceil(Oe/V.maxHealth*I.length);
      if($e!==oe.hpSeg){
        oe.hpSeg=$e;
        for(let Ke=0;
        Ke<I.length;
        Ke++)I[Ke].className=Ke<$e?"":"off";
        R.classList.toggle("crit",$e<=3)
      }
    }
    mt!==oe.hurt&&(oe.hurt=mt,R.classList.toggle("on",mt));
    rdDraw(he,V);
    for(let $e of g){
      if($e.life<=0){
        $e.op!==0&&($e.op=0,$e.el.style.opacity="0");
        continue
      }
      $e.life-=he;
      let Ke=Math.atan2($e.src.x-V.pos.x,-($e.src.z-V.pos.z))+V.yaw,Bt=Math.round(Ke*180/Math.PI);
      Bt!==$e.rot&&($e.rot=Bt,$e.el.style.transform=`translate(-50%,-50%) rotate(${Bt
      }deg)`);
      let Gt=Math.round(Math.min(1,Math.max(0,$e.life/.6))*20)/20;
      Gt!==$e.op&&($e.op=Gt,$e.el.style.opacity=String(Gt))
    }
    if(xe<le.length){
      j+=n.squad?.mission?le.length:he*46;
      let $e=Math.min(le.length,Math.floor(j));
      $e!==xe&&(xe=$e,u.textContent=le.slice(0,$e))
    }
    se>0&&(se-=he,se<=0&&m.classList.remove("on")),fe>0&&(fe-=he,fe<=0&&S.classList.remove("on"));
    for(let $e=me.length-1;
    $e>=0;
    $e--){
      let Ke=me[$e];
      Ke.life-=he,Ke.life<=0?(Ke.el.remove(),me.splice($e,1)):Ke.life<.6&&!Ke.out&&(Ke.out=!0,Ke.el.classList.add("out"))
    }
  }
  function Y(he){
    if(!q){
      if(!O.length)return;
      q=O.shift(),ue=0,de=0,$=q.secs,Q.textContent="",Z.classList.add("on"),n.events.emit("radio:line",{
        text:q.text
      })
    }
    let V=q.text;
    if(ue<V.length){
      de+=he*58;
      let ne=Math.min(V.length,Math.floor(de));
      ne!==ue&&(ue=ne,Q.textContent=V.slice(0,ne))
    }else $-=he,$<=0&&(q=null,O.length||Z.classList.remove("on"))
  }
  return B(),X
}
function rT(){
  return!1
}
function aT(){
  return!1
}
