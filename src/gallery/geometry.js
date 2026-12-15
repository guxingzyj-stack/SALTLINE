function forge(build){
 const addOns=[];
 let carried=0;const panelMask=[];const P=[],N=[],C=[],A=[],I=[],deco=[];let mat;
 const set=k=>{mat=paintIndex[k];if(!mat)throw Error('Missing finish '+k)};
 const push=(x,y,z,a,b,c,e=0)=>{panelMask.push(carried);deco.push(0,0);P.push(x,y,z);N.push(a,b,c);C.push(mat[0],mat[1],mat[2]);A.push(mat[3],mat[4],e);return P.length/3-1};
 const quad=(i,j,k,l)=>I.push(i,j,k,i,k,l);
 const normal=(x,y)=>{let r=Math.hypot(x,y)||1;return [x/r,y/r]};
 function roundrect(x,y,w,h,c=.18){let a=w/2,b=h/2;c=Math.max(0,Math.min(a*.997,b*.997,c));if(!c)return [[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b]];
 return [[x-a+c,y-b],[x+a-c,y-b],[x+a,y-b+c],[x+a,y+b-c],[x+a-c,y+b],[x-a+c,y+b],[x-a,y+b-c],[x-a,y-b+c]]}
 function poly(points,d,m,z=0,b=.12,holes=[]){
 set(m);const zs=z+d/2,zn=z-d/2; b=Math.max(0,Math.min(b,d*.465));
 const loops=[points,...holes].map((pts,h)=>{
 let area=0;let out=[];for(let i=0;i<pts.length;i++){
 const [x,y]=pts[i],v=pts[(i+1)%pts.length];area+=x*v[1]-v[0]*y;
 if(Math.abs(x-v[0])+Math.abs(y-v[1])>1e-6)out.push(new T.Vector2(x,y))}
 if((area<0)!==(h>0))out.reverse();return out});
 let ids=T.ShapeUtils.triangulateShape(loops[0],loops.slice(1));
 let off=P.length/3;
 for(const loop of loops)for(let v of loop){push(v.x,v.y,zs,0,0,1);push(v.x,v.y,zn,0,0,-1)}
 for(const [u,v,w]of ids){let a=u*2+off,k=v*2+off,c=w*2+off;I.push(a,k,c,a+1,c+1,k+1)}
 // A radiused cross-section keeps the flats crisp and rolls the highlights around the edge.
 const steps=b>.135?4:b>.071?3:b>.027?2:1;
 const ring=[];
 for(let n=0;n<=steps;n++){
  let t=n/steps*Math.PI*.5,k=Math.sin(t),z=b*(1-Math.cos(t));
  const theta=(n/steps*.82+.09)*Math.PI*.5;
  ring.push([k,z,Math.sin(theta),Math.cos(theta),.5+.5*Math.sin(t*2)]);
 }
 for(let loop of loops){
 const n=loop.length,ns=loop.map(({x,y},j)=>{let t=loop[(j+1)%n];return normal(t.y-y,x-t.x)});
 const outer=loop.map(({x,y},j)=>{let [a,b0]=ns[(j+n-1)%n],[c,t]=ns[j],r=b/Math.max(.49,1+a*c+b0*t);return [x+(a+c)*r,y+(b0+t)*r]});
 function shade(j,k){
   let [a,b]=ns[j],[c,d]=ns[(k+n)%n],cos=a*c+b*d;
   if(cos<.29)return [a,b];
   let t=cos>.89?.5:cos>.66?.236:.095;
   return normal(a*(1-t)+c*t,b*(1-t)+d*t)
 }
 for(let j=0;j<n;j++){
 const k=(j+1)%n,p=outer[j],q=outer[k],a=loop[j],h=loop[k];
 const [u,v]=shade(j,j-1),[U,V]=shade(j,k);
 const v0=push(p[0],p[1],zn+b,u,v,0);push(q[0],q[1],zn+b,U,V,0);push(q[0],q[1],zs-b,U,V,0);push(p[0],p[1],zs-b,u,v,0);quad(v0,v0+1,v0+2,v0+3);
 if(b>.0001){
 for(const sign of [1,-1]){
  let prev=-1;
  for(const [f,D,ca,cb,e] of ring){
   let z1=sign===1?zs-D:zn+D;
   let t=push(a.x+(p[0]-a.x)*f,a.y+(p[1]-a.y)*f,z1,u*ca,v*ca,cb*sign,e);
   push(h.x+(q[0]-h.x)*f,h.y+(q[1]-h.y)*f,z1,U*ca,V*ca,cb*sign,e);
   if(prev>=0){if(sign===1)quad(t,t+1,prev+1,prev);else quad(prev,prev+1,t+1,t)}
   prev=t;
  }
 }
 }}}
 }
 function box(x,y,z,w,h,d,m,b=.1,t=0){
 b=Math.max(0,Math.min(w*.35,h*.35,d*.42,b));const c=Math.cos(t),s=Math.sin(t),u=w/2-b,v=h/2-b;
 const p=b>.035?roundrect(0,0,2*u,2*v,b*.49):[[-u,-v],[u,-v],[u,v],[-u,v]];
 poly(p.map(([a,e])=>[x+a*c-e*s,y+a*s+e*c]),d,m,z,b)
 }
 function line(x,y,xx,yy,z,w,d,m,b=.02){
 box((x+xx)/2,(y+yy)/2,z,Math.hypot(xx-x,yy-y),w,d,m,b,Math.atan2(yy-y,xx-x))
 }
 function rod(x,y,z,r,len,m,axis='x',n=32,r2=r){
 set(m);const vtx=axis==='x'?(X,Y,Z,a,u,v,k)=>push(x+Z,y+X,z+Y,v,a,u,k):axis==='y'?(X,Y,Z,a,u,v,k)=>push(x+Y,y+Z,z+X,u,v,a,k):(X,Y,Z,a,u,v,k)=>push(x+X,y+Y,z+Z,a,u,v,k);
 const slope=(r-r2)/len,nn=1/Math.hypot(1,slope),t=len/2;
 const i0=vtx(0,0,-t,0,0,-1),i1=vtx(0,0,t,0,0,1);
 for(let a=0;a<n;a++){
 let theta=a*Math.PI*2/n,u=Math.cos(theta),v=Math.sin(theta);
 let i=vtx(u*r,v*r,-t,u*nn,v*nn,slope*nn);vtx(u*r2,v*r2,t,u*nn,v*nn,slope*nn);
 vtx(u*r,v*r,-t,0,0,-1);vtx(u*r2,v*r2,t,0,0,1);
 let j=a===n-1?i0+2:i+4;quad(i,j,j+1,i+1);I.push(i0,j+2,i+2,i1,i+3,j+3)
 }}
 const disk=(x,y,z,r,d,m,n=32)=>rod(x,y,z,r,d,m,'z',n);
 const pair=f=>{f(1);f(-1)};
 // Small enamel insets with a dark border, a satin lip and a recessed centre.
 const bolt=(x,y,z,r=.26,m='edge')=>{
  const s=z>=0?1:-1;
  const k=r>.28?24:18;
  function contour(ro,ri,za,zb,na,nb,skin){
   set(skin);let start=P.length/3;
   for(let j=0;j<k;j++){
     let t=2*Math.PI*j/k,c=Math.cos(t),d=Math.sin(t);
     push(x+r*ro*c,y+r*ro*d,z+za*s,c*Math.sin(na),d*Math.sin(na),s*Math.cos(na),.18);
     push(x+r*ri*c,y+r*ri*d,z+zb*s,c*Math.sin(nb),d*Math.sin(nb),s*Math.cos(nb),.18);
     let a=start+2*j,b=start+2*((j+1)%k);
     if(s>0)quad(a,b,b+1,a+1);else quad(a,a+1,b+1,b)
   }
  }
  contour(1.04,.93,-.022,.015,1.4,.3,'rail');
  contour(.93,.81,.015,.014,.06,-.14,'void');
  contour(.81,.67,.014,.041,1.03,.21,m);
  contour(.67,.405,.041,.04,.13,-.19,m);
  contour(.405,.338,.04,.018,-.7,-1.25,'rail');
  disk(x,y,z+s*.009,r*.353,.023,'void',12);
 };
 const wave=(x,y,z,w,m='ink')=>{
 for(let j=-1;j<=1;j++){
 const p=[[0,.036],[.192,-.07],[.402,.055],[.6,-.064],[.81,.044],[1,-.069]];
 const u=p.concat([...p].reverse().map(([a,b])=>[a,b+.076]));
 poly(u.map(([a,b])=>[x+(a-.5)*w,y+(b-.037+j*.217)*w]),.01,m,z,0)
 }};
 // Vector stencil in a 6 x 10 cell. Coordinates are local to each glyph.
 const alphabet={
 '0':'105061695A1A090110','1':'0230303A/1A5A','2':'021050616455080A6A','3':'01105061635435/5566695A1A09','4':'505A/20040666','5':'6000055566695A1A09','6':'501001091A5A6966551506','7':'00602A','8':'105061645515040110/1506695A1A0915','9':'1A5A6961100115065564',
 A:'0A306A/1656',B:'0A00105061645505/5566695A0A',C:'611001091A5A69',D:'0A004062684A0A',E:'60000A6A/0555',F:'60000A/0555',G:'61501001091A5A696535',H:'000A/606A/0565',I:'0060/303A/0A6A',J:'60591A0907',K:'000A/60066A',L:'000A6A',M:'0A0036606A',N:'0A006A60',O:'105061695A1A090110',P:'0A005061645505',Q:'105061695A1A090110/476A',R:'0A005061645505/356A',S:'6050100104155566695A1A09',T:'0060/303A',U:'00091A5A6960',V:'003A60',W:'001A352A60',X:'006A/600A',Y:'003560/353A',Z:'00600A6A','-':'1565','/':'600A','.':'393A',':':'3334/3839','+':'0565/3238','|':'303A','_':'0A6A','·':'3435'
 };
 alphabet['4']='505A/20040666';alphabet['8']='105061645515040110/1506091A5A696655';alphabet['9']='0A5A696150100104155564';alphabet.W='001A355A60';
 // Continuous flat graphic marks with mitered joins. Their face follows the visible side.
 const mark=(txt,x,y,z,h,m='ink',w=0)=>{
  set(m);
  const t=String(txt).toUpperCase(),k=z>0?1:-1,sc=(w||((t.length*9-3)*h*.1))/(t.length*9-3),d=Math.min(.012,h*.038),th=.5*Math.min(sc*1.52,h*.124);
  for(let j=0;j<t.length;j++)for(let stroke of (alphabet[t[j]]||'').split('/')){
   let ox=x+k*sc*(j*9-(t.length*9-3)/2),oy=y+h*.5,pts=[];
   for(let i=0;i+1<stroke.length;i+=2){
    let a=ox+k*sc*parseInt(stroke[i],16),b=oy-h*.1*parseInt(stroke[i+1],16),p=pts.at(-1);
    if(!p||Math.abs(a-p[0])+Math.abs(b-p[1])>1e-6)pts.push([a,b]);
   }
   if(pts.length<2)continue;
   const closed=pts.length>2&&pts[0][0]===pts.at(-1)[0]&&pts[0][1]===pts.at(-1)[1];
   if(closed)pts.pop();
   let len=pts.length,prev,initial;
   const dir=(i,j)=>normal(pts[j][0]-pts[i][0],pts[j][1]-pts[i][1]);
   for(let i=0;i<len;i++){
    const [u,v]=!closed&&i===0?dir(0,1):dir((i-1+len)%len,i);
    const [a,b]=!closed&&i===len-1?[u,v]:dir(i,(i+1)%len);
    const denom=Math.max(.48,1+u*a+v*b);
    const dx=-(v+b)*th/denom,dy=(u+a)*th/denom;
    const cap=closed?0:i===0?-th*.89:i===len-1?th*.89:0;
    const xx=pts[i][0]+cap*u,yy=pts[i][1]+cap*v;
    const n=push(xx+dx,yy+dy,z+k*d*.5,0,0,k);
    push(xx-dx,yy-dy,z+k*d*.5,0,0,k);
    if(i){if(k===1)quad(prev,prev+1,n+1,n);else quad(prev,n,n+1,prev+1)}
    else initial=n;
    prev=n;
   }
   if(closed){if(k===1)quad(prev,prev+1,initial+1,initial);else quad(prev,initial,initial+1,prev+1)}
  }
 };
 // A stylized faceted solid, drawn along the horizontal axis of the composition.
 function capArt(x,y,z,length,h,w,c,m,b=.05,lean=0){
   let p0=P.length;
   poly(roundrect(0,0,h,w,c),length,m,0,b);
   for(let i=p0;i<P.length;i+=3){
     const u=P[i],v=P[i+1],q=P[i+2],U=N[i],V=N[i+1],W=N[i+2];
     if(m==='lens'||m==='fTeal'||m==='fCells'||m==='fRuby'){deco[i/3*2]=v*2/w;deco[i/3*2+1]=u*2/h}
     P[i]=x+q+lean*u;P[i+1]=y+u;P[i+2]=z+v;
     const sc=1/Math.hypot(W,U-lean*W,V);
     N[i]=W*sc;N[i+1]=(U-lean*W)*sc;N[i+2]=V*sc;
   }
 }
 function frostFacet(theta,cy,draw){
    const start=P.length,ct=Math.cos(theta),st=Math.sin(theta);
    draw();
    for(let i=start;i<P.length;i+=3){
       const v=P[i+1]-cy,u=P[i+2],sy=N[i+1],sz=N[i+2];
       P[i+1]=cy+v*ct+u*st;P[i+2]=-v*st+u*ct;
       N[i+1]=sy*ct+sz*st;N[i+2]=-sy*st+sz*ct;
    }
 }
 build({studioPart:(...args)=>addOns.push(args),frostFacet,btBand:v=>{carried=v},capArt,poly,box,rod,disk,bolt,mark,wave,line,pair,roundrect});
 const geo=new T.BufferGeometry();
 for(let [key,data] of [['position',P],['normal',N],['tint',C],['finish',A]]){
 const a=new Float32Array(data);if(!a.every(Number.isFinite)) throw Error('Non-finite '+key+' in '+build.name);
 geo.setAttribute(key,new T.BufferAttribute(a,3))
 }
 geo.setAttribute('btPanel',new T.BufferAttribute(new Uint8Array(panelMask),1));geo.setAttribute('deco',new T.BufferAttribute(new Float32Array(deco),2));geo.setIndex(I);
 if(addOns.length)r10Append(geo,addOns);
 geo.computeBoundingBox();
 const centre=geo.userData.rc6Centre=geo.boundingBox.getCenter(new T.Vector3());
 if(addOns.some(a=>/^(nova|dawn|falcon)-/.test(a[0]))){
  centre.z=0;geo.translate(-centre.x,-centre.y,0);
 }else geo.center();
 geo.computeBoundingSphere();
 return geo
}

