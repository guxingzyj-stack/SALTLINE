var ib={};
ar(ib,{
  TUNE:()=>Bi,create:()=>W5,showcase:()=>KD
});
var Oh=class{
  constructor(){
    this.bones=[],this.index={},this.slots={},this.order=[]
  }
  bone(e,t,i=0,s=0,o=0){
    let r=t?this.bones[this.index[t]]:null;
    if(t&&!r)throw new Error("rig: unknown parent bone "+t);
    let a={
      name:e,parent:r?r.i:-1,local:[i,s,o],world:[i+(r?r.world[0]:0),s+(r?r.world[1]:0),o+(r?r.world[2]:0)],i:this.bones.length
    };
    return this.index[e]=a.i,this.bones.push(a),a
  }
  add(e,t,i,s=[1,1,1],o=!0){
    let r=this.bones[this.index[t]];
    if(!r)throw new Error("rig: unknown bone "+t);
    let a=i;
    a.attributes.normal||a.computeVertexNormals();
    for(let p of Object.keys(a.attributes))p!=="position"&&p!=="normal"&&p!=="uv"&&a.deleteAttribute(p);
    let l=a.attributes.position.count;
    a.attributes.uv||a.setAttribute("uv",new nt(new Float32Array(l*2),2)),a.translate(r.world[0],r.world[1],r.world[2]);
    let c=new Float32Array(l*3),u=new Uint16Array(l*4),f=new Float32Array(l*4),h=a.attributes.normal;
    for(let p=0;
    p<l;
    p++){
      let d=o?.74+.26*(h.getY(p)*.5+.5):1;
      c[p*3]=s[0]*d,c[p*3+1]=s[1]*d,c[p*3+2]=s[2]*d,u[p*4]=r.i,f[p*4]=1
    }
    return a.setAttribute("color",new nt(c,3)),a.setAttribute("skinIndex",new nt(u,4)),a.setAttribute("skinWeight",new nt(f,4)),this.slots[e]||(this.slots[e]=[],this.order.push(e)),this.slots[e].push(a),this
  }
  build(e){
    let t=(e||this.order).filter(o=>this.slots[o]&&this.slots[o].length),i=t.map(o=>{
      let r=this.slots[o],l=r.some(u=>!u.index)?r.map(u=>u.index?u.toNonIndexed():u):r,c=Tr(l,!1);
      return c.index?c.toNonIndexed():c
    }),s=Tr(i,!0);
    return s.computeBoundingSphere(),s.computeBoundingBox(),{
      geometry:s,slots:t,bones:this.bones,tris:s.attributes.position.count/3
    }
  }
};
function z5(n,e,{
  castShadow:t=!0,receiveShadow:i=!0,radius:s=1.5,center:o=[0,.5,0],extra:r=null
}={}){
  let a=n.bones.map(p=>{
    let d=new qr;
    return d.name=p.name,d.position.set(p.local[0],p.local[1],p.local[2]),d
  });
  n.bones.forEach((p,d)=>{
    p.parent>=0&&a[p.parent].add(a[d])
  });
  let l=new At,c=new Gr(n.geometry,n.slots.map(p=>e[p]));
  c.castShadow=t,c.receiveShadow=i,l.add(c),n.bones.forEach((p,d)=>{
    p.parent<0&&c.add(a[d])
  }),l.updateMatrixWorld(!0);
  let u=new _a(a);
  c.bind(u),c.boundingSphere=new an(new K(o[0],o[1],o[2]),s),c.boundingBox=new B0(new K(o[0]-s,o[1]-s,o[2]-s),new K(o[0]+s,o[1]+s,o[2]+s));
  let f={};
  a.forEach(p=>{
    f[p.name]=p
  });
  let h={
    group:l,mesh:c,bones:f,skeleton:u,extraMesh:null
  };
  if(r){
    let p=new Gr(r.def.geometry,r.def.slots.map(d=>e[d]));
    p.castShadow=!1,p.receiveShadow=!1,p.renderOrder=5,l.add(p),p.updateMatrixWorld(!0),p.bind(u,c.bindMatrix),p.boundingSphere=new an(new K(o[0],o[1],o[2]),r.radius||s),p.boundingBox=new B0().setFromCenterAndSize(p.boundingSphere.center,new K(1,1,1).multiplyScalar(2*(r.radius||s))),h.extraMesh=p
  }
  return h
}
function US(n,e,t,i,s,o,r,a){
  let l=e*e+t*t,c=Math.sqrt(Math.max(l-o*o,1e-6));
  n.abd=Math.atan2(t,e)-Math.atan2(-c,s*o),n.abd>Math.PI?n.abd-=2*Math.PI:n.abd<-Math.PI&&(n.abd+=2*Math.PI);
  let u=Math.hypot(c,i),f=(r+a)*.995,h=Math.abs(r-a)+.03;
  n.reach=u/(r+a),u>f?u=f:u<h&&(u=h);
  let p=Math.atan2(i,c),d=(r*r+u*u-a*a)/(2*r*u),m=(r*r+a*a-u*u)/(2*r*a),x=Math.acos(d<-1?-1:d>1?1:d),v=Math.acos(m<-1?-1:m>1?1:m);
  return n.hip=x-p,n.knee=-(Math.PI-v),n
}
var Bs=[1.15,1.15,1.15],F5=[.95,.96,.97],Hs=[1,.34,.08],oc=[.1,.11,.12],rl=[.035,.035,.038],V1=[1,.7,.07],Os=[1,1,1],Bn=[2.4,2.5,2.6],k0=[.45,.46,.48],HD=[9,9,9.6],OD=[5.5,4,1.6],al=Math.PI/2,Tt=(n,e,t,i=.008)=>Ei(n,e,t,i),Xe=(n,e,t,i,s=0,o=0,r=0,a=1)=>th(n,{
  p:[e,t,i],r:[s,o,r],s:a
}),Ms=(n,e,t,i=12)=>vt(n,e,t,i),Uo=(n,e,t,i=12)=>th(vt(n,e,t,i),{
  r:[0,0,-al]
}),ki=(n,e,t,i=12)=>th(vt(n,e,t,i),{
  r:[al,0,0]
}),D5=new K,L5=new K,BS=new St,VD=new K(0,1,0),HS=new Je,WD=new K(1,1,1);
function Vh(n,e,t,i=t,s=8){
  D5.set(n[0],n[1],n[2]),L5.set(e[0],e[1],e[2]);
  let o=D5.distanceTo(L5),r=vt(i,t,o,s);
  return BS.setFromUnitVectors(VD,L5.clone().sub(D5).normalize()),HS.compose(D5.clone().add(L5).multiplyScalar(.5),BS,WD),r.applyMatrix4(HS),r
}
var ua=(n,e=14,t=10,i=1,s=1,o=1)=>{
  let r=new Gi(n,e,t);
  return r.scale(i,s,o),r
},OS=(n,e,t)=>Xe(Uo(.0075,.0075,.006,6),n,e,t),jy=(n,e,t)=>Xe(Ms(.0075,.0075,.006,6),n,e,t),GD=(n,e,t)=>Xe(ki(.0075,.0075,.006,6),n,e,t),Ky={
  stand:.72,L1:.4,L2:.42,l0:.075,hipX:.165,hipY:-.01,hipZ:.4,footX:.275,footZ:[.37,.37,-.42,-.42],legs:["FL","FR","RL","RR"],side:[1,-1,1,-1],fore:[1,1,-1,-1],muzzle:[0,0,.43],eye:[0,0,.14],footR:.046
};