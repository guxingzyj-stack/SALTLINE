// The six suits share a pack plate, except 05 whose folded mantle covers it.
// Paint in bind space so each number follows its surface through every pose.
// In a squad the plate follows the HUD ID, while the colours follow the role.
const slSuitColors={
 '01':[[.19,.86,.68],[.74,.94,.89]],
 '02':[[.15,.70,1.],[.79,.96,1.13]],
 '03':[[1.,.73,.26],[1.09,1.045,.93]],
 '04':[[1.,.27,.105],[1.06,.9,.82]],
 '05':[[.715,.615,1.],[.87,.85,1.02]],
 '06':[[.98,.51,.115],[1.,1.,1.]]
};
const slSuitPaint=`
uniform float slRole,slCrewNo;
uniform vec3 slTrim,slShell;
vec3 slLamp(vec3 glow){
 return slRole>5.5?glow:mix(glow,slTrim*max(glow.g,glow.b),.46);
}
float slOct(vec2 p,vec2 size){
  vec2 d=abs(p)-size;
  return max(max(d.x,d.y),.707*(d.x+d.y+3.1));
}
float slStroke(vec2 p,vec2 a,vec2 b){
  vec2 v=b-a;
  return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.))-2.2;
}
float slDigit(vec2 p,float number){
  if(number<1.5){
    return min(slStroke(p,vec2(-4.,6.),vec2(1.,10.)),
               min(slStroke(p,vec2(1.,10.),vec2(1.,-10.)),slStroke(p,vec2(-4.,-10.),vec2(6.,-10.))));
  }
  vec2 tl=vec2(-5.6,10.),tr=vec2(5.6,10.),ml=vec2(-5.6,0.),mr=vec2(5.6,0.);
  vec2 bl=vec2(-5.6,-10.),br=vec2(5.6,-10.);
  float mid=slStroke(p,ml,mr);
  if(number>3.5&&number<4.5)return min(mid,min(slStroke(p,tl,ml),slStroke(p,tr,br)));
  float bars=min(mid,min(slStroke(p,tl,tr),slStroke(p,bl,br)));
  return min(bars,min(number>4.5?slStroke(p,tl,ml):slStroke(p,tr,mr),
                      number<2.5?slStroke(p,ml,bl):slStroke(p,mr,br)));
}
vec3 slPaint(vec3 a,vec3 p,float metal,float fabric){
  bool mantle=slRole>4.5&&slRole<5.5;
  vec2 q=vec2(-p.x,p.y-(mantle?705.:655.));
  float aa=clamp(.42*length(fwidth(q)),.45,2.);
  vec2 l=q+vec2(9.,0.),r=q-vec2(9.,0.);
  float zero=abs(slOct(l,vec2(5.9,10.)))-2.15;
  float six=min(max(abs(slOct(r,vec2(5.9,10.)))-2.15,min(7.9-r.y,r.x-1.)),
                abs(slOct(r+vec2(0.,4.),vec2(5.9,6.)))-2.15);
  float mask=mantle?step(109.,-p.z)*fabric:step(131.,-p.z);
  float number=slCrewNo>.5?slCrewNo:slRole;
  float digit=number>5.5?six:slDigit(r,number);
  float id=(1.-smoothstep(-aa,aa,min(zero,digit)))*mask;
  float stripe=max(abs(q.x)-16.,abs(q.y+17.)-1.6);
  float band=abs(p.y+.19*abs(p.x)-656.);
  float arm=smoothstep(105.,118.,abs(p.x))*smoothstep(.41,.6,metal);
  float bar=1.-smoothstep(4.-aa,4.+aa,band);
  bar+=1.-smoothstep(1.5-aa,1.5+aa,abs(band-10.));
  float amber=max((1.-smoothstep(-aa,aa,stripe))*mask,min(1.,bar)*arm);
  vec3 steel=mix(a*vec3(.87,.96,1.06),a*vec3(.98,1.015,1.055),metal);
  if(a.r>a.g&&a.g>a.b)steel=a*vec3(1.32,1.17,.9);
  steel=mix(steel,a*vec3(.79,.92,.99),fabric);
  steel=mix(steel*slShell,vec3(.94,.88,.71),id);
  return mix(steel,slTrim,amber);
}
`;