// Archive series. Beveled foil, relief panels and recessed ornaments in local art coordinates.
function rc9Etch(g,id){
 const {box:B,pair:F,mark:M,rod:R,poly:P,roundrect:Q,line:L}=g;
 const carbon='carbon',a='slate',k='rail',h='edge',d='body',v='void',w='silver',r='rubber',c='bronze',m='black';
 const panel=(xy,lo,hi,f=d,b=.046,holes=[])=>F(s=>P(xy,hi-lo,f,s*(lo+hi)*.5,b,holes));
 const tile=(x,y,z,xs,ys,th,f=d,b=.033,angle=0)=>F(s=>B(x,y,z*s,xs,ys,th,f,b,angle));
 const etch=(x,y,u,w,z,l,f=h,t=.038,b=.008)=>F(s=>L(x,y,u,w,s*z,l,t,f,b));
 const ink=(word,x,y,z,r=.42,f='ink',len=0)=>F(s=>M(word,x,y,z*s,r,f,len));
 const jewel=(x,y,z,u=.25)=>F(s=>{
   g.disk(x,y,s*(z-.021),u,.085,v,10);
   g.disk(x,y,s*(z+.016),u*.74,.048,h,8);
   g.disk(x,y,s*(z+.043),u*.436,.017,k,6)
 });
 const inlay=(x,y,z,l,t,dx,n,f=a,b=h)=>{
   const path=(x,y,w,h)=>[[x-w*.5,y-h*.5],[x+w*.5,y-h*.5],[x+w*.5+dx,y+h*.5],[x-w*.5+dx,y+h*.5]];
   const cell=(l-Math.abs(dx)-.41)/n;
   const holes=Array.from({length:n},(_,i)=>path(x+cell*(i+.5-n/2)-dx*.5,y,cell*.748,t*.64));
   panel(Q(x,y,l-.03,t-.04,.15),z-.125,z+.081,v,.026);
   panel(Q(x,y,l,t,.18),z+.02,z+.298,f,.039,holes);
   for(let j=0;j<n;j++){
     const xx=x+cell*(j+.5-n/2)-dx*.5;
     etch(xx-cell*.335,y-t*.32,xx+cell*.29,y-t*.32,z+.301,.086,b,.026,.005)
   }
 };
 const crown=(x,y,l,step,n,b,c)=>{
   B(x+l*.5,y-.178,0,l,.388,b,k,.046);
   F(s=>B(x+l*.5,y-.12,s*b*.478,l-.08,.223,.22,h,.038));
   for(let j=0;j<n;j++){
     const u=x+.5*(l-(n-1)*step)+step*j;
     B(u,y+.091,0,step*.683,.366,b*.935,d,.058);
     B(u,y+.265,0,step*.455,.063,b*.67,m,.013);
     if(j%5===0)F(s=>B(u,y+.281,s*b*.354,.115,.031,b*.167,c,.005))
   }
 };
 const slash=(x,y,z,n,step,dx,dy,u,f=h)=>{
   for(let i=0;i<n;i++)etch(x+i*step,y,x+i*step+dx,y+dy,z,u,i===0?f:k,.06,.013)
 };
 g.btBand(0);
 if(id==='bt9'){
   crown(45.37,4.36,21.33,1.124,19,3.51,w);
   for(const x of [55.2,60.59,66.08,71.58]){
     etch(x,1.85,x+4.58,1.85,2.87,.091,h);
     etch(x+.36,.39,x+4.16,.39,2.85,.092,k,.122);
   }
   for(let j=0;j<8;j++){
     if(j>=3&&j<=5)continue;
     const x=56.61+j*3.51;
     etch(x-1.29,-1.911,x+.89,-1.911,2.846,.134,h,.135,.019);
     etch(x-.59,-1.72,x-.31,-.99,2.422,.233,d,.073)
   }
   panel([[77.93,1.32],[79.01,1.98],[85.12,1.84],[87.03,1.14],[86.52,-.12],[78.46,-.12]],2.77,3.09,a,.065,[Q(82.43,.739,6.32,.963,.201)]);
   etch(80.08,.248,85.13,.248,3.099,.092,w);
   for(let j=0;j<6;j++)etch(80.26+.786*j,.441,80.56+.786*j,.963,2.825,.192,j===0?c:v,.103,.02);
   tile(43.1,2.735,2.743,8.25,.493,.135,k,.019);
   ink('SALT / 09',43.1,2.734,2.806,.327,'ink',3.77);
   etch(25.94,1.63,33.98,1.63,2.768,.095,h);
   slash(35.58,-1.12,2.877,3,.484,.436,.631,.184,c);
   for(let j=0;j<6;j++)R(91.91+.89*j,0,0,2.197,.128,j===0?h:'knurl','x',26);
   g.btBand(1);
   const point=(x,y,t,q)=>[x+(1-Math.cos(t))*q,y-Math.sin(t)*q];
   for(let j=0;j<9;j++){
     const t=(.116+j*.092)*1.01,[x,y]=point(46.66,-5.61,t,17.85);
     tile(x,y,2.18,1.87,.428,.102,k,.029,.115+j*.086);
     tile(x-.02,y-.037,2.235,1.25,.125,.036,j<2?c:h,.009,.115+j*.086)
   }
   const track=Array.from({length:13},(_,i)=>point(42.88,-6.73,.03+.075*i,19.7));
   for(let j=0;j<12;j++)etch(...track[j],...track[j+1],2.071,.134,j<2?w:h,.068);
   etch(52.162,-23.996,56.04,-20.304,2.141,.456,'knurl',.108,.029)
 }
 if(id==='bt4'){
   crown(42,16.21,20.75,1.67,12,7.98,w);
   tile(78,11.559,7.218,17.08,3.42,.391,k);
   inlay(78,11.559,7.411,17.17,3.61,.965,5,d,w);
   etch(53.3,8.32,66.2,8.32,7.646,.185,h,.09);
   tile(59.83,7.72,7.683,11.81,.745,.114,k);
   ink('M A R I N E',59.87,7.753,7.736,.527,'ink',7.52);
   for(let i=0;i<3;i++)etch(72.02+i*4.56,-2.31,77.53+i*4.56,6.929,8.136,.204,h,.073);
   jewel(12.4,8.79,7.611,.68);jewel(66.47,4.39,7.661,.523);
   panel([[16.71,-40.2],[21.2,-23.71],[27.881,-23.71],[22.078,-40.2]],8,8.43,m,.109);
   for(let j=0;j<8;j++){
      const x=17.676+j*.621,y=-39.081+1.94*j;
      etch(x,y,x+3.4,y+.413,8.421,.904,d,.31,.071);
      etch(x+.41,y-.129,x+3.04,y+.19,8.585,.233,h,.072)
   }
 }
 if(id==='bt12'){
   crown(58.42,5.829,20.91,1.401,15,3.73,h);
   for(let j=0;j<3;j++){
     const x=57.23+7.64*j;
     const p=pts=>pts.map(([a,b])=>[x+a,b]);
     panel(p([[2.49,-3.387],[4.93,1.353],[7.619,1.353],[5.327,-3.387]]),4.12,4.506,d,.072,[p([[3.047,-3.041],[5.048,.96],[6.993,.96],[5.037,-3.041]])]);
     for(let t=0;t<5;t++)etch(x+3.102+t*.382,-2.781+.748*t,x+5.093+t*.369,-2.781+.748*t,4.316,.301,v,.269,.033);
     etch(x+2.58,-3.41,x+5.126,-3.41,4.521,.132,h,.067)
   }
   slash(83.72,-5.139,4.115,7,.76,.46,.804,.35,c);
   etch(25.93,2.259,34.626,2.259,3.511,.114,w,.12);
   for(let i=0;i<4;i++)R(93.115+i*.877,0,0,3.744,.119,h,'x',24);
   g.btBand(1);
   panel([[46.94,-6.47],[56.4,-6.47],[55.77,-9.67],[47.95,-9.67]],2.89,3.35,m,.117,[Q(51.58,-7.974,6.988,2.091,.532)]);
   for(let i=0;i<6;i++)etch(48.89+i*1.015,-8.711,49.538+i*1.015,-7.167,3.203,.416,i===0?c:a,.222,.031)
 }
 if(id==='bt40'){
   crown(47.036,3.801,16.16,1.063,15,2.62,w);
   for(let j=0;j<3;j++){
     const x=66.629+j*9.238;
     inlay(x+3.18,2.415,1.874,7.133,1.061,.285,4,d,h);
     etch(x-.19,-1.525,x+6.873,-1.525,1.874,.216,d,.19,.021);
     etch(x,-1.514,x+5.79,-1.514,1.978,.065,w)
   }
   etch(31,-2.36,38.528,-2.36,2.351,.156,h,.245);
   g.btBand(1);
   tile(36.11,-5.747,2.056,6.71,.691,.373,k,.037);
   tile(36.13,-5.772,2.259,5.72,.19,.056,h,.011);
   tile(36.14,-9.714,2.126,6.22,.478,.285,a,.041);
   slash(36.21,-9.816,2.28,4,.457,.196,.27,.121,c)
 }
 if(id==='bt86'){
   crown(59.14,6.076,10.9,1.56,7,4.73,h);
   for(let j=0;j<2;j++)for(let t=0;t<5;t++){
     const x=61.28+4*t+(1-j)*.7,y=2.9-2.24*j;
     etch(x+.17,y-1.348,x+2.53,y-1.348,4.24,.165,h,.144,.024);
     etch(x+.44,y-1.018,x+2.616,y-1.018,3.649,.246,j===1&&t<2?c:d,.162,.033);
     etch(x+.296,y+.104,x+2.88,y+.104,4.23,.207,k,.103,.022)
   }
   jewel(62.809,-2.51,4.265,.303);
   for(let i=0;i<5;i++)etch(60.476+i*1.518,4.352,60.967+i*1.518,4.848,4.509,.31,m,.116,.016);
   etch(26.14,-3.24,34.291,-3.24,4.239,.157,h,.121);
   g.btBand(1);
   inlay(48.55,-17.506,5.544,12.13,1.527,.256,9,m,h);
   etch(53.71,-14.322,57.585,-7.899,5.558,.419,c,.563,.042);
   etch(53.72,-14.31,57.58,-7.899,5.856,.133,w,.067)
 }

}

// SALTLINE / PAC-9 · Black Tide. Single, solid game sculpture.
