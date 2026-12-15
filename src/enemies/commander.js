function slCommander(T,wet,beam){
 const vert=`attribute vec4 igViews,igProfile;
attribute vec3 igBind;
attribute vec4 igFinish;
varying vec3 bindPoint,restN,sceneN,sceneView;
varying vec4 pigment;
varying vec4 faceMap,flankMap;
varying vec3 localSight,hullNormal;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*mv;
  bindPoint=igBind;restN=normal;sceneN=normalize(mat3(modelMatrix)*normal);pigment=igFinish;
  sceneView=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
  localSight=normalize(sceneView*mat3(modelMatrix));
  vec3 cap=vec3(igBind.x,(141.-igBind.y)*1.265625,igBind.z+10.);
  hullNormal=mat3(modelMatrix)*cap;
  faceMap=igViews;flankMap=igProfile;
}
`,frag=slDockSteel+` if(kind<11.){
 vec2 at=faceMap.xy;
 if(kind==9.){
   stamp=sea(at-vec2(648.,181.),26.,8.,3.1);
   stamp=max(stamp,cut(min(zero(at-vec2(640.4,219.),10.95,33.,3.31),zero(at-vec2(653.5,218.),10.95,33.,3.31))));
   if(at.x>583.&&at.x<641.&&at.y>217.&&at.y<256.)stripe=pair(at.x-.91*(at.y-225.),592.5,608.3,4.71);
 }else if(kind==10.){
   if(sw.r<.32)stamp=sea(at-vec2(412.,189.),36.,6.,2.91);
   if(sw.r>.64){
     vec2 d=at-vec2(493.,212.5);
     serial=ig(vec2(.988*d.x-.154*d.y,.154*d.x+.988*d.y)/1.038,false);
   }
 }else if(x< -120.&&sw.r>.58&&sw.g<.35&&z>94.&&at.x>222.&&at.x<271.&&at.y>170.&&at.y<218.)stripe=pair(at.x-.64*(at.y-177.),230.,240.7,3.28);
 if(x< -184.&&z>65.&&at.x>163.&&at.x<189.&&at.y>219.&&at.y<258.)stripe=pair(at.x+.91*(at.y-222.),181.,195.5,4.2);
 if(z< -208.&&ax<55.&&sw.r>.61)serial=ig((faceMap.zw-vec2(426.,726.))/2.13,false);
 vec2 q=vec2(ax,y);
 float seam=100.,stud=100.,trail=0.;
 if(kind==10.&&sw.r>.62){
   float y1=201.-.234*ax;
   seam=min(seam,bar(q,vec2(56.,187.),vec2(64.,210.),.81));
   seam=min(seam,bar(q,vec2(99.,175.),vec2(111.,202.),.76));
   seam=min(seam,bar(q,vec2(1.,207.),vec2(56.,188.),.64));
   stud=min(stud,min(min(length(q-vec2(57,189)),length(q-vec2(107,182))),min(length(q-vec2(28,198)),length(q-vec2(109,195)))));
   trail=rustTrail(q,vec2(57,188),.327,21.)+rustTrail(q,vec2(28,197),.179,18.);
 }
 if(kind==9.){
    stud=min(stud,min(min(length(q-vec2(229,141)),length(q-vec2(263,152))),min(length(q-vec2(245,250)),length(q-vec2(190,165))))*.63);
    trail=rustTrail(q,vec2(229,141),-.085,20.);
 }
 if(ax>196.&&ax<265.&&z>128.&&y>169.&&y<261.&&sw.r>.663){
    seam=min(seam,bar(q,vec2(217,175),vec2(229,252),.58));
    seam=min(seam,bar(q,vec2(241,172),vec2(245,256),.52));
    stud=min(stud,min(min(length(q-vec2(212,182)),length(q-vec2(244,179))),min(length(q-vec2(246,247)),length(q-vec2(216,243)))));
    trail=rustTrail(q,vec2(244,179),.04,34.);
 }
if(kind==10.&&z>101.&&sw.r>.604&&sw.r<.942&&ax<145.)sw=mix(sw,vec3(.874,.798,.73),.467);
 if(kind==9.||(sw.r>.61&&sw.g<.31&&x< -123.))sw*=vec3(1.11,1.13,1.1);
 if(z>80.&&y>235.&&y<349.&&ax>152.&&ax<241.&&sw.r>.551&&sw.b>.47){
    float band=fract((y-.173*ax)/35.);
    if(band>.674)sw*=.34;
 }
 sw=dock(sw,seam,stud,trail);
 }
 if(kind<2.||kind>8.)outC=bwFinish(sw,uv,stamp,stripe,serial,kind,n,v,facet,fp);
 float energy=uGlow.x,burst=uAction.z,t=uAction.x;
 vec3 amber=vec3(1.,.329,.005),red=vec3(1.,.018,.0016);
 if(kind>=2.&&kind<=8.){
    if(kind==2.)outC=bwOptic(vec2(x,y-234.3),31.,n,v,burst);
    else if(kind==3.)outC=bwAmber(p,v,t);
    else{
       float heat=kind==4.?uAction.w:kind==8.||kind==5.?burst:0.;
       outC=(kind==7.?red:amber)*(.867+.568*max(0.,rn.z)+heat*2.);
       if(kind==6.&&z< -65.&&y<131.&&ax>151.){
          float air=uGlow.z;
          float bandHeat=max(0.,1.-abs(ax-(ax<197.?178.:217.))*.074);
          outC=mix(vec3(.083,.018,.007),vec3(2.16,.116+.39*bandHeat,.004)*(.823+.177*sin(t*6.3+z*.068)),air);
       }
       if(kind==8.){
         vec2 xy=x<0.?vec2(x+178.-33.*clamp(floor((x+178.)/33.+.5),-1.,1.),abs(y-101.)-17.):vec2(abs(x-178.)-30.,y-102.);
         float g=length(xy)/(x<0.?10.5:19.);
         float rim=step(.52,g);
         float inlay=abs(sin(atan(xy.y,xy.x+.001)*(x<0.?3.:6.)));
         float slat=smoothstep(.064,.146,inlay);
         float ch=mix(.101,1.,slat)*(.264+.929*circleRing(g,.869,.164));
         outC*=mix(.339+.591*exp(-3.8*g),ch,rim);
         outC+=amber*.171+vec3(.51,.29,.01)*exp(-8.*g);
       }
    }
    if(wakeState.z>.5&&kind!=2.&&kind!=7.){
       float over=wakeState.z,heat=.85+.15*sin(wakeState.w*6.6+sin(x*.041)+y*.048);
       float f=kind==3.?.468:.72;
       outC*=vec3(1.+.117*over,mix(1.,.187,f*over*.633),.948-.333*over);
       outC*=mix(1.,heat,.673);
       if(over>1.5)outC.g*=.516;
    }
    outC*=uAction.y*(1.+.067*burst);
    if(kind==7.&&y<82.)outC+=red*(1.-uInspect)*1.42;
    outC+=(kind==2.||kind==7.?red:amber)*(1.-uInspect)*.245;
    outC=mix(vec3(.013,.009,.006),outC,energy);
 }else{
    float halo=abs(length(vec2(x,y-234.3))-31.);
    if(z>203.)outC+=red*.124*exp(-.156*halo)*energy;
    outC+=amber*.049*exp(-.226*abs(length(vec3(x,(y-141.)*1.126,z+10.))-99.)-.187*max(y-138.,0.))*energy;
    outC=slFieldSurface(wakeChar(outC,cameraPosition-sceneView,bindPoint/137.),n,v,energy);
 }
 gl_FragColor=vec4(max(outC,vec3(0.)),1.);
 #include <colorspace_fragment>
}
`,I=1/137,V=T.Vector3,pi=Math.PI,tau=pi*2,cache=new Map(),axleY=368-1.18/I;
 const enamel=0xc9b9ae, bone=0xe5d8cb,ink=0x0e0e12,dark=0x201d1e,soft=0x302d2d,navy=0x33363e,iron=0x38363a,
       frame=0x494340,joint=0x59504d,dull=0x807064,steel=0xaa9e92,bright=0xe2d9cf,rust=0x99542c,hot=0xe95d1b,
       gold=0xd1913d,brass=0x9a6533,scarlet=0xab402c,amber=0xffaa16,red=0xf52510;
 let prepared=false;
 function saturate(x){return x<0?0:x>1?1:x}
 function smooth(x){x=saturate(x);return x*x*(3-2*x)}
 return function forgeCommander(){
   const uniforms={...wakeUniforms(T),uCoarse:{value:0},uWet:wet,uInspect:{value:0},
    uAction:{value:new T.Vector4(0,1,0,0)},uGlow:{value:new V(1,0,0)},uSun:{value:Z0.dir},uSunTint:{value:Z0.color}};
   const mat=new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:frag,toneMapped:false});
   mat.name='IG-00 / submerged iron';
   function hinge(parent,name,x,y,z){
     const p=parent?.userData.origin||[0,368,0],a=new T.Group();
     a.position.set((x-p[0])*I,(p[1]-y)*I,(z-p[2])*I);a.name=name;a.userData.origin=[x,y,z];
     if(parent)parent.add(a);return a
   }
   const root=hinge(null,'IG-00',0,368,0),hull=hinge(root,'carapace',0,axleY,0);
   const lens=hinge(hull,'red eye',0,232.6,247),domeCage=hinge(hull,'corona',0,145,-10),emitter=hinge(hull,'amber core',0,96,-10);
   const eyeMat={color:new T.Color(10,.2,.04)},domeMat={color:new T.Color(7,2,.1)},ventMat={color:new T.Color(6,1,.1)};
   // Reconcile the foreshortening in the four views before converting to joint coordinates.
   function shape(key,x,y,z){
     if(key.startsWith('coolant return')){
       let w=smooth((-z-25)/55);
       y+=w*(1-smooth((y-66)/96))*(28+9*smooth((y-31)/24));
       if(z< -107&&y<143)z+=(-z-107)*.22*(1-smooth((y-108)/35));
     }
     if(key==='radiator wall'&&z< -130)y+=20*(1-smooth((y-81)/55));
     if(key.includes('aft ')){
       let lift=(1-smooth((y-180)/166))*smooth((x-164)/90);
       y+=32*lift;
       if(key.startsWith('leg casing')){
         y+=.21*(x-311)*smooth((x-298)/31)*(1-smooth((y-231)/66));
         if(y>312&&y<352)z+=5;
       }
       if(key.startsWith('armoured strut'))y+=10*smooth((x-160)/69);
     }
     if(key.includes('outer shield')){
       x+=22;
       y+=29*(1-smooth((y-96)/61));
     }
     if(key==='visor shield 1'){
       let dz=57-.075*(x-240)-23*(1-smooth((y-134)/58));
       z+=dz;y-=dz*.1;
     }
     if(key==='visor shield -1'){
       z+=13;y-=1.3;
     }
     
     if(key.startsWith('leg casing fore')||key.startsWith('breakplate fore')){
       let f=smooth((z-57)/73)*(1-smooth((y-247)/83));
       if(key.endsWith(' 1')){z-=35*f;y+=3.5*f}
       else if(x>230){let v=smooth((x-230)/22)*smooth((146-z)/65);z+=15*v;y-=1.5*v}
     }
     if(key.startsWith('three toe pad')){
       let front=key.includes('fore'),c=front?190:320;
       x=c+(x-c)*(front?1.14:1.02);
       if(front&&z<190)z-=14*smooth((190-z)/29);
       if(!front&&z>-216)z+=7*smooth((z+216)/25)
     }
     if(key==='cutwater 1'||key==='cutwater -1'){
       if(x===0)x=-.09;
     }
     if(key==='central optic'){
       z-=17;
       y+=1.7;
     }
     return [x,y,z]
   }
   // Fixed local coordinates keep the markings anchored as the legs and plates move.
   function register(key,x,y,z,q,marks){
     const edge=smooth((Math.abs(x)-119)/132);
     let fx=412+x-edge*(7+5*smooth((z-75)/111)),fy=y+.1*z;
     let rx=422-x*(1+edge*(-.069+.154*smooth((z+72)/202))),ry=480+y-.095*z;
     if(key.startsWith('coolant return')||key==='radiator wall'){
       ry=480+q[1]-.095*q[2];fx+=7*smooth((-z-68)/50)*(1-smooth((y-110)/32))
     }
     if(key.includes('aft ')){fx=405+1.025*x;ry=480+q[1]-.095*q[2]}
     if(key.includes('fore '))ry=480+q[1]-.095*q[2];
     if(key==='visor shield 1'||key==='visor shield -1')ry=480+q[1]+.042*q[2];
     marks.push(fx,fy,rx,ry)
   }
   const adjustable=[],suspended=[];
   function part(parent,name,sg,draw){
     if(!cache.has(name)){
       const origin=parent.userData.origin,raw=[],reg=[],chart=[],nor=[],finish=[],coarse=[];
       const U=new V(),W=new V(),N=new V(),eps=1e-8;
       let keep=true,span=false;
       function trueSpan(f){span=true;f();span=false}
       function tri(a,b,c,col,k=0,ref=null){
         U.set(b[0]-a[0],a[1]-b[1],b[2]-a[2]);W.set(c[0]-a[0],a[1]-c[1],c[2]-a[2]);
         N.crossVectors(U,W);if(N.lengthSq()<eps)return;
         N.normalize();
         if(ref?(N.x*(a[0]-ref[0])-N.y*(a[1]-ref[1])+N.z*(a[2]-ref[2])<0):true){
           const tmp=b;b=c;c=tmp;N.multiplyScalar(-1)
         }
         if(sg<0){const t=b;b=c;c=t}
         let j=raw.length/3;if(keep)coarse.push(j,j+1,j+2);
         for(let q of [a,b,c]){
           let [xx,yy,zz]=span?q:shape(name,...q);xx*=sg;register(name,xx,yy,zz,q,chart);
           reg.push(xx,span?yy-120*saturate((yy-251)/195):yy,zz);
           if(!span&&name.startsWith('leg casing ')){
              const extension=smooth((yy-(name.includes('fore')?257:270))/(name.includes('fore')?68:59));
              yy+=120*extension;
           }
           raw.push((xx-origin[0])*I,(origin[1]-yy)*I,(zz-origin[2])*I);
           nor.push(sg*N.x,N.y,N.z);finish.push((col>>16)/255,((col>>8)&255)/255,(col&255)/255,
               k===0&&name==='visor shield 1'&&col===scarlet ? 9 :
               k===0&&name.startsWith('cutwater')&&(col===navy||col===bone||col===enamel||col===dull) ? 10 : k)
         }
       }
       function center(ps){let x=0,y=0,z=0;for(let p of ps){x+=p[0];y+=p[1];z+=p[2]}return [x/ps.length,y/ps.length,z/ps.length]}
       function solid(rows,co,k=0,cap=true){
         const mid=center(rows.flat()),ns=rows[0].length;
         for(let n=0;n<rows.length;n++){
           let a=rows[n],b=rows[n+1];
           if(cap&&(n===0||!b)){let m=center(a);for(let i=0;i<ns;i++)tri(m,a[i],a[(i+1)%ns],co,k,mid)}
           if(!b)break;
           let ctr=center([center(a),center(b)]);
           for(let i=0;i<ns;i++){
             let j=(i+1)%ns;
             tri(a[i],b[i],b[j],co,k,ctr);tri(a[i],b[j],a[j],co,k,ctr)
           }
         }
       }
       // Nonparallel sections. Each ring has a center line, half width and two independent depths.
       function L(co,sections,k=0){
         solid(sections.map(([y,x,w,f,r,h=.3])=>{
           let m=Math.min(w*.82,w*h),q=(f-r)*Math.min(.41,h*.63);
           return [[x-w+m,y,f],[x+w-m,y,f],[x+w,y,f-q],[x+w,y,r+q],[x+w-m,y,r],[x-w+m,y,r],[x-w,y,r+q],[x-w,y,f-q]]
         }),co,k)
       }
       // A face can be folded or sloped. The third ordinate is its individual depth.
       function P(co,path,z,d,b=1.3,k=0,ax='z'){
         let b0=Math.min(b,Math.abs(d)*.42),dir=Math.sign(d),m=center(path.map(p=>[p[0],p[1],0]));
         const row=(q,h)=>path.map(p=>{
           let u=p[0]+Math.sign(m[0]-p[0])*q,v=p[1]+Math.sign(m[1]-p[1])*q,w=(p[2]??z)-h*dir;
           return ax==='x'?[w,v,u]:ax==='y'?[u,w,v]:[u,v,w]
         });
         solid(b0>0?[row(b0,0),row(0,b0),row(0,Math.abs(d)-b0),row(b0,Math.abs(d))]:[row(0,0),row(0,Math.abs(d))],co,k)
       }
       function B(co,x,y,z,w,h,d,k=0,b=1.2){
         let a=w*.5,c=h*.5,l=Math.min(a*.55,c*.55,b*1.9);
         if(!l)P(co,[[x-a,y-c],[x+a,y-c],[x+a,y+c],[x-a,y+c]],z+d*.5,d,0,k);
         else P(co,[[x-a+l,y-c],[x+a-l,y-c],[x+a,y-c+l],[x+a,y+c-l],[x+a-l,y+c],[x-a+l,y+c],[x-a,y+c-l],[x-a,y-c+l]],z+d*.5,d,b,k)
       }
       function sweep(co,a,b,r,R=r,n=12,k=0,cap=true){
         let vec=new V(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();
         let u=new V().crossVectors(vec,Math.abs(vec.y)<.89?new V(0,1,0):new V(1,0,0)).normalize(),v=new V().crossVectors(vec,u).normalize();
         const ring=(p,rad)=>Array.from({length:n},(_,i)=>{
           let t=(i+.5)*2*pi/n,si=Math.sin(t)*rad,ci=Math.cos(t)*rad;
           return [p[0]+u.x*ci+v.x*si,p[1]+u.y*ci+v.y*si,p[2]+u.z*ci+v.z*si]
         });
         solid([ring(a,r),ring(b,R)],co,k,cap)
       }
       function D(co,x,y,z,r,d,ax='z',n=12,k=0,R=r){
         let a=[x,y,z],b=a.slice(),i=ax==='x'?0:ax==='y'?1:2;a[i]-=d/2;b[i]+=d/2;
         sweep(co,a,b,r,R,n,k)
       }
       function hose(co,pts,r,n=12,ribs=0,k=0){
         const curve=new T.CatmullRomCurve3(pts.map(a=>new V(...a)));
         for(let j=0;j<n;j++){
           let a=curve.getPoint(j/n),b=curve.getPoint((j+1)/n);
           sweep(co,a.toArray(),b.toArray(),r,r,8,k);
           if(ribs&&j%ribs===0)fine(()=>sweep(frame,a.toArray(),a.lerp(b,.37).toArray(),r*1.09,r*1.09,8,0))
         }
       }
       function fine(f){let q=keep;keep=false;f();keep=q}
       function bolt(x,y,z,r=2,k=0){fine(()=>{D(soft,x,y,z,r,2.2,'z',8,k);D(dull,x,y,z+1.28,r*.55,.8,'z',6,k)})}
       draw({B,P,L,D,sweep,hose,fine,bolt,solid,tri,trueSpan});
       const g=new T.BufferGeometry();
       for(let [a,arr,n] of [['position',raw,3],['normal',nor,3],['igBind',reg,3],['igFinish',finish,4]])g.setAttribute(a,new T.Float32BufferAttribute(arr,n));
       g.setAttribute('igViews',new T.Float32BufferAttribute(chart,4));
       g.computeBoundingSphere();g.name=name;
       if(coarse.length&&coarse.length<.99*raw.length/3){
         let lo=new T.BufferGeometry();
         for(let a in g.attributes)lo.setAttribute(a,g.attributes[a]);lo.setIndex(coarse);lo.boundingSphere=g.boundingSphere;g.igDistant=lo
       }
       cache.set(name,g)
     }
     let geo=cache.get(name),piece=new T.Mesh(geo,mat);piece.castShadow=piece.receiveShadow=true;piece.name=name;
     if(name.startsWith('outer shield')||name.startsWith('visor shield'))suspended.push({piece,j:sg,skin:true});
     else if(name==='pressure hull'||name==='radiator wall')suspended.push({piece,j:0,skin:false});
     parent.add(piece);if(geo.igDistant)adjustable.push(piece);return piece
   }

   // The lower tub sits behind a folded beak. The eye and both jaw hooks are independent solids.
   part(hull,'pressure hull',1,({L,D,P,B,sweep,bolt,fine,hose})=>{
     L(ink,[[149,0,131,136,-163],[172,0,164,168,-188],[230,0,161,175,-182],[265,0,140,154,-162],[287,0,108,132,-131],[301,0,67,105,-106]]);
     L(frame,[[146,0,127,110,-132],[151,0,158,146,-162],[167,0,176,151,-175],[185,0,180,149,-174],[194,0,168,140,-170]]);
     L(iron,[[232,0,163,166,-176],[251,0,165,160,-167],[267,0,147,133,-158],[275,0,136,120,-134]]);
     L(dark,[[280,0,106,116,-113],[301,0,91,104,-86],[308,0,43,84,-82]]);
     D(iron,0,150,-10,115,16,'y',48);D(brass,0,144,-10,108,9,'y',48);
     D(ink,0,146,-10,108,4,'y',48);
     fine(()=>{
       for(let k=-4;k<=4;k++){
         B(iron,k*17,297,-14,7,16,174,0,1.4);
         B(soft,k*13,277,145,7,22,48,0,1.4)
       }
     })
   });
   const sideFlaps=[];
   for(let j of [-1,1]){
    part(hull,'cutwater '+j,j,({L,D,P,B,sweep,bolt,fine,hose})=>{
     P(navy,[[0,146,112],[76,151,112],[164,163,133],[117,170,172],[52,179,218],[0,199,267]],0,59,1.5);
     // Sloping white trim and a dark inset top deck.
     P(navy,[[0,147,104],[83,149,98],[162,166,122],[66,180,207],[0,202,265]],0,29,1.8);
     P(enamel,[[0,201,267],[55,183,220],[154,165,136],[134,199,127],[84,212,167],[0,225,256]],0,31,1.45);
     P(bone,[[0,202,268],[61,182,218],[151,164,135],[132,188,146],[66,206,199],[0,219,264]],0,13,1.15);
     P(dull,[[1,217,263],[91,198,178],[131,188,147],[111,207,151],[62,212,187],[0,226,254]],0,17,1.6);
     P(iron,[[68,184,214],[100,163,167],[168,154,115],[178,165,111],[128,184,158]],0,44,1.6);
     P(dark,[[26,222,223],[126,186,147],[94,262,146],[58,285,167],[18,288,217]],0,68,3.3);
     P(enamel,[[49,274,196],[78,213,178],[108,203,142],[123,241,154],[93,269,179],[71,285,169]],0,33,1.3);
     P(steel,[[53,268,204],[80,224,191],[98,206,153],[93,236,185],[72,274,203]],0,19,1.1);
     P(soft,[[79,254,202],[99,226,184],[110,231,184],[91,267,201]],0,16,1.4);
     sweep(amber,[88,255,202],[97,242,196],2.25,2.2,7,6);
     D(frame,124,224,119,38,54,'x',16);D(ink,148,224,119,32,23,'x',16);
     B(ink,53,235,213,20,29,22,0,2.4);
     for(let k=-1;k<2;k++)B(red,52,236+4.5*k,225,9,1.6,3,7,.1);
     // Separate the cast jaw, the replaceable lower rail and its recessed cheek clamps.
     P(soft,[[12,273,235],[27,268,233],[58,247,203],[71,257,190],[48,293,219],[22,303,235]],0,46,2.3,12);
     P(iron,[[14,281,244],[41,268,223],[63,245,207],[69,254,203],[48,288,223],[21,302,242]],0,25,2.2,13);
     P(frame,[[22,286,247],[43,276,233],[60,258,218],[61,268,215],[47,287,230],[23,302,245]],0,17,1.55,13);
     P(ink,[[11,266,250],[26,263,243],[35,297,239],[19,304,247]],0,22,1.6,12);
     P(iron,[[11,267,254],[25,264,250],[32,296,248],[19,302,252]],0,15,1.34,13);
     fine(()=>{
        P(navy,[[14,269,254.4],[23,267,252],[29,294,250],[21,298,252]],0,6,.98,17);
        for(let [x,y,z] of [[19.5,274,254],[24,293,252],[42,285,234]]){
          D(ink,x,y,z,3,2.2,'z',8,12);
          D(steel,x,y,z+1.12,1.8,2.3,'z',6,11)
        }
        for(let r of [-1,1]){
          B(frame,52+8.2*r,236,225,3.5,20,8,13,.76);
          B(iron,52,236+10*r,225,18,4.2,8,13,.78);
          D(steel,52,236+10*r,229,1.3,1.3,'z',6,11)
        }
     });
     // Curved plumbing, flanges and loading clamps behind the brow.
     hose(ink,[[35,147,96],[91,140,95],[123,144,93],[124,158,124]],6.3,9);
     D(frame,111,151,116,8,65,'x',12);D(steel,113,151,116,6,68,'x',10);
     for(let x of [85,96,126,138])D(brass,x,151,116,9,5,'x',10);
     B(ink,69,153,120,24,14,17);B(brass,69,151,123,16,10,15);
     for(let r of [-1,1])B(iron,81,r*3+149,131,13,3,12);
     fine(()=>{
       for(let q of [[19,206,253],[55,194,226],[79,193,205],[126,178,165],[112,194,165],[68,214,201],[39,206,234],[69,275,195],[94,264,184]])bolt(...q,1.65);
       B(brass,5,200,267,10,7,5);B(dark,5,200,270,5,3,2);
       for(let k=0;k<5;k++)B(dark,53+18*k,154,82,12,11,31)
     });
    })
   }
   part(lens,'central optic',1,({D,B,fine,sweep,solid})=>{
     for(let [z,r,d,c,k] of [[195,55,57,soft,0],[216,49,26,ink,0],[224,45,18,frame,0],[230,41,14,dark,0],[234,37,11,scarlet,0],[236,34,10,ink,0],[240,31,7,red,2],[243,28,7,scarlet,2],[246,21,6,red,2],[249,10,4,red,2],[251,6,2,hot,2]])D(c,0,232.6,z,r,d,'z',40,k);
     const pt=(a,r,z)=>[r*Math.sin(a),232.6+r*Math.cos(a),z-17*smooth((-r*Math.cos(a)-9)/25)];
     function bezel(lo,hi,z,d,N,gap,col,k,n){
       for(let t=0;t<N;t++){
         const rows=[];
         for(let i=0;i<=n;i++){
           let a=(t+i/n)*tau/N+gap*(.5-i/n);
           let b=Math.min(.96,(hi-lo)*.36);
           rows.push([[lo,z-d],[lo,z-b],[lo+b,z],[hi-b,z],[hi,z-b],[hi,z-d]].map(([r,h])=>pt(a,r,h)))
         }
         solid(rows,col,k)
       }
     }
     bezel(30.86,47.35,246,18,8,0,ink,12,6);
     bezel(32.6,38.6,252,10,16,.034,iron,13,3);
     bezel(40,46.6,249.5,12,12,.025,frame,13,4);
     fine(()=>{
       bezel(30.96,32.16,249.4,5,8,.012,brass,15,6);
       bezel(38.7,39.5,247.9,3,8,.012,scarlet,16,6);
       for(let t=0;t<12;t++){
         const [x,y,z]=pt((t+.5)*tau/12,43.3,249.5);
         D(ink,x,y,z,2,1,'z',8,12);
         D(steel,x,y,z+.82,1.35,1.55,'z',6,11)
       }
     });
   });
   // The glass cap, eight curved straps and brass belt are modeled all the way round.
   part(domeCage,'honeycomb dome',1,({D,B,L,P,hose,sweep,fine,solid})=>{
     function lat(r,y,n=48){return Array.from({length:n},(_,i)=>[r*Math.sin(tau*i/n),y,-10+r*Math.cos(tau*i/n)])}
     const globe=[lat(99,145)];
     for(let u=0;u<=14;u++){let a=u*1.48/14;globe.push(lat(99*Math.cos(a),141-88*Math.sin(a)))}
     solid(globe,amber,3);
     D(ink,0,113,-10,97.3,9.5,'y',48,12);
     D(ink,0,134.85,-10,100.4,4.62,'y',48,12);
     fine(()=>{
       D(frame,0,108.89,-10,99.6,1.04,'y',48,13);
       D(steel,0,117.16,-10,99.7,1.02,'y',48,11);
       D(navy,0,133.85,-10,101.8,2.8,'y',48,13)
     });
     for(let [h,r,w,c] of [[146,106,10,iron],[139,103,5,brass],[134,101,3,dark],[113,99.5,8,iron],[115,100,2,joint],[110,99,2,dull],[54,23,7,iron],[50,20,5,gold],[46,15,5,dull],[43,9,3,steel]])D(c,0,h,-10,r,w,'y',h<63?20:48);
     for(let i=0;i<8;i++){
       const a=(i+.5)*tau/8,dx=Math.sin(a),dz=Math.cos(a);
       let bands=[];
       for(let n=0;n<=12;n++){
         const v=1.45*n/12;
         let radius=101*Math.cos(v),ht=141-90*Math.sin(v),wid=4.85-1.65*Math.sin(v);
         bands.push([[-1,1],[1,1],[1,-1],[-1,-1]].map(([u,m])=>{
           const out=radius+3.35*m*Math.cos(v);
           return [dx*out+dz*u*wid,ht-m*3.35*Math.sin(v),-10+dz*out-dx*u*wid]
         }))
       }
       solid(bands,navy,17);
       fine(()=>{
         const gasket=bands.map((row,n)=>row.map(([x,y,z],i)=>{
           let v=1.45*n/12,out=(i<2?-3.4:-.72)*Math.cos(v),w=i===1||i===2?1.08:-1.08;
           return [x+dx*out+dz*w,y+(i<2?3.4:.72)*Math.sin(v),z+dz*out-dx*w]
         }));
         solid(gasket,ink,12);
         for(let s of [-1,1]){
           let b=a+.178*s,l=Math.sin(b),h=Math.cos(b);
           sweep(ink,[l*99,113,-10+h*99],[l*100.6,113,-10+h*100.6],2,2,8,12);
           sweep(steel,[l*100,113,-10+h*100],[l*101.3,113,-10+h*101.3],1.25,1.25,6,11)
         }
       });
       for(let [v,y,w,h] of [[.303,113,10,14],[.036,141,9,11],[1.361,54,6,7]]){
         let r=Math.cos(v)*103;
         let sections=[-1,1].map(b=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([q,l])=>[dx*(r+l*5)+dz*q*w,y+b*h/2,-10+dz*(r+l*5)-dx*q*w]));
         solid(sections,brass,15);
         fine(()=>{
           const facing=[r+4.8,r+6.4].map((d,i)=>{
             let a=w-i-1.1,b=h*.5-i*.62-.45;
             return [[-a+2,-b],[a-2,-b],[a,-b+2],[a,b-2],[a-2,b],[-a+2,b],[-a,b-2],[-a,-b+2]].map(([q,l])=>[dx*d+dz*q,y+l,-10+dz*d-dx*q])
           });
           if(y!==54)solid(facing,frame,13)
         });
         fine(()=>{
           let p=[dx*(r+5),y,-10+dz*(r+5)];
           sweep(dark,p,[p[0]+2*dx,y,p[2]+2*dz],3.1,2.9,8,12);
           sweep(steel,p,[p[0]+3.4*dx,y,p[2]+3.4*dz],2,1.95,6,11)
         })
       }
     }
     fine(()=>{
       for(let i=0;i<24;i++){
         let a=i*tau/24,dx=Math.sin(a),dz=Math.cos(a);
         D(i%3?frame:gold,104*dx,141,-10+104*dz,3.4,10,'y',6);
         if(i%2===0)D(iron,100*dx,131,-10+100*dz,1.8,10,'y',6);
       }
     })
   });
   part(hull,'radiator wall',1,({B,P,D,sweep,L,hose,fine,bolt})=>{
     L(iron,[[127,0,116,-83,-165],[144,0,158,-63,-211],[218,0,171,-64,-217],[243,0,138,-117,-194],[276,0,99,-88,-160]]);
     P(enamel,[[-157,202],[-110,195],[-75,203],[75,203],[112,195],[157,202],[145,247],[91,251],[68,270],[-68,270],[-91,251],[-145,247]],-211,-44,4);
     P(bone,[[-62,197],[-52,191],[53,191],[61,197],[61,239],[41,246],[-41,246],[-62,239]],-216,-22,2);
     B(iron,0,148,-209,106,115,42,0,8);
     B(gold,0,153,-232,85,86,11,0,6);B(navy,0,153,-239,76,78,9,0,5);
     B(joint,0,153,-245,61,54,6,0,4);B(iron,0,140,-251,33,6,8);
     for(let x of [-31,31])for(let h of [126,181]){
       D(brass,x,h,-247,4,12,'z',8);D(dark,x,h,-254,2.4,3,'z',8)
     }
     for(let x of [-103,-86,-47,47,86,103])B(dull,x,226,-216,3,36,7,0,.6);
     for(let k=-2;k<=2;k++)B(ink,k*31,268,-146,20,26,75,0,3);
   });
   for(let j of [-1,1]){
     part(hull,'coolant return '+j,j,({B,L,P,D,sweep,hose,fine,bolt})=>{
       // Horizontal louvres and a second, smaller exhaust tower.
       B(iron,132,151,-158,119,102,152,0,9);
       B(iron,137,153,-224,111,120,38,0,9);B(frame,137,151,-240,99,105,20,0,7);
       B(ink,136,148,-251,85,91,11,0,5);B(soft,136,208,-233,61,29,44,0,4);
       B(dark,136,208,-255,48,19,7,0,2);B(red,136,208,-260,30,10,6,7,.6);
       for(let h=0;h<12;h++)B(h%3===0?dull:iron,136,110+h*7,-258,80,2.9,8,0,0);
       for(let x of [97,175])B(frame,x,149,-254,4,86,10);
       B(dark,112,95,-160,74,91,101,0,6);B(soft,112,95,-202,66,80,28,0,6);
       B(ink,112,89,-218,59,51,12,0,4);B(iron,112,88,-114,64,68,27,0,5);
       B(ink,112,88,-97,48,50,12,0,3);
       B(frame,112,57,-159,55,11,89,0,3);
       B(red,112,53,-188,30,4,20,7,.7);B(red,112,61,-103,30,5,8,7,.7);
       for(let k=0;k<8;k++){
         B(joint,112,66+k*6,-226,54,2.3,6,0,0);
         B(frame,112,68+k*5,-89,47,2,5,0,0)
       }
       // Far beacon is deliberately shorter in the design.
       let peak=j<0?10:31,ax=j<0?105:114,az=-143;
       D(frame,ax,60,az,9,20,'y',10);D(soft,ax,(peak+59)*.5,az,j<0?4.1:1.84,59-peak,'y',10);
       D(ink,ax,peak+6,az,3.2,9,'y',8);D(red,ax,peak,az,2.9,5,'y',8,7);
       if(j<0)D(red,ax,peak+21,az,4.1,3.6,'y',10,7);
       hose(ink,[[91,107,-153],[62,98,-208],[56,113,-246],[69,146,-256],[68,191,-242],[82,200,-218]],9.2,21,1);
       hose(ink,[[107,83,-105],[135,101,-88],[143,118,-34],[111,135,12],[106,146,68]],7.1,17,1);
       hose(dark,[[92,115,57],[114,97,79],[133,104,66],[168,138,54]],6.1,13,1);
       B(soft,169,169,-114,43,108,186,0,8);
       B(iron,191,147,-137,15,49,137,0,4);B(ink,193,166,-172,14,24,99,0,3.5);
       D(joint,195,135,-136,7,125,'z',10);
       D(gold,198,147,-159,5,89,'z',10);
       B(ink,194,177,-209,13,35,23,0,3);B(red,201,175,-207,4,21,10,7,.4);
       fine(()=>{
         for(let z of [-172,-148,-118,-94])D(brass,195,135,z,8.35,4,'z',10);
         for(let z of [-131,-116,-101,-86,-71])B(ink,191,190,z,6,19,7,0,1);
         for(let x of [96,177])for(let y of [108,187])D(steel,x,y,-259,2.8,4,'z',7);
         for(let x of [92,146])D(dull,x,54,-174,4,13,'y',8)
       })
     });
     // Wing plates on the flanks, and the offset hinged, numbered guard in front.
     let mount=hinge(hull,'armour hinge '+j,177*j,186,72);
     let cap=hinge(mount,'bow plate '+j,224*j,186,132);sideFlaps.push(mount);
     part(cap,'outer shield '+j,j,({P,B,D,hose,sweep,fine,bolt})=>{
       const cheeks=[[-74,153],[-29,117],[16,119],[72,161],[82,201],[18,260],[-64,229]];
       P(dark,cheeks,222,57,4,0,'x');
       P(scarlet,cheeks,231,20,2.4,0,'x');
       P(rust,[[-68,153],[-26,120],[15,121],[70,161],[55,172],[-60,177]],233,8,1.5,0,'x');
       D(soft,188,208,60,25,59,'x',16);D(joint,216,208,60,21,18,'x',16);
       hose(brass,[[222,128,-34],[222,112,-29],[222,110,-16],[222,126,-12]],3,9);
       B(iron,214,133,-23,29,10,45,0,2);
       // Vertical hinge, overlapping sill and the inspection strip along the bottom of the flank.
       D(frame,226,244,-23,11,57,'z',12);
       B(iron,191,246,-49,27,39,92,0,3);
       B(enamel,191,246,-49,31,27,89,0,2);
       for(let z of [-86,-57,-28])D(dull,207,246,z,2.5,4,'x',8);
       B(frame,211,186,82,41,52,65,0,6);
       fine(()=>{for(let [z,y] of [[-56,153],[-31,126],[12,127],[69,169],[13,251],[-54,225]]){D(brass,233,y,z,3.3,4,'x',8);D(ink,235,y,z,1.3,3,'x',6)}})
     });
     part(cap,'visor shield '+j,j,({P,B,D,hose,sweep,fine,bolt})=>{
       if(j>0){
         let shape=[[155,205,164],[171,168,160],[232,132,138],[268,144,113],[284,169,104],[286,218,86],[245,263,134],[195,235,161]];
         P(soft,shape,0,44,3);
         P(scarlet,shape.map(([x,y,z])=>[x,y,z+10]),0,18,2.7);
         P(scarlet,[[169,198,174],[193,160,165],[231,134,152],[266,146,127],[284,184,113],[240,186,155]],0,9,1.4);
         P(scarlet,[[165,202,175],[235,185,161],[283,186,111],[280,219,102],[246,258,142],[220,238,166]],0,11,1.5);
         B(dark,235,134,134,37,10,39,0,2.2);
         hose(gold,[[226,133,138],[227,121,141],[235,117,141],[243,121,139],[244,135,137]],2.9,11);
         for(let p of [[167,201,176],[188,164,167],[229,140,152],[263,152,128],[245,251,145],[279,185,112]])bolt(...p,3.6);
       }else{
         P(dark,[[122,202,164],[137,169,156],[209,142,137],[235,151,143],[205,185,154],[130,216,159]],0,36,1.85);
         P(dark,[[205,144,128],[239,130,117],[275,154,109],[250,163,131],[235,155,141],[203,176,148]],0,28,1.85);
         P(dark,[[238,132,119],[275,154,108],[292,183,97],[256,171,138],[246,154,132]],0,27,2);
         P(scarlet,[[122,204,169],[138,170,162],[211,142,145],[238,130,144],[272,155,120],[247,156,158],[234,149,163],[208,181,171],[136,207,178]],0,13,1.45);
         P(navy,[[229,151,157],[255,147,111],[292,175,106],[286,186,120],[258,167,145]],0,21,1.35);
         B(iron,239,136,124,36,11,35,0,2.8);
         hose(brass,[[229,136,128],[231,121,127],[238,119,124],[246,123,124],[247,139,125]],2.75,10);
         for(let p of [[133,201,175],[154,173,168],[220,143,154],[239,139,152]])bolt(...p,2.7)
       }
       // Return lips, bolt heads and brackets on the inner surfaces of the guard.
       if(j>0){
          // Carry the shield on a fixed fork even when the knee retracts.
          sweep(iron,[182,185,-17],[213,184,111],22,18,14,1);
          sweep(joint,[198,184,58],[208,184,98],17,17,16,1);
          for(let z of [53,65,84,99])D(z===65?brass:soft,201+(z-65)*.22,184,z,21,6,'z',16,1);
          D(dark,221,187,91,23,65,'x',18,1);D(joint,190,187,91,14,8,'x',14,1);
          P(rust,[[171,179,111],[231,131,90],[271,148,67],[286,177,52],[280,190,54],[258,167,76],[229,152,92],[187,194,112]],0,10,1.4,1);
          P(iron,[[193,194,111],[236,150,89],[260,164,78],[277,190,55],[270,221,49],[248,247,82],[209,224,102]],0,12,2.3,1);
          for(let k=0;k<4;k++)B(joint,238,163+k*11,76,29,4,15,1,1);
          sweep(frame,[214,192,82],[263,202,55],7,7,10,1);
          for(let [x,y,z] of [[227,141,80],[263,157,57],[276,179,43],[242,227,73]]){
            D(brass,x,y,z,4,6,'z',8,1);D(dark,x,y,z-3,2.4,3,'z',6,1)
          }
       }else{
          P(iron,[[132,186,111],[231,128,83],[261,139,85],[285,174,79],[279,188,85],[249,154,86],[232,149,91],[178,181,97]],0,10,1.2,1);
          for(let [x,y,z] of [[232,138,79],[255,148,63],[282,173,53]]){
            D(brass,x,y,z,4,6,'z',8,1);D(dark,x,y,z-3,2.4,3,'z',6,1)
          }
       }
     });
   }
   const [shieldR,shieldL]=sideFlaps;
   // IG-00: port hexagonal tide array. Starboard twin phase rings rotate on a common cradle.
   const podR=hinge(hull,'port / flood gates',-178,101,43),podMuzzle=hinge(podR,'tide aperture',-178,101,184);
   const yokeL=hinge(hull,'starboard yoke',178,102,47),cannonL=hinge(yokeL,'twin drive',178,102,47);
   part(hull,'shoulder saddles',1,({B,D,sweep,hose,fine})=>{
     for(let j of [-1,1]){
       D(dark,170*j,155,38,47,31,'y',16,1);
       D(brass,170*j,149,38,45,10,'y',16,1);
       B(soft,176*j,136,35,81,32,95,1,5);
       D(joint,177*j,128,50,20,93,'x',14,1);
       for(let v of [-1,1]){
         hose(ink,[[103*j,137,4+38*v],[131*j,111,4+38*v],[148*j,88,4+38*v],[165*j,97,4+38*v]],6,10,1,1);
         D(dull,(177+44*v)*j,128,50,9,10,'x',8,1)
       }
     }
   });
   part(podR,'hex tide grid',1,({B,D,P,fine,bolt,hose})=>{
     B(iron,-178,101,37,110,78,144,1,10);
     B(navy,-178,101,75,119,83,109,1,8);
     B(enamel,-178,101,105,118,84,85,1,8);
     B(dark,-178,101,128,120,86,32,1,6);
     B(joint,-178,101,142,119,85,32,1,7);
     B(ink,-178,101,158,110,74,13,1,4);
     for(const j of [-1,1]){
       for(const k of [-1,0,1]){
         const x=-178+33*k,y=101+17*j;
         for(let [z,r,d,c,v] of [[165,17.4,7,steel,1],[168,15.7,9,dark,1],[173,14,6,brass,1],[176,12.3,4,ink,1],[177.6,10.8,3,amber,8],[179.5,7.3,2,dark,1],[181,5.1,2,amber,8]])D(c,x,y,z,r,d,'z',6,v);
       }
       B(scarlet,-178+52*j,101,119,16,81,35,1,4);
       B(rust,-178+j*60,101,84,7,49,68,1,2);
       B(steel,-178,101+41*j,125,81,8,63,1,2);
       for(let k=-2;k<=2;k++)B(ink,-178+k*14,101+45*j,121,8,3,29,1,1);
       for(let t=0;t<4;t++)B(amber,-178+j*64,101,68+t*12,2,16,6,4,.5);
       for(let z of [-12,3,24])B(joint,-178+56*j,99,z,9,58,7,1,1)
     }
     fine(()=>{for(let x of [-232,-124])for(let y of [66,136])bolt(x,y,159,2.4,1)})
   });
   part(cannonL,'paired drive housing',1,({B,D,hose,fine,bolt})=>{
      B(navy,178,102,41,114,76,144,1,9);
      B(joint,178,102,59,126,68,71,1,7);
      B(enamel,178,69,56,115,17,98,1,4);
      B(ink,178,102,109,115,62,43,1,6);
      for(const j of [-1,1]){
        const x=178+30*j;
        D(soft,x,102,99,34,48,'z',12,1);
        D(steel,x,102,115,33,13,'z',12,1);
        D(brass,x,102,128,30,21,'z',12,1);
        D(dark,x,102,133,29,17,'z',12,1);
        D(brass,x,102,142,23,4,'z',12,1);D(amber,x,102,145,19,3,'z',12,8);D(ink,x,102,148,15,4,'z',12,1);D(amber,x,102,151,8,4,'z',12,8);
        D(iron,178+60*j,101,53,21,16,'x',12,1);
        D(enamel,178+69*j,101,53,13,4,'x',12,1);
        B(scarlet,178+48*j,69,94,22,16,32,1,3);
        for(let k=0;k<6;k++)B(joint,x,59,53+8*k,24,4,4,1,.7);
        hose(ink,[[x,89,-14],[x,72,-27],[x,67,12],[x,74,63]],4,9,1,1);
        fine(()=>{for(let q of [-1,1])bolt(x+19*q,76,127,2.2,1)})
      }
   });
   const sleeves=[-1,1].map(j=>{
      const x=178+30*j,a=hinge(cannonL,'drive '+j,x,102,100);
      part(a,'pulse sleeve '+j,1,({D,B,fine,sweep})=>{
        for(const [z,r,d,c,k] of [[134,23,73,frame,1],[150,25,15,brass,1],[161,22,43,ink,1],[169,23.5,8,amber,8],[179,24.3,9,joint,1],[189,27,11,navy,1],[197,26.7,9,steel,1],[204,25.1,8,ink,1],[208,22,4,brass,1],[211,18,4,amber,8],[214,14.5,4,dark,1],[217,9.2,4,amber,8]])D(c,x,102,z,r,d,'z',16,k);
        for(let b=0;b<6;b++){
          const a=tau*b/6,X=x+22*Math.cos(a),Y=102+22*Math.sin(a);
          D(b%3===0?hot:joint,X,Y,174,4,45,'z',7,1);
          D(bright,X,Y,198,2.9,5,'z',6,1)
        }
        fine(()=>{for(let z of [145,151,157])D(dark,x,102,z,25.6,2,'z',14,1)})
      });return a
   });
   const [cBrlA,cBrlB]=sleeves,muzzleNode=hinge(cannonL,'pulse glow',178,102,221),laserMesh=beam(muzzleNode),laserMat=laserMesh.material;

   const legs=[],wakePlates=[],vents=[];
   // The closed, paired heat exchangers stow against the rear manifold. Each bank unfolds in turn.
   for(const j of [-1,1]){
     part(hull,'manifold '+j,j,({D,B,P,fine,sweep})=>{
       B(ink,195,133,-106,62,37,87,12,3);
       B(navy,203,120,-86,68,25,49,17,2.4);
       D(iron,200,114,-75,13.4,86,'x',14,13);
       D(soft,236,114,-75,11.5,15,'x',12,12);
       D(steel,244,114,-75,7,4,'x',12,11);
       fine(()=>{
          for(let x of [161,197,232])D(brass,x,114,-75,14,4,'x',12,15);
          for(let z of [-95,-107,-119,-131])B(steel,226,132,z,4,19,3.5,11,.64);
          sweep(ink,[204,132,-140],[204,120,-160],6,6,10,12);
          sweep(iron,[204,120,-160],[178,120,-160],6,6,10,13)
       })
     });
     for(let k=0;k<2;k++){
       let x=178+39*k,z=-75,y=114,h=k?89:100;
       const leaf=hinge(hull,'exchanger '+j+' '+k,j*x,y,z);
       vents.push({leaf,j,k});
       part(leaf,'louvre '+j+' '+k,j,({B,D,P,sweep,fine})=>{
         const skin=(pts,Y,d,col,kind,b=1)=>P(col,pts.map(([u,v])=>[x+u,z-v]),y+Y,-d,b,kind,'y');
         skin([[-16,0],[15,0],[17,h-21],[11,h-6],[-9,h],[-17,h-11]],-8,18,soft,12,2);
         skin([[-14,h-15],[14,h-19],[13,9],[-14,10]],-9.5,8,iron,13);
         skin([[-17,h-18],[16,h-24],[16,h-10],[11,h-1],[-9,h+4],[-17,h-3]],-11.8,21,k?scarlet:bone,0,1.75);
         skin([[-16,1],[16,1],[17,22],[-16,26]],-12,21,navy,17,1.5);
         D(iron,x,y,z,12.7,30,'x',12,13);
         for(let d of [-1,1])B(dark,x+d*14,y-8,z-h*.48,4.5,8,h*.70,13,.86);
         for(let l=0;l<(k?4:5);l++){
            let v=30+l*11;
            skin([[-11,v+3],[11,v],[11,v+5],[-11,v+8]],-10.2,4,hot,6,.0);
            fine(()=>skin([[-12,v+9],[12,v+6],[12,v+9],[-12,v+12]],-12,5,steel,13,.45))
         }
         fine(()=>{
           for(let u of [-10,10]){
             D(steel,x+u,y-11.7,z-16,2.4,3,'y',6,11);
             D(soft,x+u,y-11.7,z-h+10,2.4,3,'y',8,12);
             D(steel,x+u,y-13,z-h+10,1.28,2,'y',6,11);
           }
           skin([[-6,h-10],[6,h-12],[6,h-7],[-6,h-5]],-12.45,2,k?bone:hot,k?14:16,.35);
           skin([[-12,24],[12,21],[12,h-27],[-12,h-20]],6,5,iron,13);
           for(let d of [-1,1])sweep(brass,[x+d*9,y+11,z-9],[x+d*9,y+11,z-h+15],2.2,2.2,8,15)
         })
       });
     }
   }
   let travel=0,prior=-1;
   function setOverdrive(hpRatio,t,snap=false){
      const run=hpRatio<=.5,dt=prior<0?0:Math.max(0,Math.min(.125,t-prior));
      prior=t;
      const was=travel;
      travel=hpRatio>=1?0:snap?+run:saturate(travel+dt*(run?1.52:-2.25));
      if(travel===was)return;
      for(let w of vents){
        let q=smooth((travel-.16*(1-w.k))/.84);
        w.leaf.rotation.set(q*(w.k?1.38:1.162),0,-w.j*q*(w.k?.78:.432),'ZXY')
      }
      uniforms.uGlow.value.z=smooth(travel*1.56)
   }
   // Increase only the vertical throw of the four struts. Keep armour, toes and reference UVs in bind space.
   
   for(let j of [-1,1])for(let end of [1,-1]){
     const front=end>0,id=(front?'fore ':'aft ')+j;
     const a=front?[136,209,50]:[146,215,-85],b=front?[222,205,138]:[276,240,-171],c=front?[190,347.45,209]:[320,347.45,-232];
     const mount=(p,key,v)=>hinge(p,key+id,v[0]*j,v[1],v[2]);
     let base=mount(root,'leg ',a),hip=mount(base,'thigh ',a),knee=mount(hip,'knee ',b),ankle=mount(knee,'pad ',c);
     ankle.position.y-=120*I;
     const upper=knee.position.clone(),lower=ankle.position.clone(),target=upper.clone().add(lower),u=upper.length(),v=lower.length();
     const hint=upper.clone().addScaledVector(target,-target.dot(upper)/target.lengthSq()).normalize();
     legs.push({base,hip,knee,ankle,upper,lower,goal:target,hint,u,v,phase:end*j===1?pi:0,end,j});
     part(hip,'armoured strut '+id,j,({D,B,P,sweep,hose,L,bolt,fine})=>{
       D(dark,a[0],a[1],a[2],41,72,'x',18);D(iron,a[0]+32,a[1],a[2],34,22,'x',18);
       sweep(ink,a,b,35,31,14);sweep(soft,[a[0],a[1]-9,a[2]],[b[0],b[1]-9,b[2]],28,26,12);
       if(front){
         P(iron,[[124,163,48],[177,147,101],[208,164,144],[232,216,133],[200,242,100],[126,232,61]],0,47,4);
         B(iron,204,199,88,69,74,99,0,9);
         sweep(steel,[141,223,60],[189,222,155],8,11,10);
         hose(ink,[[148,242,63],[172,257,99],[192,254,141],[212,221,159]],7,10,2);
       }else{
         sweep(steel,[160,232,-94],[267,244,-169],15,14,12);
         for(let i=1;i<8;i++){
           let p=a.map((n,k)=>n+(b[k]-n)*i/9),q=a.map((n,k)=>n+(b[k]-n)*(i+.38)/9);
           sweep(i===2||i===7?brass:iron,p,q,35,35,14)
         }
         P(iron,[[145,185,-98],[224,179,-119],[258,210,-157],[257,228,-163],[167,222,-111]],0,29,2.1);
         hose(ink,[[153,209,-99],[188,197,-155],[229,211,-159],[253,232,-165]],7,11,2)
       }
     });
     const leg=legs[legs.length-1];
     const plate=wakePlates[(front?0:2)+(j>0?1:0)]=part(knee,'breakplate '+id,j,({P,B,D,bolt,fine,trueSpan})=>{
       if(front){
         P(bone,[[189,207,195],[215,167,186],[248,163,180],[258,190,189],[239,231,209],[223,252,218],[198,243,203]],0,15,2);
         P(enamel,[[249,161,175],[278,187,165],[278,219,181],[254,270,204],[223,255,215],[241,233,207],[260,191,188]],0,16,2);
         for(let p of [[211,183,187],[243,176,175],[263,198,180],[247,250,207],[217,238,211],[266,219,190]])bolt(...p,2.08)
       }else trueSpan(()=>{
         P(enamel,[[307,289,-144],[339,305,-148],[340,376,-168],[315,383,-171],[298,368,-165],[296,302,-145]],0,14,2.1);
         P(bone,[[-223,286],[-166,329],[-180,384],[-204,384],[-229,358],[-235,302]],344,14,2,0,'x');
         fine(()=>{
           P(ink,[[-215,307],[-189,323],[-191,357],[-211,345]],345,5,.68,12,'x');
           for(let t=0;t<3;t++){
             const y=310+8*t;
             P(frame,[[-213,y],[-190,y+14],[-190,y+19],[-213,y+5]],347,6,.65,13,'x')
           }
           for(let [z,y] of [[-224,311],[-184,360]]){
             D(ink,344,y,z,2.86,4,'x',8,12);
             D(steel,346,y,z,1.75,2,'x',6,11)
           }
           for(let [x,y,z] of [[303,308,-146],[331,318,-150],[333,369,-165],[305,363,-163]]){
             D(soft,x,y,z,2.36,4.5,'z',8,12);
             D(dull,x,y,z+2.5,1.45,1.45,'z',6,11)
           }
         })
       })
     });
     leg.shell=plate;
     part(knee,'leg casing '+id,j,({B,P,L,D,sweep,hose,bolt,fine,solid,trueSpan})=>{
       D(frame,b[0],b[1],b[2],front?39:31,front?76:67,'z',20);
       if(front){
         D(dark,206,228,164,32,49,'z',20);
         D(brass,199,229,186,30,15,'z',20);
         D(iron,195,229,197,28,17,'z',20);
         D(soft,191,229,208,22,10,'z',18);
         D(joint,191,229,216,16,6,'z',16);D(dark,191,229,220,7,5,'z',10);
         D(soft,246,218,137,28,33,'x',18);
         D(joint,257,218,137,23,13,'x',16);
         // A folded two-piece greave picks up the oblique seam of the forward flaps.
         L(soft,[[158,237,14,140,117],[173,240,26,154,93],[207,240,29,166,89],[238,242,24,183,116],[268,242,14,180,150]],12);
         P(iron,[[196,198,174],[221,162,160],[255,162,142],[280,185,138],[278,215,157],[256,268,189],[223,257,197],[198,239,185]],0,54,2.5,13);
         P(soft,[[190,207,184],[215,167,174],[249,163,168],[277,196,163],[255,262,194],[224,249,206],[197,244,192]],0,27,1.5,12);
         fine(()=>{
           for(let z of [192,195,198])D(brass,222,232,z,14,2,'z',10,15);
           for(let l=0;l<5;l++)B(steel,237,179+l*8,171+l*3.3,33,3,9,13,.5);
           sweep(brass,[201,209,178],[224,180,174],3.4,3.4,8,15);
           D(iron,242,209,186,16,7,'z',14,13);
           D(brass,242,209,190,12,5,'z',14,15);
           D(dark,242,209,193,9,4,'z',10,12);
           D(steel,242,209,195,4,2,'z',6,11);
           for(let y of [226,233,240])B(steel,245,y,195+(y-226)*.37,26,3.3,8,11,.4);
         });
         P(iron,[[70,182],[104,164],[143,164],[155,202],[170,233],[171,255],[120,249],[90,224]],274,29,2.7,13,'x');
         P(enamel,[[65,184],[88,165],[131,161],[148,180],[153,199],[108,218],[82,208]],282,27,2.3,0,'x');
         P(bone,[[85,211],[108,220],[152,201],[169,227],[161,258],[121,251],[103,238]],282,32,2,0,'x');
         fine(()=>{
           for(let [z,y,x] of [[92,182,280],[120,171,280],[130,192,280],[113,231,280],[151,245,280],[149,218,280]]){
             D(ink,x,y,z,2.66,5.2,'x',8,12);
             D(steel,x+2.96,y,z,1.52,1.6,'x',6,11)
           }

         });
       }else{
         D(brass,278,245,-187,31,41,'z',18);
         for(let r of [-1,1]){
           D(iron,271,246,-173+r*36,26,15,'z',16);
           D(soft,271,246,-173+r*44,19,6,'z',16);
           D(joint,271,246,-173+r*48,11,5,'z',12)
         }
         trueSpan(()=>{
           L(dark,[[234,282,9,-156,-185],[239,295,17,-145,-202],[264,307,21,-143,-212],[298,317,20,-153,-220],[371,318,18,-171,-225],[386,319,17,-177,-221]],12);
           L(enamel,[[229,285,8,-155,-185],[236,293,18,-145,-201],[254,304,23,-138,-210],[283,312,22,-144,-219],[295,313,21,-151,-222]],0);
           P(iron,[[280,235,-142],[296,227,-145],[322,246,-142],[343,282,-147],[341,304,-149],[302,288,-145]],0,27,2,13);
           P(bone,[[282,236,-138],[295,230,-140],[320,247,-135],[340,282,-141],[338,300,-144],[305,285,-139]],0,14,2.1);
           P(soft,[[307,289,-153],[339,305,-159],[340,376,-178],[315,383,-181],[298,368,-175],[296,302,-154]],0,22,2,12);
           fine(()=>{
             for(let x of [307,322])sweep(steel,[x,301,-159],[x,373,-176],5,5,10,11);
             for(let t of [0,1,2])B(brass,315,318+t*17,-162-t*4,31,5,9,15,.53)
           });
           P(iron,[[308,274,-217],[326,283,-222],[332,332,-235],[319,372,-234],[305,365,-225],[292,306,-220]],0,-26,2.2,13);
           P(enamel,[[305,280,-221],[324,286,-226],[329,318,-237],[295,309,-225]],0,-18,1.66);
           P(bone,[[295,312,-225],[329,321,-238],[318,368,-238],[303,361,-230]],0,-18,1.66);
           P(iron,[[-211,258],[-171,258],[-154,280],[-159,311],[-180,385],[-215,389],[-234,354],[-226,292]],338,25,2.6,13,'x');
           P(enamel,[[-210,259],[-177,256],[-157,280],[-159,301],[-168,329],[-182,315],[-213,296],[-221,280]],342,26,2.35,0,'x');

           P(navy,[[-203,377],[-177,377],[-177,390],[-210,389],[-220,381]],342,34,1.5,13,'x');
           fine(()=>{
             for(let [x,y,z] of [[305,252,-136],[330,284,-140]]){
               D(soft,x,y,z,2.36,4.5,'z',8,12);
               D(dull,x,y,z+2.5,1.45,1.45,'z',6,11)
             }
             for(let [z,y] of [[-189,269],[-169,296]]){
               D(ink,344,y,z,2.86,4,'x',8,12);
               D(steel,346,y,z,1.75,2,'x',6,11)
             }
             for(let [x,y,z] of [[303,299,-227],[319,300,-230],[305,327,-231],[321,332,-236],[311,354,-237]]){
               D(ink,x,y,z,2.3,6,'z',8,12);
               D(steel,x,y,z-2.9,1.52,1.6,'z',6,11)
             }
             for(let [r,z,n,d,c,k] of [[17,-219,16,4,iron,13],[12,-222,16,3,dark,12],[9,-224,12,3,frame,13],[5,-226,8,2,steel,11],[2.8,-227,6,2,ink,12]])D(c,271,267,z,r,d,'z',n,k)
           })
         })
       }
       // Machined rams are built in the extended pose so their cross-sections stay round.
       trueSpan(()=>{
         const side=j>0,
           boot=front?(side?[218,238,125]:[239,241,145]):[318,278,-192],
           heel=front?(side?[205,454,188]:[224,454,188]):[335,458,-231],
           axle=front?[207,226,side?134:157]:[308,269,-196],seat=[c[0],465,c[2]],
           scale=front?1:.83;
         function cylinder(a,b){
           const p=f=>a.map((x,i)=>x+(b[i]-x)*f);
           return (f,t,r,R,col,k,n=14,cap=true)=>sweep(col,p(f),p(t),r*scale,R*scale,n,k,cap)
         }
         const rubber=cylinder(boot,heel);
         sweep(navy,axle,seat,29*scale,20*scale,10,17);
         rubber(0,1,16.7,16,ink,12,12);
         for(let a of [0,.88])rubber(a,a+.118,20,20,iron,13,12);
         fine(()=>{
           for(let n=0;n<14;n++){
             const t=.12+n*.054;
             rubber(t,t+.017,17,19.4,soft,12,10,false);
             rubber(t+.017,t+.041,19.4,17,iron,12,10,false);
           }
           const line=front?(side?[[218,230,154],[213,283,175],[207,339,187],[202,413,212],[200,455,223]]:[[184,235,193],[181,274,213],[179,332,208],[170,424,215],[168,451,222]]):[[276,268,-171],[276,329,-181],[278,361,-187],[284,411,-206],[286,449,-220]];
           hose(ink,line,7,9,0,12);
           for(let i of [0,3]) {
             const cuff=cylinder(line[i],line[i+1]),off=i?.52:.2;
             cuff(off,off+.33,10.2,10.2,frame,13,10);
             cuff(off+.18,off+.29,10.5,10.5,steel,11,10);
           }
           const [x0,y0,z0]=front?[191,side?232.5:229,side?187:222]:[271,267,-123];
           for(let [r,z,d,c,k] of [[24,-9,7,iron,13],[20.5,-4,5,ink,12],[16.5,-1.3,4,joint,13],[9,1.7,3,soft,12],[6,3,2,steel,11],[3.4,4.3,1,ink,12]])
             D(c,x0,y0,z0+z,r,d,'z',r<10?10:18,k);
           for(let t=0;t<6;t++){
             let a=t*tau/6;
             D(dull,x0+12.8*Math.sin(a),y0+12.8*Math.cos(a),z0+1,1.45,2.4,'z',6,11)
           }
         })
       })
     });
     // The sleeve pivots on the upper link. The polished rod follows the foot without changing its length.
     const high=front?(j>0?[192,239,193]:[219,245,205]):[282,267,-130],
          low=front?(j>0?[166,456,228]:[193,456,232]):[311,455,-211];
     const head=mount(knee,'cap pin ',high),heel=mount(knee,'heel pin ',low);
     leg.ram={head,heel,a:head.position.clone(),b:heel.position.clone().sub(ankle.position),axis:heel.position.clone().sub(head.position).normalize()};
     for(let q of [0,1]){
       part(q?heel:head,(q?'chrome shaft ':'ram cap ')+id,j,({sweep,D,fine,trueSpan})=>trueSpan(()=>{
         const point=t=>[high[0]+(low[0]-high[0])*t,high[1]+(low[1]-high[1])*t,high[2]+(low[2]-high[2])*t];
         const k=front?1:.87;
         const run=(u,v,r,h,c,n=14)=>sweep(c===11?steel:c===15?brass:c===12?ink:iron,point(u),point(v),r*k,h*k,n,c);
         if(!q){
           run(-.052,.207,18.4,17.5,13);run(.18,.251,19,18,11);run(.25,.317,17,17,13);
           run(.318,.337,18.5,17,15);run(.336,.357,16.9,15.8,12);
           fine(()=>{
             run(.097,.128,19,18.8,13);run(.155,.167,18.4,18.4,15);
             run(.241,.265,18.2,18,13);run(.298,.316,17.1,17.6,11);
           })
         }else{
           run(.018,.738,12.3,12.3,11,18);run(.472,.805,17.2,17.2,12);
           for(let t of [.499,.654]){
             run(t,t+.112,18.6,18.3,11,18);
             fine(()=>{
               run(t-.014,t+.01,18.4,19.4,13);
               run(t+.108,t+.132,19.1,18.3,13);
               run(t+.011,t+.019,18.95,18.95,15)
             })
           }
           run(.78,.82,19,20,13);run(.817,.974,20.3,21.1,15);run(.974,1.036,22,21,13);
           fine(()=>{
             run(.464,.48,15.3,17.5,13);run(.48,.49,17.6,17.6,15);
             run(.794,.81,20.6,21.4,11);run(.93,.948,21.5,21.5,13)
           })
         }
       }))
     }
     leg.sole=part(ankle,'three toe pad '+id,j,({D,B,P,sweep,solid,fine,L})=>{
       const x=c[0],z=c[2],sc=front?1:.84;
       D(ink,x,347,z,44*sc,26,'y',16);D(iron,x,332,z,33*sc,14,'y',16);
       D(frame,x,325,z,21*sc,9,'y',16);D(brass,x,321,z,17*sc,4,'y',14);
       D(navy,x,333,z,41*sc,11,'y',18,13,42*sc);
       D(soft,x,327,z,35.3*sc,5,'y',18,12);
       fine(()=>{
         D(steel,x,324,z,33.5*sc,2.5,'y',18,11);
         D(iron,x,322,z,31*sc,3,'y',18,13);
         for(let t=0;t<12;t++){
           let a=t*tau/12;
           D(joint,x+28*sc*Math.sin(a),320,z+28*sc*Math.cos(a),2,4,'y',6,11)
         }
       });
       B(dark,x,350,z-end*24,73*sc,33,26*sc,0,3.4);
       if(front){
         B(soft,x,353,z-end*36,58*sc,30,26*sc,0,5);
         B(iron,x,358,z-end*43,48*sc,19,24*sc,0,3.6);
         B(ink,x,363,z-end*51,44*sc,10,16*sc,0,2.1);
       }else{
         for(let k=-1;k<=1;k++){
            let mid=x+35*k,t1=z+45-11*Math.abs(k);
            L(iron,[[333,x+24*k,8,t1-22,z+2],[343,x+29*k,13,t1-6,z+3],[354,mid,16,t1,z+6],[368,mid,17,t1+4,z+7]]);
            B(frame,mid,357,t1-2,29,17,9,0,1);
            B(brass,mid,348,t1-3,15,1.6,5,0,0);
         }
       }
       for(let k of [-1,0,1]){
         const a=k*(front?.91:.98),sn=Math.sin(a)*sc,cs=Math.cos(a)*sc;
         function position(s,t,h){return [x+s*cs+t*sn,h,z+end*(t*cs-s*sn)]}
         function row(y,w,v,u){
           return [[-w+3,u],[w-3,u],[w,u-4],[w,v+3],[w-3,v],[-w+3,v],[-w,v+3],[-w,u-4]].map(([s,t])=>position(s,t,y))
         }
         let len=k?76:80;
         solid([row(333,15,8,len-32),row(346,22,9,len-9),row(360,26,9,len-1),row(368,26,9,len)],ink,12);
         solid([row(324,10,16,33),row(328,17,9,len-28),row(341,21,13,len-18),row(362,24,16,len-13)],navy,13);
         solid([row(334,15,len-28,len-14),row(339,21,len-29,len-7),row(361,25,len-26,len+1),row(364,24,len-25,len+1)],frame,13);
         solid([row(332,13,len-26,len-17),row(335,18,len-28,len-12),row(340,19,len-28,len-9)],soft,12);
         sweep(amber,position(-11,len-10,336),position(11,len-10,336),1.15,1.15,6,6);
         fine(()=>{
           solid([row(342,16,len-13,len-4),row(344,18,len-12,len-2),row(358,21,len-10,len+2),row(361,20,len-9,len+2)],joint,13);
           solid([row(343,13,len-12,len-3),row(345,15,len-11,len-1),row(356,17,len-8,len+3),row(358,16,len-8,len+3)],iron,13);
           solid([row(329,8,30,len-24),row(332,12,26,len-20),row(335,13,27,len-19)],joint,13);
           for(let d of [-1,1]){
             sweep(steel,position(13*d,len-23,337),position(13*d,len-23,332),1.87,1.87,6,11);
             sweep(ink,position(13*d,len-2,355),position(13*d,len+3,355),2.2,2.2,8,12);
             sweep(brass,position(13*d,len+2,355),position(13*d,len+4,355),1.45,1.45,6,15);
             sweep(ink,position(19*d,len-25,350),position(24*d,len-25,350),5,4.5,10,12);
             sweep(dull,position(23*d,len-25,350),position(25*d,len-25,350),3.3,3.3,8,11);
           }
         })
       }
     })
   }
   if(!prepared){
     slReefBevel(T,root);bwTurned(root);
     // Keep the sliding surface out of the permanent occlusion beneath the weather seals.
     for(let [name,g] of cache){
       const rod=name.startsWith('chrome shaft'),calf=name.startsWith('leg casing');
       if(!rod&&!calf)continue;
       const a=g.attributes.igProfile.array,f=g.attributes.igFinish.array;
       for(let i=3;i<a.length;i+=4){
         if(rod&&f[i]===11)a[i]=Math.max(a[i],.92);
         if(calf&&f[i]>=11)a[i]=Math.max(a[i],f[i]===15?.68:f[i]===11?.65:.41)
       }
     }
     prepared=true
   }
   let last=false,unfold=0;
   function lod(d,low){
     const cut=(low?19:31)*(last?.89:1),far=d>cut*cut;
     if(last===far)return;
     last=far;uniforms.uCoarse.value=+far;
     for(let m of adjustable){let hi=cache.get(m.name);m.geometry=far?hi.igDistant:hi}
   }
   const line=new V(),point=new V(),liftDir=new V(),lowerP=new V(),upperQ=new T.Quaternion(),lowerQ=new T.Quaternion();
   function walk(phase,amp,collapse=0){
     // A secondary suspension on the heavy cheek guards lags the support diagonal.
     const touchdown=((phase-pi*.5)%pi+pi)%pi;
     const shock=Math.exp(-4.05*touchdown)*Math.sin(7.1*touchdown);
     const lean=amp*Math.sin(phase-.52),settle=amp*(.52*shock+.12*Math.sin(2*phase-.3));
     for(let a of suspended){
       const skin=a.skin,m=a.piece;
       m.position.y=skin?-.075*settle-a.j*.018*lean:-.032*settle;
       m.position.x=skin?.022*lean:.006*lean;
       m.rotation.z=skin?-.028*lean-a.j*.038*settle:-.0035*lean;
       m.rotation.x=skin?.061*settle:.004*settle;
     }
     // Analytic two-link solution. Each corner locks its own sole orientation to the pier.
     for(let leg of legs){
       let u=leg.u,v=leg.v,f=phase+leg.phase,raise=Math.max(0,Math.cos(f))*amp*.179;
       const squat=collapse*1.24;
       let bounce=Math.abs(Math.sin(phase*2))*amp*.0378;
       leg.base.position.y=(488-(leg.end>0?209:215))*I-squat+bounce;
       line.copy(leg.goal);
       line.x+=leg.j*(.21*collapse+.035*amp*Math.sin(f));
       line.z+=.298*Math.sin(f)*amp;
       line.y+=raise+squat-bounce;
       let d=Math.max(.001,line.length());line.multiplyScalar(1/d);
       let reach=Math.max(Math.abs(u-v)+1e-6,Math.min(d,u+v-1e-6));
       const along=(reach*reach+u*u-v*v)/(2*reach),h=Math.sqrt(Math.max(0,u*u-along*along));
       liftDir.copy(leg.hint).addScaledVector(line,-line.dot(leg.hint)).normalize();
       point.copy(line).multiplyScalar(along).addScaledVector(liftDir,h);
       lowerP.copy(line).multiplyScalar(reach).sub(point);
       upperQ.setFromUnitVectors(leg.upper,point.normalize());
       lowerQ.setFromUnitVectors(leg.lower,lowerP.normalize());
       leg.hip.quaternion.copy(upperQ);
       leg.knee.quaternion.copy(upperQ).invert().multiply(lowerQ);
       leg.ankle.quaternion.copy(lowerQ).invert();
       // Shortened heel pad and delayed shin armour both absorb touchdown energy.
       const air=Math.max(0,Math.cos(f))*amp;
       const land=((f+pi*1.5)%tau+tau)%tau,load=amp*Math.exp(-land*4.3)*Math.sin(land*6.7);
       const crush=.123*load;
       leg.sole.rotation.x=(.113*Math.sin(f)-.015)*air;
       leg.sole.scale.y=1-crush;leg.sole.position.y=-20.55*I*crush;
       leg.shell.rotation.z=leg.j*.018*load;
       leg.shell.position.y=-(4.7*load+.935*amp*Math.sin(f-.567))*I;
       const r=leg.ram;
       r.head.position.copy(r.a).applyQuaternion(upperQ.copy(leg.knee.quaternion).invert());
       r.heel.position.copy(r.b).applyQuaternion(leg.ankle.quaternion).add(leg.ankle.position);
       line.copy(r.heel.position).sub(r.head.position).normalize();
       r.head.quaternion.setFromUnitVectors(r.axis,line);
       r.heel.quaternion.copy(r.head.quaternion)
     }
   }
   function deploy(to,dt,ka,kb){
     unfold+=Math.min(1,dt*6.8)*(to-unfold);
     const v=unfold*unfold*(3-2*unfold);
     for(let a of sleeves){a.visible=v>.022;a.position.z=(53+47*v-6*(a===cBrlA?ka:kb))*I}
     muzzleNode.position.z=(127+47*v-6*Math.max(ka,kb))*I;uniforms.uGlow.value.y=v
   }
   function animate(t,pulse,burst,salvo,power=1){
     uniforms.uAction.value.set(t,pulse,burst,salvo);
     uniforms.uGlow.value.x=power;
     if(!power)deploy(0,1,0,0)
   }
   function show(t,run,ap){
     uniforms.uInspect.value=1;
     let p=1+.06*Math.sin(t*2.25)+.14*ap,kick=ap*Math.pow(Math.max(0,Math.cos(11*t)),5);
     const phase=t*3.32;
     walk(phase,run);
     hull.position.y=1.18+120*I+.0378*run*Math.abs(Math.sin(phase*2));
     hull.rotation.set(.018*run*Math.sin(2*t),.04*Math.sin(2*t)*run,.017*Math.sin(phase)*run);
     shieldR.rotation.z=-.035*Math.sin(phase)*run;shieldL.rotation.z=-shieldR.rotation.z;
     podR.rotation.x=-.215*ap;cannonL.rotation.x=-.07*ap-kick*.045;
     yokeL.rotation.y=.085*Math.sin(t*1.6)*ap;
     deploy(ap,1,kick,ap*Math.pow(Math.max(0,-Math.cos(11*t)),5));
     animate(t,p,kick,ap*(.55+.42*Math.sin(t*5)))
   }
   for(let leg of legs){leg.upper.normalize();leg.lower.normalize()}
   deploy(0,1,0,0);
   return {
      root,hull,lens,emitter,domeCage,legs,shieldL,shieldR,podR,podMuzzle,cannonL,yokeL,cBrlA,cBrlB,muzzleNode,eyeMat,domeMat,ventMat,laserMesh,laserMat,uniforms,show,deploy,lod,walk,animate,setOverdrive,wakePlates
    }
 }
}