function slHeroLighting(T){
 const value=v=>({value:v});
 const uniforms={
  slSun:value(new T.Vector3(0,1,0)),slKey:value(new T.Color(1,1,1)),slSky:value(new T.Color(.5,.65,.82)),
  slNear:value(new T.Vector3()),slGlow:value(new T.Color(0,0,0)),slTime:value(0),slHorizon:value(new T.Color(0,0,0)),
  slShadow:value(null),slMatrix:value(new T.Matrix4()),slTexel:value(0),slWet:value(0),slCrewNo:value(0)
 };
 const shared=`
 #include <packing>
 uniform mat4 slMatrix;
 uniform sampler2D slShadow;
 uniform vec3 slSun,slKey,slSky,slNear,slGlow,slHorizon;
 uniform float slTime,slWet,slTexel;
 float slRead(vec3 p,vec2 off){
  float z=unpackRGBAToDepth(texture2D(slShadow,p.xy+off*slTexel));
  return smoothstep(-.00016,.00016,z-p.z+.00026);
 }
 float slVisibility(vec3 w,vec3 n){
  if(slTexel<=0.)return 1.;
  vec3 p=(slMatrix*vec4(w+.032*n,1.)).xyz;
  if(any(lessThan(p,vec3(.001)))||any(greaterThan(p,vec3(.999))))return 1.;
  return .25*(slRead(p,vec2(.65,.27))+slRead(p,vec2(-.65,-.27))
             +slRead(p,vec2(.27,-.65))+slRead(p,vec2(-.27,.65)));
 }
 vec3 slLocal(vec3 w,vec3 n){
  vec3 d=slNear-w;
  float dd=dot(d,d);
  return slGlow*(.17+.83*max(0.,dot(n,d)*inversesqrt(.001+dd)))/(1.+dd);
 }
 `;
 const output=`
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 `;
 const material=new T.ShaderMaterial({uniforms,vertexShader:`
 attribute vec4 coat;
 attribute vec3 tint;
 varying vec3 W,N,P,C;
 varying vec4 M;
 void main(){
  M=coat;C=tint;P=position;
  N=mat3(modelMatrix)*normal;
  vec4 w=modelMatrix*vec4(position,1.);
  W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
 }`,fragmentShader:shared+slSuitPaint+`
 varying vec3 W,N,P,C;
 varying vec4 M;
 float slNoise(vec3 p){p=fract(p*.11369);p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
 void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-W),r=reflect(-v,n);
  float met=M.x,cloth=step(.34,M.w)*(1.-step(.62,M.w));
  vec3 paint=slPaint(C,P,met,cloth);
  float detail=1.-smoothstep(2.,6.,length(fwidth(P)));
  // Resolve fine paint grain only where it spans a pixel. Fewer bright
  // outliers when a shoulder is moving across a low-resolution phone frame.
  float grain=(slNoise(floor(P*.65))-.5)*detail;
  float weave=sin((P.x+P.y)*1.2)*sin((P.y-P.z)*1.13);
  float ao=.28+.72*pow(M.z,1.55);
  float wet=slWet*smoothstep(-.48,.76,n.y+grain*.26)*(.5+.5*met)*(1.-.52*cloth);
  float rough=clamp(M.y+.11*grain-.19*wet+.085*(1.-detail),.13,.88);
  vec3 albedo=pow(max(paint,vec3(.0)),vec3(2.12))*(1.+.14*grain+.074*cloth*weave*detail);
  float nv=clamp(dot(n,v),0.,1.),edge=pow(1.-nv,3.);
  float sun=slVisibility(W,n),nl=max(dot(n,slSun),0.);
  vec3 key=slKey*sun;
  vec3 hemi=mix(vec3(.32,.259,.215)+.21*slHorizon,slSky,clamp(.65+.53*n.y,0.,1.));
  vec3 fill=slLocal(W,n);
  vec3 c=albedo*(hemi*(1.12-.23*wet)+key*(nl*.88+.04)+fill)*ao;
  float glint=pow(max(0.,dot(r,slSun)),mix(156.,12.,rough))*(.65+.35*detail);
  float gloss=.038+.26*met+.095*wet;
  float skyBand=exp(-abs(r.y-.39)*mix(13.,3.8,rough));
  float horizon=smoothstep(-.18,.54,r.y);
  c+=ao*gloss*(key*(glint*1.52+.08*nl*nl)+slSky*(.13*horizon+.42*skyBand)+.31*fill);
  c+=ao*(.12+.34*met+.09*wet)*edge*(slSky*(.37+.53*horizon)+key*nl);
  // A broad reflection from the bright part of the horizon remains visible
  // when the sun itself is behind a crane or a shipping container.
  float facing=smoothstep(-.45,.94,dot(r,slSun));
  float sunset=exp(-abs(r.y-.15)*4.)*(.11+.89*facing);
  c+=slHorizon*ao*(.047+.19*met+.105*wet)*(sunset+edge*(.3+1.05*facing)+.2*max(n.y,0.));
  float bead=pow(max(0.,grain*2.),9.);
  c+=(slSky+slHorizon)*wet*bead*(skyBand+.32)*.16;
  if(slCrewNo>.5){
    // Pair the seat's helmet tabs with the same ribbons on foot. Their
    // width tracks pixel coverage so distant heads don't produce speckles.
    float tape=max(abs(abs(P.x)-19.)-15.,abs(P.y+.12*abs(P.x)-790.)-5.);
    float aa=clamp(.5*fwidth(tape),.75,8.);
    float tag=(1.-smoothstep(-aa,aa,tape))*smoothstep(16.,28.,-P.z);
    vec3 accent=slTrim*slTrim;
    c=mix(c,accent*1.45+.045,tag);
    // A cool broad fill separates dark panels most strongly in shade.
    float shade=1.-sun*nl;
    c+=ao*shade*(.011*slSky+(.15+.1*met)*albedo+.038*edge*slTrim);
  }
  if(M.w>.72){
    vec3 lens=slLamp(C)*vec3(.58,1.54,1.72);
    if(slCrewNo>.5)lens=mix(lens,slTrim*slTrim*1.72,.67);
    c=mix(c,lens*(1.+.068*sin(slTime*2.7+P.y*.038)),M.w);
  }
  gl_FragColor=vec4(c,1.);
 `+output+'}'});
 // Preserve each finish's artwork but bring the lighting into the same
 // exposure as the suit. camP and N come from the gallery's view-space shader.
 const itemFragment=shared+BTGame.fMain.replace('gl_FragColor=vec4(c,1.);',`
  vec3 wn=normalize(N*mat3(viewMatrix)),wp=cameraPosition+camP*mat3(viewMatrix);
  vec3 incident=slKey*slVisibility(wp,wn)*max(0.,dot(wn,slSun));
  c=pow(max(c,vec3(.0)),vec3(2.1))*(.21+.76*slSky+.62*incident+slLocal(wp,wn));
  gl_FragColor=vec4(c,1.);
 `+output);
 function update(n,time){
  const u=uniforms,r=n.render,light=r.sun,shadow=light?.shadow;
  const member=n.player.team==='salt'?n.player:n.squad?.active;
  u.slCrewNo.value=member?member.id+1:0;
  const sky=r.sky?.material?.uniforms,flash=sky?.uFlash?.value||0;
  if(r.sunDir)u.slSun.value.copy(r.sunDir);
  const day=Math.min(1,(light?.intensity??8)/12);
  if(light)u.slKey.value.copy(light.color).multiplyScalar(light.intensity*.235);
  u.slSky.value.setRGB(.34+.32*day,.445+.35*day,.586+.42*day);
  u.slHorizon.value.setRGB(0,0,0);
  if(sky?.uHor){
   const h=sky.uHor.value;
   u.slHorizon.value.setRGB(h.r??h.x,h.g??h.y,h.b??h.z);
  }
  if(sky?.uZen){
   const zen=sky.uZen.value;
   u.slSky.value.add(zenith.setRGB(zen.r??zen.x,zen.g??zen.y,zen.b??zen.z).multiplyScalar(.24));
  }
  if(flash)u.slSky.value.addScalar(.95*flash);
  const p=n.player.pos;
  const inside=n.level?.interiorBoxes?.some(({min,max})=>min&&max&&
   p.x>min.x&&p.x<max.x&&p.z>min.z&&p.z<max.z&&p.y+1.28<max.y);
  if(inside){u.slSky.value.multiplyScalar(.72);u.slHorizon.value.multiplyScalar(.1)}
  u.slWet.value=inside?0:Math.min(1,Math.max(0,((r.post?.wet||0)-.16)*1.19));
  u.slTime.value=time;
  u.slTexel.value=shadow?.map?1/shadow.map.width:0;
  u.slShadow.value=shadow?.map?.texture||null;
  if(shadow)u.slMatrix.value=shadow.matrix;
  // Only the strongest nearby transient light is needed at this scale.
  let nearest=null,score=0;
  const at=rootPoint.copy(n.player.pos);at.y+=1.28;
  for(const light of r.lightPool?.lights||n.scene.children||[]){
   if(!light.isPointLight||!light.userData.busy||!light.visible||light.intensity<=0)continue;
   const d=light.position.distanceToSquared(at);
   if(d>Math.min(light.distance||9,9)**2)continue;
   const k=light.intensity/(1+d);
   if(k>score){nearest=light;score=k}
  }
  u.slGlow.value.setRGB(0,0,0);
  if(nearest){
   u.slNear.value.copy(nearest.position);
   u.slGlow.value.copy(nearest.color).multiplyScalar(Math.min(5,score)*(1+nearest.position.distanceToSquared(at))*.46)
  }
 }
 const rootPoint=new T.Vector3(),zenith=new T.Color();
 return {uniforms,material,itemFragment,update};
}

