function vv(n,e){
  let t=n.groups[e];
  if(!t)return n;
  let i=Array.from(n.index.array);
  i.splice(t.start,t.count),n.setIndex(i);
  for(let s of n.groups)s.start>t.start&&(s.start-=t.count);
  return t.count=0,n
}
var q_=new St,Lk=new K(0,1,0),wg=new K,X_=new Je;
function V0(n,e,t=.02,i=6,s=!1,o=t){
  wg.set(e[0]-n[0],e[1]-n[1],e[2]-n[2]);
  let r=wg.length();
  wg.normalize();
  let a=vt(o,t,r,i,!s);
  return q_.setFromUnitVectors(Lk,wg),X_.compose(new K((n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2),q_,new K(1,1,1)),a.applyMatrix4(X_),a
}
function ko(n,e,{
  soft:t=.6,caps:i=!0
}={}){
  let s=n.length,o=[],r=[],a=[],l=[],c=e/2,u=[],f=0,h=[0];
  for(let d=0;
  d<s;
  d++){
    let m=n[d],x=n[(d+1)%s],v=x[0]-m[0],y=x[1]-m[1],b=Math.hypot(v,y)||1;
    u.push([y/b,-v/b]),f+=b,h.push(f)
  }
  let p=(d,m)=>{
    let x=u[d],v=u[(m+s)%s];
    if(x[0]*v[0]+x[1]*v[1]>Math.cos(t)){
      let y=x[0]+v[0],b=x[1]+v[1],g=Math.hypot(y,b)||1;
      return[y/g,b/g]
    }
    return x
  };
  for(let d=0;
  d<s;
  d++){
    let m=n[d],x=n[(d+1)%s],v=p(d,d-1),y=p(d,d+1),b=o.length/3;
    o.push(m[0],m[1],c,m[0],m[1],-c,x[0],x[1],-c,x[0],x[1],c),r.push(v[0],v[1],0,v[0],v[1],0,y[0],y[1],0,y[0],y[1],0),a.push(h[d],c,h[d],-c,h[d+1],-c,h[d+1],c),l.push(b,b+1,b+2,b,b+2,b+3)
  }
  if(i){
    let d=As.triangulateShape(n.map(m=>new We(m[0],m[1])),[]);
    for(let m of[1,-1]){
      let x=o.length/3;
      for(let v of n)o.push(v[0],v[1],m*c),r.push(0,0,m),a.push(v[0],v[1]);
      for(let v of d)m>0?l.push(x+v[0],x+v[1],x+v[2]):l.push(x+v[0],x+v[2],x+v[1])
    }
  }
  return s1(o,r,a,l)
}
function kr(n,e,t=!0){
  let i=n.length,s=[],o=[],r=[],a=0,l=Math.hypot(e[0],e[1],e[2])*2;
  for(let p=0;
  p<i;
  p++)p&&(a+=Math.hypot(n[p][0]-n[p-1][0],n[p][1]-n[p-1][1],n[p][2]-n[p-1][2])),s.push(n[p][0]-e[0],n[p][1]-e[1],n[p][2]-e[2],n[p][0]+e[0],n[p][1]+e[1],n[p][2]+e[2]),o.push(a,0,a,l);
  for(let p=0;
  p<i-1;
  p++){
    let d=p*2;
    r.push(d,d+1,d+3,d,d+3,d+2)
  }
  let c=s1(s,null,o,r);
  if(!t)return c;
  let u=c.clone(),f=u.index.array;
  for(let p=0;
  p<f.length;
  p+=3){
    let d=f[p+1];
    f[p+1]=f[p+2],f[p+2]=d
  }
  let h=u.attributes.normal.array;
  for(let p=0;
  p<h.length;
  p++)h[p]=-h[p];
  return Jr([c,u])
}
function i1(n,e){
  return new w0(n,e)
}
function Fk(n,e,t,i=4){
  let s=[],o=[],r=[],a=[];
  for(let l=0;
  l<=i;
  l++){
    let c=(l/i-.5)*e/n,u=Math.sin(c),f=Math.cos(c);
    s.push(n*u,-t/2,n*f,n*u,t/2,n*f),o.push(u,0,f,u,0,f),r.push(l/i,0,l/i,1)
  }
  for(let l=0;
  l<i;
  l++){
    let c=l*2;
    a.push(c,c+2,c+3,c,c+3,c+1)
  }
  return s1(s,o,r,a)
}
function Ul(n,e,t=6,i=12,s=Vt*2){
  let o=new jn(n,e,t,i,s),r=o.attributes.uv;
  for(let a=0;
  a<r.count;
  a++)r.setXY(a,r.getX(a)*s*n,r.getY(a)*2*Vt*e);
  return o
}
function J_(n,e=8,t=6){
  let i=new Gi(n,e,t),s=i.attributes.uv;
  for(let o=0;
  o<s.count;
  o++)s.setXY(o,s.getX(o)*2*Vt*n,s.getY(o)*Vt*n);
  return i
}
function Nk(n,e){
  let t=n.attributes.position.count,i=n.attributes.color;
  if(i||(i=new nt(new Float32Array(t*3).fill(1),3),n.setAttribute("color",i)),e===1||e==null)return n;
  let s=i.array;
  if(typeof e=="function"){
    let l=n.attributes.position;
    for(let c=0;
    c<t;
    c++){
      let u=e(l.getX(c),l.getY(c),l.getZ(c));
      typeof u=="number"?(s[c*3]*=u,s[c*3+1]*=u,s[c*3+2]*=u):(s[c*3]*=u[0],s[c*3+1]*=u[1],s[c*3+2]*=u[2])
    }
    return n
  }
  let o=typeof e=="number"?e:e[0],r=typeof e=="number"?e:e[1],a=typeof e=="number"?e:e[2];
  for(let l=0;
  l<t;
  l++)s[l*3]*=o,s[l*3+1]*=r,s[l*3+2]*=a;
  return n
}
var Y_={
  red:["paint_red",1],blue:["paint_blue",1],green:["paint_green",1],yellow:["paint_yellow",1],orange:["paint_orange",1],white:["paint_white",1],grey:["paint_grey",1],teal:["paint_teal",1],rust:["steel_rust",1],black:["paint_grey",[.2,.2,.22]],olive:["paint_green",[.75,.8,.45]]
};
function Bl(n,e="blue"){
  return Y_[n]||Y_[e]
}
var EF=new Je,$_=new St,Z_=new _0,j_=new K,xv=new K;
function Uk({
  p:n=[0,0,0],r:e=[0,0,0],s:t=1
}={}){
  return Z_.set(e[0],e[1],e[2]),$_.setFromEuler(Z_),j_.set(n[0],n[1],n[2]),typeof t=="number"?xv.set(t,t,t):xv.set(t[0],t[1],t[2]),new Je().compose(j_,$_,xv)
}
var Wn=class{
  constructor(e,t,i=1){
    this.G=e,this.name=t,this.seed=Math.abs(i|0),this.rng=su((this.seed+1)*7919+t.length*131),this.b=new Map,this.stack=[new Je]
  }
  push(e){
    return this.stack.push(this.stack[this.stack.length-1].clone().multiply(Uk(e))),this
  }
  pop(){
    return this.stack.pop(),this
  }
  mat(e,t){
    return this.G.mats.get(e,{
      vertexColors:!0,...t||{}
    })
  }
  add(e,t,i,s=1,{
    raw:o=!1,cast:r=!0
  }={}){
    let a=typeof e=="string"?this.mat(e):e;
    i&&th(t,i),t.applyMatrix4(this.stack[this.stack.length-1]),o||Nk(t,s);
    let l=a.uuid+(r?"c":"n"),c=this.b.get(l);
    return c||(c={
      mat:a,geos:[],raw:o,cast:r
    },this.b.set(l,c)),c.geos.push(t),this
  }
  decal(e,t,i,s){
    return this.add(e.material,i1(t,s||t/(e.aspect||1)),i,1,{
      raw:!0,cast:!1
    })
  }
  label(e,t,i,s,o){
    let r=this.G.mats.label(e,t),a=Math.min(i,s*(r.aspect||1));
    return this.add(r.material,i1(a,a/(r.aspect||1)),o,1,{
      raw:!0,cast:!1
    })
  }
  cdecal(e,t,i,s,o){
    return this.add(e.material,Fk(t,i,o||i/(e.aspect||1)),s,1,{
      raw:!0,cast:!1
    })
  }
  finish({
    size:e,colliders:t,grime:i=1,surface:s
  }={}){
    let o=new At,r=this.seed*3.71;
    for(const c of this.b.values())for(const u of slPropParts(c)){
      if(!c.raw&&i>0&&u.attributes.color){
        let h=u.attributes.position,p=u.attributes.normal,d=u.attributes.color.array;
        for(let m=0;
        m<h.count;
        m++){
          let x=h.getX(m),v=h.getY(m),y=h.getZ(m),b=p.getY(m),g=O0(x*1.9+r,v*1.9,y*1.9+5.3),E=O0(x*9+2.1,v*9+r,y*9),M=(.82+.18*g)*(.92+.08*E)*(.76+.24*Di(b*.6+.62,0,1)),_=Di(1-v/.2,0,1);
          M*=1-.42*_*_*(.55+.45*E),M=1+(M-1)*i,d[m*3]*=M,d[m*3+1]*=M*(1-.05*_*i),d[m*3+2]*=M*(1-.12*_*i)
        }
      }
      let f=new ht(u,c.mat);
      f.castShadow=c.cast,f.receiveShadow=!0,o.add(f)
    }
    let a=Yi[this.name]||[1,1,1,"","metal"],l=e||[a[0],a[1],a[2]];
    return o.userData.size=l,o.userData.colliders=t||[{
      min:[-l[0]/2,0,-l[2]/2],max:[l[0]/2,l[1],l[2]/2],surface:s||a[4]
    }],o
  }
},K_=new Map;
function o1(n,e){
  let t=K_.get(n);
  return t||(t=e(),K_.set(n,t)),t.clone(!0)
}
var tw=(n,e,t)=>{
  let i=Di((t-n)/(e-n),0,1);
  return i*i*(3-2*i)
};
function Q_(n,e,t=0,i=0){
  let s=new ut.PlaneGeometry(n,e),o=s.attributes.uv,r=s.attributes.position;
  for(let a=0;
  a<o.count;
  a++)o.setXY(a,r.getX(a)+t,r.getY(a)+i);
  return s
}
var Sg={
  pz:[0,0,0],nz:[0,Vt,0],px:[0,gt,0],nx:[0,-gt,0]
};
function Bk(n){
  let t=[[0,.016],[.262,.016],[.262,.016],[.268,.002],[.288,0],[.295,.008],[.295,.022],[.284,.034]];
  for(let i of[.305,.595])t.push([.283,i-.03],[.291,i-.018],[.297,i],[.291,i+.018],[.283,i+.03]);
  return t.push([.284,.866],[.295,.878],[.295,.892],[.288,.9],[.268,.898]),n?t.push([.268,.898],[.272,.888],[.272,.03],[.272,.03],[0,.03]):t.push([.262,.884],[.262,.884],[0,.884]),t
}
function Hk(n,e,t){
  let i=new Wn(n,"barrel",t),s=i.rng,o=22,[r,a]=Bl(e.color,"blue");
  e.lying&&i.push({
    p:[-.45,.297,0],r:[0,0,-gt]
  });
  let l=hs(Bk(!!e.open),o),c=[];
  for(let d=0;
  d<2+t%2;
  d++)c.push([s()*Vt*2,s.range(.12,.78),s.range(.07,.13),s.range(.006,.014)]);
  fo(l,d=>{
    let m=Math.hypot(d.x,d.z);
    if(m<.27)return;
    let x=Math.atan2(d.z,d.x);
    for(let v of c){
      let y=Math.abs(x-v[0])%(Vt*2);
      y>Vt&&(y=Vt*2-y);
      let b=Math.hypot(y*.285,d.y-v[1]);
      if(b<v[2]){
        let g=1-v[3]*(.5+.5*Math.cos(Vt*b/v[2]))/m;
        d.x*=g,d.z*=g
      }
    }
  }),l.computeVertexNormals();
  let u=l.attributes.normal,f=l.attributes.position.count/(o+1);
  for(let d=0;
  d<f;
  d++){
    let m=d*(o+1),x=m+o,v=u.getX(m)+u.getX(x),y=u.getY(m)+u.getY(x),b=u.getZ(m)+u.getZ(x),g=Math.hypot(v,y,b)||1;
    u.setXYZ(m,v/g,y/g,b/g),u.setXYZ(x,v/g,y/g,b/g)
  }
  let h=t*2.37,p=e.color==="rust";
  return i.add(r,l,null,(d,m,x)=>{
    let v=Math.hypot(d,x),y=Math.atan2(x,d);
    if(v<.27){
      let w=m>.5?.62+.3*O0(d*9+h,x*9):.6;
      return[w,w,w]
    }
    let b=Math.pow(O0(y*2.6+h,3.1),2.2),g=m>.6?(.88-m)/.28:m>.31?(.6-m)/.29:(.31-m)/.31,E=1-.55*b*(1-.6*Di(g,0,1)),_=(v>.289?1:0)*(.35+.65*O0(y*7+h,m*20)),T=[E*(1-.25*_),E*(1-.42*_),E*(1-.55*_)];
    return typeof a!="number"&&(T[0]*=a[0],T[1]*=a[1],T[2]*=a[2]),T
  }),e.open||(i.add("steel_galv",vt(.036,.038,.016,8),{
    p:[.17,.891,.02]
  },.8),i.add("steel_galv",vt(.017,.018,.014,8),{
    p:[-.16,.89,-.08]
  },.8)),!p&&t%3!==2&&i.cdecal(n.mats.decal("hazard_flammable"),.2855,.15,{
    p:[0,.455,0],r:[0,.9+t,0]
  }),t%2===0&&i.cdecal(n.mats.label("UN 1202",{
    color:p||e.color==="white"||e.color==="yellow"?"black":"white",font:"stencil",distress:.5
  }),.2855,.2,{
    p:[0,.74,0],r:[0,2.6+t,0]
  }),i.finish(e.lying?{
    size:[.9,.6,.6]
  }:{})
}
function Ag(n,e,{
  broken:t=!1,stamp:i=!0,bevel:s=!1
}={}){
  let o=s?(u,f,h)=>tt(u,f,h,.004):(u,f,h)=>ot(u,f,h),r=()=>{
    let u=e.range(.62,1),f=e.range(.9,1);
    return[u,u*(.93+.07*f),u*(.82+.18*f)]
  },a=(u=.003)=>e.range(-u,u);
  for(let[u,f]of[[-.45,.1],[0,.145],[.45,.1]])n.add("wood_pallet",o(1.2,.022,f),{
    p:[a(),.011,u+a()],r:[0,a(.006),0]
  },r());
  let l=(u,f,h=.012)=>[[-u/2+h,-f/2],[u/2-h,-f/2],[u/2,-f/2+h],[u/2,f/2-h],[u/2-h,f/2],[-u/2+h,f/2],[-u/2,f/2-h],[-u/2,-f/2+h]];
  for(let u of[-.5275,0,.5275])for(let f of[-.45,0,.45])n.add("wood_pallet",ko(l(.145,f===0?.145:.1),.078,{
    caps:!1,soft:0
  }),{
    p:[u+a(),.061,f+a()],r:[-gt,a(.03),0]
  },r().map(h=>h*.8));
  for(let u of[-.5275,0,.5275])n.add("wood_pallet",o(.145,.022,1),{
    p:[u+a(),.111,a()],r:[0,a(.006),0]
  },r());
  if([[-.4275,.145],[-.215,.1],[0,.145],[.215,.1],[.4275,.145]].forEach(([u,f],h)=>{
    t&&h===3||n.add("wood_pallet",o(1.2,.022,f),{
      p:[a(),.133,u+a(.006)],r:[a(.004),a(.008),0]
    },r())
  }),i){
    let u=n.G.mats.label("EUR",{
      color:"black",font:"sans",distress:.6
    });
    n.decal(u,.085,{
      p:[-.5275,.062,.5015]
    }),n.decal(u,.085,{
      p:[.5275,.062,-.5015],r:[0,Vt,0]
    })
  }
}
function Ok(n,e,t){
  let i=new Wn(n,"pallet",t);
  return Ag(i,i.rng,{
    broken:!!e.broken,bevel:!0
  }),i.finish()
}
function Vk(n,e){
  let t=new Wn(n,"pallet_stack",e.seed||0),i=t.rng,s=Di(e.count|0||8,1,12);
  for(let o=0;
  o<s;
  o++){
    let r=o===s-1;
    t.push({
      p:[o?i.range(-.028,.028):0,o*.144,o?i.range(-.022,.022):0],r:[0,i.range(-.035,.035)+(i()<.3?Vt:0)+(r?i.range(-.06,.06):0),0]
    }),Ag(t,i,{
      broken:!r&&i()<.2,stamp:o%3===0,bevel:r
    }),t.pop()
  }
  return t.finish({
    size:[1.2,s*.144,1]
  })
}
function Tg(n,e,t,i,{
  detail:s=!0,label:o="FRAGILE",code:r="B4-117",skids:a=!0
}={}){
  let l=n.rng,c=n.G,u=.022,f=.07,h=a?.07:0,p=t-h,d=h+p/2,m=(R=1)=>{
    let z=l.range(.7,1)*R;
    return[z,z*l.range(.92,1),z*l.range(.82,.95)]
  },x=s?(R,z,I)=>tt(R,z,I,.004):(R,z,I)=>ot(R,z,I);
  if(a)for(let R of[-(e/2-.13),0,e/2-.13])n.add("wood_pallet",tt(.09,h,i-.02,.006),{
    p:[R,h/2,0]
  },m(.6));
  n.add("wood_dark",ot(e-2*u-.012,p-u-.012,i-2*u-.012),{
    p:[0,h+(p-u-.012)/2+.002,0]
  },.25);
  let v=Math.max(3,Math.round(p/.125)),y=p/v;
  for(let R=0;
  R<v;
  R++){
    let z=h+y*(R+.5);
    for(let[I,L,U]of[["pz",e,i/2-u],["nz",e,i/2-u],["px",i,e/2-u],["nx",i,e/2-u]]){
      let k=U-l.range(0,.004),C=I==="pz"?[0,z,k]:I==="nz"?[0,z,-k]:I==="px"?[k,z,0]:[-k,z,0];
      n.add("wood_pallet",Q_(L-.03,y-.005,l()*3,l()*3),{
        p:C,r:Sg[I]
      },m())
    }
  }
  let b=Math.max(3,Math.round(i/.13)),g=(i-.02)/b;
  for(let R=0;
  R<b;
  R++)n.add("wood_pallet",Q_(e-.03,g-.005,l()*3,l()*3),{
    p:[0,t-u-l.range(0,.003),-i/2+.01+g*(R+.5)],r:[-gt,0,0]
  },m());
  let E=Math.atan2(p-2*f,e-2*f),M=Math.hypot(e-2*f,p-2*f);
  for(let R of[1,-1]){
    let z=R*(i/2-u/2);
    n.add("wood_pallet",x(e,f,u),{
      p:[0,h+f/2,z]
    },m(.85)),n.add("wood_pallet",x(e,f,u),{
      p:[0,t-f/2,z]
    },m(.85));
    for(let U of[1,-1])n.add("wood_pallet",x(f,p-2*f,u),{
      p:[U*(e/2-f/2),d,z]
    },m(.85));
    s&&n.add("wood_pallet",tt(M,f*.85,u*.8,.004),{
      p:[0,d,R*(i/2-u*.6)],r:[0,0,R*E]
    },m(.8));
    let I=R*(e/2-u/2),L=i-2*u;
    for(let U of[1,-1])n.add("wood_pallet",x(u,p,f),{
      p:[I,d,U*(L/2-f/2)]
    },m(.85));
    n.add("wood_pallet",x(u,f,L-2*f),{
      p:[I,h+f/2,0]
    },m(.85)),n.add("wood_pallet",x(u,f,L-2*f),{
      p:[I,t-f/2,0]
    },m(.85)),n.add("wood_pallet",x(e,u,f),{
      p:[0,t-u/2,R*(i/2-f/2)]
    },m(.85)),n.add("wood_pallet",x(f,u,i-2*f),{
      p:[R*(e/2-f/2),t-u/2,0]
    },m(.85))
  }
  s&&n.add("wood_pallet",tt(f,u,i-2*f,.004),{
    p:[0,t-u/2,0]
  },m(.85));
  let _=.085,T=()=>{
    let R=l.range(.55,.9);
    return[R,R*.9,R*.8]
  };
  for(let R of[1,-1])for(let z of[1,-1])for(let I of s?[1,0]:[1]){
    let L=I?t-_/2:h+_/2,U=T();
    n.add("steel_galv",ot(_,_,.003),{
      p:[R*(e/2-_/2),L,z*(i/2+.0015)]
    },U),n.add("steel_galv",ot(.003,_,_),{
      p:[R*(e/2+.0015),L,z*(i/2-_/2)]
    },U),I&&n.add("steel_galv",ot(_,.003,_),{
      p:[R*(e/2-_/2),t+.0015,z*(i/2-_/2)]
    },U)
  }
  let w=i/2-u+.003,S=Math.min(.11,p*.15);
  o&&(n.label(o,{
    color:"black",font:"stencil",distress:.25
  },e*.4,S,{
    p:[-e*.2,t-f-S*.95,w]
  }),n.label(o,{
    color:"black",font:"stencil",distress:.25
  },e*.4,S,{
    p:[e*.2,t-f-S*.95,-w],r:[0,Vt,0]
  }),n.decal(c.mats.decal("arrow"),Math.min(.14,p*.2),{
    p:[e*.27,h+f+p*.16,w],r:[0,0,gt]
  })),r&&n.label(r,{
    color:"black",font:"stencil",distress:.3
  },i*.5,S*.9,{
    p:[e/2-u+.003,d+p*.12,0],r:Sg.px
  }),s&&n.decal(c.mats.decal("logo_b"),Math.min(.2,p*.25),{
    p:[-(e/2-u+.003),d-p*.05,0],r:Sg.nx
  })
}
function Wk(n,e){
  let t=new Wn(n,"crate_wood",e.seed||0);
  return Tg(t,1.1,1,.9,{
    label:e.label===void 0?["FRAGILE","THIS SIDE UP","KEEP DRY","MACHINE PARTS"][t.seed%4]:e.label,code:e.code||"B4-"+[117,204,318][t.seed%3]
  }),t.finish()
}
function Gk(n,e){
  let t=new Wn(n,"crate_stack",e.seed||0),i=t.rng;
  Tg(t,1.2,.95,1,{
    label:"HEAVY",code:"SLT 04"+t.seed%2
  });
  let s={
    x:i.range(-.1,.02),z:i.range(-.05,.05),th:(i()<.5?-1:1)*i.range(.1,.16),L:.86,W:.72
  };
  t.push({
    p:[s.x,.95,s.z],r:[0,s.th,0]
  }),Tg(t,s.L,.6,s.W,{
    detail:!1,skids:!1,label:"FRAGILE",code:"B4-204"
  }),t.pop();
  let o={
    x:s.x+i.range(-.05,.05),z:s.z+i.range(-.04,.04),th:i.range(-.12,.12)
  };
  t.push({
    p:[o.x,1.55,o.z],r:[0,o.th,0]
  }),Tg(t,.55,.35,.45,{
    detail:!1,skids:!1,label:"",code:""
  }),t.pop();
  let r=(a,l,c,u,f)=>{
    let h=(a-l.x-f*u*Math.sin(c))/Math.cos(c);
    return l.z-h*Math.sin(c)+f*u*Math.cos(c)
  };
  for(let a of[-.2,.17]){
    let c=[],u=f=>[[a,.09,f*.506],[a,.956,f*.506],[a,1.556,r(a,s,s.th,s.W/2,f)+f*.006],[a,1.906,r(a,o,o.th,.225,f)+f*.006]];
    c.push(...u(1),...u(-1).reverse()),t.add("paint_orange",kr(c,[.02,0,0]),null,[1,.8,.5]),t.add("steel_worn",tt(.06,.09,.025,.006),{
      p:[a,.62,.5+.016]
    },.8),t.add("steel_dark",V0([a-.035,.66,.53],[a+.035,.66,.53],.008,6,!0),null,.8)
  }
  return t.finish()
}
function qk(n,e){
  let t=new Wn(n,"ibc_tote",e.seed||0),i=t.rng,s=()=>i.range(.75,1);
  for(let y of[-.44,0,.44])t.add("steel_galv",ot(1.2,.028,.1),{
    p:[0,.014,y]
  },s());
  for(let y of[-.54,0,.54])for(let b of[-.44,0,.44])t.add("steel_galv",tt(.12,.074,.1,.008),{
    p:[y,.065,b]
  },s()*.85);
  for(let y of[-.48,.48])t.add("steel_galv",tt(1.2,.03,.04,.006),{
    p:[0,.115,y]
  },s());
  for(let y of[-.58,.58])t.add("steel_galv",tt(.04,.03,.92,.006),{
    p:[y,.115,0]
  },s());
  t.add("steel_galv",ot(1.12,.012,.92),{
    p:[0,.124,0]
  },.6);
  let o=1.1,r=.95,a=.9,l=.13+r/2,c=uo(o,r,a,.07,8,6,8);
  fo(c,y=>{
    let b=y.x/(o/2),g=y.y/(r/2),E=y.z/(a/2),M=Math.cos(gt*g)*Math.cos(gt*E),_=Math.cos(gt*b)*Math.cos(gt*E),T=Math.cos(gt*b)*Math.cos(gt*g);
    Math.abs(b)>.9&&(y.x+=Math.sign(b)*(.016*M+.004*Math.abs(Math.sin(y.y*Vt/.22))*M)),Math.abs(E)>.9&&(y.z+=Math.sign(E)*(.016*T+.004*Math.abs(Math.sin(y.y*Vt/.22))*T)),g>.9&&(y.y+=.012*_-.01*Math.max(0,1-Math.hypot(y.x,y.z)/.3))
  }),Cr(c);
  let u=.13+r*i.range(.45,.8),f=t.seed*1.3,h=t.mat("plastic_grey",{
    color:14278096
  });
  t.add(h,c,{
    p:[0,l,0]
  },(y,b,g)=>{
    let E=tw(u-.03,u+.03,b+.02*O0(y*3+f,g*3)),M=.9+.1*O0(y*6,b*6+f,g*6);
    return[M*(.52+.48*E),M*(.6+.4*E),M*(.66+.34*E)]
  }),t.add(h,vt(.12,.125,.03,14),{
    p:[0,.13+r+.005,0]
  },.9),t.add("plastic_red",hs([[.105,0],[.105,.042],[.105,.042],[.09,.05],[0,.05]],14),{
    p:[0,.13+r+.015,0]
  },.9);
  for(let y=0;
  y<8;
  y++){
    let b=y*Vt/4;
    t.add("plastic_red",ot(.012,.04,.02),{
      p:[Math.cos(b)*.108,.13+r+.036,Math.sin(b)*.108],r:[0,-b,0]
    },.8)
  }
  let p=.575,d=.475,m=.13,x=1.1,v=.011;
  for(let y of[.2,.42,.64,.86,x]){
    let b=y===x?.014:v;
    for(let g of[1,-1])t.add("steel_galv",V0([-p,y,g*d],[p,y,g*d],b,5),null,s()),t.add("steel_galv",V0([g*p,y,-d],[g*p,y,d],b,5),null,s())
  }
  for(let y of[1,-1]){
    for(let b=-.46;
    b<=.461;
    b+=.184)t.add("steel_galv",V0([b,m,y*(d-.012)],[b,x,y*(d-.012)],v,5),null,s());
    for(let b=-.36;
    b<=.361;
    b+=.18)t.add("steel_galv",V0([y*(p-.012),m,b],[y*(p-.012),x,b],v,5),null,s());
    t.add("steel_galv",V0([y*.28,x+.01,-d],[y*.28,x+.01,d],.013,5),null,s())
  }
  return t.add("aluminium",tt(.42,.3,.004,.0015),{
    p:[-.1,.72,d+.014]
  },.85),t.label("IBC 1000 L",{
    color:"black",font:"sans",distress:.2
  },.36,.06,{
    p:[-.1,.8,d+.0175]
  }),t.decal(n.mats.decal(["hazard_flammable","hazard_general"][t.seed%2]),.15,{
    p:[-.19,.67,d+.0175]
  }),t.decal(n.mats.decal("numbers_0_9"),.2,{
    p:[0,.66,d+.0175]
  }),t.decal(n.mats.decal("leak_stain"),.3,{
    p:[p+.004,.3,.02],r:Sg.px
  }),t.add("polymer_black",V0([.52,.2,0],[.575,.2,0],.05,10,!0),null,1),t.add("plastic_red",V0([.575,.2,0],[.598,.2,0],.045,10,!0),null,.9),t.add("plastic_red",tt(.02,.022,.13,.005),{
    p:[.55,.262,.02],r:[0,.4,0]
  },.9),t.add("polymer_black",vt(.012,.012,.03,6),{
    p:[.55,.245,0]
  }),t.finish()
}
function ew(n,e,t,i=0){
  let s=[],o=2*n/e;
  for(let r=0;
  r<e;
  r++){
    let a=-n+r*o+.003,l=-n+(r+1)*o-.003,c=[a,(a+l)/2,l],u=[],f=[],h=[],p=[],d=y=>Math.sqrt(Math.max(0,n*n-y*y)),m=t()*2,x=t()*2;
    for(let y of c)u.push(y,-d(y),0,y,d(y),0),f.push(0,0,1,0,0,1),h.push(-d(y)+m,y+x,d(y)+m,y+x);
    p.push(0,2,3,0,3,1,2,4,5,2,5,3);
    let v=new ut.BufferGeometry;
    v.setAttribute("position",new ut.BufferAttribute(new Float32Array(u),3)),v.setAttribute("normal",new ut.BufferAttribute(new Float32Array(f),3)),v.setAttribute("uv",new ut.BufferAttribute(new Float32Array(h),2)),v.setIndex(p),s.push(v)
  }
  return s
}
function Xk(n,e){
  let t=new Wn(n,"cable_reel",e.seed||0),i=t.rng,s=.65,o=s,r=.4,a=.045,l=(y=1)=>{
    let b=i.range(.7,1)*y;
    return[b,b*i.range(.93,1),b*i.range(.85,.97)]
  },c=i.range(-.5,.5);
  t.push({
    p:[0,o,0],r:[0,0,c]
  });
  for(let y of[1,-1]){
    for(let b of ew(s-.004,9,i))t.add("wood_dark",b,{
      p:[0,0,y*(r+i.range(0,.003))],r:[0,y>0?0:Vt,0]
    },l());
    for(let b of ew(s-.004,9,i))t.add("wood_dark",b,{
      p:[0,0,y*(r-a)],r:[0,y>0?Vt:0,gt]
    },l(.8));
    t.add("wood_dark",vt(s,s,a,24,!0),{
      p:[0,0,y*(r-a/2)],r:[gt,0,0]
    },l(.75)),t.add("steel_dark",vt(.105,.105,.008,12),{
      p:[0,0,y*(r+.006)],r:[gt,0,0]
    },.9),t.add("polymer_black",vt(.04,.04,.004,10),{
      p:[0,0,y*(r+.0105)],r:[gt,0,0]
    },.3);
    for(let b=0;
    b<6;
    b++){
      let g=b*Vt/3+.3;
      t.add("steel_galv",vt(.017,.017,.014,6),{
        p:[Math.cos(g)*.3,Math.sin(g)*.3,y*(r+.006)],r:[gt,0,0]
      },i.range(.5,.9))
    }
    t.label(y>0?"NYY-J 4x95 mm2  500 m":"SALTLINE TERMINAL",{
      color:"white",font:"stencil",distress:.45
    },.7,.085,{
      p:[0,.4,y*(r+.006)],r:[0,y>0?0:Vt,0]
    }),y>0&&t.decal(n.mats.decal("arrow"),.2,{
      p:[.36,-.2,r+.006],r:[0,0,-1.2]
    })
  }
  let u=16,f=r-a,h=2*f/u,p=.47,d=[];
  for(let y=0;
  y<=u;
  y++)d.push([p-.017,-f+y*h]),y<u&&d.push([p,-f+(y+.5)*h]);
  let m=t.seed*.7;
  t.add("rubber",hs(d,20),{
    r:[gt,0,0]
  },(y,b,g)=>.7+.5*O0(Math.atan2(b,y)*2+m,g*30)),t.pop();
  let x=.2,v=[];
  for(let y=1.9;
  y>=-.25;
  y-=.36)v.push([Math.cos(y)*(p+.012),o+Math.sin(y)*(p+.012),x+(1.9-y)*.02]);
  v.push([.53,.3,x+.05],[.56,.08,x+.06],[.5,.024,x+.02],[.3,.022,x-.1],[.05,.022,x-.02],[-.2,.022,x+.06],[-.38,.022,x-.05]),t.add("rubber",bn(v,.02,6,!1,.5),null,.9),t.add("brass",V0([-.38,.022,x-.05],[-.41,.022,x-.07],.014,6,!0),null,.9);
  for(let y of[r-a/2,-(r-a/2)])t.add("wood_pallet",ko([[.14,0],[.37,0],[.37,.1]],.1,{
    soft:0
  }),{
    p:[0,0,y]
  },l(.8)),t.add("wood_pallet",ko([[-.37,0],[-.14,0],[-.37,.1]],.1,{
    soft:0
  }),{
    p:[0,0,y]
  },l(.8));
  return t.finish()
}
function yv(n,e,t,i=20){
  let s=n-t,o=Math.min(.011,s*.08),r=[[t,e*.18],[t+s*.45,e*.035],[n-s*.2,e*.02],[n-s*.06,e*.07],[n,e*.17],[n,e*.17],[n,e*.355],[n-o,e*.385],[n,e*.415],[n,e*.585],[n-o,e*.615],[n,e*.645],[n,e*.83],[n,e*.83],[n-s*.06,e*.93],[n-s*.2,e*.98],[t+s*.45,e*.965],[t,e*.82],[t,e*.82],[t,e*.18]],a=hs(r,i),l=a.attributes.uv,c=r.length,u=[0];
  for(let m=1;
  m<c;
  m++)u.push(u[m-1]+Math.hypot(r[m][0]-r[m-1][0],r[m][1]-r[m-1][1]));
  let f=(u[8]+u[9])/2,h=f-u[4],p=u[4]-u[0],d=Math.max(1,Math.round(2*Vt*n/.5))*.5;
  for(let m=0;
  m<c;
  m++){
    let x=m>=c-2?-(h+p):u[m]-f,v=Math.abs(x),y=Math.sign(x)*(v<=h+1e-6?v/h*.126:.126+Math.min(1,(v-h)/p)*.022);
    for(let b=0;
    b<=i;
    b++)l.setXY(m*(i+1)+b,b/i*d,y)
  }
  return a
}
function Yk(n,e){
  let t=new Wn(n,"tire_stack",e.seed||0),i=t.rng,s=Di(e.count|0||4,1,5);
  for(let o=0;
  o<s;
  o++){
    let r=yv(.39,.25,.215,s>4?16:20),a={
      p:[o?i.range(-.022,.022):0,o*.25-(o?.004:0),o?i.range(-.022,.022):0],r:[0,i()*6,0]
    },l=i.range(.75,1),c=o*3.1;
    t.add("tire",r,a,(u,f,h)=>{
      let p=Math.hypot(u-a.p[0],h-a.p[2]);
      return l*(p<.23?.5:.8+.2*O0(Math.atan2(h,u)*3+c,p*30))
    })
  }
  return t.finish({
    size:[.8,s*.25,.8]
  })
}
function $k(n,e,t){
  let i=new Wn(n,"jerry_can",t),[s,o]=Bl(e.color,"olive"),r=uo(.336,.36,.156,.022,3,3,3,"bottom"),a=(v,y)=>y>.3&&v>.04?y-(v-.04)*.5:y;
  fo(r,v=>{
    v.y=a(v.x,v.y),Math.abs(v.z)>.07&&Math.abs(v.x)<.14&&v.y>.04&&v.y<.3&&(v.z*=1.02)
  }),r.computeVertexNormals(),i.add(s,r,null,o),i.add(s,ko([[-.172,0],[.172,0],[.172,.297],[.045,.364],[-.172,.364]],.007,{
    soft:0
  }),null,typeof o=="number"?.8:o.map(v=>v*.8));
  let l=.24,c=.2,u=-.025,f=.165,h=Math.hypot(l,c)-.02,p=Math.atan2(c,l);
  for(let v of[1,-1]){
    let y=v*.079;
    for(let b of[1,-1])i.add(s,tt(l,.016,.007,.003),{
      p:[u,f+b*c/2,y]
    },o);
    for(let b of[1,-1])i.add(s,tt(.016,c,.007,.003),{
      p:[u+b*l/2,f,y]
    },o);
    for(let b of[1,-1])i.add(s,tt(h,.018,.008,.003),{
      p:[u,f,y],r:[0,0,b*p]
    },o)
  }
  for(let v of[-.042,0,.042])i.add(s,bn([[-.135,.35,v],[-.125,.42,v],[-.09,.44,v],[-.02,.44,v],[.01,.42,v],[.02,.35,v]],.0105,5,!1,.5),null,o);
  let d=[.1,.33,0],m=[.42,.9,0],x=v=>[d[0]+m[0]*v,d[1]+m[1]*v,0];
  return i.add(s,V0(x(-.02),x(.07),.03,8,!0),null,o),i.add("steel_dark",V0(x(.07),x(.1),.036,8,!0),null,.9),i.add("steel_galv",tt(.07,.008,.02,.002),{
    p:x(.108),r:[0,0,-.44]
  },.8),i.decal(n.mats.decal("hazard_flammable"),.055,{
    p:[.125,.25,.0795]
  }),i.decal(n.mats.decal("hazard_flammable"),.055,{
    p:[-.125,.25,-.0795],r:[0,Vt,0]
  }),i.finish()
}
function Zk(n,e,t){
  let i=new Wn(n,"traffic_cone",t),s=i.rng,o=t*4.1;
  e.lying&&(i.push({
    p:[-.34,.18,0],r:[0,s()*6,0]
  }),i.push({
    r:[0,0,-gt+.16]
  }));
  let r=f=>.128+(.031-.128)*(f-.05)/(.685-.05);
  i.add("rubber",tt(.36,.03,.36,.008,"bottom"),null,.9);
  let a=(f,h,p)=>{
    let d=O0(Math.atan2(p,f)*3+o,h*14);
    return d>.68?.45:.85+.15*d
  },l=(f,h,p=[],d=[])=>hs([...p,[r(f),f],[r(h),h],...d],16),c=i.mat("plastic_red",{
    color:12734234
  }),u=i.mat("plastic_grey",{
    color:13224386
  });
  return i.add(c,l(.05,.36,[[.165,.03],[.15,.04],[.136,.05]]),null,a),i.add(u,l(.36,.5),null,(f,h,p)=>.85*a(f,h,p)),i.add(c,l(.5,.56),null,a),i.add(u,l(.56,.61),null,(f,h,p)=>.85*a(f,h,p)),i.add(c,l(.61,.685,[],[[.028,.696],[.018,.7],[.018,.7],[0,.7]]),null,a),e.lying&&(i.pop(),i.pop()),i.finish(e.lying?{
    size:[.72,.36,.36]
  }:{})
}
function jk(n,e){
  let t=new Wn(n,"gas_cylinders",e.seed||0),i=t.rng,s=12,o=()=>i.range(.6,.9);
  t.add("diamond_plate",tt(.9,.016,.5,.004,"bottom"),null,.8);
  for(let u of[-.43,.43])t.add("steel_dark",tt(.04,1.14,.04,.005),{
    p:[u,.585,-.225]
  },o()),t.add("steel_dark",tt(.036,.036,.43,.005),{
    p:[u,1.06,-.01]
  },o()),t.add("steel_dark",tt(.036,.036,.43,.005),{
    p:[u,.3,-.01]
  },o()),t.add("steel_dark",tt(.036,.32,.036,.005),{
    p:[u,.16,.19]
  },o()),t.add("steel_galv",Ul(.016,.004,4,8),{
    p:[u-Math.sign(u)*0,1.06,.215],r:[0,gt,0]
  },.8);
  for(let u of[.45,1.06])t.add("steel_dark",tt(.9,.04,.036,.005),{
    p:[0,u,-.225]
  },o());
  t.add("paint_yellow",tt(.3,.2,.004,.001),{
    p:[0,.76,-.245]
  },.9),t.decal(n.mats.decal("hazard_flammable"),.15,{
    p:[0,.76,-.2475],r:[0,Vt,0]
  });
  let r=[["paint_red",1],["paint_white",1],["paint_blue",1],["paint_yellow",1],["paint_grey",.5]],a=[["paint_grey",.75],["paint_grey",.55],["paint_red",[.55,.4,.4]],["paint_blue",.8]];
  for(let u=0;
  u<3;
  u++){
    let f=(u-1)*.272,h=1-i.range(0,.05),p=.115,d=r[(t.seed+u*2)%r.length],m=a[(t.seed+u)%a.length],x=u*5.3+t.seed,v=i()*6;
    t.push({
      p:[f,.016,.015+i.range(-.01,.01)],r:[0,v,0],s:[1,h,1]
    }),t.add(m[0],hs([[0,.012],[.095,.012],[.095,.012],[.1,0],[.111,0],[p,.008],[p,.4],[p,.8],[p,1.22]],s),null,(y,b,g)=>{
      let E=O0(Math.atan2(g,y)*3+x,b*5),M=E>.7?.55:1,_=typeof m[1]=="number"?[m[1],m[1],m[1]]:m[1];
      return[_[0]*M,_[1]*M*(E>.7?.85:1),_[2]*M*(E>.7?.7:1)]
    }),t.add(d[0],hs([[p,1.22],[.111,1.285],[.098,1.34],[.075,1.385],[.052,1.41],[.04,1.42]],s),null,d[1]),t.add("steel_dark",hs([[.04,1.42],[.057,1.42],[.057,1.42],[.057,1.448],[.057,1.448],[.05,1.452],[.053,1.53],[.046,1.565],[.026,1.585],[0,1.588]],s),null,.8);
    for(let y of[0,Vt])t.add("polymer_black",vt(.016,.016,.004,6),{
      p:[Math.cos(y)*.052,1.5,Math.sin(y)*.052],r:[0,-y,gt]
    },.2);
    u!==1&&t.cdecal(n.mats.decal(u?"hazard_general":"hazard_flammable"),p+.0015,.1,{
      p:[0,1.08,0],r:[0,i.range(-.5,.5)-v,0]
    }),t.cdecal(n.mats.label(["ACETYLENE","OXYGEN","ARGON","PROPANE"][(t.seed+u)%4],{
      color:"white",font:"stencil",distress:.4
    }),p+.0015,.2,{
      p:[0,.86,0],r:[0,i.range(-.4,.4)-v,0]
    }),t.pop()
  }
  let l=19,c=u=>{
    let f=.215;
    for(let h=-1;
    h<=1;
    h++){
      let p=u-h*.272;
      Math.abs(p)<.115&&(f=Math.max(f,.015+Math.sqrt(.123*.123-p*p)+0))
    }
    return Math.max(f,.1)
  };
  for(let u=0;
  u<l;
  u++){
    let f=u/(l-1),h=-.425+.85*f,p=Math.max(c(h),c(h-.03),c(h+.03))+.004,d=1.05-.035*Math.sin(Vt*(f*3%1))-.01;
    t.add("steel_galv",Ul(.017,.0045,3,6),{
      p:[h,d,p],r:[u%2?gt:.15,0,0],s:[1.35,1,1]
    },i.range(.6,.95))
  }
  return t.finish()
}
function Kk(n,e){
  let t=new Wn(n,"pipe_stack",e.seed||0),i=t.rng,s=.1365,o=.012,r=.08,a=14,l=(f=1)=>{
    let h=i.range(.6,.95)*f;
    return[h,h*.95,h*.86]
  };
  for(let f of[-2.2,0,2.2]){
    t.add("wood_dark",tt(.11,r,1.2,.008),{
      p:[f+i.range(-.1,.1),r/2,0],r:[0,i.range(-.03,.03),0]
    },l());
    for(let h of[1,-1])t.add("wood_pallet",ko(h>0?[[0,0],[.158,0],[.158,.1]]:[[-.158,0],[0,0],[-.158,.1]],.1,{
      soft:0
    }),{
      p:[f,r,h*.44],r:[0,-gt,0]
    },l(.9))
  }
  let c=[4,3,2],u=2*s*Math.sin(Vt/3);
  c.forEach((f,h)=>{
    for(let p=0;
    p<f;
    p++){
      let d=(p-(f-1)/2)*2*s,m=r+s+h*u,x=i.range(5.78,5.92),v=i.range(-3,3-x)*.999+0,y=Math.max(-3,Math.min(3-x,v))+x/2,b=i()<.7?"steel_rust":"steel_dark",g=i()*50,E=i.range(.75,1),M=new ut.CylinderGeometry(s,s,x,a,4,!0);
      {
        let w=M.attributes.uv,S=M.attributes.position;
        for(let R=0;
        R<w.count;
        R++)w.setXY(R,w.getX(R)*2*Vt*s,S.getY(R))
      }
      let _={
        p:[y,m,d],r:[i()*6,0,gt]
      };
      t.add(b,M,_,(w,S,R)=>E*(.75+.35*O0(w*1.3+g,R*9,S*9)));
      let T=Eg(vt(s-o,s-o,x-.002,a,!0));
      t.add("steel_rust",T,_,w=>.16+.5*tw(x/2+Math.abs(y)-.9,x/2+Math.abs(y)+.2,Math.abs(w-y)+Math.abs(y)));
      for(let w of[1,-1])t.add(b,hs(w>0?[[s,0],[s-o,0]]:[[s-o,0],[s,0]],a),{
        p:[y+w*x/2,m,d],r:[0,0,-gt]
      },E*1.1)
    }
  });
  for(let f of[-1.35,1.5]){
    let p=2*s,d=r+s+2*u+s+.004,m=[],x=[[-(1.5*p+s+.004),r+s],[-(.5*p+s*.5+.004),r+s+2*u+s*.87],[-.5*p,d],[.5*p,d],[.5*p+s*.5+.004,r+s+2*u+s*.87],[1.5*p+s+.004,r+s],[1.5*p,r-.004],[-1.5*p,r-.004],[-(1.5*p+s+.004),r+s]];
    for(let v of x)m.push([f,v[1],v[0]]);
    t.add("steel_dark",kr(m,[.016,0,0]),null,.7),t.add("steel_galv",tt(.04,.012,.05,.003),{
      p:[f,d+.005,.03]
    },.8)
  }
  return t.cdecal(n.mats.label("API 5L X52  273.1 x 12.5  HEAT 40719",{
    color:"white",font:"stencil",distress:.5
  }),s+.002,.2,{
    p:[.9,r+s+2*u,s],r:[-gt+.9,0,gt]
  },1.6),t.finish()
}
function nw(n){
  n("barrel",(e,t={})=>{
    let i=Math.abs(t.seed|0)%4;
    return o1(`barrel|${t.color
    }|${!!t.lying
    }|${!!t.open
    }|${i
    }`,()=>Hk(e,t,i))
  }),n("pallet",(e,t={})=>{
    let i=Math.abs(t.seed|0)%4;
    return o1(`pallet|${!!t.broken
    }|${i
    }`,()=>Ok(e,t,i))
  }),n("pallet_stack",(e,t={})=>Vk(e,t)),n("crate_wood",(e,t={})=>Wk(e,t)),n("crate_stack",(e,t={})=>Gk(e,t)),n("ibc_tote",(e,t={})=>qk(e,t)),n("cable_reel",(e,t={})=>Xk(e,t)),n("tire_stack",(e,t={})=>Yk(e,t)),n("jerry_can",(e,t={})=>{
    let i=Math.abs(t.seed|0)%2;
    return o1(`jerry|${t.color
    }|${i
    }`,()=>$k(e,t,i))
  }),n("traffic_cone",(e,t={})=>{
    let i=Math.abs(t.seed|0)%3;
    return o1(`cone|${!!t.lying
    }|${i
    }`,()=>Zk(e,t,i))
  }),n("gas_cylinders",(e,t={})=>jk(e,t)),n("pipe_stack",(e,t={})=>Kk(e,t))
}
var sw=(n,e,t)=>{
  let i=Di((t-n)/(e-n),0,1);
  return i*i*(3-2*i)
};
function bv(n,e,t=0,i=0){
  let s=new ut.PlaneGeometry(n,e),o=s.attributes.uv,r=s.attributes.position;
  for(let a=0;
  a<o.count;
  a++)o.setXY(a,r.getX(a)+t,r.getY(a)+i);
  return s
}
function Jk(n,e){
  let t=new Wn(n,"tarp_cargo",e.seed||0),i=t.rng,s=t.seed*1.7,o=.144,r=[[-1.06,-.12,-.58,.58,i.range(.98,1.12)],[-.06,1.06,-.58,.12,i.range(1.32,1.42)],[.02,.62,.16,.58,i.range(.72,.86)],[.66,1.06,.18,.56,i.range(.5,.62)]];
  for(let N of[-.6,.6])t.push({
    p:[N,0,0],r:[0,0,0]
  }),Ag(t,i,{
    stamp:!1
  }),t.pop();
  for(let N of r){
    let Z=N[1]-N[0],Q=N[3]-N[2],W=N[4]-o,J=(N[0]+N[1])/2,G=(N[2]+N[3])/2,te=i.range(.7,.95);
    t.add("wood_pallet",tt(Z,W,Q,.006),{
      p:[J,o+W/2,G]
    },[te,te*.95,te*.88]),t.add("wood_pallet",ot(Z+.012,.07,Q+.012),{
      p:[J,o+.04,G]
    },te*.75)
  }
  let a=1.9,l=22,c=14,u=-1.125,f=1.125,h=-.645,p=.645,d=5,m=(N,Z)=>{
    let Q=.3;
    for(let W of r){
      let J=Math.max(W[0]-N,0,N-W[1]),G=Math.max(W[2]-Z,0,Z-W[3]),te=Math.hypot(J,G);
      Q=Math.max(Q,W[4]-.95*te-.9*te*te)
    }
    return Q+.016+.022*O0(N*5+s,Z*5)+.008*Math.sin(N*23+Z*7+s)+.006*Math.sin(Z*31-N*5)
  },x=[],v=[],y=[],b=(N,Z)=>Z*(l+1)+N;
  for(let N=0;
  N<=c;
  N++)for(let Z=0;
  Z<=l;
  Z++){
    let Q=u+(f-u)*Z/l,W=h+(p-h)*N/c;
    x.push(Q,m(Q,W),W),v.push(Q*a,W*a)
  }
  for(let N=0;
  N<c;
  N++)for(let Z=0;
  Z<l;
  Z++){
    let Q=b(Z,N),W=b(Z+1,N),J=b(Z+1,N+1),G=b(Z,N+1);
    y.push(Q,G,W,W,G,J)
  }
  let g=[];
  for(let N=0;
  N<l;
  N++)g.push([N,0,0,-1]);
  for(let N=0;
  N<c;
  N++)g.push([l,N,1,0]);
  for(let N=l;
  N>0;
  N--)g.push([N,c,0,1]);
  for(let N=c;
  N>0;
  N--)g.push([0,N,-1,0]);
  let E=g.length,M=(l+1)*(c+1),_=new Map,T=i()*E;
  g.forEach((N,Z)=>{
    _.set(N[0]+","+N[1],Z);
    let Q=(N[0]===0||N[0]===l)&&(N[1]===0||N[1]===c),W=N[2],J=N[3];
    Q&&(W=N[0]===0?-.707:.707,J=N[1]===0?-.707:.707);
    let G=b(N[0],N[1]),te=x[G*3],oe=x[G*3+1],ee=x[G*3+2],le=Math.abs(Z-T);
    le=Math.min(le,E-le);
    let xe=.17+.07*Math.sin(Z*.55+s)+.07*O0(Z*.31+s,2.2)+.3*Math.exp(-le*le/14),j=i()*6;
    for(let O=1;
    O<=d;
    O++){
      let q=O/d,ue=oe+(xe-oe)*(.25*q+.75*q*q)-(O===1?.02:0),de=(N[0]===5||N[0]===16)&&N[2]===0?.035*Math.sin(Math.PI*q):0,$=q*(.04*Math.sin(Z*1.7+j*.2)+.028*Math.sin(Z*.83+1.3+s))+.02*q*O0(Z*.8,O*.9+s)-de,se=(O===1?.028:.04+.03*q)+$+(Q?.012*q:0),fe=Di(te+W*se,-1.2,1.2),me=Di(ee+J*se,-.7,.7),ge=oe-ue;
      x.push(fe,ue,me),v.push((te+W*(se+ge))*a,(ee+J*(se+ge))*a)
    }
  });
  let w=(N,Z)=>Z===0?b(g[N][0],g[N][1]):M+N*d+(Z-1);
  for(let N=0;
  N<E;
  N++)for(let Z=0;
  Z<d;
  Z++){
    let Q=(N+1)%E,W=w(N,Z),J=w(Q,Z),G=w(Q,Z+1),te=w(N,Z+1);
    y.push(W,J,te,J,G,te)
  }
  let S=new ut.BufferGeometry;
  S.setAttribute("position",new ut.BufferAttribute(new Float32Array(x),3)),S.setAttribute("uv",new ut.BufferAttribute(new Float32Array(v),2)),S.setIndex(y),S.computeVertexNormals();
  let R=S.attributes.normal,z=S.attributes.position,I=(N,Z)=>[z.getX(N)+R.getX(N)*Z,z.getY(N)+R.getY(N)*Z,z.getZ(N)+R.getZ(N)*Z],L=[];
  for(let N of[5,16]){
    let Z=[],Q=_.get(N+",0"),W=_.get(N+","+c);
    Z.push([z.getX(w(Q,d)),.11,-.52]);
    for(let J=d;
    J>=1;
    J--)Z.push(I(w(Q,J),.007));
    for(let J=0;
    J<=c;
    J++)Z.push(I(b(N,J),.007));
    for(let J=1;
    J<=d;
    J++)Z.push(I(w(W,J),.007));
    Z.push([z.getX(w(W,d)),.11,.52]),L.push(Z)
  }
  let U=6,k=[],C=_.get("0,"+U),A=_.get(l+","+U);
  k.push([-1.1,.1,z.getZ(w(C,d))]);
  for(let N=d;
  N>=1;
  N-=2)k.push(I(w(C,N),.012));
  for(let N=0;
  N<=l;
  N+=2)k.push(I(b(N,U),.012));
  for(let N=1;
  N<=d;
  N+=2)k.push(I(w(A,N),.012));
  k.push([1.1,.1,z.getZ(w(A,d))]),t.add(t.mat("tarp",{
    doubleSide:!0
  }),S,null,(N,Z,Q)=>{
    let W=O0(N*2.3+s,Z*2.3,Q*2.3),J=O0(N*11,Z*11,Q*11+s);
    return(.72+.28*W)*(.9+.1*J)*(.8+.2*sw(.15,.6,Z))
  });
  for(let N of L){
    t.add("paint_orange",kr(N,[.024,0,0]),null,[1,.82,.5]);
    let Z=N[N.length-4];
    t.add("steel_worn",tt(.065,.1,.03,.006),{
      p:[Z[0],Z[1],Z[2]+.014],r:[.25,0,0]
    },.8),t.add("steel_dark",tt(.02,.09,.012,.003),{
      p:[Z[0]+.03,Z[1]+.06,Z[2]+.04],r:[.9,0,0]
    },.8)
  }
  t.add("rope",bn(k,.009,4,!1,.5),null,.85);
  let F=[2.4,1.5,1.4],H=Math.max(...r.map(N=>N[4]))+.04;
  return t.finish({
    size:F,colliders:[{
      min:[-1.2,0,-.7],max:[1.2,H,.7],surface:"dirt"
    }]
  })
}
function Qk(n,e,t,i){
  let s=vv(uo(n,e,t,Math.min(e*.46,.075),3,3,3),3),o=i()*9,r=i.range(-.05,.05),a=i.range(.4,1);
  return fo(s,l=>{
    let c=l.x/(n/2),u=l.z/(t/2),f=l.y/(e/2),h=1-.22*Math.pow(Math.abs(c),2.5);
    l.z*=h*(f<0?1.05:1),l.y=(l.y+e/2)*(1-.3*Math.pow(Math.abs(c),3))-e/2,f>0&&(l.y+=.016*Math.cos(gt*c)*Math.cos(gt*u)),l.y-=a*.018*Math.abs(c)*Math.abs(c)*(f>-.9?1:0)+r*l.x*.3;
    let p=O0(l.x*9+o,l.y*9,l.z*9+o)-.5;
    l.x+=p*.014,l.z+=p*.016,f>-.9&&(l.y+=p*.014)
  }),Cr(s)
}
function eP(n,e){
  let t=new Wn(n,"sandbags",e.seed||0),i=t.rng,s=.18,o=Di(e.courses|0||5,1,7),r=t.mat(iw[0],iw[1]),a=(l,c,u,f)=>{
    let h=s*i.range(1.02,1.12),p=i()<.3?i.range(.55,.75):i.range(.82,1),d=i()*30,m={
      p:[u[0]+i.range(-.012,.012),u[1]+h/2-.004,u[2]+i.range(-.012,.012)],r:[i.range(-.03,.03),f+i.range(-.06,.06),0]
    };
    t.add(r,Qk(l,h,c,i),m,(x,v,y)=>{
      let b=O0(x*7+d,v*7,y*7);
      return[p*(.85+.15*b),p*(.84+.15*b),p*(.8+.16*b)]
    });
    for(let x of[1,-1])t.add(r,kr([[x*(l/2-.004),i.range(-.008,.008),-c*.27],[x*(l/2-.002),i.range(-.008,.008),c*.27]],[x*.009,.001,0]),m,p*.9)
  };
  for(let l=0;
  l<o;
  l++){
    let c=l*s,u=l===o-1;
    if(l%2===0)for(let f=0;
    f<3;
    f++)for(let h of[1,-1])u&&f===2&&h===1&&o>2||a(.655,.3,[(f-1)*.655,c,h*.148],0);
    else for(let f=0;
    f<5;
    f++)u&&f===0&&o>2||a(.585,.385,[(f-2)*.392,c,0],gt)
  }
  return t.finish({
    size:[2,o*s,.6],surface:"dirt"
  })
}
var iw=["glove_fabric",{
  color:9207134
}];
function ah(n,e,t,i,s,{
  crush:o=0,damp:r=.3,open:a=!1,tape:l=!0,label:c="",arrow:u=!1,tint:f=1
}={}){
  let h=n.rng,p=n.G,d=h()*40;
  n.push(s);
  let m=M=>{
    if(!o)return;
    let _=Di(M.y/t,0,1),T=_*_;
    M.y-=o*t*.32*T*(.55+.45*Math.cos(Vt*M.x/e*.9+.5))*(.8+.2*Math.cos(Vt*M.z/i)),M.z*=1+.1*o*Math.sin(Vt*_),M.x+=.12*o*t*_+.02*o*Math.sin(Vt*_)*Math.sign(M.x)
  },x=uo(e,t,i,.007,4,5,4,"bottom");
  a&&vv(x,2),o&&(fo(x,m),Cr(x));
  let v=r*t,y=(M,_,T)=>{
    let w=O0(M*6+d,_*3,T*6+d),S=sw(v-.03,v+.04,_+.08*(w-.5)),R=(.86+.14*O0(M*13,_*13+d,T*13))*f;
    return[R*(.5+.5*S),R*(.47+.53*S),R*(.42+.58*S)]
  };
  {
    let M=x.attributes.position,_=new Float32Array(M.count*3);
    for(let T=0;
    T<M.count;
    T++){
      let w=y(M.getX(T),M.getY(T),M.getZ(T));
      _[T*3]=w[0],_[T*3+1]=w[1],_[T*3+2]=w[2]
    }
    x.setAttribute("color",new ut.BufferAttribute(_,3))
  }
  n.add("cardboard",x);
  let b=.0025;
  if(a){
    let M=Math.min(.16,t*.6);
    n.add("cardboard",bv(e-.012,i-.012),{
      p:[0,t-M,0],r:[-gt,0,0]
    },.45*f);
    for(let[T,w,S]of[[0,e,i/2],[Vt,e,i/2],[gt,i,e/2],[-gt,i,e/2]])n.add("cardboard",Eg(bv(w-.012,M)),{
      p:[Math.sin(T)*(S-.006),t-M/2,Math.cos(T)*(S-.006)],r:[0,T,0]
    },.55*f);
    let _=(T,w,S)=>{
      let R=Math.sin(S),z=Math.cos(S);
      return[T,w,R,z]
    };
    for(let T of[1,-1]){
      let w=h.range(.3,1.9),S=i/2-.01;
      n.add("cardboard",kr([[0,t,T*i/2],[0,t+Math.sin(w)*S*.5,T*(i/2+Math.cos(w)*S*.5)],[0,t+Math.sin(w)*S,T*(i/2+Math.cos(w)*S+.01)]],[e/2-.004,0,0]),null,.9*f)
    }
    for(let T of[1,-1]){
      let w=h.range(.9,2.3),S=i/2-.02;
      n.add("cardboard",kr([[T*e/2,t,0],[T*(e/2+Math.cos(w)*S),t+Math.sin(w)*S,0]],[0,0,i/2-.004]),null,.82*f)
    }
  }else if(l){
    let _=[];
    _.push([-e/2-b,t-.075,0]);
    for(let w=0;
    w<=8;
    w++)_.push([(-.5+w/8)*(e+2*b),t+b,0]);
    _.push([e/2+b,t-.075,0]);
    let T=new ut.Vector3;
    for(let w of _)T.set(w[0],w[1],w[2]),m(T),w[0]=T.x,w[1]=T.y+(o?.004:0),w[2]=T.z;
    n.add("polymer_tan",kr(_,[0,0,.025],!1),null,.9)
  }
  let g=i/2+b,E=Math.min(.055,t*.2);
  if(c&&!o&&(n.label(c,{
    color:"black",font:"sans",distress:.3
  },e*.6,E,{
    p:[-e*.1,t*.62,g]
  }),n.add("paint_white",bv(.11,.075),{
    p:[e*.26,t*.3,g-.001]
  },.9,{
    cast:!1
  }),n.decal(p.mats.decal("numbers_0_9"),.095,{
    p:[e*.26,t*.3,g+6e-4]
  })),u&&!o)for(let M of[1,-1])n.decal(p.mats.decal("arrow"),Math.min(.09,t*.3),{
    p:[M*(e/2+b),t*.55,M*i*.2],r:[0,M*gt,gt]
  });
  n.pop()
}
function tP(n,e){
  let t=new Wn(n,"cardboard_boxes",e.seed||0),i=t.rng,s=()=>i.range(-.015,.015),o=()=>i.range(.82,1);
  return ah(t,.5,.38,.44,{
    p:[-.23+s(),0,-.16+s()],r:[0,i.range(-.05,.05),0]
  },{
    damp:.45,label:"FRAGILE",arrow:!0,tint:o()
  }),ah(t,.42,.33,.4,{
    p:[.26+s(),0,-.17+s()],r:[0,i.range(-.08,.08),0]
  },{
    damp:.5,label:"KEEP DRY",tint:o()
  }),ah(t,.46,.28,.4,{
    p:[-.24+s(),.38,-.15+s()],r:[0,i.range(-.2,.2),0]
  },{
    crush:1,damp:.75,tint:o()*.92
  }),ah(t,.33,.26,.32,{
    p:[.27+s(),.33,-.18+s()],r:[0,i.range(-.3,.3),0]
  },{
    open:!0,damp:.1,label:"",arrow:!0,tint:o()
  }),ah(t,.3,.16,.24,{
    p:[-.26+s(),.565,-.16+s()],r:[.03,i.range(-.5,.5),-.09]
  },{
    damp:.2,label:"HX-2291",tint:o()
  }),ah(t,.36,.26,.3,{
    p:[.06+s(),.105,.2],r:[.62,i.range(-.25,.25),0]
  },{
    damp:.9,crush:.25,tint:o()*.85
  }),t.finish()
}
function ow(n){
  n("tarp_cargo",(e,t={})=>Jk(e,t)),n("sandbags",(e,t={})=>eP(e,t)),n("cardboard_boxes",(e,t={})=>tP(e,t))
}
var rw=new ut.Quaternion,nP=new ut.Vector3(0,1,0),Rg=new ut.Vector3,aw=new ut.Matrix4;
function ea(n,e,t,i,s=.006,o=!1){
  Rg.set(e[0]-n[0],e[1]-n[1],e[2]-n[2]);
  let r=Rg.length();
  Rg.normalize();
  let a=o?ot(t,r,i):tt(t,r,i,s);
  return rw.setFromUnitVectors(nP,Rg),aw.compose(new ut.Vector3((n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2),rw,new ut.Vector3(1,1,1)),a.applyMatrix4(aw),a
}
var iP=n=>{
  let e=0;
  for(let t=0;
  t<n.length;
  t++){
    let i=n[t],s=n[(t+1)%n.length];
    e+=i[0]*s[1]-s[0]*i[1]
  }
  return e<0?n.slice().reverse():n
};
function lw(n,e,t,i,s,o,r,a,l,c){
  let u=yv(t,i,r,a);
  n.push({
    p:[e,t,o>0?s-i/2:-(s-i/2)],r:[o>0?gt:-gt,0,0]
  }),n.push({
    r:[0,c()*6,0]
  });
  let f=c()*20;
  n.add("tire",u,null,(p,d,m)=>{
    let x=Math.hypot(p,m);
    return x<r+.01?.45:.78+.22*O0(Math.atan2(m,p)*3+f,x*30)
  });
  let h=i*.8;
  n.add("paint_yellow",hs([[r+.006,h+.012],[r-.012,h+.016],[r-.03,h-.02],[r*.62,h-.05],[r*.5,h-.02],[r*.42,h-.012],[0,h-.012]],14),null,(p,d,m)=>Math.hypot(p,m)>r*.7?[.55,.5,.42]:[.8,.78,.7]),n.add("steel_dark",hs([[0,i*.2],[r+.004,i*.2]],10),null,.4),n.add("steel_dark",vt(r*.2,r*.24,.035,8),{
    p:[0,h,0]
  },.7);
  for(let p=0;
  p<6;
  p++){
    let d=p*Vt/3;
    n.add("steel_galv",vt(.011,.012,.016,6),{
      p:[Math.cos(d)*r*.33,h-.006,Math.sin(d)*r*.33]
    },c.range(.5,.8))
  }
  n.pop(),n.pop()
}
function sP(n,e){
  let t=new Wn(n,"forklift",e.seed||0),i=t.rng,s=Di(+e.forksUp||0,0,1),o=s*1.5,r=o/2,[a,l]=Bl(e.color,"yellow"),c=(Q=1)=>typeof l=="number"?l*Q:l.map(W=>W*Q),u="steel_dark",f=()=>i.range(.68,.95),h=e.number||["04","07","12","22"][t.seed%4],p=.33,d=.23,m=.22,x=.47,v=.27,y=.18,b=-1.1,g=.46;
  for(let Q of[1,-1])lw(t,m,p,d,x,Q,.195,24,0,i),lw(t,b,v,y,g,Q,.155,20,0,i);
  t.add(u,V0([m,p,-.4],[m,p,.4],.07,8),null,.5),t.add(u,tt(.12,.1,.78,.01),{
    p:[b,v,0]
  },.5),t.add(u,tt(1.95,.34,.68,.02),{
    p:[-.425,.37,0]
  },.55);
  for(let Q of[1,-1]){
    t.add(a,tt(.6,.3,.17,.02),{
      p:[-.47,.4,Q*.42]
    },c(.92)),t.add("diamond_plate",tt(.3,.012,.16,.003),{
      p:[-.32,.556,Q*.42]
    },.7),t.add(u,vt(.03,.03,.02,8),{
      p:[-.62,.56,Q*.42]
    },.6);
    let W=[],J=p+.035,G=p+.06;
    for(let te=0;
    te<=7;
    te++){
      let oe=.12+(Vt-.5)*te/7;
      W.push([m+Math.cos(oe)*G,p+Math.sin(oe)*G])
    }
    for(let te=7;
    te>=0;
    te--){
      let oe=.12+(Vt-.5)*te/7;
      W.push([m+Math.cos(oe)*J,p+Math.sin(oe)*J])
    }
    t.add(a,ko(W,.27,{
      soft:.7
    }),{
      p:[0,0,Q*.475]
    },c(.95))
  }
  t.add("diamond_plate",ot(.66,.016,.68),{
    p:[.2,.548,0]
  },.6);
  for(let Q of[-.12,.1])t.add("rubber",tt(.1,.02,.07,.006),{
    p:[.33,.6,Q],r:[0,0,.5]
  },.8);
  let E=uo(.62,.63,1.12,.12,3,3,3);
  fo(E,Q=>{
    if(Q.y>.1){
      let W=(Q.y-.1)/.215;
      Q.x+=.03*W*(Q.x<0?1:0)
    }
  }),t.add(a,Cr(E),{
    p:[-1.39,.915,0]
  },c(.97)),t.add(a,tt(.56,.37,.64,.05),{
    p:[-1.4,.43,0]
  },c(.85)),t.add("hazard_stripes",tt(.014,.085,.84,.004),{
    p:[-1.702,.77,0]
  },.95),t.label(h,{
    color:"black",font:"stencil",distress:.35
  },.4,.2,{
    p:[-1.703,.96,0],r:[0,-gt,0]
  });
  for(let Q of[1,-1])t.add(n.mats.emissive(16722450,.16),tt(.012,.05,.11,.004),{
    p:[-1.69,1.1,Q*.37]
  },1,{
    raw:!0
  }),t.add(u,tt(.016,.066,.126,.004),{
    p:[-1.684,1.1,Q*.37]
  },.4),t.label("SALTLINE",{
    color:"black",font:"sans",distress:.3
  },.42,.085,{
    p:[-1.39,.99,Q*.5625],r:[0,Q>0?0:Vt,0]
  }),t.add(u,tt(.06,.05,.02,.004),{
    p:[-1.67,.44,Q*.05]
  },.5);
  t.add("steel_worn",vt(.02,.02,.13,8),{
    p:[-1.68,.44,0]
  },.7),t.add(a,tt(.98,.46,.94,.04),{
    p:[-.59,.79,0]
  },c());
  for(let Q of[1,-1]){
    t.label(h,{
      color:"black",font:"stencil",distress:.35
    },.3,.19,{
      p:[-.84,.8,Q*.4715],r:[0,Q>0?0:Vt,0]
    }),t.add(u,ot(.34,.2,.004),{
      p:[-.36,.8,Q*.47]
    },.2);
    for(let W=0;
    W<5;
    W++)t.add(a,ot(.34,.03,.006),{
      p:[-.36,.72+W*.04,Q*.474],r:[Q*.5,0,0]
    },c(.85))
  }
  t.add(u,tt(.4,.05,.4,.01),{
    p:[-.54,1.045,0]
  },.5);
  let M=uo(.46,.1,.46,.04,3,3,3);
  fo(M,Q=>{
    Q.y>0&&(Q.y-=.018*Math.cos(Q.x*5)*Math.cos(Q.z*5))
  }),t.add("rubber",Cr(M),{
    p:[-.53,1.115,0]
  },1);
  let _=uo(.1,.5,.44,.04,3,4,3);
  fo(_,Q=>{
    Q.x>0&&(Q.x-=.02*Math.cos(Q.z*5.5))
  }),t.add("rubber",Cr(_),{
    p:[-.8,1.39,0],r:[0,0,.16]
  },1);
  for(let Q of[1,-1])t.add(u,ea([-.78,1.08,Q*.24],[-.82,1.3,Q*.24],.03,.012,.004),null,.5);
  t.add(a,ko([[.2,.55],[.54,.55],[.54,1],[.46,1.12],[.3,1.14],[.21,1.02]],.7,{
    soft:.5
  }),null,c());
  let T=Math.atan2(.12,.09);
  t.push({
    p:[.253,1.082,0],r:[0,0,T]
  }),t.add(u,tt(.012,.13,.44,.004),{
    p:[-.006,0,0]
  },.45),t.add(n.mats.emissive(9429168,.3),i1(.09,.05),{
    p:[-.0135,.01,.1],r:[0,-gt,0]
  },1,{
    raw:!0,cast:!1
  }),t.decal(n.mats.decal("csc_plate"),.09,{
    p:[-.0135,0,-.12],r:[0,-gt,0]
  }),t.add("plastic_red",vt(.016,.016,.02,8),{
    p:[-.02,0,.19],r:[0,0,gt]
  },.9),t.add("steel_bare",vt(.009,.009,.02,6),{
    p:[-.018,-.03,-.01],r:[0,0,gt]
  },.9),t.pop();
  let w=[.3,1.1,.04],S=[.1,1.31,.04];
  t.add(u,V0(w,S,.024,8),null,.5),t.push({
    p:S,r:[0,0,Math.atan2(S[1]-w[1],S[0]-w[0])]
  }),t.add("rubber",Ul(.165,.014,6,18),{
    r:[0,gt,0]
  },1);
  for(let Q=0;
  Q<3;
  Q++){
    let W=Q*Vt*2/3+.5;
    t.add(u,V0([-.01,0,0],[0,Math.cos(W)*.16,Math.sin(W)*.16],.009,5),null,.5)
  }
  t.add(u,vt(.035,.04,.03,10),{
    p:[-.005,0,0],r:[0,0,gt]
  },.5),t.add("rubber",vt(.016,.014,.045,8),{
    p:[.03,.16,.02],r:[0,0,gt]
  },1),t.pop();
  for(let Q=0;
  Q<3;
  Q++){
    let W=-.2-Q*.055,J=[.33,1.12,W],G=[.25-Q*.012,1.3-Q*.01,W-.01];
    t.add("steel_bare",V0(J,G,.007,5),null,.8),t.add("rubber",J_(.02,7,5),{
      p:G
    },1)
  }{
    let Q=[.3,1.1,.27],W=[.2,1.24,.29];
    t.add("steel_bare",V0(Q,W,.008,5),null,.8),t.add("plastic_red",vt(.016,.016,.07,7),{
      p:W,r:[0,0,.6]
    },.9)
  }
  let R=2.045,z=[];
  for(let Q of[1,-1]){
    let W=[.47,1.08,Q*.4],J=[.27,R,Q*.46],G=[-1,1,Q*.44],te=[-.95,R,Q*.46];
    t.add(u,ea(W,J,.06,.05,.01),null,f()),t.add(u,ea(G,te,.06,.05,.01),null,f()),t.add(u,ea([.3,R,Q*.46],[-.98,R,Q*.46],.05,.06,.01),null,f()),t.add(u,tt(.09,.012,.08,.003),{
      p:[.47,1.085,Q*.4]
    },.5),t.add(u,tt(.09,.012,.08,.003),{
      p:[-1,1.024,Q*.44]
    },.5);
    let oe=.36,ee=1.66;
    t.add(u,uo(.085,.1,.13,.02,3,3,3),{
      p:[oe+.045,ee,Q*.47]
    },.45),t.add(n.mats.emissive(16773330,.7),tt(.006,.075,.105,.002),{
      p:[oe+.089,ee,Q*.47]
    },1,{
      raw:!0
    }),t.add(u,V0([.385,1.5,Q*.42],[.42,1.52,Q*.57],.008,5),null,.5),t.add(u,tt(.022,.17,.1,.006),{
      p:[.42,1.52,Q*.573],r:[0,Q*.25,0]
    },.5),t.add("steel_bare",ot(.002,.15,.084),{
      p:[.408,1.52,Q*.57],r:[0,Q*.25,0]
    },1),z.push({
      min:[-1.03,1,Q>0?.41:-.5],max:[-.92,R,Q>0?.5:-.41],surface:"metal"
    },{
      min:[.24,1.08,Q>0?.37:-.5],max:[.5,R,Q>0?.5:-.37],surface:"metal"
    })
  }
  for(let Q of[.28,-.96])t.add(u,tt(.05,.06,.92,.01),{
    p:[Q,R,0]
  },f());
  for(let Q=0;
  Q<8;
  Q++)t.add(u,tt(.03,.028,.9,.006),{
    p:[-.83+Q*.139,R+.012,0]
  },f());
  t.add(u,bn([[.44,1.2,.44],[.47,1.25,.49],[.41,1.55,.5],[.36,1.6,.455]],.011,5,!1,.5),null,.5),t.add(u,vt(.045,.05,.03,10),{
    p:[-.86,R+.045,.3]
  },.5),t.add(n.mats.emissive(16747026,.9),hs([[.04,0],[.04,.06],[.03,.082],[0,.09]],10),{
    p:[-.86,R+.06,.3]
  },1,{
    raw:!0
  });
  let I=-1.4,L=1.23+.05+.155;
  for(let Q of[-.2,.2])t.add(u,tt(.3,.07,.04,.008),{
    p:[I,1.262,Q]
  },.5),t.add(u,vt(.159,.159,.035,16,!0),{
    p:[I,L,Q],r:[gt,0,0]
  },.35);
  t.add("steel_galv",hs([[0,-.37],[.08,-.36],[.132,-.33],[.155,-.27],[.155,.27],[.132,.33],[.08,.36],[0,.37]],16),{
    p:[I,L,0],r:[gt,0,0]
  },(Q,W,J)=>.8+.2*O0(Q*8,W*8,J*8)),t.add("steel_galv",vt(.09,.09,.07,12,!0),{
    p:[I,L,.39],r:[gt,0,0]
  },.7),t.add("steel_galv",vt(.02,.02,.05,8),{
    p:[I,L,.39],r:[gt,0,0]
  },.9),t.add("rubber",bn([[I,L,.41],[I+.05,L-.02,.46],[I+.2,L-.15,.44],[-1.07,1.1,.38],[-1,.98,.36]],.012,5,!1,.5),null,1),t.push({
    p:[I,L,0],r:[0,0,.7]
  }),t.cdecal(n.mats.decal("hazard_flammable"),.157,.12,{
    p:[0,0,-.05],r:[-gt,0,0]
  }),t.cdecal(n.mats.label("LPG",{
    color:"red",font:"stencil",distress:.3
  }),.157,.16,{
    p:[0,0,.14],r:[-gt,0,0]
  }),t.pop();
  let U=.6,k=.73,C=.375,A=.08,F=2.02;
  for(let Q of[1,-1]){
    let W=Q*C,J=[[U,W],[k,W],[k,W-Q*.065],[k-.014,W-Q*.065],[k-.014,W-Q*.014],[U+.014,W-Q*.014],[U+.014,W-Q*.065],[U,W-Q*.065]];
    t.add(u,ko(iP(J.map(q=>[q[0],-q[1]])),F-A,{
      soft:0
    }),{
      p:[0,(A+F)/2,0],r:[-gt,0,0]
    },f()),t.add(u,tt(.085,1.86,.036,.006),{
      p:[.665,.13+r+.93,Q*.335]
    },f()*1.25),t.decal(n.mats.decal("hazard_general"),.1,{
      p:[.665,1.3,Q*(C+.002)],r:[0,Q>0?0:Vt,0]
    });
    let G=[.36,.66,Q*.3],te=[.6,.86,Q*.33],oe=[.5,.777,Q*.317];
    t.add(u,V0(G,oe,.034,8,!0),null,.55),t.add("steel_bare",V0(oe,te,.018,6),null,1);
    let ee=Q*.13,le=1.9+r,xe=.055,j=[[.725,.5+o,ee],[.725,le,ee]];
    for(let q=.5;
    q<Vt;
    q+=.55)j.push([.67+Math.cos(q)*xe,le+Math.sin(q)*xe,ee]);
    j.push([.615,le,ee],[.615,1,ee]);
    let O=0;
    for(let q=0;
    q<j.length-1;
    q++){
      let ue=j[q],de=j[q+1],$=Math.hypot(de[0]-ue[0],de[1]-ue[1]),se=Math.max(1,Math.round($/.058));
      for(let fe=0;
      fe<se;
      fe++,O++){
        let me=fe/se,ge=(fe+.86)/se,ce=P=>[ue[0]+(de[0]-ue[0])*P,ue[1]+(de[1]-ue[1])*P,ee];
        t.add("steel_worn",ea(ce(me),ce(ge),.011,O%2?.034:.022,0,!0),null,O%2?.55:.75)
      }
    }
    t.add(u,vt(xe-.006,xe-.006,.04,12),{
      p:[.67,le,ee],r:[gt,0,0]
    },.7)
  }
  t.add(u,tt(.04,.09,.78,.008),{
    p:[U-.012,1.96,0]
  },f()),t.add(u,tt(.04,.12,.78,.008),{
    p:[U-.012,.42,0]
  },f()),t.add(u,tt(.07,.09,.66,.008),{
    p:[.665,1.99+r,0]
  },f()),t.add(u,vt(.048,.048,1.15,10),{
    p:[.645,.72,0]
  },.6),t.add(u,vt(.055,.055,.05,10),{
    p:[.645,1.3,0]
  },.5),t.add("steel_bare",vt(.027,.027,.64+r,8,!0),{
    p:[.645,1.31+(.64+r)/2,0]
  },1),t.label("MAX 2500 kg",{
    color:"yellow",font:"stencil",distress:.3
  },.5,.05,{
    p:[U-.033,.42,0],r:[0,-gt,0]
  });
  for(let Q of[.21,.245])t.add("rubber",bn([[.6,1.25,Q],[.59,1.65+r*.6,Q],[.655,1.86+r,Q+.005],[.735,1.6+r*1.2,Q],[.74,.56+o,Q]],.011,5,!1,.5),null,1);
  t.push({
    p:[0,o,0]
  });
  let H=.06;
  for(let Q of[H+.12,H+.5])t.add(u,tt(.04,.1,1.02,.008),{
    p:[.755,Q,0]
  },f());
  t.add("hazard_stripes",ot(.003,.06,.4),{
    p:[.7765,H+.5,0]
  },.9);
  for(let Q of[1,-1])t.add(u,tt(.03,.5,.06,.006),{
    p:[.745,H+.31,Q*.3]
  },f()),t.add(u,tt(.11,.36,.022,.005),{
    p:[.685,H+.31,Q*.305]
  },f()),t.add(u,tt(.03,.78,.04,.006),{
    p:[.755,H+.94,Q*.5]
  },f()),t.add("steel_worn",vt(.04,.04,.03,10),{
    p:[.67,H+.2,Q*.325],r:[gt,0,0]
  },.7);
  t.add(u,tt(.03,.04,1.04,.006),{
    p:[.755,H+1.33,0]
  },f()),t.add(u,tt(.02,.03,1,.004),{
    p:[.755,H+.94,0]
  },f());
  for(let Q=-2;
  Q<=2;
  Q++)t.add(u,tt(.02,.76,.02,.004),{
    p:[.755,H+.94,Q*.165]
  },f());
  let N=.035;
  for(let Q of[1,-1]){
    let W=ko([[.777,N],[1.45,N],[1.7,N+.006],[1.7,N+.016],[.87,N+.046],[.826,N+.075],[.822,N+.62],[.777,N+.62]],.1,{
      soft:.45
    });
    t.add("steel_worn",W,{
      p:[0,0,Q*.26]
    },(J,G,te)=>{
      let oe=Di((J-.8)/.9,0,1),ee=O0(J*14,te*30+Q);
      return(.5+.5*oe)*(.8+.2*ee)
    }),t.add(u,tt(.075,.05,.112,.006),{
      p:[.772,H+.575,Q*.26]
    },.55),t.add(u,tt(.03,.04,.112,.006),{
      p:[.79,H+.07,Q*.26]
    },.55)
  }
  t.pop();
  let Z=Math.max(2.2,.06+o+1.36,2.04+r);
  return t.finish({
    size:[3.4,Z,1.25],colliders:[{
      min:[-1.7,0,-.6],max:[.58,1.24,.6],surface:"metal"
    },{
      min:[-1.56,1.24,-.4],max:[-1.22,1.6,.4],surface:"metal"
    },{
      min:[-.88,1.24,-.24],max:[-.7,1.66,.24],surface:"rubber"
    },{
      min:[.56,0,-.42],max:[.78,2.04+r,.42],surface:"metal"
    },{
      min:[.72,o,-.53],max:[.8,o+1.42,.53],surface:"metal"
    },{
      min:[.8,o,-.33],max:[1.7,o+.1,.33],surface:"metal"
    },{
      min:[-1.02,2,-.5],max:[.32,2.1,.5],surface:"metal"
    },...z]
  })
}
function oP(n,e){
  let t=new Wn(n,"generator",e.seed||0),i=t.rng,[s,o]=Bl(e.color,"yellow"),r=(g=1)=>typeof o=="number"?o*g:o.map(E=>E*g),a="steel_dark",l=.46,c=1.03,u=.3,f=1.16,h=(u+f)/2;
  for(let g of[1,-1]){
    t.add(a,tt(2.2,.14,.1,.012),{
      p:[0,.07,g*.4]
    },.6);
    for(let E of[-.45,.45])t.add(a,ot(.22,.075,.004),{
      p:[E,.075,g*.451]
    },.12)
  }
  for(let g of[-.85,0,.85])t.add(a,ot(.1,.1,.72),{
    p:[g,.07,0]
  },.55);
  t.add(a,tt(2.1,.17,.94,.012),{
    p:[0,.215,0]
  },.8),t.add(s,tt(2.06,f-u,l*2,.025),{
    p:[0,h,0]
  },r()),t.add(s,tt(2.13,.045,.99,.014),{
    p:[0,f+.02,0]
  },r(.9));
  for(let g of[-.52,.52])t.add(s,ot(.04,.012,.95),{
    p:[g,f+.046,0]
  },r(.85));
  for(let g of[1,-1]){
    let E=g>0?0:Vt;
    [-.66,0,.66].forEach((M,_)=>{
      t.add(s,tt(.62,.72,.012,.006),{
        p:[M,h+.01,g*(l+.004)]
      },r(i.range(.9,1))),t.add(a,ot(.03,.11,.016),{
        p:[M+.27,h,g*(l+.012)]
      },.6),t.add("steel_galv",ot(.012,.03,.006),{
        p:[M+.27,h+.03,g*(l+.022)]
      },.8);
      for(let T of[-.25,.25])t.add("steel_galv",vt(.009,.009,.06,5,!0),{
        p:[M-.305,h+T,g*(l+.012)]
      },.7);
      if(_>0){
        let T=_===2?8:5,w=.42,S=_===2?h+.14:h-.16;
        t.add(a,ot(w,T*.05,.004),{
          p:[M-.03,S,g*(l+.0105)]
        },.12);
        for(let R=0;
        R<T;
        R++)t.add(s,ot(w,.04,.005),{
          p:[M-.03,S+(R-(T-1)/2)*.05,g*(l+.018)],r:[g*.6,0,0]
        },r(.82));
        _===2&&t.decal(n.mats.decal("rust_run"),.3,{
          p:[M-.03,S-.36,g*(l+.011)],r:[0,E,0]
        })
      }
    }),t.label(e.label||"GEN-0"+(1+t.seed%2),{
      color:"black",font:"stencil",distress:.35
    },.5,.13,{
      p:[-.66*g,h+.17,g*(l+.0108)],r:[0,E,0]
    }),t.decal(n.mats.decal("hazard_voltage"),.15,{
      p:[-.66*g-g*.18,h-.17,g*(l+.0108)],r:[0,E,0]
    })
  }
  t.add(a,ot(.004,.66,.74),{
    p:[c+.001,h,0]
  },.1);
  for(let g=0;
  g<11;
  g++)t.add(s,ot(.006,.046,.74),{
    p:[c+.012,h-.3+g*.06,0],r:[0,0,-.6]
  },r(.8));
  for(let g of[1,-1])t.add(s,ot(.03,.72,.03),{
    p:[c+.012,h,g*.385]
  },r(.9)),t.add(s,ot(.03,.03,.8),{
    p:[c+.012,h+g*.345,0]
  },r(.9));
  let p=-c-.004,d=.14;
  t.add(a,tt(.01,.44,.52,.004),{
    p:[p,.87,d]
  },.45),t.add(s,tt(.075,.014,.56,.004),{
    p:[p-.03,1.1,d],r:[0,0,.12]
  },r(.9));
  for(let g of[1,-1])t.add(s,ot(.06,.44,.012),{
    p:[p-.025,.87,d+g*.268]
  },r(.9));
  let m=p-.0055,x=[0,-gt,0];
  t.add(n.mats.emissive(8840104,.32),i1(.13,.07),{
    p:[m-.001,.99,d-.12],r:x
  },1,{
    raw:!0,cast:!1
  }),t.add(a,tt(.008,.09,.15,.003),{
    p:[m+.003,.99,d-.12]
  },.3),t.add("steel_galv",vt(.02,.02,.012,10),{
    p:[m-.004,1,d+.19],r:[0,0,gt]
  },.7),t.add(n.mats.emissive(4063082,3.2),vt(.013,.013,.014,10),{
    p:[m-.009,1,d+.19],r:[0,0,gt]
  },1,{
    raw:!0
  }),t.add(s,vt(.042,.042,.006,12),{
    p:[m-.003,.8,d+.17],r:[0,0,gt]
  },1),t.add("plastic_red",hs([[0,0],[.018,0],[.018,.018],[.03,.02],[.03,.034],[.02,.042],[0,.044]],10),{
    p:[m-.004,.8,d+.17],r:[0,0,gt]
  },.95);
  for(let g=0;
  g<3;
  g++){
    let E=d-.2+g*.105;
    t.add("aluminium",vt(.04,.042,.012,10),{
      p:[m-.004,.86,E],r:[0,0,gt]
    },.8),t.add("aluminium",vt(.034,.034,.002,10),{
      p:[m-.0105,.86,E],r:[0,0,gt]
    },1),t.add(a,ot(.002,.028,.004),{
      p:[m-.0125,.868,E+.005],r:[i.range(-1,1),0,0]
    },.3)
  }
  for(let g=0;
  g<5;
  g++)t.add(g===0?"plastic_red":a,ot(.014,.04,.022),{
    p:[m-.006,.74,d-.2+g*.03],r:[0,0,i()<.5?.25:-.25]
  },.8);
  t.decal(n.mats.decal("hazard_voltage"),.13,{
    p:[-c-.002,.95,-.28],r:x
  }),t.label("DANGER",{
    color:"red",font:"stencil",distress:.3
  },.22,.05,{
    p:[-c-.002,.82,-.28],r:x
  });
  let v=[["plastic_red",.02],["plastic_blue",.2],["plastic_blue",-.25]];
  for(let[g,E]of v)t.add(a,tt(.02,.12,.1,.006),{
    p:[-c-.008,.5,E]
  },.4),t.add(g,V0([-c-.01,.5,E],[-c-.06,.47,E],.036,10,!0),null,.9);
  t.add("plastic_blue",V0([-c-.06,.47,.2],[-c-.068,.39,.2],.03,8,!0,.02),null,.85),t.add("rubber",bn([[-c-.066,.4,.2],[-c-.064,.25,.21],[-c-.05,.06,.26],[-c+.05,.016,.4],[-c+.3,.016,.478],[-.35,.016,.486]],.014,5,!1,.5),null,1);
  let y=f+.0425;
  t.add(a,tt(.2,.012,.14,.004),{
    p:[0,y+.004,0]
  },.6),t.add("steel_galv",Ul(.045,.014,5,10),{
    p:[0,y+.058,0]
  },.7);
  let b=[.72,y,.24];
  return t.add("steel_rust",vt(.062,.066,.025,12),{
    p:[b[0],y+.012,b[2]]
  },.6),t.add("steel_rust",vt(.04,.04,.17,12,!0),{
    p:[b[0],y+.085,b[2]]
  },(g,E)=>.45+.55*Di((y+.17-E)/.17,0,1)),t.add("steel_rust",vt(.034,.034,.002,10),{
    p:[b[0],y+.15,b[2]]
  },.08),t.add("steel_rust",vt(.046,.046,.005,12),{
    p:[b[0]-.012,y+.186,b[2]],r:[0,0,.5]
  },.6),t.decal(n.mats.decal("scorch"),.3,{
    p:[b[0],y+.001,b[2]],r:[-gt,0,0]
  }),t.add(a,V0([-.72,.25,.46],[-.72,.32,.5],.03,8,!0),null,.6),t.add("plastic_red",V0([-.72,.32,.5],[-.72,.338,.51],.037,10,!0),null,.9),t.decal(n.mats.decal("hazard_flammable"),.11,{
    p:[-.52,.215,.4712]
  }),t.label("DIESEL",{
    color:"white",font:"stencil",distress:.4
  },.2,.05,{
    p:[-.34,.215,.4712]
  }),t.finish({
    colliders:[{
      min:[-1.1,0,-.5],max:[1.1,1.21,.5],surface:"metal"
    }]
  })
}
function rP(n,e){
  let t=new Wn(n,"dumpster",e.seed||0),i=t.rng,[s,o]=Bl(e.color,"green"),r=(_=1)=>typeof o=="number"?o*_:o.map(T=>T*_),a=.89,l=.2,c=1.12,u=.3,f=.5,h=-.44,p=-.5,d=.022,m=[[-f,c],[-u,l],[-h,l],[-p,c],[-p-d,c],[-h-d*.8,l+d],[-u+d*.8,l+d],[-f+d,c]],x=t.seed*2.3;
  t.add(s,ko(m,a*2,{
    soft:0
  }),{
    r:[0,gt,0]
  },(_,T,w)=>{
    let S=Math.abs(w)<.4&&T>l+.01&&T<c-.01&&Math.abs(_)<a-.01;
    return r(.9+.1*O0(_*3+x,T*3))
  });
  for(let _ of[1,-1]){
    t.add(s,ko([[-f,c],[-u,l],[-h,l],[-p,c]],d,{
      soft:0
    }),{
      p:[_*(a-d/2),0,0],r:[0,gt,0]
    },r(.95)),t.add(s,tt(.05,.045,f-p+.04,.008),{
      p:[_*a,c,0]
    },r(.9));
    for(let T of[-.22,.14])t.add(s,tt(.03,.84,.05,.006),{
      p:[_*(a+.012),.66,T]
    },r(.9));
    t.add(s,tt(.035,.1,.84,.008),{
      p:[_*(a+.014),.93,0]
    },r(.85)),t.add("steel_worn",V0([_*(a+.01),.93,.3],[_*(a+.065),.93,.3],.03,10,!0),null,.7),t.add("steel_worn",vt(.042,.042,.008,10),{
      p:[_*(a+.064),.93,.3],r:[0,0,gt]
    },.6)
  }
  t.add(s,tt(a*2+.04,.045,.05,.008),{
    p:[0,c,f]
  },r(.9)),t.add(s,tt(a*2+.04,.045,.05,.008),{
    p:[0,c,p]
  },r(.9));
  let v=Math.atan2(f-u,c-l),y=Math.atan2(p-h,c-l);
  for(let _ of[-.6,-.2,.2,.6])t.add(s,ea([_,l+.03,u+.022],[_,c-.04,f+.012],.055,.03,.006),null,r(.9)),t.add(s,ea([_,l+.03,h-.016],[_,c-.04,p-.012],.055,.03,.006),null,r(.9));
  t.add(s,ea([-a,l+.5,u+.022+.5*(f-u)/(c-l)],[a,l+.5,u+.022+.5*(f-u)/(c-l)],.03,.06,.006),{
    r:[0,0,0]
  },r(.88));
  let b=_=>u+(_-l)*(f-u)/(c-l)+.003;
  t.label(e.label||"B4 WASTE "+(11+t.seed%2),{
    color:"white",font:"stencil",distress:.5
  },.36,.09,{
    p:[-.4,.93,b(.93)],r:[-v,0,0]
  }),t.decal(n.mats.decal("grime_streak"),.36,{
    p:[.4,.82,b(.82)],r:[-v,0,0]
  }),t.decal(n.mats.decal("rust_run"),.3,{
    p:[0,.5,b(.5)],r:[-v,0,0]
  }),t.decal(n.mats.decal("logo_c"),.26,{
    p:[.4,.42,b(.42)],r:[-v,0,0]
  }),t.decal(n.mats.decal("leak_stain"),.34,{
    p:[-.4,.45,b(.45)],r:[-v,0,0]
  });
  let g=c+.045,E=p-.02;
  t.add("steel_galv",V0([-a-.02,g,E],[a+.02,g,E],.013,6,!0),null,.7);
  let M=(_,T)=>{
    t.push({
      p:[_,g,E],r:[T,0,0]
    });
    let w=1.07,S=uo(.885,.04,w,.016,3,3,4);
    fo(S,z=>{
      z.y>0&&(z.y+=.018*Math.cos(z.z/w*Vt)*Math.cos(z.x/.885*Vt))
    }),S.computeVertexNormals();
    let R=i.range(.75,.95);
    t.add("plastic_grey",S,{
      p:[0,.005,w/2]
    },R);
    for(let z of[-.26,.26])t.add("plastic_grey",tt(.07,.016,w-.16,.006),{
      p:[z,.036,w/2]
    },R*.9);
    t.add("plastic_grey",tt(.3,.035,.05,.01),{
      p:[0,.02,w+.01]
    },R*.8);
    for(let z of[-.3,.3])t.add("plastic_grey",tt(.08,.03,.09,.008),{
      p:[z,.005,.03]
    },R*.8);
    t.pop()
  };
  M(-.45,0),M(.45,gt+.07+i.range(0,.05));
  for(let[_,T,w,S]of[[.45,.93,.05,1],[.66,.9,-.24,.8],[.22,.86,-.2,.85]]){
    let R=uo(.46*S,.4*S,.42*S,.17*S,3,3,3),z=i()*20;
    fo(R,I=>{
      let L=O0(I.x*9+z,I.y*9,I.z*9)-.5;
      I.x+=L*.06,I.z+=L*.06,I.y+=L*.04
    }),t.add("polymer_black",Cr(R),{
      p:[_,T,w],r:[i()*.5,i()*6,0]
    },.8)
  }
  t.add("cardboard",kr([[.2,.9,.2],[.24,1.14,.26],[.3,1.2,.33]],[.16,0,-.05]),null,.7);
  for(let _ of[-.7,.7])for(let T of[-.3,.17]){
    t.push({
      p:[_,0,T],r:[0,i()*6,0]
    }),t.add("steel_galv",tt(.13,.012,.11,.003),{
      p:[0,.194,0]
    },.7);
    for(let w of[1,-1])t.add("steel_galv",ea([0,.19,w*.034],[.035,.08,w*.034],.05,.006,0,!0),null,.65);
    t.add("rubber",vt(.08,.08,.045,14),{
      p:[.035,.08,0],r:[gt,0,0]
    },.9),t.add("steel_galv",vt(.035,.035,.05,8),{
      p:[.035,.08,0],r:[gt,0,0]
    },.6),t.pop()
  }
  return t.finish({
    colliders:[{
      min:[-.95,.05,-.56],max:[.95,1.2,.55],surface:"metal"
    }]
  })
}
function aP(n,e){
  let t=new Wn(n,"toolbox_cart",e.seed||0),i=t.rng,[s,o]=Bl(e.color,"red"),r=(y=1)=>typeof o=="number"?o*y:o.map(b=>b*y),a=.04,l=.74,c=.125,u=.785,f=.23;
  t.add(s,tt(l,u-c,f*2,.012),{
    p:[a,(c+u)/2,0]
  },r()),t.add("steel_dark",tt(l+.01,.02,f*2+.01,.006),{
    p:[a,c+.004,0]
  },.5);
  let h=[.075,.075,.1,.13,.19],p=1+t.seed%3,d=u-.03;
  h.forEach((y,b)=>{
    let g=b===p?.05:i()<.3?.004:0,E=d-y/2;
    if(t.add(s,tt(l-.05,y-.01,.014,.004),{
      p:[a,E,f+.005+g]
    },r(i.range(.9,1))),t.add("aluminium",tt(l-.09,.016,.016,.004),{
      p:[a,E+y/2-.02,f+.019+g]
    },.85),g>.01){
      t.add("steel_dark",ot(l-.07,y-.02,g),{
        p:[a,E,f+g/2]
      },.4),t.add("polymer_black",ot(l-.08,.004,g),{
        p:[a,E+y/2-.012,f+g/2]
      },.3);
      for(let M=0;
      M<4;
      M++)t.add("steel_bare",V0([a-.25+M*.15,E+y/2-.016,f+.008],[a-.23+M*.15,E+y/2-.014,f+g-.012],.007,5,!0),null,.8)
    }
    d-=y
  }),t.add("steel_bare",vt(.011,.011,.008,8),{
    p:[a+l/2-.06,u-.016,f+.004],r:[gt,0,0]
  },.8),t.add("rubber",ot(l-.04,.006,f*2-.04),{
    p:[a,u+.003,0]
  },.9),t.add(s,tt(l,.03,.014,.004),{
    p:[a,u+.013,-f+.007]
  },r(.95));
  for(let y of[1,-1])t.add(s,tt(.014,.03,f*2,.004),{
    p:[a+y*(l/2-.007),u+.013,0]
  },r(.95));
  t.add("aluminium",bn([[a-l/2,.56,-.17],[-.41,.6,-.17],[-.435,.73,-.17],[-.435,.73,.17],[-.41,.6,.17],[a-l/2,.56,.17]],.012,6,!1,.2),null,.85);
  for(let y of[1,-1])for(let b of[1,-1]){
    t.push({
      p:[a+y*(l/2-.07),0,b*(f-.06)],r:[0,y>0?i()*6:0,0]
    }),t.add("steel_galv",tt(.08,.008,.07,.002),{
      p:[0,.119,0]
    },.7);
    for(let g of[1,-1])t.add("steel_galv",ea([0,.117,g*.022],[.02,.05,g*.022],.035,.004,0,!0),null,.65);
    t.add("rubber",vt(.05,.05,.03,12),{
      p:[.02,.05,0],r:[gt,0,0]
    },.9),t.add("steel_galv",vt(.02,.02,.034,6),{
      p:[.02,.05,0],r:[gt,0,0]
    },.6),t.pop()
  }
  t.label(e.label||"MAINT "+(1+t.seed%2),{
    color:"white",font:"stencil",distress:.4
  },.3,.07,{
    p:[a+l/2+.002,.6,0],r:[0,gt,0]
  }),t.decal(n.mats.decal("logo_d"),.2,{
    p:[a+l/2+.002,.42,0],r:[0,gt,0]
  }),t.decal(n.mats.decal("grime_streak"),.3,{
    p:[a,.45,-f-.002],r:[0,Vt,0]
  });
  let m=u+.006;
  t.push({
    p:[a-.18,m,.08],r:[0,.5,0]
  }),t.add("steel_bare",tt(.2,.006,.02,.002),{
    p:[0,.004,0]
  },.9),t.add("steel_bare",Ul(.016,.006,4,10),{
    p:[.11,.005,0],r:[gt,0,0]
  },.9),t.add("steel_bare",Ul(.017,.006,4,7,Vt*1.4),{
    p:[-.112,.005,0],r:[gt,0,2.2]
  },.9),t.pop(),t.push({
    p:[a+.02,m,-.1],r:[0,-.3,0]
  }),t.add("wood_pallet",V0([-.14,.014,0],[.12,.016,0],.012,6,!0,.01),null,.9),t.add("steel_dark",tt(.032,.03,.1,.006),{
    p:[.125,.017,.005]
  },.8),t.pop(),t.push({
    p:[a+.2,m,.1],r:[0,.12,0]
  }),t.add("polymer_black",tt(.22,.014,.05,.004),{
    p:[0,.007,0]
  },.6);
  for(let y=0;
  y<6;
  y++)t.add("steel_bare",vt(.008+y*.0014,.008+y*.0014,.03,8),{
    p:[-.085+y*.034,.029,0]
  },.9);
  t.pop(),t.add("plastic_blue",vt(.032,.032,.13,12),{
    p:[a+.28,m+.065,-.12]
  },.9),t.add("steel_bare",hs([[.032,0],[.028,.012],[.014,.018],[.014,.018],[.014,.03],[0,.03]],10),{
    p:[a+.28,m+.13,-.12]
  },.9),t.add("plastic_red",vt(.012,.012,.014,8),{
    p:[a+.28,m+.165,-.12]
  },.95),t.add("paint_yellow",V0([a-.3,m+.012,-.13],[a-.2,m+.012,-.16],.014,7,!0),null,.9),t.add("steel_bare",V0([a-.2,m+.012,-.16],[a-.08,m+.01,-.196],.004,5,!0),null,.9);
  let x=uo(.2,.02,.15,.009,4,3,4),v=i()*9;
  return fo(x,y=>{
    y.y+=.012*O0(y.x*30+v,y.z*30)*(y.y>0?1:0),y.x+=.012*(O0(y.z*20,v)-.5)
  }),t.add(t.mat("glove_fabric",{
    color:8203044
  }),Cr(x),{
    p:[a-.26,m+.01,.12],r:[0,.8,0]
  },.9),t.finish()
}
function cw(n){
  n("forklift",(e,t={})=>sP(e,t)),n("generator",(e,t={})=>oP(e,t)),n("dumpster",(e,t={})=>rP(e,t)),n("toolbox_cart",(e,t={})=>aP(e,t))
}
nw(Si);
ow(Si);
cw(Si);
var Av={};
ar(Av,{
  create:()=>Pg,showcase:()=>mP
});