var Hy=null,_S="";
function zD(n){
  let e=JSON.stringify(sc);
  if(Hy&&e===_S)return Hy;
  let t=ID(n),i=sc,s={
    shapes:t
  },o=new Fo;
  Hy=s,_S=e;
  let r=tc({
    ...i.grip,rake:t.gripDim.rake,len:(t.tang.y-(t.gripDim.c[1]-t.gripDim.hl*Math.cos(t.gripDim.rake)))/Math.cos(t.gripDim.rake),width:2*t.gripDim.hw,depth:2*t.gripDim.hd,round:.009,top:[.012,.2,.005,.04],topW:.034,guard:[.036,.1,-.024],trigger:[.084,-.01]
  }),a=il("right",r.frame,t.tang,o);
  a.p.add(new Pn(0,i.grip.lift,0).applyQuaternion(a.q)),s.grip=ca("grip","right",a.p,a.q,t.grip,{
    from:d0({
      thumb:CD
    },nn.rifle_grip.fit.from),to:d0({
      thumb:kD
    },nn.rifle_grip.fit.to)
  }),s.trigger=Uu(s.grip,"trigger",1,[t.triggerAt[0]+.002,t.triggerAt[1],t.triggerAt[2]-.0015],s.grip.pose,{
    start:[.2,1,.6,.1],at:.7
  });
  let l=il("left","foregrip",t.foreTop.clone().add(new Pn(0,-i.foreDrop,0)),By(i.foreYaw).multiply(Uh(i.foreTip)));
  s.fore=ca("fore","left",l.p,l.q,t.fore,nn.foregrip.fit);
  let c=t.magAxis(i.pinchAt),u=il("left","mag_pinch",new Pn(0,-i.pinchAt,c.z),Uh(c.tilt).multiply(By(i.pinchYaw)));
  s.pinch=ca("pinch","left",u.p,u.q,t.mag,nn.mag_pinch.fit);
  let f=il("left","mag_cup",t.plate,Uh(t.magTilt).multiply(By(i.cupYaw)));
  f.p.add(new Pn(0,.003,0).applyQuaternion(f.q)),s.carry=ca("carry","left",f.p,f.q,t.mag,{
    from:nn.mag_cup.fit.from,to:PD
  }),s.cup={
    ...s.carry,name:"cup",pose:tn(new Float32Array(Un),nn.mag_cup.fit.from,s.carry.pose,.72)
  };
  let h=fS(i.handle.fingers,i.handle.back),p=d0({
    thumb:[.9,.2,.3,.6],index:[.45,.55,.33,0],middle:[.45,.55,.33,0],ring:[1.2,1.45,.9,0],little:[1.25,1.45,.85,-.04]
  }),d=ra(p,tr()),m=d.j[6].clone().lerp(d.j[7],.5).lerp(d.j[10].clone().lerp(d.j[11],.5),.5);
  m.y-=.009;
  let x=t.knobTip+.0035,v=t.knob.a[2]-t.knob.r-5e-4,y=hS("left",h,[x,t.knob.a[1],v],m.toArray()),b={
    name:"handle",side:"left",p:y,q:h,pose:p,shapes:ca("handle","left",y,h,t.handle,{
      from:p,to:p
    }).shapes
  };
  return s.handle=Uu(Uu(b,"handle",1,[x,t.knob.a[1]+.0075,v],null,{
    at:.8
  }),"handle",2,[x,t.knob.a[1]-.0075,v],null,{
    at:.8
  }),s
}
function wS(n){
  let{
    G:e,mats:t,mk:i,S:s,rng:o
  }=n,r=new At;
  r.name="viewmodel-pac9";
  let a=TE(),l=new At,c=new At,u=new Pn().fromArray(wn.magPos),f=new At;
c.position.copy(u);c.add(f);r.add(c);
let d=l5();
  d.position.fromArray(wn.muzzle),d.visible=!1,r.add(d);
  let m=zD(a),x=n.arms||null,v=new Je,y=new Pn(1,1,1),b=new Fo,g=(B,X,re,Y,he)=>{
    he.copy(re).multiply(B.q),Y.copy(B.p).applyQuaternion(re).add(X)
  },E={
    p:m.fore.p,q:m.fore.q
  },M={
    p:new Pn,q:new Fo
  };
  g(m.pinch,u,b,M.p,M.q);
  let _={
    p:M.p.clone().add(new Pn(-.045,-.035,.015)),q:M.q.clone()
  },T={
    p:M.p.clone().add(new Pn(0,-(C5+.006),0)),q:M.q.clone()
  },w=Au(-.5,0,.25),S={
    p:M.p.clone().add(new Pn(-.06,-.36,.13)),q:w.clone().multiply(M.q)
  },R={
    p:new Pn(-.05,-.38,.14),q:w.clone()
  },z={
    p:new Pn(-.005,-(C5+.014),.006),q:Au(-.11,0,.07)
  },I={
    p:new Pn(0,-C5,0),q:new Fo
  },L=[[ft.rise,R],[ft.align,z],[ft.insert,I],[9,I]],U={
    p:new Pn,q:new Fo
  };
  g(m.carry,u.clone().add(R.p),R.q,U.p,U.q);
  let k={
    p:new Pn,q:new Fo
  };
  g(m.carry,u,b,k.p,k.q);
  let C={
    p:m.handle.p,q:m.handle.q
  },A={
    p:new Pn,q:new Fo
  },F={
    partial:!0
  },H=[[0,E],[.07,E],[.27,_],[ft.atMag,M],[9,M]],N={
    tac:[[ft.tacRelease+.03,A],[ft.tac-.04,E],[9,E]],empty:[[ft.release+.03,A],[ft.empty-.1,E],[9,E]]
  },Z=tn(new Float32Array(Un),di.relaxed,di.open,.25),Q=tn(new Float32Array(Un),nn.mag_pinch.fit.from,m.pinch.pose,.25),W=new Pn,J=new Fo,G=new Fo,te=new Pn,oe=new Pn,ee=new Fo,le=new Je().compose(m.pinch.p,m.pinch.q,y).invert(),xe=new Je().compose(m.carry.p,m.carry.q,y).invert(),j=new Pn,O={
    p:new Pn().copy(E.p),q:new Fo().copy(E.q),pose:new Float32Array(Un),busy:!1
  },q=(B,X,re,Y,he)=>he<.5?tn(B,X,re,Ot(he*2)):tn(B,re,Y,Ot(he*2-1)),ue=B=>{
    v.compose(W,J,y).multiply(B),v.decompose(c.position,c.quaternion,j)
  },de=9,$=!1,se=0,fe=1,me=0;
  function ge(){
    O.busy=!1,O.p.copy(E.p),O.q.copy(E.q),O.pose.set(m.fore.pose),c.visible=!0,c.position.copy(u),c.quaternion.identity(),se=0
  }
  ge();
  let ce=0,P=0;
  let D={
    btCarry:c,id:"rifle",name:wn.name,root:r,flash:d,muzzle:wn.muzzle,eject:wn.eject,sight:[0,wn.sightY,-wn.lensF],info:{
      tris:Math.round(ce),meshes:P
    },slot:{
      id:"rifle",name:wn.name,ammo:30,magSize:30,reserve:150
    },def:{
      magSize:30,reserve:150,rpm:720,damage:26,range:300,auto:!0,adsTime:.18,inspect:!0,flashLight:45,flashScale:1,smoke:!0,spread:{
        hip:.0125,ads:.0012,moveHip:.013,moveAds:.004,bloomHip:.0065,bloomAds:.0022,air:.022,crouch:.002,shot:.17,decay:1.5
      }
    },views:Uy,view:0,get pose(){
      return Uy[D.view]
    },setView(B){
      D.view=Math.max(0,Math.min(Uy.length-1,B|0))
    },motion:bh.rifle,reloadTime:B=>B?ft.empty:ft.tac,reset(){
      de=9,$=!1,f.visible=!0,ge(),l.position.z=0,fe=1,me=0
    },cancelReload(B){
      ge(),B&&($=!1),f.visible=D.slot.ammo>0
    },shot(B){
      de=0,x&&(x.right.impulse(.55),x.left.impulse(.35)),B&&($=!0,f.visible=!1)
    },recoil(B,X,re){
      let Y=B<=9?1:.38,he=(B<4?(o()-.5)*.0022:Math.sin(B*.57+s.recPhase)*.0042+(o()-.5)*.002)*X;
      re.addRecoil&&re.addRecoil(.0068*Y*X*(.85+o()*.3),he),re.addShake&&re.addShake(.12*X);
      let V=bh.rifle.recoil,ne=s.adsE,Te=(B===1?V.first:B===2?.5+.5*V.first:1)*(.88+o()*.24)*(re.crouching?.88:1),Re=Te*u0(1,V.adsRot,ne),Ue=Te*u0(1,V.adsPos,ne);
      s.kZ.v+=V.back*Te*u0(1,V.adsBack,ne),s.kP.v+=V.rise*Re,s.kY.v+=(o()-.5)*V.yaw*Re,s.kR.v+=(o()-.5)*V.roll*Re,s.kU.v+=V.up*Ue*(.7+.6*o()),s.kX.v+=(o()-.5)*2*V.side*Ue
    },reload(B,X){
      let re=n.ev,Y=B.empty;
      re(B,"magout",ft.magout)&&(s.bump.v-=.25),X>=ft.swap&&!B.f.fresh&&(B.f.fresh=1,f.visible=!0),re(B,"maginsert",ft.insert)&&(s.bump.v+=.1,s.kR.v+=.4),re(B,"magin",ft.magin)&&(s.bump.v+=.8,s.kR.v-=.55,Y||($=!1),x&&x.left.impulse(1)),X>=ft.regrip+.025&&!B.f.tug&&(B.f.tug=1,s.bump.v-=.3);
      let he=Y?ft.back:ft.tacBack,V=Y?ft.release:ft.tacRelease,ne=Y?ft.bolt:ft.tacBolt,ye=Y?1:ft.partial,Te=Y?yS:0;
      se=X<ft.atHandle?Te:X<he?Te+(ye-Te)*Ot(dn(X,ft.atHandle,he)):X<V?ye:ye*Math.max(0,1-(X-V)/(ne-V)),re(B,"boltback",he,Y?null:F)&&($=!1,s.kZ.v+=Y?.55:.3,s.bump.v-=Y?.12:.06),re(B,"bolt",ne)&&($=!1,s.kZ.v-=Y?.85:.45,s.kP.v-=Y?.9:.4,s.bump.v-=Y?.14:.05,se=0),s.antYT=.0045*B1(X,ft.magout-.14,ft.magout)-.002*B1(X,ft.insert-.1,ft.insert)-.006*B1(X,ft.short,ft.magin),s.antRT=.022*B1(X,ft.magout-.14,ft.magout)+.05*B1(X,ft.atHandle-.04,V);
      let Re=O.pose;
      if(O.busy=!0,X<ft.magout)Ru(H,X,W,J),q(Re,m.fore.pose,Z,Q,dn(X,.03,.3)),X>.3&&tn(Re,Q,m.pinch.pose,Ot(dn(X,.3,ft.atMag+.02))),c.quaternion.identity(),c.position.copy(u);
      else if(X<ft.away){
        let ze=yh(dn(X,ft.magout,ft.clear)),Ge=Ot(dn(X,ft.clear-.03,ft.away));
        W.copy(M.p).lerp(T.p,ze).lerp(S.p,Ge),J.copy(M.q).slerp(S.q,Ge),Re.set(m.pinch.pose),ue(le)
      }else if(X<ft.rise){
        let ze=Ot(dn(X,ft.away,ft.rise));
        W.copy(S.p).lerp(U.p,ze),J.copy(S.q).slerp(U.q,ze),tn(Re,m.pinch.pose,m.carry.pose,ze),ue(X<ft.swap?le:xe)
      }else{
        let ze=0,Ge=0,_e=0;
        if(X<ft.insert)Ru(L,X,oe,ee);
        else{
          if(oe.set(0,0,0),ee.identity(),X<ft.short)ze=ft.shortBy+(C5-ft.shortBy)*Math.pow(1-dn(X,ft.insert,ft.short),2.2);
          else if(X<ft.windup)ze=ft.shortBy,_e=Ot(dn(X,ft.short,ft.windup)),Ge=ft.backOff*_e;
          else if(X<ft.magin){
            let Ne=dn(X,ft.windup,ft.magin),ke=(ft.shortBy+ft.backOff)*(1-Ne*Ne);
            ze=Math.min(ft.shortBy,ke),Ge=ke-ze,_e=1
          }else X<ft.rebound?(Ge=ft.reboundBy*yh(dn(X,ft.magin,ft.rebound)),_e=1):X<ft.regrip?(Ge=ft.reboundBy*(1-Ot(dn(X,ft.rebound,ft.regrip))),_e=1-Ot(dn(X,ft.rebound,ft.regrip))):X<ft.tugDown?Ge=ft.tugBy*Ot(dn(X,ft.regrip,ft.tugDown)):X<ft.tugUp&&(Ge=ft.tugBy*(1-Ot(dn(X,ft.tugDown,ft.tugUp))));
          oe.y=-ze
        }
        if(c.quaternion.copy(ee),c.position.copy(u).add(oe),X<ft.tugUp)g(m.carry,c.position,ee,W,J),W.y-=Ge,tn(Re,m.carry.pose,m.cup.pose,_e);
        else if(X<ft.atHandle){
          let Ne=dn(X,ft.tugUp,ft.atHandle),ke=Ot(Ne);
          te.copy(C.p),te.z+=wn.boltTravel*Te,W.copy(k.p).lerp(te,ke),W.x-=.03*Math.sin(Math.PI*ke),J.copy(k.q).slerp(C.q,ke),q(Re,m.carry.pose,Z,m.handle.pose,Ne)
        }else if(X<V+.03)W.copy(C.p),W.z+=wn.boltTravel*(X<V?se:ye),J.copy(C.q),A.p.copy(W),A.q.copy(J),tn(Re,m.handle.pose,Z,.5*Ot(dn(X,V,V+.03)));
        else{
          let Ne=Y?N.empty:N.tac;
          Ru(Ne,X,W,J);
          let ke=dn(X,Ne[0][0],Ne[1][0]);
          W.y-=.035*Math.sin(Math.PI*Ot(ke)),ke<.6?tn(Re,m.handle.pose,Z,.5+.5*Ot(ke/.6)):tn(Re,Z,m.fore.pose,Ot((ke-.6)/.4))
        }
      }
      O.p.copy(W),O.q.copy(J);
      let Ue=Ot(X/.3),Ve=1-Ot((X-(B.T-.46))/.4);
      s.reloadW=Math.min(Ue,Ve),s.rackW=Ot((X-(ft.magin+.08))/.28)*Ve
    },endReload(){
      ge()
    },parts(B,X){
      de+=B;
      let re=.072,Y=de<re?Math.sin(Math.PI*de/re):0;
      $&&de>re*.5&&(Y=Math.max(Y,yS/.95)),l.position.z=wn.boltTravel*Math.max(Y*.95,se),me=X
    },armTargets(B,X){
      let re=s.spV.x>.3||s.reload||s.hol>.12?0:1;
      fe+=(re-fe)*(1-Math.exp(-16*X)),B.r.p.copy(m.grip.p),B.r.q.copy(m.grip.q),tn(B.r.pose,m.grip.pose,m.trigger.pose,Ot(fe)),B.r.trig=me*fe;
      let Y=Math.min(1,Math.max(0,s.spV.x));
      B.r.pole.fromArray(sc.poleR).lerp(te.fromArray(sc.sprintPoleR),Y),B.r.sh.fromArray(sc.shR).lerp(te.fromArray(sc.sprintShR),Y),B.l.p.copy(O.p),B.l.q.copy(O.q),B.l.pose.set(O.busy?O.pose:m.fore.pose),B.l.trig=0,B.l.pole.fromArray(sc.poleL),B.l.sh.fromArray(sc.shL)
    },snapArms(){
      fe=s.spV.x>.3||s.reload||s.hol>.12?0:1
    },setLocked(B){
      $=!!B,f.visible=!B
    },get locked(){
      return $
    },holds:m
  };
  return D
}
var Hu=.0128,sl=-.012,Ki=.011,No=.0165,ES=.0074,Oy=.0046,Vy=.314,SS=[-.309,-.951],RS=.1185,G0={
  name:"PAC-4 Bosun",muzzle:[0,0,-.1075],eject:[.017,.007,-.01],sightY:No,rearF:-.0705,frontF:.0885,slideTravel:.04,slideLock:.036,rake:Vy,magPos:[0,-.013,.0387],magLen:RS,magAxis:[0,SS[1],-SS[0]],stopPivot:[0,-.0165,-.004],barrelPivot:[0,-.01,0],gripFront:[-.0335,-.06],gripBack:[-.0925,-.06]
},TS=(n,e,t,i,s=12)=>{
  let o=new Bc(n,s);
  return o.translate(e,t,i),o
};
function AS(n=0,e=Hu){
  let t=[[e-8e-4,sl],[e,sl+8e-4],[e,sl+.0022],[e-55e-5,sl+.0027],[e-55e-5,sl+.0041],[e,sl+.0046],[e-n,sl+.0056],[e-n,Oy-.001],[e,Oy],[ES+7e-4,Ki-8e-4],[ES,Ki]];
  return t.concat(t.map(i=>[-i[0],i[1]]).reverse())
}
function CS(rc8Bare=false){
  let n=[1,1,1],e=[1,1,1],t=[2.6,2.6,2.7],i=[.3,.3,.31],s=[1,1,1],o=[.014,.014,.015],r={
    wear:1
  },a={
    wear:.9
  },l={
    bare:.45,wear:1.2
  },c={
    wear:.8
  },u={
    wear:0,ao:.75
  },f={
    wear:0
  },h=[],p=[],d=[],m=[],x=[],v=[],y=[],b=[],g=[],E=(H,N,Z,Q,W,J,G,te)=>{
    let oe=Math.min(H*.25,(Z-N)*.25);
    return h0([[0,N],[H-oe,N],[H,N+oe],[H,Z-oe],[H-oe,Z],[0,Z]],G,J,{
      ...te,ox:Q,oy:W
    })
  },M=.245,_=65e-5,T=AS(0),w=AS(_),S=(H,N)=>Math.abs(H)<Hu-3e-4&&N>sl+.005&&N<Oy-5e-4?.8:0,R=(H,N,Z,Q=.0032,W=.0015)=>{
    for(let J=0;
    J<Z;
    J++){
      let G=N+J*Q;
      H.push(kn(T,G-W/2-35e-5,{
        rake:-M
      }),kn(w,G-W/2,{
        rake:-M
      }),kn(w,G+W/2,{
        rake:-M
      }),kn(T,G+W/2+35e-5,{
        rake:-M
      }))
    }
  };
  {
    let H=[kn(T,-.082,{
      sx:.945,sy:.94,cy:-5e-4
    }),kn(T,-.0811)];
    R(H,-.0735,10),H.push(kn(T,-.038),kn(T,-.0118)),h.push(Eu(H,n,{
      ...r,crease:38,aoFn:S
    }))
  }{
    let H=T.slice(0,6),N=T.slice(11),Z=[...H,[Hu,-.0011],[Hu-6e-4,-5e-4],[-.0042,-5e-4],[-.0042,Ki-6e-4],[-.0048,Ki],...N.filter(Q=>Q[0]<-.005)];
    h.push(Nn(Z,-.012,.03,4e-4,n,{
      wear:1,zone:.5,crease:38
    }))
  }{
    let H=[kn(T,.0298),kn(T,.056)];
    R(H,.064,6),H.push(kn(T,.088),kn(T,.0975),kn(T,.1018,{
      sx:.965,sy:.97,cy:.002
    }),kn(T,.104,{
      sx:.9,sy:.92,cy:.002
    })),h.push(Eu(H,n,{
      ...r,crease:38,aoFn:S
    }))
  }
  for(let H=0;
  H<5;
  H++){
    let N=(H-2)*.0026;
    h.push(Mt(9e-4,5e-4,.044,2e-4,N,Ki+1e-4,-.04,n,{
      wear:.45
    })),h.push(Mt(9e-4,5e-4,.05,2e-4,N,Ki+1e-4,.059,n,{
      wear:.45
    }))
  }
  let z=[.8,.8,.83];
  if(!rc8Bare){
    h.push(Nn(b0([[-.0092,Ki-4e-4],[.0092,Ki-4e-4],[.0092,No-.0016],[.0078,No],[.0019,No],[.0019,No-.003],[-.0019,No-.003],[-.0019,No],[-.0078,No],[-.0092,No-.0016]],[0,0,6e-4,6e-4,0,0,0,0,6e-4,6e-4],1),-.0755,-.0655,4e-4,z,r)),h.push(Nn([[-.0074,Ki-2e-4],[.0074,Ki-2e-4],[.0066,Ki+.0011],[-.0066,Ki+.0011]],-.078,-.063,3e-4,z,r)),h.push(h0([[0,-6e-4],[.0011,-6e-4],[.0013,-3e-4],[.0013,4e-4],[0,4e-4]],6,t,l).rotateX(Math.PI/2).translate(0,Ki+.0011,.0642)),h.push(Q0([[.0885,Ki-4e-4],[.0975,Ki-4e-4],[.0935,No],[.0885,No]],-.0017,.0017,3e-4,z,r)),h.push(Nn([[-.005,Ki-2e-4],[.005,Ki-2e-4],[.0044,Ki+.001],[-.0044,Ki+.001]],.087,.0985,3e-4,z,r))
  }
h.push(Mt(.0013,.003,.019,5e-4,Hu,.0012,-.0225,[2.2,2.2,2.3],{
    bare:.5,wear:1
  })),h.push(m0(.001,6e-4,Hu+2e-4,.0012,-.03,t,6,l)),h.push(Nn(Su(-.008,-.0092,.008,.0052,.0016,2),-.0826,-.0816,3e-4,[.62,.62,.64],{
    wear:.6
  })),h.push(E(.0016,-.0829,-.082,0,-.0052,t,8,l)),h.push(Mt(.0012,.0032,.0052,3e-4,-Hu,sl+.0015,.008,i,u)),h.push(h0([[.0082,.10405],[.0067,.10405]],16,[.1,.1,.11],u)),h.push(h0([[.0036,.10405],[.0029,.10405]],10,[.1,.1,.11],{
    ...u,oy:-.0088
  }));
  for(let H of[-1,1])g.push(TS(.00105,H*.0052,No-.0024,.0755+1e-4));
  g.push(TS(.00115,0,No-.0019,-.0885+1e-4)),p.push(h0([[.0066,.026],[.0066,.105],[.0061,.1066],[.0055,.1075],[.0049,.1075],[.0045,.1062]],16,[5.5,5.5,5.7],{
    bare:.8,wear:.6
  })),p.push(h0([[.0045,.1062],[.0045,.09],[0,.09]],12,[.25,.25,.25],u)),p.push(Nn(b0([[-.0038,-4e-4],[.009,-4e-4],[.009,.0096],[.008,.0106],[-.003,.0106],[-.0038,.0098]],5e-4,1),-.0115,.0295,5e-4,[7.5,7.5,7.8],{
    bare:1,wear:.5,zone:.8
  })),p.push(Mt(.0022,6e-4,.0034,2e-4,.0026,.0106,-.0085,i,u)),p.push(Mt(6e-4,.004,.006,2e-4,.0091,.004,-.008,i,u));
  let I=b0([[.098,-.0126],[.1,-.015],[.1,-.027],[.097,-.03],[.024,-.03],[.02,-.033],[-.026,-.033],[-.031,-.04],[-.084,-.04],[-.0875,-.03],[-.0885,-.0126]],[6e-4,.0015,.002,.002,.002,.002,.002,.002,.002,.004,8e-4],2);
  d.push(Q0(I,-.0127,.0127,.0016,s,{
    ...c,bs:2
  })),d.push(Eu([[-.084,.0126,-.033,-.0126,.0016,.003],[-.0872,.0125,-.0292,-.0126,.0018,.004],[-.0902,.012,-.0258,-.0128,.0022,.0046],[-.093,.011,-.0232,-.0132,.0026,.0044],[-.0954,.0096,-.0214,-.0139,.0028,.0036],[-.0972,.008,-.0203,-.0147,.0026,.0028],[-.0984,.006,-.0196,-.0156,.0019,.0019]].map(([H,N,Z,Q,W,J])=>kn($a(N,Z,Q,W,J,4),H)),s,{
    ...c,crease:62
  }));
  {
    let H=[[-.0262,-.015],[-.0275,-.033],[-.03,-.037],[-.0335,-.06],[-.0545,-.125],[-.056,-.13]],N=[[-.0895,-.015],[-.0915,-.0222],[-.0878,-.03],[-.085,-.035],[-.0885,-.042],[-.093,-.062],[-.101,-.09],[-.1085,-.115]],Z=(G,te)=>{
      let oe=0;
      for(;
      oe<G.length-2&&te<G[oe+1][1];
      )oe++;
      return G[oe][0]+(G[oe+1][0]-G[oe][0])*(te-G[oe][1])/(G[oe+1][1]-G[oe][1])
    },Q=[];
    for(let[G,te,oe,ee,le]of[[-.015,-.015,.0124,.004,.004],[-.0185,-.0185,.013,.0055,.005],[-.024,-.024,.0137,.0068,.0062],[-.031,-.031,.0146,.0078,.008],[-.04,-.039,.015,.0082,.0096],[-.06,-.058,.015,.0084,.0102],[-.08,-.076,.015,.0084,.0104],[-.1,-.093,.015,.0084,.0104],[-.118,-.106,.015,.0082,.01],[-.124,-.1105,.0158,.008,.0096],[-.13,-.115,.0162,.0078,.0092],[-.1308,-.1158,.015,.007,.0084]]){
      let xe=Z(H,G),j=Z(N,te),O=$a(oe,j,xe,ee,le,4);
      Q.push(O.map(q=>[q[0],te+(G-te)*(q[1]-j)/(xe-j),-q[1]]))
    }
    d.push(Eu(Q,s,{
      ...c,crease:40
    }));
    let W=b0([[-.044,-.05],[-.06,-.115],[-.099,-.104],[-.0935,-.085],[-.0865,-.06],[-.083,-.045],[-.056,-.041]],.004,2),J=[];
    for(let G=0;
    G<16;
    G++){
      let te=G/16*Math.PI*2;
      J.push([-.0685+Math.cos(te)*.0064,-.072+Math.sin(te)*.0064])
    }
    for(let G of[-1,1])d.push(Q0(W,G>0?.0146:-.0155,G>0?.0155:-.0146,4e-4,s,{
      wear:.8,zone:1,holes:[J]
    })),m.push(m0(.0058,.0012,G*.015,-.072,-.0685,[3.2,3.2,3.3],16,{
      bare:.7,wear:1
    })),d.push(Q0(Su(0,-.027,.019,-.018,.002,2),G>0?.0124:-.0131,G>0?.0131:-.0124,3e-4,s,{
      wear:.8,zone:1
    }))
  }
  d.push(Nn([[-.0086,-.0296],[.0086,-.0296],[.01,-.032],[-.01,-.032]],.038,.095,4e-4,s,c));
  {
    let H=b0([[-.01,-.0316],[.01,-.0316],[.0106,-.0326],[.009,-.0346],[-.009,-.0346],[-.0106,-.0326]],4e-4,1);
    for(let N=0;
    N<5;
    N++){
      let Z=.042+N*.01001;
      d.push(Nn(H,Z,Z+.00478,6e-4,s,c))
    }
  }
  d.push(Q0(b0([[.024,-.029],[.025,-.056],[.016,-.0665],[-.029,-.0665],[-.0345,-.06],[-.03,-.032]],[.001,.004,.004,.004,.003,.001],2),-.0075,.0075,.002,s,{
    ...c,bs:2,holes:[b0([[.0195,-.0335],[.02,-.055],[.014,-.062],[-.027,-.062],[-.03,-.057],[-.026,-.0335]],.004,3)]
  }));
  for(let H=0;
  H<5;
  H++)d.push(Mt(.011,.0016,.0014,5e-4,0,-.037-H*.0042,.0252,s,c));
  v.push(Mt(.0222,.001,.0345,2e-4,0,-.12585,-.07526,o,f,[-.278,0,0])),d.push(Q0(b0([[-.101,-.1085],[-.1094,-.1112],[-.1072,-.1188],[-.099,-.116]],.0015,2),-.003,.003,8e-4,s,{
    ...c,holes:[Su(-.1064,-.1158,-.1026,-.1116,.0012,2)]
  })),m.push(m0(.0013,.0304,0,-.103,-.0985,t,8,l)),d.push(Mt(.0034,.0082,.0072,.0014,-.015,-.0455,-.0375,s,{
    wear:1.2
  },[-Vy,0,0]));
  for(let H=0;
  H<3;
  H++)d.push(Mt(8e-4,.001,.006,3e-4,-.0169,-.0432-H*.0022,-.0375-H*7e-4,s,c));
  for(let[H,N,Z]of[[.004,-.0225,.0019],[-.008,-.0178,.0016],[-.076,-.026,.0019]])m.push(m0(Z,.0262,0,N,H,t,10,l));
  m.push(Q0(b0([[-.0065,-.0325],[.0012,-.0325],[6e-4,-.042],[.003,-.05],[.0056,-.0565],[.0022,-.0588],[-.003,-.052],[-.0055,-.043]],[0,0,.004,.005,8e-4,8e-4,.005,.004],2),-.0033,.0033,.0011,[1.2,1.2,1.25],{
    wear:.6,bs:2
  })),m.push(Mt(.0012,.011,.0014,4e-4,0,-.049,.0048,[.6,.6,.62],a,[.36,0,0]));
  for(let H of[-1,1]){
    m.push(Mt(.0018,.0044,.0125,7e-4,H*.0131,-.0188,.0215,e,{
      wear:1.3
    }));
    for(let N=0;
    N<4;
    N++)m.push(Mt(8e-4,.0034,.001,3e-4,H*.0142,-.0188,.0178+N*.0025,e,{
      wear:1.3
    }))
  }
  m.push(h0([[.0028,.03],[.0028,.1036],[.0023,.1046],[0,.1046]],10,[8,8,8.3],{
    bare:.9,wear:.4,oy:-.0088
  }));
  for(let H of[-1,1])m.push(Mt(.002,.001,.15,3e-4,H*.0112,-.01225,.01,i,u));
  {
    x.push(Q0(b0([[.0045,.0024],[.0045,-.0024],[-.019,-.0022],[-.029,-.004],[-.0335,-.0016],[-.0335,.003],[-.0255,.004],[-.019,.0022]],8e-4,1),-.0149,-.0128,5e-4,[1.3,1.3,1.35],{
      wear:1.3
    }));
    for(let H=0;
    H<4;
    H++)x.push(Mt(8e-4,.005,.0011,3e-4,-.0152,2e-4,-.0222-H*.0026,[1.3,1.3,1.35],{
      wear:1.3
    }));
    x.push(m0(.0026,.001,-.0153,0,.001,t,10,l))
  }
  let L=[2.3,2.3,2.4],U=RS,k={
    bare:.45,wear:1,zone:.6
  };
  y.push(Q0(Su(-.0155,-U,.0155,0,.003,2).map(H=>[-H[0],H[1]]),-.01025,.01025,.0018,L,{
    ...k,bs:2
  })),y.push(Mt(.005,U-.02,.001,4e-4,0,-U/2-.004,.0157,L,k));
  for(let H=0;
  H<6;
  H++)y.push(m0(.0015,6e-4,.01025,-.03-H*.014,-.01,i,8,u));
  for(let H of[-1,1])y.push(Mt(.0024,.0052,.023,8e-4,H*.0074,.0016,-.003,L,k));
  y.push(Mt(.0262,.008,.04,.0026,0,-U-.0036,.0025,[.85,.85,.87],{
    wear:.7
  })),y.push(Mt(.018,.0012,.008,4e-4,0,-U-.0078,.01,[.55,.55,.56],f)),y.push(Mt(.015,.004,.019,.001,0,-.001,-.004,[6,2.6,.9],f));
  let C=[1.25,.72,.5];
  {
    let H=h0([[0,-.0105],[.0046,-.0105],[.0049,-.0098],[.0049,.007],[.0046,.0085]],12,[1,1,1],f),N=h0([[.0045,.0085],[.0043,.0125],[.0034,.016],[.0018,.0182],[0,.0188]],12,C,f);
    for(let Z of[H,N])Z.rotateX(.09),Z.translate(0,.0046,-.001),b.push(Z)
  }
  let A={
    slide:Fs(h),barrel:Fs(p),frame:Fs(d),steel:Fs(m),stop:Fs(x),plain:Fs(v),mag:Fs(y),round:Fs(b)
  },F=(H,N,Z,Q)=>Q==="frame"?Math.abs(H)<.0155&&N<-.048&&N>-.124&&-Z<-.03?(1-Math.min(1,Math.max(0,(Math.abs(H)-.0075)/.003)))*Math.max(1-Math.min(1,Math.max(0,(-.0335+(N+.06)*.323+Z-.004)/.003)),1-Math.min(1,Math.max(0,(-Z-(-.093+(N+.062)*.2857)-.004)/.003))):0:Q==="slide"?Math.max(.8*Zl(H,N,Z,-.006,.02,-.002,.009,-.014,.032,.004),.6*Zl(H,N,Z,-.02,.02,-.02,.02,.094,.11,.008),.5*Zl(H,N,Z,-.02,.02,-.014,-.0105,-.09,.11,.002)):0;
  sy(Object.keys(A).map(H=>({
    key:H,g:A[H],off:H==="mag"||H==="round"?G0.magPos:H==="stop"?G0.stopPivot:null,rx:H==="mag"||H==="round"?-Vy:0
  })),F,.0013),A.dots=DD(g);
  for(let H in A)A[H].computeBoundingSphere();
  return A
}
function DD(n){
  let e=[],t=[],i=[],s=[],o=0;
  for(let a of n){
    let l=a.attributes.position.array,c=a.attributes.normal.array,u=a.attributes.uv.array;
    for(let f=0;
    f<l.length;
    f++)e.push(l[f]),t.push(c[f]);
    for(let f=0;
    f<u.length;
    f++)i.push(u[f]);
    for(let f of a.index.array)s.push(f+o);
    o+=l.length/3
  }
  let r=new pt;
  return r.setAttribute("position",new et(e,3)),r.setAttribute("normal",new et(t,3)),r.setAttribute("uv",new et(i,2)),r.setIndex(s),r
}
var ii=K,or=St,Bh=.118,k5=.062,kS=(n,e)=>({
  p:n.p.map((t,i)=>t-e.p[i]),r:n.r.map((t,i)=>t-e.r[i])
}),Wy=(n,e,t,i,s,o,r)=>({
  name:n,HIP:e,ADS:{
    p:[0,-G0.sightY,t],r:[0,0,0]
  },SPRINT:kS(i,e),SPRINT_ARC:s,RELOAD:kS(o,e),RACK:r
}),Gy={
  p:[-.03,.035,.04],r:[.06,.04,-.22]
},qy=[.58,.28,-.99],Xy=[Wy("close",{
  p:[.075,-.071,-.343],r:[.01,.08,.1]
},-.44,{
  p:[.07,-.11,-.33],r:[-.55,.35,.12]
},{
  p:[-.006,-.012,.02],r:[.05,.03,.04]
},{
  p:[.065,.057,-.4],r:qy
},Gy),Wy("threequarter",{
  p:[.103,-.101,-.5],r:[.05,.16,.05]
},-.47,{
  p:[.09,-.13,-.42],r:[-.45,.5,.1]
},{
  p:[-.006,-.012,.025],r:[.05,.03,.04]
},{
  p:[.07,.05,-.44],r:qy
},Gy),Wy("compact",{
  p:[.166,-.123,-.481],r:[.04,.07,.02]
},-.47,{
  p:[.14,-.15,-.42],r:[-.6,.25,.05]
},{
  p:[-.004,-.01,.02],r:[.05,.02,.03]
},{
  p:[.08,.04,-.42],r:qy
},Gy)],H1=(n,e,t)=>n<e||n>=t?0:Ot((n-e)/(t-e)),Yy=n=>new or().setFromAxisAngle(new ii(1,0,0),n),LD=n=>new or().setFromAxisAngle(new ii(0,1,0),n),PS=.026,ol={
  grip:{
    web:[-.0335,-.012,-.045],tilt:.3,roll:.3,drop:.008,lift:.0025,nudge:[-.008,0,-.002],thumb:[0,0],wrap:{
      back:[-.006,.024],out:[0,.0015,.003],dip:[.3,.6,.9],clear:3e-4,skin:0
    }
  },support:{
    web:[-.0335,-.012,-.029],tilt:.3,roll:.2,drop:.016,pad:[.008,.017,.03],nudge:[0,-.014,0],thumb:[0,0],sweep:[.5,.15,.1,1.5,1.3,-.25]
  },carryYaw:0,slapShift:.028,shR:[.2,-.2,.32],shL:[-.2,-.2,.32],poleR:[.8,-.6,0],poleL:[-.8,-.6,0],sprintShR:[.26,-.1,.32],sprintPoleR:[1,-.2,0],ads:{
    shR:[.22,-.3,.15],shL:[-.22,-.3,.15],poleR:[.87,-.5,0],poleL:[-.87,-.5,0]
  }
};
function FD(n){
  let e=-G0.gripFront[0],t=-G0.gripBack[0],i=G0.gripFront[1],s=G0.rake,o=Math.tan(s),r={},a=(()=>{
    let L=gi(n.frame,[-.03,i-.02,e],[.03,i+.01,t]);
    return Math.min(-L.min[0],L.max[0])
  })(),l=gi(n.frame,[-.02,i+.015,t-.004],[.02,i+.048,t+.003]).min[1],c=gi(n.frame,[-.03,i-.14,e],[.03,i,t+.03]).min[1],u=(l+c)/2,f=(e+t)/2+(i-u)*o,h=(l-c)/2/Math.cos(s),p=(t-e)/2*Math.cos(s);
  r.gripDim={
    rake:s,hw:a,hl:h,hd:p,c:[0,u,f]
  },r.frontAt=L=>e+(i-L)*o;
  let d=mn(r.gripDim.c,[a,h,p],Yy(-s),a*.62),m=gi(n.slide,[-1,-1,-1],[1,1,1]),x=gi(n.frame,[-1,i+.026,-1],[1,0,t]),v=mn([0,(x.min[1]+m.max[1]-.005)/2,(m.min[2]+x.max[2])/2],[(m.max[0]-m.min[0])/2,(m.max[1]-.005-x.min[1])/2,(x.max[2]-m.min[2])/2],null,.003),y=gi(n.frame,[-.009,i-.008,e-.064],[.009,i-.003,e-.004]),b=mn([0,(y.min[1]+y.max[1])/2,(y.min[2]+y.max[2])/2],[(y.max[0]-y.min[0])/2,(y.max[1]-y.min[1])/2,(y.max[2]-y.min[2])/2],null,.0015);
  r.tang=new ii(0,y.min[1]+PS,t+(i-y.min[1]-PS)*o);
  let g=mn([0,(y.max[1]+x.min[1])/2,y.min[2]+.002],[(y.max[0]-y.min[0])/2,(x.min[1]-y.max[1])/2,.002],null,.0015),E=Bu(n.steel,[-.0034,i+.0015,-.008],[.0034,i+.026,.008],.005),M=E[Math.floor(E.length/2)];
  r.triggerAt=[0,M.y,M.z0],r.trigger=[vs([-.0033,M.y+.005,M.z0+.003],[.0033,M.y-.008,M.z0+.001],.003)];
  let _=gi(n.stop,[-1,-1,-1],[1,1,1]),T=G0.stopPivot;
  r.lever=[mn([T[0]+(_.min[0]+_.max[0])/2,T[1],T[2]+_.max[2]-.008],[(_.max[0]-_.min[0])/2,.004,.008],null,.001)];
  let w=gi(n.frame,[-1,i+.026,t-.012],[1,0,1]),S=mn([0,(w.min[1]+w.max[1])/2,(w.min[2]+w.max[2])/2],[(w.max[0]-w.min[0])/2,(w.max[1]-w.min[1])/2,(w.max[2]-w.min[2])/2],null,.004);
  r.upperHw=(m.max[0]-m.min[0])/2,r.grip=[d,v,b,g,S];
  let R=gi(n.mag,[-1,-1,-1],[1,1,1]),z=gi(n.mag,[-1,R.min[1]+.012,-1],[1,-.012,1]),I=gi(n.mag,[-1,R.min[1],-1],[1,R.min[1]+.0085,1]);
  r.mag=[mn([0,(R.min[1]+.008)/2,(z.min[2]+z.max[2])/2],[Math.max(-z.min[0],z.max[0]),-(R.min[1]+.008)/2,(z.max[2]-z.min[2])/2],null,.003),mn([0,(I.min[1]+I.max[1])/2,(I.min[2]+I.max[2])/2],[I.max[0],(I.max[1]-I.min[1])/2,(I.max[2]-I.min[2])/2],null,.0025)],r.padBottom=new ii(0,R.min[1],(I.min[2]+I.max[2])/2);
  {
    let L=r.mag[1];
    r.grip.push(mn(new ii().fromArray(L.c).applyQuaternion(Yy(-s)).add(new ii().fromArray(G0.magPos)).toArray(),L.h,Yy(-s),L.r))
  }
  return r
}
var $y=null,IS="";
function ND(n){
  let e=JSON.stringify(ol);
  if($y&&e===IS)return $y;
  let t=FD(n),i=ol,s={
    shapes:t
  },o=new or,r=t.gripDim;
  $y=s,IS=e;
  let a={
    rake:r.rake,len:(t.tang.y-(r.c[1]-r.hl*Math.cos(r.rake)))/Math.cos(r.rake),width:2*r.hw,depth:2*r.hd,top:[.012,.15,.004,.032],topW:.027,guard:[.04,.096,-.03],trigger:[.082,-.013]
  },l=il("right",tc({
    ...i.grip,...a,round:.011
  }).frame,t.tang,o);
  l.p.add(new ii(0,i.grip.lift,0).applyQuaternion(l.q)),i.grip.nudge&&l.p.add(new ii().fromArray(i.grip.nudge));
  let c=t.lever[0],u=-t.upperHw-5e-4;
  if(s.grip=ca("grip","right",l.p,l.q,t.grip,nn.pistol_grip.fit),i.grip.wrap){
    let y=i.grip.wrap,b=(g,E,M,_,T,w)=>Uu(s.grip,"grip",g,[-(r.hw+M),T.y,w+E],s.grip.pose,{
      start:[1.35,1.45,.4,s.grip.pose[g*4+3]],at:.5,couple:_
    });
    for(let g=2;
    g<5;
    g++){
      let E=pS(s.grip,g),M=t.frontAt(E.y),_=null,T=1e9;
      for(let w=y.back[0];
      w<=y.back[1]+1e-9;
      w+=.003)for(let S of y.out)for(let R of y.dip){
        let z=b(g,w,S,R,E,M),I=wh(z.pose,g,s.grip.shapes),L=5*Math.max(0,Math.max(I[0],I[1])+y.clear)+Math.abs(I[2]+y.skin)+3*z.miss-.02*w;
        L<T&&(T=L,_=z)
      }
      s.grip=_
    }
  }
  s.grip=R5(s.grip,"grip",0,[u,c.c[1]-.006+i.grip.thumb[0],c.c[2]+.022+i.grip.thumb[1]],{
    root:.85
  }),s.trigger=Uu(s.grip,"trigger",1,[t.triggerAt[0]+.002,t.triggerAt[1]+.007,t.triggerAt[2]-.0015],s.grip.pose,{
    start:[.2,1,.6,.1],at:.4,couple:.3
  });
  let f=il("left",tc({
    ...i.support,...a,round:.014
  }).frame,t.tang,o);
  i.support.nudge&&f.p.add(new ii().fromArray(i.support.nudge));
  let h=i.support.sweep,p=d0({
    thumb:[0,-.1,-.1,.7],fingers:[h[0],h[1],h[2],0],index:[h[0],h[1],h[2],h[5]]
  }),d=d0({
    thumb:[0,-.1,-.1,.7],fingers:[1.6,h[1],h[2],0],index:[1.6,h[1],h[2],h[5]]
  });
  s.support=ca("support","left",f.p,f.q,t.grip.concat(mS(s.grip,s.grip.pose,[0,1,2,3,4])),{
    from:p,to:d,digits:[1,2,3,4]
  });
  let m=Float32Array.from(s.support.pose);
  for(let y=1;
  y<5;
  y++)m[y*4+1]=h[3],m[y*4+2]=h[4];
  s.support=dS(s.support,"support",{
    from:s.support.pose,to:m,digits:[1,2,3,4]
  }),s.support=R5(s.support,"support",0,[u,c.c[1]-.002+i.support.thumb[0],c.c[2]-.03+i.support.thumb[1]]),s.supportOpen=tn(new Float32Array(Un),p,s.support.pose,.2),s.stop=R5(s.grip,"stop",0,[c.c[0]-c.h[0],c.c[1]+.002,c.c[2]+.002],{
    skin:-.003,root:.85
  });
  let x=il("left","mag_cup",t.padBottom,LD(i.carryYaw));
  s.carry=ca("carry","left",x.p,x.q,t.mag,{
    from:nn.mag_cup.fit.from,to:d0({
      thumb:[1.35,.7,.6,.3],fingers:[1.6,1.1,.7,0]
    })
  });
  let v=x.p.clone().add(new ii(0,0,-i.slapShift).applyQuaternion(x.q));
  return s.slap={
    ...s.carry,name:"slap",p:v,pose:tn(new Float32Array(Un),s.carry.pose,di.relaxed,.55)
  },s
}
function zS(n){
  let{
    mats:e,mk:t,S:i,rng:s
  }=n,o=new At;
  o.name="viewmodel-pac4";
  let r=CS(),a=new At,l=new At,c=new At,u=new At,f=new ii().fromArray(G0.magPos),h=Au(-G0.rake,0,0),p=new ii().fromArray(G0.magAxis),d=new At;
u.add(d);o.add(u);
const paBody=t(r.mag,e.slide);
paBody.name='PAC-4 | inner dark panel';
paBody.scale.set(.98,.747,1.02);
paBody.position.set(0,-.009,-.0036);paBody.visible=false;
u.add(paBody);
let v=l5();
  v.position.fromArray(G0.muzzle),v.visible=!1,o.add(v);
  let y=ND(r),b=n.arms||null,M={
    p:y.support.p,q:y.support.q
  },k=tn(new Float32Array(Un),di.relaxed,di.open,.25),C=y.supportOpen,A=new ii,F=new or,H=new ii,N=new or,Z=new ii,Q=new ii,W=new ii,G={
    p:new ii().copy(M.p),q:new or().copy(M.q),pose:new Float32Array(Un),busy:!1
  },te=(ge,ce,P,D,B)=>B<.5?tn(ge,ce,P,Ot(B*2)):tn(ge,P,D,Ot(B*2-1)),le=9,xe=!1,j=0,O=1,q=0,ue=0;
let paBlend=0;
const paSmooth=(t,a,b)=>Ot(dn(t,a,b)),
 paLow=new ii(.025,-.306,.094),paMid=p.clone().multiplyScalar(.118),
 paLowQ=Au(-.145,.075,.088).multiply(h),
 paTurn=Au(.066,-.398,-.166),
 paAnchor=new ii(0,-.078,-.002),
 paHold=new Float32Array([1.22,.786,1.02,.731,1.6,1.17,.734,.294,1.242,.871,.569,-.01,1.29,.87,.552,0,1.56,1.08,.69,-.05]),
 paCarry=new ii(-.003,-.132,.054).sub(paAnchor).applyQuaternion(paTurn).add(paAnchor),
 paPalm=new ii(-.003,-.129,.043).sub(paAnchor).applyQuaternion(paTurn).add(paAnchor),
 paHand=paTurn.clone().multiply(y.carry.q),paWrist=paCarry.clone().applyQuaternion(paLowQ).add(f).add(paLow),
 paQ=paLowQ.clone().multiply(paHand);
function de(){
    paBody.visible=false;
    paBlend=0;
    G.busy=!1,G.p.copy(M.p),G.q.copy(M.q),G.pose.set(y.support.pose),ue=0,u.visible=!0,u.position.copy(f),u.quaternion.copy(h)
  }
  de();
  let $=ge=>{
    l.position.z=ge;
    let ce=Math.min(1,ge/.006);
    a.rotation.x=.02*ce,a.position.z=G0.barrelPivot[2]+.0025*ce
  },se=0,fe=0;
  let me={
    btCarry:u,id:"pistol",name:G0.name,root:o,flash:v,muzzle:G0.muzzle,eject:G0.eject,sight:[0,G0.sightY,-G0.rearF],info:{
      tris:Math.round(se),meshes:fe
    },slot:{
      id:"pistol",name:G0.name,ammo:15,magSize:15,reserve:1/0
    },def:{
      magSize:15,reserve:1/0,rpm:420,damage:34,range:120,auto:!1,adsTime:.14,inspect:!1,flashLight:30,flashScale:.55,smoke:!1,spread:{
        hip:.0105,ads:.0017,moveHip:.0065,moveAds:.003,bloomHip:.0085,bloomAds:.003,air:.018,crouch:.002,shot:.3,decay:2.8
      }
    },views:Xy.map(v=>({
      ...v,RELOAD:{
 p:v.RELOAD.p.map((x,k)=>x+[.004,-.007,-.014][k]),
 r:v.RELOAD.r.map((x,k)=>x+[-.111,.019,.121][k])
      }
    })),view:0,get pose(){
      return Xy[me.view]
    },setView(ge){
      me.view=Math.max(0,Math.min(Xy.length-1,ge|0))
    },motion:bh.pistol,reloadTime:ge=>ge?It.empty:It.tac,reset(){
      le=9,xe=!1,j=0,d.visible=!0,de(),$(0),c.rotation.x=0,O=1,q=0
    },cancelReload(ge){
      de(),ge&&(xe=!1),d.visible=me.slot.ammo>0
    },shot(ge){
      le=0,b&&(b.right.impulse(.8),b.left.impulse(.6)),ge&&(xe=!0,d.visible=!1)
    },recoil(ge,ce,P){
      P.addRecoil&&P.addRecoil(.0092*ce*(.9+s()*.2),(s()-.5)*.005*ce),P.addShake&&P.addShake(.14*ce);
      let D=bh.pistol.recoil,B=i.adsE,X=(.9+s()*.2)*(P.crouching?.9:1),re=X*u0(1,D.adsRot,B),Y=X*u0(1,D.adsPos,B);
      i.kZ.v+=D.back*X*u0(1,D.adsBack,B),i.kP.v+=D.rise*re,i.kY.v+=(s()-.5)*D.yaw*re,i.kR.v+=(s()-.5)*D.roll*re,i.kU.v+=D.up*Y,i.kX.v+=(s()-.5)*2*D.side*Y
    },reload(ge,ce){
      let P=n.ev,D=ge.empty;
      P(ge,"magout",It.magout)&&(i.bump.v+=.1),ce>=It.swap&&!ge.f.fresh&&(ge.f.fresh=1,d.visible=!0),P(ge,"maginsert",It.insert)&&(i.bump.v+=.1,i.kR.v+=.5),P(ge,"magin",It.magin)&&(i.bump.v+=.85,i.kP.v+=.85,b&&b.left.impulse(1)),D&&P(ge,"slide",It.slide)&&(xe=!1,i.kZ.v-=.9,i.kP.v-=2.6,i.bump.v-=.12),i.antRT=.035*H1(ce,.03,It.magout)-.03*H1(ce,It.thumb-.08,It.slideRelease)*(D?1:0),i.antYT=-.002*H1(ce,It.insert-.1,It.insert)-.0065*H1(ce,It.fingers,It.magin)+.003*H1(ce,It.thumb-.08,It.slideRelease)*(D?1:0);
// A single grip-space transform drives both the visible silhouette and the hand.
// The old and incoming graphic share a draw slot and exchange below the viewport.
const s4=paSmooth;
paBlend=s4(ce,.07,.365)*(1-s4(ce,It.magin,It.regrip));
if(ce<It.swap){
 const a=Math.max(0,ce-It.magout);
 const rise=Math.min(a,.138),fall=Math.max(0,a-.138);
 Q.set(0,-1,0).applyQuaternion(N.copy(o.quaternion).invert());
 u.position.copy(f).addScaledVector(p,.235*rise+4.72*rise*rise+1.538*fall).addScaledVector(Q,4.9*fall*fall);
 u.quaternion.copy(h).multiply(N.setFromAxisAngle(Z.set(1,0,0),-2.02*fall));
} else {
 const r=s4(ce,It.swap,.852),approach=s4(ce,.80,1.006),
       seat=s4(ce,.962,It.magin),ease=s4(ce,It.magin,It.rebound);
 H.copy(paLow).lerp(paMid,r);
 H.x-=.042*r*(1-r)*4;H.z+=.022*r*(1-r)*4;
 H.addScaledVector(p,-.047*approach-.066*seat-.005*ease);
 u.position.copy(f).add(H);
 u.quaternion.copy(paLowQ).slerp(h,r)
}
paBody.visible=u.position.distanceToSquared(f)>.000001;
let re=G.pose;G.busy=true;
if(ce<It.swap){
 const r=s4(ce,.055,It.swap-.032),v=1-r;
 A.copy(M.p).lerp(paWrist,r);
 A.x-=.041*4*v*r;A.z+=.029*4*v*r;
 F.copy(M.q).slerp(paQ,s4(ce,.038,.434));
 te(re,y.support.pose,k,paHold,dn(ce,.03,It.swap-.01))
} else {
 const spread=s4(ce,.918,1.163);
 W.copy(paCarry).lerp(paPalm,spread).applyQuaternion(u.quaternion);
 A.copy(u.position).add(W);F.copy(u.quaternion).multiply(paHand);
 tn(re,paHold,y.slap.pose,spread);
 const weight=s4(ce,It.magin+.012,It.regrip+.009);
 if(weight>0){
   let inv=1-weight;
   A.lerp(M.p,weight);
   A.x-=.042*4*weight*inv;A.y-=.034*4*weight*inv;A.z+=.021*4*weight*inv;
   F.slerp(M.q,s4(ce,It.magin+.015,It.regrip-.008));
   const grip=s4(ce,It.magin,It.regrip);
   if(grip<.5)tn(re,re,C,grip*2);else tn(re,C,y.support.pose,(grip-.5)*2)
 }
}
G.p.copy(A),G.q.copy(F),D?(j=ce<It.thumb?1:1-Ot(dn(ce,It.thumb,It.slideRelease)),$(ce<It.slideRelease?G0.slideLock:G0.slideLock*Math.max(0,1-(ce-It.slideRelease)/(It.slide-It.slideRelease))),ue=Ot(dn(ce,It.thumb-.16,It.thumb-.01))*(1-Ot(dn(ce,It.slide+.02,It.slide+.16)))):ue=0,i.reloadW=Math.min(Ot(ce/.289),1-Ot((ce-(It.magin-.012))/.35)),i.rackW=D?Ot((ce-(It.magin+.05))/.28)*(1-Ot((ce-(It.slide+.04))/.24)):0
    },endReload(){
      de()
    },parts(ge,ce,P){
      le+=ge;
      let D=.066;
      if(!(P&&xe)){
        let B=le<D?le<.024?le/.024:1-(le-.024)/(D-.024):0;
        xe&&le>.024&&(B=Math.max(B,G0.slideLock/G0.slideTravel)),$(G0.slideTravel*B),j=xe&&le>.03?1:0
      }
      c.rotation.x=-.06*j,q=ce
    },armTargets(ge,ce){
      let P=i.spV.x>.3||i.reload||i.hol>.12?0:1;
      O+=(P-O)*(1-Math.exp(-16*ce)),ge.r.p.copy(y.grip.p),ge.r.q.copy(y.grip.q),tn(ge.r.pose,y.grip.pose,y.trigger.pose,Ot(O)),ge.r.trig=q*O;
      let D=Math.min(1,Math.max(0,i.spV.x)),B=Ot(Math.min(1,Math.max(0,i.adsV.x))),X=ol.ads;
      if(ge.r.pole.fromArray(ol.poleR).lerp(Z.fromArray(ol.sprintPoleR),D).lerp(Z.fromArray(X.poleR),B),ge.r.sh.fromArray(ol.shR).lerp(Z.fromArray(ol.sprintShR),D).lerp(Z.fromArray(X.shR),B),ge.l.p.copy(G.p),ge.l.q.copy(G.q),ge.l.pose.set(G.busy?G.pose:y.support.pose),ge.l.trig=0,ge.l.pole.fromArray(ol.poleL).lerp(Z.fromArray(X.poleL),B).lerp(Z.set(-.342,-.94,0),paBlend),ge.l.sh.fromArray(ol.shL).lerp(Z.fromArray(X.shL),B),ue>0)for(let re=0;
      re<4;
      re++)ge.r.pose[re]+=(y.stop.pose[re]-ge.r.pose[re])*ue
    },snapArms(){
      O=i.spV.x>.3||i.reload||i.hol>.12?0:1
    },setLocked(ge){
      xe=!!ge,d.visible=!ge,ge&&(le=9)
    },get locked(){
      return xe
    },holds:y
  };
  return me
}
var Js=K,UD=["kZ","kP","kY","kR","kX","kU"],DS=["kZ","kP","kY","kR","kX","kU","swY","swP","jY","jP","jR","inZ","inX","inP","inR","bump","antY","antR","amt","wall"],Hh={
  p:[.085,-.34,.07],r:[-.5,.22,-.42]
},LS=1.25,O1=Math.PI*2,P5=.965,FS=n=>-(.9*Math.sin(n)+.318*Math.sin(2*n)+.1*Math.sin(3*n))*.9416,NS={
  walk:1.55,sprint:2.1,crouch:1.05
};// View-model keys and belt positions are independent. Durations and values are SALTLINE game units.
