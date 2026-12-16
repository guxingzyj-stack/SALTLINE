function VS(){
  let n=Ky,e=new Oh;
  e.bone("root",null,0,0,0),e.bone("body","root",0,n.stand,0),e.bone("neck","body",0,.06,.49),e.bone("head","neck",0,.13,.12),e.bone("turret","body",0,.152,-.03),e.bone("gun","turret",0,.095,.02),e.bone("antenna","body",-.105,.15,-.46),e.bone("beacon","body",.105,.2,-.455);
  for(let i=0;
  i<4;
  i++){
    let s=n.legs[i],o=n.side[i];
    e.bone("abd"+s,"body",o*n.hipX,n.hipY,n.fore[i]*n.hipZ),e.bone("thigh"+s,"abd"+s,o*n.l0,0,0),e.bone("shin"+s,"thigh"+s,0,-n.L1,0)
  }
  let t=(i,s,o,r,a)=>e.add(i,s,o,r,a);
  t("metal","body",Xe(Tt(.27,.2,.98,.02),0,-.01,0),k0),t("shell","body",Xe(Tt(.35,.05,.3,.014),0,.125,.33),Bs),t("shell","body",Xe(Tt(.35,.05,.36,.014),0,.125,-.012),Bs),t("shell","body",Xe(Tt(.1,.052,.36,.01),0,.126,-.012+0),F5);
  for(let i of[-.15,.15])for(let s of[.21,.45,-.17,.145])t("metal","body",jy(i,.152,s),Bn);
  t("metal","body",Xe(Tt(.31,.03,.25,.006),0,.112,-.335),Os);
  for(let i=0;
  i<10;
  i++)t("metal","body",Xe(Tt(.007,.062,.225,.002),-.126+i*.028,.155,-.335),Bn);
  t("metal","body",Xe(Tt(.3,.012,.02,.003),0,.186,-.24),k0),t("metal","body",Xe(Tt(.3,.012,.02,.003),0,.186,-.43),k0);
  for(let i of[1,-1]){
    t("shell","body",Xe(Tt(.032,.15,.31,.012),i*.15,.022,-.075),Bs),t("shell","body",Xe(Tt(.032,.15,.135,.012),i*.15,.022,.1625),F5),t("metal","body",bn([[i*.168,.06,.125],[i*.182,.06,.135],[i*.182,.06,.19],[i*.168,.06,.2]],.005,5),Bn),t("shell","body",Xe(Tt(.034,.016,.135,.004),i*.151,-.035,.1625),V1),t("shell","body",Xe(Tt(.034,.042,.46,.008),i*.151,-.078,0),Hs),t("shell","body",Xe(Tt(.028,.1,.11,.008),i*.146,.01,.305),oc);
    for(let s=0;
    s<4;
    s++)t("metal","body",Xe(Tt(.004,.012,.085,.001),i*.161,-.02+s*.022,.305),k0);
    for(let s of[-.035,.08])for(let o of[-.21,.06,.115,.21])t("metal","body",OS(i*.167,s,o),Bn);
    t("metal","body",bn([[i*.135,.148,-.19],[i*.135,.205,-.16],[i*.135,.212,0],[i*.135,.205,.43],[i*.135,.148,.465]],.0105,6),Bn);
    for(let s of[0,.26])t("metal","body",Xe(Ms(.008,.008,.06,6),i*.135,.178,s),Bn);
    t("shell","body",bn([[i*.118,-.105,-.36],[i*.132,-.118,-.2],[i*.13,-.112,.1],[i*.118,-.1,.36]],.009,5),rl),t("metal","body",Xe(new jn(.02,.005,5,10),i*.17,.085,-.335,0,al,0),Bn)
  }
  t("shell","body",Xe(Tt(.3,.15,.075,.018),0,-.005,.505),Hs),t("shell","body",Xe(Tt(.2,.07,.02,.006),0,.012,.545),oc);
  for(let i=0;
  i<6;
  i++)t("shell","body",Xe(Tt(.05,.034,.014,.003),-.125+i*.05,-.098,.538,0,0,0),i%2?oc:V1);
  for(let i of[-.115,.115])t("metal","body",Xe(ki(.021,.021,.014,10),i,.012,.547),k0),t("glow","body",Xe(ki(.015,.015,.004,10),i,.012,.556),[6.5,4.6,2.2],!1);
  t("metal","body",Xe(Tt(.24,.095,.56,.02),0,-.145,0),Os),t("shell","body",Xe(Tt(.246,.03,.09,.006),0,-.14,.12),Hs),t("shell","body",Xe(Tt(.246,.03,.09,.006),0,-.14,-.12),Hs),t("shell","body",Xe(Tt(.29,.15,.05,.014),0,0,-.495),Bs),t("shell","body",Xe(Tt(.17,.05,.012,.004),0,.03,-.523),oc),t("glow","body",Xe(Tt(.13,.012,.004,.001),0,.03,-.531),[5,.3,.1],!1),t("metal","body",Xe(ki(.022,.022,.02,10),.085,-.035,-.525),Bn),t("metal","body",Xe(new jn(.024,.006,5,10),-.07,-.05,-.528,al,0,0),Bn);
  for(let i of[-.125,.125])for(let s of[-.055,.055])t("metal","body",GD(i,s,-.523),Bn);
  t("shell","body",bn([[.09,.15,-.2],[.13,.2,-.16],[.12,.2,-.08],[.09,.165,-.05]],.009,5),rl),t("metal","neck",Vh([0,-.02,-.02],[0,.11,.1],.045,.036,10),k0);
  for(let i=0;
  i<3;
  i++){
    let s=.2+i*.28;
    t("shell","neck",Vh([0,-.02+.13*s-.008,-.02+.12*s-.0075],[0,-.02+.13*s+.008,-.02+.12*s+.0075],.052,.052,10),rl)
  }
  t("shell","neck",Xe(Tt(.13,.05,.1,.012),0,-.01,-.03),Bs),t("shell","neck",bn([[.05,-.02,-.04],[.07,.05,.02],[.06,.11,.07],[.045,.12,.1]],.007,5),rl),t("shell","head",Xe(Tt(.19,.118,.25,.03),0,0,0),Bs),t("shell","head",Xe(Tt(.168,.074,.03,.012),0,-.004,.118),oc),t("lens","head",Xe(Tt(.128,.024,.006,.002),0,.006,.1345),[1,1,1],!1);
  for(let i of[-.056,.056])t("metal","head",Xe(ki(.015,.015,.012,10),i,-.022,.132),k0),t("metal","head",Xe(ki(.009,.009,.004,8),i,-.022,.139),[.1,.12,.2]);
  t("shell","head",Xe(Tt(.062,.008,.2,.003),0,.06,-.005),Hs),t("metal","head",Xe(Uo(.032,.032,.214,12),0,0,-.055),k0);
  for(let i of[1,-1])t("shell","head",Xe(Uo(.022,.022,.006,10),i*.108,0,-.055),Hs);
  t("metal","head",Xe(Ms(.036,.036,.026,14),0,.072,-.05),k0),t("metal","head",Xe(Ms(.037,.037,.006,14),0,.074,-.05),[.2,.3,.5]),t("metal","head",Xe(Tt(.12,.03,.13,.008),0,-.068,.02),Os);
  for(let i of[-.08,.08])for(let s of[-.09,.07])t("metal","head",jy(i,.061,s),Bn);
  t("metal","turret",Xe(Ms(.105,.118,.034,18),0,0,0),k0),t("metal","turret",Xe(Tt(.18,.02,.16,.005),0,.026,0),Os);
  for(let i of[1,-1])t("shell","turret",Xe(Tt(.028,.115,.15,.012),i*.078,.085,.005),Bs),t("metal","turret",Xe(Uo(.022,.022,.008,10),i*.094,.095,.02),Bn);
  t("shell","gun",Xe(Tt(.108,.086,.21,.016),0,0,-.012),Bs),t("shell","gun",Xe(Tt(.11,.02,.212,.006),0,-.022,-.012),Hs),t("metal","gun",Xe(ki(.035,.035,.11,12),0,0,.145),k0);
  for(let i=0;
  i<4;
  i++)t("metal","gun",Xe(ki(.039,.039,.008,12),0,0,.105+i*.026),Os);
  t("metal","gun",Xe(ki(.022,.024,.3,12),0,0,.25),Os),t("metal","gun",Xe(ki(.036,.036,.06,10),0,0,.395),k0),t("metal","gun",Xe(Tt(.08,.012,.025,.003),0,0,.395),[.15,.15,.15]),t("metal","gun",Xe(Uo(.056,.056,.06,14),.084,-.004,-.045),k0),t("metal","gun",Xe(Uo(.02,.02,.066,8),.084,-.004,-.045),OD),t("metal","gun",Xe(Tt(.036,.036,.095,.008),-.03,.06,0),k0),t("glow","gun",Xe(ki(.011,.011,.003,8),-.03,.06,.049),[1.6,.12,.05],!1),t("shell","gun",bn([[.05,-.03,-.11],[.06,-.07,-.13],[.04,-.09,-.1]],.008,5),rl),t("metal","body",Xe(Ms(.022,.026,.05,10),.105,.175,-.455),k0),t("glow","beacon",Xe(ua(.02,10,6,1,1.25,1),0,.012,0),[14,5.5,.5],!1),t("metal","antenna",Xe(Ms(.011,.014,.05,8),0,.025,0),k0),t("metal","antenna",Xe(Ms(.0028,.005,.62,5),0,.36,0),k0),t("shell","antenna",Xe(ua(.009,6,4),0,.67,0),Hs);
  for(let i=0;
  i<4;
  i++){
    let s=n.legs[i],o=n.side[i],r="abd"+s,a="thigh"+s,l="shin"+s;
    t("metal",r,Xe(ki(.06,.06,.17,14),-o*.02,0,0),k0),t("shell",r,Xe(Tt(.11,.05,.155,.014),o*0,.058,0),Bs),t("metal",r,Xe(ki(.03,.03,.18,8),-o*.02,0,0),Bn),t("shell",a,Xe(Uo(.078,.078,.07,18),0,0,0),Bs),t("shell",a,Xe(Uo(.081,.081,.016,18),o*.012,0,0),Hs),t("metal",a,Xe(Uo(.048,.048,.082,12),0,0,0),k0);
    for(let c=0;
    c<5;
    c++){
      let u=c*1.2566;
      t("metal",a,OS(o*.039,Math.cos(u)*.062,Math.sin(u)*.062),Bn)
    }
    t("shell",a,Xe(Tt(.062,n.L1-.07,.1,.022),0,-n.L1*.5-.005,.004),Bs),t("metal",a,Xe(Tt(.044,n.L1-.04,.06,.012),0,-n.L1*.5,-.035),k0),t("shell",a,Xe(Tt(.065,.045,.103,.01),0,-.145,.004),Hs),t("shell",a,Xe(Tt(.064,.012,.102,.004),0,-.26,.004),oc),t("metal",a,Vh([0,-.06,-.082],[0,-n.L1*.62,-.078],.021,.021,10),Bn),t("metal",a,Vh([0,-n.L1*.62,-.078],[0,-n.L1+.025,-.058],.009,.009,6),HD),t("metal",a,Xe(Tt(.05,.03,.035,.006),0,-.055,-.07),Os),t("shell",a,bn([[o*.036,-.02,.05],[o*.044,-.13,.062],[o*.042,-.28,.058],[o*.034,-n.L1+.03,.035]],.0065,5),rl),t("metal",a,Xe(Uo(.05,.05,.086,14),0,-n.L1,0),k0),t("shell",a,Xe(Uo(.036,.036,.092,12),0,-n.L1,0),F5),t("metal",l,Xe(Ms(.03,.021,n.L2-.08,10),0,-(n.L2-.08)/2-.01,0),k0),t("shell",l,Xe(Tt(.052,.21,.04,.014),0,-.14,.02),Bs),t("shell",l,Xe(Tt(.054,.02,.042,.006),0,-.215,.02),Hs),t("metal",l,Xe(Tt(.03,.06,.05,.008),0,-.02,-.03),Os),t("metal",l,Xe(Ms(.024,.03,.03,10),0,-n.L2+.085,0),Bn),t("shell",l,Xe(ua(n.footR+.002,12,8,1,.86,1.08),0,-n.L2+n.footR*.86,.004),rl)
  }
  return e.build(["shell","metal","glow","lens"])
}
var N5={
  rotors:[[.33,.035,.3],[-.33,.035,.3],[.33,.035,-.3],[-.33,.035,-.3]],gimbal:[0,-.095,.275],ball:[0,-.072,0],gun:[0,-.085,-.1],muzzle:[0,-.032,.27],lamp:[0,-.066,.025]
};
function qD(){
  let n=[[.176,-.036],[.196,-.032],[.206,0],[.202,.03],[.19,.04],[.178,.032],[.173,0],[.176,-.036]].map(e=>new We(e[0],e[1]));
  return new yr(n,28)
}
function WS(){
  let n=N5,e=new Oh,t=new Oh,i=(l,c,u,f,h)=>{
    e.bone(l,c,u,f,h),t.bone(l,c,u,f,h)
  };
  i("root",null,0,0,0),i("body","root",0,0,0);
  for(let l=0;
  l<4;
  l++)i("rotor"+l,"body",n.rotors[l][0],n.rotors[l][1],n.rotors[l][2]);
  i("gimbalYaw","body",n.gimbal[0],n.gimbal[1],n.gimbal[2]),i("ball","gimbalYaw",n.ball[0],n.ball[1],n.ball[2]),i("lamp","ball",n.lamp[0],n.lamp[1],n.lamp[2]),i("gun","body",n.gun[0],n.gun[1],n.gun[2]),i("strobeG","body",0,0,0),i("strobeR","body",0,0,0),i("strobeW","body",0,0,0);
  let s=(l,c,u,f,h)=>e.add(l,c,u,f,h);
  s("shell","body",Xe(ua(1,20,12,.118,.074,.27),0,.02,0),Bs),s("shell","body",Xe(vt(1,.9,1,20),0,.02,.165,al,0,0,[.094,.05,.06]),Hs),s("shell","body",Xe(vt(1,1,1,20),0,.02,-.02,al,0,0,[.121,.012,.0765]),oc),s("shell","body",Xe(Tt(.118,.014,.2,.005),0,.089,-.03),F5),s("shell","body",Xe(Tt(.03,.006,.2,.002),0,.0975,-.03),Hs);
  for(let l of[-.05,.05])for(let c of[-.12,.06])s("metal","body",jy(l,.097,c),Bn);
  s("metal","body",Xe(Tt(.175,.06,.37,.016),0,-.035,-.005),k0),s("metal","body",Xe(Tt(.12,.075,.11,.014),0,.005,-.265),Os),s("shell","body",Xe(Tt(.124,.02,.03,.005),0,.03,-.3),Hs),s("glow","body",Xe(Tt(.05,.006,.003,.001),0,0,-.321),[.3,1.6,.4],!1);
  for(let l of[1,-1]){
    for(let c=0;
    c<4;
    c++)s("metal","body",Xe(Tt(.004,.01,.06,.001),l*.0885,-.045+c*.016,-.06),[.2,.2,.2]);
    s("metal","body",bn([[l*.075,-.055,.13],[l*.135,-.175,.16],[l*.135,-.192,.11],[l*.135,-.192,-.14],[l*.135,-.175,-.19],[l*.075,-.055,-.15]],.0085,6,!1,.5),Bn);
    for(let c of[.07,-.1])s("shell","body",Xe(ki(.0135,.0135,.07,8),l*.135,-.192,c),rl);
    s("metal","body",Vh([l*.04,.07,-.17],[l*.085,.37,-.27],.004,.002,5),k0),s("metal","body",Xe(Ms(.008,.01,.025,6),l*.04,.078,-.17),Bn)
  }
  s("metal","body",Xe(Ms(.007,.007,.04,6),0,.105,.1),Bn),s("shell","body",Xe(Ms(.034,.036,.018,14),0,.132,.1),Bs),s("metal","body",Xe(Tt(.07,.03,.09,.008),0,-.075,.235),Os);
  let o=qD();
  for(let l=0;
  l<4;
  l++){
    let[c,u,f]=n.rotors[l],h=Math.sign(c),p=Math.sign(f);
    s("metal","body",Vh([h*.07,0,p*.09],[c,u-.05,f],.017,.015,8),k0),s("shell","body",Xe(Tt(.07,.045,.07,.014),h*.085,0,p*.1,0,h*p*.74,0),Bs),s("shell","body",bn([[h*.09,.02,p*.12],[h*.18,.012,p*.19],[c-h*.05,u-.03,f-p*.04]],.005,5),rl),s("metal","body",Xe(Ms(.04,.03,.075,12),c,u-.05,f),k0),s("metal","body",Xe(Ms(.042,.042,.012,12),c,u-.02,f),Bn),s("shell","body",Xe(o.clone(),c,u,f),Bs),s("shell","body",Xe(new jn(.196,.0085,6,28),c,u+.036,f,al,0,0),Hs);
    for(let m=0;
    m<3;
    m++){
      let x=m*2.094+.5+l;
      s("metal","body",Xe(Tt(.145,.007,.016,.002),c+Math.cos(x)*.105,u-.022,f-Math.sin(x)*.105,0,x,0),k0)
    }
    for(let m=-1;
    m<=1;
    m++){
      let x=Math.atan2(p,h)+m*.2;
      s("shell","body",Xe(Tt(.012,.05,.036,.003),c+Math.cos(x)*.205,u,f+Math.sin(x)*.205,0,-x,0),m===0?oc:V1)
    }
    s("metal","rotor"+l,Xe(Ms(.017,.02,.03,8),0,-.002,0),Bn),s("metal","rotor"+l,Xe(Tt(.158,.0035,.03,.001),.088,.008,0,.22,0,0),k0),s("metal","rotor"+l,Xe(Tt(.158,.0035,.03,.001),-.088,.008,0,-.22,0,0),k0),s("shell","rotor"+l,Xe(Tt(.02,.004,.031,.001),.158,.008,0,.22,0,0),V1),s("shell","rotor"+l,Xe(Tt(.02,.004,.031,.001),-.158,.008,0,-.22,0,0),V1);
    let d=new Vc(.03,.168,24,1);
    d.rotateX(-al),t.add("disc","body",Xe(d,c,u+.008,f),[1,1,1],!1)
  }
  s("glow","strobeR",Xe(ua(.012,8,6),.33+.215,.035,.3),[10,.4,.2],!1),s("glow","strobeR",Xe(ua(.012,8,6),.33+.215,.035,-.3),[10,.4,.2],!1),s("glow","strobeG",Xe(ua(.012,8,6),-.33-.215,.035,.3),[.3,9,1],!1),s("glow","strobeG",Xe(ua(.012,8,6),-.33-.215,.035,-.3),[.3,9,1],!1),s("glow","strobeW",Xe(ua(.011,8,6),0,.05,-.325),[9,9,9],!1),s("metal","gimbalYaw",Xe(Ms(.036,.036,.014,12),0,-.004,0),k0),s("metal","gimbalYaw",Xe(Tt(.156,.01,.03,.003),0,-.014,0),Os);
  for(let l of[1,-1])s("metal","gimbalYaw",Xe(Tt(.009,.075,.03,.003),l*.0735,-.05,0),Os);
  s("metal","ball",Xe(ua(.06,18,12),0,0,0),k0),s("metal","ball",Xe(Uo(.013,.013,.142,8),0,0,0),Bn),s("metal","ball",Xe(ki(.031,.036,.03,14),0,.004,.048),Os),s("lens","ball",Xe(ki(.025,.025,.004,14),0,.004,.0645),[1,1,1],!1),s("metal","ball",Xe(ki(.012,.012,.01,8),.03,.036,.04),[.1,.12,.2]),s("metal","ball",Xe(ki(.019,.023,.045,10),n.lamp[0],n.lamp[1],n.lamp[2]-.022),k0),s("glow","lamp",Xe(ki(.016,.016,.003,10),0,0,.001),[11,9.8,7.6],!1);
  {
    let u=new El(1.25,9,20,6,!0);
    u.translate(0,-9/2,0),u.rotateX(-al),t.add("cone","lamp",u,[1,1,1],!1)
  }
  s("metal","gun",Xe(Tt(.05,.03,.05,.006),0,.012,0),Os),s("metal","gun",Xe(Uo(.012,.012,.07,8),0,-.005,0),Bn),s("metal","gun",Xe(Tt(.052,.046,.13,.008),0,-.032,0),Os),s("shell","gun",Xe(Tt(.054,.012,.05,.003),0,-.02,-.03),Hs);
  for(let l of[-.014,.014])s("metal","gun",Xe(ki(.0085,.0085,.2,8),l,-.032,.16),k0),s("metal","gun",Xe(ki(.012,.012,.03,8),l,-.032,.255),Os);
  s("metal","gun",Xe(Tt(.045,.012,.012,.002),0,-.032,.2),Bn),s("metal","gun",Xe(Tt(.03,.05,.05,.006),.04,-.035,-.02),k0);
  let r=e.build(["shell","metal","glow","lens"]),a=t.build(["disc","cone"]);
  return r.extra=a,r
}
var Jy={
  hp:45,boltDamage:7,boltSpeed:70,burst:3,burstGap:.12,telegraph:.55,cooldown:[1.9,3.3],rangeMin:12,rangeMax:25,altMin:4,altMax:8,maxSpeed:8,patrolSpeed:3,accel:11,spreadFar:.065,spreadNear:.018,fireRange:42,explodeRadius:3,explodeDamage:30
},gn=Jy,rr=new K,yB=new K,Qs=new K,Bo=new K,bB=new K,Wh=new K,W1=new K(0,1,0),GS=new K(0,-1,0),U5=[8,4,.7],XD=[14,1,.35],qS=(n,e)=>{
  let t=(n-e)%(Math.PI*2);
  return t>Math.PI?t-=Math.PI*2:t<-Math.PI&&(t+=Math.PI*2),t
},Ou=(n,e,t)=>n<e?e:n>t?t:n;
function XS(n,e,t,i){
  let s=n.G,o=n.rng,r=t.lensBase.clone(),a=z5(e,{
    shell:t.shell,metal:t.metal,glow:t.glow,lens:r,disc:t.disc,cone:t.cone
  },{
    radius:.9,center:[0,0,0],extra:{
      def:e.extra,radius:10
    }
  }),l=a.bones;
  a.group.rotation.order="YXZ",a.group.visible=!1;
  let c=s.mats.label("G-"+String(i+11),{
    color:"black",font:"stencil",distress:.35
  }),u=.105,f=Math.min(.045,u/(c.aspect||3)),h=new w0(u,f);
  h.rotateX(-Math.PI/2),h.rotateY(Math.PI);
  let p=new ht(h,c.material);
  p.position.set(0,.0985,-.085),p.castShadow=!1,p.receiveShadow=!0,l.body.add(p);
  let d={
    id:0,type:"gull",pos:a.group.position,alive:!1,hp:gn.hp,active:!1,rig:a,lens:r,vel:new K,yaw:0,pitch:0,roll:0,home:new K,lastKnown:new K,sensor:new K,fwd:new K(0,0,1),muzzle:new K,mode:"patrol",los:!1,seeT:0,noSeeT:0,senseT:0,exposure:0,modeT:0,passive:!1,hasToken:!1,orbitA:0,orbitDir:1,orbitR:16,alt:6,hoverY:0,phase:0,ceil:1e9,ceilT:0,flipT:0,avoid:new K,atk:"idle",atkT:0,cool:1,shots:0,smokeT:0,feeler:0,strobeT:0,flare:0,lensC:[U5[0],U5[1],U5[2]],dieT:0,spin:0,lostRotor:0,gy:0,gp:0,loop:null,sweep:0,thr:1,damage(y,b,g,E){
      return d.alive?(d.hp-=y,s.events.emit("enemy:hit",{
        enemy:d,point:b,part:E||"body"
      }),g&&(d.vel.addScaledVector(g,Math.min(3,y*.09)),d.roll+=(o()-.5)*.5,d.pitch+=(o()-.5)*.4),n.provoke(d),d.hp<=0?(m(g),!0):!1):!1
    },_activate(y,b={}){
      d.active=!0,d.alive=!0,d.hp=gn.hp,d.passive=!!b.passive,d.pos.copy(y),d.home.copy(y),d.vel.set(0,0,0),d.yaw=b.yaw??o()*6.283,d.pitch=d.roll=0,d.mode=b.state==="alert"?"investigate":"patrol",d.modeT=8,d.lastKnown.copy(b.target||(s.player?s.player.pos:y)),d.los=!1,d.seeT=d.noSeeT=0,d.exposure=0,d.senseT=o()*.2,d.hasToken=!1,d.orbitDir=o()<.5?1:-1,d.orbitR=gn.rangeMin+2+o()*(gn.rangeMax-gn.rangeMin-5),d.alt=b.hover??gn.altMin+.8+o()*(gn.altMax-gn.altMin-1.6),d.hoverFixed=b.hover!=null,d.patrolR=b.patrolRadius??4+o()*5,d.phase=o()*6.283,d.orbitA=o()*6.283,d.ceil=1e9,d.flipT=3+o()*4,d.atk="idle",d.cool=1+o()*1.5,d.dieT=0,d.spin=0,d.lostRotor=-1,d.flare=0,d.thr=1;
      for(let g=0;
      g<4;
      g++)l["rotor"+g].scale.setScalar(1);
      if(l.lamp.scale.setScalar(1),l.body.rotation.set(0,0,0),a.group.visible=!0,a.group.rotation.set(0,d.yaw,0),s.audio&&s.audio.loop&&!d.loop)try{
        d.loop=s.audio.loop("gull_rotor",{
          pos:d.pos,gain:.5
        })
      }catch{
        d.loop=null
      }
    },_deactivate(){
      if(d.active=!1,d.alive=!1,a.group.visible=!1,n.releaseToken(d),d.loop){
        try{
          d.loop.stop()
        }catch{}
        d.loop=null
      }
    },_raycast(y,b,g,E){
      let T=y.x-d.pos.x,w=(y.y-d.pos.y+.03)*2.3,S=y.z-d.pos.z,R=b.x,z=b.y*2.3,I=b.z,L=R*R+z*z+I*I,U=T*R+w*z+S*I,k=T*T+w*w+S*S-.5*.5,C=U*U-L*k;
      if(C<0)return!1;
      let A=(-U-Math.sqrt(C))/L;
      return A<0||A>g||A>=E.dist?!1:(E.dist=A,E.part="body",E.enemy=d,E.point.copy(y).addScaledVector(b,A),E.normal.copy(E.point).sub(d.pos),E.normal.y*=2.3,E.normal.normalize(),!0)
    },_update(y){
      d.alive?v(y):x(y)
    }
  };
  function m(y){
    d.alive=!1,n.releaseToken(d),d.dieT=0,d.lostRotor=Math.floor(o()*4),l["rotor"+d.lostRotor].scale.setScalar(1e-4),rr.set(N5.rotors[d.lostRotor][0],.05,N5.rotors[d.lostRotor][2]).applyAxisAngle(W1,d.yaw).add(d.pos),s.fx.sparks(rr,W1,14),s.fx.debris(rr,{
      count:3
    }),s.fx.smoke(rr,{
      size:.5,life:1
    }),d.spin=(o()<.5?-1:1)*(5+o()*3),d.vel.y+=1.5,y&&d.vel.addScaledVector(y,2.5),l.lamp.scale.setScalar(1e-4),l.strobeG.scale.setScalar(1e-4),l.strobeR.scale.setScalar(1e-4),l.strobeW.scale.setScalar(1e-4),r.color.setRGB(.3,.05,.02),s.events.emit("enemy:killed",{
      enemy:d,pos:d.pos,type:d.type
    })
  }
  function x(y){
    d.dieT+=y,d.vel.y-=9.5*y,d.vel.x*=1-.4*y,d.vel.z*=1-.4*y,d.spin+=Math.sign(d.spin)*7*y,d.yaw+=d.spin*y,d.roll+=d.spin*.35*y,d.pitch+=.9*y;
    let b=d.vel.length(),g=b*y,E=d.dieT>5||d.pos.y<-3;
    if(!E&&b>.01){
      Qs.copy(d.vel).multiplyScalar(1/b);
      let M=s.physics.raycast(d.pos,Qs,g+.3);
      M&&(d.pos.copy(M.point).addScaledVector(M.normal,.2),E=!0)
    }
    E||d.pos.addScaledVector(d.vel,y),a.group.rotation.set(d.pitch,d.yaw,d.roll);
    for(let M=0;
    M<4;
    M++)M!==d.lostRotor&&(l["rotor"+M].rotation.y+=(M%3===0?1:-1)*30*Math.max(.2,1-d.dieT*.5)*y);
    d.smokeT-=y,d.smokeT<=0&&(d.smokeT=.045,s.fx.smoke(d.pos,{
      size:.45,life:1.3,color:1381914,rise:.6
    }),o()<.5&&(rr.set(o()-.5,o(),o()-.5).normalize(),s.fx.sparks(d.pos,rr,3))),d.loop&&(d.loop.setPos(d.pos),d.loop.setPitch(Math.max(.4,1.25-d.dieT*.4)),d.loop.setGain(.5)),E&&(d.type!=="wasp"&&(s.fx.explosion(d.pos,1.2),s.combat&&s.combat.explode&&s.combat.explode(d.pos,gn.explodeRadius,gn.explodeDamage,"enemy")),n.land(d))
  }
  function v(y){
    let g=n.t;
    d.fwd.set(Math.sin(d.yaw),0,Math.cos(d.yaw)),d.sensor.set(0,-.17,.27).applyAxisAngle(W1,d.yaw).add(d.pos),n.think(d,y,.4);
    const b=n.targetFor(d);
    let E=d.mode==="engage",M=d.hp<gn.hp*.5,_=gn.patrolSpeed,T,w,S;
    if(E&&b){
      _=gn.maxSpeed;
      let q=d.atk!=="idle";
      d.flipT-=y,d.flipT<=0&&(d.flipT=3+o()*5,o()<.6&&(d.orbitDir=-d.orbitDir),d.orbitR=Ou(d.orbitR+(o()-.5)*6,gn.rangeMin+1,gn.rangeMax-2)),d.noSeeT>1.5?(T=d.lastKnown.x,S=d.lastKnown.z,w=d.lastKnown.y+d.alt+1,d.orbitA=Math.atan2(d.pos.z-d.lastKnown.z,d.pos.x-d.lastKnown.x)):(d.orbitA+=d.orbitDir*(q?.9:3.6)/d.orbitR*y,T=b.pos.x+Math.cos(d.orbitA)*d.orbitR,S=b.pos.z+Math.sin(d.orbitA)*d.orbitR,w=b.pos.y+d.alt)
    }else d.mode==="investigate"||d.mode==="search"?(_=5.5,d.orbitA+=.5*y,T=d.lastKnown.x+Math.cos(d.orbitA)*4.5,S=d.lastKnown.z+Math.sin(d.orbitA)*4.5,w=d.lastKnown.y+Math.min(d.alt,5.5)):(d.orbitA+=.28*y*d.orbitDir,T=d.home.x+Math.cos(d.orbitA)*d.patrolR,S=d.home.z+Math.sin(d.orbitA)*d.patrolR,w=d.hoverFixed?d.alt:d.home.y);
    w>d.ceil&&(w=d.ceil),!d.hoverFixed&&w<2.2&&(w=2.2),Bo.set((T-d.pos.x)*2.2-d.vel.x*2.4,(w-d.pos.y)*5-d.vel.y*3.6,(S-d.pos.z)*2.2-d.vel.z*2.4),d.feeler=(d.feeler+1)%3;
    let R=Math.hypot(d.vel.x,d.vel.z);
    if(d.feeler===0&&R>.6){
      Qs.set(d.vel.x/R,0,d.vel.z/R);
      let q=2.2+R*.5,ue=s.physics.raycast(d.pos,Qs,q);
      if(ue){
        let de=1-ue.dist/q;
        d.avoid.copy(ue.normal).multiplyScalar(26*de),d.avoid.y+=9*de,de>.5&&(d.orbitDir=-d.orbitDir,d.flipT=2.5)
      }
    }else if(d.feeler===1){
      let q=s.physics.raycast(d.pos,GS,2.4);
      q&&!d.hoverFixed&&(d.avoid.y+=(2.4-q.dist)*10)
    }else if(d.feeler===2&&(d.ceilT-=y*3,d.ceilT<=0)){
      d.ceilT=.35;
      let q=s.physics.raycast(d.pos,W1,4);
      d.ceil=q?d.pos.y+q.dist-1.3:1e9
    }
    Bo.add(d.avoid),d.avoid.multiplyScalar(Math.exp(-6*y)),M&&(Bo.x+=Math.sin(g*7.3+d.phase)*5,Bo.z+=Math.cos(g*6.1+d.phase)*5,Bo.y+=Math.sin(g*9.7)*3);
    let z=Bo.length();
    z>gn.accel&&Bo.multiplyScalar(gn.accel/z),d.vel.addScaledVector(Bo,y);
    let I=d.vel.length();
    I>_&&(d.vel.multiplyScalar(_/I),I=_);
    for(let q=0;
    q<3;
    q++){
      let ue=q===0?d.vel.x:q===1?d.vel.y:d.vel.z;
      if(Math.abs(ue)<.02)continue;
      let de=ue>0?1:-1,$=q===1?.35:.62;
      Qs.set(q===0?de:0,q===1?de:0,q===2?de:0);
      let se=s.physics.raycast(d.pos,Qs,Math.abs(ue)*y+$);
      se&&(d.vel.setComponent(q,-ue*.25),d.avoid.setComponent(q,d.avoid.getComponent(q)-de*8),se.dist<$&&d.pos.setComponent(q,d.pos.getComponent(q)-de*($-se.dist)))
    }
    if(d.pos.addScaledVector(d.vel,y),!d.hoverFixed){
      let q=s.physics.groundHeight(d.pos.x,d.pos.z,d.pos.y+.5)+1.1;
      d.pos.y<q&&(d.pos.y=q,d.vel.y<0&&(d.vel.y=0))
    }
    let L=d.yaw;
    if((E||d.mode==="search"||d.mode==="investigate")&&b){
      let q=E&&d.noSeeT<1.5?b.pos:d.lastKnown;
      L=Math.atan2(q.x-d.pos.x,q.z-d.pos.z)
    }else R>.4&&(L=Math.atan2(d.vel.x,d.vel.z));
    let U=qS(L,d.yaw);
    d.yaw+=Ou(U,-3.2*y,3.2*y);
    let k=Math.cos(d.yaw),C=Math.sin(d.yaw),A=Bo.x*C+Bo.z*k,F=Bo.x*k-Bo.z*C,H=Ou(A*.04,-.42,.42),N=Ou(-F*.04,-.42,.42);
    M&&(H+=Math.sin(g*11+d.phase)*.1,N+=Math.cos(g*8.7+d.phase*2)*.13);
    let Z=1-Math.exp(-7*y);
    d.pitch+=(H-d.pitch)*Z,d.roll+=(N-d.roll)*Z,a.group.rotation.set(d.pitch,d.yaw,d.roll),l.body.position.y=Math.sin(g*2.1+d.phase)*.045+Math.sin(g*3.7+d.phase*1.7)*.018,d.thr+=(1+Ou(Bo.y*.03,-.25,.4)+R*.02-d.thr)*Z;
    let Q=41*d.thr*y;
    l.rotor0.rotation.y+=Q,l.rotor1.rotation.y-=Q*1.03,l.rotor2.rotation.y-=Q*.98,l.rotor3.rotation.y+=Q*1.01;
    let W=(g*.9+d.phase*.1)%1,J=W<.05||W>.13&&W<.18?1:1e-4;
    if(l.strobeR.scale.setScalar(J),l.strobeG.scale.setScalar(J),l.strobeW.scale.setScalar(W>.5&&W<.56?1:1e-4),E&&b)Wh.set(b.pos.x,b.pos.y+1.1,b.pos.z);
    else if(d.mode!=="patrol")d.sweep+=y,Wh.set(d.lastKnown.x+Math.sin(d.sweep*.9)*3,d.lastKnown.y,d.lastKnown.z+Math.cos(d.sweep*.7)*3);
    else{
      d.sweep+=y;
      let q=d.yaw+Math.sin(d.sweep*.5+d.phase)*.9;
      Wh.set(d.pos.x+Math.sin(q)*5,d.pos.y-(d.hoverFixed?1.6:5),d.pos.z+Math.cos(q)*5)
    }
    rr.copy(Wh).sub(d.sensor);
    let G=rr.x*k-rr.z*C,te=rr.x*C+rr.z*k,oe=rr.y,ee=Math.atan2(G,te),le=Ou(Math.atan2(-oe,Math.hypot(G,te)),-.5,1.5),xe=1-Math.exp(-9*y);
    d.gy+=qS(ee,d.gy)*xe,d.gp+=(le-d.gp)*xe,l.gimbalYaw.rotation.y=d.gy,l.ball.rotation.x=d.gp-d.pitch,l.gun.rotation.x=Ou(d.gp,-.2,1.3)-d.pitch;
    let j=E?XD:U5,O=1+d.flare*3.2+(E?0:Math.sin(g*3+d.phase)*.15);
    for(let q=0;
    q<3;
    q++)d.lensC[q]+=(j[q]-d.lensC[q])*(1-Math.exp(-8*y));
    if(r.color.setRGB(d.lensC[0]*O,d.lensC[1]*O,d.lensC[2]*O),d.flare=Math.max(0,d.flare-y*1.5),d.muzzle.set(0,-.12,.17).applyAxisAngle(W1,d.yaw).add(d.pos),d.cool-=y,d.atk==="idle")E&&d.los&&d.cool<=0&&b&&b.alive&&Math.abs(U)<.35&&d.pos.distanceTo(b.pos)<gn.fireRange&&n.requestToken(d)&&(d.atk="tele",d.atkT=gn.telegraph,s.events.emit("enemy:telegraph",{
      enemy:d,type:"gull",time:gn.telegraph,pos:d.pos
    }));
    else if(d.atk==="tele")d.atkT-=y,d.flare=Math.min(1,d.flare+y*4.5),E?d.atkT<=0&&(d.atk="burst",d.shots=gn.burst,d.atkT=0,d.lead=.2+o()*.65):(d.atk="idle",n.releaseToken(d));
    else if(d.atk==="burst"&&(d.atkT-=y,d.flare=1,d.atkT<=0)){
      if(d.atkT=gn.burstGap,d.shots--,b){
        let q=d.muzzle.distanceTo(b.pos),ue=q/gn.boltSpeed;
        Wh.set(b.pos.x+b.vel.x*ue*d.lead,b.pos.y+1.05,b.pos.z+b.vel.z*ue*d.lead),Qs.copy(Wh).sub(d.muzzle).normalize();
        let de=(gn.spreadFar+(gn.spreadNear-gn.spreadFar)*d.exposure)*(1+n.playerSpeed*.45)*(M?1.5:1);
        Qs.x+=(o()-.5)*2*de,Qs.y+=(o()-.5)*2*de,Qs.z+=(o()-.5)*2*de,Qs.normalize(),n.fireBolt(d.muzzle,Qs,d),s.fx.muzzleFlash(d.muzzle,Qs,{
          scale:.55
        }),s.events.emit("enemy:fire",{
          enemy:d,pos:d.muzzle,dir:Qs,type:"gull"
        }),d.vel.addScaledVector(Qs,-.35)
      }
      d.shots<=0&&(d.atk="idle",d.cool=gn.cooldown[0]+o()*(gn.cooldown[1]-gn.cooldown[0]),n.releaseToken(d))
    }
    M&&(d.smokeT-=y,d.smokeT<=0&&(d.smokeT=.16,s.fx.smoke(d.pos,{
      size:.3,life:1.1,color:2500652,rise:.8
    }),o()<.15&&s.fx.sparks(d.pos,GS,2))),d.loop&&(d.loop.setPos(d.pos),d.loop.setPitch(.85+d.thr*.2+(M?Math.sin(g*13)*.05:0)))
  }
  return d
}
var tb={
  hp:140,shotDamage:5,burst:4,burstGap:.11,telegraph:.5,cooldown:[1.8,3],runSpeed:4.5,stalkSpeed:2,patrolSpeed:1.5,accel:7,turnRate:2.5,rangeMin:8,rangeMax:18,spreadFar:.12,spreadNear:.045,lungeRange:3,lungeDamage:15,lungeCooldown:3.5,lungeSpeed:9.5,replan:.6,smokeBelow:.4
},c0=tb,Yn=Ky,_s=new K,Gh=new K,Ho=new K,Oo=new K,YS=new K,G1=new K,Qy=new K(0,1,0),B5={
  abd:0,hip:0,knee:0,reach:0
},H5=[8,4,.7],YD=[14,1,.35],O5=(n,e)=>{
  let t=(n-e)%(Math.PI*2);
  return t>Math.PI?t-=Math.PI*2:t<-Math.PI&&(t+=Math.PI*2),t
},bo=(n,e,t)=>n<e?e:n>t?t:n,V5=[[0,3],[1,2]];
function ll(n,e,t,i,s){
  return n.v+=((e-n.x)*t-n.v*i)*s,n.x+=n.v*s,n.x
}
function jS(n,e,t,i){
  let s=n.G,o=n.rng,r=t.lensBase.clone(),a=z5(e,{
    shell:t.shell,metal:t.metal,glow:t.glow,lens:r
  },{
    radius:1.5,center:[0,.6,0]
  }),l=a.bones;
  a.group.visible=!1;
  let c=[],u=[],f=[];
  for(let k=0;
  k<4;
  k++)c.push(l["abd"+Yn.legs[k]]),u.push(l["thigh"+Yn.legs[k]]),f.push(l["shin"+Yn.legs[k]]);
  let h=s.mats.label("H-"+String(i+3).padStart(2,"0"),{
    color:"black",font:"stencil",distress:.3
  }),p=.2,d=Math.min(.085,p/(h.aspect||3)),m=new w0(p,d);
  m.rotateY(Math.PI/2),m.translate(.1675,.03,-.085);
  let x=new w0(p,d);
  x.rotateY(-Math.PI/2),x.translate(-.1675,.03,-.085);
  let v=n.mergeSimple([m,x]),y=new ht(v,h.material);
  y.castShadow=!1,y.receiveShadow=!0,l.body.add(y);
  let b=[0,1,2,3].map(()=>({
    p:new K,from:new K,to:new K,slide:new K
  })),g={
    id:0,type:"hound",pos:a.group.position,alive:!1,hp:c0.hp,active:!1,rig:a,lens:r,feet:b,yaw:0,speed:0,yawRate:0,home:new K,lastKnown:new K,goal:new K,firePos:new K,firePlayer:new K,sensor:new K,fwd:new K(0,0,1),muzzle:new K,headPos:new K,push:new K,mode:"patrol",los:!1,seeT:0,noSeeT:0,senseT:0,exposure:0,modeT:0,passive:!1,hasToken:!1,es:"move",esT:0,cool:1,shots:0,bursts:0,lungeCd:0,path:null,wp:0,planT:0,hasGoal:!1,waitT:0,moveT:0,stuckT:0,sw:-1,swT:0,swDur:.2,lastPair:1,idleT:0,lift:.08,sY:{
      x:0,v:0
    },sP:{
      x:0,v:0
    },sR:{
      x:0,v:0
    },sL:{
      x:0,v:0
    },sA:{
      x:0,v:0
    },sA2:{
      x:0,v:0
    },crouch:0,tyaw:0,tpitch:0,hyaw:0,hpitch:0,flare:0,lensC:[H5[0],H5[1],H5[2]],smokeT:0,phase:0,scan:0,dieT:0,vy:0,dieRoll:0,diePitch:0,wreck:!1,sink:0,loop:null,prevSpeed:0,maxSpeed:c0.patrolSpeed,damage(k,C,A,F){
      if(!g.alive)return!1;
      if(g.hp-=k,s.events.emit("enemy:hit",{
        enemy:g,point:C,part:F||"body"
      }),A){
        let H=Math.cos(g.yaw),N=Math.sin(g.yaw),Z=Math.min(1.6,k/28),Q=A.x*N+A.z*H,W=A.x*H-A.z*N;
        g.sL.v+=W*1.4*Z,g.sR.v+=-W*3.2*Z,g.sP.v+=Q*2.4*Z*(F==="weak"?1.6:1),g.sY.v-=.5*Z
      }
      return n.provoke(g),g.hp<=0?(L(A),!0):!1
    },_activate(k,C={}){
      g.active=!0,g.alive=!0,g.wreck=!1,g.hp=c0.hp,g.passive=!!C.passive,g.sink=0,g.pos.copy(k),g.pos.y=s.physics.groundHeight(k.x,k.z,k.y+1),g.home.copy(g.pos),g.yaw=C.yaw??o()*6.283,g.speed=0,g.yawRate=0,g.push.set(0,0,0),g.mode=C.state==="alert"?"investigate":"patrol",g.modeT=10,g.modeSeen=g.mode,g.lastKnown.copy(C.target||(s.player?s.player.pos:k)),g.los=!1,g.seeT=g.noSeeT=0,g.exposure=0,g.senseT=o()*.2,g.hasToken=!1,g.patrolR=C.patrolRadius??7,g.patrolLine=C.patrolLine||null,g.patrolI=0,g.es="move",g.cool=.6+o(),g.lungeCd=.3,g.path=null,g.hasGoal=!1,g.waitT=o()*1.5,g.planT=0,g.sw=-1,g.idleT=0,g.crouch=0,g.feelT=0,g.blocked=!1,g.flare=0,g.phase=o()*6.283,g.dieT=0,g.tyaw=g.hyaw=0,g.tpitch=g.hpitch=0;
      for(let A of[g.sY,g.sP,g.sR,g.sL,g.sA,g.sA2])A.x=0,A.v=0;
      for(let A=0;
      A<4;
      A++)E(b[A].p,A,g.pos.x,g.pos.z,g.yaw);
      if(l.neck.rotation.set(0,0,0),l.gun.rotation.set(0,0,0),a.group.visible=!0,I(.016),s.audio&&s.audio.loop&&!g.loop)try{
        g.loop=s.audio.loop("hound_servo",{
          pos:g.pos,gain:0
        })
      }catch{
        g.loop=null
      }
    },_deactivate(){
      if(g.active=!1,g.alive=!1,g.wreck=!1,a.group.visible=!1,n.releaseToken(g),g.loop){
        try{
          g.loop.stop()
        }catch{}
        g.loop=null
      }
    },_raycast(k,C,A,F){
      let H=!1;
      KS(k,C,g.headPos,.155,A,F)&&(F.part="weak",F.enemy=g,H=!0);
      let N=Math.cos(g.yaw),Z=Math.sin(g.yaw),Q=g.pos.y+Yn.stand+g.sY.x-g.crouch;
      return _s.set(g.pos.x-Z*.45,Q+.03,g.pos.z-N*.45),Gh.set(g.pos.x+Z*.47,Q+.03,g.pos.z+N*.47),ZS(k,C,_s,Gh,.27,A,F)&&(F.part="body",F.enemy=g,H=!0),_s.y=Gh.y=g.pos.y+(Q-g.pos.y)*.45,ZS(k,C,_s,Gh,.25,A,F)&&(F.part="body",F.enemy=g,H=!0),H
    },_update(k){
      g.alive?S(k):U(k)
    }
  };
  function E(k,C,A,F,H){
    let N=Yn.side[C]*Yn.footX,Z=Yn.footZ[C],Q=Math.cos(H),W=Math.sin(H);
    return k.set(A+N*Q+Z*W,0,F-N*W+Z*Q),k
  }
  function M(k,C){
    !C&&g.hasGoal&&g.goal.distanceToSquared(k)<.25||(g.goal.copy(k),g.hasGoal=!0,g.planT=0,g.stuckT=0)
  }
  function _(){
    g.planT=c0.replan+o()*.15;
    let k=null;
    try{
      k=s.physics.nav.findPath(g.pos,g.goal)
    }catch{
      k=null
    }
    g.path=k&&k.length?k:null,g.wp=0,g.path&&g.path.length>1&&g.path[0].distanceToSquared(g.pos)<.36&&(g.wp=1)
  }
  function T(k,C){
    if(!g.hasGoal)return g.maxSpeed=0,!0;
    g.planT-=k,g.planT<=0&&_();
    let A=g.goal;
    if(g.path){
      for(;
      g.wp<g.path.length-1&&Math.hypot(g.path[g.wp].x-g.pos.x,g.path[g.wp].z-g.pos.z)<.55;
      )g.wp++;
      A=g.path[Math.min(g.wp,g.path.length-1)]
    }
    let F=g.goal.x-g.pos.x,H=g.goal.z-g.pos.z,N=Math.hypot(F,H);
    if(N<.45)return g.hasGoal=!1,g.maxSpeed=0,!0;
    let Z=A.x-g.pos.x,Q=A.z-g.pos.z;
    g.wantYaw=Math.atan2(Z,Q);
    let W=Math.abs(O5(g.wantYaw,g.yaw));
    return g.maxSpeed=W>1.1?0:Math.min(C*(1-W*.5),.4+N*2.6),!1
  }
  function w(){
    let k=n.targetFor(g);
    if(!k)return;
    let C=1/0,A=k.eye||k.pos,F=(Z,Q)=>{
      let W=Math.hypot(Z.x-k.pos.x,Z.z-k.pos.z);
      if(W<c0.rangeMin||W>c0.rangeMax||s.physics.nav.isWalkable&&!s.physics.nav.isWalkable(Z.x,Z.z))return;
      let J=Math.hypot(Z.x-g.pos.x,Z.z-g.pos.z)*.9+Q+o()*3,G=Z.x-k.pos.x,te=Z.z-k.pos.z;
      for(let oe of n.list){
        if(oe===g||!oe.alive||oe.type!=="hound"||oe.mode!=="engage")continue;
        let ee=oe.es==="move"?oe.firePos:oe.pos,le=ee.x-k.pos.x,xe=ee.z-k.pos.z,j=(G*le+te*xe)/(Math.hypot(G,te)*Math.hypot(le,xe)+1e-4);
        j>.86&&(J+=14*(j-.86)/.14),Math.hypot(Z.x-ee.x,Z.z-ee.z)<3&&(J+=16)
      }
      J>=C||(G1.set(Z.x,Z.y+.95,Z.z),s.physics.lineOfSight(G1,A)||(J+=22),J<C&&(C=J,g.firePos.set(Z.x,Z.y,Z.z)))
    },H=s.level&&s.level.coverPoints;
    if(H)for(let Z=0;
    Z<H.length;
    Z++)F(H[Z],-2);
    for(let Z=0;
    Z<7;
    Z++){
      let Q=s.physics.nav.randomPoint(k.pos,c0.rangeMax);
      Q&&F(Q,0)
    }
    let N=Math.atan2(g.pos.z-k.pos.z,g.pos.x-k.pos.x);
    for(let Z=0;
    Z<5;
    Z++){
      let Q=N+(o()-.5)*2.6,W=c0.rangeMin+1+o()*(c0.rangeMax-c0.rangeMin-2);
      Oo.set(k.pos.x+Math.cos(Q)*W,k.pos.y,k.pos.z+Math.sin(Q)*W),Oo.y=s.physics.groundHeight(Oo.x,Oo.z,k.pos.y+1),F(Oo,1)
    }
    C===1/0&&g.firePos.copy(g.pos),g.firePlayer.copy(k.pos),M(g.firePos,!0),g.es="move",g.esT=0,g.moveT=0,g.bursts=0
  }
  function S(k){
    let A=n.t;
    g.fwd.set(Math.sin(g.yaw),0,Math.cos(g.yaw)),g.sensor.copy(g.headPos),n.think(g,k,.55),g.mode!==g.modeSeen&&(g.modeSeen=g.mode,g.hasGoal=!1,g.path=null,g.waitT=0,g.mode==="engage"?w():(g.es==="tele"||g.es==="burst")&&(n.releaseToken(g),g.es="move")),g.wantYaw=g.yaw,g.maxSpeed=0,g.cool-=k,g.lungeCd-=k;
    const C=n.targetFor(g);
    let F=null,H=null,N=0,Z=!1,Q=C?Math.hypot(C.pos.x-g.pos.x,C.pos.z-g.pos.z):1e9;
    if(g.mode==="patrol"){
      if(g.hasGoal)T(k,c0.patrolSpeed)&&(g.waitT=1.5+o()*3);
      else if(g.waitT-=k,g.waitT<=0)if(g.patrolLine)g.patrolI=(g.patrolI+1)%g.patrolLine.length,M(g.patrolLine[g.patrolI],!0);
      else{
        let D=s.physics.nav.randomPoint(g.home,g.patrolR);
        D?M(D,!0):g.waitT=1
      }
    }else if(g.mode==="investigate"||g.mode==="search"){
      H=g.lastKnown;
      let D=Math.hypot(g.lastKnown.x-g.pos.x,g.lastKnown.z-g.pos.z);
      D>2.2?(M(g.lastKnown),T(k,D<8?c0.stalkSpeed:c0.runSpeed)):(g.hasGoal=!1,g.scan+=k,g.wantYaw=g.yaw+Math.sin(g.scan*.8)*.9,H=null)
    }else if(C){
      F=C.pos,H=C.pos;
      let D=Math.atan2(C.pos.x-g.pos.x,C.pos.z-g.pos.z);
      if(g.type==="warden"){
 const locked=g.reefCast?.move;
 g.es=locked?"tele":"aim";g.wantYaw=D;
 if(!locked&&(!g.los||Q>5.6)){
   if(!g.hasGoal||g.planT<=0||g.goal.distanceToSquared(C.pos)>6.25)M(C.pos);
   T(k,c0.runSpeed);
   if(g.los&&Q<24){g.wantYaw=D;if(g.cool<.45)g.maxSpeed=0}
 }else g.hasGoal=false;
 if(locked){N=.106;g.speed*=Math.exp(-14*k);g.flare=1}
}else switch((g.es==="move"||g.es==="aim"||g.es==="cool")&&Q<c0.lungeRange&&g.lungeCd<=0&&C.alive&&(g.es="wind",g.esT=.28,n.releaseToken(g),s.events.emit("enemy:telegraph",{
        enemy:g,type:g.type,time:.28,pos:g.pos,melee:!0
      })),g.es){
        case"move":{
          g.moveT+=k;
          let B=T(k,c0.runSpeed),X=Q>c0.rangeMin-1&&Q<c0.rangeMax+2;
          B||g.moveT>1.4&&g.los&&X&&o()<k*.7||g.moveT>7?(g.es="aim",g.esT=0,g.hasGoal=!1):C.pos.distanceToSquared(g.firePlayer)>49&&w();
          break
        }case"aim":case"cool":{
          g.wantYaw=D,g.esT+=k;
          let aimErr=Math.abs(O5(D-g.yaw,g.tyaw));
          g.los?Q<c0.rangeMin-3&&g.esT>.8?w():g.cool<=0&&C.alive&&aimErr<.095&&g.esT>.24&&n.requestToken(g)&&(g.es="tele",g.esT=c0.telegraph,s.events.emit("enemy:telegraph",{
            enemy:g,type:g.type,time:c0.telegraph,pos:g.pos
          })):(g.noSeeT>1.1||g.esT>3)&&w();
          break
        }case"tele":{
          g.wantYaw=D,g.esT-=k,g.flare=Math.min(1,g.flare+k*5),N=g.type==="warden"?.14:.06;
          let aimErr=Math.abs(O5(D-g.yaw,g.tyaw));
          if(!g.los||aimErr>.3){
            g.es="aim",g.esT=0,n.releaseToken(g)
          }else g.esT<=0&&(g.es="burst",g.shots=c0.burst,g.esT=0);
          break
        }case"burst":{
          g.wantYaw=D,g.esT-=k,g.flare=1,N=g.type==="warden"?.12:.05;
          let aimErr=Math.abs(O5(D-g.yaw,g.tyaw));
          if(!g.los||aimErr>.34){
            g.es="aim",g.esT=0,n.releaseToken(g)
          }else{
            g.esT<=0&&(g.esT=c0.burstGap,g.shots--,R(C)),g.shots<=0&&(n.releaseToken(g),g.cool=c0.cooldown[0]+o()*(c0.cooldown[1]-c0.cooldown[0]),g.bursts++,g.bursts>=1+(o()<.4?1:0)?w():(g.es="cool",g.esT=0))
          }break
        }case"wind":{
          g.wantYaw=D,g.esT-=k,N=.16,g.sP.v+=3*k,g.esT<=0&&(g.es="lunge",g.esT=.36,g.speed=c0.lungeSpeed,g.yaw=D);
          break
        }case"lunge":{
          Z=!0,g.esT-=k,g.wantYaw=D,g.maxSpeed=c0.lungeSpeed,g.speed=c0.lungeSpeed,Q<1.35&&C.alive&&(C.damage(c0.lungeDamage,g.pos),s.events.emit("enemy:melee",{
            enemy:g,pos:g.pos
          }),g.esT=0,g.sP.v-=4),g.esT<=0&&(g.es="recover",g.esT=.55,g.lungeCd=c0.lungeCooldown,g.speed*=.3);
          break
        }case"recover":{
          g.esT-=k,g.wantYaw=D,g.esT<=0&&w();
          break
        }
      }
    }
    let W=O5(g.wantYaw,g.yaw),J=bo(W*6,-c0.turnRate,c0.turnRate)*(Z?2:1);
    g.yawRate+=(J-g.yawRate)*(1-Math.exp(-10*k)),g.yaw+=g.yawRate*k;
    let G=g.maxSpeed>g.speed?c0.accel:-c0.accel*1.4;
    g.prevSpeed=g.speed,g.speed=Z?g.speed:bo(g.speed+G*k,0,Math.max(g.maxSpeed,0)),!Z&&G<0&&g.speed<g.maxSpeed&&(g.speed=g.maxSpeed);
    let te=Math.sin(g.yaw),oe=Math.cos(g.yaw);
    for(let D of n.list){
      if(D===g||D.type!=="hound"||!D.active)continue;
      let B=g.pos.x-D.pos.x,X=g.pos.z-D.pos.z,re=Math.hypot(B,X);
      if(re<1.7&&re>.001){
        let Y=(1.7-re)*2.2/re;
        g.push.x+=B*Y*k*6,g.push.z+=X*Y*k*6
      }
    }
    if(C&&!Z&&Q<1.25&&Q>.001){
      let D=(1.25-Q)*3/Q;
      g.push.x+=(g.pos.x-C.pos.x)*D*k*6,g.push.z+=(g.pos.z-C.pos.z)*D*k*6
    }
    g.push.multiplyScalar(Math.exp(-5*k));
    let ee=g.pos.x+(te*g.speed+g.push.x)*k,le=g.pos.z+(oe*g.speed+g.push.z)*k,xe=s.physics.nav;
    if(g.feelT-=k,g.feelT<=0&&g.speed>.3){
      g.feelT=.12,Oo.set(g.pos.x,g.pos.y+.55,g.pos.z),Ho.set(te,0,oe);
      let D=s.physics.raycast(Oo,Ho,.75+g.speed*.12);
      g.blocked=!!D
    }else g.speed<=.3&&(g.blocked=!1);
    (xe.isWalkable&&!xe.isWalkable(ee,le)||g.blocked&&!Z||g.blocked&&Z&&g.esT<.3)&&(g.blocked?(ee=g.pos.x+g.push.x*k,le=g.pos.z+g.push.z*k,g.yawRate+=(g.phase>3.14?1:-1)*4*k):xe.isWalkable(ee,g.pos.z)?le=g.pos.z:xe.isWalkable(g.pos.x,le)?ee=g.pos.x:(ee=g.pos.x,le=g.pos.z),g.speed*=.6,g.stuckT+=k,g.stuckT>.5&&(g.stuckT=0,g.planT=0,g.mode==="engage"&&g.es==="move"?w():g.mode==="patrol"&&(g.hasGoal=!1))),g.pos.x=ee,g.pos.z=le,g.pos.y+=(s.physics.groundHeight(ee,le,g.pos.y+.6)-g.pos.y)*(1-Math.exp(-12*k)),z(k),g.crouch+=(N-g.crouch)*(1-Math.exp(-12*k));
    let j=Math.cos(g.yaw),O=Math.sin(g.yaw),q=0,ue=0,de=0,$=.05,se=g.pos.y+Yn.stand+g.sY.x-g.crouch;
    if(F){
      let D=F.x-g.pos.x,B=F.z-g.pos.z,X=F.y+1-(se+.25);
      q=Math.atan2(D*j-B*O,D*O+B*j),ue=bo(Math.atan2(-X,Math.hypot(D,B)),-.9,.35)
    }else g.scan+=k*.5,q=Math.sin(g.scan*.9+g.phase)*1.1;
    if(H){
      let D=H.x-g.pos.x,B=H.z-g.pos.z,X=H.y+1.2-(se+.2);
      de=bo(Math.atan2(D*j-B*O,D*O+B*j),-1.2,1.2),$=bo(Math.atan2(-X,Math.hypot(D,B)),-.6,.5)
    }else de=Math.sin(n.t*.7+g.phase)*.5+bo(g.yawRate*.25,-.6,.6);
    let fe=bo(4.5*k,0,1);
    g.tyaw+=bo(O5(q,g.tyaw),-fe,fe),g.tpitch+=(ue-g.tpitch)*(1-Math.exp(-10*k));
    let me=1-Math.exp(-7*k);
    g.hyaw+=(de-g.hyaw)*me,g.hpitch+=($-g.hpitch)*me,I(k);
    let ge=(n.t*(g.mode==="patrol"?.8:2.2)+g.phase)%1;
    l.beacon.scale.setScalar(ge<.12||ge>.22&&ge<.3?1:1e-4);
    let ce=g.mode==="engage"?YD:H5,P=1+g.flare*3.5;
    for(let D=0;
    D<3;
    D++)g.lensC[D]+=(ce[D]-g.lensC[D])*(1-Math.exp(-8*k));
    r.color.setRGB(g.lensC[0]*P,g.lensC[1]*P,g.lensC[2]*P),g.flare=Math.max(0,g.flare-k*2),g.hp<c0.hp*c0.smokeBelow&&(g.smokeT-=k,g.smokeT<=0&&(g.smokeT=.2,_s.set(g.pos.x-te*.3,se+.2,g.pos.z-oe*.3),s.fx.smoke(_s,{
      size:.35,life:1.3,color:2303272,rise:.9
    }),o()<.2&&s.fx.sparks(_s,Qy,3))),g.loop&&(g.loop.setPos(g.pos),g.loop.setGain(bo(.12+g.speed*.12+Math.abs(g.yawRate)*.1,0,.8)),g.loop.setPitch(.8+g.speed*.08))
  }
  function R(k){
    let tyW=g.yaw+g.tyaw,C=Math.cos(tyW),A=Math.sin(tyW);
    Oo.setFromMatrixPosition(l.gun.matrixWorld),(Oo.lengthSq()<1e-6||Math.abs(Oo.x-g.pos.x)>2)&&Oo.set(g.pos.x,g.pos.y+Yn.stand+.25,g.pos.z),G1.set(k.pos.x,k.pos.y+1,k.pos.z),Ho.copy(G1).sub(Oo).normalize();
    let hL=Math.hypot(Ho.x,Ho.z)||1;
    let aimY=Math.atan2(Ho.x,Ho.z),errY=O5(aimY,tyW);
    if(Math.abs(errY)>.22){
      let clY=tyW+Math.sign(errY)*.22;
      Ho.x=Math.sin(clY)*hL;
      Ho.z=Math.cos(clY)*hL;
      Ho.normalize()
    }
    g.muzzle.copy(Oo).addScaledVector(Ho,.46);
    let F=(c0.spreadFar+(c0.spreadNear-c0.spreadFar)*g.exposure)*(1+n.playerSpeed*.3);
    Ho.x+=(o()-.5)*2*F,Ho.y+=(o()-.5)*2*F,Ho.z+=(o()-.5)*2*F,Ho.normalize();
    let H=s.physics.raycast(g.muzzle,Ho,200),Z=s.combat.enemyShot(g.muzzle,Ho,{
      damage:c0.shotDamage,range:200
    })?g.muzzle.distanceTo(G1):H?H.dist:90;
    YS.copy(g.muzzle).addScaledVector(Ho,Z),s.fx.tracer(g.muzzle,YS,{
      color:16760944,speed:260,width:.035
    }),s.fx.muzzleFlash(g.muzzle,Ho,{
      scale:.9
    }),s.render&&s.render.lightPool&&s.render.lightPool.flash(g.muzzle,16756832,22,7,.05),s.events.emit("enemy:fire",{
      enemy:g,pos:g.muzzle,dir:Ho,type:g.type
    }),g.sP.v+=1.1,g.sY.v-=.25
  }
  function z(k){
    let C=Math.sin(g.yaw)*g.speed+g.push.x,A=Math.cos(g.yaw)*g.speed+g.push.z,F=g.speed>.15||Math.abs(g.yawRate)>.25;
    if(g.sw<0){
      g.idleT=F?0:g.idleT+k;
      let H=g.speed+Math.abs(g.yawRate)*.5,N=bo(.27-H*.026,.14,.27),Z=-1,Q=0;
      for(let J=0;
      J<2;
      J++){
        let G=0;
        for(let te of V5[J]){
          E(_s,te,g.pos.x+C*N,g.pos.z+A*N,g.yaw+g.yawRate*N);
          let oe=Math.hypot(_s.x-b[te].p.x,_s.z-b[te].p.z);
          oe>G&&(G=oe)
        }
        J!==g.lastPair&&(G*=1.25),G>Q&&(Q=G,Z=J)
      }
      let W=F?.09:g.idleT>.25?.035:1e9;
      if(Z>=0&&Q>W){
        g.sw=Z,g.swT=0,g.swDur=N,g.lift=.065+Math.min(.09,H*.02);
        for(let J of V5[Z]){
          let G=b[J];
          G.from.copy(G.p),E(G.to,J,g.pos.x+C*N*1.5,g.pos.z+A*N*1.5,g.yaw+g.yawRate*N*1.5),G.to.y=s.physics.groundHeight(G.to.x,G.to.z,g.pos.y+.6)
        }
      }
    }else{
      g.swT+=k/g.swDur;
      let H=g.swT>=1?1:g.swT,N=H*H*(3-2*H);
      for(let Z of V5[g.sw]){
        let Q=b[Z];
        Q.p.lerpVectors(Q.from,Q.to,N),Q.p.y+=Math.sin(Math.PI*H)*g.lift
      }
      if(g.swT>=1){
        let Z=b[V5[g.sw][0]];
        s.events.emit("enemy:step",{
          pos:Z.p,type:g.type,enemy:g,speed:g.speed
        }),g.sY.v-=.12+g.speed*.03,g.lastPair=g.sw,g.sw=-1
      }
    }
  }
  function I(k){
    let C=Math.cos(g.yaw),A=Math.sin(g.yaw),F=(b[0].p.y+b[1].p.y)*.5,H=(b[2].p.y+b[3].p.y)*.5,N=(b[0].p.y+b[2].p.y)*.5,Z=(b[1].p.y+b[3].p.y)*.5,Q=(F+H)*.5-g.pos.y,W=k>0?(g.speed-g.prevSpeed)/k:0,J=Math.atan2(H-F,.8)*.6+bo(W*.006,-.07,.07),G=Math.atan2(N-Z,.55)*.6+bo(g.yawRate*g.speed*.02,-.12,.12),te=Q*.45-Math.min(.05,g.speed*.011);
    g.alive||(J=g.diePitch,G=g.dieRoll,te=0),g.alive&&(ll(g.sY,te,160,17,k),ll(g.sP,J,130,15,k),ll(g.sR,G,130,15,k),ll(g.sL,0,110,13,k));
    let oe=g.alive?Math.sin(n.t*1.7+g.phase)*.004:0,ee=g.sL.x,le=Yn.stand+g.sY.x-g.crouch+oe,xe=g.sP.x,j=g.sR.x;
    a.group.rotation.y=g.yaw,l.body.position.set(ee,le,0),l.body.rotation.set(xe,0,j),l.turret.rotation.y=g.tyaw,l.gun.rotation.x=g.tpitch-xe*.5,l.head.rotation.set(g.hpitch,g.hyaw,0),ll(g.sA,bo(-W*.03-xe,-.6,.6),60,5,k),ll(g.sA2,bo(g.yawRate*.12-j,-.6,.6),60,5,k),l.antenna.rotation.set(g.sA.x,0,g.sA2.x);
    let O=Math.cos(xe),q=Math.sin(xe),ue=Math.cos(j),de=Math.sin(j);
    for(let $=0;
    $<4;
    $++){
      let se=b[$].p,fe=se.x-g.pos.x,me=se.y+Yn.footR*.6-g.pos.y,ge=se.z-g.pos.z,ce=fe*C-ge*A-ee,P=me-le,D=fe*A+ge*C,B=P*O+D*q,X=-P*q+D*O,re=ce*ue+B*de,Y=-ce*de+B*ue;
      US(B5,re-Yn.side[$]*Yn.hipX,Y-Yn.hipY,X-Yn.fore[$]*Yn.hipZ,Yn.side[$],Yn.l0,Yn.L1,Yn.L2-Yn.footR*.6),c[$].rotation.z=B5.abd,u[$].rotation.x=B5.hip,f[$].rotation.x=B5.knee
    }
    a.group.updateMatrixWorld(!0),g.headPos.setFromMatrixPosition(l.head.matrixWorld)
  }
  function L(k){
    g.alive=!1,n.releaseToken(g),g.dieT=0,g.vy=0,g.es="move",l.beacon.scale.setScalar(1e-4),g.dieRoll=(o()<.5?-1:1)*(.25+o()*.3),g.diePitch=(o()-.5)*.25,g.sR.v+=g.dieRoll*3,g.sP.v+=(o()-.5)*2;
    for(let C=0;
    C<4;
    C++){
      let A=b[C];
      g.sw>=0&&(A.p.y=g.pos.y);
      let F=g.yaw,H=Yn.side[C]*(.16+o()*.2),N=Yn.fore[C]*(.05+o()*.22)+(o()-.5)*.1;
      A.slide.set(H*Math.cos(F)+N*Math.sin(F),0,-H*Math.sin(F)+N*Math.cos(F))
    }
    g.sw=-1,g.speed*=.3,_s.copy(g.headPos),s.fx.sparks(_s,Qy,16),s.fx.debris(_s,{
      count:4
    }),s.events.emit("enemy:killed",{
      enemy:g,pos:g.pos,type:g.type
    }),n.addWreck(g)
  }
  function U(k){
    if(g.sink>0){
      g.sink+=k,g.pos.y-=.22*k,g.sink>3.2&&n.retire(g);
      return
    }
    g.dieT+=k;
    let C=g.dieT;
    if(C<2.2){
      let A=.215-Yn.stand;
      g.vy-=9.8*k*(C<.12?.3:1),g.sY.x+=g.vy*k,g.sY.x<A&&(g.sY.x=A,g.vy<-1.2&&(s.events.emit("enemy:step",{
        pos:g.pos,type:g.type,enemy:g,speed:5,crash:!0
      }),s.fx.dust(g.pos,Qy)),g.vy=-g.vy*.22),ll(g.sP,g.diePitch,60,9,k),ll(g.sR,g.dieRoll,60,9,k),ll(g.sL,0,40,8,k);
      let F=Math.exp(-3.2*k);
      for(let N=0;
      N<4;
      N++){
        let Z=b[N];
        Z.p.x+=Z.slide.x*(1-F),Z.p.z+=Z.slide.z*(1-F),Z.slide.multiplyScalar(F)
      }
      g.pos.x+=Math.sin(g.yaw)*g.speed*k,g.pos.z+=Math.cos(g.yaw)*g.speed*k,g.speed*=Math.exp(-5*k),g.hpitch+=(.55-g.hpitch)*(1-Math.exp(-5*k)),g.hyaw+=(g.dieRoll-g.hyaw)*(1-Math.exp(-3*k)),g.tpitch+=(.3-g.tpitch)*(1-Math.exp(-4*k));
      let H=C<1.2?Math.sin(C*60)>.2?1-C/1.2:.05:.02;
      r.color.setRGB(6*H+.05,.6*H+.01,.2*H),I(k)
    }
    if(C<6.5)g.smokeT-=k,g.smokeT<=0&&(g.smokeT=C<2?.09:.2,_s.set(g.pos.x+(o()-.5)*.4,g.pos.y+.42,g.pos.z+(o()-.5)*.4),s.fx.smoke(_s,{
      size:.5+o()*.3,life:1.8,color:1513499,rise:1.1
    }),C<4&&o()<.55&&(Gh.set(o()-.5,1,o()-.5).normalize(),s.fx.sparks(_s,Gh,C<1?8:3)),C<3.5&&o()<.4&&s.fx.smoke(_s,{
      size:.22,life:.45,color:16742946,rise:1.6
    }));
    else if(!g.wreck&&(g.wreck=!0,g.loop)){
      try{
        g.loop.stop()
      }catch{}
      g.loop=null
    }
    g.loop&&g.loop.setGain(Math.max(0,.4-C*.3))
  }
  return g
}
function KS(n,e,t,i,s,o){
  let r=n.x-t.x,a=n.y-t.y,l=n.z-t.z,c=r*e.x+a*e.y+l*e.z,u=r*r+a*a+l*l-i*i,f=c*c-u;
  if(f<0)return!1;
  let h=-c-Math.sqrt(f);
  return h<0||h>s||h>=o.dist?!1:(o.dist=h,o.point.copy(n).addScaledVector(e,h),o.normal.copy(o.point).sub(t).normalize(),!0)
}
var qh=new K,eb=new K,$S=new K;
function ZS(n,e,t,i,s,o,r){
  qh.copy(i).sub(t),eb.copy(n).sub(t);
  let a=qh.dot(qh),l=qh.dot(e),c=qh.dot(eb),u=e.dot(eb),f=a-l*l,h=f>1e-8?(c-l*u)/f:0;
  return h=h<0?0:h>1?1:h,$S.copy(t).addScaledVector(qh,h),KS(n,e,$S,s,o,r)
}
