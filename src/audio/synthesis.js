var at=Math.PI*2;
function as(n){
  let e=n>>>0;
  return()=>{
    e|=0,e=e+1831565813|0;
    let t=Math.imul(e^e>>>15,1|e);
    return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296
  }
}
function Gv(n){
  let e=2166136261;
  for(let t=0;
  t<n.length;
  t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);
  return e>>>0
}
var it=(n,e)=>new Float32Array(Math.max(1,Math.round(n*e))),Dt=(n,e,t)=>e+(t-e)*n(),qt=n=>440*Math.pow(2,(n-69)/12);
function e0(n,e,t){
  let i=it(n,e);
  for(let s=0;
  s<i.length;
  s++)i[s]=t()*2-1;
  return i
}
function mu(n,e,t,i){
  let s=at*Math.max(10,Math.min(e,i*.47))/i,o=Math.cos(s),r=Math.sin(s),a=r/(2*t),l,c,u,f=1+a,h=-2*o,p=1-a;
  return n==="lp"?(l=(1-o)/2,c=1-o,u=l):n==="hp"?(l=(1+o)/2,c=-(1+o),u=l):(l=a,c=0,u=-a),[l/f,c/f,u/f,h/f,p/f]
}
function kt(n,e,t,i,s){
  let[o,r,a,l,c]=mu(e,t,i,s),u=0,f=0;
  for(let h=0;
  h<n.length;
  h++){
    let p=n[h],d=o*p+u;
    u=r*p-l*d+f,f=a*p-c*d,n[h]=d
  }
  return n
}
function y0(n,e,t,i,s,o=1){
  let r=n.length;
  for(let a=0;
  a<o;
  a++){
    let l=0,c=0,u=null;
    a>0&&(l=y0.z1,c=y0.z2);
    let f=a===o-1?n:null;
    for(let h=0;
    h<r;
    h++){
      (h&31)===0&&(u=mu(e,t(h/r),typeof i=="function"?i(h/r):i,s));
      let p=n[h],d=u[0]*p+l;
      l=u[1]*p-u[3]*d+c,c=u[2]*p-u[4]*d,f&&(f[h]=d)
    }
    y0.z1=l,y0.z2=c
  }
  return n
}
var ei=(n,e,t=1)=>i=>n*Math.pow(e/n,Math.pow(i,t));
function Mn(n,e,t){
  for(let i=0;
  i<n.length;
  i++)n[i]*=t(i/e);
  return n
}
var ms=(n,e=0)=>e>0?t=>(1-Math.exp(-t/e))*Math.exp(-t/n):t=>Math.exp(-t/n);
function Se(n,e,t,i,s){
  let o=Math.round(t*s),r=Math.min(e.length,n.length-o);
  for(let a=Math.max(0,-o);
  a<r;
  a++)n[o+a]+=e[a]*i;
  return n
}
function Ni(n,e,t,i,s){
  let o=n.length,r=Math.round(t*s)%o;
  r<0&&(r+=o);
  for(let a=0;
  a<e.length;
  a++)n[r]+=e[a]*i,++r>=o&&(r=0);
  return n
}
function Pr(n){
  let e=0;
  for(let t=0;
  t<n.length;
  t++){
    let i=Math.abs(n[t]);
    i>e&&(e=i)
  }
  return e
}
function ls(n,e){
  for(let t=0;
  t<n.length;
  t++)n[t]*=e;
  return n
}
function fi(n,e){
  let t=1/Math.tanh(e);
  for(let i=0;
  i<n.length;
  i++)n[i]=Math.tanh(n[i]*e)*t;
  return n
}
function n6(n,e,t,i){
  let s=Math.min(n.length>>1,Math.round(t*e)),o=Math.min(n.length>>1,Math.round(i*e));
  for(let r=0;
  r<s;
  r++)n[r]*=r/s;
  for(let r=0;
  r<o;
  r++){
    let a=r/o;
    n[n.length-1-r]*=a*a
  }
  return n
}
function xt(n,e,t,i,s={}){
  let o=e0(n,t,e);
  s.hp&&kt(o,"hp",s.hp,.707,n),s.lp&&kt(o,"lp",s.lp,.707,n),s.bp&&kt(o,"bp",s.bp,s.q||1,n),Mn(o,n,ms(i,s.att||0));
  let r=Pr(o);
  return r>0?ls(o,1/r):o
}
function Gn(n,e,t,i,s,o,r=6e-4){
  let a=it(n,e),l=0;
  for(let c=0;
  c<a.length;
  c++){
    let u=c/n;
    l+=at*(i+(t-i)*Math.exp(-u/s))/n,a[c]=Math.sin(l)*Math.exp(-u/o)*(1-Math.exp(-u/r))
  }
  return a
}
function Va(n,e,t,i,s=!0){
  let o=it(n,e),r=0,a=o.length;
  for(let l=0;
  l<a;
  l++){
    let c=l/a;
    r+=at*t*Math.pow(i/t,c)/n,o[l]=Math.sin(r)*(s?Math.sin(Math.PI*c):1)
  }
  return o
}
function Xt(n,e,t,i){
  let s=it(n,e);
  for(let[r,a,l]of t){
    if(r>n*.46)continue;
    let c=at*r/n,u=i?i()*at:0,f=Math.exp(-1/(a*n)),h=2*f*Math.cos(c),p=f*f,d=Math.min(s.length,Math.ceil(Math.log(1e-5/Math.max(l,1e-5))/Math.log(f))+1),m=l/f*Math.sin(u-c),x=l*Math.sin(u);
    for(let v=0;
    v<d;
    v++){
      s[v]+=x;
      let y=h*x-p*m;
      m=x,x=y
    }
  }
  let o=Math.min(s.length,Math.round(4e-4*n));
  for(let r=0;
  r<o;
  r++)s[r]*=r/o;
  return s
}
function Wa(n,e,t,i,s={}){
  let o=it(n,t),r=s.from||0,a=s.fall||1;
  for(let l=0;
  l<i;
  l++){
    let c=r+(t-r-.02)*Math.pow(e(),a),u=Math.round(c*n),f=Math.round(Dt(e,s.minLen||.001,s.maxLen||.004)*n),h=Dt(e,.2,1)*(s.ampFall?Math.exp(-c/s.ampFall):1);
    for(let p=0;
    p<f&&u+p<o.length;
    p++)o[u+p]+=(e()*2-1)*h*Math.exp(-4*p/f)
  }
  return s.hp&&kt(o,"hp",s.hp,.707,n),s.lp&&kt(o,"lp",s.lp,.707,n),s.bp&&kt(o,"bp",s.bp,s.q||1,n),o
}
function t5(n,e,t){
  let i=n.length-e,s=new Float32Array(e);
  s.set(n.subarray(0,e));
  for(let o=0;
  o<i;
  o++){
    let r=(o+.5)/i,a=t?Math.sin(r*Math.PI/2):r,l=t?Math.cos(r*Math.PI/2):1-r;
    s[o]=n[o]*a+n[e+o]*l
  }
  return s
}
function gu(n,e,t,i,s=.4){
  let o=e0(n,e+s,t);
  return i(o),t5(o,Math.round(n*e),!0)
}
function qv(n,...e){
  let t=new Float32Array(n);
  for(let[i,s]of e)for(let o=0;
  o<Math.min(n,i.length);
  o++)t[o]+=i[o]*s;
  return t
}
var C0=(n,e=1)=>{
  let t=Pr(n);
  return t>0?ls(n,e/t):n
};
function n5(n,e){
  let t=it(n,e*12);
  for(let i=0;
  i<t.length;
  i++){
    let s=i/n/e;
    t[i]=(1-s)*Math.exp(-s)
  }
  return t
}
function s6(n,e,t,i,s,o){
  let r=Math.exp(-1/(s*e)),a=Math.exp(-1/(o*e)),l=1/i-1,c=0;
  for(let u=0;
  u<n.length;
  u++){
    let f=Math.abs(n[u]);
    c=f>c?r*c+(1-r)*f:a*c+(1-a)*f,c>t&&(n[u]*=Math.pow(c/t,l))
  }
  return n
}
function JP(n,e,t,i,s=1){
  let o=Math.max(1,Math.round(t*e)),r=new Float32Array(n.length);
  for(let l=0;
  l<n.length;
  l++)r[l]=n[l]+(l>=o?r[l-o]*i:0);
  let a=1-i*.5;
  for(let l=0;
  l<n.length;
  l++)n[l]=n[l]*(1-s)+r[l]*a*s;
  return n
}
function Fn(n,e,t,i={}){
  let s=.004;
  for(let a of t)s=Math.max(s,a[1]);
  let o=it(n,Math.min(.5,s*7+.004)),r=i.jit==null?.02:i.jit;
  return Se(o,Xt(n,o.length/n,t.map(([a,l,c])=>[a*(1+(e()*2-1)*r),l,c]),e),0,i.ring==null?.6:i.ring,n),i.tick!==0&&Se(o,xt(n,e,.006,i.tickTau||9e-4,{
    hp:i.hp||2500
  }),0,i.tick==null?.7:i.tick,n),o
}
function h1(n,e,t,i,s,o={}){
  let r=e0(n,t,e),a=o.q||1.8,l=o.rough||200,c=o.rough1||l,u=r.length;
  if(y0(r,"bp",ei(i,s,o.curve||1),a,n),o.hi){
    let m=e0(n,t,e);
    y0(m,"bp",ei(i*2.37,s*2.37,o.curve||1),a*1.5,n);
    for(let x=0;
    x<u;
    x++)r[x]+=m[x]*o.hi
  }
  let f=.5,h=.5,p=0,d=o.env||(m=>Math.sin(Math.PI*Math.pow(m,.7)));
  for(let m=0;
  m<u;
  m++){
    let x=m/u;
    m>=p&&(h=.2+e()*.8,p=m+n/(l+(c-l)*x)*(.6+e()*.8)),f+=(h-f)*.03,r[m]*=f*d(x)
  }
  return C0(r)
}
function Yv(n,e,t,i,s,o){
  let r=e0(n,t,e),a=r.length;
  y0(r,"bp",ei(i,s),.7,n);
  let l=e0(n,t,e);
  kt(l,"lp",420,.7,n);
  let c=.4,u=.6,f=0,h=.5,p=.5;
  for(let d=0;
  d<a;
  d++){
    let m=d/a;
    d>=f&&(u=.15+e()*.85,f=d+n*(.006+e()*.016)),(d&63)===0&&(p=.5+e()*.5),c+=(u-c)*.004,h+=(p-h)*.05,r[d]=(r[d]*c*h+l[d]*.9*c)*o(m)
  }
  return C0(r)
}
var hi=(n,e,t=28)=>kt(n,"hp",t,.707,e);
function o6(n,e,t,i=.72,s=.0012){
  for(let o=0;
  o<n.length;
  o++)n[o]*=i+(1-i)*Math.exp(-Math.max(0,o/e-t)/s);
  return n
}
var d1=(n,e=1)=>t=>Math.pow(t<n?t/n:(1-t)/(1-n),e),QP={
  len:.64,n:5,pitch:[1,.965,1.035,.985,1.018],bright:[1,1.07,.94,1.04,.97],layers:[[85,220,1.75,.115,.125],[220,950,2.2,.1,.052],[950,5e3,1.5,.055,.026]],hold:.022,holdTau:.0095,drive:1.6,tPlus:4e-4,blast:2.5,f0:150,f1:62,tauF:.03,tauA:.055,thump:.2,lpEnd:800,lpMid:2600,lpMidTau:.07,lpTop:15e3,lpTopTau:.0028,shelfF:230,shelf:.55,plateau:.8,reDrive:1.5,mech:[[.021,.05,[[2180,.007,1],[3460,.006,.7],[1840,.009,.5]],3e3],[.058,.07,[[1930,.009,1],[2910,.007,.75],[4380,.005,.5],[860,.014,.4]],2400]],spring:[[706,.055,1],[1418,.035,.4]],springG:.02
},eI={
  len:.44,n:4,pitch:[1,1.04,.962,1.02],bright:[1,.95,1.06,1.02],layers:[[100,270,1.3,.16,.055],[270,1400,2.2,.2,.038],[1400,5500,1.8,.12,.016]],hold:.01,holdTau:.005,drive:1.5,tPlus:45e-5,blast:2.5,f0:230,f1:105,tauF:.014,tauA:.028,thump:.25,lpEnd:1e3,lpMid:2200,lpMidTau:.04,lpTop:15e3,lpTopTau:.0024,shelfF:260,shelf:.2,plateau:.78,reDrive:1.5,mech:[[.016,.09,[[2920,.006,1],[4410,.005,.8],[1650,.007,.4]],3400],[.046,.12,[[3380,.008,1],[5180,.007,.8],[1230,.01,.35]],3e3]],spring:[[1180,.02,1],[2390,.012,.4]],springG:.015
};
function r6(n,e,t,i){
  let s=t%i.n,o=i.pitch[s],r=i.bright[s],a=5e-4,l=it(n,i.len),c=l.length-Math.round(.004*n),u=new Float32Array(c);
  for(let[p,d,m,x,v]of i.layers){
    let y=new Float32Array(c);
    for(let R=0;
    R<c;
    R++)y[R]=e()*2-1;
    kt(y,"hp",p*o,.707,n),kt(y,"hp",p*o,.707,n),kt(y,"lp",d*o*r,.707,n);
    let b=0,g=Math.min(c,Math.round(.12*n));
    for(let R=0;
    R<g;
    R++)b+=y[R]*y[R];
    let E=1/Math.sqrt(b/g+1e-12),M=Math.exp(-1/(v*n)),_=Math.exp(-1/(i.holdTau*n)),T=Math.round(i.hold*n),w=x,S=m;
    for(let R=0;
    R<c;
    R++)u[R]+=y[R]*E*(S+w),w*=M,R>=T&&(S*=_)
  }
  Se(u,Gn(n,.3,i.f0*o,i.f1*o,i.tauF,i.tauA,.001),0,i.thump,n),Se(u,n5(n,i.tPlus/o),0,i.blast,n);
  for(let p=0;
  p<c;
  p++)u[p]=Math.tanh(u[p]*i.drive);
  let f=p=>{
    let d=p*c/n;
    return(i.lpEnd+i.lpMid*Math.exp(-d/i.lpMidTau))*r+i.lpTop*Math.exp(-d/i.lpTopTau)
  };
  y0(u,"lp",f,.6,n),y0(u,"lp",f,.6,n);
  let h=Float32Array.from(u);
  kt(h,"lp",i.shelfF,.707,n);
  for(let p=0;
  p<c;
  p++)u[p]+=h[p]*i.shelf;
  hi(u,n,30);
  {
    let p=0,d=Math.round(.004*n),m=Math.round((i.hold+.004)*n);
    for(let x=d;
    x<m;
    x++)p+=u[x]*u[x];
    ls(u,i.plateau/Math.sqrt(p/(m-d)+1e-12))
  }
  fi(u,i.reDrive),Se(l,u,a,1,n);
  for(let p=0;
  p<i.mech.length;
  p++){
    let[d,m,x,v]=i.mech[p],y=a+d*Dt(e,.94,1.06);
    Se(l,Fn(n,e,x.map(([b,g,E])=>[b*o,g,E]),{
      hp:v,tick:.6,ring:.7
    }),y,m,n),p===i.mech.length-1&&Se(l,Xt(n,.22,i.spring.map(([b,g,E])=>[b*o,g,E]),e),y+.002,i.springG,n)
  }
  return l
}
var a6=(n,e,t)=>r6(n,e,t,QP),l6=(n,e,t)=>r6(n,e,t,eI),ql=n=>Math.pow(10,n/20),c6=(n,e)=>{
  for(let t=0;
  t<n.length;
  t++)n[t]=e*Math.tanh(n[t]/e);
  return n
},xu=(n,e,t)=>{
  let i=0;
  e=Math.max(0,e|0),t=Math.min(n.length,t|0);
  for(let s=e;
  s<t;
  s++)i+=n[s]*n[s];
  return Math.sqrt(i/Math.max(1,t-e))
};
function i6(n,e){
  let t=Math.round(.01*e),i=Math.round(.002*e),s=0;
  for(let o=0;
  o+t<=n.length;
  o+=i)s=Math.max(s,xu(n,o,o+t));
  return s
}
function u6(n,e,t,i){
  let s=Math.floor(e()*1e9),o=as(s),r=i.len,a=i.ref,l=i.slaps[t%i.slaps.length].map(([m,x,v,y,b])=>{
    let g=e0(n,.16,o);
    return kt(g,"hp",300,.7,n),kt(g,"lp",v,.7,n),Mn(g,n,E=>(1-Math.exp(-E/.002))*(E<i.slapHold?1:Math.exp(-(E-i.slapHold)/i.slapTau))),C0(g),JP(g,n,b/1e3,.5,.7),Se(g,Xt(n,.1,[[Dt(o,110,190),.05,1],[Dt(o,240,420),.035,.6]],o),.002,.12,n),{
      b:ls(g,a*ql(x)/i6(g,n)),t:m-.007,pan:y
    }
  }),c=e0(n,r,o),u=xt(n,o,.6,.14,{
    hp:80,lp:650,att:.04
  });
  ls(u,a*ql(i.far)/i6(u,n));
  let f=e0(n,r-.1,o);
  kt(f,"lp",130,.7,n),kt(f,"hp",34,.7,n),Mn(f,n,m=>(1-Math.exp(-m/.05))*Math.exp(-Math.pow(m/i.lateT,2))),ls(f,a*ql(i.rumble)/xu(f,.1*n,.3*n));
  let h=Math.round(.1*n),p=Math.round(.2*n),d=m=>{
    let x=as(s+101+m*977),v=it(n,r),y=m?1:-1,b=e0(n,r,x),g=it(n,r);
    for(let M=0;
    M<g.length;
    M++)g[M]=c[M]*.72+b[M]*.68;
    y0(g,"lp",ei(i.lp0,i.lp1,.55),.6,n),kt(g,"hp",140,.7,n);
    let E=Float32Array.from(g);
    Mn(E,n,M=>(1-Math.exp(-M/.003))*Math.exp(-M/i.earlyTau)),Mn(g,n,M=>(1-Math.exp(-M/.03))*Math.exp(-Math.pow(M/i.lateT,2))),Se(v,E,.004,a*ql(i.early)/xu(E,0,.05*n),n),Se(v,g,.004,a*ql(i.floor)/xu(g,h,p),n);
    for(let M of l)Se(v,M.b,M.t+(M.pan*y>0?0:Math.abs(M.pan)*9e-4),1+.4*M.pan*y,n);
    return Se(v,u,i.farT+(m?7e-4:0),m?.85:1.1,n),Se(v,f,.03,1,n),c6(v,i.ceil)
  };
  return[d(0),d(1)]
}
function f6(n,e,t,i){
  let s=Math.floor(e()*1e9),o=as(s),r=i.len,a=i.ref,l=e0(n,r,o),c=18,u=[];
  for(let m=0;
  m<c;
  m++)u.push([.006+.085*Math.pow((m+o())/c,1.3),Math.pow(.9,m)*Dt(o,.6,1.1),o()*2-1,Dt(o,3200,7500)]);
  let f=t&1?.051:.046,h=Math.round(.1*n),p=Math.round(.2*n),d=m=>{
    let x=as(s+211+m*613),v=it(n,r),y=m?1:-1,b=it(n,.5);
    for(let[_,T,w,S]of u)Se(b,xt(n,x,.03,.005,{
      hp:350,lp:S,att:4e-4
    }),_+(w*y>0?0:6e-4),T*(1+.4*w*y),n);
    for(let _=1;
    _<8;
    _++)Se(b,xt(n,x,.04,.007,{
      hp:600,lp:5200/(1+_*.3)
    }),f*_*(m?1.012:.99),.45*Math.pow(.72,_),n);
    Se(v,b,0,a*ql(i.early)/xu(b,0,.05*n),n);
    let g=e0(n,r,x),E=it(n,r);
    for(let _=0;
    _<E.length;
    _++)E[_]=l[_]*.7+g[_]*.7;
    y0(E,"lp",ei(i.lp0,i.lp1,.5),.6,n),kt(E,"hp",170,.7,n),Mn(E,n,ms(i.tau,.006));
    let M=a*ql(i.level)/xu(E,h,p);
    Se(v,E,.004,M,n);
    for(let[_,T]of[[57,1],[86,.8],[123,.6],[171,.4]]){
      let w=e0(n,Math.min(r-.05,.9),x);
      kt(w,"bp",_*(t&1?1.05:1),8,n),Mn(w,n,ms(i.tau*1.25,.02)),Se(v,w,.01,T*a*ql(i.modes)/xu(w,h,p),n)
    }
    return c6(v,i.ceil)
  };
  return[d(0),d(1)]
}
var tI=[[[.078,-11.6,4400,-.8,2.7],[.124,-11.6,3400,.7,3.6],[.171,-12,2500,-.3,2.2],[.262,-19,1500,.5,4.1]],[[.084,-11.4,4200,.8,3.1],[.131,-11.6,3600,-.6,2.4],[.177,-12,2400,.35,3.9],[.286,-19,1400,-.5,2.9]]],nI={
  len:2.2,ref:.7,ceil:.75,slaps:tI,slapHold:.024,slapTau:.009,lp0:3600,lp1:600,early:-15,earlyTau:.03,floor:-14.1,lateT:.8,farT:.42,far:-18,rumble:-22
},iI={
  len:1.5,ref:.53,slaps:[[[.076,-11.8,5200,-.7,2.1],[.121,-12,3900,.75,2.9],[.168,-12.8,2800,-.25,3.4]]],slapHold:.015,slapTau:.008,ceil:.6,lp0:4400,lp1:700,early:-15,earlyTau:.03,floor:-14.6,lateT:.55,farT:.34,far:-22,rumble:-28
},sI={
  len:1.3,ref:.7,ceil:.7,lp0:7800,lp1:1300,tau:.15,early:-13,level:-9,modes:-21
},oI={
  len:.9,ref:.53,ceil:.55,lp0:8500,lp1:1700,tau:.105,early:-13,level:-10,modes:-27
},h6=(n,e,t)=>u6(n,e,t,nI),d6=(n,e,t)=>f6(n,e,t,sI),p6=(n,e,t)=>u6(n,e,t,iI),m6=(n,e,t)=>f6(n,e,t,oI);
function g6(n,e){
  let t=it(n,.2),i=5e-4;
  return Se(t,Fn(n,e,[[2260,.005,1],[3640,.0045,.75],[5880,.003,.5],[8100,.002,.3]],{
    hp:2200,tick:.9
  }),i,1,n),Se(t,Xt(n,.05,[[640,.009,1],[1180,.007,.6]],e),i,.3,n),Se(t,xt(n,e,.02,.004,{
    lp:900
  }),i,.22,n),Se(t,Fn(n,e,[[3050,.003,1],[4700,.0025,.6]],{
    hp:3200,tick:.5
  }),i+.0125,.16,n),Se(t,Xt(n,.18,[[742,.04,1],[1493,.028,.45],[2260,.016,.2]],e),i+.002,.045,n),hi(t,n,60)
}
function x6(n,e){
  let t=it(n,.14),i=5e-4;
  return Se(t,Fn(n,e,[[3480,.0038,1],[5350,.003,.7],[7900,.0022,.45],[1950,.005,.4]],{
    hp:3e3,tick:.8
  }),i,1,n),Se(t,Xt(n,.03,[[980,.006,1],[1620,.005,.5]],e),i,.22,n),Se(t,Fn(n,e,[[4300,.0025,1],[6600,.002,.5]],{
    hp:3800,tick:.5
  }),i+.009,.14,n),Se(t,Xt(n,.09,[[1310,.018,1],[2650,.012,.4]],e),i+.002,.03,n),hi(t,n,90)
}
function v6(n,e){
  let t=it(n,.38),i=.003;
  Se(t,Fn(n,e,[[3340,.004,1],[5210,.003,.6],[1880,.006,.45],[7600,.002,.3]],{
    hp:2600,tick:.75
  }),i,.62,n),Se(t,h1(n,e,.17,2700,1450,{
    rough:210,rough1:130,env:d1(.25,.8)
  }),i+.018,.4,n);
  let s=e0(n,.24,e);
  kt(s,"hp",4200,.7,n),Mn(s,n,a=>Math.pow(Math.sin(Math.PI*a/.24),2)),Se(t,C0(s),i+.05,.075,n);
  let o=e0(n,.22,e);
  y0(o,"bp",ei(520,260),.8,n),Mn(o,n,a=>Math.pow(Math.sin(Math.PI*a/.22),2)),Se(t,C0(o),i+.08,.1,n);
  let r=i+.2;
  return Se(t,Xt(n,.12,[[418,.026,1],[1135,.016,.6],[2280,.009,.4],[3420,.005,.25]],e),r,.3,n),Se(t,xt(n,e,.05,.009,{
    lp:1e3
  }),r,.3,n),Se(t,xt(n,e,.004,8e-4,{
    hp:2800
  }),r,.18,n),hi(t,n,70)
}
function y6(n,e){
  let t=it(n,.26),i=.004;
  Se(t,Fn(n,e,[[2210,.004,1],[3580,.003,.6]],{
    hp:2400,tick:.5
  }),i,.3,n),Se(t,Xt(n,.06,[[520,.014,1],[1240,.009,.5]],e),i,.26,n),Se(t,h1(n,e,.19,1e3,3300,{
    rough:140,rough1:320,hi:.35,env:s=>Math.pow(s,.8)*(s>.93?(1-s)/.07:1)
  }),i+.012,.62,n);
  for(let[s,o]of[[.085,.14],[.142,.2]])Se(t,Fn(n,e,[[2850,.003,1],[4420,.0025,.6]],{
    hp:3e3,tick:.6
  }),i+s,o,n);
  return Se(t,xt(n,e,.03,.006,{
    bp:720,q:1
  }),i+.2,.22,n),hi(t,n,70)
}
function b6(n,e){
  let t=it(n,.21),i=8e-4,s=i+.031;
  return Se(t,Fn(n,e,[[2390,.0055,1],[3760,.0045,.75],[5640,.0035,.5],[1270,.007,.45]],{
    hp:2400,tick:.95,tickTau:8e-4
  }),i,.62,n),Se(t,Gn(n,.08,172,74,.014,.02,8e-4),i,.5,n),Se(t,xt(n,e,.04,.008,{
    lp:720
  }),i,.3,n),Se(t,Xt(n,.07,[[432,.016,1],[915,.011,.6]],e),i,.2,n),Se(t,Fn(n,e,[[3130,.011,1],[4690,.009,.85],[7160,.006,.55],[1890,.012,.5],[9420,.0035,.3]],{
    hp:2800,tick:1.1,tickTau:.001
  }),s,1.05,n),Se(t,xt(n,e,.012,.0022,{
    bp:2600,q:.8
  }),s,.4,n),Se(t,Xt(n,.16,[[1485,.028,1],[2215,.024,.6],[3320,.016,.35]],e),s+8e-4,.11,n),hi(fi(C0(t),1.5),n,45)
}
function M6(n,e,t){
  let i=t===1,s=i?.085:.15,o=it(n,i?.16:.26),r=.001;
  Se(o,Fn(n,e,[[2710,.004,1],[4130,.003,.6],[1560,.006,.4]],{
    hp:2600,tick:.7
  }),r,i?.4:.45,n),Se(o,h1(n,e,s,1350,i?2e3:2650,{
    rough:260,rough1:420,hi:.5,q:2.2,env:u=>.35+.65*u
  }),r+.006,.34,n);
  let a=i?4:8;
  for(let u=0;
  u<a;
  u++){
    let f=(u+.5)/a,h=r+.01+s*Math.pow(f,.85),p=1900+1500*f;
    Se(o,Fn(n,e,[[p,.003,1],[p*1.62,.0025,.6],[p*2.71,.0018,.3]],{
      hp:2800,tick:.6,jit:.04
    }),h,.2+.2*f,n)
  }
  let l=it(n,s),c=0;
  for(let u=0;
  u<l.length;
  u++){
    let f=u/l.length;
    c+=at*(470+300*f)/n,l[u]=(Math.sin(c)+.4*Math.sin(2.02*c))*f*Math.min(1,(1-f)*12)
  }
  if(Se(o,l,r+.008,.055,n),i)Se(o,xt(n,e,.02,.004,{
    bp:1500,q:1
  }),r+.012+s,.3,n);
  else{
    let u=r+.012+s;
    Se(o,Fn(n,e,[[1660,.012,1],[2750,.01,.7],[4210,.006,.5],[6300,.004,.3]],{
      hp:2e3,tick:1
    }),u,.75,n),Se(o,Gn(n,.05,205,100,.012,.014,8e-4),u,.35,n)
  }
  return hi(fi(C0(o),1.2),n,60)
}
function _6(n,e){
  let t=it(n,.33),i=8e-4,s=i+.019;
  Se(t,Fn(n,e,[[2950,.003,1],[4580,.0025,.6]],{
    hp:3e3,tick:.6
  }),i,.11,n);
  let o=e0(n,.018,e);
  return y0(o,"bp",ei(1700,5600),2.5,n),Mn(o,n,r=>Math.pow(r/.018,1.6)),Se(t,C0(o),i+.001,.16,n),Se(t,Mn(Va(n,.018,850,2500,!1),n,r=>Math.pow(r/.018,2)),i+.001,.05,n),Se(t,xt(n,e,.02,.0016,{
    hp:1400
  }),s,1.15,n),Se(t,xt(n,e,.04,.007,{
    hp:500,lp:1900
  }),s,.95,n),Se(t,Xt(n,.08,[[820,.012,1],[1240,.011,.9],[1710,.009,.7]],e),s,.4,n),Se(t,Gn(n,.07,255,104,.01,.02,6e-4),s,.55,n),Se(t,Xt(n,.2,[[2290,.024,1],[3420,.02,.85],[4640,.016,.6],[2880,.018,.5],[6410,.008,.35],[8350,.005,.25]].map(([r,a,l])=>[r*Dt(e,.985,1.015),a,l]),e),s,.46,n),Se(t,Xt(n,.28,[[706,.07,1],[1421,.045,.35]],e),s+.002,.07,n),hi(fi(C0(t),1.6),n,45)
}
function w6(n,e){
  let t=it(n,.27),i=.003;
  Se(t,Fn(n,e,[[4120,.0035,1],[6340,.0028,.6],[2480,.005,.4]],{
    hp:3200,tick:.7
  }),i,.6,n),Se(t,h1(n,e,.09,3100,2050,{
    rough:300,rough1:200,hi:.4,q:2.4,env:d1(.2,.8)
  }),i+.012,.42,n),Se(t,Xt(n,.1,[[3320,.02,1],[5150,.014,.5]],e),i+.02,.05,n);
  let s=e0(n,.14,e);
  return kt(s,"hp",4500,.7,n),Mn(s,n,o=>Math.pow(Math.sin(Math.PI*o/.14),2)),Se(t,C0(s),i+.04,.05,n),Se(t,Fn(n,e,[[1720,.008,1],[2960,.006,.6],[690,.012,.5]],{
    hp:2600,tick:.4
  }),i+.108,.3,n),hi(t,n,90)
}
function E6(n,e){
  let t=it(n,.19),i=.003;
  return Se(t,Fn(n,e,[[2900,.0035,1],[4650,.003,.6]],{
    hp:2800,tick:.5
  }),i,.3,n),Se(t,h1(n,e,.115,1650,4300,{
    rough:220,rough1:420,hi:.4,q:2.2,env:s=>Math.pow(s,.7)*(s>.92?(1-s)/.08:1)
  }),i+.01,.6,n),Se(t,Fn(n,e,[[3700,.003,1],[5600,.0025,.5]],{
    hp:3200,tick:.6
  }),i+.07,.16,n),hi(t,n,90)
}
function S6(n,e){
  let t=it(n,.15),i=8e-4,s=i+.013;
  return Se(t,Fn(n,e,[[2620,.004,1],[4050,.0035,.7],[1480,.006,.4]],{
    hp:2600,tick:.8
  }),i,.55,n),Se(t,Gn(n,.05,215,108,.01,.013,8e-4),i,.3,n),Se(t,xt(n,e,.03,.006,{
    hp:350,lp:1600
  }),i,.4,n),Se(t,Xt(n,.04,[[760,.008,1],[1330,.007,.7]],e),i,.25,n),Se(t,Fn(n,e,[[3610,.008,1],[5420,.0065,.75],[8130,.004,.45],[2110,.008,.4]],{
    hp:3200,tick:1
  }),s,1,n),Se(t,Xt(n,.08,[[1920,.016,1],[2870,.012,.5]],e),s+6e-4,.07,n),hi(fi(C0(t),1.4),n,60)
}
function T6(n,e){
  let t=it(n,.2),i=8e-4,s=i+.012;
  Se(t,Fn(n,e,[[3900,.0028,1],[5900,.0022,.6]],{
    hp:3400,tick:.6
  }),i,.13,n);
  let o=e0(n,.011,e);
  return y0(o,"bp",ei(2400,7200),2.5,n),Mn(o,n,r=>Math.pow(r/.011,1.5)),Se(t,C0(o),i+.001,.17,n),Se(t,xt(n,e,.012,.0011,{
    hp:2400
  }),s,1.1,n),Se(t,xt(n,e,.025,.005,{
    hp:700,lp:2400
  }),s,.8,n),Se(t,Xt(n,.05,[[1180,.008,1],[1760,.007,.8]],e),s,.3,n),Se(t,Gn(n,.04,330,165,.007,.011,5e-4),s,.32,n),Se(t,Xt(n,.12,[[3060,.012,1],[4490,.011,.85],[6920,.008,.6],[9350,.005,.35],[1710,.012,.4]].map(([r,a,l])=>[r*Dt(e,.985,1.015),a,l]),e),s,.5,n),Se(t,Xt(n,.1,[[1190,.022,1],[2400,.014,.4]],e),s+.002,.05,n),hi(fi(C0(t),1.5),n,70)
}
function $v(n,e,t,i,s,o){
  for(let r of i){
    let a=o*Dt(t,.85,1.2);
    Se(n,Fn(e,t,[[a,.005,1],[a*1.47,.004,.6],[a*2.3,.003,.3]],{
      hp:3500,tick:.4
    }),r,s*Dt(t,.5,1),e)
  }
}
function A6(n,e){
  let t=it(n,.31);
  return Se(t,Yv(n,e,.26,2500,900,d1(.32,1.2)),.004,.7,n),$v(t,n,e,[.055,.112,.168],.2,4100),Se(t,Gn(n,.07,125,68,.02,.022,.003),.215,.5,n),Se(t,xt(n,e,.05,.012,{
    lp:520
  }),.215,.45,n),Se(t,Xt(n,.05,[[610,.012,1],[1340,.008,.5]],e),.217,.14,n),hi(t,n,50)
}
function R6(n,e){
  let t=it(n,.29);
  Se(t,Yv(n,e,.22,900,2800,d1(.5,1.2)),.004,.65,n),$v(t,n,e,[.04,.097,.15],.17,4600);
  let i=.205;
  return Se(t,Xt(n,.06,[[615,.012,1],[1510,.008,.6],[2920,.005,.4]],e),i,.4,n),Se(t,xt(n,e,.02,.004,{
    lp:1400
  }),i,.45,n),Se(t,xt(n,e,.004,8e-4,{
    hp:2600
  }),i,.3,n),Se(t,Fn(n,e,[[2480,.004,1],[3900,.003,.6]],{
    hp:2800,tick:.5
  }),i+.022,.14,n),hi(t,n,60)
}
function C6(n,e,t){
  let i=it(n,.2),s=t%2===0;
  return Se(i,Yv(n,e,.17,s?1100:2300,s?2400:1200,d1(.4,1.3)),.004,.8,n),$v(i,n,e,[.03+.02*t,.11],.1,4300),hi(i,n,80)
}
var rI=[[4180,1],[6830,.7],[9760,.5],[11900,.3],[2470,.3]];
function Xv(n,e,t,i,s){
  return Xt(n,i*6,rI.map(([o,r],a)=>[o*t,i/(1+a*.35),r]),e)
}
function k6(n,e,t){
  let i=it(n,.5),s=[1,1.09,.93,1.04][t&3],o=6e-4,r=1,a=2+(t!==1?1:0);
  for(let l=0;
  l<a;
  l++){
    let c=s*(l&1?1.19:1)*Dt(e,.97,1.04);
    Se(i,Xv(n,e,c,Dt(e,.016,.03)),o,r*.5,n),Se(i,xt(n,e,.004,8e-4,{
      hp:3200
    }),o,r*.5,n),Se(i,xt(n,e,.012,.0025,{
      bp:1900,q:.8
    }),o,r*.3,n),o+=Dt(e,.085,.15)*(l?.72:1),r*=Dt(e,.42,.6)
  }
  return hi(i,n,200)
}
function P6(n,e,t){
  let i=it(n,.7),s=[1,1.11,.94][t%3],o=6e-4,r=1;
  for(let a=0;
  a<3;
  a++){
    let l=s*(a&1?1.19:1)*Dt(e,.97,1.04);
    Se(i,Xv(n,e,l,Dt(e,.045,.075)),o,r*.5,n),Se(i,xt(n,e,.003,6e-4,{
      hp:4500
    }),o,r*.55,n),Se(i,Xt(n,.3,[[1320*s,.05,1],[2130*s,.04,.6],[3350*s,.028,.4],[640*s,.03,.3]],e),o,r*.16,n),o+=Dt(e,.075,.13)*(a?.7:1),r*=Dt(e,.5,.66)
  }
  if(t!==1)for(let a=0;
  a<6;
  a++)Se(i,Xv(n,e,s*Dt(e,1,1.25),.012),o,r*.3,n),o+=.016+.004*a,r*=.75;
  return hi(i,n,200)
}
function I6(n,e,t){
  let i=it(n,2.2),s=t?.9:1,o=5e-4,r=it(n,.08);
  Se(r,n5(n,9e-4),0,1.2,n),Se(r,xt(n,e,.03,.005,{
    hp:1500
  }),0,1.5,n),fi(C0(r,2),2);
  let a=it(n,2.1);
  Se(a,Gn(n,.9,122*s,47,.08,.16,.001),0,1,n);
  let l=e0(n,1.4,e);
  y0(l,"lp",ei(3e3,240,.5),.7,n),Se(a,C0(Mn(l,n,ms(.2,.002))),0,1.3,n),Se(a,xt(n,e,.45,.08,{
    bp:500*s,q:1.2
  }),0,.8,n);
  let c=e0(n,2,e);
  kt(c,"lp",115,.7,n),Se(a,C0(Mn(c,n,ms(.45,.03))),0,.4,n);
  for(let[u,f,h]of[[.13,.3,1900],[.235,.2,1300],[.41,.12,800]])Se(a,xt(n,e,.25,.045,{
    hp:110,lp:h,att:.004
  }),u*(t?1.1:1),f,n);
  s6(C0(a),n,.3,4,5e-4,.09),fi(C0(a,1.6),1.8),Se(i,r,o,1,n),Se(i,a,o,.8,n),Se(i,C0(Wa(n,e,1.9,70,{
    from:.2,fall:1.5,hp:1500,lp:9e3,ampFall:.6,maxLen:.008
  })),0,.3,n);
  for(let u=0;
  u<5;
  u++){
    let f=Dt(e,1e3,3800);
    Se(i,Xt(n,.2,[[f,Dt(e,.02,.05),1],[f*1.61,.02,.5]],e),Dt(e,.35,1.5),Dt(e,.03,.08),n)
  }
  return o6(fi(C0(hi(i,n,22),2.2),1.6),n,o)
}
function*z6(n,e,t){
  let i=it(n,4.2),s=t?.93:1,o=5e-4,r=it(n,.12);
  Se(r,n5(n,.0014),0,1.3,n),Se(r,xt(n,e,.03,.004,{
    hp:2e3
  }),0,1.6,n),Se(r,xt(n,e,.1,.016,{
    hp:500,lp:8e3
  }),0,1.1,n),fi(C0(r,2.4),2.4);
  let a=it(n,4.1);
  Se(a,Gn(n,2.4,52*s,29,.28,.42,.004),0,1,n),Se(a,Gn(n,1.4,104*s,60,.2,.26,.002),0,.7,n),yield;
  let l=e0(n,2.6,e);
  y0(l,"lp",ei(4200,170,.45),.7,n),Se(a,C0(Mn(l,n,ms(.36,.003))),0,1.5,n),Se(a,xt(n,e,.8,.14,{
    bp:300*s,q:1
  }),0,1,n),yield;
  let c=e0(n,4,e);
  kt(c,"lp",95,.7,n),Se(a,C0(Mn(c,n,ms(1,.05))),0,1,n);
  let u=e0(n,4,e);
  y0(u,"lp",ei(420,110,.6),.7,n);
  let f=[];
  for(let d=0;
  d<6;
  d++)f.push([Dt(e,.5,2.8),Dt(e,.12,.35),Dt(e,.4,1)]);
  let h=d=>{
    let m=.3;
    for(let[x,v,y]of f){
      let b=(d-x)/v;
      m+=y*Math.exp(-b*b)
    }
    return m*Math.exp(-d/1.3)*(1-Math.exp(-d/.15))
  };
  for(let d=0,m=0,x=0;
  d<u.length;
  d++)(d&63)===0&&(m=h(d/n),x=(h((d+64)/n)-m)/64),u[d]*=m,m+=x;
  Se(a,C0(u),0,.55,n),yield;
  for(let[d,m,x]of[[.16,.42,1700],[.29,.34,1300],[.47,.26,950],[.79,.17,700],[1.22,.1,520]])Se(a,xt(n,e,.5,.05+d*.07,{
    hp:70,lp:x,att:.006
  }),d*(t?1.08:1),m,n);
  s6(C0(a),n,.4,3,5e-4,.1),fi(C0(a,1.7),1.8),Se(i,r,o,1,n),Se(i,a,o,.85,n),yield,Se(i,C0(Wa(n,e,3.4,170,{
    from:.3,fall:1.6,hp:1200,lp:9e3,ampFall:1,maxLen:.01
  })),0,.42,n);
  for(let d=0;
  d<11;
  d++){
    let m=Dt(e,900,4200);
    Se(i,Xt(n,.3,[[m,Dt(e,.02,.07),1],[m*1.61,.025,.5],[m*2.4,.012,.25]],e),Dt(e,.35,2.7),Dt(e,.04,.11),n)
  }
  let p=Dt(e,.95,1.3);
  for(let[d,m]of[[0,1],[.21,.5],[.33,.28]])Se(i,Xt(n,1,[[312*s,.2,1],[489*s,.16,.8],[744*s,.12,.6],[1183*s,.08,.4],[1735*s,.05,.3],[2620*s,.03,.2]],e),p+d,.12*m,n),Se(i,xt(n,e,.02,.004,{
    hp:900,lp:5e3
  }),p+d,.1*m,n);
  return o6(fi(C0(hi(i,n,18),2.2),1.6),n,o)
}
function D6(n,e,t){
  let i=it(n,.26),s=[1,1.08,.93][t%3],o=5e-4,r=0;
  Se(i,xt(n,e,.006,9e-4,{
    hp:4200
  }),o,.9,n);
  let a=it(n,.085);
  for(let l=0;
  l<a.length;
  l++){
    let c=l/n,u=(520+2300*Math.exp(-c/.014))*s;
    r+=u/n;
    let f=Math.sign(Math.sin(at*r))*.6+(2*(r*1.5-Math.floor(r*1.5))-1)*.5;
    a[l]=f*(.75+.25*Math.sin(at*310*c))*Math.exp(-c/.02)
  }
  return kt(a,"hp",700*s,.8,n),kt(a,"lp",5200,.8,n),Se(i,C0(a),o,1,n),Se(i,xt(n,e,.12,.022,{
    hp:2600,lp:9500,att:.0015
  }),o+.002,.5,n),Se(i,xt(n,e,.05,.009,{
    bp:1750*s,q:2.5
  }),o,.4,n),Se(i,Fn(n,e,[[3450*s,.005,1],[5300,.004,.6],[2050,.007,.4]],{
    hp:3200,tick:.5
  }),o+.024,.24,n),hi(fi(C0(i),1.5),n,350)
}
function L6(n,e,t){
  let i=it(n,.42),s=[1,.94,1.06][t%3],o=5e-4,r=0,a=0;
  Se(i,xt(n,e,.008,.0013,{
    hp:2800
  }),o,.8,n);
  let l=it(n,.17);
  for(let u=0;
  u<l.length;
  u++){
    let f=u/n,h=(150+760*Math.exp(-f/.028))*s;
    r+=h/n,a+=(h*2.76+90)/n;
    let p=2*(r-Math.floor(r))-1;
    l[u]=(p*.8+Math.sin(at*r)*Math.sin(at*a)*.9)*Math.exp(-f/.04)*(1-Math.exp(-f/6e-4))
  }
  kt(l,"hp",170,.8,n),kt(l,"lp",3600,.8,n),Se(i,C0(l),o,1,n),Se(i,Gn(n,.09,210*s,92*s,.016,.024,8e-4),o,.6,n),Se(i,xt(n,e,.07,.014,{
    bp:640*s,q:1.8
  }),o,.55,n);
  let c=e0(n,.3,e);
  return y0(c,"bp",ei(3800,1500),.9,n),Mn(c,n,ms(.065,.012)),Se(i,C0(c),o+.03,.34,n),Se(i,Fn(n,e,[[1380*s,.012,1],[2260*s,.009,.7],[3540,.006,.45]],{
    hp:1800,tick:.6
  }),o+.062,.26,n),hi(fi(C0(i),1.7),n,80)
}
function F6(n,e,t){
  let i=it(n,.32),s=e0(n,.3,e),o=[5200,4300,6100][t%3],r=[1300,1e3,1700][t%3],a=.05;
  y0(s,"bp",ei(o,r,.8),3.5,n);
  for(let l=0;
  l<s.length;
  l++){
    let c=(l/n-a)/(l/n<a?.018:.055);
    s[l]*=Math.exp(-c*c)
  }
  return Se(i,C0(s),0,1,n),Se(i,n5(n,18e-5),a-.002,.5,n),Se(i,xt(n,e,.006,7e-4,{
    hp:3500
  }),a-.002,.55,n),Se(i,Va(n,.2,o*.5,r*.6),0,.03,n),hi(i,n,300)
}
var Ci={
  bpm:96,beat:.625,bar:2.5,s16:.15625,cycleBars:8,formBars:16,sr:22050,srLo:16e3,key:"D minor (aeolian)",scale:[2,4,5,7,9,10,0],swing:.01,riserPeak:5,chords:["Dm","Bb/D","Gm/D","Dsus2 | Am7/D"],motif:{
    call:["D4","A4","Bb4","F4"],answer:["D4","G4","A4","E4"],resolve:["F4","E4","D4"]
  },cells:[[62,69],[70,65],[62,67],[69,64]],cellSecond:.9375,loops:{
    music_drone:16,music_strings:8,music_pulse:16,music_ticks:6,music_drums:8,music_brass:8,music_lift:8
  }
},Ct=Ci.bar,qa=Ci.beat,qn=Ci.s16,Ko=Ci.sr,i5=Ci.srLo,N6=[57,58,58,57],lI=[65,65,67,64],U6=[69,70,70,69],cI=[74,74,74,76],Zv=[57,58,58,57],uI=[53,53,55,52],fI=[[38,50,57],[38,53,58],[38,55,58],[38,52,57]],hI=[[50,57,62],[53,58,62],[55,58,62],[52,57,64]],bu={
  drone:.071,strings:.062,pulse:.078,ticks:.03,drums:.122,brass:.08,lift:.071
};
function Mu(n,e){
  let t=0,i=0;
  for(let o of n){
    for(let r=0;
    r<o.length;
    r++)t+=o[r]*o[r];
    i+=o.length
  }
  let s=e/Math.sqrt(t/i||1);
  for(let o of n)ls(o,s);
  return n
}
var dI=[0,3,6,8,11,14],pI=(n,e,t)=>Math.min(t,Math.max(e,n));
function Xl(n,e){
  let t=Math.sqrt(1+e*e)/e;
  for(let i=0;
  i<n.length;
  i++){
    let s=n[i]*e;
    n[i]=s/Math.sqrt(1+s*s)*t
  }
  return n
}
function Jo(n,e,t,i,s={}){
  let o=e0(n,t,e);
  s.hp&&kt(o,"hp",s.hp,.707,n),s.lp&&kt(o,"lp",s.lp,.707,n),s.bp&&kt(o,"bp",s.bp,s.q||1,n);
  let r=Math.exp(-1/(i*n)),a=s.att>0?Math.exp(-1/(s.att*n)):0,l=1,c=1,u=0;
  for(let f=0;
  f<o.length;
  f++){
    let h=o[f]*l*(1-c);
    o[f]=h,l*=r,c*=a,h>u?u=h:-h>u&&(u=-h)
  }
  return u>0?ls(o,1/u):o
}
function s5(n,e,t,i,s,o,r=6e-4){
  let a=it(n,e),l=Math.exp(-1/(s*n)),c=Math.exp(-1/(o*n)),u=Math.exp(-1/(r*n)),f=at*i/n,h=0,p=at*(t-i)/n,d=1,m=1;
  for(let x=0;
  x<a.length;
  x++)h+=f+p,h>at&&(h-=at),a[x]=Math.sin(h)*d*(1-m),p*=l,d*=c,m*=u;
  return a
}
function xo(n,e,t,i,s,o=.4){
  let[r,a,l,c,u]=mu(e,t,i,s),f=n.length,h=0,p=0;
  for(let d=Math.max(0,f-Math.round(o*s));
  d<f;
  d++){
    let m=n[d],x=r*m+h;
    h=a*m-c*x+p,p=l*m-u*x
  }
  for(let d=0;
  d<f;
  d++){
    let m=n[d],x=r*m+h;
    h=a*m-c*x+p,p=l*m-u*x,n[d]=x
  }
  return n
}
function o5(n,e,t,i,s=.4){
  let o=n.length,r=Math.max(0,o-Math.round(s*i)),a=0,l=0,c=null;
  for(let u=r;
  u<o;
  u++){
    ((u&63)===0||u===r)&&(c=mu("lp",e(u/o),t,i));
    let f=n[u],h=c[0]*f+a;
    a=c[1]*f-c[3]*h+l,l=c[2]*f-c[4]*h
  }
  for(let u=0;
  u<o;
  u++){
    (u&63)===0&&(c=mu("lp",e(u/o),t,i));
    let f=n[u],h=c[0]*f+a;
    a=c[1]*f-c[3]*h+l,l=c[2]*f-c[4]*h,n[u]=h
  }
  return n
}
function _u(n,e,t,i){
  let s=n.length,o=i?Math.max(0,s-Math.round(.3*e)):s;
  for(let[r,a,l]of t){
    let c=Math.sqrt(1+l),u=at*r/e,f=Math.sin(u)/(2*a),h=Math.cos(u),p=1+f/c,d=(1+f*c)/p,m=-2*h/p,x=(1-f*c)/p,v=-2*h/p,y=(1-f/c)/p,b=0,g=0;
    for(let E=o;
    E<s;
    E++){
      let M=n[E],_=d*M+b;
      b=m*M-v*_+g,g=x*M-y*_
    }
    for(let E=0;
    E<s;
    E++){
      let M=n[E],_=d*M+b;
      b=m*M-v*_+g,g=x*M-y*_,n[E]=_
    }
  }
  return n
}
var g1=[[520,1.4,.35],[1350,1.6,.22]];
function B6(n,e,t,i=13,s=2.2,o=.3){
  return n.forEach((r,a)=>{
    let l=r.length,c=r.slice(),u=a*2.1,f=o*(a?-1:1),h=m=>(i+s*Math.sin(at*t*m/l+u)+(a?3.1:0))*.001*e,p=h(0),d=0;
    for(let m=0;
    m<l;
    m++){
      (m&63)===0&&(p=h(m),d=(h(m+64)-p)/64);
      let x=m-p;
      p+=d,x<0&&(x+=l);
      let v=x|0,y=x-v;
      r[m]=c[m]+f*(c[v]+(c[v+1<l?v+1:0]-c[v])*y)
    }
  }),n
}
function mI(n,e,t,i=40,s=120){
  let o=n.length,r=new Float32Array(o),a=new Float32Array(o);
  for(let l=0;
  l<o;
  l++)r[l]=.5*(n[l]+e[l]),a[l]=.5*(n[l]-e[l]);
  xo(r,"hp",i,.707,t,.6),xo(a,"hp",s,.707,t),xo(a,"hp",s,.707,t);
  for(let l=0;
  l<o;
  l++)n[l]=r[l]+a[l],e[l]=r[l]-a[l]
}
var gI=[.0297,.0371,.0411,.0437,.0533,.0617,.0683,.0741];
function xI(n,e,t={},i=1){
  let s=e/2,o=n.length,r=o>>1,a=new Float32Array(r),l=t.rt||2.4,c=t.size||1,u=t.damp??.3,f=Math.round((t.pre??.018)*e)&-2,h=1-u,p=gI.map(X=>Math.round(X*c*s)|1),d=p.map(X=>Math.pow(10,-3*X/s/l)),m=new Float32Array(p[0]),x=new Float32Array(p[1]),v=new Float32Array(p[2]),y=new Float32Array(p[3]),b=new Float32Array(p[4]),g=new Float32Array(p[5]),E=new Float32Array(p[6]),M=new Float32Array(p[7]),[_,T,w,S,R,z,I,L]=p,[U,k,C,A,F,H,N,Z]=d,Q=0,W=0,J=0,G=0,te=0,oe=0,ee=0,le=0,xe=0,j=0,O=0,q=0,ue=0,de=0,$=0,se=0,fe=Math.round(.0051*s)|1,me=Math.round(.0127*s)|1,ge=new Float32Array(fe),ce=new Float32Array(me),P=0,D=0;
  for(let X=0;
  X<r;
  X++){
    let re=2*X-f,Y=re>=3&&re<o-3?(16*n[re]+9*(n[re-1]+n[re+1])-(n[re-3]+n[re+3]))*.0109375:0;
    {
      let Ge=ge[P],_e=Y+.6*Ge;
      ge[P]=_e,Y=Ge-.6*_e,++P===fe&&(P=0)
    }{
      let Ge=ce[D],_e=Y+.6*Ge;
      ce[D]=_e,Y=Ge-.6*_e,++D===me&&(D=0)
    }
    let he=m[Q],V=x[W],ne=v[J],ye=y[G],Te=b[te],Re=g[oe],Ue=E[ee],Ve=M[le],ze=(he+V+ne+ye+Te+Re+Ue+Ve)*.25;
    xe+=(he-ze-xe)*h,m[Q]=xe*U+Y,++Q===_&&(Q=0),j+=(V-ze-j)*h,x[W]=j*k+Y,++W===T&&(W=0),O+=(ne-ze-O)*h,v[J]=O*C+Y,++J===w&&(J=0),q+=(ye-ze-q)*h,y[G]=q*A+Y,++G===S&&(G=0),ue+=(Te-ze-ue)*h,b[te]=ue*F+Y,++te===R&&(te=0),de+=(Re-ze-de)*h,g[oe]=de*H+Y,++oe===z&&(oe=0),$+=(Ue-ze-$)*h,E[ee]=$*N+Y,++ee===I&&(ee=0),se+=(Ve-ze-se)*h,M[le]=se*Z+Y,++le===L&&(le=0),a[X]=(he-V+ne-ye+Te-Re+Ue-Ve)*.5
  }
  kt(a,"hp",t.hp||180,.707,s);
  let B=i;
  for(let X=2;
  X<r-3;
  X++)n[2*X]+=a[X]*B,n[2*X+1]+=(3*(a[X-2]+a[X+3])-25*(a[X-1]+a[X+2])+150*(a[X]+a[X+1]))*(B/256);
  return n
}
function Yl(n,e,t,i){
  return xI(n,e,i,t)
}
function gs(n,e,t,i,s,o){
  let r=n[0].length,a=n.length>1,l=o.n||5,c=o.det??8,u=o.att??.5,f=o.rel??.6,h=o.rng,p=(o.g??1)/Math.sqrt(l),d=o.swell?o.swell[0]:1,m=o.swell?o.swell[1]:1,x=o.swp||1,v=Math.min(f*3,o.tail??99),y=Math.round((s+v)*e),b=(Math.round(i*e)%r+r)%r,g=a?o.width??.75:0,E=o.pan||0,M=o.drift??.0012,_=o.trem,T=n[0],w=a?n[1]:null;
  for(let S=0;
  S<l;
  S++){
    let R=l>1?S/(l-1)*2-1:0,z=t*Math.pow(2,(R*c+(h()-.5)*c*.4)/1200),I=l>1?(S*3+1)%l/(l-1)*2-1:0,L=pI(E+I*g,-1,1),U=a?Math.cos((L+1)*Math.PI/4)*p*Math.SQRT2:p,k=a?Math.sin((L+1)*Math.PI/4)*p*Math.SQRT2:0,C=u*(.65+.7*h()),A=M*(.5+h()),F=at*(.07+.2*h()),H=h()*at,N=_?at*_.rate*(.93+.14*h()):0,Z=h()*at,Q=_?_.depth:0,W=oe=>{
      let ee=oe<C?.5-.5*Math.cos(Math.PI*oe/C):1;
      if(oe<s)d!==m?ee*=d+(m-d)*(x===1?oe/s:Math.pow(oe/s,x)):ee*=d;
      else{
        let le=oe-s;
        ee*=m*Math.exp(-le/f)*Math.max(0,1-le/v)
      }
      return Q&&(ee*=1-Q*(.5-.5*Math.cos(N*oe+Z))),ee
    },J=h(),G=b,te=W(0);
    for(let oe=0;
    oe<y;
    oe+=32){
      let ee=oe/e,le=te;
      te=W((oe+32)/e);
      let xe=(te-le)/32,j=z*(1+A*Math.sin(F*ee+H))/e,O=1-j,q=Math.min(32,y-oe),ue=le;
      if(G+q<=r){
        if(w)for(let de=0;
        de<q;
        de++,G++){
          J+=j,J>=1&&(J-=1);
          let $=J+J-1;
          if(J<j){
            let se=J/j;
            $-=se+se-se*se-1
          }else if(J>O){
            let se=(J-1)/j;
            $-=se*se+se+se+1
          }
          $*=ue,ue+=xe,T[G]+=$*U,w[G]+=$*k
        }else for(let de=0;
        de<q;
        de++,G++){
          J+=j,J>=1&&(J-=1);
          let $=J+J-1;
          if(J<j){
            let se=J/j;
            $-=se+se-se*se-1
          }else if(J>O){
            let se=(J-1)/j;
            $-=se*se+se+se+1
          }
          T[G]+=$*ue*U,ue+=xe
        }
        G===r&&(G=0)
      }else for(let de=0;
      de<q;
      de++){
        J+=j,J>=1&&(J-=1);
        let $=J+J-1;
        if(J<j){
          let se=J/j;
          $-=se+se-se*se-1
        }else if(J>O){
          let se=(J-1)/j;
          $-=se*se+se+se+1
        }
        $*=ue,ue+=xe,T[G]+=$*U,w&&(w[G]+=$*k),++G>=r&&(G=0)
      }
    }
  }
}
function mh(n,e){
  let t=n.length,i=new Float32Array(t*2),s=e?o=>n[(o+t)%t]:o=>o<0||o>=t?0:n[o];
  for(let o=0;
  o<t;
  o++)i[2*o]=n[o],i[2*o+1]=o>=2&&o<t-3?(3*(n[o-2]+n[o+3])-25*(n[o-1]+n[o+2])+150*(n[o]+n[o+1]))/256:(3*(s(o-2)+s(o+3))-25*(s(o-1)+s(o+2))+150*(s(o)+s(o+1)))/256;
  return i
}
function Ya(n,e,t,i){
  let s=e<400,o=s?n/2:n,r=i.n||4,a=i.det??7,l=i.vel??.8,c=i.att??.045,u=i.rel??.16,f=i.rng,h=i.swell||[1,1],p=i.swp||1.6,d=Math.round((t+u*3.5)*o),m=new Float32Array(d),x=Math.max(h[0],h[1]),v=1-Math.exp(-t/c),y=Math.ceil(d/32)+1,b=U=>U<t?(1-Math.exp(-U/c))*(h[0]+(h[1]-h[0])*Math.pow(U/t,p)):v*h[1]*Math.exp(-(U-t)/u),g=i.scoop??-35,E=i.bright??8,M=i.vib??1,_=.8/Math.sqrt(r),T=new Float32Array(y),w=new Float32Array(y);
  for(let U=0;
  U<y;
  U++){
    let k=U*32/o;
    T[U]=b(k),w[U]=Math.pow(2,g*Math.exp(-k/.028)/1200)*(1+.0035*M*Math.sin(at*5.2*k)*Math.min(1,k/.7))
  }
  for(let U=0;
  U<r;
  U++){
    let k=e*Math.pow(2,((r>1?U/(r-1)*2-1:0)*a+(f()-.5)*3)/1200)/o,C=f();
    for(let A=0,F=0;
    A<d;
    A+=32,F++){
      let H=k*w[F],N=1-H,Z=Math.min(d,A+32);
      for(let Q=A;
      Q<Z;
      Q++){
        C+=H,C>=1&&(C-=1);
        let W=C+C-1;
        if(C<H){
          let J=C/H;
          W-=J+J-J*J-1
        }else if(C>N){
          let J=(C-1)/H;
          W-=J*J+J+J+1
        }
        m[Q]+=W
      }
    }
  }
  let S=U=>mu("lp",Math.min(o*.42,e*(1.3+E*l*Math.pow(T[Math.min(y-1,U)]/x,1.4))),.9,o),R=0,z=0,I=S(0);
  for(let U=0,k=0;
  U<d;
  U+=32,k++){
    let C=I;
    I=S(k+1);
    let A=Math.min(d,U+32),F=(T[Math.min(y-1,k+1)]-T[k])/32,H=(I[0]-C[0])/32,N=(I[1]-C[1])/32,Z=(I[2]-C[2])/32,Q=(I[3]-C[3])/32,W=(I[4]-C[4])/32,J=T[k],G=C[0],te=C[1],oe=C[2],ee=C[3],le=C[4];
    for(let xe=U;
    xe<A;
    xe++){
      let j=m[xe]*_,O=G*j+R;
      R=te*j-ee*O+z,z=oe*j-le*O;
      let q=O*J*1.3;
      m[xe]=q/Math.sqrt(1+q*q)*.8,J+=F,G+=H,te+=N,oe+=Z,ee+=Q,le+=W
    }
  }
  Se(m,Jo(o,f,.05,.014,{
    bp:Math.min(2400,e*5),q:.8,att:.004
  }),0,.05*l,o);
  let L=Math.min(d,Math.round(.02*o));
  for(let U=0;
  U<L;
  U++)m[d-1-U]*=U/L;
  return s?mh(m,!1):m
}
function H6(n,e,t,i,s={}){
  let o=s.dur||.5,r=Math.round(o*n),a=new Float32Array(r),l=n/e,c=s.damp??.5-.22*t,u=s.tau||.2,f=Math.floor(l-c-.1),h=l-c-f,p=(1-h)/(1+h),d=Math.exp(-l/(n*u*2.2)),m=new Float32Array(f),x=0,v=0,y=.16+.62*t;
  for(let S=0;
  S<f;
  S++)x+=(i()*2-1-x)*y,m[S]=x,v+=x;
  v/=f;
  let b=Math.max(1,Math.round(f*.19)),g=new Float32Array(f);
  for(let S=0;
  S<f;
  S++)g[S]=m[S]-v-.55*(m[(S+b)%f]-v);
  let E=0,M=0;
  for(let S=0;
  S<r;
  S++){
    let R=S>=f?a[S-f]:0,z=S>f?a[S-f-1]:0,I=(1-c)*R+c*z,L=p*I+E-p*M;
    E=I,M=L,a[S]=(S<f?g[S]:0)+d*L
  }
  let _=s.mute||.14;
  for(let S=0;
  S<r;
  S++){
    let R=S/n;
    a[S]*=Math.exp(-R/_)*Math.min(1,S/(.0012*n))
  }
  Se(a,Jo(n,i,.03,.007,{
    lp:500
  }),0,.12*Pr(a)*t,n);
  let T=Pr(a);
  T>0&&ls(a,1/T);
  let w=Math.round(.02*n);
  for(let S=0;
  S<w;
  S++)a[r-1-S]*=S/w;
  return a
}
function vI(n,e,t){
  let i=it(n,e),s=0;
  for(let o of t)s=Math.max(s,o[2]);
  for(let[o,r,a]of t){
    if(o>n*.46||a<s*.001)continue;
    let l=at*o/n,c=Math.exp(-1/(r*n)),u=2*c*Math.cos(l),f=c*c,h=Math.min(i.length,Math.ceil(Math.log(s*.001/a)/Math.log(c))+1),p=-a/c*Math.sin(l),d=0;
    for(let m=0;
    m<h;
    m++){
      i[m]+=d;
      let x=u*d-f*p;
      p=d,d=x
    }
  }
  return i
}
function Xa(n,e,t,i,s){
  let o=n/2,r=32e-5*Math.pow(e/262,1.2),a=Math.min(8,Math.floor(.46*o/e)),l=[];
  for(let h=1;
  h<=a;
  h++){
    let p=h*e*Math.sqrt(1+r*h*h),d=Math.pow(h,-1.45)*Math.abs(Math.sin(Math.PI*h/7.6))*Math.pow(t,(h-1)*.3),m=i*.36/(1+.33*(h-1));
    h<=2?l.push([p*.9996,m,d*.55],[p*1.0006,m*.82,d*.45]):l.push([p,m,d])
  }
  let c=vI(o,i,l),u=Math.round(.007*o);
  for(let h=0;
  h<u;
  h++)c[h]*=h/u;
  Se(c,Jo(o,s,.06,.014,{
    lp:420,att:.003
  }),0,.1*t,o);
  let f=Math.round(.25*o);
  for(let h=0;
  h<f&&h<c.length;
  h++)c[c.length-1-h]*=h/f;
  return mh(ls(c,t),!1)
}
function m1(n,e,t,i){
  let s=it(n,.9);
  return Se(s,s5(n,.9,t*(1.5+.6*i),t,.016,.16+.1*i,.0012),0,1,n),Se(s,s5(n,.35,t*1.59*1.25,t*1.59,.02,.07,.001),0,.3,n),Se(s,Xt(n,.25,[[t*2.3,.05,.16],[t*2.65,.04,.11],[t*3.16,.03,.08],[t*3.6,.025,.05]],e),0,1,n),Se(s,Jo(n,e,.14,.026,{
    bp:520,q:.6
  }),0,.2+.32*i,n),Se(s,Jo(n,e,.012,.0022,{
    hp:2200
  }),0,.1+.2*i,n),Xl(s,1.2+.5*i)
}
function yu(n,e,t=1){
  let i=it(n,1.6);
  return Se(i,s5(n,1.6,124,55,.045,.34*t,.002),0,1,n),Se(i,Jo(n,e,.5,.09,{
    lp:150
  }),0,.7,n),Se(i,Jo(n,e,.16,.03,{
    bp:700,q:.5
  }),0,.3,n),Se(i,Jo(n,e,.02,.004,{
    hp:1800
  }),0,.12,n),Xl(i,1.5)
}
function gh(n,e,t,i,s=1){
  let o=[];
  for(let[l,c]of[[1,1],[2.756,.7],[5.404,.5],[8.933,.32],[13.34,.2]])o.push([t*l*(1+(e()-.5)*.01),i*.3/(1+(l-1)*.16),c*Math.pow(s,Math.log2(l))]);
  for(let l=0;
  l<14;
  l++){
    let c=1.2+9*Math.pow(e(),1.4);
    o.push([t*c,i*.2/(1+(c-1)*.3)*(.5+e()),.22*e()*Math.pow(s,Math.log2(c))])
  }
  let r=Xt(n,i,o,e);
  Se(r,Jo(n,e,.01,.0018,{
    hp:1500
  }),0,.5*s,n);
  let a=Pr(r);
  return Xl(ls(r,1/a),1.4)
}
function yI(n,e,t){
  let i=n.length,s=Math.round(qt(38)*t)/t,o=s/e,r=at*o,a=2*Math.cos(r),l=0,c=1,u=0,f=-Math.sin(r);
  for(let h=0;
  h<i;
  h++){
    (h&255)===0&&(c=.8+.2*Math.sin(at*4*h/i-1.2),u=Math.sin(r*h),f=Math.sin(r*(h-1)));
    let p=l<.25?4*l:l<.75?2-4*l:4*l-4,d=(.8*u+.24*p)*1.5*c;
    n[h]+=d/Math.sqrt(1+d*d)*.105;
    let m=a*u-f;
    f=u,u=m,l+=o,l>=1&&(l-=1)
  }
}
var r5=(n,e,t=1)=>{
  for(let i=0;
  i<n.length;
  i++)n[i]+=e[i]*t;
  return n
};
function O6(n,e,t){
  let i=n.length;
  for(let s=0;
  s<t.length;
  s++){
    let[o,r]=t[s],a=(s+1)*e;
    for(let l=0;
    l<i;
    l++){
      let c=l-a;
      c<0&&(c+=i),n[l]+=r*o[c]
    }
  }
  return n
}
function*bI(n,e){
  let t=n/2,i=16*Ct,s=Math.round(i*t),o=new Float32Array(s),r=new Float32Array(s),a=new Float32Array(s),l=[r,a];
  yI(o,t,i),yield;
  {
    let u=Math.round(4*Ct*t),f=new Float32Array(u),h=new Float32Array(u);
    gs([f],t,qt(38),-.9,4*Ct-1,{
      n:3,det:6,att:1.5,rel:.9,g:.15,swell:[.8,1],rng:e
    }),yield,gs([h],t,qt(50),-.9,4*Ct-1,{
      n:3,det:8,att:1.7,rel:.9,g:.16,swell:[.85,1],rng:e
    }),yield;
    for(let p=0;
    p<4;
    p++)Ni(o,f,p*4*Ct,1,t),Ni(o,h,(p*4+2)*Ct,1,t)
  }
  o5(o,u=>520+150*Math.sin(at*u-.6)+70*Math.sin(at*3*u+1),.8,t),yield,gs(l,t,qt(62),-1,8*Ct-.8,{
    n:2,det:7,att:2.2,rel:.8,g:.085,width:.5,rng:e
  }),yield;
  for(let u=0;
  u<4;
  u++){
    let f=u*2*Ct-.7;
    gs(l,t,qt(N6[u]),f,2*Ct-.1,{
      n:3,det:9,att:1.4,rel:.7,g:.12,width:.8,swell:[.75,1],rng:e
    }),yield,gs(l,t,qt(lI[u]),f+.25,2*Ct-.35,{
      n:3,det:10,att:1.7,rel:.75,g:.095,width:.9,swell:[.7,1],rng:e
    }),yield
  }
  for(let u=0;
  u<4;
  u++)gs(l,t,qt(N6[u]),(8+u*2)*Ct-.7,2*Ct-.1,{
    n:4,det:10,att:1.6,rel:.75,g:.16,width:.85,swell:[.8,1],rng:e
  }),yield;
  gs(l,t,qt(74),8*Ct+.5,6*Ct,{
    n:2,det:5,att:3.5,rel:1.2,g:.045,width:.9,swell:[.6,1],rng:e
  }),yield,gs(l,t,qt(81),10*Ct,3.5*Ct,{
    n:2,det:4,att:3,rel:1.3,g:.02,width:.9,rng:e
  }),yield,gs(l,t,qt(60),14*Ct-.4,2*Ct-.4,{
    n:3,det:9,att:1.5,rel:.7,g:.09,width:.7,rng:e
  }),yield,gs(l,t,qt(64),14*Ct-.1,2*Ct-.7,{
    n:3,det:9,att:1.7,rel:.7,g:.085,width:.9,rng:e
  }),yield;
  for(let u of l)o5(u,f=>1250+380*Math.sin(at*2*f+.5)+160*Math.sin(at*5*f),.75,t),yield,_u(u,t,[[290,1.3,.4],[1050,1.6,.3]],!0),yield;
  B6(l,t,7),yield,r5(r,o),r5(a,o),mI(r,a,t,42,120),yield,Mu(l,bu.drone);
  let c=mh(r,!0);
  return yield,[c,mh(a,!0)]
}
function*MI(n,e){
  let t=Math.round(8*Ct*n),i=new Float32Array(t),s=new Float32Array(t),o=[i,s];
  for(let r=0;
  r<4;
  r++){
    let a=r*2*Ct-.35,l={
      rate:12.8,depth:.5
    };
    gs(o,n,qt(U6[r]),a,2*Ct-.15,{
      n:4,det:10,att:.9,rel:.45,g:.1,width:.9,pan:-.15,swell:[.5,1],swp:1.5,trem:l,rng:e
    }),yield,gs(o,n,qt(cI[r]),a+.1,2*Ct-.25,{
      n:4,det:11,att:1.1,rel:.45,g:.085,width:.9,pan:.15,swell:[.45,1],swp:1.5,trem:l,rng:e
    }),yield,gs(o,n,qt(U6[r]-12),a,2*Ct-.15,{
      n:2,det:8,att:1.2,rel:.5,g:.05,width:.6,swell:[.6,1],rng:e
    }),yield
  }
  gs(o,n,qt(86),.4,8*Ct-2.2,{
    n:2,det:4,att:3,rel:.5,g:.012,width:1,swell:[.7,1],rng:e
  }),yield;
  for(let r of o)o5(r,a=>2900+800*Math.sin(at*4*a-1.57)+300*Math.sin(at*3*a),.7,n),yield,_u(r,n,[[480,1.4,.3],[1500,1.8,.28]],!0),yield;
  return B6(o,n,5,11,1.8,.25),xo(i,"hp",240,.707,n),xo(s,"hp",240,.707,n),Mu(o,bu.strings)
}
function V6(n,e){
  let t=n>>1&3,i=n>=8,s=[],o=50+e,r=[1,.42,.52,.86,.4,.5,.8,.46,.95,.4,.52,.82,.42,.5,.76,.5];
  for(let a=0;
  a<16;
  a++){
    if(i&&(a===5||a===13))continue;
    let l=o,c=r[a];
    a===3||a===11?l=Zv[t]+e:(a===6||a===14)&&(l=uI[t]+12+e),i&&(a===6&&(l=62+e),a===14&&(l=Zv[t]+e),a===8&&(c=1)),n===15&&(c=Math.min(1,.45+.04*a+(dI.includes(a)?.12:0))),n%4===3&&a===15&&(l=Zv[t]+e),s.push([a,l,c])
  }
  return s
}
function*_I(n,e){
  let t=Math.round(16*Ct*n),i=new Float32Array(t),s=new Float32Array(t),o=new Map,r=(u,f)=>{
    let h=u*4+f,p=o.get(h);
    return p||o.set(h,p=H6(n,qt(u),[.4,.7,1][f],e,{
      mute:.12+.05*f
    })),p
  },a=(()=>{
    let u=Math.round(.3*n),f=new Float32Array(u),h=qt(38),p=0,d=0;
    for(let x=0;
    x<u;
    x++){
      let v=x/n,y=v*h%1<.5?1:-1,b=1-Math.exp(-at*(90+380*Math.exp(-v/.05))/n);
      p+=(y-p)*b,d+=(p-d)*b,f[x]=d*Math.exp(-v/.11)*Math.min(1,x/60)
    }
    let m=Math.round(.03*n);
    for(let x=0;
    x<m;
    x++)f[u-1-x]*=x/m;
    return f
  })();
  for(let u=0;
  u<16;
  u++){
    for(let[f,h,p]of V6(u,0)){
      let d=p*(.93+.14*e());
      Ni(i,r(h,d>.78?2:d>.55?1:0),u*Ct+f*qn,.3*(.35+.65*d),n)
    }
    Ni(s,a,u*Ct,.2,n),Ni(s,a,u*Ct+2*qa,.14,n),yield
  }
  xo(i,"hp",115,.707,n);
  let l=i.slice();
  xo(l,"lp",1900,.7,n);
  let c=l.slice();
  return xo(c,"lp",1200,.7,n),yield,O6(i,Math.round(3*qn*n),[[l,.27],[c,.1]]),r5(i,s),ls(i,1/Pr(i)),Xl(i,1.6),Mu([i],bu.pulse)[0]
}
function*wI(n,e){
  let t=Math.round(6*Ct*n),i=new Float32Array(t),s=Xt(n,.06,[[2349.3,.011,1],[3520,.006,.4],[5870,.004,.2]]),o=Xt(n,.06,[[1760,.012,1],[2637,.007,.35],[4186,.004,.15]]);
  Se(s,Jo(n,e,.004,.001,{
    hp:3e3
  }),0,.5,n),Se(o,Jo(n,e,.004,.001,{
    hp:2500
  }),0,.4,n);
  let r=[];
  for(let c=0;
  c<6;
  c++)r.push(Jo(n,e,.07,.012+.012*(c%3),{
    hp:5200+900*(c%2),att:.0012
  }));
  let a=gh(n,e,qt(86),.5,.7),l=[[.9,.3,.45,.7,.28,.4,.75,.3,.85,.3,.45,.7,.3,.42,.72,.4],[.9,.25,.5,.65,.3,.3,.8,.45,.8,.25,.3,.75,.35,.5,.7,.55],[.85,.35,.4,.75,.25,.5,.7,.25,.9,.4,.5,.65,.25,.35,.8,.6]];
  for(let c=0;
  c<6;
  c++){
    let u=l[c%3];
    for(let f=0;
    f<16;
    f++){
      let h=c*Ct+f*qn;
      f%4===0?Ni(i,s,h,f===0?.42:.32,n):f%4===2&&Ni(i,o,h,.24,n);
      let p=u[(f+(c>=3?8:0))%16]*(.9+.2*e());
      Ni(i,r[(f*5+c)%6],h+(f&1?Ci.swing:0),.2*p,n)
    }
    yield
  }
  return Ni(i,a,2*Ct+14*qn,.1,n),Ni(i,a,5*Ct+11*qn,.08,n),xo(i,"hp",1100,.707,n),Mu([i],bu.ticks)[0]
}
var p1=null,jv=0;
function W6(n){
  if(p1&&p1.sr===n){
    let o=p1;
    return++jv>=4&&(p1=null,jv=0),o
  }
  let e=as(23063+n),t=(o,r,a,l)=>{
    let c=new Float32Array(Math.round(l*n));
    return c.set(o.subarray(0,Math.min(o.length,c.length))),Yl(c,n,r,a)
  },i={
    rt:2.3,size:1.25,damp:.3,pre:.022,hp:170
  },s={
    lo:[],mid:[],hi:[]
  };
  for(let o of[.55,1])s.lo.push(t(m1(n,e,55,o),.3,i,2)),s.mid.push(t(m1(n,e,73.42,o),.28,i,1.8)),s.hi.push(t(m1(n,e,110,o),.26,i,1.6));
  return s.big=t(yu(n,e,1),.55,{
    rt:3.2,size:1.5,damp:.35,pre:.03,hp:150
  },3.6),s.steel=t(gh(n,e,qt(57),1.6,.8),.5,{
    rt:2.8,size:1.4,damp:.22,pre:.025,hp:250
  },3),s.sr=n,p1=s,jv=1,s
}
function*EI(n,e){
  let t=Math.round(8*Ct*n),i=new Float32Array(t),s=W6(n);
  yield;
  let o=(r,a,l,c)=>Ni(i,s[r][a],l,c,n);
  for(let r=0;
  r<8;
  r++){
    let a=r*Ct,l=r&1,c=r===7;
    o("lo",1,a,.62),o("lo",1,a+8*qn,c?.4:.5),c||(o("mid",0,a+3*qn,.3),o("mid",1,a+6*qn,.4),l?(o("hi",1,a+12*qn,.36),o("hi",0,a+13*qn,.2),o("mid",1,a+14*qn,.44),r===3&&o("lo",0,a+15*qn,.3)):(o("hi",0,a+11*qn,.3),o("mid",1,a+14*qn,.42))),(r===0||r===4)&&Ni(i,s.big,a,r===0?.6:.5,n),(r===2||r===6)&&Ni(i,s.steel,a+8*qn,r===2?.2:.16,n),yield
  }
  return xo(i,"hp",38,.707,n,.6),Mu([Xl(i,1.15)],bu.drums)[0]
}
function*SI(n,e){
  let t=Math.round(8*Ct*n),i=new Float32Array(t),s=(r,a,l)=>{
    let c=r>>1&3;
    for(let u of fI[c])Ni(i,Ya(n,qt(u),.2,{
      vel:l,att:.012,rel:.07,n:3,det:8,bright:9,rng:e
    }),r*Ct+a*qn-.006,.17*(.5+.5*l)*(u===38?.8:1),n)
  },o=(r,a,l,c)=>{
    let u=r>>1&3;
    for(let f of hI[u])Ni(i,Ya(n,qt(f),l,{
      vel:c,att:.25,rel:.1,swell:[.12,1],swp:2.2,n:3,det:9,bright:7,rng:e
    }),r*Ct+a*qn,.15,n)
  };
  return s(0,0,1),s(0,11,.6),yield,o(1,4,12*qn-.05,.9),yield,s(2,0,.9),s(2,6,.7),yield,s(3,3,.55),s(3,14,.75),yield,s(4,0,1),s(4,8,.6),yield,o(5,4,12*qn-.05,.9),yield,s(6,0,.9),s(6,6,.7),s(6,11,.55),yield,o(7,0,16*qn-.05,1),yield,xo(i,"hp",60,.707,n,.5),_u(i,n,g1,!0),ls(i,1/Pr(i)),Xl(i,1.3),Mu([i],bu.brass)[0]
}
function*TI(n,e){
  let t=Math.round(8*Ct*n),i=new Float32Array(t),s=new Float32Array(t),o=new Map,r=(l,c)=>{
    let u=l*4+c,f=o.get(u);
    return f||o.set(u,f=H6(n,qt(l),[.55,.8,1][c],e,{
      mute:.1+.03*c,dur:.4
    })),f
  };
  for(let l=0;
  l<8;
  l++){
    for(let[c,u,f]of V6(l+(l>=4?8:0),12)){
      let h=Math.min(1,f*1.08*(.93+.14*e()));
      Ni(i,r(u,h>.78?2:h>.55?1:0),l*Ct+c*qn,.22*(.4+.6*h),n)
    }
    yield
  }
  xo(i,"hp",230,.707,n),[74,76,77,79,81,82,84,86].forEach((l,c)=>{
    gs([s],n,qt(l),c*Ct-.12,Ct-.1,{
      n:3,det:11,att:.35,rel:.3,g:.1,swell:[.55,1],swp:1.4,trem:{
        rate:12.8,depth:.4
      },rng:e
    }),gs([s],n,qt(l-12),c*Ct-.12,Ct-.1,{
      n:2,det:8,att:.4,rel:.3,g:.06,swell:[.6,1],rng:e
    })
  }),yield,o5(s,l=>3300+900*Math.sin(at*l-1.57),.7,n),xo(s,"hp",300,.707,n),yield;
  let a=i.slice();
  return xo(a,"lp",2600,.7,n),O6(i,Math.round(3*qn*n),[[a,.22]]),Mu([r5(i,s)],bu.lift)[0]
}
var G6={
  rt:3,size:1.45,damp:.3,pre:.03,hp:200
};
function*AI(n,e,t){
  let i=it(n,5.4),[s,o]=Ci.cells[t];
  return Se(i,Xa(n,qt(s),.62,3.2,e),.002,.55,n),yield,Se(i,Xa(n,qt(o),.8,4.3,e),Ci.cellSecond+.002,.6,n),Se(i,Xa(n,qt(o-12),.5,4,e),Ci.cellSecond+.002,.2,n),yield,Yl(i,n,.5,G6),i
}
function*RI(n,e,t){
  let i=it(n,4.8),[s,o]=Ci.cells[t];
  for(let r of[-12,0])Se(i,Ya(n,qt(s+r),Ci.cellSecond-.1,{
    vel:.7,att:.05,rel:.09,n:4,det:8,bright:6.5,rng:e
  }),0,r?.3:.36,n),yield,Se(i,Ya(n,qt(o+r),2.5,{
    vel:.9,att:.07,rel:.25,swell:[.75,1],swp:.7,n:4,det:9,bright:6.5,rng:e
  }),Ci.cellSecond,r?.34:.4,n),yield;
  return kt(i,"hp",110,.707,n),_u(i,n,g1),Yl(i,n,.3,{
    rt:2.4,size:1.3,damp:.3,pre:.025,hp:220
  }),i
}
function*CI(n,e,t){
  let i=it(n,Ct+1.1),s=W6(n);
  yield;
  let o=(a,l,c,u)=>Se(i,s[a][l],c*qn,u,n);
  t===0?([8,9,10,11,12,13,14,15].forEach((a,l)=>o(l<4?"mid":"lo",l%2?0:1,a,.28+.06*l)),o("hi",1,6,.4)):t===1?(o("hi",1,0,.4),o("hi",0,2,.26),o("hi",1,3,.42),o("mid",1,6,.46),o("mid",0,8,.3),o("mid",1,9,.48),o("lo",1,12,.56),o("lo",0,14,.4),o("lo",1,15,.6)):(o("lo",1,8,.5),o("mid",1,11,.5),o("hi",1,12,.4),o("hi",1,13,.46),o("lo",1,14,.62),o("lo",0,15,.42),Se(i,s.steel,4*qn,.2,n));
  let r=i.length-Math.round(.35*n);
  for(let a=r;
  a<i.length;
  a++)i[a]*=1-(a-r)/(i.length-r);
  return Xl(i,1.1)
}
function*kI(n,e,t){
  let i=it(n,4.6);
  return Se(i,yu(n,e,1.2),.03,t?.5:.9,n),yield,t&&(Se(i,gh(n,e,qt(45),2.6,.55),.03,.4,n),Se(i,gh(n,e,qt(50)*1.012,2.2,.5),.09,.22,n),yield),kt(i,"lp",t?1500:500,.7,n),Yl(i,n,1.1,{
    rt:3.6,size:1.6,damp:.4,pre:.045,hp:120
  }),i
}
function PI(n,e,t,i,s){
  let o=n.length,r=[s(),s(),s(),s(),s()],a=[-11,-5,0,6,12].map(h=>Math.pow(2,h/1200)/t),l=0,c=0,u=0,f=0;
  for(let h=0;
  h<o;
  h++){
    if((h&15)===0){
      let d=h/t,m=Math.min(1,d/i);
      c=qt(50)*Math.pow(2,Math.pow(m,1.8)),l+=16*(3.2+9.6*m*m)/t,u=(d<i?Math.pow(m,2.2):Math.exp(-(d-i)/.07))*(1-.3*(.5-.5*Math.cos(at*l))*m)*.2,f=(d<i?Math.pow(m,2.6):Math.exp(-(d-i)/.05))*1.6
    }
    let p=0;
    for(let d=0;
    d<5;
    d++){
      let m=c*a[d],x=r[d]+m;
      x>=1&&(x-=1),r[d]=x;
      let v=x+x-1;
      if(x<m){
        let y=x/m;
        v-=y+y-y*y-1
      }else if(x>1-m){
        let y=(x-1)/m;
        v-=y*y+y+y+1
      }
      p+=v
    }
    n[h]=p*u,e[h]*=f
  }
}
function*II(n,e){
  let t=Ci.riserPeak,i=it(n,t+.6),s=i.length,o=e0(n,t+.6,e);
  y0(o,"bp",a=>320*Math.pow(18,Math.min(1,a*(t+.6)/t)),1.3,n),yield;
  let r=new Float32Array(s);
  PI(r,o,n,t,e),yield,y0(r,"lp",a=>350*Math.pow(11,Math.min(1,a*(t+.6)/t)),.9,n),kt(r,"hp",200,.707,n);
  for(let a=0;
  a<s;
  a++)i[a]=r[a]+o[a];
  return i
}
function*zI(n,e){
  let t=it(n,5);
  Se(t,yu(n,e,1.25),0,1,n),Se(t,m1(n,e,55,1),0,.7,n),yield,Se(t,gh(n,e,qt(50),2.4,.9),0,.3,n),Se(t,gh(n,e,qt(57)*.99,1.8,.8),.004,.16,n),yield;
  let i=it(n,4);
  for(let[s,o]of[[38,1],[45,.8],[50,.9],[57,.5]])Se(i,Ya(n,qt(s),1.3,{
    vel:1,att:.02,rel:.4,swell:[1,.3],swp:.5,n:5,det:12,bright:7,scoop:-60,rng:e
  }),0,.24*o,n),yield;
  return Se(t,_u(i,n,g1),0,1,n),Yl(t,n,.45,{
    rt:3.4,size:1.55,damp:.3,pre:.03,hp:160
  }),Xl(t,1.3)
}
function*DI(n,e){
  let t=it(n,5);
  Se(t,Xa(n,qt(65),.7,1.6,e),.002,.6,n),Se(t,Xa(n,qt(64),.7,1.6,e),.002+qa/2,.58,n),yield,Se(t,Xa(n,qt(62),.9,4.2,e),.002+qa,.72,n),Se(t,Xa(n,qt(50),.6,4,e),.002+qa,.3,n),Se(t,Xa(n,qt(74),.55,3,e),.002+qa*2.5,.3,n),yield;
  let i=it(n,4.6);
  for(let[s,o]of[[50,1],[57,.9],[62,.8]])Se(i,Ya(n,qt(s),1.9,{
    vel:.55,att:.3,rel:.5,swell:[.6,1],swp:.8,n:4,det:8,bright:5,scoop:0,rng:e
  }),qa-.1,.2*o,n),yield;
  return Se(t,_u(i,n,g1),0,1,n),Se(t,yu(n,e,1),qa,.3,n),Yl(t,n,.5,G6),t
}
function LI(n,e,t,i){
  let s=n.length,o=[],r=[];
  for(let c=0;
  c<t.length*3;
  c++)o.push(i()),r.push(qt(t[c/3|0])*Math.pow(2,((c%3-1)*9+(i()-.5)*4)/1200)/e);
  let a=1,l=0;
  for(let c=0;
  c<s;
  c++){
    if((c&15)===0){
      let f=c/e;
      a=Math.pow(2,-16/12*Math.pow(Math.min(1,f/4.2),1.35)),l=.07*(1-Math.exp(-f/.03))*Math.pow(Math.max(0,1-f/4.4),1.2)
    }
    let u=0;
    for(let f=0;
    f<o.length;
    f++){
      let h=r[f]*a,p=o[f]+h;
      p>=1&&(p-=1),o[f]=p;
      let d=p+p-1;
      if(p<h){
        let m=p/h;
        d-=m+m-m*m-1
      }else if(p>1-h){
        let m=(p-1)/h;
        d-=m*m+m+m+1
      }
      u+=d
    }
    n[c]=u*l
  }
}
function*FI(n,e){
  let t=it(n,5.2),i=it(n/2,5.2),s=[50,57,62,65];
  return LI(i,n/2,s,e),yield,y0(i,"lp",ei(2400,140,.6),.9,n/2),kt(i,"hp",60,.707,n/2),Se(t,mh(i,!1),0,1,n),Se(t,yu(n,e,1.2),0,.75,n),Se(t,s5(n,2.6,98,41,.9,.9,.004),.02,.4,n),yield,Yl(t,n,.5,{
    rt:3.4,size:1.5,damp:.4,pre:.03,hp:150
  }),t
}
function*NI(n,e){
  let t=it(n,12.5),i=it(n/2,12.5),s=[i],o=(c,u,f,h,p)=>{
    for(let d of f)gs(s,n/2,qt(d),c-.25,u,{
      n:3,det:9,att:.5,rel:.7,g:h*(d<48?1.1:.8),swell:p,tail:2.2,rng:e
    })
  };
  o(0,Ct,[46,53,58,62],.075,[.7,1]),yield,o(Ct,Ct,[48,55,60,64],.08,[.75,1]),yield,o(2*Ct,2.6*Ct,[38,45,50,57,62],.085,[1,.5]),yield,y0(i,"lp",c=>1700-700*c,.75,n/2),kt(i,"hp",45,.707,n/2),Se(t,mh(i,!1),0,1,n),yield;
  let r=it(n,12.5);
  for(let[c,u]of[[46,.8],[58,1]])Se(r,Ya(n,qt(c),Ct-.2,{
    vel:.6,att:.2,rel:.2,swell:[.6,1],n:3,det:8,bright:5,scoop:0,rng:e
  }),0,.13*u,n);
  for(let[c,u]of[[48,.8],[60,1]])Se(r,Ya(n,qt(c),Ct-.2,{
    vel:.7,att:.2,rel:.2,swell:[.65,1],n:3,det:8,bright:5.5,scoop:0,rng:e
  }),Ct,.14*u,n);
  yield;
  for(let[c,u]of[[38,.9],[50,1],[57,.8]])Se(r,Ya(n,qt(c),2*Ct,{
    vel:.7,att:.1,rel:.8,swell:[1,.3],swp:.8,n:3,det:8,bright:5,scoop:-20,rng:e
  }),2*Ct,.15*u,n);
  Se(t,_u(r,n,g1),0,1,n),yield;
  let a=(c,u,f,h,p)=>Se(t,Xa(n,qt(u),f,h,e),c+.002,p,n);
  a(0,65,.7,2.6,.5),a(2*qa,67,.72,2.4,.5),a(Ct,69,.85,3.4,.6),a(Ct,57,.5,3,.2),yield,a(2*Ct,62,.9,5.5,.7),a(2*Ct,50,.7,5.5,.4),a(2*Ct+Ci.cellSecond,69,.7,5,.5),a(3*Ct,74,.6,4.5,.4),a(3*Ct+2*qa,78,.45,4.4,.3),yield,Se(t,yu(n,e,1),0,.35,n),Se(t,m1(n,e,55,.8),Ct,.3,n),Se(t,yu(n,e,1.25),2*Ct,.6,n),Yl(t,n,.5,{
    rt:3.6,size:1.55,damp:.3,pre:.03,hp:190
  });
  let l=Math.round(10.4*n);
  for(let c=l;
  c<t.length;
  c++)t[c]*=Math.pow(1-(c-l)/(t.length-l),1.5);
  return t
}
var vu=(n,e)=>({
  gen:n,n:1,sr:e,peak:.9,fixed:1,loop:1,music:1
}),Ga=(n,e,t,i,s=2)=>({
  gen:n,n:e,sr:t,peak:i,bus:"music",max:s,pri:9
}),q6={
  music_drone:vu(bI,Ko),music_strings:vu(MI,Ko),music_pulse:vu(_I,i5),music_ticks:vu(wI,Ko),music_drums:vu(EI,i5),music_brass:vu(SI,i5),music_lift:vu(TI,Ko),mus_cell:Ga(AI,4,Ko,.5),mus_horn:Ga(RI,4,Ko,.6),mus_fill:Ga(CI,3,i5,.6),mus_hit:Ga(kI,2,Ko,.6),mus_riser:Ga(II,1,Ko,.6,1),mus_impact:Ga(zI,1,Ko,.8,1),objective:Ga(DI,1,Ko,.7,1),death:Ga(FI,1,Ko,.85,1),complete:Ga(NI,1,Ko,.8,1)
},$l=Object.keys(Ci.loops);
function UI(n,e,t){
  let i=it(n,.3),s=[1,1.07,.94,1.03][t&3];
  Se(i,Gn(n,.06,112*s,58*s,.018,.02,.002),0,.75,n),Se(i,xt(n,e,.06,.016,{
    lp:720*s
  }),0,.9,n),Se(i,xt(n,e,.1,.028,{
    bp:2500*s,q:.7,att:.004
  }),.012,.22,n);
  let o=xt(n,e,.2,.05,{
    hp:3800,att:.01
  }),r=1;
  for(let a=0;
  a<o.length;
  a++)a%70===0&&(r=.3+e()*.7),o[a]*=r;
  return Se(i,o,.02,.16,n),i
}
function Y6(n,e,t,i){
  let s=it(n,t),o=e0(n,t*.9,e);
  y0(o,"bp",ei(1500,520),.8,n),Se(s,Mn(o,n,ms(.085*i,.007)),0,.9,n),Se(s,xt(n,e,t*.8,.07*i,{
    hp:3e3,att:.012
  }),.01,.25,n);
  let r=Math.round(5*i);
  for(let a=0;
  a<r;
  a++){
    let l=Dt(e,500,1700);
    Se(s,Va(n,Dt(e,.008,.02),l,l*Dt(e,1.3,1.9)),Dt(e,.03,t*.6),Dt(e,.1,.3),n)
  }
  return s
}
function BI(n,e,t){
  let i=Y6(n,e,.46,1+t*.08);
  return Se(i,Gn(n,.06,100,55,.02,.02,.002),0,.5,n),i
}
function HI(n,e,t){
  let i=it(n,.38),s=[1,1.08,.92][t%3];
  return Se(i,Gn(n,.06,120,62,.018,.02,.002),0,.6,n),Se(i,xt(n,e,.04,.008,{
    lp:2400
  }),0,.6,n),Se(i,Xt(n,.36,[[178*s,.09,1],[412*s,.075,.8],[733*s,.06,.55],[1214*s,.045,.4],[1958*s,.03,.3],[3130*s,.016,.18]],e),.001,.3,n),Se(i,xt(n,e,.08,.02,{
    bp:3e3,q:.8,att:.003
  }),.01,.1,n),i
}
function OI(n,e){
  let t=it(n,.45);
  Se(t,Gn(n,.14,124,44,.03,.045,.002),0,1,n),Se(t,xt(n,e,.14,.035,{
    lp:520
  }),0,1,n),Se(t,xt(n,e,.2,.06,{
    bp:1500,q:.7,att:.01
  }),.01,.16,n);
  for(let i of[.022,.05,.088])Se(t,xt(n,e,.012,.003,{
    bp:Dt(e,2200,4200),q:2
  }),i,Dt(e,.1,.22),n);
  return Se(t,xt(n,e,.2,.05,{
    hp:3500,att:.01
  }),.015,.1,n),fi(t,1.2)
}
function VI(n,e){
  let t=it(n,.26);
  return Se(t,xt(n,e,.2,.05,{
    bp:900,q:.7,att:.02
  }),0,.6,n),Se(t,xt(n,e,.1,.025,{
    bp:2600,q:.8,att:.004
  }),.005,.35,n),Se(t,Gn(n,.05,95,60,.02,.018,.003),0,.4,n),t
}
function WI(n,e){
  let t=it(n,.5);
  return Se(t,Gn(n,.25,92,38,.04,.06,.0015),0,1.1,n),Se(t,xt(n,e,.2,.04,{
    lp:320
  }),0,1.2,n),Se(t,xt(n,e,.06,.01,{
    bp:820,q:1
  }),0,.55,n),Se(t,xt(n,e,.03,.004,{
    hp:1800,lp:5e3
  }),0,.2,n),fi(t,1.6)
}
function GI(n){
  let e=it(n,2.4);
  for(let t=0;
  t<e.length;
  t++){
    let i=t/n;
    e[t]=(Math.sin(at*3150*i)+.7*Math.sin(at*4013*i+1)+.35*Math.sin(at*5310*i+2))*(1-Math.exp(-i/.12))*Math.exp(-i/.55)
  }
  return e
}
function qI(n,e,t){
  let i=it(n,.5),s=[640,880,745][t%3]*Dt(e,.97,1.03);
  return Se(i,xt(n,e,.015,.003,{
    hp:1500
  }),0,1,n),Se(i,xt(n,e,.04,.008,{
    lp:1800
  }),0,.6,n),Se(i,Xt(n,.48,[1,1.58,2.24,2.92,3.71,4.93,6.31,8.1].map((r,a)=>[s*r,.13/(1+a*.55),1/(1+a*.5)]),e),5e-4,.42,n),i
}
function XI(n,e,t){
  let i=it(n,.36),s=[1,1.1,.9][t%3];
  return Se(i,xt(n,e,.06,.013,{
    lp:950*s
  }),0,1.1,n),Se(i,Gn(n,.05,150*s,70,.012,.016),0,.6,n),Se(i,xt(n,e,.012,.002,{
    hp:2e3
  }),0,.6,n),Se(i,xt(n,e,.12,.024,{
    bp:3500*s,q:.7
  }),.003,.3,n),Se(i,Wa(n,e,.34,16,{
    from:.03,fall:1.8,hp:1800,ampFall:.1
  }),0,.35,n),i
}
function YI(n,e,t){
  let i=it(n,.26),s=t?1.14:1;
  return Se(i,Xt(n,.2,[[238*s,.03,1],[512*s,.022,.8],[893*s,.016,.6],[1410*s,.01,.4]],e),0,.6,n),Se(i,xt(n,e,.03,.006,{
    lp:2100
  }),0,.8,n),Se(i,xt(n,e,.01,.002,{
    hp:3e3
  }),0,.5,n),Se(i,Wa(n,e,.2,6,{
    from:.01,fall:2,bp:2600,q:1.5
  }),0,.3,n),i
}
function $I(n,e,t){
  let i=Y6(n,e,.5,.8+t*.2);
  return Se(i,Va(n,.035,420,1150),0,.5,n),i
}
function ZI(n,e,t){
  let i=it(n,.3),s=[1,1.12,.9][t%3];
  Se(i,xt(n,e,.03,.007,{
    hp:4e3
  }),0,.9,n),Se(i,Xt(n,.12,[[2920*s,.022,1],[4730*s,.018,.8],[7310*s,.012,.6],[1180*s,.03,.5]],e),0,.4,n),Se(i,xt(n,e,.05,.012,{
    bp:320*s,q:1.5
  }),0,.9,n);
  let o=e0(n,.06,e);
  kt(o,"bp",2400,1,n);
  for(let r=0;
  r<o.length;
  r++){
    let a=r/n;
    o[r]*=(Math.sin(at*118*a)>.2?1:.1)*Math.exp(-a/.02)
  }
  return Se(i,o,.004,.5,n),Se(i,Wa(n,e,.28,10,{
    from:.02,fall:1.6,hp:5e3,ampFall:.08
  }),0,.3,n),i
}
function jI(n,e){
  let t=it(n,.45);
  Se(t,xt(n,e,.01,.002,{
    hp:2500
  }),0,1,n);
  for(let i=0;
  i<9;
  i++){
    let s=Dt(e,3200,9500);
    Se(t,Xt(n,.1,[[s,Dt(e,.01,.03),1],[s*1.47,.01,.5]],e),Math.pow(e(),2)*.3,Dt(e,.1,.35),n)
  }
  return t
}
function KI(n,e,t){
  let i=it(n,.75),s=[3300,2700,3900][t%3],o=[820,1100,700][t%3],r=0,a=e0(n,.75,e);
  for(let l=0;
  l<i.length;
  l++){
    let c=l/n,u=o+(s-o)*Math.exp(-c/.16),f=1+.035*Math.sin(at*(18+30*c)*c);
    r+=at*u*f/n,i[l]=(Math.sin(r)+.3*Math.sin(2*r))*(1-Math.exp(-c/.004))*Math.exp(-c/.19)
  }
  return y0(a,"bp",l=>o+(s-o)*Math.exp(-l*.75/.16),6,n),Se(i,Mn(a,n,ms(.15,.003)),0,1.6,n),Se(i,xt(n,e,.01,.002,{
    hp:2500
  }),0,.7,n),i
}
var Kv=(n,e)=>Math.round(n*e)/e;
function*JI(n,e){
  let i=n*2,s=new Float32Array(i),o=[[184,2.5],[207.5,3.5],[233,2],[258.5,4.5]];
  for(let[l,c]of o){
    let u=Kv(l,2),f=Kv(c,2),h=e()*at,p=e()*at;
    for(let d=0;
    d<i;
    d++){
      let m=d/n,x=at*u*m+h;
      s[d]+=(Math.sin(x)+.5*Math.sin(2*x+1)+.3*Math.sin(3*x+2)+.16*Math.sin(4*x)+.08*Math.sin(6*x))*(.72+.28*Math.sin(at*f*m+p))*.25
    }
    yield
  }
  let r=gu(n,2,e,l=>{
    kt(l,"hp",1100,.7,n),kt(l,"lp",5200,.7,n)
  },.25),a=Kv(46,2);
  for(let l=0;
  l<i;
  l++)s[l]+=r[l]*(.55+.45*Math.sin(at*a*l/n))*.5;
  return s
}
function QI(n,e){
  let i=n*2,s=new Float32Array(i);
  for(let r=0;
  r<i;
  r++){
    let a=r/n,l=1.1*Math.sin(at*.5*a)+.5*Math.sin(at*1.5*a+1),c=at*310*a+l,u=.7+.3*Math.sin(at*1.5*a),f=(Math.sin(c)+.45*Math.sin(2*c+l)+.2*Math.sin(4*c+.5))*.3*u,h=at*62*a;
    f+=(Math.sin(h)+.5*Math.sin(2*h)+.33*Math.sin(3*h)+.2*Math.sin(5*h))*.28,s[r]=f
  }
  let o=gu(n,2,e,r=>{
    kt(r,"hp",2800,.7,n),kt(r,"lp",7e3,.7,n)
  },.25);
  for(let r=0;
  r<i;
  r++)s[r]+=o[r]*.12*(.6+.4*Math.sin(at*1.5*r/n+2));
  return s
}
function ez(n,e){
  let i=n*2,s=new Float32Array(i);
  for(let r=0;
  r<i;
  r++){
    let a=r/n,l=at*50*a;
    s[r]=(Math.sin(l)*.5+Math.sin(2*l+.4)+.5*Math.sin(3*l+1)+.3*Math.sin(4*l)+.22*Math.sin(6*l+2)+.12*Math.sin(10*l))*.3*(.9+.1*Math.sin(at*.5*a))+Math.sin(at*4100*a)*.012*(.6+.4*Math.sin(at*1*a))+Math.sin(at*1250*a+.6*Math.sin(at*2*a))*.02
  }
  let o=gu(n,2,e,r=>kt(r,"bp",2100,1.2,n),.25);
  for(let r=0;
  r<i;
  r++)s[r]+=o[r]*.16*Math.pow(.5+.5*Math.sin(at*100*r/n),3);
  return s
}
function tz(n,e,t){
  let i=it(n,.42),s=[1,1.07,.93][t%3];
  Se(i,Va(n,.035,920*s,610*s),0,.06,n);
  let o=.03;
  return Se(i,Gn(n,.2,84*s,41,.03,.05,.002),o,1.1,n),Se(i,xt(n,e,.12,.03,{
    lp:360
  }),o,1.1,n),Se(i,xt(n,e,.03,.006,{
    lp:2600,hp:500
  }),o,.4,n),Se(i,Xt(n,.12,[[522*s,.026,1],[1133*s,.02,.7],[1871*s,.014,.5],[3040*s,.008,.3]],e),o,.2,n),Se(i,xt(n,e,.14,.04,{
    hp:3e3,att:.006
  }),o+.01,.06,n),fi(i,1.5)
}
function nz(n,e){
  let t=it(n,1.5),i=[0,0,0,0];
  Se(t,xt(n,e,.02,.004,{
    hp:2500
  }),0,.9,n);
  let s=[184,207,233,258];
  for(let a=0;
  a<Math.round(1.1*n);
  a++){
    let l=a/n,c=Math.pow(.16,l/1)*(1+.06*Math.sin(at*(9-5*l)*l)),u=0;
    for(let h=0;
    h<4;
    h++)i[h]+=at*s[h]*c/n,u+=Math.sin(i[h])+.5*Math.sin(2*i[h])+.3*Math.sin(3*i[h]);
    let f=.6+.4*Math.sign(Math.sin(at*(26-16*l)*l));
    t[a]+=u*.16*f*Math.exp(-l/.55)*(1-Math.exp(-l/.01))
  }
  let o=e0(n,1,e);
  y0(o,"bp",ei(3200,500),1,n),Se(t,Mn(o,n,ms(.35,.01)),0,.3,n);
  let r=.72;
  return Se(t,xt(n,e,.2,.035,{
    lp:3e3
  }),r,1,n),Se(t,Gn(n,.12,130,55,.02,.035),r,.8,n),Se(t,Xt(n,.4,[[705,.07,1],[1490,.05,.7],[2610,.035,.5],[4020,.02,.3]],e),r,.28,n),Se(t,Wa(n,e,.7,26,{
    from:.02,fall:1.7,hp:1500,ampFall:.2,maxLen:.008
  }),r,.5,n),Se(t,Xt(n,.2,[[1900,.03,1],[3350,.02,.6]],e),r+.19,.14,n),fi(t,1.4)
}
function iz(n,e){
  let t=it(n,1.9),i=0,s=0,o=it(n,1.3);
  for(let r=0;
  r<o.length;
  r++){
    let a=r/n,l=30+112*Math.pow(1-a/1.3,1.6);
    i+=l/n,s+=(180+1050*Math.exp(-a/.3))/n,o[r]=(2*(i-Math.floor(i))-1)*(1-Math.exp(-a/.02))*Math.pow(1-a/1.3,.7)+Math.sin(at*s)*.25*Math.exp(-a/.4)
  }
  y0(o,"lp",ei(1100,160),2.5,n),Se(t,o,0,.55,n),Se(t,xt(n,e,.03,.006,{
    hp:2e3
  }),0,.5,n);
  for(let[r,a,l]of[[.62,1,1],[.84,.75,1.22],[.98,.5,.86],[1.17,.42,1.4],[1.33,.22,1.1]])Se(t,Gn(n,.1,105*l,48,.02,.035),r,a*.9,n),Se(t,xt(n,e,.08,.016,{
    lp:2400
  }),r,a*.8,n),Se(t,Xt(n,.3,[[388*l,.07,1],[861*l,.05,.7],[1540*l,.035,.5],[2750*l,.02,.35]],e),r,a*.3,n);
  return Se(t,Wa(n,e,1,22,{
    from:0,fall:1.2,hp:1800,ampFall:.4,maxLen:.007
  }),.62,.3,n),fi(ls(t,.55),1.5)
}
function sz(n,e,t){
  let i=it(n,.52),s=t?622:1320,o=s*1.4142,r=0,a=(l,c,u,f)=>{
    let h=Math.round(c*n),p=Math.round(l*n);
    for(let d=0;
    d<h;
    d++){
      let m=d/h,x=d/n;
      r+=at*u*(1+f*m)/n;
      let v=Math.sin(r+1.6*Math.sin(r*.25)+.4*Math.sin(at*71*x));
      i[p+d]+=Math.tanh(v*2.2)*Math.min(1,d/(.004*n),(h-d)/(.012*n))
    }
  };
  return a(0,.09,s,0),a(.12,.17,o,-.05),t&&a(.3,.2,s*.5,.5),kt(i,"bp",t?1100:2100,.6,n),Se(i,xt(n,e,.4,.2,{
    hp:4e3,att:.02
  }),0,.03,n),i
}
function oz(n,e,t){
  let i=it(n,.6),s=i.length,o=.55,r=0,a=0;
  for(let c=0;
  c<s;
  c++){
    let u=c/n,f=Math.min(1,u/o),h=Math.pow(f,1.4)*(u<o?1:Math.exp(-(u-o)/.008));
    if(t){
      r+=(170+380*f*f)/n,a+=(680+900*f)/n;
      let p=2*(r-Math.floor(r))-1;
      i[c]=(p*(.7+.3*Math.sin(at*38*u))+.35*Math.sin(at*a))*h
    }else r+=(620+1900*f*f*f)/n,a+=(1240+3800*f*f*f)*1.003/n,i[c]=(Math.sin(at*r)+.4*Math.sin(at*a)+.25*Math.sign(Math.sin(at*r*.5)))*h*(.8+.2*Math.sin(at*(20+60*f)*u))
  }
  kt(i,"lp",t?2600:7e3,.7,n),kt(i,"hp",t?120:400,.7,n);
  let l=t?7:5;
  for(let c=0;
  c<l;
  c++){
    let u=o*Math.sqrt(c/l);
    Se(i,Xt(n,.03,[[t?1500:3800,.004,1],[t?2600:6100,.003,.6]],e),u,.12+.2*c/l,n)
  }
  return i
}
function rz(n,e){
  let t=it(n,1.7);
  Se(t,xt(n,e,.01,.002,{
    hp:2500
  }),0,1,n);
  let i=e0(n,.5,e);
  kt(i,"bp",3e3,.8,n);
  let s=1;
  for(let l=0;
  l<i.length;
  l++){
    let c=l/n;
    l%220===0&&(s=e()<.55+.4*(1-c/.5)?1:0),i[l]=(i[l]*(Math.sin(at*100*c)>-.2?1:.15)+.35*Math.sign(Math.sin(at*100*c))*(e()-.3))*s*Math.exp(-c/.3)
  }
  Se(t,i,.005,.8,n);
  let o=it(n,1.25),r=0,a=0;
  for(let l=0;
  l<o.length;
  l++){
    let c=l/n,u=Math.pow(.22,c/1.2);
    r+=at*100*u/n,a+=at*(150+1900*Math.pow(1-c/1.25,2.2))/n,o[l]=((Math.sin(r)+.6*Math.sin(2*r)+.4*Math.sin(3*r)+.25*Math.sin(5*r))*.5+Math.sin(a)*.22)*Math.pow(1-c/1.25,1.2)*(1-Math.exp(-c/.03))
  }
  return Se(t,o,.4,.8,n),Se(t,Gn(n,.12,140,60,.03,.04),.4,.5,n),fi(t,1.3)
}
function*az(n,e,t){
  let i=it(n,6.5),s=e0(n,6.4,e);
  yield,y0(s,"lp",ei(t?520:380,70,.6),.7,n),yield;
  let o=[];
  for(let u=0;
  u<9;
  u++)o.push([Dt(e,.05,3.6),Dt(e,.12,.5),Dt(e,.4,1)]);
  let r=0,a=0,l=u=>{
    let f=0;
    for(let[h,p,d]of o){
      let m=(u-h)/p;
      f+=d*Math.exp(-m*m)
    }
    return(.25+f)*Math.exp(-u/1.9)*(1-Math.exp(-u/.05))
  };
  for(let u=0;
  u<s.length;
  u++)(u&31)===0&&(r=l(u/n),a=(l((u+32)/n)-r)/32),s[u]*=r,r+=a;
  Se(i,s,0,1,n),yield;
  let c=e0(n,6,e);
  return kt(c,"bp",48,1.2,n),Se(i,Mn(c,n,ms(2,.2)),.05,3,n),t&&Se(i,xt(n,e,.3,.06,{
    hp:300,lp:2500
  }),.02,.25,n),i
}
var X6=[0,1,.435,.268,.19,.145,.116,.097];
function lz(n,e){
  let t=it(n,5),i=t.length;
  for(let s=0;
  s<i;
  s++){
    let o=s/n,r=.0025*Math.sin(at*4.3*o),a=Math.min(1,o/.45)*Math.min(1,(5-o)/1.5)*(o<3.2?1:Math.exp(-(o-3.2)/.7)),l=0;
    for(let c=1;
    c<=7;
    c++)l+=Math.sin(at*92.5*c*o*(1+r)+c)*X6[c];
    for(let c=1;
    c<=4;
    c++)l+=.45*Math.sin(at*138.6*c*o+c*2)*X6[c];
    t[s]=l*a
  }
  return kt(t,"lp",520,.7,n),t
}
function cz(n,e,t){
  let i=it(n,1.4),s=t?3:4,o=.02;
  for(let r=0;
  r<s;
  r++){
    let a=Dt(e,.17,.26)*(t?1.4:1),l=Math.round(a*n),c=Math.round(o*n),u=(t?1250:1550)*(1-r*.04),f=0;
    for(let h=0;
    h<l&&c+h<i.length;
    h++){
      let p=h/l,d=u*(1+.55*Math.sin(Math.PI*Math.pow(p,.6))-.25*p);
      f+=at*d/n;
      let m=1+.3*Math.sin(at*63*h/n);
      i[c+h]+=(Math.sin(f)+.6*Math.sin(2*f+.5)+.35*Math.sin(3*f)+.15*Math.sin(4*f))*m*Math.pow(Math.sin(Math.PI*p),.7)*(1-r*.14)
    }
    o+=a+Dt(e,.05,.12)
  }
  return kt(i,"lp",4200,.7,n),i
}
function uz(n,e,t){
  let i=it(n,1.1),s=t?1.19:1,o=.01,r=t?3:4;
  for(let a=0;
  a<r;
  a++)Se(i,Xt(n,.5,[[2310*s,Dt(e,.06,.13),1],[3740*s,.07,.7],[5910*s,.04,.5],[8130*s,.025,.3],[1012*s,.03,.3]],e),o,Dt(e,.35,1),n),Se(i,xt(n,e,.004,.001,{
    hp:3e3
  }),o,.3,n),o+=Dt(e,.09,.26);
  return i
}
function fz(n,e){
  let t=it(n,2.8),i=it(n,2.2);
  return Se(i,Xt(n,2.2,[[47,.7,1],[77,.55,.9],[121,.4,.7],[163,.3,.5],[214,.22,.4],[330,.12,.25]],e),0,.5,n),Se(i,xt(n,e,.5,.11,{
    lp:420
  }),0,1,n),Se(t,i,0,1,n),Se(t,i,.36,.3,n),Se(t,i,.61,.12,n),t
}
// Two descending, slightly detuned electronic voices. Generated once in the
// normal effects bank, with a short attack and a zero-amplitude tail.
function slPhaseChime(rate){
  const out=it(rate,.32);
  for(let i=0;i<out.length;i++){
    const t=i/rate,u=i/out.length;
    const pitch=2*Math.PI*(156*t+24*(1-Math.exp(-29*t)));
    const envelope=Math.min(1,t*320)*Math.exp(-9*t)*(1-u*u);
    out[i]=envelope*(Math.sin(pitch)+.39*Math.sin(2.03*pitch)+.5*Math.sin(pitch*.5));
  }
  return out
}
function hz(n,e){
  let t=it(n,.09);
  return Se(t,Xt(n,.08,[[1820,.009,1],[2730,.007,.6],[640,.012,.5]],e),0,1,n),Se(t,xt(n,e,.004,.001,{
    hp:2500
  }),0,.5,n),t
}
function dz(n,e){
  let t=it(n,.06);
  return Se(t,Xt(n,.05,[[3200,.008,1],[4800,.005,.3]],e),0,1,n),t
}
function*pz(n,e){
  let i=function*(s){
    let o=gu(n,6,s,u=>{
      kt(u,"hp",900,.6,n),kt(u,"lp",8500,.6,n)
    });
    yield;
    let r=gu(n,6,s,u=>{
      kt(u,"bp",420,.5,n)
    }),a=o.length,l=qv(a,[o,.5],[r,.75]),c=new Float32Array(a);
    for(let u=0;
    u<1020;
    u++){
      let f=Math.floor(s()*a),h=Math.round(Dt(s,6e-4,.003)*n),p=Math.pow(s(),3)*1.6+.15;
      for(let d=0;
      d<h;
      d++)c[f]+=(s()*2-1)*p*Math.exp(-5*d/h),++f>=a&&(f=0)
    }
    yield,y0(c,"hp",()=>2200,.7,n,2),yield;
    for(let u=0;
    u<30;
    u++){
      let f=Dt(s,700,2100);
      Ni(c,Va(n,Dt(s,.008,.02),f,f*1.7),s()*6,Dt(s,.08,.3),n)
    }
    for(let u=0;
    u<a;
    u++)l[u]+=c[u]*.55;
    return l
  };
  return[yield*i(as(Math.floor(e()*1e9))),yield*i(as(Math.floor(e()*1e9)))]
}
function*mz(n,e){
  let i=function*(s){
    let o=gu(n,6,s,c=>{
      kt(c,"lp",1300,.6,n),kt(c,"hp",110,.7,n)
    }),r=o.length,a=new Float32Array(r);
    for(let c=0;
    c<1560;
    c++)a[Math.floor(s()*r)]+=(s()*2-1)*(.2+Math.pow(s(),4)*3);
    let l=qv(r,[o,.8]);
    for(let[c,u,f]of[[1820,14,1],[2740,16,.8],[4150,18,.6],[6200,14,.35],[940,8,.7]]){
      let h=Float32Array.from(a);
      y0(h,"bp",()=>c,u,n,2);
      for(let p=0;
      p<r;
      p++)l[p]+=h[p]*f*5;
      yield
    }
    for(let c=0;
    c<4;
    c++){
      let u=Dt(s,900,1600);
      Ni(l,Va(n,.014,u,u*1.8),s()*6,.25,n)
    }
    return l
  };
  return[yield*i(as(Math.floor(e()*1e9))),yield*i(as(Math.floor(e()*1e9)))]
}
function gz(n,e){
  let s=e0(n,8.5,e),o=Float32Array.from(s);
  y0(s,"bp",r=>{
    let a=r*8.5;
    return 380+190*Math.sin(at*a/8)+90*Math.sin(at*a/2.667+1)
  },1.3,n),y0(o,"bp",r=>{
    let a=r*8.5;
    return 1350+260*Math.sin(at*a/4+2)
  },9,n);
  for(let r=0;
  r<s.length;
  r++){
    let a=r/n;
    s[r]=s[r]*(.7+.3*Math.sin(at*a/8+.5))+o[r]*.22*Math.pow(.5+.5*Math.sin(at*a/4+1),2)
  }
  return t5(s,n*8,!0)
}
function*xz(n,e){
  let s=e0(n,8.5,e),o=e0(n,8+.5,e),r=e0(n,8+.5,e);
  yield,kt(s,"lp",1100,.6,n),kt(s,"hp",70,.7,n),kt(o,"hp",2400,.7,n),kt(r,"bp",520,1.2,n),yield;
  for(let a=0;
  a<s.length;
  a++){
    let l=a/n,c=l%4/4,u=Math.pow(.5-.5*Math.cos(at*c),1.5),f=Math.exp(-Math.pow((c-.5)/.05,2)),h=Math.exp(-Math.pow((c-.68)/.16,2)),p=.5-.5*Math.cos(at*((l+1.3)%2.667)/2.667);
    s[a]=s[a]*(.3+.7*u+.25*p)+r[a]*f*1.8+o[a]*h*.35
  }
  return t5(s,n*8,!0)
}
function vz(n,e){
  let t=(i,s)=>{
    let o=it(n,1.4),r=[[.062,.55],[.089,.42],[.118,.36],[.151,.26],[.178,.2],[.243,.1]];
    for(let[l,c]of r)Se(o,xt(n,i,.01,.0018,{
      hp:700,lp:5500
    }),l*(s?1.07:.96)+Dt(i,0,.006),c*Dt(i,.6,1.15),n);
    let a=e0(n,1.3,i);
    return kt(a,"hp",300,.7,n),y0(a,"lp",ei(6e3,900,.6),.7,n),Se(o,Mn(a,n,ms(.27,.04)),.04,.045,n),o
  };
  return[t(as(Math.floor(e()*1e9)),0),t(as(Math.floor(e()*1e9)),1)]
}
function yz(n,e){
  let t=(i,s)=>{
    let o=it(n,2.2),r=e0(n,2.18,i);
    y0(r,"lp",ei(5200,650,.5),.7,n),Se(o,Mn(r,n,ms(.33,.006)),.012,.3,n);
    let a=e0(n,2.1,i);
    kt(a,"lp",260,.7,n),Se(o,Mn(a,n,ms(.4,.01)),.012,.5,n);
    for(let[l,c]of[[.018,.7],[.031,.55],[.047,.45],[.093,.3],[.139,.2]])Se(o,xt(n,i,.008,.0015,{
      lp:4500
    }),l*(s?1.09:.95),c,n);
    return o
  };
  return[t(as(Math.floor(e()*1e9)),0),t(as(Math.floor(e()*1e9)),1)]
}
