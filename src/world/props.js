var hv={};
ar(hv,{
  PROP_SIZES:()=>Yi,create:()=>fv,register:()=>Si,showcase:()=>Tk
});
var Yi={
  container20:[6.06,2.59,2.44,"paint_red","metal"],container40:[12.19,2.59,2.44,"paint_blue","metal"],container40hc:[12.19,2.9,2.44,"paint_green","metal"],jersey_barrier:[3,.81,.6,"concrete","concrete"],light_mast:[.5,14,.5,"steel_galv","metal"],fence_panel:[3,2.4,.08,"chainlink","metal"],guard_booth:[2.6,2.7,2.2,"paint_white","metal"],gate_arm:[5,1.1,.3,"hazard_stripes","metal"],bollard_mooring:[.7,.6,.7,"steel_dark","metal"],bollard_post:[.17,1,.17,"paint_yellow","metal"],relay_node:[1.2,2.4,.8,"paint_grey","metal"],shelf_rack:[2.7,4.2,1.1,"paint_orange","metal"],stairs_metal:[3,2.6,1,"diamond_plate","metal"],catwalk:[3,1.1,1.2,"diamond_plate","metal"],reefer_unit:[.5,2.3,2.3,"paint_white","metal"],barrel:[.6,.9,.6,"paint_blue","metal"],pallet:[1.2,.144,1,"wood_pallet","wood"],pallet_stack:[1.2,1.15,1,"wood_pallet","wood"],crate_wood:[1.1,1,.9,"wood_pallet","wood"],crate_stack:[1.2,1.9,1,"wood_pallet","wood"],ibc_tote:[1.2,1.16,1,"plastic_grey","metal"],forklift:[3.4,2.2,1.25,"paint_yellow","metal"],cable_reel:[1.3,1.3,.8,"wood_dark","wood"],tire_stack:[.8,1,.8,"tire","rubber"],dumpster:[1.9,1.35,1.1,"paint_green","metal"],generator:[2.2,1.4,1,"paint_yellow","metal"],jerry_can:[.35,.47,.17,"paint_green","metal"],traffic_cone:[.36,.7,.36,"plastic_red","rubber"],gas_cylinders:[.9,1.6,.5,"steel_dark","metal"],tarp_cargo:[2.4,1.5,1.4,"tarp","dirt"],sandbags:[2,.9,.6,"tarp","dirt"],toolbox_cart:[.9,.95,.5,"plastic_red","metal"],floodlight_stand:[1,2.2,1,"paint_yellow","metal"],cardboard_boxes:[1,.8,.8,"cardboard","wood"],pipe_stack:[6,.9,1.2,"steel_rust","metal"],sign_post:[.6,2.4,.08,"paint_white","metal"]
},uv={};
function Si(n,e){
  uv[n]=e
}
function fv(n){
  return{
    names:()=>Object.keys(Yi),has:e=>!!Yi[e],build(e,t={}){
      if(uv[e])try{
        let o=uv[e](n,t);
        if(o)return o.userData.prop=e,o
      }catch(o){
        console.error(`[props] builder "${e
        }" threw`,o)
      }
      let i=Yi[e]||[1,1,1,"concrete","concrete"];
      Yi[e]||console.warn(`[props] unknown prop "${e
      }"`);
      let s=new At;
      return s.add(ns(ot(i[0],i[1],i[2],"bottom"),n.mats.get(i[3]))),s.userData.colliders=[{
        min:[-i[0]/2,0,-i[2]/2],max:[i[0]/2,i[1],i[2]/2],surface:i[4]
      }],s.userData.size=[i[0],i[1],i[2]],s.userData.prop=e,s
    }
  }
}
function Tk(n){
  let e=n.params.names?n.params.names.split(","):Object.keys(Yi),t=0,i=0,s=0,o=0;
  for(let a of e){
    let l=n.props.build(a,{
      seed:7,doors:a.startsWith("container")?.6:0
    }),c=l.userData.size||Yi[a]||[1,1,1];
    t+c[0]>26&&(t=0,i+=s+1.5,s=0),l.position.set(t+c[0]/2,0,i),n.scene.add(l),t+=c[0]+1,s=Math.max(s,c[2]),o=Math.max(o,t)
  }
  let r=Math.min(o,26)/2;
  return{
    cam:[r-4,2.2,i+s+6],target:[r,1,i/2]
  }
}
function Fl(n){
  let e=(n|0)*2654435761|0;
  return()=>{
    e=e+1831565813|0;
    let t=Math.imul(e^e>>>15,1|e);
    return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296
  }
}
function dg(n,e){
  let t=Math.sin(n*127.1+e*311.7)*43758.5453;
  return t-Math.floor(t)
}
function Jn(n,e){
  let t=Math.floor(n),i=Math.floor(e),s=n-t,o=e-i,r=s*s*(3-2*s),a=o*o*(3-2*o),l=dg(t,i),c=dg(t+1,i),u=dg(t,i+1),f=dg(t+1,i+1);
  return l+(c-l)*r+(u-l)*a+(l-c-u+f)*r*a
}
var Ak=n=>Math.max(0,Math.min(1,n)),H0=(n,e,t)=>{
  let i=Ak((t-n)/(e-n));
  return i*i*(3-2*i)
},Qr=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t];
function y_(n,e,t,i=.01,s="center"){
  i=Math.max(5e-4,Math.min(i,n/2-1e-4,e/2-1e-4,t/2-1e-4));
  let o=n/2,r=e/2,a=t/2,l=new Float32Array(72),c=new Float32Array(72),u=new Float32Array(48),f=(v,y,b,g)=>((v>0?1:0)+(y>0?2:0)+(b>0?4:0))*3+g;
  for(let v of[-1,1])for(let y of[-1,1])for(let b of[-1,1]){
    let g=[[v*o,y*(r-i),b*(a-i)],[v*(o-i),y*r,b*(a-i)],[v*(o-i),y*(r-i),b*a]],E=[[v,0,0],[0,y,0],[0,0,b]];
    for(let M=0;
    M<3;
    M++){
      let _=f(v,y,b,M);
      l.set(g[M],_*3),c.set(E[M],_*3),M===0?(u[_*2]=g[M][2],u[_*2+1]=g[M][1]):M===1?(u[_*2]=g[M][0],u[_*2+1]=g[M][2]):(u[_*2]=g[M][0],u[_*2+1]=g[M][1])
    }
  }
  let h=[],p=(v,y,b)=>{
    let g=l[v*3],E=l[v*3+1],M=l[v*3+2],_=l[y*3]-g,T=l[y*3+1]-E,w=l[y*3+2]-M,S=l[b*3]-g,R=l[b*3+1]-E,z=l[b*3+2]-M,I=T*z-w*R,L=w*S-_*z,U=_*R-T*S,k=g+(_+S)/3,C=E+(T+R)/3,A=M+(w+z)/3;
    I*k+L*C+U*A>=0?h.push(v,y,b):h.push(v,b,y)
  },d=(v,y,b,g)=>{
    p(v,y,b),p(v,b,g)
  },m=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for(let v of[-1,1])d(...m.map(([y,b])=>f(v,y,b,0))),d(...m.map(([y,b])=>f(y,v,b,1))),d(...m.map(([y,b])=>f(y,b,v,2)));
  for(let v of[-1,1])for(let y of[-1,1])d(f(-1,v,y,1),f(1,v,y,1),f(1,v,y,2),f(-1,v,y,2)),d(f(v,-1,y,0),f(v,1,y,0),f(v,1,y,2),f(v,-1,y,2)),d(f(v,y,-1,0),f(v,y,1,0),f(v,y,1,1),f(v,y,-1,1));
  for(let v of[-1,1])for(let y of[-1,1])for(let b of[-1,1])p(f(v,y,b,0),f(v,y,b,1),f(v,y,b,2));
  let x=new pt;
  return x.setAttribute("position",new nt(l,3)),x.setAttribute("normal",new nt(c,3)),x.setAttribute("uv",new nt(u,2)),x.setIndex(h),s==="bottom"&&x.translate(0,e/2,0),x
}
function b_(n,e,t,i,s,o){
  let r=0;
  for(let a=t;
  a<i;
  a+=9){
    let l=n[a+3]-n[a],c=n[a+4]-n[a+1],u=n[a+5]-n[a+2],f=n[a+6]-n[a],h=n[a+7]-n[a+1],p=n[a+8]-n[a+2],d=c*p-u*h,m=u*f-l*p,x=l*h-c*f;
    r+=d*((n[a]+n[a+3]+n[a+6])/3-s[0])+m*((n[a+1]+n[a+4]+n[a+7])/3-s[1])+x*((n[a+2]+n[a+5]+n[a+8])/3-s[2])
  }
  if(r<0!=!!o)for(let a=t;
  a<i;
  a+=9){
    for(let c=0;
    c<3;
    c++){
      let u=n[a+3+c];
      n[a+3+c]=n[a+6+c],n[a+6+c]=u
    }
    let l=a/3*2;
    for(let c=0;
    c<2;
    c++){
      let u=e[l+2+c];
      e[l+2+c]=e[l+4+c],e[l+4+c]=u
    }
  }
}
function Fa(n,e,t,{
  closed:i=!1,center:s=null,inward:o=!1,caps:r=!1
}={}){
  let a=[],l=[],c=n.length,u=i?c:c-1,f=[0];
  for(let x=0;
  x<u;
  x++){
    let v=n[x],y=n[(x+1)%c];
    f.push(f[x]+Math.hypot(y[0]-v[0],y[1]-v[1]))
  }
  for(let x=0;
  x<e.length-1;
  x++){
    let v=e[x],y=e[x+1];
    for(let b=0;
    b<u;
    b++){
      let g=n[b],E=n[(b+1)%c],M=t(g[0],g[1],v,x),_=t(E[0],E[1],v,x),T=t(E[0],E[1],y,x+1),w=t(g[0],g[1],y,x+1);
      a.push(...M,..._,...T,...M,...T,...w),l.push(f[b],v,f[b+1],v,f[b+1],y,f[b],v,f[b+1],y,f[b],y)
    }
  }
  let h=a.length,p=null,d=()=>{
    if(s)return s;
    if(!p){
      p=[0,0,0];
      for(let v=0;
      v<h;
      v+=3)p[0]+=a[v],p[1]+=a[v+1],p[2]+=a[v+2];
      let x=3/h;
      p[0]*=x,p[1]*=x,p[2]*=x
    }
    return p
  };
  if(b_(a,l,0,h,d(),o),r&&i){
    let x=0,v=0;
    for(let y of n)x+=y[0],v+=y[1];
    x/=c,v/=c;
    for(let y of[0,e.length-1]){
      let b=a.length,g=e[y],E=t(x,v,g,y);
      for(let M=0;
      M<c;
      M++){
        let _=n[M],T=n[(M+1)%c];
        a.push(...E,...t(_[0],_[1],g,y),...t(T[0],T[1],g,y)),l.push(x,v,_[0],_[1],T[0],T[1])
      }
      b_(a,l,b,a.length,d(),o)
    }
  }
  let m=new pt;
  return m.setAttribute("position",new nt(new Float32Array(a),3)),m.setAttribute("uv",new nt(new Float32Array(l),2)),m.computeVertexNormals(),m
}
function Rk(n,e,t,i,s){
  let o=n%e;
  o<0&&(o+=e);
  let r=e-i-2*s;
  return o<=i?0:o<i+s?-t*(o-i)/s:o<=i+s+r?-t:-t*(1-(o-i-s-r)/s)
}
function sh(n,e,t,i,s,o,r=n){
  let a=t-s-2*o,l=[0,s,s+o,s+o+a],c=[n],u=Math.floor((n-r)/t)-1,f=Math.ceil((e-r)/t)+1;
  for(let h=u;
  h<=f;
  h++)for(let p of l){
    let d=r+h*t+p;
    d>n+1e-4&&d<e-1e-4&&c.push(d)
  }
  return c.push(e),c.map(h=>[h,Rk(h-r,t,i,s,o)])
}
function Ar(n,e,t=5){
  let i=[],s=Math.min(n,e)/2,o=n/2-s,r=e/2-s;
  for(let u=0;
  u<4;
  u++)for(let f=0;
  f<=t;
  f++){
    let h=(u+f/t)*Math.PI/2;
    i.push([Math.cos(h)*s+(u===0||u===3?o:-o),Math.sin(h)*s+(u<2?r:-r)])
  }
  let a=[],l=[];
  for(let u=0;
  u<i.length;
  u++){
    let f=i[u],h=i[(u+1)%i.length];
    a.push(0,0,0,f[0],f[1],0,h[0],h[1],0),l.push(.5,.5,f[0]/n+.5,f[1]/e+.5,h[0]/n+.5,h[1]/e+.5)
  }
  let c=new pt;
  return c.setAttribute("position",new nt(new Float32Array(a),3)),c.setAttribute("uv",new nt(new Float32Array(l),2)),c.computeVertexNormals(),c
}
function D0(n,e){
  return new w0(n,e)
}
function oh(n,e){
  let t=new w0(n,e),i=t.attributes.uv;
  for(let s=0;
  s<i.count;
  s++)i.setXY(s,i.getX(s)*n,i.getY(s)*e);
  return t
}
function Ck(n){
  let e=n.index?n.toNonIndexed():n;
  return e.computeVertexNormals(),e
}
function Rr(n,e=10,t=6,i=Math.PI*2,s=0,o=Math.PI){
  return new Gi(n,e,t,0,i,s,o)
}
function vg(n,e=16){
  return new yr(n.map(t=>new We(t[0],t[1])),e)
}
var pg=new _0,ih=new St,M_=new Je,mg=new K,gg=new K(1,1,1);
function ct(n,e=0,t=0,i=0,s=null){
  return s?(pg.set(s[0],s[1],s[2]),ih.setFromEuler(pg)):ih.identity(),mg.set(e,t,i),M_.compose(mg,ih,gg),n.applyMatrix4(M_),n
}
function Co(n=0,e=0,t=0,i=null){
  return i?(pg.set(i[0],i[1],i[2]),ih.setFromEuler(pg)):ih.identity(),mg.set(n,e,t),new Je().compose(mg,ih,gg)
}
// Keep small decorations separate until static batching. A combined set
// of bolts at opposite ends of a container can have a 12 m bounding box.
// Only hide fittings when this material also has substantial geometry.
function slPropParts(bucket){
  const {mat,geos}=bucket;
  if(bucket.raw||mat.transparent||geos.length<4)return [Jr(geos)];
  const main=[],trim=[],size=new K();
  for(const g of geos){
    if(!g.boundingBox)g.computeBoundingBox();
    const d=g.boundingBox.getSize(size).lengthSq();
    (d<.75*.75?trim:main).push(g);
  }
  if(!main.length||!trim.length)return [Jr(geos)];
  const details=Jr(trim);
  details.userData.slTrim=true;
  return [Jr(main),details];
}
var On=class{
  constructor(e){
    this.G=e,this.buckets=new Map,this.stack=[],this.m=null,this.defCol=new Map
  }
  M(e,t){
    return this.G.mats.get(e,t)
  }
  push(e){
    return this.stack.push(this.m),this.m=this.m?this.m.clone().multiply(e):e.clone(),this
  }
  pop(){
    return this.m=this.stack.pop(),this
  }
  add(e,t,i,s){
    this.m&&t.applyMatrix4(this.m);
    let o=i||this.defCol.get(e);
    o&&Kr(t,o);
    let r=this.buckets.get(e);
    return r||(r={
      mat:e,geos:[],cast:!s
    },this.buckets.set(e,r)),r.geos.push(t),t
  }
  box(e,t,i,s,o,r,a,l={}){
    return this.add(e,ct(l.r===0?ot(t,i,s):y_(t,i,s,l.r||Math.min(.012,Math.min(t,i,s)*.25)),o,r,a,l.rot),l.col)
  }
  cyl(e,t,i,s,o,r,a,l={}){
    let c=vt(t,i,s,l.seg||12,!!l.open);
    return l.flat&&(c=Ck(c)),this.add(e,ct(c,o,r,a,l.rot),l.col)
  }
  tube(e,t,i,s={}){
    return this.add(e,bn(t,i,s.seg||6,!1,s.tension===void 0?.5:s.tension),s.col)
  }
  bar(e,t,i,s,o={}){
    let r=new K(i[0]-t[0],i[1]-t[1],i[2]-t[2]),a=r.length(),l=vt(o.r2===void 0?s:o.r2,s,a,o.seg||6,!o.caps),c=new St().setFromUnitVectors(new K(0,1,0),r.normalize());
    return l.applyMatrix4(new Je().compose(new K((t[0]+i[0])/2,(t[1]+i[1])/2,(t[2]+i[2])/2),c,gg)),this.add(e,l,o.col)
  }
  beam(e,t,i,s,o,r={}){
    let a=new K(i[0]-t[0],i[1]-t[1],i[2]-t[2]),l=a.length(),c=r.r===0?ot(s,l,o):y_(s,l,o,r.r||Math.min(s,o)*.2),u=new St().setFromUnitVectors(new K(0,1,0),a.normalize());
    return r.twist&&u.multiply(new St().setFromAxisAngle(new K(0,1,0),r.twist)),c.applyMatrix4(new Je().compose(new K((t[0]+i[0])/2,(t[1]+i[1])/2,(t[2]+i[2])/2),u,gg)),this.add(e,c,r.col)
  }
  decal(e,t,i,s,o,r,a){
    return this.add(e.material,ct(D0(a||t*e.aspect,t),i,s,o,r),null,!0)
  }
  parts(){
    let e=[];
    for(const t of this.buckets.values())for(const geo of slPropParts(t)){
      e.push({mat:t.mat,geo,cast:t.cast});
    }
    return e
  }
  group(e){
    return dv(this.parts(),e)
  }
};
function dv(n,e){
  let t=new At;
  for(let i of n){
    let s=new ht(i.geo,e&&e.get(i.mat)||i.mat);
    s.castShadow=i.cast,s.receiveShadow=!0,t.add(s)
  }
  return t
}
function $i(n,e,t,i){
  return n.userData.size=t,n.userData.colliders=i,n.name=e,n
}
var xg=new WeakMap;
function Ti(n,e,t){
  let i=xg.get(n.mats);
  i||(i=new Map,xg.set(n.mats,i));
  let s="L|"+e+"|"+JSON.stringify(t||{});
  if(!i.has(s)){
    let o;
    try{
      o=n.mats.label(e,t||{})
    }catch{
      o=null
    }
    i.set(s,o&&o.material?o:{
      material:n.mats.get("paint_white"),aspect:Math.max(1,e.length*.6)
    })
  }
  return i.get(s)
}
function Vn(n,e){
  let t=xg.get(n.mats);
  t||(t=new Map,xg.set(n.mats,t));
  let i="D|"+e;
  if(!t.has(i)){
    let s;
    try{
      s=n.mats.decal(e)
    }catch{
      s=null
    }
    t.set(i,s&&s.material?s:{
      material:n.mats.get("paint_white"),aspect:1
    })
  }
  return t.get(i)
}
var rh=2.438,T_={
  container20:{
    type:"22G1",gross:"30,480",tare:"2,230",net:"28,250",cu:"33.2",def:"red"
  },container40:{
    type:"42G1",gross:"32,500",tare:"3,750",net:"28,750",cu:"67.7",def:"blue"
  },container40hc:{
    type:"45G1",gross:"32,500",tare:"3,940",net:"28,560",cu:"76.3",def:"green"
  }
},yg=["SLTU 482915 7","HBMU 307144 2","NRDU 665201 9","OKTU 119873 4","VSLU 850362 1","TQLU 274590 6"],__=["logo_a","logo_b","logo_c","logo_d"],pv=["red","blue","green","yellow","orange","white","grey","teal"],E0={
  body:!0
},kk=6,w_=new Map,E_=.178,n1=.118,S_=.162,Xo={
  P:.278,d:.036,fo:.072,sl:.068
},bg={
  P:.209,d:.02,fo:.09,sl:.03
},Mg={
  P:.25,d:.042,fo:.07,sl:.06
};
function Pk(n,e,t,i,s){
  let o=Yi[e][0],r=Yi[e][1],a=T_[e],l=Fl(1e3+t*77+e.length*13),c=new On(n),u=c.M("steel_galv"),f=c.M("wood_pallet"),h=rh/2,p=o/2,d=h-.012,m=-p+.085,x=p-.135,v=.167,y=r-.06,b=[],g=Math.round((1+l()*2.4)*(.4+s)),E=[[-p*.75,-p*.05],[p-2.2,p]];
  for(let ee=0;
  ee<g;
  ee++){
    let le=l()<.5?1:-1,xe=0,j=0;
    do xe=(l()*2-1)*(p-.9),j++;
    while(j<8&&E.some(O=>xe>O[0]-.4&&xe<O[1]+.4&&l()<.9));
    b.push({
      side:le,x:le*xe,y:.45+l()*1.3,r:.22+l()*.3,depth:.025+l()*.04
    })
  }
  let M=[],_=Math.round(o/2.2*(.5+s)*(.6+l()));
  for(let ee=0;
  ee<_*2;
  ee++)M.push({
    side:ee%2?1:-1,x:(l()*2-1)*(p-.3),w:.05+l()*.12,k:.4+l()*.6
  });
  let T=[.5,.44,.38],w=[.62,.38,.24],S=t*9.7,R=(ee,le,xe)=>{
    let j=1+(Jn(ee*.9+S,le*1.7+xe*.4)-.5)*.16*(.5+s);
    j*=.94+.06*Jn(ee*6.1+xe*3.3,le*5+S);
    let O=[j,j,j],q=H0(.62,.02,le)*(.45+.5*s)*(.75+.5*Jn(ee*2.3+xe,S));
    return O=Qr(O,[T[0]*j,T[1]*j,T[2]*j],Math.min(1,q)),O
  };
  c.defCol.set(E0,R);
  let z=(ee,le,xe)=>{
    let j=0;
    for(let O of b)if(O.side===xe){
      let q=Math.hypot(ee-O.x,(le-O.y)*.9)/O.r;
      if(q<1){
        let ue=1-q*q;
        j+=O.depth*ue*ue
      }
    }
    return j
  },I=[.035,.035,.04];
  for(let ee of[-1,1])for(let le of[0,1])for(let xe of[-1,1]){
    let j=ee*(p-E_/2),O=le?r-n1/2:n1/2,q=xe*(h-S_/2);
    c.box(E0,E_,n1,S_,j,O,q,{
      r:.012
    }),c.add(E0,ct(Ar(.078,.052,3),j,O,xe*(h+.0012),[0,xe>0?0:Math.PI,0]),I),c.add(E0,ct(Ar(.064,.05,3),ee*(p+.0012),O,q,[0,ee*Math.PI/2,0]),I),le&&c.add(E0,ct(Ar(.124,.064,3),j,r+.0012,q,[-Math.PI/2,0,0]),I)
  }
  for(let ee of[-1,1])c.box(E0,.085,r-2*n1+.01,.15,-p+.0465,r/2,ee*(h-.079),{
    r:.014
  }),c.box(E0,.14,r-2*n1+.01,.056,p-.074,r/2,ee*(h-.032),{
    r:.012
  }),c.box(E0,o-.2,.062,.062,-.02,r-.031,ee*(h-.035),{
    r:.008
  }),c.box(E0,o-.2,.158,.05,-.02,.012+.079,ee*(h-.029),{
    r:.008
  });
  if(c.box(E0,.062,.062,rh-.2,-p+.035,r-.031,0,{
    r:.008
  }),c.box(E0,.05,.158,rh-.2,-p+.029,.091,0,{
    r:.008
  }),c.box(E0,.13,.12,rh-.12,p-.072,r-.06,0,{
    r:.01
  }),c.box(E0,.13,.158,rh-.12,p-.072,.091,0,{
    r:.01
  }),c.box(E0,.03,.012,rh-.4,p-.012,r-.125,0,{
    r:.003,rot:[0,0,-.5]
  }),e==="container20")for(let ee of[-1,1])for(let le of[-1.025,1.025]){
    c.add(E0,ct(D0(.36,.112),le,.075,ee*(h-.0035),[0,ee>0?0:Math.PI,0]),I),c.box(E0,.46,.018,.012,le,.142,ee*(h-.002),{
      r:.003
    });
    for(let xe of[-1,1])c.box(E0,.018,.13,.01,le+xe*.19,.078,ee*(h-.003),{
      r:.003
    })
  }
  let L=[v,.44,1.25,r-.5,y],U=sh(m,x,Xo.P,Xo.d,Xo.fo,Xo.sl,m+.02);
  for(let ee of[-1,1]){
    let le=Fa(U,L,(O,q,ue)=>[O,ue,ee*(d+q-z(O,ue,ee))],{
      center:[0,r/2,0]
    });
    le.computeVertexNormals();
    let xe=le.attributes.position,j=new Float32Array(xe.count*3);
    for(let O=0;
    O<xe.count;
    O++){
      let q=xe.getX(O),ue=xe.getY(O),de=xe.getZ(O),$=R(q,ue,de),se=d-Math.abs(de),fe=H0(.008,.034,se);
      $=[$[0]*(1-.17*fe),$[1]*(1-.18*fe),$[2]*(1-.18*fe)];
      let me=H0(r-.75,y,ue);
      if(me>0){
        for(let ce of M)if(ce.side===ee){
          let P=Math.abs(q-ce.x)/ce.w;
          P<1&&($=Qr($,[$[0]*w[0],$[1]*w[1],$[2]*w[2]],me*me*ce.k*(1-P*P)*(.45+.55*s)))
        }
      }
      let ge=z(q,ue,ee);
      ge>.004&&($=Qr($,[$[0]*.66,$[1]*.46,$[2]*.36],Math.min(.8,ge*22))),j[O*3]=$[0],j[O*3+1]=$[1],j[O*3+2]=$[2]
    }
    le.setAttribute("color",new nt(j,3)),c.buckets.get(E0).geos.push(le)
  }
  for(let ee of[-1,1])for(let le of o>7?[-1,1]:[1]){
    let xe=ee*le*(p-.62),j=r-.165,O=ee*(d-.004);
    c.box(E0,.24,.1,.03,xe,j,O,{
      r:.008
    });
    for(let q=-1;
    q<=1;
    q++)c.add(E0,ct(D0(.18,.012),xe,j+q*.026,ee*(d+.0116),[0,ee>0?0:Math.PI,0]),I)
  }{
    let ee=sh(-h+.155,h-.155,Mg.P,Mg.d,Mg.fo,Mg.sl,-h+.155+.03),le=Fa(ee,[v,1.25,y],(j,O,q)=>[-(p-.014+O),q,j],{
      center:[0,r/2,0]
    }),xe=-(p-.014);
    c.add(E0,le,(j,O,q)=>{
      let ue=R(j,O,q),de=H0(.008,.038,j-xe);
      return[ue[0]*(1-.17*de),ue[1]*(1-.18*de),ue[2]*(1-.18*de)]
    })
  }{
    let ee=sh(-p+.07,p-.13,bg.P,bg.d,bg.fo,bg.sl,-p+.1),le=r-.008,xe=Fa(ee,o>7?[-(h-.066),h-.066]:[-(h-.066),0,h-.066],(j,O,q)=>[j,le+O+(Math.abs(q)<.01?.006:0),q],{
      center:[0,r/2,0]
    });
    c.add(E0,xe,(j,O,q)=>{
      let ue=.78+.3*Jn(j*.8+S,q*1.1),de=H0(.004,.018,le-O);
      return[ue*(1-.25*de),ue*(1-.3*de)*.97,ue*(1-.32*de)*.94]
    })
  }
  let k=i>.03,C=.172;
  if(k){
    let ee=(j,O,q)=>{
      let de=(.16+.62*H0(-p,p,j)*H0(-p,p,j))*(.8+.2*H0(.2,1.4,O));
      return[de,de,de]
    },le=sh(m,x,Xo.P,Xo.d,Xo.fo,Xo.sl,m+.02);
    for(let j of[-1,1])c.add(E0,Fa(le,[C,y-.02],(O,q,ue)=>[O,ue,j*(d+q-.004)],{
      center:[0,r/2,0],inward:!0
    }),ee);
    c.add(E0,ct(D0(x-m,2*d),(m+x)/2,y-.03,0,[Math.PI/2,0,0]),ee),c.add(E0,ct(D0(2*d,y-C),m+.03,(C+y)/2,0,[0,Math.PI/2,0]),ee);
    let xe=oh(x-m+.1,2*d-.02);
    c.add(f,ct(xe,(m+x)/2+.05,C,0,[-Math.PI/2,0,0]),j=>{
      let O=.3+.6*H0(-p,p,j)**2;
      return[O,O*.97,O*.93]
    }),c.box(u,.05,.006,2*d-.1,p-.11,C+.001,0,{
      r:.002
    })
  }
  let A=.175,F=r-.124,H=F-A,N=h-.058-.004,Z=p-.066,Q=(ee,le,xe)=>R(ee,le,xe),W=[];
  for(let ee of[1,-1]){
    let le=i*(ee>0?1:.88)*ks.degToRad(ee>0?112:100),xe=ee*(h-.058);
    c.push(Co(Z,0,xe,[0,-ee*le,0]));
    let j=re=>-ee*re,O=(A+F)/2;
    c.box(E0,.034,H,N-.006,0,O,j(N/2),{
      r:.008,col:Q
    });
    let q=e==="container40hc"?7:6,ue=A+.085,de=F-.085,$=(de-ue)/q,se=.019,fe=.031,me=[];
    for(let re=0;
    re<q;
    re++){
      let Y=ue+re*$;
      me.push([Y,se],[Y+.022,se],[Y+.05,fe],[Y+$-.05,fe],[Y+$-.022,se])
    }
    me.push([de,se]),c.add(E0,Fa(me,[.075,N-.085],(re,Y,he)=>[Y,re,j(he)],{
      center:[-1,O,j(N/2)]
    }),(re,Y,he)=>R(re,Y,he));
    let ge=re=>ue+(re+.5)*$,ce=[.05,.05,.05];
    c.box(E0,.022,H+.012,.018,.004,O,j(N+.001),{
      r:0,col:ce
    }),c.box(E0,.022,.016,N,.004,F+.004,j(N/2),{
      r:0,col:ce
    }),c.box(E0,.022,.016,N,.004,A-.004,j(N/2),{
      r:0,col:ce
    });
    let P=e==="container40hc"?5:4;
    for(let re=0;
    re<P;
    re++){
      let Y=A+.16+re*(H-.32)/(P-1);
      c.box(E0,.012,.062,.15,.021,Y,j(.085),{
        r:0
      }),c.cyl(u,.013,.013,.086,.026,Y,j(-.002),{
        seg:6,open:!0
      })
    }
    for(let re of[.31,.83]){
      c.cyl(u,.0155,.0155,H+.2,.052,O,j(re),{
        seg:7,open:!0
      });
      for(let ne of[-1,1])c.add(u,ct(ot(.03,.045,.085),.052-.004,O+ne*(H/2+.065),j(re))),c.box(E0,.03,.05,.075,.052-.012,O+ne*(H/2-.035),j(re),{
        r:0
      });
      for(let ne of[A+H*.3,A+H*.72])c.box(E0,.026,.04,.07,.052-.012,ne,j(re),{
        r:0
      });
      let he=1.02+(re>.5?0:.13),V=re>.5?-1:1;
      c.box(u,.02,.05,.05,.052+.008,he,j(re),{
        r:0
      }),c.box(u,.011,.032,.36,.052+.016,he,j(re+V*.19),{
        r:.004
      }),c.box(E0,.03,.07,.05,.052-.008,he,j(re+V*.33),{
        r:0
      }),c.box(u,.012,.085,.012,.052+.012,he+.005,j(re+V*.33),{
        r:0
      })
    }
    let D=.031+.0025,B=[0,Math.PI/2,0],X=(re,Y,he,V,ne)=>{
      let ye=Y*re.aspect;
      ne&&ye>ne&&(Y*=ne/ye,ye=ne),c.add(re.material,ct(D0(ye,Y),D,he,j(V),B),null,!0)
    };
    if(ee<0){
      X(Ti(n,yg[t%yg.length],{
        color:"white",font:"stencil",distress:.3
      }),.115,ge(q-1),N/2,N-.24),X(Ti(n,a.type,{
        color:"white",font:"stencil",distress:.3
      }),.1,ge(q-2),N/2+.2,.4);
      let re={
        color:"white",font:"sans",distress:.2
      };
      X(Ti(n,"MAX GROSS "+a.gross+" KG",re),.052,ge(q-3)+.062,N/2-.01,.44),X(Ti(n,"TARE "+a.tare+" KG   NET "+a.net+" KG",re),.045,ge(q-3),N/2-.01,.44),X(Ti(n,"CU.CAP. "+a.cu+" CU.M",re),.045,ge(q-3)-.062,N/2-.01,.44)
    }else X(Vn(n,__[t%4]),.2,ge(q-1),N/2,N-.36),X(Vn(n,"csc_plate"),.17,ge(1),N/2+.05,.36),e==="container40hc"&&X(Vn(n,"caution_stripes"),.1,F-.04,N/2,N-.1);
    if(c.pop(),k)for(let re=0;
    re<3;
    re++){
      let Y=N*re/3,he=N*(re+1)/3,V=[Z+Math.sin(le)*Y,xe-ee*Math.cos(le)*Y],ne=[Z+Math.sin(le)*he,xe-ee*Math.cos(le)*he];
      W.push({
        min:[Math.min(V[0],ne[0])-.03,A,Math.min(V[1],ne[1])-.03],max:[Math.max(V[0],ne[0])+.03,F,Math.max(V[1],ne[1])+.03],surface:"metal"
      })
    }
  }
  for(let ee of[1,-1])for(let le of[.31,.83])for(let xe of[-1,1]){
    let j=ee*(h-.058)-ee*le;
    c.add(E0,ct(ot(.035,.05,.11),p-.03,xe>0?r-.07:.115,j))
  }
  let J=(ee,le,xe,j,O,q)=>{
    let ue=O*ee.aspect;
    q&&ue>q&&(O*=q/ue,ue=q);
    let de=xe-ue/2,$=xe+ue/2,se=le>0?de:-$,fe=le>0?$:-de,me=sh(Math.max(m,se),Math.min(x,fe),Xo.P,Xo.d,Xo.fo,Xo.sl,m+.02),ge=j-O/2,ce=j+O/2,P=Fa(me,[ge,ce],(X,re,Y)=>[X,Y,le*(d+re+.003-z(X,Y,le))],{
      center:[0,r/2,0]
    }),D=P.attributes.position,B=P.attributes.uv;
    for(let X=0;
    X<D.count;
    X++){
      let re=(D.getX(X)-se)/(fe-se);
      B.setXY(X,le>0?re:1-re,(D.getY(X)-ge)/O)
    }
    return c.add(ee.material,P,null,!0),ue
  },G=Ti(n,yg[t%yg.length],{
    color:"white",font:"stencil",distress:.3
  }),te=Ti(n,a.type,{
    color:"white",font:"stencil",distress:.3
  }),oe=Vn(n,__[t%4]);
  for(let ee of[-1,1]){
    let le=Math.min(r*.4,1.05),xe=Math.min(le*oe.aspect,e==="container20"?2.2:3.4);
    J(oe,ee,e==="container20"?-.75:-p*.42,r*.52,xe/oe.aspect,xe);
    let j=Math.min(.14*G.aspect,1.9);
    J(G,ee,p-.3-j/2,r-.32,.14,1.9);
    let O=Math.min(.11*te.aspect,.6);
    J(te,ee,p-.3-O/2,r-.52,.11,.6);
    let q=Math.round((1+l()*2)*(.4+s)*(o>7?1.6:1));
    for(let ue=0;
    ue<q;
    ue++){
      let de=Vn(n,l()<.6?"rust_run":"grime_streak"),$=.5+l()*.7,se=Math.min(.5,Math.max(.16,$*de.aspect));
      J({
        material:de.material,aspect:se/$
      },ee,(l()*2-1)*(p-.6),y-$/2-.005,$)
    }
  }
  return k?W.push({
    min:[-p,0,-h],max:[p,C,h],surface:"wood"
  },{
    min:[-p,r-.09,-h],max:[p,r,h],surface:"metal"
  },{
    min:[-p,0,-h],max:[p,r,-h+.07],surface:"metal"
  },{
    min:[-p,0,h-.07],max:[p,r,h],surface:"metal"
  },{
    min:[-p,0,-h],max:[-p+.07,r,h],surface:"metal"
  }):W.push({
    min:[-p,0,-h],max:[p,r,h],surface:"metal"
  }),{
    parts:c.parts(),colliders:W
  }
}
function A_(n,e,t={}){
  let i=T_[e],s=t.seed===void 0?0:Math.abs(Math.floor(t.seed)),o=s%kk,r=Math.round(ks.clamp(t.doors||0,0,1)*10)/10,a=Math.round(ks.clamp(t.wear===void 0?.5:t.wear,0,1)*2)/2,l=e+"|"+o+"|"+r+"|"+a,c=w_.get(n.mats);
  c||(c=new Map,w_.set(n.mats,c)),c.has(l)||c.set(l,Pk(n,e,o,r,a));
  let u=c.get(l),f=t.color;
  pv.includes(f)||(f=t.seed===void 0?i.def:pv[(s*7+3)%pv.length]);
  let h=dv(u.parts,new Map([[E0,n.mats.get("paint_"+f,{
    vertexColors:!0
  })]])),p=Yi[e];
  return h.userData.color=f,h.userData.doors=r,$i(h,e,[p[0],p[1],p[2]],u.colliders.map(d=>({
    min:d.min.slice(),max:d.max.slice(),surface:d.surface
  })))
}
var Na=n=>Yi[n].slice(0,3),F0=Math.PI;
function k_(n,e={}){
  let t=new On(n),i=e.seed|0,s=Fl(i+11),o=i*3.7,r=t.M("concrete",{
    vertexColors:!0
  }),a=[[-.3,0],[.3,0],[.3,.076],[.127,.33],[.1,.57],[.077,.79],[.06,.81],[-.06,.81],[-.077,.79],[-.1,.57],[-.127,.33],[-.3,.076]],l=[-1.5,-1.47];
  for(let h=-1.25;
  h<=1.26;
  h+=.25)l.push(h);
  l.push(1.47,1.5);
  let c=[];
  for(let h=0;
  h<7;
  h++)c.push([(s()*2-1)*1.5,s()*.8,.08+s()*.14,s()<.5?1:-1]);
  let u=Fa(a,l,(h,p,d)=>{
    let m=Math.abs(d)>1.49?1:0;
    return[d,p-m*.022*(p/.81),h*(1-m*.09)]
  },{
    closed:!0,caps:!0
  });
  t.add(r,u,(h,p,d)=>{
    let m=.86+.2*Jn(h*1.3+o,p*3+d*2)+.08*Jn(h*7,p*9+o),x=[m,m*.99,m*.97];
    x=Qr(x,[m*.5,m*.48,m*.44],H0(.3,0,p)*.8);
    let v=H0(.55,.8,Jn(h*4.5+o,3.3))*H0(.25,.8,p);
    x=Qr(x,[m*.62,m*.6,m*.56],v*.6);
    let y=H0(.6,.85,Jn(h*2.1+o*2,d*3))*H0(.2,.33,p)*H0(.62,.4,p);
    x=Qr(x,[.22,.22,.22],y*.65);
    for(let b of c)if(Math.sign(d||1)===b[3]){
      let g=Math.hypot(h-b[0],p-b[1])/b[2];
      g<1&&(x=Qr(x,[1.12,1.1,1.05],(1-g)*.7))
    }
    return Math.abs(h)>1.4&&(x=Qr(x,[1.08,1.06,1.02],.4*Jn(p*9,d*9+o))),x
  });
  let f=[.05,.05,.05];
  for(let h of[-1,1])for(let p of[-.85,.85])t.add(r,ct(D0(.3,.058),p,.03,h*.3008,[0,h>0?0:F0,0]),f),t.box(r,.34,.012,.012,p,.064,h*.3,{
    r:.003,col:[.7,.7,.68]
  });
  for(let h of[-.9,.9])t.tube(t.M("steel_rust"),[[h-.05,.8,0],[h-.04,.85,0],[h+.04,.85,0],[h+.05,.8,0]],.008,{
    seg:5
  });
  if(e.stripe){
    let h=t.M("hazard_stripes");
    t.add(h,ct(oh(2.9,.118),0,.8125,0,[-F0/2,0,0]));
    for(let p of[-1,1])t.add(h,ct(oh(2.9,.2),0,.68,p*.0905,[p>0?-.108:.108,p>0?0:F0,0]))
  }
  return $i(t.group(),"jersey_barrier",Na("jersey_barrier"),[{
    min:[-1.5,0,-.3],max:[1.5,.33,.3],surface:"concrete"
  },{
    min:[-1.5,.33,-.13],max:[1.5,.81,.13],surface:"concrete"
  }])
}
function R_(n,e,t,i,s,o,r,a,l){
  n.push(Co(s,o,r,[0,a,0])),n.push(Co(0,0,0,[0,0,l])),n.box(t,.1,.34,.46,.09,0,0,{
    r:.014
  }),n.add(i,ct(D0(.4,.28),.1415,0,0,[0,F0/2,0]),null,!0),n.box(t,.012,.018,.47,.146,.156,0,{
    r:0
  }),n.box(t,.012,.018,.47,.146,-.156,0,{
    r:0
  }),n.box(t,.012,.33,.018,.146,0,.222,{
    r:0
  }),n.box(t,.012,.33,.018,.146,0,-.222,{
    r:0
  }),n.box(t,.09,.008,.48,.17,.175,0,{
    r:0,rot:[0,0,-.12]
  });
  for(let c=-3;
  c<=3;
  c++)n.add(t,ct(ot(.045,.3,.008),.02,0,c*.062));
  n.pop(),n.box(e,.03,.05,.56,.02,-.02,0,{
    r:.004
  });
  for(let c of[-1,1])n.box(e,.1,.05,.012,.05,-.02,c*.275,{
    r:0,rot:[0,0,l*.5]
  });
  n.pop()
}
function P_(n,e={}){
  let t=new On(n),i=t.M("steel_galv"),s=t.M("concrete",{
    vertexColors:!0
  }),o=t.M("steel_dark"),r=n.mats.emissive(16769981,e.on===!1?.02:8);
  t.box(s,.8,.32,.8,0,.16,0,{
    r:.03,col:(v,y,b)=>{
      let g=.62+.36*H0(0,.3,y)+.1*Jn(v*5,b*5);
      return[g,g,g*.97]
    }
  }),t.box(i,.5,.03,.5,0,.335,0,{
    r:.006
  });
  for(let v=0;
  v<8;
  v++){
    let y=(v+.5)*F0/4,b=Math.cos(y)*.215,g=Math.sin(y)*.215;
    t.cyl(i,.014,.014,.1,b,.38,g,{
      seg:6
    }),t.cyl(i,.027,.027,.024,b,.362,g,{
      seg:6,flat:!0
    })
  }
  let a=.35,l=13.3,c=.168,u=.07,f=v=>c+(u-c)*(v-a)/(l-a),h=[[a,4.75,0],[4.6,9.15,.007],[9,l,.014]];
  for(let[v,y,b]of h)t.cyl(i,f(y)+b,f(v)+b,y-v,0,(v+y)/2,0,{
    seg:8,flat:!0,open:!0,rot:[0,F0/8,0]
  });
  for(let v=0;
  v<4;
  v++){
    let y=v*F0/2;
    t.box(i,.012,.2,.12,Math.cos(y)*.2,.45,-Math.sin(y)*.2,{
      r:0,rot:[0,y+F0/2,0]
    })
  }
  t.cyl(i,.2,.2,.02,0,.36,0,{
    seg:8,rot:[0,F0/8,0]
  }),t.cyl(i,.09,.09,.03,0,l,0,{
    seg:8,rot:[0,F0/8,0]
  });
  let p=f(1.05)*.924;
  t.box(i,.13,.52,.012,0,1.05,p+.005,{
    r:.004
  }),t.box(o,.03,.045,.012,.04,1.05,p+.013,{
    r:.003
  }),t.decal(Vn(n,"hazard_voltage"),.09,-.01,1.2,p+.0125,null),t.tube(o,[[-.3,.3,.28],[-.3,.52,.28],[-.24,.72,.2],[-.1,.8,.1]],.024,{
    seg:6
  }),t.cyl(o,.034,.034,.03,-.3,.335,.28,{
    seg:8
  }),t.bar(i,[.1,3,-.13],[.42,3,-.13],.012),t.bar(i,[.1,3,.13],[.42,3,.13],.012),t.bar(i,[.42,3,-.16],[.42,3,.16],.012,{
    caps:!0
  }),t.bar(i,[.42,3,-.13],[.42,3.09,-.13],.012,{
    caps:!0
  }),t.bar(i,[.42,3,.13],[.42,3.09,.13],.012,{
    caps:!0
  }),t.cyl(i,f(3)+.012,f(3)+.012,.05,0,3,0,{
    seg:8,rot:[0,F0/8,0]
  });
  let d=0;
  for(let v=3.45;
  v<12.9;
  v+=.38,d++){
    let y=d%2?1:-1;
    t.bar(i,[0,v,y*f(v)*.8],[0,v,y*(f(v)+.15)],.009,{
      seg:5,caps:!0
    })
  }
  let m=l+.12;
  t.box(i,.1,.1,1.9,0,m,0,{
    r:.012
  }),t.box(i,.5,.07,.07,0,m+.085,.55,{
    r:.01
  }),t.box(i,.5,.07,.07,0,m+.085,-.55,{
    r:.01
  }),t.beam(i,[0,l-.5,.08],[0,m-.03,.7],.04,.04),t.beam(i,[0,l-.5,-.08],[0,m-.03,-.7],.04,.04);
  for(let v of[-.55,.55])R_(t,i,o,r,.22,m-.14,v,0,-.62),R_(t,i,o,r,-.22,m-.14,v,F0,-.62);
  t.box(o,.16,.2,.12,0,l-.25,-.14,{
    r:.01
  }),t.bar(i,[0,m,0],[0,14,0],.012,{
    r2:.003,seg:5,caps:!0
  });
  let x=t.group();
  x.userData.lamps=[];
  for(let v of[-.55,.55])for(let y of[-1,1])x.userData.lamps.push({
    pos:[y*.34,m-.22,v],dir:[y*.81,-.58,0],color:16769981
  });
  return $i(x,"light_mast",Na("light_mast"),[{
    min:[-.4,0,-.4],max:[.4,.32,.4],surface:"concrete"
  },{
    min:[-.17,.32,-.17],max:[.17,14,.17],surface:"metal"
  }])
}
function I_(n,e={}){
  let t=new On(n),i=Fl((e.seed|0)+5),s=t.M("steel_galv"),o=t.M("concrete",{
    vertexColors:!0
  }),r=t.M("chainlink",{
    doubleSide:!0
  }),a=e.posts||"both",l=e.lean===1?1:-1,c=a==="both"?[-1.5,1.5]:a==="left"?[-1.5]:a==="right"?[1.5]:[];
  for(let p of c){
    t.box(o,.32,.09,.32,p,.035,0,{
      r:.02,col:(d,m)=>{
        let x=.6+.4*H0(0,.08,m);
        return[x,x,x]
      }
    }),t.cyl(s,.03,.03,2.02,p,1.05,0,{
      seg:8,open:!0
    }),t.cyl(s,.05,.05,.012,p,.086,0,{
      seg:8
    }),t.bar(s,[p,2.02,0],[p,2.4-.02,l*.36],.019,{
      seg:6,caps:!0
    }),t.cyl(s,.034,.034,.05,p,2.03,0,{
      seg:8
    });
    for(let d of[.2,1.05,1.9])t.cyl(s,.034,.034,.03,p,d,0,{
      seg:8,open:!0
    })
  }
  t.bar(s,[-1.5,2,.036],[1.5,2,.036],.021,{
    seg:7
  });
  for(let p of[.09,1.02])t.bar(s,[-1.5,p,.012],[1.5,p,.012],.0035,{
    seg:4
  });
  t.box(s,.008,1.9,.02,-1.462,1.03,.012,{
    r:0
  }),t.box(s,.008,1.9,.02,1.462,1.03,.012,{
    r:0
  });
  let u=new w0(2.92,1.93,6,3),f=u.attributes.position,h=u.attributes.uv;
  for(let p=0;
  p<f.count;
  p++){
    let d=f.getX(p),m=f.getY(p);
    h.setXY(p,d+1.5,m+1),f.setZ(p,.012+.02*(Jn(d*1.3+(e.seed|0),m*1.5)-.5)*(1-Math.abs(d)/1.46))
  }
  u.computeVertexNormals(),t.add(r,ct(u,0,1.025,0));
  for(let p=0;
  p<3;
  p++){
    let d=.3+p*.33,m=2.02+d*.36,x=l*d*.36;
    t.bar(s,[-1.5,m,x],[1.5,m,x],.0032,{
      seg:4
    });
    for(let v=-1.42+p%2*.09;
    v<1.45;
    v+=.18)t.add(s,ct(ot(.004,.032,.004),v,m,x,[i()*3,0,.8+i()]))
  }
  for(let p=0;
  p<5;
  p++)t.add(s,ct(ot(.012,.012,.03),-1.2+p*.6,2,.02));
  return $i(t.group(),"fence_panel",Na("fence_panel"),[{
    min:[-1.5,0,-.04],max:[1.5,2.4,.04],surface:"metal"
  }])
}
function z_(n,e={}){
  let t=new On(n),i=e.seed|0,s=i*1.3,o=2.6,r=2.2,a=o/2,l=r/2,c=t.M("paint_"+(["white","grey","teal"].includes(e.color)?e.color:"white"),{
    vertexColors:!0
  }),u=t.M("steel_dark"),f=t.M("steel_galv"),h=t.M("glass",{
    doubleSide:!0
  }),p=t.M("wood_dark"),d=t.M("polymer_black"),m=(z,I,L)=>{
    let U=(.9+.14*Jn(z*2+s,I*2+L))*(.6+.4*H0(.1,.7,I))*(1-.25*H0(2.25,2.45,I));
    return[U,U*.985,U*.96]
  };
  t.defCol.set(c,m);
  let x=.12,v=1,y=2.08,b=2.42;
  t.box(u,o,.12,r,0,.06,0,{
    r:.015
  });
  for(let z of[-.7,.7])t.box(u,o+.06,.06,.1,0,.03,z,{
    r:.01
  });
  for(let z of[-1,1])for(let I of[-1,1])t.box(c,.09,b-x,.09,z*(a-.045),(b+x)/2,I*(l-.045),{
    r:.012
  });
  let g=.3,E=1.12,M=(z,I)=>{
    let L=I>0?[[-a+.09,g-.04]]:[[-a+.09,a-.09]];
    for(let[U,k]of L){
      t.box(c,k-U,v-x,.05,(U+k)/2,(v+x)/2,z,{
        r:.006
      }),t.box(c,k-U,.05,.075,(U+k)/2,v+.01,z+I*.005,{
        r:.008
      }),t.box(h,k-U,y-v-.03,.008,(U+k)/2,(v+y)/2+.01,z,{
        r:0
      });
      let C=k-U>1.6?2:1;
      for(let A=1;
      A<=C;
      A++)t.box(c,.04,y-v,.05,U+(k-U)*A/(C+1),(v+y)/2,z,{
        r:.006
      });
      for(let A=1;
      A<3;
      A++)t.box(c,.006,v-x-.04,.056,U+(k-U)*A/3,(v+x)/2,z,{
        r:0
      })
    }
    t.box(c,o-.18,b-y,.05,0,(b+y)/2,z,{
      r:.006
    })
  };
  M(l-.03,1),M(-l+.03,-1);
  for(let z of[-1,1]){
    let I=z*(a-.03);
    t.box(c,.05,v-x,r-.18,I,(v+x)/2,0,{
      r:.006
    }),t.box(c,.075,.05,r-.18,I+z*.005,v+.01,0,{
      r:.008
    }),t.box(h,.008,y-v-.03,r-.18,I,(v+y)/2+.01,0,{
      r:0
    }),t.box(c,.05,y-v,.04,I,(v+y)/2,0,{
      r:.006
    }),t.box(c,.05,b-y,r-.18,I,(b+y)/2,0,{
      r:.006
    })
  }
  let _=l-.03;
  t.box(c,.05,y-x,.07,g-.015,(y+x)/2,_,{
    r:.006
  }),t.box(c,.05,y-x,.07,E+.015,(y+x)/2,_,{
    r:.006
  }),t.box(c,a-.09-E-.04,y-x,.05,(a-.09+E+.04)/2,(y+x)/2,_,{
    r:.006
  });
  let T=E-g-.02,w=(g+E)/2;
  t.box(c,T,v-x-.01,.04,w,(v+x)/2,_+.005,{
    r:.006
  }),t.box(c,T,.07,.04,w,y-.04,_+.005,{
    r:.006
  });
  for(let z of[-1,1])t.box(c,.07,y-v,.04,w+z*(T/2-.035),(v+y)/2,_+.005,{
    r:.006
  });
  t.box(h,T-.12,y-v-.08,.008,w,(v+y)/2-.02,_+.005,{
    r:0
  }),t.box(f,T-.06,.22,.004,w,x+.14,_+.027,{
    r:0
  }),t.box(f,.03,.14,.02,g+.09,1.05,_+.035,{
    r:.004
  }),t.bar(f,[g+.09,1,_+.06],[g+.2,1,_+.06],.009,{
    caps:!0
  });
  for(let z of[.4,1.75])t.cyl(f,.012,.012,.1,E+.002,z,_+.03,{
    seg:6
  });
  t.box(u,.9,.03,.3,w,.105,l+.15,{
    r:.006
  }),t.box(c,o+.36,.1,r+.4,0,b+.05,0,{
    r:.02,col:(z,I,L)=>{
      let U=.72+.2*Jn(z*1.5,L*1.5+s);
      return[U,U,U*.97]
    }
  }),t.box(u,o+.3,.03,r+.34,0,b+.112,0,{
    r:.01
  });
  for(let z of[-1,1])t.box(f,o+.36,.06,.08,0,b-.005,z*(l+.2+.03),{
    r:.012
  });
  t.tube(f,[[-a-.16,b-.03,l+.23],[-a-.1,b-.2,l+.1],[-a-.03,b-.4,l+.03],[-a-.03,.2,l+.03],[-a-.1,.06,l+.1]],.03,{
    seg:6,tension:.2
  });
  let S=-a-.17;
  t.box(c,.3,.52,.78,S,.62,-.25,{
    r:.02
  }),t.add(c,ct(Ar(.44,.44,6),S-.151,.62,-.14,[0,-F0/2,0]),[.06,.06,.06]);
  for(let z=-3;
  z<=3;
  z++)t.add(u,ct(ot(.006,.008,Math.sqrt(.22*.22-(z*.06)**2)*2),S-.154,.62+z*.06,-.14));
  t.cyl(u,.05,.05,.012,S-.156,.62,-.14,{
    seg:8,rot:[0,0,F0/2]
  });
  for(let z of[-.55,.05])t.beam(u,[-a,.32,z],[S-.1,.34,z],.03,.03,{
    r:0
  });
  t.tube(t.M("rubber"),[[S+.05,.86,.14],[S+.06,1,.2],[-a-.02,1.25,.24],[-a-.02,2.2,.24]],.014,{
    seg:5
  }),t.add(t.M("floor_epoxy"),ct(oh(o-.1,r-.1),0,.122,0,[-F0/2,0,0])),t.box(p,.6,.04,r-.3,-a+.4,.76,0,{
    r:.008
  });
  for(let z of[-.85,.85])t.box(u,.5,.64,.03,-a+.4,.44,z,{
    r:.005
  });
  t.box(d,.05,.32,.5,-a+.3,1.02,-.3,{
    r:.01,rot:[0,.25,0]
  }),t.add(n.mats.emissive(9418984,1.6),ct(D0(.45,.27),-a+.3+.027,1.02,-.3-.007,[0,F0/2+.25,0]),null,!0),t.box(d,.05,.1,.06,-a+.28,.83,-.3,{
    r:.008
  }),t.box(d,.18,.015,.22,-a+.28,.787,-.3,{
    r:.004
  }),t.box(d,.14,.02,.42,-a+.52,.79,-.25,{
    r:.004
  }),t.box(d,.46,.07,.46,-a+1,.5,-.2,{
    r:.02,rot:[0,.3,0]
  }),t.box(d,.07,.55,.42,-a+1.22,.86,-.13,{
    r:.02,rot:[0,.3,-.12]
  }),t.cyl(u,.025,.025,.36,-a+1,.3,-.2,{
    seg:6
  });
  for(let z=0;
  z<5;
  z++){
    let I=z*F0*.4;
    t.beam(u,[-a+1,.16,-.2],[-a+1+Math.cos(I)*.26,.14,-.2+Math.sin(I)*.26],.03,.025,{
      r:0
    })
  }
  t.box(u,.2,.07,.1,w,y+.19,l+.03,{
    r:.012
  }),t.add(n.mats.emissive(16767398,e.on===!1?.02:5),ct(D0(.17,.05),w,y+.152,l+.035,[F0/2,0,0]),null,!0),t.decal(Ti(n,"GATE CONTROL",{
    color:"black",font:"stencil",distress:.2
  }),.1,-.45,(b+y)/2,l-.003,null,.9),t.decal(Vn(n,"berth4"),.34,a-.003,.56,.3,[0,F0/2,0]),t.decal(Vn(n,"no_entry"),.2,w,.72,_+.0265,null),t.decal(Vn(n,"grime_streak"),.7,-.6,.55,l-.003,null,.3),t.decal(Vn(n,"rust_run"),.6,-a+.003-0,.6,.55,[0,-F0/2,0],.25);
  let R=t.group();
  return R.userData.lamps=[{
    pos:[w,y+.14,l+.04],dir:[0,-1,.2],color:16767398
  }],$i(R,"guard_booth",Na("guard_booth"),[{
    min:[-a,0,-l],max:[a,2.54,l],surface:"metal"
  }])
}
function D_(n,e={}){
  let t=new On(n),i=ks.clamp(e.open||0,0,1),s=t.M("paint_orange",{
    vertexColors:!0
  }),o=t.M("paint_white"),r=t.M("paint_red"),a=t.M("steel_dark"),l=t.M("steel_galv"),c=t.M("paint_yellow"),u=-2.5+.19,f=.92;
  t.box(t.M("concrete"),.5,.06,.46,u,.03,0,{
    r:.015
  }),t.box(s,.36,1,.3,u,.56,0,{
    r:.02,col:(y,b)=>{
      let g=.6+.4*H0(.05,.5,b);
      return[g,g,g]
    }
  }),t.box(a,.4,.04,.34,u,1.075,0,{
    r:.012
  }),t.box(s,.3,.6,.012,u,.5,.151,{
    r:.004,col:[.9,.9,.9]
  }),t.cyl(l,.012,.012,.016,u+.1,.5,.16,{
    seg:6,rot:[F0/2,0,0]
  }),t.decal(Vn(n,"hazard_general"),.14,u,.9,.153,null),t.decal(Vn(n,"caution_stripes"),.08,u,.12,.153,null,.34),t.cyl(a,.03,.03,.05,u,1.12,0,{
    seg:8
  }),t.add(n.mats.emissive(16734750,2.2),ct(vt(.026,.026,.045,8),u,1.165,0),null,!0),t.push(Co(u,f,0,[0,0,i*1.48])),t.cyl(a,.075,.075,.36,0,0,0,{
    seg:10,rot:[F0/2,0,0]
  });
  for(let y of[-1,1])t.box(a,.62,.11,.012,.05,0,y*.175,{
    r:.004
  });
  t.box(a,.3,.16,.3,-.33,-.02,0,{
    r:.02
  });
  let h=4.62,p=.12,d=9,m=h/d;
  for(let y=0;
  y<d;
  y++)t.box(y%2?o:r,m+.001,.1-y*.003,.05,p+m*(y+.5),0,0,{
    r:.008
  });
  t.box(a,.03,.11,.06,p+h+.012,0,0,{
    r:.008
  }),t.add(n.mats.emissive(16722450,1.5),ct(ot(.05,.03,.054),p+h-.5,.058,0),null,!0),t.pop();
  let x=2.5-.1;
  t.box(t.M("concrete"),.3,.05,.3,x,.025,0,{
    r:.012
  }),t.cyl(c,.04,.04,.8,x,.45,0,{
    seg:8
  }),t.box(c,.14,.02,.16,x,.855,0,{
    r:.005
  });
  for(let y of[-1,1])t.box(c,.14,.14,.014,x,.93,y*.073,{
    r:.004
  });
  t.cyl(l,.07,.07,.01,x,.055,0,{
    seg:8
  });
  let v=[{
    min:[u-.2,0,-.17],max:[u+.2,1.1,.17],surface:"metal"
  },{
    min:[x-.07,0,-.08],max:[x+.07,1,.08],surface:"metal"
  }];
  return i<.5&&v.push({
    min:[u,f-.07,-.04],max:[x,f+.07,.04],surface:"metal"
  }),$i(t.group(),"gate_arm",Na("gate_arm"),v)
}
function L_(n,e={}){
  let t=new On(n),i=(e.seed|0)*2.1,s=t.M("steel_dark",{
    vertexColors:!0
  }),o=t.M("steel_rust"),r=(a,l,c)=>{
    let u=H0(.3,.4,l)*H0(.47,.4,l),f=.75+.4*Jn(a*6+i,c*6+l*4)+u*.9;
    return[f,f*.97,f*.93]
  };
  t.defCol.set(s,r),t.cyl(s,.34,.35,.045,0,.0225,0,{
    seg:20
  }),t.cyl(o,.37,.37,.006,0,.003,0,{
    seg:20
  });
  for(let a=0;
  a<6;
  a++){
    let l=a*F0/3+.3;
    t.cyl(o,.026,.026,.03,Math.cos(l)*.285,.058,Math.sin(l)*.285,{
      seg:6,flat:!0
    }),t.cyl(o,.013,.013,.022,Math.cos(l)*.285,.08,Math.sin(l)*.285,{
      seg:6
    })
  }
  t.add(s,vg([[.25,.045],[.21,.08],[.165,.16],[.145,.27],[.15,.36],[.17,.43],[.19,.5],[.17,.57],[.1,.6],[0,.602]],18)),t.cyl(s,.105,.115,.5,0,.485,0,{
    seg:14,open:!0,rot:[0,0,F0/2]
  });
  for(let a of[-1,1]){
    let l=Rr(.108,14,8);
    l.scale(.55,1,1),t.add(s,ct(l,a*.25,.485,0)),t.cyl(s,.125,.125,.03,a*.235,.485,0,{
      seg:14,rot:[0,0,F0/2]
    })
  }
  return $i(t.group(),"bollard_mooring",Na("bollard_mooring"),[{
    min:[-.3,0,-.22],max:[.3,.6,.22],surface:"metal"
  }])
}
function F_(n,e={}){
  let t=new On(n),i=(e.seed|0)*1.7,s=t.M("paint_yellow",{
    vertexColors:!0
  }),o=t.M("steel_galv"),r=.083,a=u=>u>.6&&u<.69||u>.78&&u<.87,l=[.012,.3,.6,.6001,.69,.6901,.78,.7801,.87,.8701,.955];
  for(let u=0;
  u<l.length-1;
  u++){
    let f=l[u],h=l[u+1];
    if(h-f<.001)continue;
    let p=a((f+h)/2);
    t.cyl(s,r,r,h-f,0,(f+h)/2,0,{
      seg:14,open:!0,col:(d,m,x)=>{
        if(p)return[.05,.05,.05];
        let v=(.55+.45*H0(0,.35,m))*(.9+.2*Jn(d*30+i,m*6+x*30));
        return[v,v*.97,v*.9]
      }
    })
  }
  let c=Rr(r,14,5,F0*2,0,F0/2);
  c.scale(1,.55,1),t.add(s,ct(c,0,.955,0),[.95,.93,.88]),t.cyl(o,.085,.085,.012,0,.006,0,{
    seg:4,rot:[0,F0/4,0]
  }),t.box(o,.17,.012,.17,0,.006,0,{
    r:.004
  });
  for(let u of[-1,1])for(let f of[-1,1])t.cyl(o,.011,.011,.012,u*.066,.017,f*.066,{
    seg:6
  });
  return t.cyl(s,r+.006,r+.006,.02,0,.022,0,{
    seg:14,open:!0,col:[.5,.48,.42]
  }),$i(t.group(),"bollard_post",Na("bollard_post"),[{
    min:[-.085,0,-.085],max:[.085,1,.085],surface:"metal"
  }])
}
var mv=["hazard_general","no_entry","hazard_voltage","berth4","arrow","hazard_flammable"],C_=["AUTHORISED PERSONNEL ONLY","NO PEDESTRIANS","HI-VIS AND HELMET","AUTOMATED VEHICLES","KEEP CLEAR"];
function N_(n,e={}){
  let t=new On(n),i=e.seed|0,s=t.M("steel_galv"),o=t.M("aluminium"),r=t.M("paint_white"),a=t.M("paint_yellow"),l=mv.includes(e.sign)?e.sign:mv[i%mv.length];
  t.box(t.M("concrete"),.3,.07,.3,0,.03,0,{
    r:.015
  }),t.box(s,.05,2.38,.05,0,1.2,0,{
    r:.006
  }),t.box(s,.058,.012,.058,0,2.395,0,{
    r:.004
  }),t.box(s,.13,.012,.13,0,.07,0,{
    r:.003
  });
  let c=(i%5-2)*.006;
  t.push(Co(0,0,0,[0,0,c])),t.box(o,.6,.6,.004,0,2.02,.031,{
    r:.0015
  }),t.box(l.startsWith("hazard")?a:r,.58,.58,.002,0,2.02,.034,{
    r:8e-4
  }),t.decal(Vn(n,l),.5,0,2.02,.0362,null,.5),t.box(o,.6,.22,.004,0,1.56,.031,{
    r:.0015
  }),t.box(r,.58,.2,.002,0,1.56,.034,{
    r:8e-4
  }),t.decal(Ti(n,e.text||C_[i%C_.length],{
    color:"black",font:"sans",distress:.15
  }),.07,0,1.56,.0362,null,.52);
  for(let u of[1.85,2.2,1.56])t.box(s,.5,.03,.012,0,u,.024,{
    r:0
  }),t.box(s,.09,.04,.07,0,u,-.002,{
    r:.004
  });
  for(let[u,f]of[[-.26,2.28],[.26,2.28],[-.26,1.76],[.26,1.76]])t.cyl(s,.008,.008,.004,u,f,.0365,{
    seg:6,rot:[F0/2,0,0]
  });
  return t.pop(),$i(t.group(),"sign_post",Na("sign_post"),[{
    min:[-.03,0,-.03],max:[.03,2.4,.03],surface:"metal"
  },{
    min:[-.3,1.44,.02],max:[.3,2.33,.04],surface:"metal",bulletOnly:!0
  }])
}
function U_(n,e={}){
  let t=new On(n),i=e.seed|0,s=Fl(i+3),o=t.M("paint_yellow"),r=t.M("steel_dark"),a=t.M("aluminium"),l=t.M("rubber"),c=n.mats.emissive(16773596,e.on===!1?.02:10);
  t.cyl(a,.021,.021,1.1,0,.75,0,{
    seg:8,open:!0
  }),t.cyl(a,.016,.016,.9,0,1.6,0,{
    seg:8,open:!0
  }),t.cyl(r,.03,.03,.06,0,1.3,0,{
    seg:8
  }),t.bar(r,[.03,1.3,0],[.085,1.3,0],.008,{
    caps:!0
  }),t.box(r,.02,.03,.05,.09,1.3,0,{
    r:.005
  }),t.cyl(r,.032,.032,.07,0,.82,0,{
    seg:8
  }),t.cyl(r,.03,.03,.05,0,.36,0,{
    seg:8
  });
  for(let d=0;
  d<3;
  d++){
    let m=d*F0*2/3+.5,x=Math.cos(m),v=Math.sin(m);
    t.bar(a,[x*.035,.82,v*.035],[x*.5,.025,v*.5],.013,{
      seg:6
    }),t.bar(a,[x*.03,.36,v*.03],[x*.3,.37,v*.3],.008,{
      seg:5
    }),t.add(l,ct(Rr(.028,8,5),x*.5,.02,v*.5))
  }
  t.box(r,.05,.04,.72,0,2.03,0,{
    r:.008
  });
  for(let d of[-1,1]){
    t.push(Co(.03,2.03,d*.2,[0,d*-.12,0])),t.push(Co(0,0,0,[0,0,-.22])),t.box(o,.075,.24,.32,.06,.02,0,{
      r:.012
    }),t.add(c,ct(D0(.28,.2),.0985,.02,0,[0,F0/2,0]),null,!0),t.box(r,.012,.25,.012,.1,.02,.157,{
      r:0
    }),t.box(r,.012,.25,.012,.1,.02,-.157,{
      r:0
    }),t.box(r,.012,.012,.33,.1,.143,0,{
      r:0
    }),t.box(r,.012,.012,.33,.1,-.103,0,{
      r:0
    });
    for(let m=-3;
    m<=3;
    m++)t.add(r,ct(ot(.035,.2,.006),.008,.02,m*.043));
    t.tube(o,[[.05,.14,-.1],[.05,.2,-.06],[.05,.2,.06],[.05,.14,.1]],.008,{
      seg:5
    }),t.pop(),t.pop()
  }
  let u=s()*F0*2,f=Math.cos(u),h=Math.sin(u);
  t.tube(l,[[0,2,.03],[-.03,1.7,.04],[.035,1.25,.02],[-.03,.9,.03],[.05,.5,.06],[.12,.08,.1],[.25,.012,.16],[.3+f*.3,.012,.2+h*.3],[.2+f*.75-h*.2,.012,.1+h*.75+f*.2],[f*1.2,.012,h*1.2]],.011,{
    seg:5
  }),t.box(o,.09,.05,.06,f*1.24,.026,h*1.24,{
    r:.01,rot:[0,-u,0]
  });
  let p=t.group();
  return p.userData.lamps=[{
    pos:[.14,2.03,0],dir:[.976,-.218,0],color:16773596
  }],$i(p,"floodlight_stand",Na("floodlight_stand"),[{
    min:[-.12,0,-.12],max:[.12,2.2,.12],surface:"metal"
  }])
}
var _g=n=>Yi[n].slice(0,3),Ai=Math.PI;
function H_(n,e={}){
  let t=new On(n),i=t.M("diamond_plate"),s=t.M("steel_dark"),o=t.M("paint_yellow"),r=t.M("steel_galv"),a=12,l=.2,c=.2,u=-1.5,f=.5,h=u+a*c,p=[];
  for(let x=0;
  x<a;
  x++){
    let v=(x+1)*l,y=u+x*c;
    t.box(i,.25,.03,.9,y+.125,v-.015,0,{
      r:.005
    }),t.box(o,.035,.034,.9,y+.016,v-.015,0,{
      r:.006
    });
    for(let b of[-1,1])t.box(s,.2,.05,.01,y+.13,v-.05,b*.452,{
      r:0
    });
    p.push({
      min:[y,0,-f],max:[y+c,v,f],surface:"metal"
    })
  }
  for(let x of[-1,1]){
    t.beam(s,[u+.07,.13,x*.465],[h+.04,2.5,x*.465],.24,.014,{
      r:.004
    }),t.box(r,.3,.012,.12,u+.06,.006,x*.465,{
      r:0
    });
    for(let v of[-.08,.1])t.cyl(r,.012,.012,.02,u+.06+v,.02,x*.5,{
      seg:6
    })
  }
  let d=(a+1)*l;
  t.box(i,.64,.035,.96,h+.3,d-.0175,0,{
    r:.005
  }),t.box(o,.035,.038,.96,h+.016,d-.0175,0,{
    r:.006
  });
  for(let x of[-1,1])t.box(s,.66,.16,.06,h+.3,d-.115,x*.47,{
    r:.008
  });
  t.box(s,.06,.16,.96,1.47,d-.115,0,{
    r:.008
  }),t.box(s,.06,.12,.9,h+.02,d-.1,0,{
    r:.008
  });
  for(let x of[-1,1])t.box(s,.08,d-.19,.08,1.44,(d-.19)/2,x*.45,{
    r:.008
  }),t.box(r,.18,.012,.18,1.44,.006,x*.45,{
    r:0
  }),t.beam(s,[1.44,1.5,x*.45],[h+.1,d-.2,x*.45],.05,.05,{
    r:.006
  });
  t.beam(s,[1.44,.15,-.42],[1.44,2.2,.42],.045,.008,{
    r:0
  }),t.beam(s,[1.44,.15,.42],[1.44,2.2,-.42],.045,.008,{
    r:0
  }),t.box(s,.06,.06,.82,1.44,1.2,0,{
    r:.006
  }),p.push({
    min:[h,d-.2,-f],max:[1.5,d,f],surface:"metal"
  });
  for(let x of[-1,1])p.push({
    min:[1.4,0,x*.45-.04],max:[1.48,d-.2,x*.45+.04],surface:"metal"
  });
  let m=x=>(x-u)/c*l+l;
  for(let x of[-1,1]){
    let v=x*.485,y=[[u+.1,m(u+.1)],[u+.9,m(u+.9)-.1],[u+1.7,m(u+1.7)-.1],[h+.03,d],[1.47,d]];
    for(let[b,g]of y)t.bar(o,[b,g-.12,v],[b,g+1,v],.019,{
      seg:7
    }),t.box(s,.07,.1,.012,b,g-.1,v-x*.012,{
      r:0
    });
    for(let b of[1,.52]){
      let g=b===1?.021:.016;
      t.bar(o,[y[0][0],y[0][1]+b,v],[y[3][0],y[3][1]+b,v],g,{
        seg:7
      }),t.bar(o,[y[3][0],y[3][1]+b,v],[y[4][0],y[4][1]+b,v],g,{
        seg:7
      }),t.add(o,ct(Rr(g*1.05,7,5),y[3][0],y[3][1]+b,v)),t.add(o,ct(Rr(g*1.05,7,5),y[0][0],y[0][1]+b,v)),t.add(o,ct(Rr(g*1.05,7,5),y[4][0],y[4][1]+b,v))
    }
    t.box(s,.6,.1,.008,h+.3,d+.05,x*.476,{
      r:0
    }),p.push({
      min:[h,d,v-.03],max:[1.5,d+1.02,v+.03],surface:"metal"
    })
  }
  return $i(t.group(),"stairs_metal",_g("stairs_metal"),p)
}
function O_(n,e={}){
  let t=new On(n),i=t.M("steel_dark"),s=t.M("paint_yellow"),o=t.M("steel_galv"),r=e.rails||"both",a=r==="both"?[-1,1]:r==="left"?[-1]:r==="right"?[1]:[],l=.05;
  for(let u=-.51;
  u<=.511;
  u+=.034)t.add(o,ct(ot(2.98,.03,.004),0,l-.015,u));
  for(let u=-1.45;
  u<=1.451;
  u+=.1)t.add(o,ct(ot(.006,.006,1.04),u,l-.004,0));
  for(let u of[-1,1])t.add(o,ct(ot(2.99,.032,.005),0,l-.016,u*.525)),t.add(o,ct(ot(.005,.032,1.05),u*1.493,l-.016,0));
  for(let u of[-1,1])t.box(i,3,.18,.06,0,l-.09,u*.565,{
    r:.008
  });
  for(let u of[-1.45,-.5,.5,1.45])t.box(i,.05,.1,1.08,u,l-.085,0,{
    r:.006
  });
  let c=[{
    min:[-1.5,l-.08,-.6],max:[1.5,l,.6],surface:"metal"
  }];
  for(let u of a){
    let f=u*.565;
    t.box(i,3,.1,.008,0,l+.05,u*.535,{
      r:0
    });
    for(let h of[-1.42,0,1.42])t.box(s,.045,1.07,.045,h,l+.52,f,{
      r:.006
    }),t.box(i,.09,.012,.09,h,l+.006,f,{
      r:0
    });
    t.bar(s,[-1.5,l+1.05,f],[1.5,l+1.05,f],.021,{
      seg:7,caps:!0
    }),t.bar(s,[-1.5,l+.55,f],[1.5,l+.55,f],.016,{
      seg:6,caps:!0
    }),c.push({
      min:[-1.5,l,f-.035],max:[1.5,l+1.05,f+.035],surface:"metal"
    })
  }
  return $i(t.group(),"catwalk",_g("catwalk"),c)
}
function B_(n,e,t,i,s){
  for(let o=-2;
  o<=2;
  o++)n.add(e,ct(ot(.14+(o===0?.02:0),.022,1),t+o*.2525,i+.133,s));
  for(let o of[-1,0,1])n.add(e,ct(ot(1.15,.022,.1),t,i+.111,s+o*.45));
  for(let o of[-1,0,1])for(let r of[-1,0,1])n.add(e,ct(ot(.14,.078,.1),t+r*.505,i+.061,s+o*.45));
  for(let o of[-1,0,1])n.add(e,ct(ot(1.15,.022,.1),t,i+.011,s+o*.45))
}
function Ik(n,e,t,i,s,o,r){
  B_(n,e.wood,i,s,o);
  let a=s+.144;
  if(t==="cartons"){
    let l=2+Math.floor(r()*2),c=.36;
    for(let u=0;
    u<l;
    u++)for(let f of[-1,1])for(let h of[-1,1])u===l-1&&r()<.25||(n.box(e.card,.53,c-.006,.46,i+f*.272+(r()-.5)*.02,a+c*(u+.5),o+h*.237+(r()-.5)*.02,{
      r:.008,rot:[0,(r()-.5)*.05,0]
    }),n.add(e.tape,ct(ot(.535,.002,.05),i+f*.272,a+c*(u+1)-.004,o+h*.237)));
    for(let u of[-.3,.3])n.add(e.poly,ct(ot(.016,l*c+.004,.002),i+u,a+l*c/2,o+.475)),n.add(e.poly,ct(ot(.016,l*c+.004,.002),i+u,a+l*c/2,o-.475))
  }else if(t==="wrapped"){
    let l=.9+r()*.25;
    n.box(e.card,1.08,l,.92,i,a+l/2,o,{
      r:.012
    }),n.box(e.wrap,1.1,l+.012,.94,i,a+l/2+.002,o,{
      r:.03
    });
    for(let c of[-1,1])for(let u of[-1,1])n.box(e.card,.05,l*.96,.05,i+c*.535,a+l/2,o+u*.455,{
      r:.004
    });
    n.decal(Ti(n.G,"LOT "+(1e3+Math.floor(r()*8999)),{
      color:"black",font:"sans",distress:.1
    }),.06,i+.2,a+l*.7,o+.474,null,.3)
  }else if(t==="drums"){
    for(let l of[-1,1])for(let c of[-1,1]){
      let u=i+l*.285,f=o+c*.24,h=r()<.3?e.drum2:e.drum;
      n.cyl(h,.225,.225,.86,u,a+.43,f,{
        seg:14,open:!0
      });
      for(let p of[.29,.58])n.cyl(h,.233,.233,.022,u,a+p,f,{
        seg:14,open:!0
      });
      n.cyl(h,.232,.232,.02,u,a+.85,f,{
        seg:14,open:!0
      }),n.cyl(h,.232,.232,.02,u,a+.01,f,{
        seg:14,open:!0
      }),n.add(e.dark,ct(Ar(.44,.44,4),u,a+.845,f,[-Ai/2,0,0])),n.cyl(e.dark,.03,.03,.02,u+.13,a+.855,f,{
        seg:6
      })
    }
    n.add(e.poly,ct(ot(1.04,.03,.002),i,a+.6,o+.468)),n.add(e.poly,ct(ot(1.04,.03,.002),i,a+.6,o-.468))
  }else if(t==="pallets"){
    let l=2+Math.floor(r()*4);
    for(let c=0;
    c<l;
    c++)B_(n,e.wood,i+(r()-.5)*.04,a+c*.146,o+(r()-.5)*.04)
  }
}
function V_(n,e={}){
  let t=new On(n),i=e.seed|0,s=Fl(i+21),o=t.M("paint_blue",{
    vertexColors:!0
  }),r=t.M("paint_orange"),a=t.M("steel_galv"),l={
    wood:t.M("wood_pallet"),card:t.M("cardboard"),tape:t.M("polymer_tan"),poly:t.M("polymer_black"),wrap:t.M("glass_dirty"),drum:t.M("plastic_blue"),drum2:t.M("paint_red"),dark:t.M("steel_dark")
  },c=4.2,u=1.305,f=.5,h=[.04,.04,.05];
  for(let m of[-1,1]){
    for(let v of[-1,1]){
      t.box(o,.09,c,.07,m*u,c/2,v*f,{
        r:.008,col:(y,b)=>{
          let g=.7+.3*H0(0,.5,b);
          return[g,g,g]
        }
      }),t.box(a,.14,.01,.12,m*u,.005,v*f,{
        r:0
      });
      for(let y of[-.05,.05])t.cyl(a,.01,.01,.02,m*u+y,.016,v*f,{
        seg:6
      });
      for(let y=.12;
      y<c-.05;
      y+=.1)for(let b of[-.022,.022])t.add(o,ct(D0(.014,.034),m*u+b,y,v*(f+.0356),[0,v>0?0:Ai,0]),h)
    }
    let x=[.2,1.1,2,2.9,3.8];
    for(let v=0;
    v<x.length;
    v++)t.box(o,.03,.03,2*f-.07,m*u,x[v],0,{
      r:0
    }),v<x.length-1&&t.beam(o,[m*u,x[v],v%2?f-.04:-f+.04],[m*u,x[v+1],v%2?-f+.04:f-.04],.03,.03,{
      r:0
    });
    t.box(t.M("paint_yellow"),.14,.4,.02,m*u,.2,f+.06,{
      r:.006
    })
  }
  let p=[1.45,2.86];
  for(let m of p){
    for(let x of[-1,1]){
      t.box(r,2*u-.09,.12,.05,0,m,x*(f+.01),{
        r:.008
      });
      for(let v of[-1,1])t.box(r,.012,.2,.065,v*(u-.051),m-.02,x*(f+.005),{
        r:0
      })
    }
    for(let x of[-.85,0,.85])t.add(a,ct(ot(.04,.025,2*f),x,m+.045,0));
    for(let x=-.45;
    x<=.451;
    x+=.1)t.add(a,ct(ot(2*u-.1,.005,.005),0,m+.062,x));
    for(let x=-1.2;
    x<=1.201;
    x+=.2)t.add(a,ct(ot(.005,.005,2*f+.04),x,m+.066,0))
  }
  t.decal(Ti(n,"BAY "+String.fromCharCode(65+i%6)+"-"+(10+i%40),{
    color:"black",font:"sans",distress:.1
  }),.07,0,p[0],f+.0365,null,.34),t.decal(Ti(n,"MAX 2000 KG / LEVEL",{
    color:"black",font:"sans",distress:.1
  }),.045,.6,p[1],f+.0365,null,.5);
  let d=["cartons","wrapped","drums","cartons","wrapped","pallets","none"];
  return[0,p[0]+.068,p[1]+.068].forEach((m,x)=>{
    for(let v of[-1,1]){
      let y=d[Math.floor(s()*d.length)];
      x===2&&y==="drums"&&(y="wrapped"),y!=="none"&&Ik(t,l,y,v*.615+(s()-.5)*.03,m,(s()-.5)*.05,s)
    }
  }),$i(t.group(),"shelf_rack",_g("shelf_rack"),[{
    min:[-1.35,0,-.55],max:[1.35,4.2,.55],surface:"metal"
  }])
}
function W_(n,e={}){
  let t=new On(n),i=e.seed|0,s=i*2.3,o=t.M("paint_white",{
    vertexColors:!0
  }),r=t.M("steel_dark"),a=t.M("steel_galv"),l=t.M("paint_grey"),c=t.M("brass"),u=t.M("rubber"),f=t.M("aluminium"),h=(x,v,y)=>{
    let b=(.86+.18*Jn(y*2+s,v*2))*(.62+.38*H0(0,.6,v));
    return[b,b*.985,b*.955]
  };
  t.defCol.set(o,h);
  let p=[.05,.05,.055];
  e.flip||t.push(Co(0,0,0,[0,Ai,0]));
  let d=.13;
  t.box(o,.38,2.3,2.3,-.06,1.15,0,{
    r:.012
  });
  for(let x of[-1,1])t.box(o,.12,2.3,.09,.19,1.15,x*1.105,{
    r:.012
  });
  t.box(o,.12,.09,2.12,.19,2.255,0,{
    r:.012
  }),t.box(o,.12,.1,2.12,.19,.05,0,{
    r:.012
  }),t.box(o,.1,.06,2.12,.18,1.42,0,{
    r:.01
  }),t.box(o,.1,.06,2.12,.18,.9,0,{
    r:.01
  });
  for(let x of[.3,.9,1.5,2.1])for(let v of[-1,1])t.cyl(a,.014,.014,.012,.255,x,v*1.105,{
    seg:6,rot:[0,0,Ai/2]
  });
  for(let x of[-.8,-.3,.3,.8])for(let v of[.05,2.255])t.cyl(a,.014,.014,.012,.255,v,x,{
    seg:6,rot:[0,0,Ai/2]
  });
  for(let x of[-1,1]){
    let v=x*.53,y=1.83;
    t.add(o,ct(Ar(.66,.66,6),d+.004,y,v,[0,Ai/2,0]),p),t.cyl(o,.335,.345,.1,d+.05,y,v,{
      seg:20,open:!0,rot:[0,0,Ai/2]
    }),t.cyl(o,.36,.36,.014,d+.006,y,v,{
      seg:20,open:!0,rot:[0,0,Ai/2]
    });
    for(let b=0;
    b<3;
    b++)t.add(r,ct(ot(.012,.6,.12),d+.04,y,v,[b*Ai/3+x*.4,.5,0]));
    t.cyl(r,.07,.07,.06,d+.05,y,v,{
      seg:10,rot:[0,0,Ai/2]
    });
    for(let b=0;
    b<8;
    b++){
      let g=b*Ai/4;
      t.add(a,ct(ot(.005,.66,.005),d+.098,y,v,[g,0,0]))
    }
    for(let b of[.12,.22,.32])t.cyl(a,b,b,.006,d+.1,y,v,{
      seg:20,open:!0,rot:[0,0,Ai/2]
    })
  }
  t.decal(Ti(n,"KELVAR  MARINE  REFRIGERATION",{
    color:"black",font:"sans",distress:.2
  }),.05,.2505,2.255,0,[0,Ai/2,0],1.2);
  for(let x of[-1,1]){
    t.add(o,ct(D0(.98,.44),d+.004,1.16,x*.53,[0,Ai/2,0]),p);
    for(let v=0;
    v<9;
    v++)t.box(o,.06,.006,.98,d+.035,.965+v*.049,x*.53,{
      r:0,rot:[0,0,-.75]
    });
    t.box(o,.05,.46,.03,d+.03,1.16,x*.53,{
      r:.005
    })
  }
  t.add(o,ct(D0(1,.76),d+.004,.49,-.53,[0,Ai/2,0]),p),t.cyl(r,.15,.15,.46,d+.1,.36,-.58,{
    seg:14,open:!0,rot:[Ai/2,0,0]
  });
  for(let x of[-1,1]){
    let v=Rr(.15,14,6);
    v.scale(1,1,.45),t.add(r,ct(v,d+.1,.36,-.58+x*.23))
  }
  t.box(r,.26,.03,.5,d+.1,.19,-.58,{
    r:.006
  }),t.cyl(f,.07,.07,.4,d+.07,.5,-.17,{
    seg:10
  }),t.tube(c,[[d+.1,.5,-.5],[d+.1,.68,-.5],[d+.08,.78,-.4],[d+.08,.8,-.2],[d+.07,.72,-.17]],.012,{
    seg:6
  }),t.tube(c,[[d+.12,.42,-.36],[d+.14,.6,-.33],[d+.1,.84,-.34],[d+.06,.88,-.6],[d+.03,.88,-.9]],.009,{
    seg:6
  }),t.tube(c,[[d+.1,.36,-.82],[d+.1,.36,-.93],[d+.06,.6,-.96],[d+.04,.86,-.96]],.012,{
    seg:6
  }),t.box(t.M("paint_red"),.04,.05,.05,d+.12,.6,-.33,{
    r:.008
  });
  let m=.55;
  t.box(l,.11,.56,.74,d+.055,.5,m,{
    r:.012
  }),t.box(l,.012,.5,.68,d+.114,.5,m,{
    r:.004
  }),t.add(r,ct(D0(.26,.11),d+.1215,.66,m-.1,[0,Ai/2,0])),t.add(n.mats.emissive(16757850,2.4),ct(D0(.15,.05),d+.122,.665,m-.06,[0,Ai/2,0]),null,!0),t.add(n.mats.emissive(5832570,3),ct(D0(.014,.014),d+.122,.66,m-.2,[0,Ai/2,0]),null,!0);
  for(let x=0;
  x<4;
  x++)for(let v=0;
  v<2;
  v++)t.box(r,.008,.03,.03,d+.122,.5-v*.045,m-.04-x*.045,{
    r:.003
  });
  return t.box(t.M("paint_red"),.03,.09,.03,d+.13,.42,m+.22,{
    r:.006
  }),t.cyl(a,.012,.012,.1,d+.124,.5,m+.325,{
    seg:6
  }),t.decal(Vn(n,"hazard_voltage"),.11,d+.1215,.64,m+.2,[0,Ai/2,0]),t.tube(u,[[d+.06,.78,m+.2],[d+.06,.95,m+.25],[d+.05,1.4,m+.5],[d+.05,1.5,m-0]],.012,{
    seg:5
  }),t.tube(u,[[d+.06,.78,m-.2],[d+.06,.92,m-.3],[d+.05,.93,-.1]],.01,{
    seg:5
  }),t.cyl(a,.022,.022,.04,d+.06,.2,m+.2,{
    seg:8
  }),t.tube(u,[[d+.06,.2,m+.2],[d+.08,.12,m+.1],[d+.1,.16,m-.15],[d+.1,.2,m-.3],[d+.1,.13,m-.36],[d+.09,.12,m-.1],[d+.09,.14,m+.05]],.016,{
    seg:6
  }),t.box(t.M("paint_blue"),.07,.07,.12,d+.09,.14,m+.1,{
    r:.015
  }),t.decal(Vn(n,"grime_streak"),.8,.2512,.5,-1.105,[0,Ai/2,0],.08),e.flip||t.pop(),$i(t.group(),"reefer_unit",_g("reefer_unit"),[{
    min:[-.25,0,-1.15],max:[.25,2.3,1.15],surface:"metal"
  }])
}
var is=Math.PI,gv=new Qe(16752680),zk=new Qe(16721940),Dk=new Qe(16767392);
function G_(n,e={}){
  let t=e.seed|0,i=t*1.9,s=e.id||e.label||"ABC"[t%3],o=new On(n),r=new On(n),a=new On(n),l=new On(n),c=o.M("paint_grey",{
    vertexColors:!0
  }),u=o.M("steel_dark"),f=o.M("steel_galv"),h=o.M("aluminium"),p=o.M("rubber"),d=o.M("concrete",{
    vertexColors:!0
  }),m=(ce,P,D)=>{
    let B=(.88+.2*Jn(ce*3+i,P*3+D*2))*(.6+.4*H0(.16,.7,P));
    return[B,B,B*.98]
  };
  o.defCol.set(c,m),r.defCol.set(c,(ce,P,D)=>{
    let B=.9+.14*Jn(ce*4+i,P*3);
    return[B,B,B]
  });
  let x=[.035,.035,.04],v={
    em:!0
  };
  o.box(d,1.36,.16,.96,0,.08,0,{
    r:.025,col:(ce,P,D)=>{
      let B=.6+.38*H0(0,.15,P)+.1*Jn(ce*5,D*5);
      return[B,B,B*.97]
    }
  }),o.decal(Vn(n,"caution_stripes"),.1,0,.085,.4815,null,1.2);
  for(let ce of[-1,1])for(let P of[-1,1])o.cyl(f,.016,.016,.03,ce*.44,.185,P*.36,{
    seg:6
  }),o.box(f,.1,.012,.1,ce*.44,.166,P*.36,{
    r:0
  });
  let y=-.5,b=.5,g=.18,E=1.62,M=-.3,_=.3,T=.025,w=(g+E)/2,S=E-g;
  o.box(c,1,S,T,0,w,M+T/2,{
    r:.006
  });
  for(let ce of[-1,1])o.box(c,T,S,.6,ce*(.5-T/2),w,0,{
    r:.006
  });
  o.box(c,1,T,.6,0,g+T/2,0,{
    r:.006
  }),o.box(c,1,T,.6,0,E-T/2,0,{
    r:.006
  }),o.box(c,T,S,.58,0,w,0,{
    r:.004
  }),o.box(c,1,.12,T,0,E-.06,_-T/2,{
    r:.006
  }),o.box(c,1,.07,T,0,g+.035,_-T/2,{
    r:.006
  }),o.box(u,1.04,.04,.64,0,g-.01,0,{
    r:.008
  }),o.box(c,1.12,.05,.74,0,E+.025,.01,{
    r:.012
  });
  for(let ce of[-1,1])o.tube(f,[[ce*.4-.04,E+.05,.2],[ce*.4-.03,E+.1,.2],[ce*.4+.03,E+.1,.2],[ce*.4+.04,E+.05,.2]],.008,{
    seg:5
  });
  let R=(ce,P,D)=>[.16,.16,.17];
  o.add(c,ct(D0(.45,S-.06),-.25,w,M+T+.002),R),o.add(c,ct(D0(.55,S-.06),y+T+.002,w,0,[0,is/2,0]),R),o.add(c,ct(D0(.55,S-.06),-T/2-.002,w,0,[0,-is/2,0]),R);
  for(let ce=0;
  ce<5;
  ce++){
    let P=.42+ce*.22;
    o.box(u,.42,.17,.4,-.25,P,-.05,{
      r:.008
    }),o.box(h,.4,.02,.012,-.25,P+.06,.152,{
      r:0
    });
    for(let D=0;
    D<4;
    D++)a.add(v,ct(D0(.012,.012),-.41+D*.035,P-.04,.1512));
    for(let D=0;
    D<3;
    D++)o.add(u,ct(Ar(.03,.022,2),-.2+D*.06,P-.03,.1512),x)
  }
  let z=[p,p,p];
  for(let ce=0;
  ce<4;
  ce++)o.tube(z[ce%3],[[-.2+ce%3*.06,.39+ce*.22,.15],[-.14+ce%3*.05,.36+ce*.22,.24],[-.07,.55+ce*.22,.22],[-.2+(ce+1)%3*.06,.61+ce*.22,.15]],.007,{
    seg:5
  });
  let I=.474,L=1.3,U=.9,k=(ce,P,D)=>{
    let B=P+I/2,X=0;
    ce.box(c,I,L,.024,B,U,X,{
      r:.006
    }),ce.box(c,I-.07,L-.07,.006,B,U,X+.013,{
      r:.003
    });
    for(let he of[U+.36,U-.4]){
      ce.add(c,ct(D0(I-.14,.3),B,he,X+.0165),x);
      for(let V=0;
      V<7;
      V++)ce.box(c,I-.13,.034,.005,B,he-.125+V*.042,X+.027,{
        r:0,rot:[.75,0,0]
      });
      ce.box(c,.02,.31,.02,B-(I-.13)/2,he,X+.022,{
        r:.003
      }),ce.box(c,.02,.31,.02,B+(I-.13)/2,he,X+.022,{
        r:.003
      })
    }
    let re=D?P+.07:P+I-.07;
    ce.box(u,.045,.2,.02,re,U-.02,X+.026,{
      r:.006
    }),ce.box(f,.028,.13,.018,re,U+0,X+.042,{
      r:.006
    }),ce.cyl(f,.012,.012,.012,re,U-.09,X+.04,{
      seg:8,rot:[is/2,0,0]
    });
    let Y=D?P+I:P;
    for(let he of[U-.5,U,U+.5])ce.cyl(f,.011,.011,.09,Y,he,X+.016,{
      seg:6
    })
  };
  o.push(Co(0,0,_-.004)),k(o,.013,!0),o.decal(Ti(n,"RELAY "+s,{
    color:"yellow",font:"stencil",distress:.15
  }),.12,.013+I/2,U+.02,.018,null,I-.1),o.decal(Ti(n,"HARBORMASTER UPLINK",{
    color:"white",font:"sans",distress:.15
  }),.034,.013+I/2,U-.1,.018,null,I-.1),o.decal(Vn(n,"hazard_voltage"),.13,.013+I/2+.1,U+.14,.018,null),o.pop();
  let C=[-.487,0,_-.004];
  k(r,0,!1),r.decal(Vn(n,"hazard_general"),.13,I/2,U+.1,.018,null),r.box(c,I-.1,.03,.014,I/2,U+.55,-.018,{
    r:.003
  }),r.box(c,I-.1,.03,.014,I/2,U-.55,-.018,{
    r:.003
  }),r.box(c,.03,1.1,.014,.07,U,-.018,{
    r:.003
  }),r.box(c,.03,1.1,.014,I-.07,U,-.018,{
    r:.003
  }),r.box(u,.24,.3,.02,I/2,U-.05,-.02,{
    r:.004
  }),r.add(Ti(n,"WIRING DIAGRAM  SLT-R4",{
    color:"white",font:"sans",distress:.1
  }).material,ct(D0(.2,.03),I/2,U+.03,-.0305,[0,is,0]),null,!0);
  for(let ce of[U+.36,U-.4])r.add(c,ct(D0(I-.14,.3),I/2,ce,-.0125,[0,is,0]),x);
  r.decal(Ti(n,"ISOLATE BEFORE SERVICE",{
    color:"white",font:"sans",distress:.15
  }),.03,I/2,U-.03,.018,null,I-.1);
  for(let ce of[-1,1]){
    o.box(h,.012,.98,.5,ce*.506,1.06,0,{
      r:.003
    });
    for(let P=-6;
    P<=6;
    P++)o.add(h,ct(ot(.06,.94,.007),ce*.54,1.06,P*.038));
    o.box(c,.075,.03,.52,ce*.54,1.56,0,{
      r:.006
    })
  }
  for(let ce=0;
  ce<3;
  ce++){
    let P=-.17+ce*.17,D=.44-ce*.02,B=.86+ce*.07;
    o.tube(p,[[.5,D,P],[.6,D,P],[.72+ce*.04,D-.06,P],[B-.02,.16,P+.02],[B,-.03,P+.02]],.04,{
      seg:8,tension:.4
    }),o.cyl(f,.055,.055,.05,.515,D,P,{
      seg:8,flat:!0,rot:[0,0,is/2]
    }),o.cyl(f,.06,.066,.03,B,.015,P+.02,{
      seg:8
    })
  }
  o.tube(p,[[-.3,.35,M],[-.3,.33,M-.1],[-.34,.2,M-.2],[-.5,.165,M-.3],[-.9,.02,M-.36],[-1.5,.018,M-.2]],.022,{
    seg:6
  }),o.box(u,.3,.22,.1,.2,.75,M-.05,{
    r:.012
  }),o.tube(p,[[.2,.86,M-.06],[.2,1.2,M-.04],[-.1,1.55,M-.03],[-.3,1.66,-.16]],.012,{
    seg:5
  });
  let A=-.3,F=-.14,H=E+.05,N=2.5,Z=[0,1,2].map(ce=>[A+Math.cos(ce*2.094+.52)*.085,F+Math.sin(ce*2.094+.52)*.085]);
  o.box(f,.24,.012,.24,A,H+.006,F,{
    r:0
  });
  for(let ce=0;
  ce<3;
  ce++){
    let P=Z[ce],D=Z[(ce+1)%3];
    o.bar(f,[P[0],H,P[1]],[P[0],N,P[1]],.011,{
      seg:6
    });
    let B=5,X=(N-H)/B;
    for(let re=0;
    re<B;
    re++)o.bar(f,[P[0],H+re*X,P[1]],[D[0],H+(re+1)*X,D[1]],.005,{
      seg:4
    }),o.bar(f,[P[0],H+(re+1)*X,P[1]],[D[0],H+(re+1)*X,D[1]],.005,{
      seg:4
    })
  }
  o.cyl(f,.11,.11,.014,A,N+.007,F,{
    seg:10
  }),o.cyl(u,.05,.06,.1,A,N+.06,F,{
    seg:10
  });
  let Q=(ce,P,D)=>{
    o.cyl(u,.016,.02,.07,ce,E+.085,P,{
      seg:8
    }),o.cyl(f,.011,.011,.06,ce,E+.15,P,{
      seg:6
    }),o.bar(u,[ce,E+.17,P],[ce+.02,D,P-.015],.005,{
      r2:.0018,seg:5,caps:!0
    })
  };
  Q(.4,-.24,3.15),Q(.26,-.24,2.72),o.cyl(u,.03,.03,.26,.42,E+.18,.18,{
    seg:8
  }),o.add(u,ct(Rr(.03,8,4,is*2,0,is/2),.42,E+.31,.18));
  let W=vg([[0,0],[.06,.006],[.12,.024],[.18,.054],[.215,.078],[.222,.078],[.185,.05],[.12,.016],[.06,-.003],[0,-.01]],18);
  W.computeVertexNormals(),l.add(h,ct(W,0,.3,.02,[is/2-.12,0,0])),l.cyl(h,.022,.03,.2,0,.1,0,{
    seg:8
  }),l.box(h,.07,.1,.06,0,.26,-.02,{
    r:.01
  });
  for(let ce of[.5,2.6,4.7])l.bar(h,[Math.cos(ce)*.2,.3+Math.sin(ce)*.2,.09],[0,.325,.25],.0045,{
    seg:4
  });
  l.cyl(h,.022,.016,.05,0,.325,.25,{
    seg:8,rot:[is/2,0,0]
  });
  let J=[A,N+.11,F];
  o.box(u,.9,.07,.03,0,E-.06,_+.012,{
    r:.008
  }),a.add(v,ct(D0(.84,.036),0,E-.06,_+.0275));
  for(let ce=1;
  ce<6;
  ce++)o.add(u,ct(ot(.008,.05,.006),-.42+ce*.14,E-.06,_+.028));
  o.box(u,.6,.06,.03,0,E-.06,M-.012,{
    r:.008
  }),a.add(v,ct(D0(.54,.03),0,E-.06,M-.0275,[0,is,0]));
  for(let ce of[-1,1])o.box(u,.03,1.2,.03,ce*.5,.86,_,{
    r:.008,rot:[0,is/4,0]
  }),a.add(v,ct(D0(.014,1.14),ce*.5,.86,_+.0215,[0,ce*is/4,0]).translate(ce*.0152,0,0)),a.add(v,ct(D0(.014,.9),ce*.5715,1.06,.262,[0,ce*is/2,0]));
  for(let ce of[-1,1])o.box(u,.03,.06,.46,ce*.587,E-.01,0,{
    r:.008
  }),a.add(v,ct(D0(.4,.032),ce*.6025,E-.01,0,[0,ce*is/2,0]));
  o.cyl(u,.028,.028,.02,A+.2,E+.06,F,{
    seg:8
  }),o.bar(f,[A+.2,E+.06,F],[A+.2,2.64,F],.009,{
    seg:6
  }),a.add(v,ct(vt(.045,.045,.1,10),A+.2,2.69,F)),o.cyl(u,.05,.05,.014,A+.2,2.747,F,{
    seg:10
  }),o.cyl(u,.05,.05,.014,A+.2,2.633,F,{
    seg:10
  }),o.decal(Vn(n,"rust_run"),.5,.5135,.3,.2,[0,is/2,0],.14),o.decal(Vn(n,"grime_streak"),.6,-.2,1.2,M-.001,[0,is,0],.2);
  let G=o.group(),te=new At;
  te.userData.noMerge=!0,te.name="relay_dynamic",G.add(te);
  let oe=n.mats.emissive(16752680,4);
  oe=oe.clone();
  let ee=new ht(Jr(a.buckets.get(v).geos),oe);
  ee.userData.noMerge=!0,te.add(ee);
  let le=r.group().children.slice();
  for(let ce of le)ce.position.set(C[0],C[1],C[2]),ce.userData.noMerge=!0,te.add(ce);
  let xe=l.group().children.slice();
  for(let ce of xe)ce.position.set(J[0],J[1],J[2]),ce.userData.noMerge=!0,te.add(ce);
  let j=new Qe,O=(ce,P)=>{
    if(oe.userData&&typeof oe.userData.setEmissive=="function"){
      oe.userData.setEmissive(ce,P);
      return
    }
    oe.emissive&&oe.emissive.isColor&&oe.isMeshStandardMaterial?(oe.emissive.copy(ce),oe.emissiveIntensity=P):oe.uniforms&&oe.uniforms.color&&oe.uniforms.color.value&&oe.uniforms.color.value.isColor?(oe.uniforms.color.value.copy(ce).multiplyScalar(P),oe.uniforms.intensity&&(oe.uniforms.intensity.value=1)):oe.color&&oe.color.isColor&&oe.color.copy(ce).multiplyScalar(P)
  },q="live",ue=t%7*.9,de=0,$=.7,se=0,fe=0,me=0,ge=G.userData;
  if(ge.state=q,ge.beacon=[A+.2,2.68,F],ge.interact=[0,1,.75],ge.emissiveMaterial=oe,ge.level=0,ge.setState=ce=>{
    ce!=="live"&&ce!=="cutting"&&ce!=="cut"||ce!==q&&(q=ce,ge.state=ce,ce==="cut"&&(de=0,me=1.32,fe=2.5),ce==="live"&&(me=0))
  },ge.update=ce=>{
    ce=Math.min(ce||0,.1),ue+=ce;
    let P=0,D=gv,B=.7;
    if(q==="live")P=5.5+3*Math.sin(ue*2.2);
    else if(q==="cutting"){
      let X=Math.sin(ue*2*is*5.5)>0;
      P=X?9:.5,D=X?Dk:gv,B=2.6+Math.sin(ue*9)*1.5
    }else if(de+=ce,D=zk,B=0,de<.3)P=9;
    else if(de<2.6){
      let X=1-(de-.3)/2.3;
      P=7*X*X*(Math.sin(de*37)*Math.sin(de*13.3)>-.2?1:.08)
    }else P=0;
    if(ge.level=P,O(j.copy(D),P),$+=(B-$)*Math.min(1,ce*(q==="cut"?1.6:3)),Math.abs($)>.001)for(let X of xe)X.rotateY($*ce);
    if(Math.abs(me-se)>1e-4||Math.abs(fe)>.001){
      fe+=(-(se-me)*30-fe*3.2)*ce;
      let X=se+fe*ce;
      X<0&&(X=0,fe=Math.abs(fe)*.3),X>1.9&&(X=1.9,fe=-Math.abs(fe)*.4);
      let re=X-se;
      se=X;
      for(let Y of le)Y.rotateY(-re)
    }
  },e.state==="cut"){
    ge.setState("cut");
    for(let ce=0;
    ce<80;
    ce++)ge.update(.05)
  }else e.state==="cutting"&&ge.setState("cutting"),ge.update(0),q==="live"&&O(j.copy(gv),6);
  return $i(G,"relay_node",Yi.relay_node.slice(0,3),[{
    min:[-.68,0,-.48],max:[.68,.16,.48],surface:"concrete"
  },{
    min:[-.57,.16,-.32],max:[.57,1.67,.33],surface:"metal"
  },{
    min:[-.42,1.67,-.26],max:[-.18,2.5,-.02],surface:"metal",bulletOnly:!0
  }])
}
for(let n of["container20","container40","container40hc"])Si(n,(e,t)=>A_(e,n,t));
Si("jersey_barrier",k_);
Si("light_mast",P_);
Si("fence_panel",I_);
Si("guard_booth",z_);
Si("gate_arm",D_);
Si("bollard_mooring",L_);
Si("bollard_post",F_);
Si("sign_post",N_);
Si("floodlight_stand",U_);
Si("stairs_metal",H_);
Si("catwalk",O_);
Si("shelf_rack",V_);
Si("reefer_unit",W_);
Si("relay_node",G_);
var Vt=Math.PI,gt=Math.PI/2,Di=(n,e,t)=>Math.min(t,Math.max(e,n));
function Nl(n,e,t){
  let i=Math.imul(n,374761393)^Math.imul(e,668265263)^Math.imul(t,2147483647);
  return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296
}
function O0(n,e=0,t=0){
  let i=Math.floor(n),s=Math.floor(e),o=Math.floor(t),r=n-i,a=e-s,l=t-o;
  r=r*r*(3-2*r),a=a*a*(3-2*a),l=l*l*(3-2*l);
  let c=(u,f,h)=>u+(f-u)*h;
  return c(c(c(Nl(i,s,o),Nl(i+1,s,o),r),c(Nl(i,s+1,o),Nl(i+1,s+1,o),r),a),c(c(Nl(i,s,o+1),Nl(i+1,s,o+1),r),c(Nl(i,s+1,o+1),Nl(i+1,s+1,o+1),r),a),l)
}
function s1(n,e,t,i){
  let s=new pt;
  return s.setAttribute("position",new nt(new Float32Array(n),3)),e&&s.setAttribute("normal",new nt(new Float32Array(e),3)),s.setAttribute("uv",new nt(new Float32Array(t),2)),i&&s.setIndex(i),e||s.computeVertexNormals(),s
}
function hs(n,e=16){
  let t=n.length,i=[],s=[],o=[],r=[],a=[],l=[],c=[],u=0,f=0;
  for(let h=0;
  h<t;
  h++){
    let p=0,d=0;
    if(h>0){
      let x=n[h][0]-n[h-1][0],v=n[h][1]-n[h-1][1],y=Math.hypot(x,v);
      y>1e-6&&(p+=x/y,d+=v/y,f+=y)
    }
    if(h<t-1){
      let x=n[h+1][0]-n[h][0],v=n[h+1][1]-n[h][1],y=Math.hypot(x,v);
      y>1e-6&&(p+=x/y,d+=v/y)
    }
    let m=Math.hypot(p,d)||1;
    a.push(d/m),l.push(-p/m),c.push(f),u=Math.max(u,n[h][0])
  }
  for(let h=0;
  h<t;
  h++)for(let p=0;
  p<=e;
  p++){
    let d=p/e*Vt*2,m=Math.cos(d),x=Math.sin(d);
    i.push(n[h][0]*m,n[h][1],n[h][0]*x),s.push(a[h]*m,l[h],a[h]*x),o.push(p/e*Vt*2*u,c[h])
  }
  for(let h=0;
  h<t-1;
  h++)if(!(Math.hypot(n[h+1][0]-n[h][0],n[h+1][1]-n[h][1])<1e-6))for(let p=0;
  p<e;
  p++){
    let d=h*(e+1)+p,m=d+e+1,x=m+1,v=d+1;
    n[h][0]>1e-6&&r.push(d,m,v),n[h+1][0]>1e-6&&r.push(m,x,v)
  }
  return s1(i,s,o,r)
}
function tt(n,e,t,i=.008,s="center"){
  let o=[n/2,e/2,t/2];
  i=Math.min(i,o[0]*.9,o[1]*.9,o[2]*.9);
  let r=[],a=[],l=[],c=[];
  for(let p=0;
  p<8;
  p++)for(let d=0;
  d<3;
  d++){
    let m=[p&1?1:-1,p&2?1:-1,p&4?1:-1],x=[0,1,2].map(v=>m[v]*(o[v]-(v!==d?i:0)));
    r.push(x[0],x[1],x[2]),a.push(d===0?m[0]:0,d===1?m[1]:0,d===2?m[2]:0),d===0?l.push(x[2],x[1]):d===1?l.push(x[0],x[2]):l.push(x[0],x[1])
  }
  let u=(p,d)=>p*3+d,f=(p,d,m,x,v,y)=>{
    let b=r[d*3]-r[p*3],g=r[d*3+1]-r[p*3+1],E=r[d*3+2]-r[p*3+2],M=r[m*3]-r[p*3],_=r[m*3+1]-r[p*3+1],T=r[m*3+2]-r[p*3+2];
    (g*T-E*_)*x+(E*M-b*T)*v+(b*_-g*M)*y>=0?c.push(p,d,m):c.push(p,m,d)
  };
  for(let p=0;
  p<3;
  p++){
    let d=(p+1)%3,m=(p+2)%3;
    for(let x of[0,1]){
      let v=[[0,0],[1,0],[1,1],[0,1]].map(([b,g])=>x<<p|b<<d|g<<m),y=[0,0,0];
      y[p]=x?1:-1,f(u(v[0],p),u(v[1],p),u(v[2],p),...y),f(u(v[0],p),u(v[2],p),u(v[3],p),...y)
    }
    for(let x of[0,1])for(let v of[0,1]){
      let y=x<<d|v<<m,b=y|1<<p,g=[0,0,0];
      g[d]=x?1:-1,g[m]=v?1:-1,f(u(y,d),u(b,d),u(b,m),...g),f(u(y,d),u(b,m),u(y,m),...g)
    }
  }
  for(let p=0;
  p<8;
  p++)f(u(p,0),u(p,1),u(p,2),p&1?1:-1,p&2?1:-1,p&4?1:-1);
  let h=s1(r,a,l,c);
  return s==="bottom"&&h.translate(0,e/2,0),h
}
function uo(n,e,t,i=.03,s=3,o=3,r=3,a="center"){
  let l=new R0(n,e,t,s,o,r),c=l.attributes.position,u=l.attributes.normal,f=l.attributes.uv,h=n/2,p=e/2,d=t/2;
  i=Math.min(i,h*.95,p*.95,d*.95);
  let m=(v,y,b)=>{
    if(Math.abs(v)>y-1e-6||b<3)return v;
    let g=2*y/b;
    return v*(y-i)/(y-g)
  },x=new K;
  for(let v=0;
  v<c.count;
  v++){
    let y=m(c.getX(v),h,s),b=m(c.getY(v),p,o),g=m(c.getZ(v),d,r),E=Di(y,-(h-i),h-i),M=Di(b,-(p-i),p-i),_=Di(g,-(d-i),d-i);
    x.set(y-E,b-M,g-_),(Math.abs(y)>h-1e-5?1:0)+(Math.abs(b)>p-1e-5?1:0)+(Math.abs(g)>d-1e-5?1:0)>=2&&x.lengthSq()>1e-12&&(x.normalize(),y=E+x.x*i,b=M+x.y*i,g=_+x.z*i,u.setXYZ(v,x.x,x.y,x.z)),c.setXYZ(v,y,b,g);
    let w=Math.abs(u.getX(v)),S=Math.abs(u.getY(v)),R=Math.abs(u.getZ(v));
    w>=S&&w>=R?f.setXY(v,g,b):S>=w&&S>=R?f.setXY(v,y,g):f.setXY(v,y,b)
  }
  return a==="bottom"&&l.translate(0,e/2,0),l
}
function fo(n,e){
  let t=n.attributes.position,i=new K;
  for(let s=0;
  s<t.count;
  s++)i.fromBufferAttribute(t,s),e(i,s),t.setXYZ(s,i.x,i.y,i.z);
  return n
}
function Cr(n){
  let e=n.attributes.position,t=n.index,i=e.count,s=new Map,o=h=>Math.round(e.getX(h)*2e3)+","+Math.round(e.getY(h)*2e3)+","+Math.round(e.getZ(h)*2e3),r=new Array(i);
  for(let h=0;
  h<i;
  h++)r[h]=o(h);
  let a=new K,l=new K,c=new K,u=t?t.count:i;
  for(let h=0;
  h<u;
  h+=3){
    let p=t?t.getX(h):h,d=t?t.getX(h+1):h+1,m=t?t.getX(h+2):h+2;
    a.fromBufferAttribute(e,p),l.fromBufferAttribute(e,d),c.fromBufferAttribute(e,m),l.sub(a),c.sub(a),l.cross(c);
    for(let x of[p,d,m]){
      let v=s.get(r[x]);
      v||(v=[0,0,0],s.set(r[x],v)),v[0]+=l.x,v[1]+=l.y,v[2]+=l.z
    }
  }
  let f=new Float32Array(i*3);
  for(let h=0;
  h<i;
  h++){
    let p=s.get(r[h])||[0,1,0],d=Math.hypot(p[0],p[1],p[2])||1;
    f[h*3]=p[0]/d,f[h*3+1]=p[1]/d,f[h*3+2]=p[2]/d
  }
  return n.setAttribute("normal",new nt(f,3)),n
}
function Eg(n){
  if(n.index){
    let t=n.index.array;
    for(let i=0;
    i<t.length;
    i+=3){
      let s=t[i+1];
      t[i+1]=t[i+2],t[i+2]=s
    }
  }else for(let t of Object.keys(n.attributes)){
    let i=n.attributes[t],s=i.itemSize,o=i.array;
    for(let r=0;
    r<i.count;
    r+=3)for(let a=0;
    a<s;
    a++){
      let l=o[(r+1)*s+a];
      o[(r+1)*s+a]=o[(r+2)*s+a],o[(r+2)*s+a]=l
    }
  }
  let e=n.attributes.normal.array;
  for(let t=0;
  t<e.length;
  t++)e[t]=-e[t];
  return n
}