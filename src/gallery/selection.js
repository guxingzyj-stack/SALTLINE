const rc7Cache=new Map();
let rc7InUse=new Set();
function rc7Hold(arr){rc7InUse=new Set(arr);rc7Trim()}
function rc7Trim(){
 if(rc7Cache.size<=10)return;
 for(const [k,v] of rc7Cache){
   if(rc7InUse.has(v.geo))continue;
   rc7Cache.delete(k);v.geo.dispose();
   if(rc7Cache.size<=10)break;
 }
}
function rc7Look(num,native=0){
 const k=native?"native"+native:"studio"+num;
 if(!rc7Cache.has(k)){
   const geo=forge(g=>native?rc11Top(g,native,0,0):rc7Optic(g,num,0,0));
   geo.name="SALTLINE / optic "+num;
   rc7Cache.set(k,{geo});rc7Trim()
 }
 const pair=rc7Cache.get(k);rc7Cache.delete(k);rc7Cache.set(k,pair);return pair.geo;
}
function rc7Object(e,optic){
 const num=e.group,tag=e.key+"/"+optic;
 if(!num&&!rc7Cache.has(tag)){
   const pair=rc8Back(e,optic);r10Compact(pair.geo);
   rc7Cache.set(tag,pair);rc7Trim()
 }
 if(!rc7Cache.has(tag)){
   let props;
   const geo=forge(g=>{props=e.line===0?rc6Forge(g,num,optic):rc7Forge(g,num,e.line===4,optic)});
   geo.name="SALTLINE / "+tag;
   const c=geo.userData.rc6Centre;
   const {lens,contact,foot,touch,lean,width,fore}=props;
   const s=[0,.00096,.001,.001,.00104,.001,.00104][num],scale=s/.12;
   const y0=[0,-.003,-.004,-.004,.005,-.004,0][num],z0=[0,.358,.369,.369,.376,.369,.375][num];
   const location=([x,y])=>[y0+(118-y)*s,z0-x*s];
   const L=num===6,D=num===4;
   const fit={scale,ty:c.y*scale+y0,tz:z0-c.x*scale,
    glass:[lens.kind,y0+lens.cy*scale,z0-lens.cx*scale,lens.rx*scale,lens.ry*scale,lens.chamfer,lens.slope,lens.back],
    motion:[location(contact),location(foot),lean,width,L?[-.008,.008]:D?[.019,-.01]:[.009,-.008],fore,
     L?[.137,-.023,-.421]:D?[.129,-.028,-.387]:[.112,-.028,-.373],
     L?[.209,.417,-.491]:D?[.236,.394,-.582]:[.255,.415,-.633], L?.026:D?-.027:.002,L?1.08:D?1.03:1],
    tail:[...location(touch),L?.051:.026,.028,L?.056:.054]};

   rc7Cache.set(tag,{geo:r10Compact(geo),fit});rc7Trim();
 }
 const pair=rc7Cache.get(tag);rc7Cache.delete(tag);rc7Cache.set(tag,pair);
 return pair
}
function rc6Forge(g,n,enhanced){
 const S=.12,X=x=>x*S,Y=y=>(118-y)*S;
 const {poly,box,bolt,line,mark,rod,disk,roundrect:rr,pair}=g;
 const p=a=>{let xy=[];for(let i=0;i<a.length;i+=2)xy.push([X(a[i]),Y(a[i+1])]);return xy};
 const main=(pts,d,m,b=1,holes=[],z=0)=>poly(p(pts),X(d),m,X(z),X(b),holes.map(p));
 const skins=(pts,d,z,m,b=.45,holes=[])=>pair(sign=>main(pts,d,m,b,holes,sign*z));
 const B=(x,y,z,w,h,d,m,b=1,a=0)=>box(X(x),Y(y),X(z),X(w),X(h),X(d),m,X(b),-a);
 const sides=(x,y,z,w,h,d,m,b=.4,a=0)=>pair(s=>B(x,y,s*z,w,h,d,m,b,a));
 const slot=(x,y,w,h,z,t,m,k=2,b=.2)=>pair(d=>poly(rr(X(x),Y(y),X(w),X(h),X(k)),X(t),m,X(z*d),X(b)));
 const rodX=(x,y,r,len,m,z=0,r2=r,k=24)=>rod(X(x),Y(y),X(z),X(r),X(len),m,'x',k,X(r2));
 const dots=(x,y,z,r=2.1,m='edge')=>{D(x,y,z,r,.95,m,12);D(x,y,z+.52,r*.56,.19,'void',6)};
 const ink=(text,x,y,z,h,m='ink',wid=0)=>pair(d=>mark(text,X(x),Y(y),X(z*d),X(h),m,X(wid)));
 const L=(a,b,c,d,z,w,m,depth=.4,bevel=0)=>pair(k=>line(X(a),Y(b),X(c),Y(d),X(z*k),X(w),X(depth),m,X(bevel)));
 const D=(x,y,z,r,d,m,k=16)=>pair(sign=>disk(X(x),Y(y),X(sign*z),X(r),X(d),m,k));
 const heavy=n===6, long=n===4, short=n===1, under=n===5, car=n===2;
 const key='fx'+n;
 r10Art(g,key);
 const {contact,foot,touch,lean,width}=r10Motion[key];
 const lens=enhanced?rc7Optic(g,enhanced,X(rc8Seat(n,enhanced)),Y(75.5)):rc11Top(g,n,X([0,449,443,422,454,430,378][n]),Y(75.5));
 return {lens,contact,foot,touch,lean,width,fore:long?[.005,-.039]:heavy?[-.014,-.061]:under?[-.028,-.041]:[-.003,-.047]}
}

