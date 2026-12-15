const rc11Faces=[null,{
    "kind":1,"cy":4.7,"cx":-1.57,"rx":1.94,"ry":1.63,"chamfer":0.27,"slope":0,"back":0.142
  },{
    "kind":4,"cy":4.04,"cx":-11.144,"rx":1.395,"ry":1.395,"chamfer":0,"slope":0,"back":0.095
  },{
    "kind":0,"cy":3.87,"cx":-8.627,"rx":1.534,"ry":1.534,"chamfer":0.494,"slope":0,"back":0.097
  },{
    "kind":5,"cy":4.24,"cx":-14.124,"rx":1.529,"ry":1.529,"chamfer":0,"slope":0,"back":0.041
  },{
    "kind":2,"cy":5.05,"cx":-1.98,"rx":2.24,"ry":1.54,"chamfer":0.315,"slope":0,"back":0.161
  },{
    "kind":0,"cy":3.85,"cx":-10.686,"rx":1.542,"ry":1.542,"chamfer":0.49,"slope":0,"back":0.1
  }];
function rc7Optic(g,num,x,y){
 const t=rc11Faces[num];
 g.studioPart('os-os'+num,x,y);
 if(x===0&&y===0&&(num===1||num===5))
  g.capArt(t.cx+.374,t.cy,0,.063,2*t.ry-.16,2*t.rx-.115,.46,'fTeal',.019,0);
 return {...t,cx:t.cx+x,cy:t.cy+y}
}
function rc11Top(g,num,x,y){
 g.studioPart('native-arc'+num,x,y);
 const lent=r10Motion['fx'+num].lens;
 if(x===0&&y===0&&(num===1||num===2||num===5))
  g.capArt([0,1,.6,0,0,-2.35][num],lent.cy-5.1,0,.048,2*lent.ry-.14,2*lent.rx-.13,.48,'fTeal',.015,0);
 return {...lent,cx:lent.cx+[0,0,0,-.094,-.13,0,-.095][num]}
}

