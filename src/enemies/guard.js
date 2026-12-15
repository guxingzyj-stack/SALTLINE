function slPlateKit(T,wet){
 const I=1/390,pi=Math.PI,V=T.Vector3,cache=new Map();
 const enamel=0xc8bdb0, bone=0xe1d8ce, dark=0x1b1819, soft=0x322d2c, shell=0x373e4d, ink=0x121216,
    frame=0x45403e,joint=0x554e49,dull=0x756a61,steel=0xa29890,bright=0xded6cb,rust=0x98542b,or=0xc95b20,warm=0xffb31d;
 const vert=`attribute vec4 igProfile;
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
  faceMap=vec4(0.);flankMap=igProfile;
}
`,frag=slDockSteel+` if(kind<2.){
 bool navy=distance(sw,vec3(55,62,77)/255.)<.015;
 if(abs(z)>41.&&abs(rn.z)>.32&&ax>143.&&ax<265.&&y>=142.&&y<225.&&kind==0.&&sw.r>.43){
   float arm=max(max(148.+.19*(y-143.)-ax,ax-min(261.,218.+.84*(y-143.))),max(144.-y,y-224.));
   if(arm<.5){sw=mix(sw,vec3(.211,.238,.298),cut(arm));navy=true;}
 }
 if(x< -81.&&x> -136.&&y>655.&&y<750.&&z>27.&&rn.z>.28&&sw.r>.58){
    if(ax>94.-.119*(749.-y)&&ax<min(130.,118.+.71*(y-656.))){navy=true;sw=vec3(.207,.237,.296);}
 }
 if(navy&&z>90.&&y>256.&&rn.z>.58){
    stamp=sea(p.xy-vec2(244.,315.),29.,9.,3.9);
    stamp=max(stamp,cut(zero(p.xy-vec2(222.5,391.5),29.,75.,9.15)));
    stamp=max(stamp,cut(max(box(p.xy-vec2(257.76,359.9),vec2(13.98,4.92),1.1),-40.)));
    stamp=max(stamp,cut(max(bar(p.xy,vec2(266.42,363.),vec2(249.84,430.1),4.68),y-429.)));
    if(y>448.)stripe=pair(x+y,744.,790.,14.);
 }else if(navy&&y<229.&&abs(rn.z)>.45){
    stamp=sea(p.xy-vec2(x<0.?-206.:218.,186.5),24.,5.,2.42);
    if(y>194.)stripe=x<0.?pair(x+.8*(y-196.),-181.,-166.,4.45):pair(x+.7*(y-196.),184.,197.,4.);
 }else if(navy&&y>635.&&x<0.&&z>28.)stamp=sea(p.xy-vec2(-105.5,693.),25.,5.,2.44);
 if(z>52.&&ax<122.&&sw.r>.69&&rn.z>.31){
    if(y>151.&&y<192.&&x<0.)stripe=pair(x+y,72.,87.,5.)*cut(abs(y-171.5)-14.5);
    if(x>37.&&y>148.&&y<189.)serial=ig((p.xy-vec2(77.6,170.))/vec2(1.545,1.48),true);
    if(y>88.&&y<115.&&ax<11.){
       float f=y+abs(x)*.426-105.;
       serial=cut(max(abs(x)-8.35,min(abs(abs(f)-3.94),abs(f))-.88));
    }
 }
 if(y>629.&&y<699.&&x>65.&&x<115.&&z>23.&&sw.r>.46)stripe=cut(abs(x+.4*(y-634.)-101.)-5.5);
 if(x< -220.&&x> -267.&&y>349.&&y<408.&&z>2.&&sw.r>.68)stripe=pair(x+.54*(y-366.),-256.,-245.,3.6);
 vec2 q=vec2(ax,y);
 float seam=100.,stud=100.,trail=0.;
 if(rn.z>.29){
   if(ax<118.&&y<290.&&y>145.&&z>56.&&sw.r>.44){
     seam=min(seam,bar(q,vec2(45,150),vec2(28,180),.61));
     seam=min(seam,bar(q,vec2(42,184),vec2(52,212),.34));
     seam=min(seam,bar(q,vec2(52,212),vec2(119,190),.65));
     seam=min(seam,bar(q,vec2(48,149),vec2(101,147),.52));
     seam=min(seam,bar(q,vec2(87,201),vec2(73,263),.53));
     seam=min(seam,bar(q,vec2(51,212),vec2(46,257),.52));
     seam=min(seam,bar(q,vec2(26,259),vec2(17,286),.46));
     stud=min(min(length(q-vec2(51,155)),length(q-vec2(108,187))),min(length(q-vec2(100,153)),length(q-vec2(68,204))));
     stud=min(stud,min(length(q-vec2(89,198)),length(q-vec2(34,180))));
     trail=rustTrail(q,vec2(89,199),-.216,49.)+rustTrail(q,vec2(68,204),-.22,24.)+rustTrail(q,vec2(49,260),-.16,22.);
   }
   if(ax<58.&&y<119.&&y>86.&&z>59.){
     seam=min(seam,bar(q,vec2(32,87),vec2(43,116),.56));
     stud=min(stud,min(length(q-vec2(34,94)),length(q-vec2(39,111))));
   }
   if(y>141.&&y<228.&&z>41.&&ax>145.){
     seam=min(seam,bar(q,vec2(165,144),vec2(219,144),.69));
     seam=min(seam,bar(q,vec2(219,144),vec2(247,179),.62));
     stud=min(stud,min(min(length(q-vec2(165,153)),length(q-vec2(211,149))),min(length(q-vec2(228,161)),length(q-vec2(166,216)))));
     trail=rustTrail(q,vec2(165,154),.21,19.);
   }
   if(y>245.&&y<612.&&x>143.&&z>90.){
    if(navy&&z>112.&&x>164.&&y>246.&&y<606.){
       float leftEdge=min(x-182.,min(.874*(x-212.)+.484*(y-260.),.82*(x-214.)-.535*(y-588.)));
       float rightEdge=min(281.-x,min(.88*(257.-x)+.47*(y-260.),.884*(249.-x)-.48*(y-587.)));
       float ed=min(leftEdge,rightEdge);
       float grit=slGrain2(p.xy*.863);
       float dent=slGrain2(p.xy*vec2(.595,.143));
       float drip=slGrain2(p.xy*vec2(1.533,.062)+vec2(y*.024,0.));
       float paint=smoothstep(.611,.789,dent*.464+grit*.316+drip*.22+.304-.053*abs(ed));
       float rust=smoothstep(.61,.756,dent*.314+grit*.481+drip*.205+.097-.016*abs(ed));
       float scrape=smoothstep(.771,.869,drip*.478+grit*.249+dent*.273);
       float nick=sat(paint+.519*scrape+.59*rust);
       float crease=bar(q,vec2(192.,401.),vec2(227.,366.),.21);
       crease=min(crease,bar(q,vec2(185.,424.),vec2(210.,399.),.18));
       crease=min(crease,bar(q,vec2(189.,424.),vec2(199.,413.),.33));
       crease=min(crease,bar(q,vec2(276.,447.),vec2(265.,430.),.33));
       nick+=.74*cut(crease)*(grit*.8+.2);
       stamp*=1.-sat(nick*1.29);
       stripe*=1.-sat(nick*1.2);
       sw=mix(sw,vec3(.456,.235,.085),sat(.84*nick+.33*rust));
       sw=mix(sw,vec3(.684,.577,.435),sat(nick*grit));
       splitLine=max(splitLine,sat(nick));
       sw*=1.+.119*(grit-.5)+.061*(drip-.5);
    }
   }
   if(y>410.&&y<509.&&ax<134.&&z>35.){
     stud=min(stud,min(min(length(q-vec2(65,430)),length(q-vec2(77,454))),min(length(q-vec2(101,440)),length(q-vec2(114,418)))));
     seam=min(seam,bar(q,vec2(60,424),vec2(100,410),.52));
     seam=min(seam,bar(q,vec2(100,410),vec2(106,449),.60));
     seam=min(seam,bar(q,vec2(106,449),vec2(63,462),.62));
     seam=min(seam,bar(q,vec2(63,462),vec2(60,424),.56));
     trail=rustTrail(q,vec2(77,454),.13,28.);
   }
   if(y>626.&&y<750.&&ax<151.&&z>23.){
     seam=min(seam,bar(q,vec2(86,652),vec2(122,652),.7));
     seam=min(seam,bar(q,vec2(90,656),vec2(96,747),.55));
     seam=min(seam,bar(q,vec2(125,652),vec2(126,747),.59));
     stud=min(stud,min(min(length(q-vec2(93,660)),length(q-vec2(119,660))),min(length(q-vec2(100,738)),length(q-vec2(122,740)))));
   }
 }
 if(y>199.&&y<253.&&z>51.&&ax>60.&&ax<95.&&sw.r>.46)trail+=.76*rustTrail(q,vec2(91,201),-.25,44.);
 if(y>346.&&y<457.&&ax<111.&&z>25.&&sw.r<.45&&ax>40.){
   float rib=abs(sin((ax-39.)*.298)); sw*=.757+.344*pow(rib,2.);
   sw+=vec3(.144,.128,.113)*exp(-.042*abs(y-362.))*smoothstep(.3,.5,rib);
 }
 if(y>286.&&y<351.&&ax<61.&&z>27.&&sw.r<.45)sw*=.874+.46*pow(abs(sin(y*.192)),3.);
 if(y>140.&&y<227.&&ax>148.&&navy){
    sw=mix(sw,vec3(.205,.237,.298),.55);
    stamp=sea(p.xy-vec2(x<0.?-206.:218.,186.5),26.,5.32,2.65);
 }
 if(z>94.&&y>249.)stamp*=.919;
 if(y>820.&&y<864.&&z>57.&&ax>71.&&ax<177.){
   vec2 shoe=vec2(abs(ax-122.)-26.,y);
   float cap=box(shoe-vec2(0.,847.),vec2(20.,14.),3.);
   sw=mix(sw,vec3(.747,.684,.617),cut(cap));
   stud=min(stud,length(vec2(abs(shoe.x)-14.,shoe.y-857.)));
 }
 if(y>810.&&y<850.&&z>31.&&abs(ax-119.)<41.&&sw.r<.4)sw=mix(sw,vec3(.68,.627,.561),cut(abs(y-827.)-5.6));
 if(y>140.&&y<226.&&z>47.&&navy&&ax>151.){
    float l=mod(ax+8.,30.);
    stud=min(stud,length(vec2(l-15.,y-150.)));
 }
 if(z>54.&&ax<136.&&ax>56.&&y>377.&&y<544.&&sw.r>.61){
    float s=abs(ax-(87.+.1*(y-435.)));
    sw*=1.04-.147*smoothstep(15.,36.,s);
 }
 if(z>27.&&ax>53.&&ax<129.&&y>531.&&y<611.&&sw.r>.5){
    seam=min(seam,bar(q,vec2(71.,565.),vec2(121.,565.),.45));
    seam=min(seam,bar(q,vec2(79.,568.),vec2(87.,607.),.63));
    stud=min(stud,min(length(q-vec2(77.,566.)),length(q-vec2(114.,566.))));
 }
 if(y>110.&&y<160.&&abs(x)<75.&&z>58.&&sw.r<.44)sw*=.759;
 sw=dock(sw,seam,stud,trail);
 }
 if(kind<2.||kind>8.)outC=bwFinish(sw,uv,stamp,stripe,serial,kind,n,v,facet,fp);
 if(x<0.&&z>67.&&ax>173.&&ax<236.&&y>365.&&y<447.){
    float k=length(vec2(.654*(ax-206.),y-414.));
    outC+=vec3(.181,.057,.006)*exp(-.129*k)*uAction.w;
 }
 float power=uAction.w;
 vec2 center=p.xy-vec2(0.,222.);
 float R=length(center);
 vec3 amber=vec3(1.,.337,.009);
 if(kind>=2.&&kind<=6.){
    float kick=uAction.z;
    if(kind==2.){
       float eye=exp(-.68*abs(y-126.5));
       float slit=pow(sat(1.-ax/38.),.37);
       outC=vec3(1.,.276,.006)*(.23+.46*slit+1.26*eye)+vec3(.72,.41,.032)*eye;
       outC*=.91+.09*step(.045,fract(x*.29));
    }else if(kind==3.){
       vec2 shift=vec2(-localSight.x,localSight.y)*2.2;
       vec2 h=honey((center+shift)/4.73);
       float cell=smoothstep(.355,.492,h.x);
       float heat=.057+.235*h.y+.323*cell+.212*pow(sat(R*.03846),3.);
       float shade=smoothstep(-21.,19.,center.y);
       outC=mix(vec3(.314,.067,.002),vec3(1.08,.277,.006),shade)*heat*1.48;
       outC+=vec3(1.05,.53,.009)*pow(sat(R/27.),6.)*.636;
       outC+=vec3(.52,.185,.002)*exp(-.052*length(center-vec2(-6.,8.)));
       outC+=bwSky(reflect(-v,normalize(vec3(center.x,-center.y,168.))),.07)*.023;
    }else if(kind==4.){
       float line=exp(-.81*abs(R-28.9));
       outC=vec3(1.,.376,.014)*(.41+1.26*line)+vec3(1.,.447,.041)*line;
       outC*=1.-.29*smoothstep(30.,32.,R);
    }else if(kind==5.)outC=amber*(.793+.51*kick+.42*pow(sat(rn.z),4.));
    else outC=amber*(1.37+2.1*kick);
    float cur=kind==2.?uGlow.z:(kind==3.||kind==4.?uGlow.y:1.);
    outC*=mix(.23,1.,cur)*uGlow.x;
    outC.g*=1.-.28*uAction.y;
    outC+=amber*(uAction.y*.112+(1.-uInspect)*.382)*cur;
    outC=mix(vec3(.011,.008,.005),outC,power);
 }else{
    if(z>111.&&R<44.)outC+=amber*.21*exp(-.46*abs(R-31.))*(z>129.?.08:1.)*power;
    if(z>67.&&abs(y-126.)<19.)outC+=amber*.25*exp(-.235*length(vec2(max(0.,ax-31.),y-126.)))*power;
    outC=slFieldSurface(wakeChar(outC,cameraPosition-sceneView,bindPoint/390.),n,v,power);
 }
 gl_FragColor=vec4(max(outC,vec3(0.)),1.);
 #include <colorspace_fragment>
}
`;
 let prepared=false;
 return function guard(){
   const uniforms={...wakeUniforms(T),uCoarse:{value:0},uWet:wet,
     uAction:{value:new T.Vector4(0,0,0,1)},uSun:{value:Z0.dir},uSunTint:{value:Z0.color},
     uInspect:{value:0},uGlow:{value:new V(1,1,1)}};
   const mat=new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:frag,toneMapped:false});
   mat.name='IG-07 / reclaimed dock enamel';
   function hinge(parent,name,x,y,z){
     const p=parent?.userData.origin||[0,893,0],a=new T.Group();
     a.position.set((x-p[0])*I,(p[1]-y)*I,(z-p[2])*I);a.name=name;a.userData.origin=[x,y,z];
     if(parent)parent.add(a);return a
   }
   const root=hinge(null,'IG-07',0,893,0),pelvis=hinge(root,'pelvis',0,381,0),torso=hinge(pelvis,'thorax',0,330,0);
   const head=hinge(torso,'recessed helmet',0,131,20),coreRing=hinge(torso,'honeycomb',0,222,119);
   const adjustable=[];
   function part(parent,name,sg,draw){
     if(!cache.has(name)){
       const origin=parent.userData.origin,raw=[],reg=[],nor=[],finish=[],coarse=[];
       const U=new V(),W=new V(),N=new V(),eps=1e-8;
       let keep=true;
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
           let xx=sg*q[0],yy=q[1],zz=q[2];
           if(name==='shield'){
             const end=Math.min(1,Math.max(0,(yy-527)/80));
             zz=78+(zz-78)*.522-23*end;
           }
           if(name.startsWith('pauldron')&&yy<180&&q[0]>226)xx=sg*(q[0]-Math.max(0,176-yy)*Math.min(1,(q[0]-226)/35)*.457);
           if(name.startsWith('split heel')&&zz<0&&yy>804){
             const margin=Math.min(1,Math.max(0,(843-yy)*.031));
             const wid=Math.min(1,Math.max(0,(yy-841)/39));
             xx=sg*(121+(q[0]-121)*(1-.329*margin+.115*wid));
           }
           reg.push(xx,yy,zz);raw.push((xx-origin[0])*I,(origin[1]-yy)*I,(zz-origin[2])*I);
           const nn=q.lathe||N;nor.push(sg*nn.x,nn.y,nn.z);finish.push((col>>16)/255,((col>>8)&255)/255,(col&255)/255,k)
         }
       }
       function center(ps){let x=0,y=0,z=0;for(let p of ps){x+=p[0];y+=p[1];z+=p[2]}return [x/ps.length,y/ps.length,z/ps.length]}
       function solid(rows,co,k=0){
         const mid=center(rows.flat()),ns=rows[0].length;
         for(let n=0;n<rows.length;n++){
           let a=rows[n],b=rows[n+1];
           if(n===0||!b){let m=center(a);for(let i=0;i<ns;i++)tri(m,a[i],a[(i+1)%ns],co,k,mid)}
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
         solid([ring(a,r),ring(b,R)],co,k)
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
       const steelColors=[0xa3988d,0x14161b,0x39383c,0xd9cec1,0xb28347,0xe06929,0x283346];
       function spindle(a,b,rows,n=12){
         const axis=new V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),size=axis.length();
         axis.normalize();
         const u=new V().crossVectors(axis,Math.abs(axis.y)<.85?new V(0,1,0):new V(1,0,0)).normalize(),
               v=new V().crossVectors(axis,u).normalize();
         const basis=Array.from({length:n},(_,i)=>{
           const t=(i+.5)*2*pi/n;
           return u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t));
         });
         let prev;
         for(let i=0;i<rows.length;i++){
           let [d,r,k]=rows[i];
           const ring=basis.map(w=>[a[0]+axis.x*size*d+w.x*r,a[1]+axis.y*size*d+w.y*r,a[2]+axis.z*size*d+w.z*r]);
           if(prev){
             let [last,old,kind=13,col=steelColors[kind-11]]=rows[i-1];
             let dt=(d-last)*size,dr=r-old;
             for(let j=0;j<n;j++){
                const norm=basis[j].clone().multiplyScalar(dt).addScaledVector(axis,-dr).normalize();
                norm.y*=-1;ring[j].lathe=prev[j].lathe=norm;
             }
             for(let j=0;j<n;j++){
               const h=(j+1)%n,w=ring[j],g=w.lathe;
               let ref=[w[0]-g.x,w[1]+g.y,w[2]-g.z];
               tri(prev[j],w,ring[h],col,kind,ref);tri(prev[j],ring[h],prev[h],col,kind,ref)
             }
           }
           prev=ring
         }
       }
       function plug(x,y,z,r=2.8,ax='z'){
         D(0x17171a,x,y,z,r,2.6,ax,10,12);
         D(0x9d9385,x+(ax==='x'?1.44:0),y,z+(ax==='z'?1.44:0),r*.71,1.52,ax,6,11);
         D(0x121315,x+(ax==='x'?2.18:0),y,z+(ax==='z'?2.18:0),r*.35,.55,ax,6,12)
       }
       draw({B,P,L,D,sweep,hose,fine,bolt,spindle,plug});
       const g=new T.BufferGeometry();
       for(let [a,arr,n] of [['position',raw,3],['normal',nor,3],['igBind',reg,3],['igFinish',finish,4]])g.setAttribute(a,new T.Float32BufferAttribute(arr,n));
       g.computeBoundingSphere();g.name=name;
       if(coarse.length&&coarse.length<.99*raw.length/3){
         let lo=new T.BufferGeometry();
         for(let a in g.attributes)lo.setAttribute(a,g.attributes[a]);lo.setIndex(coarse);lo.boundingSphere=g.boundingSphere;g.igDistant=lo
       }
       cache.set(name,g)
     }
     let geo=cache.get(name),piece=new T.Mesh(geo,mat);piece.castShadow=piece.receiveShadow=true;piece.name=name;
     parent.add(piece);if(geo.igDistant)adjustable.push(piece);return piece
   }
   part(torso,'keel & spine',1,({B,P,L,D,bolt,sweep,hose,fine})=>{
     L(dark,[[134,0,71,64,-67],[176,0,123,85,-86],[225,0,112,86,-77],[284,0,79,57,-66],[316,0,54,39,-49]]);
     for(let i=0;i<4;i++){
       let y=302+i*16,w=31-Math.abs(i-2)*2;
       L(soft,[[y,0,w-4,34,-42],[y+5,0,w,43,-49],[y+14,0,w,42,-47],[y+16,0,w-6,34,-44]]);
       P(ink,[[-w,y+14],[-w+6,y+10],[w-6,y+10],[w,y+14],[w-3,y+16],[-w+3,y+16]],44,6,.4)
     }
     B(frame,0,207,-67,41,130,52,0,4);
     for(let i=0;i<5;i++)B(i%2?frame:dull,0,176+i*31,[-93,-96,-85,-64,-47][i],32,26,8,0,1.6);
     B(ink,0,163,65,72,23,44,0,4);
     B(enamel,0,163,89,58,14,24,0,2);
     P(enamel,[[-62,244,91],[-38,250,108],[-24,268,99],[24,268,99],[38,250,108],[62,244,91],[30,292,80],[-30,292,80]],0,34,2.5);
     P(enamel,[[-35,258,108],[0,266,104],[35,258,108],[28,291,81],[-28,291,81]],0,18,1.4);
     B(frame,0,125,-70,34,83,35,0,2.3);
     B(frame,21,125,-80,29,16,14,13,1.4);D(dull,30,93,-83,2.1,76,'y',8);D(ink,30,62,-83,1.3,17,'y',8);
     D(soft,56,69,-48,5.9,88,'y',12);D(dull,56,26,-48,6.2,9,'y',12);
     D(ink,56,85,-48,7.3,30,'y',10);
     fine(()=>{D(steel,56,22,-48,4.8,3,'y',10,0,6.1);for(let h of [37,41,70,93])D(dull,56,h,-48,6.4,1.9,'y',10)})
   });
   for(let j of [-1,1]){
     part(torso,'breastplate '+j,j,({spindle,plug,B,P,L,D,bolt,hose,sweep,fine})=>{
       // The chamfered breast has a genuinely recessed center and folded, tapering wings.
       P(enamel,[[0,163,92],[28,163,92],[46,144,80],[103,146,66],[115,155,59],[117,191,77],[54,213,119],[31,185,114],[0,172,108]],0,46,1.4);
       P(bone,[[39,150,93],[100,146,75],[113,154,71],[117,191,84],[53,213,120],[28,179,114]],0,28,1.75);
       P(enamel,[[54,212,119],[117,191,84],[104,226,61],[74,265,49],[45,270,83],[34,257,107]],0,35,1.4);
       P(enamel,[[31,248,114],[55,229,119],[48,262,94],[31,286,83],[19,272,106]],0,18,1.4);
       P(steel,[[91,204,87],[101,198,84],[92,236,70],[74,264,49],[68,264,61]],0,10,1.2);
       P(dull,[[83,151,69],[90,135,44],[104,135,32],[114,152,27],[112,170,34]],0,34,1.5);
       P(frame,[[102,156],[115,146],[140,151],[145,203],[129,229],[104,229]],35,62,2.8);
       D(ink,136,185,44,20,20,'z',18); D(joint,136,185,55,14,8,'z',16);
       D(steel,136,185,59,8,4,'z',12);D(soft,136,185,62,5,3,'z',8);
       D(dark,121,184,0,36,77,'x',16);D(dull,147,184,0,29,12,'x',20);
       L(joint,[[225,100,7,23,-16],[244,103,18,46,-45],[258,101,19,45,-48],[281,92,12,37,-39],[288,85,6,33,-21]]);
       P(soft,[[-47,242],[-16,228],[9,242],[24,263],[8,273],[-31,266]],120,15,2,0,'x');
       for(let h of [-14,8])D(dull,120,249,h,4,4,'x',10);
       D(ink,122,249,-14,2,5,'x',8);
       P(steel,[[83,262],[111,231],[118,239],[111,263],[91,284],[78,282]],49,19,1.7);
       P(dull,[[35,323],[56,302],[67,308],[54,338],[33,353]],55,41,1.7);
       sweep(soft,[91,268,6],[40,325,3],13,8);sweep(steel,[79,274,22],[47,307,23],4,4);
       hose(ink,[[44,331,-23],[72,287,-56],[113,242,-28],[107,178,-53]],5,8);
       fine(()=>{for(let p of [[100,154,78],[108,187,86],[50,155,94],[101,258,49],[83,276,49],[44,332,56]])bolt(...p,1.7);});
       // Paired heat exchangers and ribbed return lines on the back.
       L(frame,[[64,91,24,-29,-62],[72,91,35,-22,-78],[83,91,40,-24,-84],[148,91,39,-24,-85],[166,85,36,-35,-81],[181,85,31,-37,-77]]);
       B(dull,91,111,-78,78,90,17,0,4);B(ink,91,112,-87,63,74,9,0,2);
       B(soft,91,102,-25,65,57,19,0,4);B(ink,91,98,-14,53,46,9,0,1.8);
       fine(()=>{
         for(let i=0;i<16;i++)B(frame,91,79+4.4*i,-92,60,1.9,4,0,0);
         for(let i=0;i<11;i++)B(frame,91,76+i*4,-8,53,1.7,4,0,0);
         for(let k of [-1,1]){B(steel,91+k*35,110,-86,5,72,5);B(steel,91+k*33,101,-24,6,61,8)}
         B(dull,91,66,-48,51,6,32,0,1.8)
       });
       B(dark,82,185,-72,51,57,48,0,4);B(dull,82,184,-95,32,22,18);
       B(warm,82,184,-105,19,10,5,5,.5);
       P(steel,[[48,218,-100],[109,212,-99],[106,237,-89],[89,260,-77],[62,257,-81],[47,236,-95]],-93,-23,2);
       hose(ink,[[111,84,-70],[132,90,-91],[146,114,-102],[144,152,-98],[127,179,-85],[102,182,-94]],9.7,24,1);
       hose(dark,[[92,139,3],[96,118,15],[115,120,40],[109,150,43]],6.6,13,1);
       hose(soft,[[71,166,-86],[75,211,-79],[110,204,-58],[126,176,-26]],7,12);
     })
   }
   part(head,'visor housing',1,({spindle,plug,P,B,L,D,bolt,fine})=>{
     D(ink,0,146,19,41,36,'y',18);
     L(soft,[[92,0,36,71,-31],[108,0,69,86,-49],[131,0,66,81,-48],[151,0,44,59,-32]]);
     L(enamel,[[86,0,37,61,-32],[92,0,54,72,-44],[104,0,70,85,-49],[119,0,79,96,-43]]);
     P(bone,[[-41,87,68],[39,87,68],[53,111,93],[42,116,96],[-39,116,96],[-57,108,90]],0,17,1.25);
     P(ink,[[-45,115,91],[45,115,91],[37,137,84],[26,149,75],[-26,149,75],[-37,137,84]],0,20,1);
     fine(()=>{
       P(0x282933,[[-46,116,97],[46,116,97],[41,122,96],[-41,122,96]],0,8,.62,13);
       P(0x403d3d,[[-33,132,93],[32,132,93],[27,137,88],[-26,137,88]],0,5,.53,13);
       for(let j of [-1,1]){
         B(0x3b3c41,j*33.1,134,87.4,3.3,12,6.1,13,.58);
         plug(j*57,135,98,3.55)
       }
     });
     P(warm,[[-36,123,94],[35,123,94],[30,130,93],[-31,130,93]],0,5,.65,2);
     for(let j of [-1,1]){
       B(frame,j*57,135,63,29,25,47,0,2);
       D(dark,j*57,135,85,12,13,'z',16);D(dull,j*57,135,92,8.7,5,'z',16);
       D(ink,j*57,135,95,6,4,'z',12);D(joint,j*57,135,97,3,2,'z',10);
       P(enamel,[[j*41,87,66],[j*64,96,50],[j*78,119,41],[j*60,114,77],[j*38,112,93]],0,28,1);
       fine(()=>{bolt(j*34,94,77,1.6);bolt(j*42,110,92,1.3)})
     }
   });
   part(coreRing,'amber cell',1,({spindle,plug,D,B,bolt,fine})=>{
     D(0x292527,0,222,94,53.5,36,'z',40,13);
     D(ink,0,222,114.5,46.8,10,'z',40,12);
     D(dull,0,222,118,42,7,'z',40,13);
     D(ink,0,222,121,38,4,'z',40,12);
     D(warm,0,222,124,32,4,'z',48,4);D(0xa86110,0,222,126,26.5,2,'z',48,3);
     fine(()=>{
       spindle([0,222,110],[0,222,134],[[0,51,13],[.18,51,13],[.38,47,11],[.38,45.8,12],[.49,45.8,13],[.58,44,13],[.58,40.3,12],[.47,39,12],[.47,38.4,11],[.79,38.4,11],[.83,37.1,13],[.83,34.6,15],[.79,33.3,15],[.61,32.6,12],[.58,31.3]],40)
     });
     for(let j of [-1,1]){
       B(0x3b3838,0,222+j*39,128,15,27,17,13,1.9);
       B(0x3b3838,j*40,222,128,28,15,17,13,1.8);
       fine(()=>{
         for(let t of [[0,222+j*39,136.6],[42*j,222,136.6]])plug(...t,3.7);
         for(let d of [-1,1]){
           B(0x756554,j*31,222+d*6,136,5.3,1.55,2,15,.2);
           B(0x756554,d*6,222+j*30,136,1.55,5.3,2,15,.2);
           plug(31.1*j,222+31.1*d,122,2.45)
         }
       })
     }
   });
   part(pelvis,'pelvic yoke',1,({spindle,plug,P,B,L,D,sweep,fine,bolt})=>{
     D(dark,0,382,0,50,156,'x',18);
     for(let j of [-1,1]){
       fine(()=>{
         spindle([38*j,381,0],[92*j,381,0],[[0,45,12],[.10,46,13],[.12,49,13],[.23,49,11],[.26,47,12],[.37,46,13],[.40,49,13],[.57,49,11],[.60,47,12],[.7,47,13],[.72,50,13],[.81,50,11],[.845,48,13],[1,45]],18)
       });
       D(frame,67*j,381,0,46,38,'x',20,13);D(joint,78*j,381,0,48,10,'x',24);D(ink,60*j,381,0,47,8,'x',24);
       D(dull,47*j,381,0,38,8,'x',18);
       P(frame,[[j*31,355],[j*48,330],[j*83,333],[j*107,346],[j*132,389],[j*127,405],[j*92,358],[j*62,348]],24,49,2);
       P(steel,[[j*37,364],[j*50,347],[j*76,344],[j*56,358],[j*38,383]],39,59,1);
       P(dull,[[j*104,352],[j*116,356],[j*137,396],[j*132,409],[j*111,378]],22,51,2);
     }
     L(frame,[[346,0,25,35,-39],[358,0,49,49,-55],[389,0,44,61,-60],[441,0,26,51,-47],[458,0,15,33,-19]]);
     P(enamel,[[-50,354,55],[-35,360,61],[-26,356,66],[26,356,66],[39,360,61],[52,352,55],[41,391,56],[18,410,73],[-16,410,73],[-40,391,56]],0,28,1.8);
     L(enamel,[[374,0,28,72,28],[394,0,35,74,34],[445,0,18,49,25],[452,0,15,39,21]]);
     B(ink,0,371,73,30,8,4,0,.4);B(steel,0,387,74,35,19,4,0,1.2);
     P(enamel,[[-46,344],[-26,337],[26,337],[46,344],[35,384],[15,406],[-16,406],[-35,384]],-65,-24,2);
     fine(()=>{bolt(-17,381,77,2);bolt(17,381,77,2);bolt(0,441,51,2)})
   });
   // Each rigid sleeve pivots on the upper socket, while its polished rod
   // slides into the bore from a second socket fixed to the moving link.
   const wakeRams=[],wakePlates=[],toward=new V(),travel=new V();
   function ram(a,b,j,p,q,arm){
     const label=(arm?'elbow':'knee')+' jack '+j;
     const local=(bone,x)=>{
       const t=bone.userData.origin;
       return new V(x[0]*j-t[0],t[1]-x[1],x[2]-t[2]).multiplyScalar(I)
     };
     const head=local(a,p),eye=local(b,q),end=local(a,q),axis=end.clone().sub(head).normalize();
     const parts=[0,1].map(which=>part(a,label+(which?' rod':' sleeve'),j,({sweep,spindle,fine,D})=>{
       for(let dx of arm?[-20,20]:[0]){
         const A=[p[0]+dx,p[1],p[2]],B=[q[0]+dx,q[1],q[2]];
         const at=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t];
         const lip=arm?.493:.467,scale=arm?1:.78;
         if(which){
           spindle(A,B,[[arm?.313:.46,9.55*scale,11],[1,9.55*scale]],12);
           fine(()=>{
             spindle(A,B,[[.8,9.58,13],[.812,11,12],[.847,11,13],[.856,12.4,13],[.921,12.4,15],[.937,12.5,13],[1,12.2]].map(([t,r,k])=>[t,r*scale,k]),12);
             D(frame,...B,12*scale,25*scale,'x',14,13);
             D(steel,B[0]+13*scale,B[1],B[2],8*scale,3*scale,'x',12,11)
           });
         }else{
           sweep(soft,A,at(lip),13.6*scale,13.6*scale,10,13);
           fine(()=>{
             spindle(A,B,[[0,15.7,12],[.106,15.7,13],[.162,15,11],[.18,14,11],[lip-.112,14,13],[lip-.102,15,13],[lip-.064,15,15],[lip-.031,15,13],[lip-.017,14.9,12],[lip+.013,14.9,12],[lip+.013,10.2]].map(([t,r,k])=>[t,r*scale,k]),14)
           })
         }
       }
     }));
     wakeRams.push({b,head,eye,end,axis,jacket:parts[0],rod:parts[1]})
   }
   function cycleRams(){
     for(const u of wakeRams){
       travel.copy(u.eye).applyQuaternion(u.b.quaternion).add(u.b.position);
       toward.copy(travel).sub(u.head).normalize();
       let turn=u.jacket.quaternion.setFromUnitVectors(u.axis,toward);
       u.rod.quaternion.copy(turn);
       u.jacket.position.copy(u.head).applyQuaternion(turn).negate().add(u.head);
       u.rod.position.copy(u.end).applyQuaternion(turn).negate().add(travel)
     }
   }
   function leg(j){
     let hip=hinge(pelvis,'femur '+j,69*j,381,0),knee=hinge(hip,'knee '+j,96*j,564,1),ankle=hinge(knee,'foot '+j,114*j,781,-22);
     part(hip,'thigh '+j,j,({spindle,plug,D,B,P,L,sweep,hose,bolt,fine})=>{
       D(dark,84,394,0,42,41,'x',16);D(joint,102,390,0,30,18,'x',18);
       sweep(dark,[71,398,0],[97,567,0],38,26,12);
       L(soft,[[407,80,36,36,-30],[446,88,40,49,-42],[512,93,24,27,-26],[546,96,23,23,-23]]);
       L(enamel,[[389,96,17,34,-20],[413,83,39,48,-41],[462,85,48,55,-49],[495,90,39,46,-37],[524,96,31,36,-33],[536,96,21,32,-31]]);
       P(enamel,[[39,427,42],[102,406,48],[130,436,33],[116,503,42],[63,511,47],[43,484,43]],0,30,1.65);
       P(bone,[[58,425,54],[99,410,53],[103,448,60],[65,459,58]],0,8,1.1);
       P(steel,[[88,403],[105,371],[120,404],[139,450],[129,497],[114,475],[115,428]],21,46,1.9);
       P(dull,[[-37,399],[16,388],[47,418],[51,460],[38,483],[5,494],[-31,465]],125,15,1.7,0,'x');
       P(enamel,[[49,417],[80,403],[118,416],[120,467],[94,478],[68,476]],-49,-24,2);
       P(dull,[[-68,378],[-46,342],[-27,360],[-26,416],[-45,451],[-67,412]],101,39,2,0,'x');
       B(soft,96,510,37,29,41,13,0,2);B(enamel,96,497,48,20,17,11);
       B(ink,95,526,36,23,32,13);B(frame,96,526,44,19,15,9);
       B(frame,96,524,-26,30,55,17,13);
       B(soft,126,464,-42,21,25,31,13,3);
       fine(()=>{
         D(ink,132,466,-45,15,26,'x',12,12);D(steel,145,466,-45,9,5,'x',10,11);
         D(ink,148,466,-45,5,2,'x',6,12)
       });
       fine(()=>{
         P(0xb9ad9e,[[-9,395],[16,398],[45,421],[44,451],[29,466],[-11,459],[-26,430]],140,14,2.1,14,'x');
         for(let y of [416,450])plug(140,y,4,3.7,'x');
         P(0xc9baab,[[111,447,52],[126,437,39],[121,485,45],[108,494,51]],0,14,1.48,14);
         B(ink,95,515,64,27,14,10,12,1.5);
         B(0x514d4c,95,514,70,21,7,4,13,1.);
         for(let x of [84,108])D(0x474142,x,510,44,4,36,'y',8,13)
       });
       L(soft,[[496,95,20,66,-42],[506,95,23,74,-39],[523,96,18,64,-33],[537,96,12,51,-30]]);
       fine(()=>{
         for(let h of [0,1]){sweep(steel,[75+h*29,478,-44],[82+h*27,535,-35],4.3);sweep(ink,[75+h*29,475,-44],[79+h*28,504,-41],6)}
         for(let [x,y,z] of [[64,430,56],[77,452,58],[103,438,59],[115,418,47],[109,484,51],[76,488,49],[110,515,38]])bolt(x,y,z,1.8);
         hose(ink,[[52,394,-22],[48,431,-25],[68,485,-28],[74,519,-21]],4,9)
       })
     });
     part(knee,'crus '+j,j,({spindle,plug,B,P,L,D,sweep,hose,bolt,fine})=>{
       D(ink,96,564,1,41,83,'x',24,12);
       D(frame,96,564,1,36,94,'x',24,13);
       D(joint,96,564,1,30,98,'x',24,13);
       D(soft,96,564,1,26,102,'x',20,12);
       D(steel,96,564,1,23,104,'x',20,11);
       D(frame,96,564,1,21,106,'x',20,13);
       for(let d of [-1,1]){
         const mx=96+29*d;
         D(0x333438,mx,564,1,42,5,'x',24,13);
         fine(()=>{
            spindle([mx,564,1],[96+58*d,564,1],[[0,42,13],[.18,42,11],[.23,40,12],[.27,40,13],[.39,39.6,13],[.5,36,12],[.61,36,11],[.64,34,13],[.665,30,13],[.76,29,11],[.76,25,12],[.8,25,13],[.855,23,13],[.88,13,13],[.96,10,11],[1,9,13],[1,.1]],18);
            D(ink,96+58*d,564,1,5.7,1,'x',8,12);
            for(let i=0;i<6;i++){
               let a=i*Math.PI/3;
               D(0x191a1d,96+48*d,564+18*Math.cos(a),1+18*Math.sin(a),2.7,3,'x',6,12)
            }
         })
       }
       sweep(soft,[96,564,1],[114,763,-20],25,17,10);
       B(ink,100,601,25,45,67,32,0,3.5);
       L(enamel,[[531,96,17,43,13],[539,96,25,55,8],[563,96,35,68,7],[574,96,32,69,3],[594,96,20,58,15],[612,96,15,49,17]]);
       P(enamel,[[31,537],[54,532],[68,559],[56,594],[44,609],[31,595],[16,565]],124,12,1,0,'x');
       P(dull,[[18,532],[34,534],[43,568],[31,597],[9,604],[-2,581]],124,8,1,0,'x');
       B(frame,101,621,7,53,34,51,13,4);
       D(soft,132,650,-46,13,29,'x',12,13);
       fine(()=>{D(dull,147,650,-46,9.6,4,'x',12,11);D(ink,150,650,-46,4.8,3,'x',6,12)});
       fine(()=>{
         P(0xd3c7b8,[[73,538,60],[112,539,60],[126,562,71],[121,573,73],[73,573,73],[66,559,70]],0,14,1.65,14);
         P(0xc5b8aa,[[75,575,72],[121,575,72],[114,594,64],[102,604,57],[85,600,57]],0,12,1.8,14);
         for(let x of [78,113])plug(x,565,72,2.6);
         for(let y of [608,614,620])B(0x363638,101,y,44,31,3.4,9,13,.53)
       });
       L(enamel,[[615,103,25,23,-21],[626,104,42,43,-46],[644,105,51,57,-55],[663,106,49,54,-54],[680,108,36,43,-26],[696,109,24,38,-21],[744,114,17,25,-17]]);
       P(enamel,[[64,632,35],[82,618,51],[89,632,56],[124,632,56],[135,611,43],[151,647,35],[131,681,43],[123,739,32],[95,747,29],[91,687,41]],0,15,1.6);
       P(j<0?shell:enamel,[[91,656,59],[117,656,59],[131,675,50],[130,747,32],[94,749,32],[84,679,51]],0,12,1.3);
       P(enamel,[[122,611,38],[142,616,29],[155,652,15],[145,673,33],[128,669,43]],0,28,1.4);
       P(enamel,[[-49,634],[-3,604],[22,621],[21,638],[47,646],[42,681],[23,688],[5,675],[-20,677],[-54,662]],142,16,1.8,0,'x');
       for(let d of [-1,1]){
         const a=[105+34*d,651,-22],b=[114+30*d,768,-32];
         sweep(0xa19891,a,b,6.5,6.5,12,11);
         sweep(0x252429,[104+29*d,658,-48],[114+22*d,767,-48],6.4,6.7,10,13);
         fine(()=>{
           spindle(a,b,[[0,10,12],[.21,10,13],[.24,10.7,15],[.26,10.7,13],[.30,10,12],[.33,9,11],[.34,7.3,11],[.79,7.3,12],[.81,9,13],[.87,9,11],[.88,10,13],[1,10]],12);
           spindle([104+29*d,658,-48],[114+22*d,770,-48],[[0,8,13],[.33,8,11],[.35,7,11],[.84,7,12],[.85,9,13],[1,9]],10)
         })
       }
       L(enamel,[[746,114,19,31,-13],[763,114,28,42,-35],[786,115,36,47,-32],[812,116,31,32,-6]]);
       P(steel,[[80,777,24],[88,764,37],[130,760,40],[148,775,18],[151,803,11],[140,808,26],[129,786,41],[96,786,41],[90,809,21],[76,808,11]],0,31,1.6);
       fine(()=>{
         for(let pt of [[84,538,55],[107,539,55],[77,566,64],[115,567,64],[101,605,54],[90,639,53],[120,646,57],[99,738,35],[123,740,34],[99,764,43],[133,771,40]])bolt(...pt,1.8);
         for(let x of [91,118])D(joint,x,628,-45,9,29,'y',10);
         B(dull,105,648,-56,35,8,7);
         hose(ink,[[81,610,-13],[73,638,-24],[86,696,-37],[89,749,-22]],4.1,10)
       })
     });
     part(ankle,'split heel '+j,j,({spindle,plug,B,P,D,L,sweep,bolt,fine})=>{
       D(ink,115,781,-22,23.5,86,'x',20);D(frame,115,781,-22,18.3,92,'x',20);
       D(joint,115,781,-22,13,95,'x',16);D(dark,115,781,-22,7.5,97,'x',12);
       fine(()=>{
         spindle([156,781,-22],[168,781,-22],[[0,24,13],[.27,24,11],[.5,21,12],[.64,21,13],[.69,19,13],[.77,12,11],[.91,11,13],[.97,6,13],[1,.1]],16);
         D(ink,168,781,-22,5,1.7,'x',8,12);
         for(let y of [846,860,874])B(0x202126,121,y,y===846?-78:-85,62,6,5,12,1.1)
       });
       L(soft,[[785,116,23,17,-36],[813,116,27,39,-52],[839,119,37,69,-72],[869,121,46,74,-76]]);
       D(joint,119,835,16,24,83,'x',18);D(ink,119,835,16,16,87,'x',16);
       D(frame,119,835,16,12,89,'x',12);
       B(ink,121,877,-36,94,32,92,0,4.5);
       P(frame,[[-84,858],[-63,821],[-22,829],[-11,865],[-30,891],[-84,891]],171,100,2,0,'x');
       P(steel,[[-80,854],[-62,819],[-37,808],[-24,825],[-35,842],[-59,845],[-81,867]],172,98,1.7,0,'x');
       for(let m of [-1,1]){
         let x=122+26*m;
         B(ink,x,878,68,48,30,108,0,3.4);
         L(frame,[[824,x,15,60,8],[835,x,22,91,7],[861,x,24,116,16],[884,x,24,120,20],[891,x,22,117,23]]);
         L(enamel,[[834,x,15,81,36],[840,x,19,96,34],[862,x,21,109,26],[884,x,22,93,27]]);
         L(soft,[[860,x,15,115,97],[868,x,18,121,93],[889,x,20,121,93]]);
         fine(()=>{
           P(0xcabcad,[[x-17,835,92],[x+17,835,92],[x+22,860,120],[x-22,860,120]],0,13,1.7,14);
           P(0x37363b,[[x-18,862,120],[x+18,862,120],[x+21,887,124],[x-21,887,124]],0,10,1.9,13);
           B(0x151517,x,887,120,41,4.5,11,12,.75);
           for(let a of [-1,1])D(ink,x+a*13,855,115,2,3,'z',6,12);
           bolt(x-10,860,112,2);bolt(x+11,860,112,2);B(dull,x,835,64,30,4,23,0,.5)})
       }
     });
     ram(hip,knee,j,[132,466,-45],[135,650,-46],false);
     return {hip,knee,ankle}
   }
   const legL=leg(-1),legR=leg(1);
   function arm(j){
     let a=hinge(torso,'shoulder '+j,162*j,181,0),f=hinge(a,'elbow '+j,209*j,311,-16);
     part(a,'pauldron '+j,j,({spindle,plug,B,P,L,D,sweep,hose,fine,bolt})=>{
       D(ink,169,182,-1,48,65,'x',20);D(dark,171,182,-2,44,88,'x',18);
       sweep(ink,[177,191,-8],[209,315,-18],18,11,12,12);
       L(soft,[[123,187,31,42,-46],[140,202,51,61,-63],[202,213,56,62,-66],[236,216,36,44,-55]]);
       L(enamel,[[120,195,28,38,-48],[125,198,43,49,-61],[141,200,56,65,-75],[184,207,61,70,-77],[200,213,58,64,-74],[223,211,45,49,-58]]);
       P(enamel,[[121,137,37],[144,125,45],[231,121,48],[256,145,31],[273,199,20],[254,228,40],[188,231,63],[147,224,53],[143,155,43]],0,58,2.2);
       P(soft,[[144,139,52],[166,133,56],[175,141,72],[222,141,74],[247,177,74],[265,182,55],[266,203,52],[251,222,54],[163,227,70],[151,192,61]],0,24,2,13);
       B(ink,201,184,73,63,58,4,12,3);
       for(let i=0;i<6;i++)B(i===0||i===5?steel:frame,201,164+i*8,76,57,3.5,4.7,i===0||i===5?15:11,.42);
       B(soft,193,183,78,4,48,3,13,.57);
       B(soft,211,183,78,4,48,3,13,.57);
       fine(()=>{
         for(let x of [167,235]){B(frame,x,186,72,7,48,11,13,.8);plug(x,169,79,2.7);plug(x,201,79,2.7)}
         B(dull,201,215,76,37,4.6,6,15,.5)
       });
       P(enamel,[[157,125,60],[231,120,50],[249,151,41],[245,171,63],[224,144,76],[165,144,71]],0,14,1.3);
       P(enamel,[[-74,145],[-49,121],[16,119],[56,150],[73,192],[66,216],[24,224],[-49,222],[-78,191]],255,19,2,0,'x');
       B(frame,254,155,-14,25,67,64,0,4);
       B(ink,267,154,-14,8,52,49,0,3);
       P(shell,[[161,141,-61],[221,142,-68],[255,182,-44],[264,208,-31],[247,225,-43],[160,224,-66],[151,194,-61]],0,-26,1.8);
       for(let d of [-1,1])sweep(enamel,[195+d*32,124,-13],[195+d*19,99,-13],8.5,7,8);
       B(enamel,195,98,-13,44,13,19,0,2.6);
       L(frame,[[216,194,31,43,-57],[231,195,34,34,-46],[239,197,32,29,-38]],13);
       D(ink,208,312,-16,26,63,'x',16,12);
       for(let t of [-1,1]){
         const ax=198+t*20,bx=209+t*20;
         sweep(ink,[ax-2,222,-37],[bx,304,-27],9,9,10,12);
         fine(()=>spindle([ax-2,222,-37],[bx,304,-27],[[0,11,12],[.28,11,13],[.30,12,13],[.37,12,11],[.37,9,11],[.68,9,12],[.71,11,13],[1,11]],12))
       }
       fine(()=>{
         for(let k=0;k<8;k++)B(0x716f6b,272,134+k*5.6,-14,6,2.1,44,13,0);
         B(0x363637,194,128,65,39,5.2,11,13,1.4);
         for(let p of [[161,152,67],[215,151,75],[227,162,75],[165,215,72],[252,188,58],[211,126,55]])bolt(...p,1.75);
         B(dull,197,126,52,55,8,9,0,1);
         sweep(0x84776c,[227,231,-18],[242,289,-32],3.5,3.5,8,11);
         hose(ink,[[183,210,-26],[163,243,-43],[181,277,-49],[207,312,-36]],4.4,8,0,12)
       })
     });
     part(f,'bracer '+j,j,({spindle,plug,B,P,L,D,sweep,fine,bolt,hose})=>{
       fine(()=>{
          spindle([244,312,-16],[258,312,-16],[[0,25,13],[.27,25,13],[.39,23,11],[.39,20,12],[.74,20,12],[.74,17,11],[.89,16,13],[.89,.08]],18);
          plug(257,312,-16,6,'x')
       });
       D(frame,211,312,-16,25,77,'x',18,13);D(dark,211,312,-16,21,80,'x',16);
       D(steel,211,312,-16,16,83,'x',14);D(soft,211,312,-16,11,85,'x',14);
       sweep(dark,[212,319,-13],[218,462,41],36,27,12);
       L(enamel,[[307,248,13,15,-46],[331,225,41,35,-60],[355,220,51,57,-61],[388,223,48,71,-44],[425,222,44,64,-33],[446,222,37,56,-12]]);
       P(enamel,[[171,366,61],[184,338,45],[229,323,30],[261,338,26],[273,378,17],[253,398,54],[236,379,66],[191,373,73]],0,24,2.6);
       P(enamel,[[-31,322],[9,328],[58,367],[65,397],[29,449],[-11,437],[-49,380]],271,21,3,0,'x');
       P(steel,[[226,384,68],[264,368,32],[265,404,24],[245,444,39],[231,434,68]],0,29,1);
       L(soft,[[369,206,26,65,12],[381,206,29,78,16],[427,206,26,79,12],[440,209,20,68,22]]);
       B(ink,206,403,78,30,50,13,12,1.4);
       fine(()=>{
         for(let side of [-1,1]){
           B(0x62584c,206+side*17,404,82,4,53,15,13,.83);
           B(0x79634a,206,404+side*24,83,34,4,15,13,.88);
         }
         for(let j=0;j<4;j++){
           const x=193+j*12,y=482+Math.sin(j*.94)*6;
           B(0xc3b6a5,x,y-3,74,10.3,15.5,6,14,1.1);
           D(ink,x,y+5,72,3.85,10.86,'x',8,12)
         }
       });
       for(let k=0;k<9;k++)B(k>1?warm:frame,206,383+k*4.65,86,26,2.16,4,k>1?5:13,0);
       D(ink,213,449,35,29,29,'y',16);
       B(dark,211,472,42,58,44,55,0,5);
       P(soft,[[187,363,-45],[218,346,-59],[251,369,-55],[246,412,-42],[207,435,-36],[183,421,-41]],0,-9,2);
       P(dull,[[193,365,-54],[215,354,-67],[242,372,-64],[240,401,-56],[198,414,-51],[186,400,-49]],0,-10,2);
       fine(()=>{for(let i of [0,1,2,3])B(ink,215,367+i*9,-65+i*3,24,3.5,6,0,.5)});

       P(enamel,[[220,443,72],[242,456,58],[246,484,52],[231,501,48],[213,483,74]],0,48,1.4);
       for(let k=0;k<4;k++){
         let x=193+k*12,y=482+Math.sin(k*.94)*6;
         B(soft,x,y,61,11.6,25,21,0,1.7);
         B(frame,x,y+14,48,11,15,23,0,2);D(ink,x,y+9,57,5.8,12,'x',8);
         B(joint,x,y+10,36,10.8,14,11,0,1.7)
       }
       sweep(soft,[191,463,54],[179,479,59],10,8,8);B(frame,181,485,59,12,14,17,0,2.1);
       fine(()=>{
         hose(ink,[[231,325,-31],[252,340,-54],[240,385,-54],[221,433,-23]],5,10);
         for(let p of [[237,335,36],[186,352,54],[236,369,59],[184,391,77],[185,426,75],[229,431,68],[235,464,62]])bolt(...p);
       })
     });
     ram(a,f,j,[198,226,17],[209,317,3],true);
     wakePlates[j<0?0:1]=part(a,'cheek '+j,j,({P,plug,B,fine})=>{
       const outer=[[151,171,77],[173,143,85],[218,143,87],[246,175,85],[246,207,84],[231,225,80],[164,226,83],[153,212,78]];
       P(shell,outer,0,6,1.7);
       fine(()=>{
         const lip=outer.map(([x,y,z])=>[x+.056*(197-x),y+.054*(183-y),z+2.3]);
         P(shell,lip,0,3.6,.88);
         for(let p of [[173,151,88],[217,151,89],[238,180,87],[166,214,85]])plug(...p,2.55);
         B(steel,182,145,85,18,4,6,13,.35);
         B(steel,237,215,82,12,4,7,13,.35)
       })
     });
     return [a,f]
   }
   const [armL,foreL]=arm(1),[armR,foreR]=arm(-1);
   const panel=hinge(foreL,'breakwater 07',219,421,105);
   part(panel,'shield',1,({spindle,plug,P,B,D,L,sweep,fine,bolt})=>{
     P(soft,[[155,293],[203,237],[268,244],[286,299],[284,533],[245,605],[193,603],[146,531]],109,25,4);
     for(let y of [342,470]){
       B(frame,218,y,91,68,33,61,0,3.5);D(soft,220,y,76,19,90,'x',16)
     }
     let rim=[[137,301,108],[180,247,119],[193,231,131],[263,233,153],[294,292,141],[294,512,139],[253,610,148],[241,616,141],[193,616,127],[143,539,108],[137,511,105]];
     P(enamel,rim,0,23,3.2);
     P(bone,[[151,293,119],[208,234,149],[261,237,156],[295,292,149],[294,516,149],[254,610,151],[206,608,149],[154,538,123]],0,23,3);
     let inlay=[[180,314,142],[211,257,161],[258,257,164],[286,299,155],[284,524,153],[250,590,164],[213,590,162],[180,533,144]];
     const inset=(f,g,d)=>inlay.map(([x,y,z])=>[x+f*(232-x),y+g*(424-y),z+d]);
     P(0x222328,inset(-.093,-.042,1.),0,22,1.55,12);
     P(0x817b72,inset(-.056,-.031,3.),0,8,1.42,13);
     P(0x101217,inset(-.027,-.013,4.),0,6,1.23,12);
     P(shell,inset(.028,.013,7.5),0,7,1.48);
     for(let d of [-1,1]){
       let x=d===-1?171:290,z=d===-1?150:159;
       D(0x15171b,x,424,z,12.7,199,'y',16,12);
       D(0x47454a,x,424,z,12.9,179,'y',16,13);
       fine(()=>{
         B(0x393b42,x,424,z+11.5,15,174,8,13,1.2);
         B(0x696666,x+d*5,424,z+15.8,1.1,166,1.3,11,.15);
       });
       for(let y of [325,522]){
         D(0x15171a,x,y,z,12.6,16,'y',14,12);
         D(0x4b494c,x,y,z+7,12,22,'z',14,13);
         D(ink,x,y,z+18,8.9,4,'z',12,12);
         D(0x827e78,x,y,z+21,7.1,4,'z',14,11);
         fine(()=>{
            D(0x1e1e21,x,y,z+23.27,3.7,1,'z',6,12);
            D(0x1d1e21,x,424+(y<410?-85:85),z,13.8,3,'y',14,12)
         })
       }
     }
     // Upper ceramic saddle, side blocks and bottom skid.
     P(0x343338,[[167,263,150],[193,230,160],[261,232,169],[279,263,161],[253,253,166],[208,251,165],[185,277,153]],0,23,1.8,13);
     P(0xd9cfc1,[[200,231,166],[259,233,176],[267,252,177],[203,250,173]],0,17,1.9,14);
     P(0x363639,[[137,306,131],[166,263,151],[188,276,153],[158,315,147],[139,338,132]],0,37,2.25,13);
     P(0xc3b9ae,[[137,299,137],[165,262,154],[181,275,158],[154,314,148],[139,319,138]],0,26,1.6,14);
     P(0xb3aaa1,[[262,235,168],[281,263,164],[297,294,167],[278,286,166],[259,252,171]],0,25,1.6,14);
     P(0x2c2b2d,[[141,522,139],[172,533,150],[215,591,170],[257,590,167],[248,616,168],[189,616,161],[140,550,138]],0,45,2.1,13);
     P(0x4d4947,[[189,593,176],[257,590,180],[250,611,179],[241,617,176],[193,617,174],[184,609,172]],0,31,2.3,13);
     P(0xc8b9a6,[[142,524,146],[166,536,154],[201,590,174],[184,601,168],[146,554,145]],0,20,1.6,14);
     P(0x524e4a,[[257,590,174],[281,545,165],[297,537,157],[263,603,165],[251,608,167]],0,32,1.9,13);
     P(0xd6c8b6,[[147,315,130],[158,304,141],[159,532,138],[137,526,131],[137,343,127]],0,20,1.5,14);
     fine(()=>{
       for(let [x,y,z,r] of [[210,242,173,4.7],[254,243,174.8,4.7],[154,296,149,4.9],[285,282,167,3.5],[155,544,150,4.5],[193,584,171,3.7],[281,566,160,3]]){
         plug(x,y,z+1,r)
       }
       B(0x191a1e,222,607,177,28,6,4,12,.45);
       for(let n=-1;n<=1;n++)B(0x5f5a51,222+n*8,607,179,3,6,3,13,.35);
       for(let x of [198,244]){
         const h=x===198?176:179;
         D(0x25262b,x,604,h,8.8,5,'z',12,12);
         D(0x86796f,x,604,h+3,7.2,6,'z',12,11);
         D(0x101012,x,604,h+6.25,4,1.25,'z',6,12)
       }
       // The shield's wearer-facing side also gets a load frame.
       for(let j of [-1,1]){
          B(0x39383c,220+j*48,420,72,14,212,21,13,1.5);
          for(let k of [-1,1]){
            const y=420+k*95;
            B(0x756a62,220+j*48,y,64,19,19,11,13,1.);
            D(ink,220+j*48,y,56,5,5,'z',6,12)
          }
          B(0x252628,220,420+j*78,73,91,12,16,13,1.3)
       }
       B(0x181a1f,218,279,85,66,32,14,12,.9);
       for(let y of [269,276,283,290])B(0x4d4945,218,y,76,56,2.8,9,13,.4)
     });
     for(let j of [-1,1]){
       let x=221+60*j;
       B(frame,x,429,83,9,192,18,1,2);
       for(let y of [340,491,518])D(joint,x,y,73,4.5,8,'z',8,1)
     }
     for(let i=0;i<4;i++)B(frame,193,509+i*7,79,34,3,14,1,.6);
     for(let i of [303,523])B(dull,140,i,115,8,9,37,0,1);
     B(0x4a4546,146,390,137,18,58,17,13,1.8);
     B(ink,146,390,147,12.5,46,7,12,1.3);
     B(warm,146,390,151.2,5,28,4,5,.4);
     fine(()=>{
       for(let y of [367,413])plug(146,y,147,3.1)
     })
   });
   // The compact projector rises out of the outside of the bracer in the ready pose.
   const cradle=hinge(foreR,'projector carriage',-237,381,11),gun=hinge(cradle,'projector',-237,381,11);
   part(gun,'RX / cowling',1,({P,L,B,D,sweep,bolt,fine})=>{
     B(soft,-237,381,9,103,73,98,1,9);
     B(enamel,-237,369,8,111,58,92,1,7);
     B(shell,-237,381,50,111,67,34,1,6.8);
     B(dark,-237,381,68,95,48,18,1,4.3);
     B(frame,-237,340,-9,68,10,37,1,2.4);
     P(shell,[[-37,353],[29,353],[32,362],[-30,362]],-293,-5,1,1,'x');
     for(let y of [357,396])for(let z of [-30,29]){D(dull,-291,y,z,3,8,'x',8,1);D(ink,-295,y,z,1.6,2,'x',6,1)}
     for(let i of [-1,1])B(i===1?rust:steel,-293,384,16+i*6,5,24,6,1,1);
     for(let y of [352,397])for(let j of [-1,1])bolt(-237+j*42,y,64,2.7,1);
     for(let j of [-1,1]){
       D(joint,-237+j*24,382,70,23,32,'z',14,1);
       B(or,-237+j*41,348,41,9,7,38,1,1.3);
       for(let i=0;i<4;i++)B(ink,-237+j*55,373,-22+13*i,4,23,7,1,.5)
     }
   });
   const [mBrlL,mBrlR]=[-1,1].map(j=>{
     let p=hinge(gun,'tube '+j,-237+j*24,382,69);
     part(p,'RX / paired light '+j,1,({D})=>{
       let x=-237+j*24;
       for(let [z,r,d,c,k] of [[82,18,34,dull,1],[91,20,6,rust,1],[107,21,24,soft,1],[117,21.5,6,joint,1],[121,17.5,7,ink,1],[125,12,2,warm,6],[127,8,3,dark,1],[129,5.4,1.5,warm,6]])
         D(c,x,382,z,r,d,'z',16,k)
     });return p
   });
   const muzzleNode=hinge(gun,'projector glow',-237,382,131);
   if(!prepared){
     slReefBevel(T,root);bwTurned(root);
     // A retracted sleeve and a detachable shoulder would otherwise bake a
     // permanent black silhouette over the chrome and the inner radiator.
     for(const ob of adjustable){
       const rod=ob.name.endsWith(' rod');
       if(!rod&&!ob.name.startsWith('pauldron '))continue;
       const geo=ob.geometry.attributes,ao=geo.igProfile.array,p=geo.igBind.array;
       for(let k=3,l=0;k<ao.length;k+=4,l+=3){
          if(rod){ao[k]=.726+.274*ao[k];continue}
          if(p[l+2]>=69&&Math.abs(Math.abs(p[l])-201)<40&&Math.abs(p[l+1]-184)<35)ao[k]=.415+.585*ao[k]
       }
     }
     prepared=true
   }
   const coreMat={color:new T.Color(6,2,.1)},visorMat={color:new T.Color(6,2,.1)};
   let last=false;
   function lod(d,low){
     let r=(low?16:27)*(last?.895:1),far=d>r*r;
     if(far===last)return;last=far;uniforms.uCoarse.value=+far;
     for(let p of adjustable){let g=cache.get(p.name);p.geometry=far?g.igDistant:g}
   }
   function deploy(ap,kick,rec1,rec2){
     let u=Math.min(1,Math.max(0,ap*1.6-.085));u=u*u*(3-2*u);
     cradle.visible=u>.001;cradle.position.x=(-28-54*u)*I;cradle.position.z=(27+10*u)*I;
     cradle.rotation.x=pi/2-.11;cradle.scale.setScalar(.55+u*.45);
     gun.position.z=-kick*.057;mBrlL.position.z=(58-11*rec1)*I;mBrlR.position.z=(58-11*rec2)*I;
     muzzleNode.position.z=(120-10*Math.max(rec1,rec2))*I
   }
   function animate(t,ap,move,kick,power=1){
     if(power)carry(ap);
     cycleRams();
     uniforms.uAction.value.set(t,ap,kick,power);
     uniforms.uGlow.value.set(1+.04*Math.sin(3*t),coreMat.color.r<1?.04:1,visorMat.color.g<2?.72:1);
     panel.rotation.set(-.065*ap,-.11*ap,.028*move-(power?.052*lean:0));
     if(!power)deploy(0,0,0,0)
   }
   function pose(ap,swing,kick,aim=0,rec1=kick,rec2=kick){
     armR.rotation.x=-.08*swing-.69*ap-kick*.053;foreR.rotation.x=.03*swing+(-.771+aim)*ap-.033*kick;
     armR.rotation.z=-.035*ap;foreR.rotation.y=.046*ap;
     armL.rotation.set(.074*swing-.195*ap,.04*ap,.045*ap);foreL.rotation.set(.222*ap,-.115*ap,0);
     deploy(ap,kick,rec1,rec2)
   }
   const footAxis=new V(0,1,0),footQ=new T.Quaternion(),toeOut=new T.Quaternion();
   const hipSpan=Math.hypot(183,1),shinSpan=Math.hypot(217,23),restA=Math.atan2(-1,183),restB=Math.atan2(23,217);
   let lean=0,compress=0,yawReturn=0;
   function legsAt(s,c,amp,strafe=0,stand=1,drive=1){
     const gain=Math.min(1,amp/.43),bias=stand*(1-gain),slide=1-.73*Math.abs(strafe);
     const walk=gain*(.72*c+.28*c*c*c),spring=s*s,step=Math.max(0,Math.abs(c)-.69);
     const load=step*step*gain;
     lean=gain*(.898*s-.255*c);
     yawReturn=gain*(.695*c+.191*s);
     compress=load;
     let H=400-6.34*bias-gain*(58-32*spring)-load*25;
     pelvis.position.y=(112+H)*I;
     pelvis.rotation.z=0;
     for(let j=-1;j<=1;j+=2){
       const leg=j<0?legL:legR,swing=Math.max(0,-j*s);
       const off=(j*45+j*(17*bias+9*gain)+22*lean-62*j*walk*strafe);
       const vertical=H-53*gain*swing*swing;
       const h=Math.sqrt(vertical*vertical+off*off-45*45);
       const z=-22+j*walk*155*slide*drive;
       const knee=Math.acos(Math.min(1,Math.max(-1,(z*z+h*h-hipSpan*hipSpan-shinSpan*shinSpan)/(2*hipSpan*shinSpan))));
       const thigh=Math.atan2(-z,h)-Math.atan2(shinSpan*Math.sin(knee),hipSpan+shinSpan*Math.cos(knee));
       leg.hip.rotation.set(thigh-restA,0,Math.atan2(off,vertical)-Math.atan2(45*j,h),'ZXY');
       leg.knee.rotation.x=knee+restA-restB;
       footQ.multiplyQuaternions(leg.hip.quaternion,leg.knee.quaternion);
       toeOut.setFromAxisAngle(footAxis,j*(.175*bias+.103*gain));
       leg.ankle.quaternion.copy(footQ).invert().multiply(toeOut)
     }
   }
   function carry(ap){
     torso.rotation.z+=.038*lean;
     torso.rotation.x+=compress*.284;
     torso.rotation.y-=.089*yawReturn*(1-ap);
     head.rotation.z=-.55*torso.rotation.z;
     armR.rotation.x-=(.208*yawReturn+.11*lean)*(1-ap);
     foreR.rotation.x-=(.137*lean+.087*yawReturn+compress*.3)*(1-ap);
     armL.rotation.x+=.139*yawReturn+.061*lean;
     foreL.rotation.x+=.084*lean-.129*yawReturn;
   }
   function show(t,run,ap,stand=0){
     uniforms.uInspect.value=1;
     let s=Math.sin(t*4.3),c=Math.cos(t*4.3),k=ap*Math.pow(Math.max(0,Math.cos(11*t)),7);
     legsAt(s,c,run*.43,0,stand);
     torso.rotation.set(.013*run*Math.sin(2*t),-.062*ap+.046*s*run,.022*run*s);
     head.rotation.set(.018*ap*Math.sin(1.54*t),.113*Math.sin(1.3*t)*run,0);
     pose(ap,s*run,k,-.018);animate(t,ap,s*run,k);
     const settle=stand*(1-run)*(1-ap);
     armR.rotation.z-=.072*settle;
     armR.rotation.x+=.035*settle;
     foreR.rotation.x-=.057*settle;
     head.rotation.y-=.066*settle;
     panel.rotation.z-=.097*settle;
     panel.rotation.y+=.18*settle;
     if(settle)cycleRams()
   }
   deploy(0,0,0,0);cycleRams();
   return {root,lod,wakePlates,cycleRams,head,coreRing,coreMat,visorMat,armL,foreL,armR,foreR,pelvis,torso,legL,legR,panel,gun,mBrlL,mBrlR,muzzleNode,cradle,animate,legsAt,pose,show,uniforms}
 }
}

// IG-00 / estuary command walker.