function rc6Optic(g,num,x,y){
 const {box:B,poly:P,rod:R,capArt:C,mark:M,disk:D,pair:F,line:L,bolt:A}=g;
 const poly=(pts,d,m,z=0,b=.048)=>P(pts.map(([a,v])=>[a+x,v+y]),d,m,z,b);
 const box=(a,v,w,h,d,m,z=0,b=.045)=>B(x+a,y+v,z,w,h,d,m,b);
 const ring=(a,v,r,len,m,t=r,n=28)=>R(x+a,y+v,0,r,len,m,'x',n,t);
 const open=[1,2,5].includes(num),wide=num===5,long=num===4,short=num===6;
 const kind=[0,1,1,0,5,2,4][num];
 const span=long?13.7:open?(wide?10:8.6):9.65;
 box(0,.23,span,.58,3.94,'rail',0,.078);
 box(0,.74,span-.37,.61,3.69,'black',0,.076);
 F(s=>{
   box(0,.665,span-.21,.94,.29,'body',s*1.97,.061);
   box(0,.649,span-1.91,.55,.045,'rail',s*2.117,.011);
   box(0,.643,span-2.16,.378,.049,'slate',s*2.146,.01);
   for(const a of [-1,1]) {
     const px=x+a*(span/2-.98);
     D(px,y+.67,s*2.118,.502,.24,'rail',14);
     D(px,y+.67,s*2.245,.39,.06,'edge',12);
     D(px,y+.67,s*2.28,.207,.025,'void',6);
   }
   M('SL / 0'+num,x,y+.656,2.176*s,.226,'ink',1.62);
 });
 if(open){
   const tall=num===1,rx=wide?2.19:1.9,ry=wide?1.49:tall?1.57:1.36,
      cy=2.715+ry,top=cy+ry,cx=wide?-2.72:tall?.29:.07;
   const shell=wide?
     [[-5.35,1.01],[-5.27,2.36],[-4.63,2.61],[-2.06,2.62],[3.7,2.45],[4.27,2.27],[4.27,1.04]]:
     [[-5.58,1.02],[-5.58,1.96],[-4.48,2.69],[3.85,2.69],[4.98,1.88],[4.98,1.05]];
   poly(shell,4.17,'rail',0,.083);
   if(wide){
     box(4.35,1.92,3.58,1.92,3.18,'knurl',0,.14);
     box(5.68,1.96,1.08,2.01,3.39,'black',0,.11);
   }
   const cut=wide?.34:.247;
   const side=wide?
     [[-4.92,2.21],[-4.75,3.21],[-3.51,4.86],[-2.74,top+.32],[1.56,top+.32],[2.11,4.17],[3.34,2.98],[4.51,2.39],[4.51,1.27],[.32,1.27],[-.47,.65],[-2,.65],[-2.59,1.17],[-4.99,1.17]]:
     [[-5.22,1.26],[-5.21,2.06],[-4.49,2.59],[-1.98,2.61],[-1.08,3.06],[-.14,4.16],[cx+.57,top+.33],[3.86,top+.33],[4.91,1.26]];
   F(s=>{
     poly(side,.44,'body',s*(rx+.225),.078);
     box(.06,1.897,4.55,.82,.14,'black',s*(rx+.458),.053);
     box(.06,1.902,3.88,.46,.14,'void',s*(rx+.515),.031);
     box(.13,1.89,3.45,.185,.11,'edge',s*(rx+.603),.02);
     A(x-3.74,y+1.93,s*(rx+.454),.46,'edge');
     A(x+3.58,y+1.79,s*(rx+.456),.271,'slate');
     M('ARC',x+(wide?-.46:2.01),y+top-.81,s*(rx+.457),.387,'ink',1.37);
     box(wide?-.46:2.01,top-1.26,1.57,.075,.024,'slate',s*(rx+.448),.004);
     box(-2.35,2.25,.44,.146,.05,'ice',s*(rx+.492),.013);
   });
   const start=wide?-2.73:cx+.53,end=wide?1.62:3.85;
   box((start+end)/2,top+.227,end-start,.438,2*rx+.59,'body',0,.082);
   box((start+end)/2,top+.428,end-start-.65,.049,2*rx-.31,'knurl',0,.012);
   box((start+end)/2,top-.008,end-start-.065,.104,2*rx-.25,'rail',0,.022);
   // The thin octagonal bezel is hollow in the exhibition and in the first-person scene.
   F(s=>{
     const off=rx*.82*s;
     box((start+end)*.5,top-.12,end-start,.31,.57,'rail',off,.049);
     box((start+end)*.5,2.77,end-start,.305,.58,'rail',off,.045);
   });
   return {kind,cy:y+cy,cx:x+cx,rx,ry,chamfer:cut,slope:0,back:wide?.161:.143};
 }
 const v=long?4.15:short?3.68:4.12,mid=short?-1.05:long?0:-1.84;
 const cy=y+v;
 poly([[-span*.46,.93],[-span*.42,1.71],[span*.38,1.71],[span*.46,.93]],3.3,'rail');
 if(long){
   ring(0,v,1.61,15.6,'black');
   for(const a of [-4.65,4.65]){
     box(a,2.18,2.09,1.61,3.26,'black',0,.075);
     ring(a,v,1.882,2.09,'body');
     F(s=>{
       box(a,v,2.22,.2,.93,'slate',s*1.67,.032);
       for(const b of [-.58,.58])D(x+a+b,y+v,s*2.144,.144,.056,'void',8);
     });
   }
   ring(-7.78,v,2.22,1.71,'knurl',1.625);
   ring(-10.72,v,2.21,4.37,'body');
   ring(-13.09,v,2.29,1.07,'knurl');
   ring(9.04,v,1.6,4.96,'black',2.647);
   ring(13.03,v,2.647,3.29,'body');
   ring(14.71,v,2.72,.89,'black');
   for(const a of [-12.39,-9.83,-8.88])ring(a,v,2.28,.106,'rail');
   F(s=>M('VANTA',x-11.09,cy,s*2.22,.33,'ink',2.13));
 }else{
   box(0,1.65,span-.78,1.36,3.45,'rail',0,.088);
   ring(-3.36,v,2.05,4.76,'black');
   ring(-5.83,v,2.17,1.05,'knurl');
   ring(-5.14,v,2.21,.21,'edge');
   ring(-4.48,v,2.14,.25,'rail');
   ring(0,v,2.063,5.57,'body');
   ring(3.23,v,1.96,4.51,'rail',2.49);
   ring(5.43,v,2.49,1.94,'black');
   poly([[-4.17,1.59],[-4.08,v+1.67],[-3.71,v+2.19],[.08,v+2.06],[4.08,v+2.72],[4.81,v+2.6],[4.69,v+1.37],[.26,1.66]],2.35,'body',0,.067);
   F(s=>{
     const sh=[[-3.55,v-1.4],[-3.44,v+1.3],[.71,v+1.19],[4.47,v+1.69],[4.27,v-1.31],[.1,v-.86]];
     poly(sh,.337,'body',s*2.145,.062);
     box(1.953,v+.1,3.75,1.5,.12,'rail',s*2.318,.056);
     box(1.953,v+.095,3.35,1.07,.109,'black',s*2.39,.042);
     M(short?'NOVA':'AETHER',x+1.951,cy+.088,s*2.452,.304,'ink',1.841);
     D(x-4.23,cy+.18,s*2.087,.241,.147,'edge',12);
     D(x-4.23,cy+.18,s*2.175,.109,.05,'ice',10);
   });
 }
 const capRadius=long?1.906:1.361;
 ring(mid,v,capRadius+.21,long?4.39:2.49,'rail');
 for(let [h,r,d,m] of [[1.81,1.03,.94,'body'],[2.28,1.21,.166,'edge'],[2.594,1.245,.54,'knurl'],[2.871,1.084,.128,'rail']])R(x+mid,cy+h,0,r,d,m,'y',20);
 F(s=>{
   const z=long?1.82:2.23;
   D(x+mid,cy,s*z,capRadius,.84,'black',28);
   D(x+mid,cy,s*(z+.44),capRadius*.895,.54,'knurl',28);
   D(x+mid,cy,s*(z+.73),capRadius*.839,.109,'edge',28);
   D(x+mid,cy,s*(z+.79),capRadius*.764,.075,'black',28);
   if(long){
     for(let j=0;j<9;j++){
       const t=.26+j*.335;
       L(x+mid+1.07*Math.cos(t),cy+1.07*Math.sin(t),x+mid+1.302*Math.cos(t),cy+1.302*Math.sin(t),s*(z+.841),.049,.023,'ink',0);
     }
   }
 });
 const ends=long?[-13.63,15.16]:[-6.36,6.42];
 for(let k=0;k<2;k++){
   const r=long?(k?2.725:2.293):k?2.496:2.18, a=ends[k],s=k?1:-1;
   for(const [j,u,w,m] of [[.028,.987,.101,'body'],[.127,.954,.105,'edge'],[.194,.913,.107,'rail'],[.286,.844,.084,'black'],[.342,.796,.054,'bronze'],[.382,.757,.06,'void']])ring(a+s*j,v,r*u,w,m);
   if(kind===0)C(x+a+s*.415,cy,0,.046,r*1.32,r*1.32,r*.29,'lens',.011);
   else {ring(a+s*.422,v,r*.712,.049,'void'); C(x+a+s*.454,cy,0,.034,r*1.262,r*1.262,r*.366,'lens',.008)}
 }
 return {kind,cy,cx:x+ends[0]-.446,rx:kind?1.548:1.45,ry:kind?1.548:1.45,chamfer:kind?0:.424,slope:0,back:long?.041:short?.104:.1};
}

// Cirrus enamel, satin nickel, graphite, helix weave and iridescent inlays.
Object.assign(paintIndex,{
 fNickel:[.575,.565,.537,.316,70],fPearl:[.699,.684,.626,.32,70],
 fEdge:[.355,.36,.355,.29,71],fBody:[.193,.201,.211,.321,71],fWoven:[.223,.228,.232,.404,72],
 fBlack:[.116,.121,.134,.367,73],fSea:[.192,.553,.607,.287,71],
 fTeal:[.031,.184,.218,.108,74],fCells:[.031,.131,.132,.136,75],fRuby:[.2,.083,.097,.107,76]
});
// Frost circuit / six fictional display pieces, shared by the gallery and the viewmodel.