// Shadow-only ellipsoids use the same joints as the visible suit. Their
// instanced depth pass replaces a second draw of the entire high-detail mesh.
function slHeroShadows(T,root,parts){
 const v=new T.Vector3(),w=new T.Vector3(),m=new T.Matrix4();
 const bounds=Object.values(parts).map(part=>({part,shape:new T.Matrix4()}));
 function fit(){
  for(const {part,shape} of bounds){
  const g=part.geometry;
  if(!g.boundingBox)g.computeBoundingBox();
  g.boundingBox.getSize(v).multiplyScalar(.46);
  shape.makeScale(v.x,v.y,v.z);
  shape.setPosition(g.boundingBox.getCenter(v));
  }
 }
 fit();
 const proxy=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.ShaderMaterial({
  colorWrite:false,depthWrite:false,vertexShader:'void main(){gl_Position=vec4(2.,2.,2.,1.);}',
  fragmentShader:'void main(){gl_FragColor=vec4(0.);}'
 }),bounds.length);
 proxy.name='Suit / shadow';proxy.frustumCulled=false;proxy.castShadow=true;
 root.add(proxy);
 const plane=new T.PlaneGeometry(210,284);
 const feet=[-1,1].map(side=>{
  const contact=new T.Mesh(plane,new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{opacity:{value:0}},
   vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 vUv;uniform float opacity;void main(){vec2 q=vUv*2.-1.;gl_FragColor=vec4(.005,.008,.012,opacity*(1.-smoothstep(.02,1.,dot(q,q))));}'
  }));
  contact.rotation.x=-Math.PI/2;contact.name='Suit / contact';root.add(contact);
  return {contact,side,boot:side<0?parts.bootR:parts.bootL};
 });
 function update(n,air){
  // A seated pose drives the cabin shader via the joint matrices, but its
  // feet are inside the vehicle. Never cast a standing contact onto the road.
  const p=n.player,active=n.squad?.active,seated=p.seat>=0;
  const distant=p.team==='salt'&&active&&p!==active&&p.pos.distanceToSquared(active.pos)>24*24;
  proxy.visible=!(seated||distant);
  if(!proxy.visible){
   if(seated)for(const {part} of bounds)part.updateMatrix();
   for(const {contact} of feet)contact.visible=false;
   return;
  }
  for(let i=0;i<bounds.length;i++){
   const {part,shape}=bounds[i];part.updateMatrix();
   proxy.setMatrixAt(i,m.multiplyMatrices(part.matrix,shape));
  }
  proxy.instanceMatrix.needsUpdate=true;
  if(air>=.5){
   for(const {contact} of feet)contact.visible=false;
   return;
  }
  root.updateMatrix();
  for(const {contact,side,boot} of feet){
   v.set(side*82,82,0).applyMatrix4(boot.matrix);
   w.copy(v).applyMatrix4(root.matrix);
   const floor=n.physics.groundHeight?.(w.x,w.z,root.position.y+.15)??root.position.y;
   const level=(floor-root.position.y)/root.scale.y;
   const opacity=.67*Math.max(0,1-air*2)*Math.max(0,1-Math.max(0,v.y-82-level)/69);
   contact.visible=opacity>.005&&Math.abs(level)<66;
   contact.position.set(v.x,level+3,v.z+13);
   contact.material.uniforms.opacity.value=opacity;
  }
 }
 function dispose(){
  proxy.dispose();proxy.geometry.dispose();proxy.material.dispose();plane.dispose();
  for(const f of feet)f.contact.material.dispose();
 }
 return {update,dispose,fit};
}
