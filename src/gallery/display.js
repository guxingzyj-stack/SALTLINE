function dress(w,ctx){
 const id=w.id,base=data[id],f=w.rc6fit||{},en=w.rc6entry;
 const [make,oldTitle,scale0,ty0,tz0,dx0,dy0,dz0,focus,distance]=base;
 const {scale=scale0,ty=ty0,tz=tz0,dx=dx0,dy=dy0,dz=dz0}=f;
 const geo=rc6GeoFor(en.key,w.rc7optic),title=en.code+" "+en.name;
 const uniforms={classicFinish:{value:en.line===2},theme:{value:0},skin:{value:0},viewScale:{value:id==='pistol'?2.04:1},
  lightVP:{value:new T.Matrix4()},lightNV:{value:new T.Matrix3()},depthKey:{value:null},softRange:{value:0},
  btAnim:{value:new T.Matrix4()},btShown:{value:1},btWet:{value:0},btGlow:{value:1},btPulse:{value:0}};
 const mat=new T.ShaderMaterial({vertexShader:gameVS,fragmentShader:btCut(gameFS),uniforms});
 const model=new T.Mesh(geo,mat);
 model.name='黑潮 V3 · '+title;model.rotation.y=Math.PI/2;model.scale.setScalar(scale);model.position.set(0,ty,tz);
 model.frustumCulled=false;model.updateMatrix();model.matrixAutoUpdate=false;
 w.root.add(model);w.root.name='SALTLINE / '+title;w.blackTide=model;
 const carry=w.btCarry;
 carry.updateMatrix();
 const inv=new T.Matrix4().copy(model.matrix).invert();
 const rest=new T.Matrix4().copy(carry.matrix).invert().multiply(model.matrix);
 const basePose=w.views;
 const poses=basePose.map((v,i)=>{
   const q=i===0?1:.48;
   const shift=[dx*q,-dy*q,dz*q];
   return {...v,HIP:{p:v.HIP.p.map((p,j)=>p+shift[j]),r:v.HIP.r.slice()},
     ADS:{p:[0,-focus,-distance],r:[0,0,0]}};
 });
 Object.defineProperty(w,'pose',{configurable:true,get(){return poses[w.view]}});
 w.views=poses;w.name=w.slot.name=title;w.info={tris:geo.index.count/3,meshes:1};
 const tip=geo.boundingBox.max.x;
 w.muzzle=[0,id==='pistol'?-0.005:id==='shotgun'?.003:id==='railgun'?.009:0,tz-tip*scale];
 w.flash.position.fromArray(w.muzzle);
 w.syncArt=()=>{
    carry.updateMatrix();
    uniforms.btAnim.value.multiplyMatrices(inv,carry.matrix).multiply(rest);
    uniforms.btShown.value=carry.visible?1:0;
    uniforms.btWet.value=ctx.G.render?.post?.wet||0;
    uniforms.btPulse.value=ctx.S.flashT>0?Math.min(1,ctx.S.flashT*24):0;
    uniforms.btGlow.value=id==='railgun'?.34+.66*w._charge+1.45*w._shotGlow:1;
 };
 if(id!=="pistol") btMotion(w,ctx);
 btGlass(w,ctx,uniforms);
 w.syncArt();
}
// Run the real perspective lens over a small, independent exhibition scene.
function rc8Live(){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.005,6);
 const sun=new T.HemisphereLight(0xe5efff,0x8ea3ae,1.8),fill=new T.DirectionalLight(0xfaebd3,2.2);
 fill.position.set(-2,5,2);
 const range={value:new T.Vector2(1,1)},drift={value:new T.Vector2()},lamp={value:0};
 const harbor=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{range,drift,lamp},depthWrite:false,depthTest:false,
 vertexShader:'varying vec2 pt;void main(){pt=uv-.5;gl_Position=vec4(position.xy,1.,1.);}',
 fragmentShader:`varying vec2 pt;uniform vec2 range,drift;uniform float lamp;
 // Breakwater after rain, gallery backdrop. Coordinates relative to the height of the image.
float hpRand(vec2 p){
 vec3 c=fract(p.xyx*vec3(.1031,.11369,.13787));
 c+=dot(c,c.zxy+19.19);
 return fract((c.x+c.y)*c.z);
}
float hpNoise(vec2 p){
 vec2 g=floor(p),v=fract(p);v=v*v*(3.-2.*v);
 return mix(mix(hpRand(g),hpRand(g+vec2(1,0)),v.x),mix(hpRand(g+vec2(0,1)),hpRand(g+1.),v.x),v.y);
}
float hpBox(vec2 p,float x,float y,float a,float b){
 vec2 q=abs(p-vec2(x,y))-vec2(a,b);return max(q.x,q.y);
}
float hpWire(vec2 p,float x,float y,float u,float v,float w){
 vec2 a=p-vec2(x,y),b=vec2(u-x,v-y);
 return length(a-b*clamp(dot(a,b)/dot(b,b),0.,1.))-w;
}
float hpOn(float d,float aa){return 1.-smoothstep(-aa,aa,d);}
vec3 hpGlow(vec2 d,vec3 lamp,float r){
 d/=r; float m=dot(d,d);
 return lamp*(.53/(1.+.085*m)+1.8/(1.+m*m)+.34/(1.+d.x*d.x*.011+d.y*d.y*2.5));
}
// A pair of tapering portal frames, braced top deck, cables and signal beacons
vec3 hpPier(vec3 col,vec2 p,float aa,vec3 tint){
 if(abs(p.x+.044)>.296||p.y>.402)return col;
 vec2 q=vec2(abs(p.x)-.122+.175*p.y,p.y);
 float frame=hpBox(q,0.,.097,.013,.1);
 frame=min(frame,hpBox(q,0.,.014,.026,.012));
 frame=min(frame,hpBox(q,0.,.042,.015,.007));
 frame=min(frame,hpBox(p,0.,.184,.116,.014));
 frame=min(frame,hpBox(p,0.,.135,.107,.005));
 frame=min(frame,hpBox(p,.072,.208,.027,.01));
 frame=min(frame,hpBox(p,-.064,.208,.017,.017));
 frame=min(frame,hpWire(vec2(abs(p.x),p.y),.102,.108,.052,.184,.006));
 float trim=hpBox(p,0.,.201,.116,.0015);
 trim=min(trim,hpBox(p,0.,.147,.107,.001));
 trim=min(trim,hpBox(vec2(mod(p.x,.012),p.y),.006,.14,.0009,.007)+step(.108,abs(p.x))*.1);
 trim=min(trim,hpBox(p,-.051,.267,.008,.064));
 trim=min(trim,hpBox(p,-.051,.33,.013,.004));
 trim=min(trim,hpWire(p,-.048,.327,-.267,.203,.0012));
 trim=min(trim,hpWire(p,-.048,.327,.14,.203,.0014));
 trim=min(trim,hpWire(p,-.048,.327,-.12,.203,.001));
 trim=min(trim,hpWire(p,-.048,.327,.026,.203,.0011));
 trim=min(trim,hpBox(p,.112,.203,.064,.004));
 trim=min(trim,hpBox(p,.158,.216,.018,.011));
 trim=min(trim,hpBox(p,-.173,.189,.097,.004));
 trim=min(trim,hpBox(p,-.173,.204,.097,.003));
 trim=min(trim,hpBox(vec2(mod(p.x+.282,.026),p.y),.013,.197,.0009,.007)+step(.098,abs(p.x+.173))*.1);
 trim=min(trim,max(abs(abs(fract((p.x+.282)/.026)-.5)*.03-(p.y-.189))-.0014,hpBox(p,-.173,.197,.097,.008)));
 trim=min(trim,hpBox(vec2(abs(p.x+.212),p.y),.013,.148,.00075,.04));
 trim=min(trim,hpBox(p,-.212,.108,.018,.005));
 trim=min(trim,hpBox(p,-.2,.214,.014,.007));
 trim=min(trim,hpBox(p,-.05,.349,.001,.018));
 float brace=hpBox(vec2(abs(p.x+.024)-.114+.175*p.y,p.y),0.,.098,.0065,.096);
 brace=min(brace,hpBox(p,-.024,.166,.104,.014));
 brace=min(brace,hpWire(p,.105,.112,.019,.163,.0038));
 brace=min(brace,hpWire(p,-.126,.111,-.054,.162,.0038));
 brace=min(brace,hpBox(p,-.024,.125,.107,.002));
 brace=min(brace,hpBox(p,.146,.197,.034,.016));
 brace=min(brace,hpBox(vec2(abs(p.x+.053),p.y),.013,.254,.001,.049));
 brace=min(brace,hpWire(p,-.068,.257,-.068,.208,.0008));
 brace=min(brace,max(abs(fract(p.y*169.)-.5)*.0059-.00071,hpBox(p,-.067,.247,.0047,.052)));
 col=mix(col,tint*.78+.091,hpOn(brace,aa));

 float stepD=abs(fract(81.*q.y)-.5);
 vec3 metal=tint+vec3(.112,.047,.016)*hpOn(q.x*sign(p.x)+.008,.003);
 metal*=.87+.13*smoothstep(.06,.22,stepD);
 metal+=.047*hpOn(abs(q.x+.008*sign(p.x))-.001,aa);
 float rib=max(abs(fract(p.x*34.)-.5)*.029-.00098,hpBox(p,0.,.184,.11,.014));
 metal*=1.-.34*hpOn(rib,aa);
 metal+=vec3(.332,.157,.081)*hpOn(abs(p.x+.058)-.0012,aa);
 metal+=vec3(.19,.11,.087)*hpOn(abs(q.x+.012*sign(p.x))-.00082,aa);
 metal+=vec3(.053,.056,.066)*hpOn(hpBox(p,-.041,.171,.057,.0011),aa);
 float stripe=max(hpBox(p,0.,.186,.088,.0031),.42-fract(p.x*103.+p.y*54.));
 metal+=vec3(.22,.133,.06)*hpOn(stripe,aa);
 metal+=.055*hpOn(abs(p.y-.194)-.001,aa);
 col=mix(col,tint,hpOn(trim,aa));
 col=mix(col,metal,hpOn(frame,aa));
 float rail=min(hpBox(p,-.111,.212,.159,.0006),max(hpBox(p,-.111,.208,.159,.004),abs(fract(p.x*101.)-.5)*.01-.00048));
 rail=min(rail,hpBox(vec2(abs(q.x-.016),q.y),.0019,.104,.00088,.061));
 rail=min(rail,max(abs(fract(q.y*145.)-.5)*.0069-.00072,hpBox(q,.016,.104,.003,.062)));
 rail=min(rail,hpBox(p,.107,.067,.024,.0028));
 rail=min(rail,hpBox(p,.107,.074,.024,.0008));
 rail=min(rail,hpWire(p,-.026,.172,-.009,.145,.0021));
 rail=min(rail,hpBox(p,-.079,.163,.013,.011));
 rail=min(rail,hpBox(p,-.079,.151,.016,.0013));
 rail=min(rail,hpWire(p,-.211,.104,-.231,.091,.00083));
 rail=min(rail,hpWire(p,-.211,.104,-.191,.091,.00083));
 rail=min(rail,hpBox(p,-.211,.09,.026,.0018));
 col=mix(col,tint*.66,hpOn(rail,aa));
 col+=vec3(.82,.401,.193)*hpOn(hpBox(p,-.08,.161,.008,.0039),aa)*smoothstep(.16,.21,fract(p.x*160.));
 col+=vec3(.37,.452,.491)*hpOn(hpBox(p,.074,.208,.016,.003),aa)*smoothstep(.19,.21,fract(p.x*114.));
 col+=hpGlow(p-vec2(-.05,.366),vec3(1.,.096,.02),.00135);
 col+=hpGlow(p-vec2(.073,.198),vec3(1.,.61,.21),.0016);
 col+=hpGlow(p-vec2(-.096,.169),vec3(.44,.8,1.),.002);
 return col;
}
vec3 hpLamp(vec3 col,vec2 p,float aa,float k){
 p/=k;aa/=k;
 float post=hpBox(p,0.,.149,.0021,.152);
 post=min(post,hpBox(p,0.,.291,.016,.002));
 post=min(post,hpBox(p,0.,.299,.011,.005));
 col=mix(col,vec3(.104,.127,.146),hpOn(post,aa));
 return col+hpGlow(vec2(abs(p.x)-.006,p.y-.297),vec3(1.,.839,.53),.0032);
}
vec3 hpBoxyard(vec3 col,vec2 p,float aa,float n){
 // Sheet-metal roof, corrugations, bay doors and a lit loading canopy
 float x=p.x,ax=abs(x),y=p.y;
 float top=.098-.18*ax;
 float trim=max(ax-.177,abs(y-top)-.0031);
 float face=max(ax-.17,max(-y,y-top));
 float rx=mod(x+.033,.067)-.0335;
 float gate=hpBox(vec2(rx,y),0.,.028,.025,.028);
 float line=abs(fract(x*181.)-.5);
 vec3 wall=vec3(.074,.108,.146)*n+vec3(.09,.044,.024)*smoothstep(-.16,.18,x);
 wall+=.023*smoothstep(.05,.5,line);
 wall=mix(wall,vec3(.045,.056,.075)+.023*fract(y*174.),hpOn(gate,aa));
 wall=mix(wall,vec3(.069,.07,.075),hpOn(min(hpBox(vec2(rx,y),0.,.059,.029,.0019),trim),aa));
 float pane=hpBox(vec2(rx,y),0.,.066,.019,.0018);
 wall+=hpOn(pane,aa)*mix(vec3(.045,.058,.075),vec3(.87,.421,.16),step(.29,hpRand(vec2(floor((x+.033)/.067),n))));
 col=mix(col,wall,hpOn(min(face,trim),aa));
 return col+hpGlow(vec2(rx,y-.057),vec3(1.,.531,.184),.00125)*(1.-step(.153,ax));
}
vec3 rc8Harbor(vec2 p){
 float aa=max(.00017,fwidth(p.y)*.76);
 float x=p.x,y=p.y;
 vec2 q=p+vec2(0.,.113);
 float h=q.y;
 vec3 sun=vec3(1.,.736,.49);
 float dSun=length((q-vec2(-.262,.134))*vec2(.72,1.));
 float warmth=exp(-dSun*3.9);
 vec2 z=vec2(x*3.+h*.7,h*7.);
 float cloud=.51*hpNoise(z+vec2(4.,.2))+.28*hpNoise(z*2.2)+.14*hpNoise(z*4.94)+.07*hpNoise(z*12.73);
 vec3 sky=mix(vec3(.75,.577,.52),vec3(.195,.257,.39),smoothstep(.05,.675,h));
 sky+=vec3(.37,.15,.043)*exp(-abs(h-.164)*9.);
 sky+=vec3(.33,.232,.09)*warmth;
 float v=cloud-h*.12;
 float fog=smoothstep(.02,.293,h);
 sky=mix(sky,vec3(.334,.305,.384)+vec3(.33,.186,.104)*warmth,smoothstep(.42,.645,v)*fog);
 sky+=sun*.137*exp(-abs(v-.48)*22.)*fog;
 sky+=sun*(.18*exp(-dSun*22.)+.57*hpOn(dSun-.022,aa));
 vec3 c=sky;
 if(h>-.008){
  float crest=.05+.09*hpNoise(vec2(5.*x,2.))+.012*hpNoise(vec2(x*79.,1.));
  c=mix(c,mix(vec3(.404,.376,.44),sky,.47),hpOn(h-crest,aa));
  for(int j=0;j<2;j++){
   float f=float(j),u=x*(47.-17.*f)+4.9*f;
   vec2 rnd=vec2(floor(u),f+13.);
   float a=hpRand(rnd),b=hpRand(rnd+4.642);
   float roof=.018+a*a*(.115-.043*f);
   float dc=max(abs(fract(u)-.5)-.42,h-roof);
   float skyline=min(dc,max(abs(fract(u)-.53)-.039,h-roof-b*.022));
   float lit=step(.843,hpRand(floor(q*vec2(318.,218.))+f));
   vec3 distant=mix(vec3(.277,.282,.36)-vec3(.12,.086,.09)*f,sky,.195+.31*warmth);
   distant+=lit*.162*sun;
   c=mix(c,distant,hpOn(skyline,aa));
  }
  c=hpPier(c,vec2(-(x+.472),h-.005)*1.428,aa*1.428,vec3(.27,.207,.199));
  c=hpPier(c,vec2(-(x-.483),h-.003)*1.972,aa*1.972,vec3(.182,.178,.21));
  c=hpPier(c,vec2(x-.126,h-.003),aa,vec3(.114,.112,.144));
  c=hpBoxyard(c,vec2(x+.368,h-.002),aa,1.12);
  c=hpBoxyard(c,vec2(x-.46,h-.002)*1.38,aa*1.38,1.37);
  c=hpLamp(c,vec2(x+.198,h),aa,.733);
  c=hpLamp(c,vec2(x-.332,h),aa,.61);
  c=hpLamp(c,vec2(x-.607,h),aa,.954);
  float deck=hpBox(q,0.,.004,1.5,.009);
  vec3 port=vec3(.078,.098,.132)+.065*fract(x*53.);
  c=mix(c,port,hpOn(deck,aa));
  c+=.083*sun*exp(-abs(h-.039)*21.)*warmth;
  c+=hpGlow(vec2(mod(x+.029,.081)-.04,h-.016),vec3(1.,.471,.142),.00164);
 }
 if(h<-.004){
  float deep=-h;
  float l=1./(.028+deep);
  vec2 sea=vec2(x,1.)*l;
  float wave=hpNoise(sea*vec2(3.7,7.1))*.6+.4*hpNoise(sea*vec2(11.,12.));
  float w=x+.149*(wave-.5);
  vec3 water=mix(vec3(.28,.269,.327),vec3(.055,.099,.152),smoothstep(0.,.36,deep));
  float skyband=exp(-abs(w+.26)*7.);
  water+=vec3(.321,.12,.034)*skyband;
  water*=.55+.73*wave;
  float lit=exp(-abs(mod(w+.029,.081)-.04)*112.)*exp(-deep*9.);
  water+=sun*(.56*lit+.21*skyband)*smoothstep(.31,.78,wave);
  water+=vec3(.07,.11,.16)*exp(-abs(w-.032)*69.)*wave;
  c=mix(c,water,smoothstep(.004,.006,deep));
 }
 // Receding industrial quays
 vec2 dock=vec2(abs(x),h);
 float cut=max(h-.011,.248-1.73*h-dock.x);
 cut=min(cut,max(h-.006,.465+.23*x-.43*h-dock.x));
 c=mix(c,vec3(.043,.069,.101)+vec3(.054,.028,.023)*hpNoise(p*vec2(52.,324.)),hpOn(cut,aa));
 float sep=dock.x-(.248-1.73*h);
 float curb=max(abs(sep-.011)-.009,.46+.23*x-.43*h-dock.x);
 float amber=step(.5,fract(1.9/max(.065,.1-h)));
 c+=mix(vec3(.041),vec3(.39,.241,.081),amber)*hpOn(max(curb,h+.007),aa);
 float curb2=max(abs(dock.x-.471-.23*x+.43*h)-.0088,sep-.009);
 c+=mix(vec3(.041),vec3(.26,.146,.057),amber)*hpOn(max(curb2,h+.003),aa);
 for(int m=0;m<3;m++){
   float a0=float(m);
   vec2 b0=vec2(.275+.056*a0,-.003-.033*a0);
   vec2 qp=(dock-b0)/(1.+.52*a0);
   float peg=min(hpBox(qp,0.,.01,.004,.011),hpBox(qp,0.,.021,.007,.0021));
   c=mix(c,vec3(.062,.083,.103),hpOn(peg,aa));
   c+=vec3(.81,.376,.153)*hpOn(hpBox(qp,0.,.016,.004,.0018),aa);
 }
 vec2 d=vec2(abs(x)-.612,h+.104);
 float w=max(0.,-d.x);

 vec2 f=vec2(d.x,(d.y-w*.347)/max(.35,1.-w*2.84));
 float box0=max(-d.x-.215,abs(f.y-.137)-.139);
 vec3 side=mix(vec3(.127,.085,.088),vec3(.06,.106,.156),step(x,0.));
 side+=.032*smoothstep(.173,.258,abs(fract(38.*d.x/max(.35,1.-2.84*w))-.5));
 side*=mix(1.,.62,step(0.,d.x));
 float stepX=mod(f.x,.222);
 float seam=min(hpBox(vec2(stepX,f.y),.11,.138,.003,.14),hpBox(vec2(stepX,f.y),.111,.251,.026,.007));
 float battens=hpBox(vec2(mod(stepX,.0555),f.y),.027,.14,.0031,.13);
 side+=.049*step(0.,d.x)*hpOn(battens,aa);
 side*=1.-.66*step(0.,d.x)*hpOn(seam,aa);
 side+=vec3(.073,.068,.055)*hpOn(hpBox(f,-.109,.268,.104,.0023),aa);
 side+=vec3(.15,.113,.084)*hpOn(hpBox(f,-.011,.138,.0026,.137),aa);
 side+=vec3(.248,.217,.17)*hpOn(hpBox(f,-.037,.224,.011,.012),aa);
 side+=vec3(.16,.103,.048)*hpOn(hpBox(f,-.035,.187,.015,.008),aa);
 side+=vec3(.133,.124,.118)*hpOn(hpBox(f,-.149,.16,.036,.012),aa)*step(.31,fract(f.x*121.));
 side*=.6+.4*hpOn(abs(f.y-.138)-.132,aa);
 c=mix(c,side,hpOn(box0,aa));
 c+=vec3(.179,.109,.071)*hpOn(hpBox(f,.12,.034,.11,.0029),aa)*step(.26,fract(f.x*41.));
 c+=vec3(.112,.133,.156)*hpOn(hpBox(f,.12,.228,.027,.014),aa)*step(.21,fract(f.x*136.));
 c=hpLamp(c,vec2(x+.595,h+.094),aa,1.72);
 c=hpLamp(c,vec2(x-.742,h+.122),aa,1.86);
 c*=1.-.22*smoothstep(.28,.96,length(p));
 c+=(hpRand(floor(p*1723.))-.5)*.016;
 return clamp(c,0.,1.);
}

 void main(){
  vec3 c=rc8Harbor(pt*range+drift);
  if(lamp>.5&&lamp<1.5)c=pow(c,vec3(.83))*vec3(.94,1.04,1.12);
  if(lamp>1.5)c=c*vec3(.45,.6,.78)+vec3(.018,.03,.054);
  gl_FragColor=vec4(c*(1.-.16*dot(pt,pt)),1.);
 }`}));
 harbor.frustumCulled=false;harbor.renderOrder=-99;
 scene.add(harbor,sun,fill);
 let current=null,stamp="",out=1;
 function remove(){
   if(!current)return;
   scene.remove(current.root);
   current.root.traverse(o=>{
    if(!o.isMesh)return;
    o.material.dispose();if(o!==current.model)o.geometry.dispose()
   });
   current=null
 }
 function apply(e,optic,finish){
   if(stamp===e.key+"/"+optic&&current){current.skin.value=finish;return}
   remove();
   const base=data[e.type],fit=rc6FitFor(e,optic)||{},root=new T.Group();
   const skin={value:finish},u={classicFinish:{value:e.line===2},theme:lamp,skin,viewScale:{value:e.type==='pistol'?2.04:1},
     lightVP:{value:new T.Matrix4()},lightNV:{value:new T.Matrix3()},depthKey:{value:null},softRange:{value:0}};
   const material=new T.ShaderMaterial({vertexShader:vMain,fragmentShader:btCut(fMain.replace('normalize(vec3(-camP.xy*.0049,1.))','normalize(-camP)')),uniforms:u});
   const model=new T.Mesh(rc6GeoFor(e.key,optic),material);
   model.frustumCulled=false;model.rotation.y=Math.PI/2;
   model.scale.setScalar(fit.scale??base[2]);model.position.set(0,fit.ty??base[3],fit.tz??base[4]);root.add(model);
   const item={id:e.type,rc7optic:optic,rc6fit:fit,root,views:[{}],slot:{ammo:1,magSize:1}};
   btGlass(item,{S:{adsE:1,hol:0,rwS:{x:0},flashT:0},studio:true},u);
   root.position.fromArray(item.views[0].ADS.p);item.btLens();
   scene.add(root);current={root,model,skin};stamp=e.key+"/"+optic;
   const angle=rc8AngleFor(optic,e.type);
   out=Math.tan(angle*Math.PI/360)/.57
 }
 function render(r,box,W,H,x,y,theme){
   if(!current||box.width<=1||box.height<=1)return;
   const old=r.getViewport(new T.Vector4());
   const w=box.width,h=box.height;
   cam.aspect=w/h;cam.updateProjectionMatrix();
   range.value.set(out*w/h,out);drift.value.set(x,y);lamp.value=theme;
   const a=r.autoClear;r.autoClear=false;
   try{
     const scale=old.z/W,sy=old.w/H;
     r.setViewport(box.left*scale,(H-box.top-h)*sy,w*scale,h*sy);
     r.render(scene,cam)
   }finally{r.setViewport(old);r.autoClear=a}
 }
 function dispose(){remove();harbor.material.dispose();harbor.geometry.dispose();scene.clear()}
 return {apply,render,dispose}
}

return {slReadMesh,slInflate64,getGeo,vMain,fMain,dress,btCut,armClip,rc8Live,rc7Object,rc7Look,rc7Hold,rc6LegacyGeo,rc6LegacyPose};

})();

/* SALTLINE | 06   /   articulated Blender skin */
