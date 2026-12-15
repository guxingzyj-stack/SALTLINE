const gameVS=vMain.replace('void main(){',`
attribute float btPanel;
uniform mat4 btAnim;
uniform float btShown;
void main(){
 vec3 location=position;
 if(btPanel>.5){
  if(btShown<.5){gl_Position=vec4(2.,2.,2.,1.);return;}
  location=(btAnim*vec4(position,1.)).xyz;
 }
`).replace('modelViewMatrix*vec4(position,1.)','modelViewMatrix*vec4(location,1.)')
.replace('n=normalMatrix*normal;', 'n=normalMatrix*(btPanel>.5?mat3(btAnim)*normal:normal);');
const gameFS=fMain.replace(/float falloff\(\)\{[\s\S]*?\n\}/,'float falloff(){return 1.;}')
.replace('normalize(vec3(-camP.xy*.0049,1.))','normalize(-camP)')
.replace('uniform float viewScale;', 'uniform float viewScale,btWet,btGlow,btPulse;')
.replace('gl_FragColor=vec4(c,1.);',`
 if(style!=3 && style!=4){
   float bright=smoothstep(.44,.76,base.r);
   float lambert=max(0.,dot(N,normalize(vec3(-.46,.65,.45))));
   c=mix(c,vec3(dot(c,vec3(.299,.587,.114))),.24);
   c*=mix(.72+.10*lambert,.88,bright);
   c+=vec3(.094,.049,.018)*max(0.,-N.x)*(.4+.6*wave)*(.2+fres);
   c+=vec3(.04,.028,.016)*edge;
   if(dawn>=0)c=c*1.065+vec3(.012,.013,.016)*(.55+top);
 }else if(style==4)c*=.84;
 c=mix(c,c*vec3(.83,.87,.93)+spec*.021,btWet*.63);
 if(style==3)c*=btGlow;
 c+=vec3(.23,.155,.059)*btPulse*(.15+max(.0,N.y+N.z*.33));
 vec3 linearCol=pow(max(vec3(.005),c),vec3(2.23));
 gl_FragColor=vec4(linearCol*(style==3?2.12:1.03),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
`);
// Curves and contact poses are evaluated directly from the animation clock.
function btMotion(w,ctx){
 const m=w.holds, c=w.btCarry, base=c.position.clone(),id=w.id;
 const settings={
 // Art-space centre, touch point, local slope, size of the supporting palm, forearm alignment.
 rifle:   [[-.146,-.119],[-.187,-.155],.69,.003,[.014,-.004],[-.004,-.04],[.112,-.028,-.373],[.255,.415,-.633],.002,1],
 shotgun: [[-.078,-.156],[-.098,-.156],0,.009,[.002,-.05],[.002,-.083],[.124,-.028,-.366],[.255,.355,-.53],-.055,.88],
 railgun: [[-.081,-.086],[-.115,-.086],0,.008,[.026,-.013],[.014,-.086],[.129,-.028,-.387],[.236,.394,-.582],-.027,1.03],
 lmg:     [[-.140,-.115],[-.196,-.135],0,.037,[-.008,.014],[-.007,-.104],[.137,-.023,-.421],[.209,.417,-.491],.026,1.08]
 };
 const [centre,foot,bend,width,right,left,hold,turn,phase,weight]=w.rc6fit?.motion||settings[id];
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),rot=(x,y=0,z=0)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
 const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t);
 const S=(a,b,t)=>smooth((t-a)/(b-a));
 const bump=(a,b,c,t)=>S(a,b,t)*(1-S(b,c,t));
 const q=new T.Quaternion(),p=V(),v=V(),f=V(),ee=new T.Euler();
 const axis=m.shapes.magAxis(.15),mc=m.shapes.plate;
 const pinchOff=V(0,-.15,axis.z), ca=m.carry;
 const anchored=(j,ref,pt,ax,side)=>{
    const r=rot(ax);
    const o=j.p.clone().sub(ref).applyQuaternion(r).add(V(-side,...pt));
    return {p:o,q:r.multiply(j.q),pose:j.pose}
 };
 const pinch=anchored(m.pinch,pinchOff,centre,bend-axis.tilt,width);
 const cup=anchored(ca,mc,foot,(id==='rifle'?.78:0)-m.shapes.magTilt,0);
 const reach=id==='shotgun'||id==='railgun'?cup:pinch;
 const fore={p:m.fore.p.clone().add(V(-.003,...left)),q:m.fore.q,pose:m.fore.pose};
 const endpoint=w.btCarry.position.clone(),motionQ=q.clone();
 // The new silhouettes have different lower edges. A short recessed colour band
 // continues the graphic underneath each plate while the animated layers separate.
 const side=id==='lmg',small=id==='shotgun',slim=id==='railgun';
 const [cy,cz,wd,hh,deep]=w.rc6fit?.tail||(side?[-.038,-.136,.061,.037,.139]:small?[-.041,-.157,.041,.065,.064]:slim?[-.020,-.087,.033,.061,.061]:[-.033,-.077,.026,.037,.062]);
 const tail=new T.Group();tail.position.set(0,cy,cz).sub(base);c.add(tail);
 const lowM=new T.MeshStandardMaterial({color:0x242b30,metalness:.27,roughness:.53}),rimM=new T.MeshStandardMaterial({color:0x596270,roughness:.39,metalness:.52});
 for(const [y,a,g,h,material] of [[0,wd,hh,deep,lowM],[hh*.32,wd+.001,.002,deep+.001,rimM],[-hh*.23,wd+.0015,.0026,deep+.0015,rimM]]){
   const bar=new T.Mesh(new T.BoxGeometry(a,g,h),material);
   bar.position.y=y;bar.frustumCulled=false;tail.add(bar);
 }
 // The rectangular extension stays inside the model at rest.
 tail.visible=false;
 for(const k of ['cancelReload','endReload','reset']){const run=w[k];w[k]=function(...args){tail.visible=false;return run.apply(w,args)}}
 for(const pv of w.views){
    pv.RELOAD={p:hold.map((v,i)=>v-pv.HIP.p[i]),r:turn.map((v,i)=>v-pv.HIP.r[i])};
    pv.RACK={p:[0,0,0],r:[0,0,0]};
 }
 // A single smooth trajectory around the panel centre. Tangents are shared at keys.
 const keys=[
 [.40,0,0,0,0,0,0],
 [.514+phase*.44,-.008,-.074,.004,.015,-.018,.019],
 [.67+phase,-.065,-.255,.077,-.23,-.16,.16],
 [.815+phase,-.088,-.408,.107,-.36,-.23,.22],
 [.926+phase*.76,-.086,-.294,.063,-.23,-.1,.17],
 [1.104+phase*.51,-.028,-.133,.018,-.094,-.035,.085],
 [1.218+phase*.42,-.003,-.071,.003,-.021,-.004,.018],
 [1.30+phase*.25,0,-.023,0,0,0,0],
 [1.372,0,-.025,0,0,0,0],
 [1.44,0,0,0,0,0,0]
 ];
 const zero=new Float32Array(6);
 function track(t){
   let i=0;
   if(t<=keys[0][0]||t>=1.44)return zero.fill(0);
   while(i+1<keys.length-1&&keys[i+1][0]<t)i++;
   const b=keys[i],a=keys[Math.max(0,i-1)],d=keys[Math.min(keys.length-1,i+2)],k=keys[i+1],dt=k[0]-b[0],x=(t-b[0])/dt,xx=x*x;
   for(let j=1;j<=6;j++){
     const s=b[j]-a[j],u=k[j]-b[j],l=d[j]-k[j];
     const m0=s*u>0?(k[j]-a[j])/(k[0]-a[0])*dt:0;
     const m1=u*l>0?(d[j]-b[j])/(d[0]-b[0])*dt:0;
     zero[j-1]=b[j]+u*xx*(3-2*x)+m0*x*(1-x)*(1-x)+m1*xx*(x-1);
   }
   return zero;
 }
 const orig=w.reload,arms=w.armTargets,centre3=V(0,...centre);
 w.reload=function(r,t){
   orig(r,t);
   const a=track(t);
   motionQ.setFromEuler(ee.set(a[3],a[4],a[5],'YXZ'));
   endpoint.copy(base).sub(centre3).applyQuaternion(motionQ).add(centre3);
   endpoint.x+=a[0];endpoint.y+=a[1];endpoint.z+=a[2];
   c.position.copy(endpoint);c.quaternion.copy(motionQ);c.visible=true;
   tail.visible=t>.4&&t<1.44;
   // Secondary movement eases on and off without overwriting gameplay timing.
   ctx.S.reloadW=S(0,.33+phase,t)*(1-S(r.T-(r.empty?.58:.5),r.T-.04,t));
   ctx.S.rackW=0;
   ctx.S.antYT=.0016*bump(.35,.41,.52,t)-.002*bump(1.345,1.44,1.54,t);
   ctx.S.antRT=.016*bump(.37,.44,.62,t)-.023*bump(1.33,1.452,1.57,t);
 };
 w.armTargets=function(b,dt){
   arms(b,dt);
   b.r.p.y+=right[0];b.r.p.z+=right[1];
   const a=b.l,r=ctx.S.reload||w.btFrozen;
   a.p.copy(fore.p);a.q.copy(fore.q);a.pose.set(fore.pose);
   if(!r||r.rig!==w){tail.visible=false;return}
   const t=r.t;
   const enter=S(.036+phase*.3,.357,t);
   const depart=S(1.502+phase,1.932+phase+(r.empty?.20:0),t);
   const grip=S(.19,.369,t)*(1-S(1.49,1.697+phase,t));
   const progress=enter*(1-depart);
   const release=4*progress*(1-progress);
   const swap=S(.704+phase,.933+phase,t);
   p.lerpVectors(reach.p,cup.p,swap).sub(base).applyQuaternion(c.quaternion).add(c.position);
   q.slerpQuaternions(reach.q,cup.q,swap).premultiply(c.quaternion);
   a.p.lerp(p,progress);a.q.slerp(q,progress);
   a.p.x-=release*(side?.081:.062);a.p.y-=release*(depart>0?.073:.042);
   a.p.z+=release*(depart>0?.008:-.012);
   a.p.y+=.005*bump(1.424,1.46,1.55,t);
   const start=fore.pose,end=reach.pose,end2=cup.pose;
   for(let i=0;i<a.pose.length;i++){
     const closed=end[i]+(end2[i]-end[i])*swap;
     const open=di.relaxed[i]+(di.open[i]-di.relaxed[i])*.24;
     a.pose[i]=start[i]*(1-progress)+open*(progress-grip)+closed*grip;
   }
 };
 w.btFollow=(state)=>{
   const r=state.reload||w.btFrozen;
   if(!r||r.rig!==w)return;
   const t=r.t;
   const tug=bump(.39,.544,.769,t),up=bump(.89,1.18,1.37,t),react=bump(1.397,1.458,1.60,t),relax=bump(1.53,1.72,2.06,t);
   const out=weight*(tug-.55*up);
   const pos=w.root.position;
   pos.x+=.008*out-.009*relax;
   pos.y+=-.009*out+.005*react-.005*relax;
   pos.z+=.008*out-.003*react;
   w.root.quaternion.multiply(q.setFromEuler(ee.set(-.028*out+.033*react,.04*out,-.042*out+.026*relax,'YXZ')));
 };
}
// Model-space window and its coverage in the opaque pass use the same optical plane.
const btWindowGL=`
uniform vec4 btPane;
uniform float btOpen, btStyle;
float btRim(vec2 t){
  vec2 a=abs(t);
  if(btStyle>3.5) return length(t);
  float cut=btPane.w;
  return max(max(a.x,a.y),(a.x+a.y)/(2.-cut));
}`;
const armClip={btToLocal:{value:new T.Matrix3()},btPane:{value:new T.Vector4()},btOrigin:{value:new T.Vector3()},btStyle:{value:0},btOpen:{value:0}};
function btCut(f,arms=false){
 if(arms)f=f.replace(/void main\(\)\s*\{/,'void main(){');
 return f.replace('void main(){',btWindowGL+`
uniform vec3 btOrigin;
uniform mat3 btToLocal;
void main(){
 if(btOpen>.001){
   vec3 ray=btToLocal*${arms?'(-vViewPosition)':'camP'};
   float i=ray.z-btPane.z*ray.y;
   if(i<-.00001){
     float u=(btPane.z*btOrigin.y-btOrigin.z)/i;
     vec2 c=(btOrigin.xy+u*ray.xy)/btPane.xy;
     if(u>0. && btRim(c)<btOpen) discard;
   }
 }
`).replace('}else if(style==4)c*=.84;','}else if(style==4)c*=vec3(.85,.66,.56); if(btStyle>3.5 && btStyle<4.5)c*=mix(.34,1.,smoothstep(.05,.18,-camP.z));');
}
function btGlass(w,ctx,uniforms){
 const cfg={
 // Style, centre in the view rig, horizontal and vertical half-size, bevel, slope, offset.
 rifle:[0,.07201,.03654,.01338,.01381,.328,-.2,.107],
 pistol:[1,.0521,.0636,.0135,.0104,.24,0,.163],
 shotgun:[2,.0947,-.063,.0224,.0141,.436,0,.168],
 lmg:[4,.07094,.11255,.01308,.01308,0,0,.101],
 railgun:[5,.08959,.11805,.01523,.01523,0,.09,.0407]
 };
 const id=w.id,ui=w.rc7optic||0;
 const [kind,cy,cz,rawX,rawY,chamfer,slope,defaultBack]=w.rc6fit?.glass||cfg[id];
 const rx=rawX*(ui===6?1.26:1),ry=rawY*(ui===6?.834:1);
 const back=ui?ry*[0,6.27,4.94,4.33,2.65,6.38,5.47][ui]:defaultBack;
 const root=w.root,zoom=kind===5,open=kind===1||kind===2;
 const centre=new T.Vector3(0,cy,cz),origin=new T.Vector3(),inv=new T.Matrix3(),rot=new T.Matrix4(),focus=new T.Vector3(0,-cy,-back-cz),delta=new T.Vector3();
 const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t);
 for(const pose of w.views)pose.ADS={p:focus.toArray(),r:[0,0,0]};
 const group=new T.Group();group.name='Black Tide · glass';root.add(group);
 group.position.copy(centre);
 const U={
      uiCode:{
        value:ui
      },uiCharge:{
        value:1
      },uiAspect:{
        value:rx/ry
      },uiScale:{
        value:back/ry
      },btPane:{
        value:new T.Vector4(rx,ry,slope,ui===6?.238:chamfer)
      },btStyle:{
        value:kind
      },btOpen:{
        value:0
      },btOrigin:{
        value:origin
      },btToLocal:{
        value:inv
      },btAlpha:{
        value:0
      },btLight:{
        value:0
      }
    };
 Object.assign(uniforms,U);
 // The two low profiles get very thin, cropped corner brows. Only the player view
 // contains the displays. They have true empty centres and the scene shows through.
 if(open||ui===6){
    const width=ui===6?.22*ry:ui?.17*ry:kind===1?.00255:.00335;
    function frame(wid,bevel,depth,z,col){
      function points(f,dir){
        let a=rx+f,b=ry+f,c=(ui===6?.238:chamfer)*rx+.37*f,d=(ui===6?.238:chamfer)*ry+.37*f;
        const pts=[[-a+c,-b],[a-c,-b],[a,-b+d],[a,b-d],[a-c,b],[-a+c,b],[-a,b-d],[-a,-b+d]].map(([x,y])=>new T.Vector2(x,y));return dir?pts.reverse():pts;
      }
      const sh=new T.Shape(points(wid,false));
      sh.holes.push(new T.Path(points(0,true)));
      const g=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelSegments:2,bevelThickness:bevel,bevelSize:bevel,curveSegments:1});
      const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,metalness:.61,roughness:.32}));
      m.position.z=z-depth;m.frustumCulled=false;group.add(m);
    }
    frame(width,Math.min(.00036,.16*width),ui===6?.41*ry:.0088,0,0x323d46);
    frame(ui?.28*width:.00061,.000088,.0003,.00053,ui===6?0x45616b:ui?0x718893:kind===2?0xae8e5a:0x728083);
    const seat=new T.Mesh(new T.BoxGeometry(rx*1.86,.0045,.018),new T.MeshStandardMaterial({color:0x252d35,roughness:.43,metalness:.45}));
    seat.position.set(0,-ry-.0025,-.006);seat.frustumCulled=false;group.add(seat);
 }
 const glass=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:U,transparent:true,depthTest:open,depthWrite:false,premultipliedAlpha:true,
  vertexShader:`
    varying vec2 local;
    varying vec3 cam;
    uniform vec4 btPane;
    uniform float btStyle;
    void main(){
      local=position.xy*(btStyle>4.5?5.5:1.01);
      vec2 p=local*btPane.xy;
      vec4 view=modelViewMatrix*vec4(p,btPane.z*p.y+.00006,1.);
      cam=view.xyz;
      gl_Position=projectionMatrix*view;
    }`,
  fragmentShader:btWindowGL+`
    varying vec2 local;
    varying vec3 cam;
    uniform float btAlpha,btLight;
    float band(float v,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(v));}
    float bell(float x){return exp(-x*x);}
  // Six different pieces of luminous interface art. The symbols stay readable at small pixel sizes.
  uniform float uiCode,uiAspect,uiScale,uiCharge;
  float softBar(float v,float w,float px){return 1.-smoothstep(max(0.,w-.66*px),w+.66*px,abs(v));}
  float ends(float x,float a,float b,float px){return smoothstep(a-px,a+px,x)*(1.-smoothstep(b-px,b+px,x));}
  float haloLine(float x,float span,float px){return softBar(x,max(span,.47*px),px);}
  float dashed(float x,float s,float px){return haloLine(mod(x+s*.5,s)-.5*s,.004,px);}
  float uiCorners(vec2 q,vec2 size,float extent,float px){
    vec2 z=abs(q)-size;
    return max(haloLine(z.x,.008,px)*ends(z.y,-extent,0.,px),haloLine(z.y,.008,px)*ends(z.x,-extent,0.,px));
  }
  float gradBar(vec2 q,float a,float b,float px){
    float k=ends(q.x,a,b,px);
    return k*max(haloLine(q.y,.004,px),dashed(q.x,.087,px)*ends(abs(q.y),-.03,.046,px))*.76;
  }
  vec4 rc8Art(vec2 z,vec2 p,float radius,float alpha,float light){
    vec2 q=p*uiScale;
    vec2 d=abs(q);
    float h=length(q),px=clamp(max(fwidth(q.x),fwidth(q.y)),.002,.079);
    float fine=max(.0065,px*.51);
    float dot0=1.-smoothstep(.014,.014+1.4*px,h);
    float body=0.,faint=0.,warm=0.;
    float aspect=uiAspect;
    if(uiCode<1.5){
      body=haloLine(h-.365,.018,px)*smoothstep(.04,.082,min(d.x,d.y));
      body=max(body,haloLine(min(d.x,d.y),.009,px)*ends(max(d.x,d.y),.115,.525,px));
      faint=max(gradBar(vec2(d.x,q.y),.542,.79,px),uiCorners(q,vec2(.90,.34),.093,px));
      faint=max(faint,haloLine(d.x-.9,.006,px)*ends(d.y,-.06,.30,px)*.54);
    }else if(uiCode<2.5){
      body=haloLine(h-.22,.017,px)*smoothstep(-.196,-.138,q.y);
      body=max(body,haloLine(q.x,.009,px)*ends(-q.y,.085,.50,px));
      faint=max(gradBar(vec2(d.x,q.y),.324,.765,px),gradBar(vec2(-q.y,q.x),.21,.645,px));
      faint=max(faint,haloLine(h-.792,.007,px)*(1.-smoothstep(.231,.336,d.y)));
    }else if(uiCode<3.5){
      body=haloLine(q.y+.97*d.x-.064,.019,px)*(1.-smoothstep(.103,.133,d.x));
      body=max(body,haloLine(q.y+.97*d.x+.080,.007,px)*(1.-smoothstep(.071,.105,d.x)));
      faint=gradBar(vec2(d.x,q.y),.232,.684,px);
      faint=max(faint,gradBar(vec2(-q.y,q.x),.215,.768,px));
      faint=max(faint,uiCorners(q,vec2(.707,.235),.089,px));
    }else if(uiCode<4.5){
      float g=min(d.x,d.y),u=max(d.x,d.y);
      body=haloLine(g,.0037,px)*ends(u,.127,.867,px);
      body=max(body,haloLine(h-.108,.0067,px)*smoothstep(.004,.035,g));
      body=max(body,haloLine(h-.683,.006,px)*(1.-smoothstep(.016,.035,g)));
      faint=ends(u,.164,.79,px)*dashed(u,.071,px)*(1.-smoothstep(.017,.04,g));
      faint=max(faint,uiCorners(q,vec2(.25,.194),.066,px));
      faint=max(faint,uiCorners(q-vec2(-.41,.38),vec2(.055),.037,px)*.8);
      faint=max(faint,haloLine(h-.832,.004,px)*ends(d.x,.08,.395,px));
    }else if(uiCode<5.5){
      body=max(haloLine(h-.104,.011,px),haloLine(min(d.x,d.y),.007,px)*ends(max(d.x,d.y),.194,.583,px));
      body=max(body,uiCorners(q,vec2(.622,.462),.139,px));
      faint=gradBar(vec2(d.x,q.y),.27,.66,px);
      vec2 arc=q-vec2(.066,-.829);
      faint=max(faint,haloLine(length(arc)-.804,.009,px)*ends(q.x,.193,.855,px));
      faint=max(faint,dashed(q.x,.14,px)*(1.-smoothstep(.015,.071,abs(length(arc)-.804)))*ends(q.x,.193,.855,px));
    }else{
      body=haloLine(h-.761,.013,px)*ends(d.y,-.05,.538,px);
      body=max(body,uiCorners(q,vec2(.169,.165),.094,px));
      faint=gradBar(vec2(d.x,q.y),.27,.6,px);
      faint=max(faint,gradBar(vec2(-q.y,q.x),.22,.543,px));
      faint=max(faint,haloLine(d.y-.64,.007,px)*ends(d.x,.28,.88,px));
      faint=max(faint,haloLine(d.x-1.043,.012,px)*ends(d.y,.042,.123,px));
    }
    float bright=clamp(max(dot0,body),0.,1.);
    float sub=clamp(faint,0.,1.);
    // Live charge strip belongs to the player's interface, not the model texture.
    vec2 gauge=vec2(z.x,(z.y+.706)/aspect);
    float lamp=ends(abs(gauge.x),-.13,.238,px)*haloLine(gauge.y,.012,px)*smoothstep(.004,.023,abs(mod(gauge.x+.03,.06)-.03));
    float enabled=step(gauge.x,.49*uiCharge-.24);
    sub=max(sub,lamp*(.2+.8*enabled));
    warm=lamp*enabled*(1.-step(.22,uiCharge));
    float v=alpha*(1.-smoothstep(.864,.994,radius));
    float edge=pow(clamp(radius,0.,1.),4.);
    float glint=bell((z.x+.58+z.y*.33)*8.)*smoothstep(.25,.85,z.y+.46);
    float r=bell((radius-.961)/max(.011,px*.61));
    vec3 coat=uiCode>3.5&&uiCode<4.5?vec3(.026,.147,.112):vec3(.016,.094,.118);
    vec3 col=coat*(.143+.69*edge+.63*glint)+vec3(.066,.165,.16)*r;
    float cover=.063+edge*.304+r*.43+glint*.062;
    col+=vec3(.035,.12,.10)*glint+vec3(.18,.09,.034)*light*edge;
    float haze=bell(h/max(.051,2.3*px))*.198;
    col+=v*(mix(vec3(.035,1.65,1.55),vec3(1.94,.408,.047),warm)*(bright*.968+sub*.483+haze));
    col+=vec3(.78,.895,.93)*dot0*v;
    return vec4(col,max(cover,clamp(v*max(bright,.73*sub),0.,1.)));
  }

    void main(){
      float r=btRim(local);
      float aa=max(fwidth(r),.0001);
      vec2 p=cam.xy/max(.001,-cam.z);
      float px=max(.00018,.52*(fwidth(p.x)+fwidth(p.y)));
      vec2 d=abs(p);
      bool tele=btStyle>4.5;
      bool compact=btStyle>.5&&btStyle<2.5;
      float radius=compact?1.:btOpen;
      float mask=1.-smoothstep(radius-aa*.58,radius+aa*.58,r);
      float halo=tele?.80*btAlpha*smoothstep(.98,1.23,r):0.;
      if(mask<.001&&halo<.001)discard;
      if(uiCode>.5){
        vec4 graphic=rc8Art(local,p,r,btAlpha,btLight);
        gl_FragColor=mix(vec4(vec3(.002)*halo,halo),graphic,mask);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        return;
      }
      float edge=pow(clamp(r,0.,1.),4.);
      float t=local.x*.38-local.y*.72+dot(p,vec2(-1.12,1.5))-.61;
      float fres=.013+edge*.075+bell(t*11.)*.107+bell((t+.07)*52.)*.06;
      float rim=bell((r-.975)/(.012+.33*aa));
      vec3 sky=mix(vec3(.058,.16,.18),vec3(.064,.17,.32),local.y*.4+.5);
      float glint=bell((local.x+.95)*9.)*bell((local.y-.22)*3.6);
      float a=.032+fres+.152*edge+rim*.48;
      vec3 col=sky*fres*1.26+vec3(.038,.11,.145)*rim+vec3(.21,.11,.045)*glint;
      col+=vec3(.18,.09,.034)*btLight*edge;
      float rr=length(p),thin=max(.00056,px*.55),dotW=max(.00254,px*1.29);
      float bright=1.-smoothstep(dotW-.5*px,dotW+.5*px,rr);
      float mark=0.,dark=0.;
      if(tele){
       float v=band(d.x,thin,.55*px)*smoothstep(.009,.013,d.y);
       float h=band(d.y,thin,.55*px)*smoothstep(.009,.013,d.x);
       float ticks=band(mod(max(d.x,d.y)+.018,.036)-.018,thin,.55*px)*step(.023,max(d.x,d.y))*step(min(d.x,d.y),.0068);
       dark=max(max(v,h),ticks);
       dark=max(dark,band(min(d.x,d.y),.003,.6*px)*smoothstep(.18,.206,max(d.x,d.y)));
       mark=band(rr-.011,thin,.55*px);
       a+=.38*edge;
       float dim=bell((r-.915)*24.)*.135;
       col+=vec3(.063,.095,.127)*dim;
       a+=dim;
       col+=vec3(.17,.21,.24)*bell((r-.964)*181.)*smoothstep(-.5,.7,local.y);
       col+=vec3(.049,.026,.012)*bell((r-.925)*114.)*smoothstep(.1,.5,-local.y);
      }else if(btStyle>1.5&&btStyle<2.5){
       mark=band(rr-.039,max(.00125,.65*px),px*.55)*smoothstep(.004,.01,min(d.x,d.y));
      }else if(btStyle>3.5){
       mark=band(p.y+.82*d.x+.006,max(.0011,.7*px),px*.64)*(1.-smoothstep(.009,.017,d.x));
       mark+=band(d.y,.00095,px*.58)*smoothstep(.024,.028,d.x)*(1.-smoothstep(.047,.05,d.x));
      }
      float intensity=btAlpha*(1.-smoothstep(.88,1.,r));
      float ink=clamp(max(bright,mark*.82)*intensity,0.,1.);
      float bleed=bell(rr/max(.005,px*2.2))*.235*intensity;
      vec3 pigment=btStyle>1.5&&btStyle<2.5?vec3(2.85,.65,.028):vec3(3.2,.082,.018);
      col=mix(col,vec3(.002),dark*intensity*.98);
      col+=pigment*(ink+bleed);
      a=max(max(a,ink),dark*intensity*.97);
      gl_FragColor=vec4(mix(vec3(.002)*halo,col,mask),clamp(mix(halo,a,mask),0.,1.));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 }));
 glass.name='Black Tide / live window';glass.renderOrder=4;glass.frustumCulled=false;
 group.add(glass);glass.visible=open;
 const S=ctx.S;
 w.btLens=(e,dt)=>{
    const weight=smooth((S.adsE-.28)/.72)*(1-smooth((S.hol-.01)/.17))*(1-smooth((S.rwS.x-.01)/.19));
    // Constrain the camera-relative drift only in the last part of the transition.
    if(weight>0){
      delta.copy(centre).applyQuaternion(root.quaternion).add(root.position);
      const k=zoom?.94:.77;
      root.position.x-=weight*k*delta.x;
      root.position.y-=weight*k*delta.y;
      root.position.z-=weight*(zoom?.97:.77)*(delta.z+back)*(1.-Math.min(1.,(1.-S.adsE)*3.)*.86);
    }
    inv.setFromMatrix4(rot.makeRotationFromQuaternion(root.quaternion)).transpose();
    origin.copy(root.position).negate().applyMatrix3(inv).sub(centre);
    U.btOpen.value=open&&!ui?0:smooth((weight-.008)/.57);
    U.btAlpha.value=smooth((weight-.24)/.60);
    U.uiCharge.value=w.slot?.magSize?Math.min(1,w.slot.ammo/w.slot.magSize):1;
    U.btLight.value=Math.max(0,Math.min(1,S.flashT*23));
    glass.visible=open||U.btOpen.value>.00001;
    const proj=Math.hypot(delta.x/rx,delta.y/ry)*(1-weight*(zoom?.94:.77));
    w.btOnAxis=U.btAlpha.value>.17 && proj<.9*(open?1:U.btOpen.value);
    if(ctx.studio)return;
    armClip.btOpen.value=U.btOpen.value;
    if(armClip.btOpen.value>0){
      armClip.btToLocal.value.copy(inv);armClip.btOrigin.value.copy(origin);
      armClip.btPane.value.copy(U.btPane.value);armClip.btStyle.value=kind;
    }
 };
}

