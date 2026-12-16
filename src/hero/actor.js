function slHeroModel(T,field=false,crop,theme,initialRole=slHeroSelected(),initialParts=null){
 const V=T.Vector3,Q=T.Quaternion,vec=(x=0,y=0,z=0)=>new V(x,y,z),pt=(x,y,z=0)=>new V(x,1088-y,z),rot=(x=0,y=0,z=0)=>new Q().setFromEuler(new T.Euler(x,y,z,"YXZ")),
 root=new T.Group(),parts={},bound=crop||{value:new T.Vector4(0,0,32768,32768)};
 const clipping=field?"":"if(any(lessThan(gl_FragCoord.xy,clip12.xy))||any(greaterThan(gl_FragCoord.xy,clip12.zw)))discard;";
 const light=field?slHeroLighting(T):null;
 const material=light?.material||new T.ShaderMaterial({uniforms:{clip12:bound,slMood:theme||{value:0}},vertexShader:`
 attribute vec4 coat;
 attribute vec3 tint;
 varying vec3 N,P,C,V;
 varying vec4 M;
 void main(){
  M=coat;C=tint;P=position;N=normalMatrix*normal;
  vec4 v=modelViewMatrix*vec4(position,1.);V=-v.xyz;
  gl_Position=projectionMatrix*v;
 }`,fragmentShader:`
 uniform float slMood; uniform vec4 clip12;
 ${slSuitPaint}
 varying vec3 N,P,C,V;
 varying vec4 M;
 float fleck(vec3 p){p=fract(p*.11369);p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
 float lobe(vec3 n,vec3 v,vec3 l,float r){
   float a=clamp(dot(n,normalize(v+l)),0.,1.);
   return pow(a,5.+81.*(1.-r)*(1.-r));
 }
 void main(){
   ${clipping}
   vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
   vec3 a=normalize(vec3(-.56,.89,.46)),b=normalize(vec3(.67,.49,-.59)),c=normalize(vec3(.83,-.15,.58));
   float grain=fleck(floor(P*1.85))-.5;
   float met=M.x,s=M.y+grain*.07,f=pow(1.-max(dot(n,v),0.),3.);
   float ao=.23+.77*pow(M.z,1.33);
   float key=max(dot(n,a),0.),rim=max(dot(n,b),0.);
   vec3 light=vec3(.53,.595,.688)+vec3(.71,.68,.64)*key+vec3(.27,.33,.4)*max(dot(n,c),0.)+.15*n.y;
   float woven=step(.34,M.w)*(1.-step(.62,M.w));
   vec3 base=slPaint(C,P,met,woven)*(1.+.077*grain+.058*woven*sin(2.84*(P.y-P.x+P.z))*sin(2.62*(P.x+P.y)));
   vec3 outColor=base*light;
   float metal=mix(.17,1.,met);
   float soft=exp(-abs(r.y-.74)*7.)*(1.-s)*(.43+.57*abs(r.x));
   float streak=pow(max(dot(r,normalize(vec3(-.81,.36,.51))),0.),84.);
   outColor+=metal*(vec3(.91,.96,1.)*(soft*.5+.41*lobe(n,v,a,s)+streak*.34)+vec3(.55,.78,1.)*.25*lobe(n,v,c,s));
   outColor+=vec3(.6,.835,1.)*(.35+.65*met)*(.5*rim*rim+.69*lobe(n,v,b,s)+f*(.29+.35*n.y));
   outColor+=vec3(1.,.79,.6)*pow(max(0.,dot(n,normalize(vec3(-1.,.13,-.62)))),4.)*.25;
   outColor*=ao;
   if(slMood>.5&&slMood<1.5)outColor=outColor*vec3(1.32,1.25,1.18)+vec3(.069,.061,.05)*ao;
   if(slMood>1.5)outColor=outColor*vec3(.57,.68,.84)+vec3(.012,.136,.19)*rim;
   if(M.w>.72)outColor=mix(outColor,slLamp(C)*vec3(1.12,1.17,1.22)+.08*f,M.w);
   gl_FragColor=vec4(outColor,1.);
 }`});
 const pigment=material.uniforms;
 pigment.slRole={value:6};pigment.slTrim={value:vec()};pigment.slShell={value:vec()};
 let role=null,display=null,disposed=false;
 for(const k of Object.keys(sl12Blocks)){
  const mesh=parts[k]=new T.Mesh(sl12Skin(T,k),material);root.add(mesh)
 }
 const disc=new T.Mesh(new T.PlaneGeometry(520,342),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{clip12:bound},
  vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:`uniform vec4 clip12;varying vec2 vUv;void main(){${clipping}vec2 u=vUv*2.-1.;float d=length(u);gl_FragColor=vec4(.008,.015,.029,.54*(1.-smoothstep(.08,1.,d)));}`}));
 disc.rotation.x=-Math.PI/2;disc.position.y=1;if(!field)root.add(disc);
 const shadows=field?slHeroShadows(T,root,parts):null;
 const carryUniform={value:new T.Matrix4()};
 const studio=field?new T.ShaderMaterial({
    uniforms:{
      ...light.uniforms,slCarry:carryUniform,
      theme:{
        value:0
      },skin:{
        value:0
      },classicFinish:{
        value:false
      },viewScale:{
        value:1
      },lightVP:{
        value:new T.Matrix4()
      },lightNV:{
        value:new T.Matrix3()
      },softRange:{
        value:0
      },depthKey:{
        value:null
      }
    },vertexShader:slPanelShader(BTGame.vMain),
 fragmentShader:light.itemFragment}):null;
 const item=new T.Mesh(parts.handR.geometry,material);item.visible=false;item.name="Loadout";root.add(item);
 // A transform on the animated hand drives the model's own tagged vertices.
 const cell=new T.Group();cell.name='Panel socket';cell.visible=false;parts.handL.add(cell);
 const panel=slPanelRig(T,cell,item,parts.handL);
 carryUniform.value=panel.matrix;
 const flex=new T.Vector2();
 const glove=slGloveMaterial(T,material,flex);
 parts.handL.material=glove;
 let previewMaterial=null;
 const grab=new Q();
 // The wrist display has a transparent emitting surface and follows foreL.
 // Share its geometry between roles and keep it out of the opaque suit pass.
 const screenMaterial=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true,
  uniforms:{clip12:bound},
  vertexShader:`
   attribute vec4 coat;attribute vec3 tint;varying vec4 signalColor;
   void main(){
    signalColor=vec4(tint,coat.w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   uniform vec4 clip12;varying vec4 signalColor;
   void main(){
    ${clipping}
    gl_FragColor=signalColor;
    ${field?'gl_FragColor.rgb=pow(signalColor.rgb,vec3(2.1))*1.65;\n#include <tonemapping_fragment>\n#include <colorspace_fragment>':''}
   }`
 });
 // Optional reduced pieces are owned by the current squad. The keyed
 // originals continue through the normal gallery/field reference counter.
 let borrowed=null;
 function setRole(id,shared=null){
  const info=slRoleIndex.get(id);
  if(!info||disposed||(id===role&&shared===borrowed))return role;
  const pending={};
  try{
   for(const k of Object.keys(parts))pending[k]=shared?.[k]||slRolePart(T,k,info.parts[k]);
   if(info.parts.holo)pending.holo=slRolePart(T,'holo',info.parts.holo);
  }catch(error){
   for(const g of Object.values(pending))slReleasePart(g);
   throw error;
  }
  for(const [k,mesh] of Object.entries(parts)){
   slReleasePart(mesh.geometry);
   mesh.geometry=pending[k];
   mesh.name=id+'  /  '+k;
  }
  if(display){
   display.removeFromParent();slReleasePart(display.geometry);display=null;
  }
  if(pending.holo){
   display=new T.Mesh(pending.holo,screenMaterial);display.name='Wrist display';
   parts.foreL.add(display);
  }
  role=id;borrowed=shared;
  root.name=id+'  /  '+info.name;
  const [trim,shell]=slSuitColors[id];
  pigment.slRole.value=Number(id);pigment.slTrim.value.fromArray(trim);pigment.slShell.value.fromArray(shell);
  shadows?.fit();
  return role;
 }
 setRole(initialRole,initialParts);
 const start=vec(),support=vec();
 let key="",small=false,art=null,style=slHandlingStyles.rifle,table=ft;
 function equip(geo,entry,mat){
   if(!geo||!entry||!mat){
    item.visible=cell.visible=false;art=null;key="";style=slHandlingStyles.rifle;
    small=false;table=ft;panel.matrix.identity();return
   }
   item.visible=true;
   if(field){
    studio.uniforms.skin.value=mat.uniforms.skin.value;
    studio.uniforms.classicFinish.value=entry.line===2;
   }else if(!previewMaterial){
    // Keep the standalone gallery mesh completely independent of this clip.
    previewMaterial=new T.ShaderMaterial({
     uniforms:{...mat.uniforms,slCarry:carryUniform},
     fragmentShader:mat.fragmentShader||BTGame.fMain,vertexShader:slPanelShader(BTGame.vMain)
    });
   }
   if(item.geometry===geo&&key===entry.key)return;
   key=entry.key;item.material=studio||previewMaterial;item.geometry=geo;
   const [x,y,w,h,center,[width,gx,gy,lx,ly]]=sl12Metrics[key];
   const co=geo.userData.rc6Centre||vec(),sc=width/w;
   small=entry.type==='pistol';
   table=small?It:ft;style=slHandlingProfile(entry);
   start.set(x+w*gx+(center?.[0]||0)-co.x,y-h*gy+(center?.[1]||0)-co.y,0);
   support.set((lx-gx)*width,(gy-ly)*h*sc,0);
   item.scale.setScalar(sc);
   art=slArtBindings(T,geo,start,sc,support,small);
   support.copy(art.palm);panel.matrix.identity();cell.visible=false;
   grab.copy(rot(-.12-style.brace,.06-style.brace,style.hand));
 }
 function joint(name,bind,to,q){
   const ob=parts[name];ob.quaternion.copy(q);ob.position.copy(to).sub(bind.applyQuaternion(q))
 }
 function link(name,bind,end,from,to,twist=0){
   const d=to.clone().sub(from).normalize(),q=new Q().setFromUnitVectors(end.sub(bind).normalize(),d);
   if(twist)q.premultiply(new Q().setFromAxisAngle(d,twist));
   joint(name,bind,from,q)
 }
 function bend(a,b,pole,l,h){
   let axis=b.clone().sub(a),d=Math.max(.01,axis.length());axis.normalize();
   // A tightly folded elbow can project past the wrist along the bend axis.
   const x=Math.max(-l,Math.min(l,(l*l+d*d-h*h)/(2*d))),t=Math.sqrt(Math.max(0,l*l-x*x));
   pole.addScaledVector(axis,-pole.dot(axis)).normalize();
   return a.clone().addScaledVector(axis,x).addScaledVector(pole,t)
 }
 const saturate=x=>Math.max(0,Math.min(1,x));
 const ease=(x,a,b)=>{const t=saturate((x-a)/(b-a));return t*t*(3-2*t)};
 const upper=Math.hypot(23,131),lower=Math.hypot(10,117);
 const thigh=Math.hypot(19,152,3),shin=Math.hypot(14,169,3);
 function pose({time=0,combat=0,pitch=0,walk=0,phase=0,strideX=0,strideZ=1,crouch=0,air=0,run=0,
                reload=0,reloadWeight=1,empty=false,turn=0,land=0,kick=0,hurt=0,swap=0,shoulderSide=0}={}){
  // Normalized animation tracks are sampled from the session clock. The
  // incoming weight can decay at any phase if a different action takes over.
  const equipped=item.visible;
  if(!equipped){reloadWeight=0;kick=swap=0}
  const weight=saturate(reloadWeight)*(1-.85*swap);
  const clip=slHandlingSample(style,table,reload,empty,weight,ease);
  const {raise,reachOut,gather,pulse,settle,glance,follow}=clip;
  // Bring the silhouette out from behind the backpack on the chosen side.
  // Rotate the entire upper pose together, preserving the two palm contacts.
  const present=-shoulderSide*(shoulderSide<0?.74:.53)*raise;
  flex.set(clip.fingers,art?clip.move*saturate((art.size.z-16)/25):0);
  const m=combat,c=crouch,r=run,planted=1-air,u=walk*planted,hop=air,step=Math.sin(phase);
  const bob=1.58*Math.sin(time*1.65),swing=step*u,strafe=strideX*u,lateral=Math.abs(strafe);
  const breath=(field?1:walk)*(1-.65*u)*Math.sin(time*1.65-.42);
  const sway=Math.cos(phase)*u,recoil=kick*(1-raise)*(1-swap);
  const compress=land*(1-.55*c),balance=.45*turn+.7*strafe;
  // Half a cycle from one contact to the other. At phase zero the left
  // boot swings past the right and weight rests on the right hip.
  const pivotTurn=turn*planted*(1-walk),shuffle=Math.abs(pivotTurn);
  const transfer=sway+.38*Math.cos(phase)*shuffle;
  const load=.5-.5*Math.cos(2*phase-.43);
  const forward=swing*strideZ,drift=sway*strideZ;
  const down=5+169*c+14*hop+u*(25+12*r-15*c+(19+13*r-11*c)*load)
      +6*shuffle*load+37*compress+10*reachOut+5*hurt-1.6*breath;
  const hips=pt(0,685+down,-42*c-8*r+5*hop-12*compress+3*u*Math.sin(2*phase));
  hips.x=-(13-3*c-3*r)*transfer-3*swing+6*reachOut-6*turn;
  const hipQ=rot(.09*c+.07*compress+.036*u+.02*u*load,
                 -(.13+.035*r-.036*c)*forward-.025*drift-.082*m+.06+.21*strafe+.10*turn-.085*raise+.31*present,
                 -.038*transfer-.035*reachOut),pelvis=pt(0,685);
  const off=(p,base,loc,q)=>p.sub(base).applyQuaternion(q).add(loc);
  const travel=slHeroStepDistance(r,c,strideX,strideZ)*(820/1.86);
  const feet=[];
  for(const s of [-1,1]){
   const path=slHeroFootCycle(phase,s,r,c,strideX,strideZ,travel);
   const arc=path.arc,roll=u*path.roll;
   // Pivot around the sole, 77 units ahead of the ankle or 55 behind.
   const pitchFoot=roll+hop*(s<0?.48:.18)+.13*arc*shuffle;
   const rollUp=Math.max(0,(pitchFoot>0?78:-56)*Math.sin(pitchFoot)-82*(1-Math.cos(pitchFoot)));
   const lift=rollUp+arc*(u*(29+40*r-14*c+4*lateral)+19*shuffle)+hop*(s<0?47:20);
   const span=82+15*c-u*(14+6*r)+lateral*(45+9*r)+5*compress;
   const sideStep=strafe*path.sideStep;
   const reach=strideZ*u*path.reach;
   const pivot=s*pivotTurn*path.pivot;
   const lead=(13+24*m)*(1-.81*u)+12*lateral+hop*32;
   const foot=pt(s*span+sideStep,1006-lift,s*lead-30*c+reach+pivot+21*Math.sin(roll));
   const yawFoot=s*(.105+.07*c-.052*u)+.32*strafe-.085*turn*planted-pivot*s*.006;
   // Lower the pelvis smoothly before either knee locks. Evaluating this
   // before the spine keeps the head and held items on the same skeleton.
   const hip=off(pt(s*49,685),pelvis,hips,hipQ);
   const dx=hip.x-foot.x,dz=hip.z-foot.z;
   const maxY=Math.sqrt(Math.max(0,(thigh+shin-6)**2-dx*dx-dz*dz));
   const excess=hip.y-foot.y-maxY;
   hips.y-=Math.max(0,excess)+Math.max(0,12-Math.abs(excess))**2/48;
   feet.push({foot,pitchFoot,yawFoot});
  }
  const anchor=off(pt(0,588),pelvis,hips,hipQ);
  const aimPitch=pitch*(1-.78*raise-.62*swap*(1-raise));
  const bodyQ=rot(.048+.24*c+.15*r+.052*u+.021*u*load-.29*aimPitch+.007*bob+.14*compress+.06*hop+.115*reachOut-.08*recoil+.075*hurt,
    -.04-.22*m+(.065+.035*r)*forward-.016*drift+.115*turn+.15*raise+.14*reachOut+.09*pulse-.055*swap+.085*hurt+present,
    .026*transfer+.045*m-.055*strafe+.09*turn-.08*reachOut+.055*raise-.035*settle-.09*hurt);
  const torso=p=>off(p,pt(0,588),anchor,bodyQ);
  joint("waist",pelvis.clone(),hips,hipQ);
  for(const k of ["chest","pack"])joint(k,pt(0,588),anchor,bodyQ);
  joint("head",pt(0,390),torso(pt(0,390)),rot(
    .083-.68*aimPitch+.08*c+.04*r+.014*u*(1-load)+.31*glance+.105*compress-.04*recoil+.1*swap-.06*hurt,
    -.025+.035*Math.sin(.63*time)-.04*m-.18*turn+.24*reachOut-.17*raise+.11*hurt+.64*present,
    .009*transfer+.06*balance-.105*glance+.055*pulse+.1*hurt));
  const jog=r*(1-.8*raise),bobArm=u*Math.cos(phase*2-.45)*(2+5*r);
  const {hold,shift,raise:tilt,brace}=style;
  const grip=torso(pt(-36-23*m+hold[0]+(shift[0]+68)*raise-10*reachOut+7*gather-12*swap+4*sway,
    536-88*m-hold[1]+24*jog-bob-shift[1]*raise+10*reachOut-9*pulse+6*settle+77*swap
      +12*hop+13*compress-9*recoil+9*hurt+bobArm-3*follow,
    119-20*m+hold[2]-13*jog+shift[2]*raise+5*gather-14*recoil+12*swap-8*hurt+2*breath));
  const q=rot(-.06*m+tilt[0]*raise+.09*reachOut-.11*pulse+.09*swap+.045*turn+.08*follow,
    -.14-1.34*m+.30*jog+(tilt[1]+.21)*raise+.09*gather-.08*turn+.22*swap-.12*follow+present,
    -.619*(1-m)+.012*m-(.27+.43*brace)*jog+.009*bob+.019*swing+tilt[2]*raise+.075*reachOut
      -.09*pulse-.065*settle-.86*swap+.112*recoil-.135*compress-.1*hurt-.1*hop+.12*follow);
  const lean=rot(-.72*Math.min(1.04,Math.max(-1.09,aimPitch)));
  if(present)lean.premultiply(rot(0,present)).multiply(rot(0,-present));
  const centre=torso(pt(-54,427,38));
  grip.sub(centre).applyQuaternion(lean).add(centre);q.premultiply(lean);
  if(!equipped){
   q.copy(rot(.08,-.2,-.51));
   grip.copy(torso(pt(-140,635-25*r,35+42*swing)));
  }
  item.quaternion.copy(q);
  item.position.copy(grip).sub(start.clone().multiplyScalar(item.scale.x).applyQuaternion(q));
  const front=support.clone().applyQuaternion(q).add(grip);
  if(!equipped)front.copy(torso(pt(140,635-25*r,35-42*swing)));

  for(const s of [-1,1]){
   const side=s<0?'R':'L',G=s<0?grip:front;
   const shoulder=torso(pt(108*s,425)),elbow0=pt(s*131,556),wrist0=pt(s*141,673);
   const hq=q.clone(),palmEnd=vec(s<0?-26:16-28*m,s<0?0:-18,s<0?3:-4);
   if(s===1&&equipped){
    const rest=rot(-brace-.12*strafe,.02+.06*brace,small?-.42:-.052);
    hq.multiply(rest);
    // Slide the palm only along the model's long axis when the elbow reaches
    // full extension. Solve this before blending the departure and return.
    const wg=front.clone().add(palmEnd.clone().applyQuaternion(hq)).sub(shoulder);
    if(wg.lengthSq()>243*243&&!small){
     const shift=vec(1,0,0).applyQuaternion(q),d1=shift.dot(wg);
     const gap=Math.min(Math.max(d1-Math.sqrt(Math.max(0,d1*d1+243*243-wg.lengthSq())),0),70);
     front.addScaledVector(shift,-gap);
    }
    if(clip.move>0){
     const dock=art.centre.clone().applyQuaternion(q).add(grip);
     const [px,py,pz]=style.hip;
     const pocket=off(vec(px,py,pz),pelvis,hips,hipQ);
     // Meet the model first, then follow separate out-and-back curves. The
     // socket and fingers rotate with the hand through the entire sweep.
     const handQ=q.clone().multiply(grab);
     const sideArc=4*clip.move*(1-clip.move);
     front.lerp(dock,clip.move);
     front.x+=sideArc*(19+24*brace);
     front.y-=sideArc*(13+28*brace);
     hq.slerp(handQ,clip.move);
     if(clip.carrying){
      const [wide,depth]=style.sweep;
      front.lerp(pocket,reachOut);
      front.x+=clip.sweep*wide*(.78+.35*clip.back);
      front.z+=clip.sweep*depth*(.64+.76*clip.back);
      front.y-=clip.sweep*(19+24*brace)*(1-.6*clip.back);
      hq.premultiply(rot(-(.34+.35*tilt[0])*reachOut+.12*clip.sweep,
                         (.88-brace*2)*reachOut-.22*clip.sweep,
                         -(.14+.53*tilt[2])*reachOut+.22*clip.sweep*(1-2*clip.back)));
     }
    }
   }
   const wrist=G.clone().add(palmEnd.applyQuaternion(hq));
   const distance=wrist.distanceTo(shoulder);
   if(distance>upper+lower-1){
    const adjust=shoulder.clone().sub(wrist).multiplyScalar(1-(upper+lower-1)/distance);
    wrist.add(adjust);G.add(adjust);
    if(s<0){item.position.add(adjust);front.add(adjust)}
   }
   const pole=vec(s*(.79+.42*raise+.17*hop+.22*swap),-1+.28*raise,-.39-.36*reachOut);
   const elbow=bend(shoulder,wrist,pole,upper,lower);
   link('arm'+side,pt(108*s,425),elbow0.clone(),shoulder,elbow,.1*s);
   link('fore'+side,elbow0,wrist0,elbow,wrist,s*(.57-.18*m));
   joint('hand'+side,vec(),G,hq);
   const hip=off(pt(s*49,685),pelvis,hips,hipQ);
   const {foot,pitchFoot,yawFoot}=feet[s<0?0:1];
   const knee=bend(hip,foot,vec(.13*s+.8*yawFoot,.12,1),thigh,shin);
   link('thigh'+side,pt(49*s,685),pt(s*68,837,3),hip,knee);
   link('shin'+side,pt(s*68,837,3),pt(s*82,1006),knee,foot);
   joint('boot'+side,pt(s*82,1006),foot,rot(pitchFoot,yawFoot))
  }
  panel.update(art,grab,clip.carrying,weight);
  disc.visible=air<.18;
 }
 function environment(n,time,air){light?.update(n,time);shadows?.update(n,air)}
 function dispose(){
  if(disposed)return;
  disposed=true;root.removeFromParent();
  for(const p of Object.values(parts))slReleasePart(p.geometry);
  if(display)slReleasePart(display.geometry);
  screenMaterial.dispose();material.dispose();studio?.dispose();shadows?.dispose();
  previewMaterial?.dispose();glove.dispose();disc.geometry.dispose();disc.material.dispose();
 }
 return {root,parts,item,cell,equip,pose,environment,dispose,setRole,get role(){return role},get reloadDuration(){return table.tac},get motion(){return {style,art,flex,carry:panel.matrix}}}
}

// Camera implementation follows in hero/camera.js. The HUD uses its render projection.
