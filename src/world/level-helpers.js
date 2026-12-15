function dP(n,e){
  for(;
  n&&n!==e;
  ){
    if(n.userData&&n.userData.noMerge)return!0;
    n=n.parent
  }
  return!1
}
function pP(n){
  let e=0;
  return n.traverse(t=>{
    t.isMesh&&e++
  }),e
}
async function mP(n){
  let e=await Pg(n);
  return{
    cam:[-32,1.7,6],target:[0,2.4,6.4],update:t=>e.update(t)
  }
}
var zv={};
ar(zv,{
  create:()=>Iv,showcase:()=>_P
});
var Ft=(n,e,t)=>new K(n,e,t),lu=n=>n.isVector3?n:new K(n[0],n[1],n[2]),xw=new K(0,1,0),gP=new K(1,1,1),gw=new St,zg=new Je;
function Wl(n,e,t){
  let i=Math.imul(n,374761393)^Math.imul(e,668265263)^Math.imul(t,1274126177);
  return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295
}
function au(n,e,t){
  let i=Math.floor(n),s=Math.floor(e),o=Math.floor(t),r=n-i,a=e-s,l=t-o;
  r=r*r*(3-2*r),a=a*a*(3-2*a),l=l*l*(3-2*l);
  let c=(u,f,h)=>u+(f-u)*h;
  return c(c(c(Wl(i,s,o),Wl(i+1,s,o),r),c(Wl(i,s+1,o),Wl(i+1,s+1,o),r),a),c(c(Wl(i,s,o+1),Wl(i+1,s,o+1),r),c(Wl(i,s+1,o+1),Wl(i+1,s+1,o+1),r),a),l)
}
function Rv(n){
  let e=n>>>0;
  return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)
}
var Ig=[1,1,1],vw=[1,1,1];
function Cv(n,e,t,i=vw,s=1){
  let o=au(n*.31+11.3,e*.23+5.1,t*.31+3.7),r=au(n*1.7+40.2,9.5,t*1.7+17.9),a=1-s*(.3-.36*o),l=i[0]*a,c=i[1]*a,u=i[2]*a;
  if(r>.68){
    let f=Math.min(1,(r-.68)/.3)*.6*s*(.35+.65*au(n*.9,e*.45,t*.9));
    l*=1+.45*f,c*=1-.3*f,u*=1-.6*f
  }
  return Ig[0]=l,Ig[1]=c,Ig[2]=u,Ig
}
var yw=new WeakSet;
function po(n,e,t={}){
  let i=n.mats.get(e,{
    vertexColors:!0,...t
  });
  return yw.add(i),i
}
var ho=class{
  constructor(){
    this.b=new Map,this.tris=0,this.remap=null,this.dz=0,this.minSize=0
  }
  add(e,t,i){
    if(!t)return;
    if(Array.isArray(t)){
      for(let o of t)this.add(e,o,i);
      return
    }
    if(this.remap){
      let o=this.remap(e,i);
      if(!o)return;
      if(this.minSize){
        t.computeBoundingBox();
        let r=t.boundingBox;
        if(Math.max(r.max.x-r.min.x,r.max.y-r.min.y,r.max.z-r.min.z)<this.minSize)return
      }
      e=o[0],i=o[1],this.dz&&t.translate(0,0,this.dz)
    }
    yw.has(e)&&!t.attributes.color&&Kr(t,(o,r,a)=>Cv(o,r,a,i||vw));
    let s=this.b.get(e.uuid);
    s||(s={
      mat:e,geos:[]
    },this.b.set(e.uuid,s)),s.geos.push(t),this.tris+=(t.index?t.index.count:t.attributes.position.count)/3
  }
  build({
    cast:e=!0,recv:t=!0
  }={}){
    let i=new At;
    for(let s of this.b.values()){
      let o=Jr(s.geos),r=new ht(o,s.mat),a=s.mat.isMeshBasicMaterial||s.mat.transparent;
      r.castShadow=e&&!a,r.receiveShadow=t&&!a,i.add(r)
    }
    return this.b.clear(),i
  }
};
function Pe(n,e,t,i,s,o,r=0){
  let a=Math.abs(i-n),l=Math.abs(s-e),c=Math.abs(o-t),u=r>0?Ei(a,l,c,r):ot(a,l,c);
  return u.translate((n+i)/2,(e+s)/2,(t+o)/2),u
}
function Pt(n,e,t,i,s,o,r,a=12,l=!1){
  let c=vt(n,e,t,a,l);
  return i==="x"?c.rotateZ(Math.PI/2):i==="z"&&c.rotateX(Math.PI/2),c.translate(s,o,r),c
}
function dt(n,e,t=.03,i=5,s=!1){
  n=lu(n),e=lu(e);
  let o=new K().subVectors(e,n),r=o.length();
  if(r<1e-5)return null;
  let a=vt(t,t,r,i,!s);
  return gw.setFromUnitVectors(xw,o.multiplyScalar(1/r)),zg.compose(new K().addVectors(n,e).multiplyScalar(.5),gw,gP),a.applyMatrix4(zg),a
}
function v0(n,e,t=.3,i=.3,s=0){
  n=lu(n),e=lu(e);
  let o=new K().subVectors(e,n),r=o.length();
  o.multiplyScalar(1/r);
  let a=new K().crossVectors(o,xw);
  a.lengthSq()<1e-6?a.set(1,0,0):a.normalize();
  let l=new K().crossVectors(a,o),c=s>0?Ei(t,r,i,s):ot(t,r,i);
  return zg.makeBasis(a,o,l).setPosition((n.x+e.x)/2,(n.y+e.y)/2,(n.z+e.z)/2),c.applyMatrix4(zg),c
}
function ia(n,e=.03,t=5){
  let i=[];
  for(let s=0;
  s<n.length-1;
  s++){
    let o=dt(n[s],n[s+1],e,t);
    o&&i.push(o)
  }
  return i
}
function Ua(n,e,t=1,i=10){
  n=lu(n),e=lu(e);
  let s=[];
  for(let o=0;
  o<=i;
  o++){
    let r=o/i,a=new K().lerpVectors(n,e,r);
    a.y-=t*4*r*(1-r),s.push(a)
  }
  return s
}
function cu(n,e,t,i,s,o=0,r=0){
  let a=new w0(n,e);
  return r&&a.rotateX(r),o&&a.rotateY(o),a.translate(t,i,s),a
}
function os(n,e,t,{
  h:i=1.1,post:s=2.2,r:o=.022,tint:r,mid:a=!0
}={}){
  t=t.map(lu);
  for(let l=0;
  l<t.length-1;
  l++){
    let c=t[l],u=t[l+1],f=c.distanceTo(u),h=Math.max(1,Math.round(f/s));
    for(let p=l===0?0:1;
    p<=h;
    p++){
      let d=new K().lerpVectors(c,u,p/h);
      n.add(e,dt(d,Ft(d.x,d.y+i,d.z),o,4),r)
    }
    n.add(e,dt(Ft(c.x,c.y+i,c.z),Ft(u.x,u.y+i,u.z),o*1.15,5),r),a&&n.add(e,dt(Ft(c.x,c.y+i*.5,c.z),Ft(u.x,u.y+i*.5,u.z),o*.9,4),r)
  }
}
function bw(){
  let n={
    value:0
  },e=new An({
    vertexColors:!0,fog:!1
  });
  e.onBeforeCompile=i=>{
    i.uniforms.uTime=n,i.vertexShader=`attribute vec3 blink;
uniform float uTime;
varying float vBlink;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float bph = fract(uTime / max(blink.x, 0.001) + blink.y);
 vBlink = blink.x <= 0.0 ? 1.0 : mix(0.02, 1.0, smoothstep(0.0, 0.06, bph) * (1.0 - smoothstep(blink.z, blink.z + 0.12, bph)));`),i.fragmentShader=`varying float vBlink;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vBlink;`)
  },e.customProgramCacheKey=()=>"saltline-blink";
  let t=[];
  return{
    uTime:n,mat:e,add(i,s,o=0,r=0,a=.5){
      if(!i)return;
      let l=i.index?i.toNonIndexed():i,c=l.attributes.position.count,u=new Float32Array(c*3),f=new Float32Array(c*3);
      for(let p=0;
      p<c;
      p++)u[p*3]=s[0],u[p*3+1]=s[1],u[p*3+2]=s[2],f[p*3]=o,f[p*3+1]=r,f[p*3+2]=a;
      let h=new pt;
      h.setAttribute("position",l.attributes.position),h.setAttribute("color",new nt(u,3)),h.setAttribute("blink",new nt(f,3)),t.push(h)
    },build(){
      if(!t.length)return null;
      let i=new ht(Tr(t.splice(0),!1),e);
      return i.castShadow=!1,i.receiveShadow=!1,i
    }
  }
}
var Rn=(n,e,t,i=.12)=>{
  let s=new Sl(i,0);
  return s.translate(n,e,t),s
};
var r0=18.5,rs=28.5,Li=5.4,kv=21.2,Qn=22.8,Cn=1.8,Po=12,Zi=62,js=41,K0=[.82,.95,1.12],zs=[.6,.72,.86],J0=[1,.95,.85],uu=[.95,.96,.97];
function Dg(n,e,t={}){
  let i=!!t.into,s=t.dz||0,o=t.into||new ho,r=i?{
    add(P,D,B,X,re){
      P.translate(0,0,s),e.add(P,D,B,X,re)
    }
  }:e,a=po(n,"paint_grey"),l=po(n,"paint_yellow"),c=po(n,"paint_white"),u=po(n,"paint_red"),f=n.mats.get("steel_galv"),h=n.mats.get("steel_dark"),p=n.mats.get("hazard_stripes"),d=n.mats.get("glass"),m=n.mats.emissive(16769716,6),x=(P,D,B)=>o.add(P,D,B),v=[];
  if(i){
    let P=new Map([[a.uuid,[.2,.25,.31]],[l.uuid,[.72,.52,.12]],[c.uuid,[.78,.78,.76]],[u.uuid,[.5,.14,.1]],[f.uuid,[.5,.52,.54]],[h.uuid,[.1,.1,.11]],[p.uuid,[.7,.5,.1]]]),D=t.mat;
    o.remap=(B,X)=>{
      let re=P.get(B.uuid);
      return re?[D,X?[re[0]*X[0],re[1]*X[1],re[2]*X[2]]:re]:null
    },o.dz=s,o.minSize=2.6
  }
  function y(P,D){
    let B=P<23.5?1:-1;
    for(let X of[-1.12,1.12]){
      let re=D+X;
      x(l,Pe(P-.3,.36,re-.98,P+.3,.84,re+.98,.04),J0);
      for(let Y of[-.56,.56])x(h,Pt(.33,.33,.14,"x",P,.33,re+Y,16)),x(h,Pt(.37,.37,.025,"x",P-.085,.33,re+Y,16)),x(h,Pt(.37,.37,.025,"x",P+.085,.33,re+Y,16)),x(f,Pt(.11,.11,.7,"x",P,.33,re+Y,8));
      x(h,Pt(.16,.16,.5,"z",P+B*.5,.6,re,10)),x(l,Pe(P+B*.3,.42,re-.56-.16,P+B*.62,.8,re-.3,.03),J0)
    }
    x(h,Pe(P-.2,.1,D-.22,P+.2,.9,D+.22,.03)),x(a,Pe(P-.34,.9,D-1.8,P+.34,1.42,D+1.8,.05),K0);
    for(let X of[-1.12,0,1.12])x(f,Pt(.14,.14,.8,"x",P,X?1.08:1.22,D+X,10));
    x(a,Pe(P-.54,1.42,D-.54,P+.54,1.6,D+.54,.03),zs);
    for(let X of[-1,1]){
      let re=D+X*2.1;
      x(l,Pe(P-.16,.44,re-.12,P+.16,.8,re+.12,.02),J0),x(f,Pt(.08,.08,.34,"z",P,.62,re+X*.28,8)),x(h,Pt(.17,.15,.12,"z",P,.62,re+X*.5,12)),x(p,Pe(P-.28,.04,re+X*.13,P+.28,.4,re+X*.16))
    }
    v.push({
      min:[P-.5,0,D-2.7],max:[P+.5,1.5,D+2.7]
    }),v.push({
      min:[P-.62,0,D-.62],max:[P+.62,24,D+.62]
    })
  }
  let b=[3.6,7.6,11.2,12.5,13.5,17.2,20.6,23.8];
  for(let P of[r0,rs])for(let D of[-Li,Li]){
    y(P,D),x(p,Pe(P-.6,1.6,D-.6,P+.6,3.6,D+.6,.04));
    for(let B=0;
    B<b.length-1;
    B++)x(a,Pe(P-.6,b[B],D-.6,P+.6,b[B+1],D+.6,.05),K0),(B===0||B===1||B===5)&&x(a,Pe(P-.64,b[B]-.05,D-.64,P+.64,b[B]+.05,D+.64),zs)
  }
  let g=n.mats.decal("hazard_voltage");
  for(let P of[-Li,Li]){
    let D=r0-.6;
    x(c,Pe(D-.035,1.72,P-.36,D,3.48,P+.36,.012),[.62,.66,.7]),x(h,Pe(D-.05,1.66,P-.42,D-.005,1.72,P+.42)),x(h,Pe(D-.05,3.48,P-.42,D-.005,3.54,P+.42)),x(h,Pe(D-.05,1.66,P-.42,D-.005,3.54,P-.36)),x(h,Pe(D-.05,1.66,P+.36,D-.005,3.54,P+.42)),x(f,dt([D-.08,2.45,P+.26],[D-.08,2.75,P+.26],.014,5));
    for(let B of[2,3.2])x(h,Pe(D-.06,B-.07,P-.37,D-.03,B+.07,P-.33));
    x(f,Pe(D-.3,1.5,P-.4,D,1.56,P+.4)),x(f,Pe(D-.3,1,P-.4,D-.02,1.05,P+.4)),x(g.material,cu(.3,.3,D-.04,3.1,P,-Math.PI/2))
  }
  for(let P of[r0,rs]){
    x(a,Pe(P-.45,3.6,-Li+.6,P+.45,4.6,Li-.6,.05),K0);
    for(let D of[-2.4,0,2.4])x(a,Pe(P-.48,3.58,D-.03,P+.48,4.62,D+.03),zs)
  }
  x(l,Pt(1.15,1.15,.06,"x",r0-.62,5.85,-2.2,24),J0),x(l,Pt(1.15,1.15,.06,"x",r0-1.02,5.85,-2.2,24),J0),x(h,Pt(.7,.7,.36,"x",r0-.82,5.85,-2.2,20)),x(f,Pt(.12,.12,.9,"x",r0-.6,5.85,-2.2,8)),x(a,Pe(r0-.5,4.6,-2.5,r0+.3,5.9,-1.9,.03),zs),x(h,dt([r0-.82,4.75,-2.2+1],[r0-.82,.02,-1.2+.3],.035,6)),x(f,Pe(r0-1,0,-1.15,r0-.64,.5,-.65,.02)),v.push({
    min:[r0-1,0,-1.15],max:[r0-.64,.5,-.65]
  }),x(c,Pe(r0-.42,4.6,1,r0+.42,6.3,3.6,.03),uu);
  for(let P of[1.65,2.3,2.95])x(h,Pe(r0-.44,4.7,P-.01,r0-.42,6.2,P+.01));
  x(f,Pe(r0-.47,5.6,1.2,r0-.42,6.1,1.55));
  for(let P of[-Li,Li]){
    x(a,Pe(r0+.6,12.5,P-.45,rs-.6,13.5,P+.45,.05),K0);
    for(let B of[21,23.5,26])x(a,Pe(B-.03,12.48,P-.48,B+.03,13.52,P+.48),zs);
    let D=Math.sign(P);
    x(a,v0([r0+.5,9.6,P],[r0+3.4,12.6,P],.4,.4,.03),K0),x(a,v0([rs-.5,9.6,P],[rs-3.4,12.6,P],.4,.4,.03),K0);
    for(let B of[r0,rs])x(a,v0([B,9.6,P-D*.5],[B,12.6,P-D*3.4],.4,.4,.03),K0);
    x(a,dt([rs-.4,13.7,P],[r0+.4,22.7,P],.2,10),K0),x(a,dt([r0+.4,13.7,P],[rs-.4,22.7,P],.2,10),K0),x(a,Pe(23.5-.5,17.7,P-.24,23.5+.5,18.7,P+.24,.03),zs),x(a,Pe(r0+.6,22.95,P-.35,rs-.6,23.7,P+.35,.04),K0)
  }
  for(let P of[r0,rs]){
    x(a,Pe(P-.45,12.5,-Li+.6,P+.45,13.5,Li-.6,.05),K0),x(a,Pe(P-.45,22.8,-Li+.6,P+.45,23.8,Li-.6,.05),K0);
    for(let D of[-1,1])x(a,v0([P,20.2,D*(Li-.5)],[P,22.8,D*(Cn+1.2)],.36,.36,.03),K0)
  }
  x(f,Pe(r0+.9,13.5,4.05,rs-.9,13.55,4.95)),os(o,l,[[r0+.9,13.55,4.08],[rs-.9,13.55,4.08]],{
    tint:J0
  }),x(f,Pe(r0+.45,13.45,-4.6,r0+1.25,13.5,4.05)),os(o,l,[[r0+1.22,13.5,-4.6],[r0+1.22,13.5,4.05]],{
    tint:J0
  });
  let E=rs+1.3;
  for(let P of[-1,1]){
    let D=P*Cn,B=[Po,15.4,r0,22,25.2,rs,E-.15,E+.15,34.6,39.2,43.8,48.4,53,57.6,Zi];
    for(let Y=0;
    Y<B.length-1;
    Y++)Y!==6&&(x(a,Pe(B[Y],kv,D-.45,B[Y+1],Qn,D+.45,.05),K0),Y>0&&Y!==7&&x(a,Pe(B[Y]-.035,kv-.05,D-.5,B[Y]+.035,Qn+.05,D+.5),zs));
    x(a,Pe(E-.7,Qn-.1,D-.52,E+.7,Qn+.55,D-.4,.03),zs),x(a,Pe(E-.7,Qn-.1,D+.4,E+.7,Qn+.55,D+.52,.03),zs),x(f,Pt(.16,.16,1.2,"z",E,Qn+.22,D,12)),x(h,Pe(Po+.3,Qn,D-P*.32-.05,Zi-.3,Qn+.09,D-P*.32+.05));
    let X=D+P*.45,re=D+P*1.35;
    x(f,Pe(Po+.2,21.86,Math.min(X,re),Zi-.2,21.9,Math.max(X,re)));
    for(let Y=Po+.6;
    Y<Zi;
    Y+=2.45)x(a,v0([Y,21.84,X],[Y,21.3,X],.07,.07),zs),x(a,v0([Y,21.82,re],[Y,21.36,X],.06,.08),zs);
    os(o,l,[[Po+.2,21.9,re-P*.03],[Zi-.2,21.9,re-P*.03]],{
      post:2.45,tint:J0
    }),x(l,Pe(Po+.2,21.9,re-P*.03-.008,Zi-.2,22.02,re-P*.03+.008),J0);
    for(let Y of[44,58])x(a,Pe(Y-.18,Qn,D-.2,Y+.18,Qn+1.5,D+.2,.03),K0)
  }
  for(let P of[44,58])x(a,Pe(P-.2,Qn+1.2,-Cn-.3,P+.2,Qn+1.6,Cn+.3,.04),K0);
  for(let P of[Po+.25,Zi-.25]){
    x(a,Pe(P-.25,kv+.1,-Cn+.45,P+.25,Qn-.1,Cn-.45,.05),K0);
    let D=P<30?1:-1;
    for(let B of[-.8,.8])x(h,Pt(.14,.14,.4,"x",P+D*.45,22,B,10))
  }
  x(f,Pe(Zi-.1,21.86,-Cn-1.35,Zi+.9,21.9,Cn+1.35)),os(o,l,[[Zi-.1,21.9,-Cn-1.32],[Zi+.87,21.9,-Cn-1.32],[Zi+.87,21.9,Cn+1.32],[Zi-.1,21.9,Cn+1.32]],{
    post:1.4,tint:J0
  }),x(f,dt([Zi+.6,21.9,0],[Zi+.6,25.2,0],.035,6)),x(f,dt([Zi+.6,24.8,-.45],[Zi+.6,24.8,.45],.015,4)),r.add(Rn(Zi+.6,25.32,0,.13),[9,.5,.25],2.6,.5,.45),x(h,Pt(.1,.12,.1,"y",Zi+.6,25.2,0,8));
  let M=27.6,_=30,T=1.5;
  for(let P of[-1,1]){
    x(a,v0([rs,23.8,P*Li],[M,_,P*T],.55,.55,.04),K0),x(a,v0([r0,23.8,P*Li],[M,_,P*T],.5,.5,.04),K0);
    for(let[D,B]of[[44,.1],[58,.1]]){
      let X=Ft(M+.3,_,P*T),re=Ft(D,Qn+1.45,P*Cn);
      x(a,dt(X,re,B,8),K0);
      let Y=X.clone().lerp(re,.5);
      x(a,Pe(Y.x-.3,Y.y-.16,Y.z-.14,Y.x+.3,Y.y+.16,Y.z+.14,.03),zs)
    }
    x(h,dt([M+.2,_+.35,P*.9],[50,Qn+.2,P*1],.022,5)),x(h,Pt(.5,.5,.18,"z",M,_+.25,P*.9,16))
  }
  x(a,Pe(M-.45,_-.35,-T-.5,M+.45,_+.3,T+.5,.05),K0);
  {
    let P=(re,Y)=>Ft(rs+(M-rs)*re,23.8+(_-23.8)*re,Y*(Li+(T-Li)*re)),D=(re,Y)=>Ft(r0+(M-r0)*re,23.8+(_-23.8)*re,Y*(Li+(T-Li)*re));
    x(a,v0(P(.5,-1),P(.5,1),.3,.3,.02),K0),x(a,v0(D(.55,-1),D(.55,1),.3,.3,.02),K0),x(a,dt(D(.55,-1),P(.5,-1),.09,6),K0),x(a,dt(D(.55,1),P(.5,1),.09,6),K0);
    let B=P(.02,1),X=P(.97,1);
    for(let re of[-.22,.22])x(f,dt([B.x-.42,B.y,B.z+re],[X.x-.42,X.y,X.z+re],.02,4));
    for(let re=.03;
    re<1;
    re+=.045){
      let Y=B.clone().lerp(X,re);
      x(f,dt([Y.x-.42,Y.y,Y.z-.22],[Y.x-.42,Y.y,Y.z+.22],.012,4))
    }
  }
  x(a,Pe(Po+.05,Qn,-3.6,Po+.55,Qn+.4,3.6,.04),K0);
  for(let P of[-1,1])x(a,Pe(Po+.08,Qn+.4,P*3.3-.2,Po+.52,Qn+1,P*3.3+.2,.03),zs),x(a,dt([M-.3,_,P*T],[Po+.3,Qn+.8,P*3.3],.1,8),K0),x(f,Pt(.12,.12,.6,"z",Po+.3,Qn+.8,P*3.3,10));
  x(f,Pe(M-1,_+.3,-T-.6,M+1,_+.34,T+.6)),os(o,l,[[M-.98,_+.34,-T-.58],[M+.98,_+.34,-T-.58],[M+.98,_+.34,T+.58],[M-.98,_+.34,T+.58],[M-.98,_+.34,-T-.58]],{
    post:1.2,tint:J0
  }),x(f,dt([M,_+.34,0],[M,_+2,0],.045,6)),x(f,dt([M,_+2,0],[M,_+3.6,0],.016,4)),x(f,dt([M-.5,_+1.5,0],[M+.5,_+1.5,0],.018,4));
  for(let P of[-.5,.5])x(h,Pt(.1,.12,.1,"y",M+P,_+1.56,0,8)),r.add(Rn(M+P,_+1.72,0,.15),[10,.5,.25],2.6,0,.45);
  let w=20.4,S=27.9,R=Qn,z=26,I=2.9;
  x(c,Pe(w,R,-I,S,z,I,.06),uu),x(a,Pe(w-.15,R-.12,-I-.15,S+.15,R+.1,I+.15,.03),zs),x(f,Pe(w-.2,z,-I-.2,S+.2,z+.12,I+.2,.03));
  for(let P=w+1.3;
  P<S;
  P+=1.3)for(let D of[-1,1])x(c,Pe(P-.02,R+.1,D*I-.015,P+.02,z,D*I+.015),[.7,.72,.74]);
  function L(P,D,B,X,re,Y){
    let he=[Pe(-X/2,-re/2,0,X/2,re/2,.02)],V=Math.round(re/.12);
    for(let ne=0;
    ne<V;
    ne++){
      let ye=Pe(-X/2+.03,-.012,0,X/2-.03,.012,.11);
      ye.rotateX(.7),ye.translate(0,-re/2+(ne+.5)*(re/V),.03),he.push(ye)
    }
    for(let ne of he)ne.rotateY(Y),ne.translate(P,D,B);
    x(h,he.shift()),x(f,he)
  }
  for(let P of[-1,1])for(let D of[w+1.4,w+3.9,w+6.1])L(D,24.5,P*(I+.005),1.5,1.3,P>0?0:Math.PI);
  L(w-.005,23.75,-1.9,1.4,1.1,-Math.PI/2),x(c,Pe(w-.03,R+.15,.8,w,R+2.15,1.7,.01),[.6,.64,.68]),x(f,dt([w-.06,R+1,1.55],[w-.06,R+1.3,1.55],.014,5)),x(f,Pe(w-.9,R+.05,.3,w,R+.1,2.2)),os(o,l,[[w,R+.1,.32],[w-.88,R+.1,.32],[w-.88,R+.1,2.18],[w,R+.1,2.18]],{
    post:1,tint:J0
  });
  let U=n.mats.decal("logo_a");
  x(U.material,cu(1.1*Math.min(3,U.aspect||1),1.1,w-.012,25.2,0,-Math.PI/2)),os(o,l,[[w,z+.12,-I],[S,z+.12,-I],[S,z+.12,I],[w,z+.12,I],[w,z+.12,-I]],{
    post:1.95,tint:J0
  });
  for(let P of[w+1.9,w+5.6])x(f,Pt(.28,.28,.5,"y",P,z+.37,-1.2,10)),x(f,Pt(.1,.5,.22,"y",P,z+.72,-1.2,10));
  x(h,Pt(.13,.13,1.6,"y",w+3.7,z+.9,1.9,8)),x(h,Pt(.2,.14,.2,"y",w+3.7,z+1.75,1.9,8)),x(c,Pe(w+5.4,z+.12,.4,w+6.7,z+.85,1.8,.03),[.7,.72,.75]),x(f,dt([w+.3,z+.12,2.5],[w+.3,z+1.9,2.5],.03,5)),r.add(Rn(w+.3,z+2.02,2.5,.13),[9,.5,.25],2.6,.25,.45);
  let k=6.15,C=6.97,A=7.8,F=[19.4,20.6],H=[26.4,27.6];
  function N(P,D,B,X,re,Y){
    let he=X-D,V=Math.max(2,Math.round(he/.21));
    for(let ne of[re+.03,Y-.03]){
      x(f,v0([P,D-.12,ne],[B,X-.12,ne],.05,.24)),x(l,dt([P,D+1,ne],[B,X+1,ne],.024,5),J0),x(l,dt([P,D+.5,ne],[B,X+.5,ne],.018,4),J0);
      for(let ye=0;
      ye<=4;
      ye++){
        let Te=ye/4,Re=P+(B-P)*Te,Ue=D+he*Te;
        x(l,dt([Re,Ue-.05,ne],[Re,Ue+1,ne],.02,4),J0)
      }
    }
    for(let ne=1;
    ne<=V;
    ne++){
      let ye=(ne-.5)/V,Te=P+(B-P)*ye,Re=D+he*(ne/V);
      x(f,Pe(Te-.13,Re-.03,re+.06,Te+.13,Re,Y-.06))
    }
  }
  function Z(P,D,B,X){
    x(f,Pe(P,B-.05,k,D,B,A)),x(f,Pe(P,B-.2,k,D,B-.05,k+.06)),x(f,Pe(P,B-.2,A-.06,D,B-.05,A));
    let re=X>0?D-.03:P+.03,Y=X>0?P:D;
    os(o,l,[[Y,B,A-.03],[re,B,A-.03],[re,B,k+.03]],{
      post:.9,tint:J0
    })
  }
  let Q=[3.6,6.9,10.2,13.5,16.8,20.1];
  for(let P=0;
  P<5;
  P++)P%2===0?(Z(F[0],F[1],Q[P],-1),N(F[1],Q[P],H[0],Q[P+1],k,C)):(Z(H[0],H[1],Q[P],1),N(H[0],Q[P],F[1],Q[P+1],C,A));
  Z(H[0],H[1],Q[5],1),N(H[0],Q[5],23.4,21.9,C,A),x(f,Pe(22.5,21.85,Cn+1.35,23.4,21.9,A)),os(o,l,[[22.53,21.9,Cn+1.4],[22.53,21.9,A-.03],[23.37,21.9,A-.03]],{
    post:1.3,tint:J0
  }),os(o,l,[[23.37,21.9,Cn+1.4],[23.37,21.9,C]],{
    post:1.3,tint:J0
  }),x(f,Pe(H[0],13.45,4.95,H[1],13.5,k));
  for(let P of[F[0],H[1]])for(let D of[k-.05,A+.05])x(a,Pe(P-.07,3.3,D-.07,P+.07,21.4,D+.07),K0);
  for(let P=0;
  P<Q.length;
  P++){
    let D=Q[P]-.25;
    x(a,Pe(F[0],D-.06,A+0,H[1],D+.06,A+.1),zs);
    for(let B of[F[0],H[1]])x(a,Pe(B-.05,D-.06,5.9,B+.05,D+.06,A+.1),zs);
    if(P<Q.length-1){
      let B=Q[P+1]-.25;
      x(a,dt([F[0],D,A+.05],[H[1],B,A+.05],.03,5),K0),x(a,dt([H[1],D,A+.05],[F[0],B,A+.05],.03,5),K0)
    }
  }{
    let P=F[0]-.05,D=7.35;
    for(let X of[-.22,.22])x(f,dt([P,.05,D+X],[P,4.75,D+X],.022,5));
    for(let X=.3;
    X<4.7;
    X+=.3)x(f,dt([P,X,D-.22],[P,X,D+.22],.012,4));
    let B=X=>{
      let re=[];
      for(let Y=0;
      Y<=8;
      Y++){
        let he=Math.PI*Y/8;
        re.push(Ft(P-Math.sin(he)*.7,X,D-Math.cos(he)*.36))
      }
      return re
    };
    for(let X=2.3;
    X<=4.75;
    X+=.6)x(f,ia(B(X),.012,4));
    for(let X=1;
    X<8;
    X+=1.5){
      let re=Math.PI*X/8;
      x(f,dt([P-Math.sin(re)*.7,2.3,D-Math.cos(re)*.36],[P-Math.sin(re)*.7,4.75,D-Math.cos(re)*.36],.01,4))
    }
    v.push({
      min:[P-.72,0,D-.4],max:[P+.05,4.7,D+.4],bulletOnly:!1
    })
  }
  x(h,Pe(13,21.02,-Cn-.95,js-1.2,21.12,-Cn-.85));
  for(let P=13.5;
  P<js-1.2;
  P+=3.3)x(h,Pe(P-.03,21.1,-Cn-.93,P+.03,21.86,-Cn-.87));
  {
    let B=(js-1.6-13.6)/15;
    for(let X=0;
    X<15;
    X++){
      let re=13.6+X*B,Y=1.1+.25*Math.sin(X*2.1);
      x(h,Pe(re-.1,20.9,-Cn-.98,re+.1,21.02,-Cn-.82));
      for(let he of[-.05,.05]){
        let V=[];
        for(let ne=0;
        ne<=7;
        ne++){
          let ye=ne/7;
          V.push(Ft(re+B*ye,20.92-Y*(1-(2*ye-1)**2),-Cn-.9+he))
        }
        x(h,ia(V,.03,4))
      }
    }
  }
  function W(P,D,B,X,re="z"){
    let Y=X*.46;
    re==="z"?x(h,Pe(P-.03,D,B-Y/2,P+.03,D+.06,B+Y/2)):x(h,Pe(P-Y/2,D,B-.03,P+Y/2,D+.06,B+.03));
    for(let he=0;
    he<X;
    he++){
      let V=(he-(X-1)/2)*.46,ne=re==="z"?P:P+V,ye=re==="z"?B+V:B;
      x(h,Pe(ne-.17,D-.2,ye-.17,ne+.17,D,ye+.17,.02)),x(m,Pe(ne-.14,D-.215,ye-.14,ne+.14,D-.2,ye+.14))
    }
  }
  for(let P of[33,47.5,59.5])for(let D of[-1,1])W(P,21.3,D*(Cn+1.3),3,"x");
  for(let P of[-1,1])W(23.5,12.28,P*(Li-.2),4,"x"),W(15,21.3,P*(Cn+1.3),2,"x");
  W(rs+.1,12.28,0,3,"z"),W(r0-.1,12.28,0,3,"z"),W(M+.6,_-.55,0,3,"z"),x(l,Pe(js-2.3,21.35,-1.25,js+2.3,22.2,1.25,.06),J0),x(l,Pe(js-1.6,20.7,-1.1,js+1.6,21.35,1.1,.05),J0);
  for(let P of[-1.8,1.8])for(let D of[-1,1])x(h,Pt(.24,.24,.16,"z",js+P,22.42,D*1.3,12)),x(l,Pe(js+P-.35,22.1,D*1.3-.14,js+P+.35,22.5,D*1.3+.14,.03),J0);
  x(h,Pt(.42,.42,1.5,"z",js-.9,22.35,0,14)),x(h,Pt(.42,.42,1.5,"z",js+.9,22.35,0,14));
  let J=js+.25,G=js+2.65,te=2.35,oe=4.4,ee=18.3,le=20.7;
  for(let P of[J+.12,G-.3]){
    x(l,Pe(P-.12,20.88,-1,P+.12,21.16,oe,.03),J0);
    for(let D of[te+.1,oe-.1])x(l,Pe(P-.06,le,D-.06,P+.06,20.9,D+.06),J0)
  }
  x(c,Pe(J,ee,te,G,ee+.14,oe,.03),uu),x(c,Pe(J-.08,le-.02,te-.08,G+.12,le+.12,oe+.08,.03),uu),x(c,Pe(J,ee+.14,te,J+.08,le,oe),uu);
  for(let P of[te,oe-.06])x(c,Pe(J,ee+.14,P,G-.5,ee+.95,P+.06),uu),x(d,Pe(J+.08,ee+.95,P+.02,G-.06,le,P+.04)),x(d,Pe(G-.5,ee+.14,P+.02,G-.06,ee+.95,P+.04));
  for(let P of[G-.06])for(let D of[te,oe-.06,(te+oe)/2-.03])x(c,Pe(P,ee+.14,D,P+.06,le,D+.06),uu);
  x(d,Pe(G-.04,ee+.14,te+.06,G-.02,le,oe-.06)),x(d,Pe(G-.9,ee+.02,te+.3,G-.1,ee+.04,oe-.3)),x(h,Pe(J+.9,ee+.14,3.1,J+1.45,ee+.6,3.65,.04)),x(h,Pe(J+.82,ee+.6,3.1,J+.96,ee+1.35,3.65,.04));
  for(let P of[2.75,4])x(h,Pe(J+1.2,ee+.14,P-.16,J+1.75,ee+.85,P+.16,.03)),r.add(Pe(J+1.3,ee+.855,P-.1,J+1.6,ee+.865,P+.1),[.75,.5,.26],0);
  r.add(Pe(J+.5,le-.045,3,J+1.5,le-.03,3.2),[.75,.5,.26],0),W(G+.15,ee+.1,3.37,2,"z"),x(f,Pe(J-.9,ee+.1,te,J,ee+.14,oe)),os(o,l,[[J,ee+.14,te+.03],[J-.87,ee+.14,te+.03],[J-.87,ee+.14,oe-.03],[J,ee+.14,oe-.03]],{
    post:1,tint:J0
  });
  let xe=n.mats.label("SALTLINE 04",{
    color:"white",font:"stencil",distress:.35
  }),j=Math.max(1,xe.aspect||6);
  {
    let P=Math.min(1.15,8.6/j);
    for(let D of[-1,1])x(xe.material,cu(P*j,P,36.9,22,D*(Cn+.453),D>0?0:Math.PI))
  }{
    let P=Math.min(.86,9.4/j);
    x(xe.material,cu(P*j,P,r0-.453,13,0,-Math.PI/2))
  }
  if(i)return o.remap=null,o.dz=0,o.minSize=0,null;
  let O=o.build({
    cast:!0,recv:!0
  });
  O.name="crane";
  let q=new ho,ue=(P,D,B)=>q.add(P,D,B),de=8.3;
  for(let P of[-.9,.9])for(let D of[-.8,.8])ue(h,dt([P,0,D],[P*.8,-de,D*.7],.022,5));
  ue(l,Pe(-.95,-de-.55,-.75,.95,-de,.75,.05),J0);
  for(let P of[-.45,.45])ue(h,Pt(.3,.3,.12,"z",0,-de+.12,P,12));
  let $=-de-.55,se=$-.34;
  for(let P of[-.6,.6])ue(l,Pe(P-.16,se,-6.02,P+.16,$,6.02,.03),J0);
  for(let P of[-5.92,5.92])ue(l,Pe(-1.22,se,P-.14,1.22,$,P+.14,.03),J0);
  ue(l,Pe(-.9,se-.02,-1.3,.9,$+.1,1.3,.04),J0);
  for(let P of[-1.2,1.2])for(let D of[-6,6])ue(h,Pe(P-.1,se-.1,D-.1,P+.1,se+.05,D+.1)),ue(l,v0([P*1.02,se,D*1.01],[P*1.22,se-.55,D*1.04],.28,.03),J0);
  let fe=se-.08,me=fe-2.59,ge=[.9,.82,.8];
  ue(u,Pe(-1.2,me,-6.08,1.2,fe,6.08,.03),ge);
  for(let P of[-1.22,1.22])for(let D=-5.7;
  D<=5.71;
  D+=.57)ue(u,Pe(P-.02,me+.16,D-.1,P+.02,fe-.12,D+.1),ge);
  for(let P of[-6.095,6.095])for(let D of[-1.22,1.22])ue(u,Pe(D-.08,me,P-.08,D+.08,fe,P+.08),[.7,.62,.6]);
  for(let P of[-.8,-.3,.3,.8])ue(h,dt([P,me+.08,6.1],[P,fe-.08,6.1],.02,5));
  let ce=q.build({
    cast:!0,recv:!0
  });
  return ce.position.set(js,20.7,0),ce.userData.noMerge=!0,ce.name="crane-spreader",O.add(ce),{
    root:O,spreader:ce,colliders:v,tris:o.tris+q.tris
  }
}