function Mw(n,e,t,i,{
  s=1,up:o=!1,tint:r=[.3,.36,.44]
}={}){
  let a=[],l=(c,u,f,h,p,d)=>a.push(Pe(c,u,f,h,p,d));
  for(let c of[-5,5])for(let u of[-5.4,5.4])l(c-.6,0,u-.6,c+.6,24,u+.6);
  for(let c of[-5.4,5.4])l(-5,12.5,c-.45,5,13.5,c+.45),l(-5,23,c-.4,5,23.8,c+.4),a.push(v0([-5,13.5,c],[5,23,c],.4,.4));
  for(let c of[-5,5])l(c-.45,12.5,-5.4,c+.45,13.5,5.4),l(c-.45,22.8,-5.4,c+.45,23.8,5.4),l(c-.45,3.6,-5.4,c+.45,4.6,5.4);
  l(-11.5,21.2,-2.3,6.3,22.8,2.3),l(-10.9,22.8,-2.9,-3.1,26,2.9);
  for(let c of[-1,1])a.push(v0([5,23.8,c*5.4],[4.1,30,c*1.5],.6,.6)),a.push(v0([-5,23.8,c*5.4],[4.1,30,c*1.5],.5,.5));
  l(3.6,29.6,-2,4.6,30.4,2),o?(a.push(v0([6.6,22,0],[10.5,52,0],4.6,1.6)),a.push(v0([4.1,30,0],[9.4,44,0],.3,.3))):(l(6.6,21.2,-2.3,38.5,22.8,2.3),a.push(v0([4.1,30,0],[20.5,24.3,0],.3,.3)),a.push(v0([4.1,30,0],[34.5,24.3,0],.3,.3)),l(15,18.3,2.4,19.5,22.2,4.4));
  for(let c of a)c.scale(s,s,s),c.translate(t,0,i),n.add(e,c,r);
  return o?[t+10.5*s,52.6*s,i]:[t+4.1*s,31*s,i]
}
var bt=41,xP=8,Io=-9,Ln=63,vP=-4.4,Ks=13,ch=-1.6,_w=(n,e,t)=>{
  let i=Math.min(1,Math.max(0,(t-n)/(e-n)));
  return i*i*(3-2*i)
},yP=n=>1.7*Math.pow(Math.max(0,1-n/20),2)+.5*Math.pow(Math.max(0,(n-(Ln-12))/12),2),ds=n=>Ks+yP(n),l1=n=>1.15*(1-_w(14.5,18,n)+_w(Ln-10.5,Ln-8,n)),$o=n=>ds(n)+l1(n),bP=$o(0);
function N0(n,e,t){
  let i=(bP-e)*.22,s=Math.max(0,1-n/22),o=Io-n-i*s,r=Math.min(1,Math.max(0,(e-ch)/(Ks-ch))),a=17-8.5*Math.pow(r,1.3),l=n/a,c=l>=1?1:Math.pow(Math.sin(l*Math.PI/2),.72),u=.2+(xP-.2)*c,f=(n-(Ln-10))/10;
  return f>0&&(u*=1-.24*f*f*(1-.6*r)),new K(bt+t*u,e,o)
}
function Ba(n,e,t){
  let s=N0(n+.05,e,t).sub(N0(Math.max(0,n-.05),e,t)),o=N0(n,e+.05,t).sub(N0(n,e-.05,t)),r=s.cross(o).normalize();
  return r.x*t+r.z*.25<0&&r.negate(),r
}
function fu(n,e,t,i,s,o=.012,r=6,a=1){
  let l=[],c=[],u=[],f=[];
  for(let d=0;
  d<=a;
  d++)for(let m=0;
  m<=r;
  m++){
    let x=n+(e-n)*m/r,v=t+(i-t)*d/a,y=Ba(x,v,s),b=N0(x,v,s).addScaledVector(y,o);
    l.push(b.x,b.y,b.z),u.push(y.x,y.y,y.z),c.push(s<0?1-m/r:m/r,d/a)
  }
  let h=r+1;
  for(let d=0;
  d<a;
  d++)for(let m=0;
  m<r;
  m++){
    let x=d*h+m,v=x+1,y=x+h+1,b=x+h;
    s>0?f.push(x,v,y,x,y,b):f.push(x,y,v,x,b,y)
  }
  let p=new pt;
  return p.setAttribute("position",new et(l,3)),p.setAttribute("normal",new et(u,3)),p.setAttribute("uv",new et(c,2)),p.setIndex(f),p
}
var Lg=class{
  constructor(){
    this.p=[],this.n=[],this.u=[],this.c=[]
  }
  v(e,t,i,s,o){
    this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.u.push(i,s),this.c.push(o[0],o[1],o[2])
  }
  quad(e,t,i,s){
    let o=e[1].clone().sub(e[0]),r=e[3].clone().sub(e[0]),a=o.cross(r).dot(t[0])>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];
    for(let l of a)this.v(e[l],t[l],i[l][0],i[l][1],s[l])
  }
  geo(){
    let e=new pt;
    return e.setAttribute("position",new et(this.p,3)),e.setAttribute("normal",new et(this.n,3)),e.setAttribute("uv",new et(this.u,2)),e.setAttribute("color",new et(this.c,3)),e
  }
},hu=(n,e)=>{
  let t=Math.imul(n+31,374761393)^Math.imul(e+17,668265263);
  return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295
};
function ww(n,e){
  let t=new ho,i=po(n,"hull_paint"),s=po(n,"hull_red"),o=po(n,"paint_white"),r=n.mats.get("steel_dark"),a=n.mats.get("steel_galv"),l=n.mats.get("rope"),c=n.mats.get("rubber"),u=[2.6,1.75,.95],f=ee=>e.add(ee,u,0),h=(ee,le,xe)=>t.add(ee,le,xe),p=[0,.35,.9,1.8,3,4.5,6,8,10,12,14.5,17,20];
  for(let ee=23;
  ee<Ln-.5;
  ee+=3)p.push(ee);
  p.push(Ln);
  let d=[0,.17,.34,.5,.66,.83,1],m=ee=>{
    let le=ds(ee),xe=[vP,-2.3,-.4,1];
    for(let j=1;
    j<d.length;
    j++)xe.push(1+(le-1)*d[j]);
    return xe.push($o(ee)),xe
  },x=10,v=3,y=new Lg,b=new Lg,g=(ee,le,xe,j)=>{
    let O=Cv(ee.x*.6,ee.y,ee.z*.6,void 0,.8),q=[O[0]*j,O[1]*j,O[2]*j];
    return le<v?ee.y<-.2?(q[0]*=.55,q[1]*=.72,q[2]*=.55):xe&&(q[0]*=1.12,q[1]*=1,q[2]*=.92):ee.y<1.1&&(q[0]*=1.7,q[1]*=1.62,q[2]*=1.45),q
  };
  for(let ee of[-1,1])for(let le=0;
  le<p.length-1;
  le++){
    let xe=p[le],j=p[le+1],O=m(xe),q=m(j);
    for(let ue=0;
    ue<x;
    ue++){
      if(ue===x-1&&l1(xe)<.02&&l1(j)<.02)continue;
      let de=(ue<v?.8:.58)+.36*hu(le*7+(ee>0?100:0),ue),$=[N0(xe,O[ue],ee),N0(j,q[ue],ee),N0(j,q[ue+1],ee),N0(xe,O[ue+1],ee)],se=[Ba(xe,O[ue],ee),Ba(j,q[ue],ee),Ba(j,q[ue+1],ee),Ba(xe,O[ue+1],ee)],fe=[[xe,O[ue]],[j,q[ue]],[j,q[ue+1]],[xe,O[ue+1]]],me=[g($[0],ue,!1,de),g($[1],ue,!1,de),g($[2],ue,!0,de),g($[3],ue,!0,de)];
      if(xe>1.5&&ue>=2&&ue<x-1){
        let ge=$[0].clone().add($[1]).add($[2]).add($[3]).multiplyScalar(.25);
        for(let ce=0;
        ce<4;
        ce++)se[ce].addScaledVector(ge.clone().sub($[ce]).normalize(),.075).normalize()
      }(ue<v?y:b).quad($,se,fe,me)
    }
  }{
    let ee=m(0),le=m(Ln),xe=Ft(0,.2,1).normalize(),j=Ft(0,0,-1),O=Ft(0,1,0);
    for(let q=0;
    q<x;
    q++){
      let ue=q<v?[.8,.8,.8]:[.9,.9,.9];
      (q<v?y:b).quad([N0(0,ee[q],-1),N0(0,ee[q],1),N0(0,ee[q+1],1),N0(0,ee[q+1],-1)],[xe,xe,xe,xe],[[0,ee[q]],[.4,ee[q]],[.4,ee[q+1]],[0,ee[q+1]]],[ue,ue,ue,ue]),(q<v?y:b).quad([N0(Ln,le[q],-1),N0(Ln,le[q],1),N0(Ln,le[q+1],1),N0(Ln,le[q+1],-1)],[j,j,j,j],[[0,le[q]],[14,le[q]],[14,le[q+1]],[0,le[q+1]]],[ue,ue,ue,ue])
    }
    for(let q=0;
    q<p.length-1;
    q++){
      let ue=N0(p[q],ds(p[q]),-1),de=N0(p[q],ds(p[q]),1),$=N0(p[q+1],ds(p[q+1]),1),se=N0(p[q+1],ds(p[q+1]),-1),fe=[.75,.72,.7];
      y.quad([ue,de,$,se],[O,O,O,O],[[ue.x,ue.z],[de.x,de.z],[$.x,$.z],[se.x,se.z]],[fe,fe,fe,fe])
    }
  }
  h(s,y.geo()),h(i,b.geo());
  {
    let ee=(xe,j)=>N0(xe,j,-1).addScaledVector(Ba(xe,j,-1),.012),le=[1.05,.92,.8];
    for(let xe=2;
    xe<p.length-1;
    xe++){
      let j=m(p[xe]),O=m(p[xe+1]);
      for(let q=4;
      q<=9;
      q++)h(i,v0(ee(p[xe],j[q]),ee(p[xe+1],O[q]),.03,.045),le);
      for(let q=3;
      q<9;
      q++)(xe+q)%2===0&&h(i,v0(ee(p[xe],j[q]),ee(p[xe],j[q+1]),.035,.03),le)
    }
  }
  for(let ee of[-1,1]){
    for(let de=3;
    de<p.length-1;
    de++){
      let $=(se,fe)=>N0(se,fe,ee).addScaledVector(Ba(se,fe,ee),.07);
      h(i,v0($(p[de],9.6),$(p[de+1],9.6),.16,.3),[.55,.55,.55]),l1(p[de])>.6&&l1(p[de+1])>.6&&h(r,dt(N0(p[de],$o(p[de]),ee),N0(p[de+1],$o(p[de+1]),ee),.07,6))
    }
    for(let de=0;
    de<3;
    de++)h(r,dt(N0(p[de],$o(p[de]),ee),N0(p[de+1],$o(p[de+1]),ee),.07,6));
    let le=[];
    for(let de=18;
    de<=Ln-10.4;
    de+=3)le.push(N0(de,ds(de),ee).add(Ft(-ee*.12,0,0)));
    os(t,r,le,{
      h:1.05,post:1.5,r:.028
    });
    let xe=4.6,j=ds(xe)-2.3,O=N0(xe,j,ee),q=Ba(xe,j,ee);
    h(r,dt(O.clone().addScaledVector(q,-.3),O.clone().addScaledVector(q,.22),.5,12,!0));
    let ue=(de,$,se)=>N0(de,$,ee).addScaledVector(Ba(de,$,ee),se);
    h(r,v0(ue(xe,j-.1,.34),ue(xe,j-2.3,.3),.22,.22,.03)),h(r,v0(ue(xe-.95,j-2.45,.34),ue(xe+.95,j-2.45,.34),.42,.42,.05));
    for(let de of[-.8,.8])h(r,v0(ue(xe+de,j-2.4,.3),ue(xe+de*1.1,j-1.1,.34),.5,.12,.02))
  }
  let E=n.mats.label("KITTIWAKE",{
    color:"white",font:"sans",distress:.3
  });
  {
    let le=Math.min(12,1.7*Math.max(2,E.aspect||6));
    h(E.material,fu(7.6,7.6+le,10.25,10.25+1.7,-1,.014,10,1)),h(E.material,fu(7.6,7.6+le,10.25,10.25+1.7,1,.014,10,1))
  }
  let M=n.mats.decal("rust_run");
  h(M.material,fu(4.6-.8,4.6+.8,ds(4.6)-9.5,ds(4.6)-2.6,-1,.012,2,3));
  for(let ee=21.5;
  ee<Ln-11;
  ee+=5.5){
    let le=N0(ee,Ks-.45,-1);
    h(r,Pe(le.x-.04,le.y-.09,le.z-.3,le.x+.01,le.y+.09,le.z+.3));
    let xe=2.6+3.2*hu(Math.round(ee*10),5);
    h(M.material,fu(ee-.45,ee+.45,Ks-.5-xe,Ks-.5,-1,.012,1,1))
  }
  for(let ee of[6.4,Ln-7])for(let le=0;
  le<9;
  le++){
    let xe=1.6+le*.62;
    h(o,fu(ee,ee+(le%2?.28:.5),xe,xe+.13,-1,.01,1,1),[1.1,1.1,1.05])
  }
  h(o,fu(33,33.9,3.2,3.3,-1,.01,1,1),[1.1,1.1,1.05]),h(o,fu(33.4,33.5,2.4,4.1,-1,.01,1,1),[1.1,1.1,1.05]);
  let _=ds(7);
  for(let ee of[-1,1]){
    h(r,Pt(.55,.55,.9,"x",bt+ee*1.5,_+.75,Io-6.2,12)),h(r,Pe(bt+ee*.5,_,Io-6.9,bt+ee*2.6,_+.5,Io-5.5,.04));
    for(let le of[0,.7])h(r,Pt(.16,.16,.7,"y",bt+ee*4.2,_+.35,Io-8.5-le,8))
  }
  let T=Io-10.5,w=_+15;
  h(o,Pt(.26,.42,15,"y",bt,_+7.5,T,10),[.85,.8,.7]),h(o,Pe(bt-2.6,_+10,T-.12,bt+2.6,_+10.24,T+.12),[.85,.8,.7]),h(r,dt([bt,w,T],[bt,w+2.4,T],.03,5));
  for(let ee of[-1,1])h(r,dt([bt+ee*2.5,_+10.2,T],[bt+ee*5.6,_+.6,T-1.2],.022,4)),h(r,dt([bt+ee*2.5,_+10.2,T],[bt,w,T],.02,4));
  h(r,dt([bt,w,T],[bt,$o(0)+.3,Io-.4],.022,4)),h(r,dt([bt,$o(0),Io-.3],[bt,$o(0)+2.6,Io-.15],.03,5));
  let S=Ft(bt,_+2.2,T-.5),R=Ft(bt+1.2,_+9.5,T-11.5);
  h(o,dt(S,R,.2,8,!0),[.85,.8,.7]),h(r,dt(R,[bt,w-.4,T],.022,4)),h(r,dt(R,[R.x,Ks+4,R.z],.018,4)),h(r,Pe(R.x-.18,Ks+3.4,R.z-.18,R.x+.18,Ks+4,R.z+.18,.04)),e.add(Rn(bt,w-.6,T+.5,.14),[5,4.6,3.8],0);
  let z=[[.62,.17,.13],[.17,.29,.5],[.2,.42,.3],[.78,.36,.12],[.8,.62,.16],[.82,.83,.8],[.4,.43,.47],[.16,.42,.45]];
  [[-45.6,12.19],[-32.7,12.19],[-22.8,6.06]].forEach(([ee,le],xe)=>{
    h(s,Pe(bt-7.7,Ks,ee-le/2-.2,bt+7.7,Ks+.42,ee+le/2+.2,.04),[.6,.6,.62]);
    for(let j=0;
    j<6;
    j++){
      let O=bt+(j-2.5)*2.52,q=xe===2?2:2+(hu(j*3+xe,9)>.4?1:0);
      for(let ue=0;
      ue<q;
      ue++){
        let de=Ks+.44+ue*2.61,$=z[Math.floor(hu(j*5+ue*13+xe*29,2)*z.length)];
        if(h(o,Pe(O-1.22,de,ee-le/2,O+1.22,de+2.59,ee+le/2,.035),$),j===0)for(let se=ee-le/2+.5;
        se<ee+le/2-.3;
        se+=.58)h(o,Pe(O-1.24,de+.15,se-.1,O-1.21,de+2.45,se+.1),$)
      }
    }
    for(let j of[ee-le/2-.45,ee+le/2+.45]){
      for(let O=0;
      O<=6;
      O++)h(r,Pe(bt+(O-3)*2.52-.05,Ks,j-.05,bt+(O-3)*2.52+.05,Ks+5.6,j+.05));
      for(let O of[Ks+2.9,Ks+5.6])h(r,Pe(bt-7.6,O-.05,j-.12,bt+7.6,O+.05,j+.12))
    }
  });
  let L=[.92,.93,.92],U=-53,k=-66.5;
  [[7.2,13,15.9,0],[6.7,15.9,18.7,.5],[6.3,18.7,21.5,1],[6.5,21.5,24.4,1.5]].forEach(([ee,le,xe,j],O)=>{
    h(o,Pe(bt-ee,le,k+j*.4,bt+ee,xe,U-j,.08),L),h(o,Pe(bt-ee-.7,xe-.06,k+j*.4-.3,bt+ee+.7,xe+.06,U-j+1),[.7,.72,.72]);
    let q=xe+.06,ue=bt-ee-.67,de=bt+ee+.67,$=U-j+.97,se=k+j*.4-.27;
    if(os(t,a,[[ue,q,se],[ue,q,$],[de,q,$],[de,q,se]],{
      h:1.05,post:1.6,r:.026
    }),O<3)for(let fe=U-j-1.2,me=0;
    fe>k+1.5;
    fe-=1.45,me++){
      let ge=hu(me*3+O*11,4)>.8;
      for(let ce of[-1,1]){
        let P=Pe(bt+ce*(ee+.012)-.012,le+1.25,fe-.33,bt+ce*(ee+.012)+.012,le+1.85,fe+.33);
        ge&&ce<0?f(P):h(r,P)
      }
    }
    if(O<3)for(let fe=bt-ee+1,me=0;
    fe<bt+ee-.6;
    fe+=1.5,me++){
      let ge=Pe(fe-.33,le+1.25,U-j-.01,fe+.33,le+1.85,U-j+.014);
      hu(me+O*7,8)>.84?f(ge):h(r,ge)
    }
  });
  let A=21.5,F=U-1.5,H=6.5;
  h(r,Pe(bt-H+.2,A+1.3,F-.01,bt+H-.2,A+2.25,F+.02));
  for(let ee=bt-H+.75,le=0;
  ee<bt+H-.4;
  ee+=1.05,le++)hu(le,21)>.62&&f(Pe(ee-.44,A+1.36,F+.02,ee+.44,A+2.19,F+.03)),h(o,Pe(ee+.48,A+1.3,F,ee+.57,A+2.25,F+.04),L);
  for(let ee of[-1,1])h(r,Pe(bt+ee*H-.02,A+1.3,F-5,bt+ee*H+.02,A+2.25,F-.2)),h(o,Pe(bt+ee*6.4,A-.12,F-3.4,bt+ee*8.3,A+.02,F+.9,.03),L),h(o,Pe(bt+ee*8.22,A,F-3.4,bt+ee*8.3,A+1.1,F+.9),L),h(o,Pe(bt+ee*6.5,A,F+.82,bt+ee*8.3,A+1.1,F+.9),L),h(r,v0([bt+ee*6.6,A-2.6,F-1.2],[bt+ee*8.1,A-.1,F-1.2],.12,.12)),e.add(Rn(bt+ee*8.25,A+1.35,F-.4,.13),ee<0?[.3,5,1.6]:[6,.4,.3],0);
  f(Pe(bt-2.2,24.42,F+.6,bt-1.6,24.52,F+.9)),f(Pe(bt+1.6,24.42,F+.6,bt+2.2,24.52,F+.9));
  let N=Ft(bt,24.46,-57.5);
  h(o,Pt(.16,.28,8.5,"y",N.x,N.y+4.25,N.z,8),L),h(o,Pe(N.x-2.4,N.y+5.2,N.z-.08,N.x+2.4,N.y+5.36,N.z+.08),L),h(o,Pe(N.x-1.3,N.y+7.3,N.z-.06,N.x+1.3,N.y+7.42,N.z+.06),L),h(o,Pe(N.x-.5,N.y+3.2,N.z,N.x+.5,N.y+3.3,N.z+1.2),L);
  for(let ee of[-2.3,-1.2,1.2,2.3])h(r,dt([N.x+ee,N.y+5.36,N.z],[N.x+ee,N.y+5.36+(Math.abs(ee)>2?3.2:1.2),N.z],.012,4));
  h(r,dt([N.x,N.y+8.5,N.z],[N.x,N.y+10.8,N.z],.015,4));
  for(let ee of[-1,1])h(r,dt([N.x+ee*2.3,N.y+5.3,N.z],[bt+ee*6,24.5,k+2],.014,4));
  e.add(Rn(N.x,N.y+8.7,N.z+.3,.14),[5,4.6,3.8],0),e.add(Rn(N.x,N.y+7.6,N.z,.12),[8,.4,.25],3.4,.6,.4);
  let Z=-62.6;
  h(o,Pe(bt-1.7,24.4,Z-2.3,bt+1.7,29.3,Z+2.1,.25),[.2,.34,.5]),h(o,Pe(bt-1.72,27.2,Z-2.32,bt+1.72,28.1,Z+2.12,.1),[.9,.88,.8]),h(o,Pe(bt-1.75,29.3,Z-2.35,bt+1.75,30.3,Z+2.15,.2),[.07,.07,.08]);
  for(let ee of[-.9,.5])h(r,Pt(.28,.28,1.1,"y",bt,30.7,Z+ee,10));
  let Q=n.mats.decal("logo_b");
  h(Q.material,cu(2.6,2.6/Math.max(1,Q.aspect||1),bt-1.705,26.1,Z-.1,-Math.PI/2));
  {
    let ee=bt-7.9,le=17.5,xe=-61,j=[1.25,.42,.1],O=new Uc(1.15,3.6,4,12);
    O.rotateX(Math.PI/2),O.scale(.95,.82,1),O.translate(ee,le,xe),h(o,O,j),h(o,Pe(ee-.6,le+.7,xe-1.2,ee+.6,le+1.25,xe+.9,.12),j);
    for(let q of[-2.1,2.1])h(r,v0([bt-6.9,15.9,xe+q],[ee-.2,le+2.3,xe+q],.16,.22)),h(r,dt([ee-.2,le+2.2,xe+q],[ee,le+.9,xe+q*.8],.02,4))
  }
  h(r,dt([bt,$o(Ln),Io-Ln+.4],[bt,$o(Ln)+3.4,Io-Ln-.3],.03,5)),e.add(Rn(bt,$o(Ln)+.6,Io-Ln-.1,.1),[4,3.7,3],0);
  {
    let ee=Ft(32.55,13,-51.5),le=Ft(31.4,1.25,-38.5);
    for(let xe of[-.4,.4])h(a,v0([ee.x+xe,ee.y-.1,ee.z],[le.x+xe,le.y-.1,le.z],.05,.3)),h(a,dt([ee.x+xe,ee.y+1,ee.z],[le.x+xe,le.y+1,le.z],.025,5)),h(a,dt([ee.x+xe,ee.y+.5,ee.z],[le.x+xe,le.y+.5,le.z],.02,4));
    for(let xe=0;
    xe<=8;
    xe++){
      let j=ee.clone().lerp(le,xe/8);
      for(let O of[-.4,.4])h(a,dt([j.x+O,j.y-.1,j.z],[j.x+O,j.y+1,j.z],.02,4))
    }
    for(let xe=1;
    xe<44;
    xe++){
      let j=ee.clone().lerp(le,xe/44);
      h(a,Pe(j.x-.38,j.y-.02,j.z-.12,j.x+.38,j.y,j.z+.12))
    }
    h(a,Pe(31,1.15,-38.5,32,1.2,-37.3)),h(a,v0([31.2,1.2,-37.9],[29.2,.12,-37.9],.8,.06)),os(t,a,[[31,1.2,-37.32],[32,1.2,-37.32],[32,1.2,-38.5]],{
      post:1.1
    }),h(r,dt([ee.x,ee.y+3.2,ee.z+4],[le.x,le.y+1.2,le.z+.3],.014,4)),h(r,v0([33.2,13.2,ee.z+4],[32.2,16.4,ee.z+4],.14,.14))
  }
  let W=(ee,le,xe,j)=>{
    let O=N0(ee,le,-1);
    O.x-=.1,h(l,ia(Ua(O,xe,j,12),.042,5));
    let q=Ua(O,xe,j,12)[3],ue=Ua(O,xe,j,12)[4].clone().sub(q).normalize(),de=Pt(.42,.42,.012,"y",0,0,0,12);
    de.applyQuaternion(new St().setFromUnitVectors(Ft(0,1,0),ue)),de.translate(q.x,q.y,q.z),h(a,de),h(r,Pe(O.x-.12,O.y-.28,O.z-.35,O.x+.12,O.y+.28,O.z+.35,.05))
  };
  W(4.4,ds(4.4)+.55,Ft(29.2,.5,-12),1.3),W(4.9,ds(4.9)+.55,Ft(29.2,.36,-12.1),1.7),W(1.6,ds(1.6)+.6,Ft(29.2,.5,-2),1.6),W(2.2,ds(2.2)+.6,Ft(29.2,.36,-2.1),2.2),W(Ln-5,ds(Ln-5)+.6,Ft(29.2,.5,-82),1.6),W(Ln-9,ds(Ln-9)+.6,Ft(29.2,.45,-58),1.2);
  for(let ee of[-82,-58])h(r,Pt(.2,.26,.55,"y",29.2,.27,ee,10)),h(r,Pt(.34,.3,.14,"y",29.2,.6,ee,10));
  for(let ee of[-17.6,-37,-54])h(c,Pt(1.25,1.25,2.2,"z",31.55,ch+.35,ee,14)),h(c,Pt(.45,1.25,.5,"z",31.55,ch+.35,ee+1.35,14)),h(c,Pt(1.25,.45,.5,"z",31.55,ch+.35,ee-1.35,14)),h(l,dt([31.55,ch+1.6,ee],[29.9,.1,ee+.6],.03,4));
  let J=t.build({
    cast:!0,recv:!0
  });
  J.name="ship";
  let G=new ho;
  G.add(o,Pe(-1.25,-.07,-.1,1.25,.07,.1,.02),L),G.add(o,Pt(.1,.12,.25,"y",0,-.18,0,8),L);
  let te=G.build({
    cast:!1
  });
  te.position.set(N.x,N.y+3.62,N.z+.8),te.userData.noMerge=!0,J.add(te);
  let oe=[{
    min:[33,-5,Io-Ln],max:[49,15,-17.5]
  },{
    min:[34.9,-5,-17.5],max:[47.1,15.5,-13]
  },{
    min:[37.7,-5,-13],max:[44.3,16,-9.3]
  },{
    min:[bt-7.2,13,k],max:[bt+7.2,24.4,U]
  }];
  return{
    root:J,radar:te,colliders:oe,tris:t.tris,name:"KITTIWAKE"
  }
}
function Ew(n,e){
  let t=new ho,i=po(n,"plastic_grey"),s=po(n,"paint_orange"),o=n.mats.get("polymer_black"),r=n.mats.get("steel_galv"),a=n.mats.get("glass"),l=(U,k,C)=>t.add(U,k,C),c=[2,2.02,2.08],u=[.5,.5,.52],f=[1.9,1.7,1.2],h=[[-3.35,.5,1.03],[-1.6,.5,1.06],[.5,.52,1.05],[1.8,.58,.93],[2.75,.68,.6],[3.3,.78,.22]],p=[...h.map(U=>Ft(U[0],U[1],U[2])),Ft(3.43,.8,0),...h.slice().reverse().map(U=>Ft(U[0],U[1],-U[2]))],d=new Sa(p,!1,"centripetal"),m=new Ta(d,60,.27,12,!1);
  {
    let U=m.attributes.uv,k=d.getLength();
    for(let C=0;
    C<U.count;
    C++)U.setXY(C,U.getX(C)*k,U.getY(C)*1.7)
  }
  l(i,m,c);
  for(let U of[-1,1])l(i,Pt(.07,.27,.42,"x",-3.56,.5,U*1.03,12),c);
  let x=11,v=[];
  for(let U=0;
  U<x;
  U++){
    let k=.04+.92*U/(x-1),C=d.getPointAt(k),A=d.getTangentAt(k),F=new jn(.276,.016,5,14);
    F.applyQuaternion(new St().setFromUnitVectors(Ft(0,0,1),A)),F.translate(C.x,C.y,C.z),l(i,F,u);
    let H=Ft(C.x,0,C.z).sub(Ft(Math.min(C.x,2.2),0,0)).normalize();
    v.push(C.clone().addScaledVector(H,.2).add(Ft(0,.2,0)))
  }
  for(let U=0;
  U<x-1;
  U++)l(i,ia(Ua(v[U],v[U+1],.1,4),.012,4),f);
  let y=[-3.4,-2,-.5,1,2,2.8,3.3],b=[.9,.93,.93,.85,.62,.34,.08],g=[.22,.22,.24,.3,.42,.56,.7],E=[-.3,-.32,-.33,-.3,-.15,.15,.62],M=[],_=(U,k,C)=>{
    let A=k.clone().sub(U).cross(C.clone().sub(U)),F=U.clone().add(k).add(C).multiplyScalar(1/3),H=Ft(0,F.y-.45,F.z);
    Math.abs(F.x)>3.39&&H.set(F.x,0,0),A.dot(H)<0?M.push(U.x,U.y,U.z,C.x,C.y,C.z,k.x,k.y,k.z):M.push(U.x,U.y,U.z,k.x,k.y,k.z,C.x,C.y,C.z)
  };
  for(let U of[-1,1]){
    for(let k=0;
    k<y.length-1;
    k++){
      let C=Ft(y[k],E[k],0),A=Ft(y[k+1],E[k+1],0),F=Ft(y[k],g[k],U*b[k]),H=Ft(y[k+1],g[k+1],U*b[k+1]),N=Ft(y[k],.5+Math.max(0,g[k]-.22)*.6,U*(b[k]+.1)),Z=Ft(y[k+1],.5+Math.max(0,g[k+1]-.22)*.6,U*(b[k+1]+.1));
      _(C,A,H),_(C,H,F),_(F,H,Z),_(F,Z,N)
    }
    _(Ft(-3.4,E[0],0),Ft(-3.4,g[0],U*b[0]),Ft(-3.4,.78,U*(b[0]+.1))),_(Ft(-3.4,E[0],0),Ft(-3.4,.78,U*(b[0]+.1)),Ft(-3.4,.78,0))
  }
  let T=new pt;
  T.setAttribute("position",new et(M,3)),T.computeVertexNormals(),l(o,T),l(i,Pe(-3.38,.2,-.86,2.1,.26,.86),u),l(i,Pe(2,.26,-.62,2.85,.56,.62,.05),u),l(o,Pe(-3.46,.1,-.92,-3.34,.8,.92,.02)),l(r,dt([3.2,.95,-.12],[3.2,.95,.12],.02,5)),l(r,dt([3.2,.8,0],[3.2,.95,0],.018,5)),l(s,Pe(.3,.26,-.4,1,1.12,.4,.05),[1,.9,.85]),l(o,v0([.28,1.14,0],[.86,1.3,0],.76,.05));
  let w=Pe(-.012,0,-.42,.012,.5,.42);
  w.rotateZ(.42),w.translate(.95,1.2,0),l(a,w);
  for(let U of[-.43,.43])l(r,dt([.95,1.2,U],[.95-Math.sin(.42)*.52,1.2+Math.cos(.42)*.52,U],.016,5));
  l(r,dt([.95-Math.sin(.42)*.52,1.2+Math.cos(.42)*.52,-.43],[.95-Math.sin(.42)*.52,1.2+Math.cos(.42)*.52,.43],.016,5));
  let S=new jn(.18,.017,6,18);
  S.rotateY(Math.PI/2),S.rotateZ(-.5),S.translate(.2,1.12,-.12),l(o,S),l(r,dt([.2,1.12,-.12],[.36,1.03,-.12],.02,5));
  for(let U of[0,2.1,4.2])l(r,dt([.2,1.12,-.12],[.2+Math.sin(-.5)*Math.cos(U)*-.17,1.12+Math.cos(-.5)*Math.cos(U)*.17,-.12+Math.sin(U)*.17],.01,4));
  l(o,Pe(.34,1.16,.16,.5,1.34,.3,.02)),l(r,dt([.42,1.34,.23],[.36,1.48,.23],.012,4)),l(r,dt([.35,.3,-.46],[.35,1,-.46],.02,5)),l(r,dt([.35,1,-.46],[.95,1,-.46],.02,5)),l(r,dt([.35,.3,.46],[.35,1,.46],.02,5)),l(r,dt([.35,1,.46],[.95,1,.46],.02,5));
  for(let U of[-.75,-1.75])l(s,Pe(U-.28,.26,-.2,U+.28,.82,.2,.05),[1,.9,.85]),l(o,Pe(U-.3,.82,-.22,U+.3,.93,.22,.04)),l(o,Pe(U-.34,.93,-.2,U-.26,1.2,.2,.03)),l(r,dt([U+.3,.6,-.22],[U+.3,1.02,0],.014,4)),l(r,dt([U+.3,.6,.22],[U+.3,1.02,0],.014,4));
  l(s,Pe(-2.9,.26,-.3,-2.45,.58,.3,.04),[1.1,.5,.4]);
  for(let U of[-1,1])l(r,dt([-2.95,.55,U*.9],[-2.75,2,U*.55],.03,6)),l(r,dt([-2.3,.55,U*.9],[-2.75,1.3,U*.7],.022,5));
  l(r,dt([-2.75,2,-.55],[-2.75,2,.55],.03,6)),l(r,Pe(-2.88,2,-.2,-2.62,2.04,.2)),l(o,Pt(.05,.06,.1,"y",-2.75,2.09,0,8)),l(o,dt([-2.75,2,.42],[-2.9,3.7,.46],.011,5)),l(o,Pt(.16,.16,.07,"y",-2.75,2.1,-.36,10));
  for(let U of[-.36,.36])l(r,Pe(-3.6,.42,U-.16,-3.44,.78,U+.16,.02)),l(o,Pe(-4.1,.78,U-.23,-3.48,1.4,U+.23,.09)),l(i,Pe(-4.11,1,U-.235,-3.47,1.05,U+.235),[1.4,1.4,1.4]),l(o,Pe(-3.92,-.05,U-.085,-3.62,.8,U+.085,.03)),l(o,Pe(-4.02,-.52,U-.04,-3.6,-.05,U+.04,.015)),l(o,Pt(.07,.03,.42,"x",-3.9,-.3,U,8));
  for(let U of[-1.8,.4,1.7])l(s,Pt(.11,.11,.42,"y",U,.42,1.36,10),[1.2,.8,.7]),l(i,dt([U,.63,1.36],[U,.78,1.12],.01,4),f);
  let R=new jn(.26,.07,6,16);
  R.rotateY(Math.PI/2),R.translate(1.02,.72,0),l(s,R,[1.3,.6,.45]);
  let z=t.build({
    cast:!0,recv:!0
  });
  e.add(Rn(-2.75,2.2,0,.075),[1.2,11,3.2],1.5,0,.1),e.add(Rn(-2.75,2.2,0,.074),[1.2,11,3.2],1.5,.2,.08);
  let I=e.build();
  I&&(I.frustumCulled=!1,z.add(I));
  let L=new At;
  return L.name="boat",L.add(z),L.userData.noMerge=!0,{
    root:L,hullGrp:z,tris:t.tris
  }
}
var Pv=new Qe(12172214),Ng=(n,e=1)=>{
  let t=new Qe(n);
  return[e*t.r/Pv.r,e*t.g/Pv.g,e*t.b/Pv.b]
},Sw=[8200729,8200729,6957596,2047846,2047846,2307146,2906692,2906692,11751962,9062946,5922920,5922920,4146764,2055523,10121752,8093308,6962468,6962468].map(n=>Ng(n)),Fg=[[.6,.17,.13],[.17,.29,.5],[.2,.42,.3],[.76,.35,.12],[.78,.6,.16],[.8,.81,.78],[.4,.43,.47],[.16,.42,.45],[.55,.2,.15],[.2,.3,.45]],Aw=(n,e,t)=>{
  let i=Math.min(1,Math.max(0,(t-n)/(e-n)));
  return i*i*(3-2*i)
};
// Fade the skyline outward from the nearest playable edge.
function slYardDistance(x,z){
  return Math.max(0,Kn.min.x-x,x-Kn.quayX,Kn.min.z-z,z-Kn.max.z);
}
function Tw(x,z){return 1-.6*Aw(0,120,slYardDistance(x,z))}
function Rw(n,e){
  let t=new ho,i=po(n,"paint_white"),s=Rv(90417),o=[5.5,4.3,2.9],r=[8,.45,.25],a=[0,0,0];
  function l(C,A,F,H,N=1){
    let Z=au(A*.23+1.3,F*.31,H*.23+7.7),Q=au(A*1.9+4.1,2.2,H*1.9+9.3),W=N*(.56+.52*Z)*(.62+.38*Aw(0,5,F)),J=C[0]*W,G=C[1]*W,te=C[2]*W;
    if(Q>.62){
      let oe=Math.min(1,(Q-.62)/.3)*.55;
      J=J*(1-oe)+.3*oe*W,G=G*(1-oe)+.15*oe*W,te=te*(1-oe)+.08*oe*W
    }
    return a[0]=J,a[1]=G,a[2]=te,a
  }
  let c=(C,A)=>{
    if(!C)return;
    if(Array.isArray(C)){
      for(let Z of C)c(Z,A);
      return
    }
    C.computeBoundingBox();
    let F=C.boundingBox,H=(F.min.x+F.max.x)/2,N=(F.min.z+F.max.z)/2;
    if(H<31){
      let Z=Tw(H,N);
      Kr(C,(Q,W,J)=>l(A,Q,W,J,Z)),t.add(i,C)
    }else t.add(i,C,A)
  },u=[],f=[],h=[],p=[];
  function d(C,A,F){
    let H=C[1][0]-C[0][0],N=C[1][1]-C[0][1],Z=C[1][2]-C[0][2],Q=C[3][0]-C[0][0],W=C[3][1]-C[0][1],J=C[3][2]-C[0][2],G=(N*J-Z*W)*A[0]+(Z*Q-H*J)*A[1]+(H*W-N*Q)*A[2]<0;
    for(let te of G?[0,2,1,0,3,2]:[0,1,2,0,2,3]){
      let oe=C[te];
      u.push(oe[0],oe[1],oe[2]),f.push(A[0],A[1],A[2]),p.push(F[te][0],F[te][1],F[te][2]),Math.abs(A[0])>.5?h.push(oe[2],oe[1]):Math.abs(A[1])>.5?h.push(oe[0],oe[2]):h.push(oe[0],oe[1])
    }
  }
  let m=[.866,-.5,0],x=(C,A,F)=>A.map(H=>l(C,H[0],H[1],H[2],F).slice());
  function v(C,A,F,H,N,Z,Q,W,J){
    for(let G of W){
      let te,oe;
      G==="E"?(te=[[H,A,Z],[H,A,F],[H,N,F],[H,N,Z]],oe=m):G==="W"?(te=[[C,A,F],[C,A,Z],[C,N,Z],[C,N,F]],oe=[-1,0,0]):G==="S"?(te=[[C,A,Z],[H,A,Z],[H,N,Z],[C,N,Z]],oe=[0,0,1]):G==="N"?(te=[[H,A,F],[C,A,F],[C,N,F],[H,N,F]],oe=[0,0,-1]):(te=[[C,N,Z],[H,N,Z],[H,N,F],[C,N,F]],oe=[0,1,0]);
      let ee=x(Q,te,G==="T"?J*.8:G==="E"?J*.92:J);
      if(A<.1&&G!=="T")for(let le of[0,1])ee[le][0]*=.62,ee[le][1]*=.62,ee[le][2]*=.62;
      d(te,oe,ee)
    }
  }
  function y(C,A,F,{
    faceZ:H=0,ribs:N=!1,doorRows:Z=0,west:Q=!1
  }={}){
    let W=Math.sign(F-A),J=[];
    for(let oe=A,ee=1;
    W>0?oe<F:oe>F;
    oe+=W*2.62,ee++)ee%8>=1&&ee%8<=5&&J.push({
      z:oe,blk:Math.floor(ee/8),first:ee===1
    });
    let G=J.map((oe,ee)=>C.map((le,xe)=>{
      let j=au(le*.04+3,.5,oe.z*.05+7),O=Math.round(.2+j*5.4+(s()-.5)*2.4);
      return!oe.first&&s()<.07&&(O=0),Math.max(oe.first?2:0,Math.min(5,O))
    })),te=(oe,ee)=>oe>=0&&oe<J.length&&ee>=0&&ee<C.length?G[oe][ee]:0;
    J.forEach((oe,ee)=>C.forEach((le,xe)=>{
      let j=G[ee][xe],O=oe.z,q=Tw(le,O),ue=slYardDistance(le,O)<24,de=($,se)=>$>=0&&se>=0&&$<C.length&&se<C.length&&Math.abs(C[$]-C[se])<12.8;
      for(let $=0;
      $<j;
      $++){
        let se=Sw[Math.floor(s()*Sw.length)],fe=.6+s()*.4,me=[se[0]*fe,se[1]*fe,se[2]*fe],ge=(s()-.5)*.22,ce=$*2.6,P=le-6.095+ge,D=le+6.095+ge,B=O-1.22,X=O+1.22,re=$===j-1?"T":"";
        for(let ye of H?[H]:[-1,1]){
          let Te=ee+ye*W;
          (!(Te>=0&&Te<J.length&&J[Te].blk===oe.blk&&Math.abs(J[Te].z-O)<2.7)||te(Te,xe)<=$)&&(re+=ye>0?"S":"N")
        }
        let Y=!(de(xe-1,xe)&&te(ee,xe-1)>$),he=!Q&&!(de(xe+1,xe)&&te(ee,xe+1)>$);
        Y&&(re+="E"),he&&(re+="W"),v(P,ce,B,D,ce+2.59,X,me,re,q);
        let V=[me[0]*.45,me[1]*.45,me[2]*.45],ne=oe.first?H?[H]:[-W]:xe===0&&Q&&Math.abs(O)<42?[-1,1].filter(ye=>re.includes(ye>0?"S":"N")):[];
        if(N&&ue&&ne.length){
          let ye=ne;
          for(let Te of ye){
            let Re=Te>0?X:B,Ue=Re+Te*.04,Ve=ce+.15,ze=ce+2.45,Ge=[me[0]*.7,me[1]*.7,me[2]*.7];
            for(let _e=P+.24;
            _e<D-.3;
            _e+=.575){
              let Ne=[[_e,Ve,Re],[_e+.07,Ve,Ue],[_e+.07,ze,Ue],[_e,ze,Re]];
              d(Ne,[-.5,0,Te*.87],x(Ge,Ne,q)),Ne=[[_e+.07,Ve,Ue],[_e+.2,Ve,Ue],[_e+.2,ze,Ue],[_e+.07,ze,Ue]],d(Ne,[0,0,Te],x(me,Ne,q)),Ne=[[_e+.2,Ve,Ue],[_e+.27,Ve,Re],[_e+.27,ze,Re],[_e+.2,ze,Ue]],d(Ne,[.42,-.52,Te*.74],x(Ge,Ne,q))
            }
            for(let[_e,Ne]of[[ce,Ve],[ze,ce+2.59]]){
              let ke=Re+Te*.05,je=[[P,_e,ke],[D,_e,ke],[D,Ne,ke],[P,Ne,ke]];
              d(je,[0,0,Te],x(V,je,q)),je=[[P,Ne,Re],[D,Ne,Re],[D,Ne,ke],[P,Ne,ke]],d(je,[0,_e===ce?1:-1,0],x(V,je,q))
            }
          }
        }
        if(Y&&xe===0&&ee<Z){
          let ye=D+.03,Te=D+.055,Re=ce+.02,Ue=ce+2.57,Ve=[me[0]*.55,me[1]*.55,me[2]*.55],ze=[.34,.35,.36],Ge=[.05,.05,.055],_e=(Ne,ke,je,Ze,qe,Oe)=>{
            let mt=[[Ne,Ze,je],[Ne,Ze,ke],[Ne,qe,ke],[Ne,qe,je]],$e=x(Oe,mt,q);
            if(ce<.1&&Ze<.3)for(let Ke of[0,1])$e[Ke][0]*=.62,$e[Ke][1]*=.62,$e[Ke][2]*=.62;
            d(mt,m,$e)
          };
          _e(ye,B,B+.13,Re,Ue,Ve),_e(ye,X-.13,X,Re,Ue,Ve),_e(ye,B+.13,X-.13,ce,ce+.15,Ve),_e(ye,B+.13,X-.13,ce+2.44,ce+2.59,Ve),_e(ye,O-.018,O+.018,ce+.15,ce+2.44,Ge);
          for(let Ne of[-.8,-.32,.32,.8])if(_e(Te,O+Ne-.024,O+Ne+.024,ce+.1,ce+2.5,ze),ee<8)for(let ke of[.32,2.2])_e(Te+.01,O+Ne-.07,O+Ne+.07,ce+ke,ce+ke+.09,ze);
          if(ee<8)for(let Ne of[-.56,.56])_e(Te+.01,O+Ne-.1,O+Ne+.1,ce+1.02,ce+1.1,ze)
        }
      }
    }))
  }
  // Distant stacks stay beyond the fencing. Limit corrugations to the
  // nearest rows and leave room at the back for the gantry silhouettes.
  const outer=Kn.max.z>60;
  let b=[8.6,21.2,33.8,50.5,63.1,75.7].map(dx=>Kn.min.x-dx);
  let g=[6.3,-6.3,-18.9,-31.5,-44.1,-56.7,-69.3];
  if(outer)g.push(-81.9,-94.5,-107.1,-119.7,-132.3);
  y(b,-4.9,-112,{
    ribs:!0,doorRows:12,west:!0
  }),y(b,14.9,112,{
    ribs:!0,doorRows:12,west:!0
  }),y(g,Kn.min.z-6.4,Kn.min.z-50,{
    faceZ:1,ribs:!0,doorRows:8
  }),y(g,Kn.max.z+3.9,Kn.max.z+50,{
    faceZ:-1,ribs:!0,doorRows:8
  });
  {
    let C=new pt;
    C.setAttribute("position",new et(u,3)),C.setAttribute("normal",new et(f,3)),C.setAttribute("uv",new et(h,2)),C.setAttribute("color",new et(p,3)),t.add(i,C)
  }
  let E=Ng(5922920,.85),M=[.1,.1,.11],_=[.36,.38,.4],T=Ng(12159516,.5),w=[.5,.5,.48];
  function S(C,A,F,H,N){
    let Q=F,W=[Q[0]*.7,Q[1]*.7,Q[2]*.7];
    for(let te of[-1,1]){
      let oe=A+te*9.5;
      for(let ee of[-1,1]){
        let le=C+ee*7.5;
        c(Pe(le-1.5,.05,oe-.28,le+1.5,.8,oe+.28),M),c(Pe(le-.36,.8,oe-.36,le+.36,19.1,oe+.36),Q),c(Pe(le-.4,6.9,oe-.4,le+.4,7,oe+.4),W),c(Pe(le-.4,13,oe-.4,le+.4,13.1,oe+.4),W),c(v0([le,14.6,oe],[le-ee*3.2,19.1,oe],.3,.3),Q)
      }
      c(Pe(C-9.3,.8,oe-.4,C+9.3,1.7,oe+.4),Q),c(Pe(C-8,19.1,oe-.45,C+8,20.2,oe+.45),Q),c(Pe(C-2.4,1.7,oe-.5,C+.8,3.9,oe+.5),w)
    }
    for(let te of[-1,1]){
      let oe=C+te*3.3,ee=A-9.5-5.6,le=A+9.5+5.6;
      c(Pe(oe-.45,20.2,ee,oe+.45,21.9,le),Q);
      for(let xe=ee+4.4;
      xe<le;
      xe+=4.4)c(Pe(oe-.48,20.15,xe-.03,oe+.48,21.95,xe+.03),W);
      c(Pe(oe+te*.45,21,ee,oe+te*1.3,21.05,le),_),os(R,null,[[oe+te*1.27,21.05,ee],[oe+te*1.27,21.05,le]],{
        post:3.3,r:.035,mid:!1,tint:T
      }),c(dt([oe,20.2,A-9.5+.5],[oe,20.2,A+9.5-.5],.05,4),M)
    }
    for(let te of[A-9.5-5.4,A+9.5+5.4])c(Pe(C-3.3,20.4,te-.25,C+3.3,21.7,te+.25),Q);
    let J=A+H;
    c(Pe(C-4,21.9,J-2.3,C+4,22.5,J+2.3),T),c(Pe(C-2.6,22.5,J-1.7,C+1.4,24.5,J+1.7),w),c(Pe(C+1.8,22.5,J-.9,C+3.4,23.3,J+.9),M),c(Pe(C+4.3,17.2,J-1,C+6.1,19.5,J+1),w),c(Pe(C+4.4,18.2,J-1.02,C+6.12,19.2,J+1.02),[.08,.1,.12]);
    for(let te of[-.9,.9])c(Pe(C+4.9,19.5,J+te-.06,C+5.05,21.9,J+te+.06),T);
    let G=21.9-N;
    for(let te of[-2.2,2.2])for(let oe of[-.8,.8])c(dt([C+te,21.9,J+oe],[C+te,G,J+oe],.03,4),M);
    c(Pe(C-6.1,G-.4,J-1.22,C+6.1,G,J+1.22),T),c(Pe(C-2.4,G,J-.9,C+2.4,G+.5,J+.9),T);
    {
      let te=C-7.5-.5,oe=A-9.5,ee=1.7;
      for(let le=0;
      le<6;
      le++){
        let xe=oe+(le%2?1.9:-1.9),j=oe+(le%2?-1.9:1.9),O=Math.min(20.2,ee+3.1);
        c(v0([te,ee,xe],[te,O,j],.6,.07),_),c(dt([te-.3,ee+1,xe],[te-.3,O+1,j],.03,4),T),c(Pe(te-.35,O-.04,j-.5,te+.35,O,j+.5),_),ee=O
      }
      for(let le of[-2.4,2.4])c(Pe(te-.3,1.7,oe+le-.05,te-.2,20.2,oe+le+.05),W);
      c(Pt(1.25,1.25,.5,"z",C+7.5+1,3.3,A+9.5+.9,12),T),c(Pt(.5,.5,.6,"z",C+7.5+1,3.3,A+9.5+.9,8),M);
      for(let le of[-.2,.2])c(dt([C+7.5+.45,1.7,A-9.5+le],[C+7.5+.45,20.2,A-9.5+le],.022,4),_)
    }
    e.add(Rn(C,24.9,J,.3),r,3.1,s(),.4),e.add(Rn(C-3.3,20,A-4,.24),o,0),e.add(Rn(C+3.3,20,A+4,.24),o,0)
  }
  let R={
    add:(C,A,F)=>c(A,F)
  },z=Ng(6172444,.7);
  if(outer){
    S(-166,-52,E,-3,4.5);S(-166,41,z,5,9);S(-186,-10,z,2,3);
    S(-6,-139,E,-6,7);S(-12,139,E,4,5)
  }else S(-96,-52.06,E,-3,4.5),S(-96,41.1,z,5,9),S(-138,-10.14,z,2,3),S(-6,-92.6,E,-6,7),S(-12,90.1,E,4,5);
  for(let[C,A,F]of[[-102.5,-22,32],[-102.5,31,32],[-122,4,34],[-12.6,-83,30],[-12.6,81,30],[-140,-84,34],[-96,96,34],[.2,-100,30],[-52,-70,28],[-55,72,28],[-119,-45,34],[-119,24,34],[-25,-84,30],[-28,90,30],[-120,60,34],[10.5,79,26]]){
    if(outer){if(C<-75)C-=70;else A+=Math.sign(A)*48}
    c(Pt(.14,.3,F,"y",C,F/2,A,6),_),c(Pt(1.5,1.5,.18,"y",C,F-.5,A,8),M);
    for(let[H,N]of[[-1.4,0],[1.4,0],[0,-1.4],[0,1.4]])c(Pe(C+H-.25,F-.95,A+N-.25,C+H+.25,F-.6,A+N+.25),M),e.add(Rn(C+H,F-1.05,A+N,.2),o,0)
  }
  for(let[C,A,F]of[[-158,-30,62],[-76,-128,48],[-150,104,54]]){
    if(outer){if(C<-120)C-=45;else A-=48}
    let N=[[-1.1,-.638],[1.1,-.638],[0,1.265]];
    for(let[Z,Q]of N)c(dt([C+Z,0,A+Q],[C+Z*.3,F,A+Q*.3],.07,4),[.42,.14,.1]);
    for(let Z=3,Q=0;
    Z<F;
    Z+=6,Q++)for(let W=0;
    W<3;
    W++){
      let J=N[W],G=N[(W+1)%3],te=1-.7*Z/F,oe=1-.7*Math.min(F,Z+6)/F;
      c(dt([C+J[0]*te,Z,A+J[1]*te],[C+G[0]*oe,Math.min(F,Z+6),A+G[1]*oe],.04,3),Q%2?w:[.42,.14,.1])
    }
    for(let Z of[.5,2.6,4.7])c(dt([C,F*.72,A],[C+Math.cos(Z)*F*.5,0,A+Math.sin(Z)*F*.5],.025,3),M);
    c(dt([C,F,A],[C,F+5,A],.04,3),M),c(Pe(C-.9,F*.8,A-.25,C+.9,F*.8+1.6,A+.25),w),e.add(Rn(C,F+.4,A,.35),r,2.4,s(),.45),e.add(Rn(C,F*.55,A,.28),r,0)
  }
  for(let[C,A,F]of[[-178,-70,90],[-182,40,110],[-60,-150,70],[-70,150,80]]){
    let H=Math.abs(A)>120,N=(Z,Q,W,J,G,te,oe)=>c(H?Pe(C+Z,Q,A+W,C+J,G,A+te):Pe(C+W,Q,A+Z,C+te,G,A+J),oe);
    N(-F/2,0,-16,F/2,9.5,16,[.2,.22,.24]),N(-F/2,9.5,-16.4,F/2,9.9,16.4,[.12,.12,.13]),N(-F/2,9.9,-10,F/2,12.2,10,[.17,.18,.2]),N(-F/2+4,12.2,-1.2,F/2-4,13.3,1.2,[.13,.13,.14]);
    for(let Z=-F/2+6;
    Z<F/2-5;
    Z+=12)N(Z-.25,0,-16.2,Z+.25,9.5,16.2,[.13,.14,.15]),(Z|0)%3===0&&N(Z+2,0,-16.1,Z+8,6.2,16.1,[.06,.06,.07])
  }
  Dg(n,e,{
    into:t,mat:i,dz:Kn.max.z+36
  }),[[-132,1.15,!0,[.14,.17,.21]],[-186,1.25,!1,[.14,.17,.21]],[-252,1.35,!0,[.26,.12,.06]],[-336,1.4,!1,[.26,.12,.06]],[128,1.2,!1,[.14,.17,.21]],[182,1.3,!0,[.24,.25,.27]],[250,1.4,!1,[.24,.25,.27]],[330,1.45,!0,[.26,.12,.06]]].forEach(([C,A,F,H],N)=>{
    let Z=Mw(t,i,23.5,C,{
      s:A,up:F,tint:H
    });
    e.add(Rn(Z[0],Z[1],Z[2],.45*A),r,2.6+N%3*.35,N*.37,.45)
  }),c(Pe(-230,-1.6,-384,30,-.12,425),[.24,.24,.25]);
  function L(C,A,F,H,N,Z,Q){
    c(Pe(C,-1.6,F,A,N,H),Z),c(Pe(C,-1.6,F,A,.8,H+.2),[.42,.14,.1]);
    let W=H-F,J=F+W*Q;
    c(Pe(C+2,N,J-7,A-2,N+17,J+7),[.72,.73,.7]),c(Pe((C+A)/2-3,N+17,J-5,(C+A)/2+3,N+24,J+1),[.2,.3,.45]);
    for(let G=F+12;
    G<H-12;
    G+=13.2){
      if(Math.abs(G+6-J)<14)continue;
      let te=2.6*(2+Math.floor(s()*4)),oe=Fg[Math.floor(s()*Fg.length)];
      c(Pe(C+1,N,G,(C+A)/2-.2,N+te,G+12.2),oe);
      let ee=Fg[Math.floor(s()*Fg.length)];
      c(Pe((C+A)/2+.2,N,G,A-1,N+te-2.6*Math.floor(s()*2),G+12.2),ee)
    }
    e.add(Rn((C+A)/2,N+26,J,.4),[5,4.6,3.8],0)
  }
  L(34,62,140,345,11,[.1,.13,.2],.78),L(34,58,-360,-205,10,[.2,.08,.07],.2),L(470,500,-190,-40,9,[.12,.14,.17],.8),L(600,626,160,300,9,[.16,.12,.1],.2);
  for(let C=340;
  C>-66;
  C-=12.5){
    let A=398+Math.sin(C*.013)*14+(s()-.5)*3,F=Pe(-6-s()*2,-1.6,-7,6+s()*2,2.2+s()*1.2,7);
    F.rotateY((s()-.5)*.5),F.translate(A,0,C),c(F,[.2,.21,.22])
  }{
    c(Pt(5,6,3.6,"y",399,.2,-72,10),[.3,.3,.3]),c(Pt(1.7,2.3,6,"y",399,5,-72,10),[.85,.85,.82]),c(Pt(1.5,1.7,4,"y",399,10,-72,10),[.62,.14,.1]),c(Pt(1.3,1.5,4,"y",399,14,-72,10),[.85,.85,.82]),c(Pt(2,2,.3,"y",399,16.1,-72,10),[.3,.3,.32]),c(Pt(.2,1.3,1.2,"y",399,18.9,-72,8),[.25,.25,.27]);
    for(let F=0;
    F<6;
    F++){
      let H=F/6*6.283;
      c(Pe(399+Math.cos(H)*1.1-.06,16.2,-72+Math.sin(H)*1.1-.06,399+Math.cos(H)*1.1+.06,18.3,-72+Math.sin(H)*1.1+.06),[.25,.25,.27])
    }
    e.add(Rn(399,17.25,-72,.85),[16,15,11],6,0,.09)
  }
  let U=300;
  c(Pe(U-330,-1.6,-520,U+330,2.2,-430),[.16,.17,.18]);
  for(let[C,A,F,H]of[[-150,-452,17,15],[-112,-458,17,15],[-76,-450,13,18],[20,-455,20,14],[64,-462,20,14],[104,-452,14,19],[136,-462,14,19],[210,-456,22,12]])c(Pt(F,F,H,"y",U+C,2.2+H/2,A,14),[.62,.63,.62]),c(Pt(F*.2,F,H*.12,"y",U+C,2.2+H*1.06,A,14),[.52,.53,.53]);
  for(let[C,A,F,H]of[[-32,-470,96,3.2],[168,-475,70,2.6]]){
    c(Pt(H*.62,H,F,"y",U+C,2.2+F/2,A,10),[.5,.5,.5]);
    for(let N of[.82,.94])c(Pt(H*.66,H*.7,F*.05,"y",U+C,2.2+F*N,A,10),[.6,.15,.1]);
    e.add(Rn(U+C,3.2+F,A,.9),r,2.2,s(),.5),e.add(Rn(U+C+H,2.2+F*.55,A,.7),r,2.2,s(),.5)
  }
  for(let[C,A,F,H,N]of[[-230,-455,70,16,30],[-10,-445,30,22,18],[0,-452,8,44,8],[-18,-450,5,36,5],[270,-450,60,12,30],[150,-448,26,28,14]])c(Pe(U+C-F/2,2.2,A-N/2,U+C+F/2,2.2+H,A+N/2),[.34,.36,.38]);
  for(let C=0;
  C<26;
  C++)e.add(Rn(U-300+s()*600,6+s()*26,-436+s()*6,.55),s()>.3?o:[3,3.4,3.8],0);
  let k=t.build({
    cast:!1,recv:!1
  });
  return k.name="skyline",{
    root:k,tris:t.tris
  }
}
function Cw(n,e,t=12){
  let i=Rv(5521),s=[],o=[],r=[];
  for(let u=0;
  u<t;
  u++){
    let h=u%3===0?[54+i()*30,9+i()*14,-4+i()*56]:[16+i()*26,33+i()*12,-14+i()*28],p=9+i()*16,d=(.16+i()*.16)*(i()>.5?1:-1),m=i()*6.283,x=5+i()*3,v=[[.15,0,0,0],[-.13,0,0,0],[-.24,0,.8,1],[.15,0,0,0],[-.24,0,-.8,1],[-.13,0,0,0]];
    for(let y of v)s.push(y[0],y[1]-60,y[2]),o.push(h[0],h[1],h[2],p),r.push(d,m,x,y[3])
  }
  let a=new pt;
  a.setAttribute("position",new et(s,3)),a.setAttribute("aOrbit",new et(o,4)),a.setAttribute("aPar",new et(r,4));
  let l=new An({
    color:new Qe(.2,.21,.23),side:ln,fog:!1
  });
  l.onBeforeCompile=u=>{
    u.uniforms.uTime=e,u.vertexShader=`attribute vec4 aOrbit;
attribute vec4 aPar;
uniform float uTime;
`+u.vertexShader.replace("#include <begin_vertex>",`
      float ga = aPar.y + uTime * aPar.x;
      float gdir = sign(aPar.x);
      vec3 gfw = vec3(-sin(ga), 0.0, cos(ga)) * gdir;
      vec3 grt = vec3(gfw.z, 0.0, -gfw.x);
      vec3 gl = position + vec3(0.0, 60.0, 0.0);
      float glide = smoothstep(-0.2, 0.5, sin(uTime * 0.31 + aPar.y * 3.0));
      float gflap = sin(uTime * aPar.z + aPar.y * 7.0) * mix(0.12, 0.55, glide) + 0.18;
      gl.y += aPar.w * gflap * abs(gl.z);
      gl.z *= mix(1.0, 0.86, aPar.w * abs(gflap));
      vec3 gc = aOrbit.xyz + vec3(cos(ga), 0.0, sin(ga)) * aOrbit.w + vec3(0.0, sin(ga * 0.7 + aPar.y) * 2.2 + sin(uTime * 0.23 + aPar.y) * 1.5, 0.0);
      vec3 transformed = gc + gfw * gl.x + grt * gl.z + vec3(0.0, gl.y - 0.3 * gdir * gl.z, 0.0);`)
  },l.customProgramCacheKey=()=>"saltline-gulls";
  let c=new ht(a,l);
  return c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1,c.name="gulls",c
}
var MP=["crane","ship","boat","sky"];
function kw(n,{
  only:e=null,showcase:t=!1
}={}){
  let i=b=>!e||e===b,s=new At;
  s.name="backdrop";
  let o=bw(),r=new K(31.5,-1.6,21);
  t&&r.set(24,.34,15);
  let a=null,l=null,c=null,u=null,f=null;
  if(i("boat")&&(a=Ew(n,o),a.root.position.copy(r),a.root.rotation.y=-Math.PI/2,s.add(a.root)),a&&!t){
    let b=new ho,g=n.mats.get("rope");
    b.add(g,ia(Ua(Ft(3.2,.95,.05),Ft(4.6,2.12,2.3),.22,7),.016,5)),b.add(g,ia(Ua(Ft(-3.25,.82,.95),Ft(-4.6,2.12,2.3),.2,7),.016,5)),a.root.add(b.build({
      cast:!1,recv:!1
    }))
  }
  i("crane")&&(l=Dg(n,o),s.add(l.root)),i("ship")&&(c=ww(n,o),s.add(c.root)),(i("sky")||i("crane"))&&(f=Cw(n,o.uTime,12),s.add(f));
  let h=o.build();
  h&&(h.name="backdrop-lamps",h.frustumCulled=!1,s.add(h)),n.scene.add(s);
  // Rebuild only the distant yard when the footprint changes. Its lamps
  // share the same clock and are released along with the previous skyline.
  let extent=0;
  function syncSkyline(){
    if(!i("sky")||extent===Kn.max.z)return;
    if(u){
      u.root.removeFromParent();
      u.root.traverse(node=>node.geometry?.dispose());
      u.lightMaterial.dispose()
    }
    const lights=bw();
    u=Rw(n,lights);u.lightMaterial=lights.mat;u.clock=lights.uTime;
    const lamps=lights.build();
    if(lamps){lamps.frustumCulled=false;u.root.add(lamps)}
    s.add(u.root);extent=Kn.max.z
  }
  syncSkyline();
  let p=[],d=(b,g)=>{
    n.physics&&n.physics.addBox&&p.push(n.physics.addBox(b.min,b.max,{
      surface:g,tag:"backdrop",noNav:!!b.noNav
    }))
  };
  if(l)for(let b of l.colliders)d(b,"metal");
  if(c)for(let b of c.colliders)d(b,"metal");
  a&&!t&&d({
    min:[30.25,-1.7,17.4],max:[32.8,-.7,24.6]
  },"rubber");
  let m=0,x=0;
  s.traverse(b=>{
    if(b.isMesh){
      x++;
      let g=b.geometry;
      m+=(g.index?g.index.count:g.attributes.position.count)/3
    }
  });
  let v=0;
  function y(b){
    if(v+=b,o.uTime.value=v,u&&(u.clock.value=v),l){
      let g=l.spreader;
      g.rotation.x=.012*Math.sin(v*.52)+.004*Math.sin(v*1.31+1),g.rotation.z=.009*Math.sin(v*.41+1.1)
    }
    c&&(c.radar.rotation.y=v*1.9),a&&(a.root.position.y=r.y+(t?0:.05*Math.sin(v*1.15)+.025*Math.sin(v*2.3+1.3)),a.hullGrp.rotation.x=.05*Math.sin(v*.9+.4)+.016*Math.sin(v*2.1),a.hullGrp.rotation.z=.02*Math.sin(v*1.3+2))
  }
  return y(0),{
    update:y,root:s,boat:a?a.root:new A0,crane:l?l.root:null,ship:c?c.root:null,get skyline(){return u?.root||null},syncSkyline,gulls:f,lamps:h,colliders:p,spreader:l?l.spreader:null,boatBase:r,extractionPoint:new K(30,0,20),shipName:"KITTIWAKE",craneId:"SALTLINE 04",stats:{
      tris:Math.round(m),drawCalls:x
    }
  }
}
async function Iv(n){
  return kw(n,{})
}
function _P(n){
  let e=n.params&&MP.includes(n.params.bshow)?n.params.bshow:null,t=kw(n,{
    only:e,showcase:!0
  });
  console.log("[backdrop] "+JSON.stringify(t.stats));
  let i={
    crane:{
      cam:[0,1.7,27],target:[33,13,0]
    },ship:{
      cam:[24,1.7,-2],target:[38,9,-24]
    },boat:{
      cam:[19.5,1.7,11.5],target:[24,.9,15]
    },sky:{
      cam:[-32,1.7,6],target:[30,9,0]
    }
  };
  return{
    ...i[e]||i.crane,update:s=>t.update(s)
  }
}