// Gallery-only art palette. All marks are local to the model's baked mesh.
function rc8Seat(n,k){
 if(n===6)return [0,391,397,393,368,390,389][k];
 return [0,425,423,424,445,425,429][k]+(n===4?6:n===1?-1:0)
}
Object.assign(paintIndex,{
 bzGun:[.196,.218,.24,.255,0],bzIron:[.444,.466,.485,.237,0],
 bzBody:[.238,.248,.259,.34,0],bzSatin:[.655,.67,.678,.245,0],bzGlint:[.848,.85,.842,.32,0],
 bzFiber:[.236,.253,.276,.338,2],bzRidge:[.176,.185,.19,.565,1],
 bzShade:[.082,.091,.105,.445,0],bzEtch:[.125,.141,.16,.336,8],
 bzMist:[.43,.464,.49,.421,8],bzIndigo:[.112,.137,.16,.32,0]
});
function rc7Forge(g,n,future,enhanced){
 const S=.12,X=x=>x*S,Y=y=>(118-y)*S;
 const {poly,box,bolt,line,mark,rod,disk,roundrect:rr,pair}=g;
 const p=a=>{let xy=[];for(let i=0;i<a.length;i+=2)xy.push([X(a[i]),Y(a[i+1])]);return xy};
 const main=(pts,d,m,b=1,holes=[],z=0)=>poly(p(pts),X(d),m,X(z),X(b),holes.map(p));
 const skins=(pts,d,z,m,b=.45,holes=[])=>pair(sign=>main(pts,d,m,b,holes,sign*z));
 const B=(x,y,z,w,h,d,m,b=1,a=0)=>box(X(x),Y(y),X(z),X(w),X(h),X(d),m,X(b),-a);
 const sides=(x,y,z,w,h,d,m,b=.4,a=0)=>pair(s=>B(x,y,s*z,w,h,d,m,b,a));
 const slot=(x,y,w,h,z,t,m,k=2,b=.2)=>pair(d=>poly(rr(X(x),Y(y),X(w),X(h),X(k)),X(t),m,X(z*d),X(b)));
 const rodX=(x,y,r,len,m,z=0,r2=r,k=24)=>rod(X(x),Y(y),X(z),X(r),X(len),m,'x',k,X(r2));
 const dots=(x,y,z,r=2.1,m='edge')=>{D(x,y,z,r,.8,m,10);D(x,y,z+.49,r*.56,.31,'void',6)};
 const ink=(text,x,y,z,h,m='ink',wid=0)=>pair(d=>mark(text,X(x),Y(y),X(z*d),X(h),m,X(wid)));
 const L=(a,b,c,d,z,w,m,depth=.4,bevel=0)=>pair(k=>line(X(a),Y(b),X(c),Y(d),X(z*k),X(w),X(depth),m,X(bevel)));
 const D=(x,y,z,r,d,m,k=16)=>pair(sign=>disk(X(x),Y(y),X(sign*z),X(r),X(d),m,k));
 const heavy=n===6, long=n===4, short=n===1, under=n===5, car=n===2;
 paintIndex.ndSand??=[.47,.381,.329,.35,0];
 paintIndex.ndBlue??=[.268,.319,.355,.29,0];
 paintIndex.ndCopper??=[.551,.451,.382,.36,0];
 const key=(future?'n':'g')+n;
 r10Art(g,key);
 const {contact,foot,touch,lean,width}=r10Motion[key];
 const xx=X(enhanced?rc8Seat(n,enhanced):[0,428,418,425,443,420,378][n]),yy=Y(75.5);
 let lens;
 if(enhanced)lens=rc7Optic(g,enhanced,xx,yy);
 else if(heavy){lens=rc11Top(g,n,xx,yy)}
 else if(n===3&&future){
   g.studioPart("dawn-top");
   lens={...r10Motion.n3.lens,cy:11.74,cx:38.57,rx:1.42,ry:1.42};
 }
 else if(car){
   const pal=m=>m==='body'||m==='edge'?'ndCopper':m==='black'?'ndSand':m==='knurl'?'rail':m;
   const warm={...g};
   for(const [k,id]of Object.entries({rod:5,poly:2,box:6,disk:5,line:7,bolt:4}))warm[k]=(...a)=>{a[id]=pal(a[id]);return g[k](...a)};
   lens=rc6Optic(warm,4,xx,yy);
   lens.kind=4;lens.back=.091;
   rodX(418-99,75.5-4.15/.12,19.37,1.37,'ndSand');
   rodX(418-103,75.5-4.15/.12,19.37,1.37,'rail');
   D(418,41,22,12,1.28,'ndSand',24);
   D(418,41,22.95,10.36,.78,'ndCopper',24);
   L(411,46,425,36,23.54,2.11,'rail');
   for(let j=0;j<7;j++){
     const ang=j*.46;
     L(418+8.95*Math.cos(ang),41-8.95*Math.sin(ang),418+10.6*Math.cos(ang),41-10.6*Math.sin(ang),23.56,.75,'rAl')
   }
   if(future)rodX(418-101,75.5-4.15/.12,18.78,1.73,'rIce');
 }else if(n===3){
   lens=rc6Optic(g,n,xx,yy);
   rodX(532,41,17,61,'black');rodX(510,41,15,20,'knurl');
   B(512,59,0,25,30,26,'rail',.96);
   for(let [u,k,w,m] of [[503,15,6,'rail'],[511,19,8,'slate'],[538,18,5,'body'],[558,19,7,'knurl'],[563,17,4,'edge'],[566,13,3,'lens']])rodX(u,41,k,w,m);
   dots(514,62,13.63,6,'slate');
   sides(465,69,17.4,173,9,5.5,'body',.75);
   for(let xx of [413,445,525])dots(xx,69,20.29,3.2,'edge');
   if(future){
     sides(438,42,26,34,37,5,'body',1.19);
     for(let x of [428,448]){D(x,42,29,8.61,3,'knurl');D(x,42,31,5.73,1.17,'edge');dots(x,42,31.6,2.94,'rail')}
     slot(438,31,14,3.21,29.52,.83,'rIce',1.12);
   }
 }else if(short&&!future){
   lens=rc6Optic(g,3,xx,yy);
   B(442,52,0,33,26,34,'black',1.22);
   D(442,47,18,13.2,9,'knurl');
   D(442,47,23.02,9.66,1.63,'edge');
   L(437,52,447,42,24.05,2.42,'rail');
   D(418,35,24,9,7,'knurl');
   D(418,35,28,6,2,'edge');
   L(414,39,422,31,29.35,2,'rail');
 }else{
   lens=rc6Optic(g,n,xx,yy);
   if(n===5&&!future){
     sides(410,43,22,16,10,4,'rGold',.62);
     ink('S',410,43,24.22,6,'rail');
     for(let i of [0,1])dots(429+i*8,50,22.35,3.11);
   }
 }
 return {lens,contact,foot,touch,lean,width,fore:long?[.005,-.039]:heavy?[-.014,-.061]:under?[-.028,-.041]:[-.003,-.047]}
}


// Legacy gallery: read the old procedural meshes; convert per-vertex surfaces to the same one-draw layout.
