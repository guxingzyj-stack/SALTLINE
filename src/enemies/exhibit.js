function igFoundry(T){
 const PI=Math.PI,H=PI/2,tau=PI*2,V=T.Vector3, M=T.Matrix4, C=T.Color;
 const body=0xe7e3d6,iv=0xfff8e9,gray=0x97a3ac,navy=0x334459,slate=0x495565,black=0x141b24,iron=0x38404b,gunmetal=0x525a63,brass=0xbb854a,steel=0xbbc8d2,
    orange=0xff641b,red=0xbf4125,rub=0x111419,voidC=0x060b10;
 const geoCache=new Map(),paints=new Map(),logos=new Map(),zero=[0,0,0];
 let random=1542388;
 function rnd(){random=(Math.imul(1664525,random)+1013904223)>>>0;return random/4294967296}
 function surface(sz,fn,wrap=true){
  const c=document.createElement('canvas');c.width=c.height=sz;const ctx=c.getContext('2d');fn(ctx,sz);
  const tex=new T.CanvasTexture(c);if(wrap)tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;return tex;
 }
 const paint=surface(512,(x,S)=>{
  const d=x.createImageData(S,S);
  for(let i=0;i<d.data.length;i+=4){
    const k=247-rnd()*15-(rnd()<.022?rnd()*107:0);
    d.data[i]=k;d.data[i+1]=k;d.data[i+2]=k;d.data[i+3]=255;
  }
  x.putImageData(d,0,0);
  for(let i=0;i<180;i++){
    let a=rnd()*S,b=rnd()*S,r=1.5+15*rnd(),g=x.createRadialGradient(a,b,0,a,b,r);
    g.addColorStop(0,'rgba(62,39,26,.095)');g.addColorStop(1,'rgba(80,58,38,0)');
    x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2);
  }
  for(let j=0;j<65;j++){
    let a=rnd()*S,b=rnd()*S,k=1+4*rnd();
    x.fillStyle='rgba(103,55,29,.36)';x.fillRect(a,b,k,1+rnd()*k*.7);
    const w=x.createLinearGradient(a,b,a,b+8+rnd()*48);w.addColorStop(0,'rgba(140,64,25,.34)');w.addColorStop(1,'rgba(100,29,9,0)');
    x.fillStyle=w;x.fillRect(a,b,k*.6,56);
  }
  for(let i=0;i<2000;i++){
    let a=rnd()*S,b=rnd()*S,k=rnd();x.fillStyle=i%3?'rgba(24,23,23,.53)':'rgba(101,59,26,.5)';
    x.fillRect(a,b,.25+k*k*1.6,.26+rnd()*1.1);
    if(i%18===0){x.strokeStyle='rgba(61,50,42,.45)';x.lineWidth=.3+rnd()*.54;x.beginPath();x.moveTo(a,b);x.lineTo(a+(rnd()-.5)*26,b+rnd()*9);x.stroke()}
  }
 });
 paint.colorSpace=T.SRGBColorSpace;
 const bump=surface(512,(x,S)=>{
  x.fillStyle='#777';x.fillRect(0,0,S,S);
  for(let i=0;i<1800;i++){
   let a=rnd()*S,b=rnd()*S,r=.38+Math.pow(rnd(),4)*1.9;
   let g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'#fdfdfd');g.addColorStop(1,'#777');
   x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)
  }
 });
 const wet={value:1};
 const coat=new T.MeshStandardMaterial({vertexColors:true,map:paint,roughness:.57,metalness:.42,bumpMap:bump,bumpScale:.0025});
 coat.name='IG • marine enamel / blackened steel';
 coat.onBeforeCompile=sh=>{
   sh.uniforms.igWet=wet;
   sh.vertexShader='attribute vec2 igFinish; varying vec2 vIgFinish;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vIgFinish = igFinish;');
   sh.fragmentShader='uniform float igWet; varying vec2 vIgFinish;\n'+sh.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor = clamp(vIgFinish.x - .125*igWet, .19, .96);')
    .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor = vIgFinish.y;');
 };
 coat.customProgramCacheKey=()=> 'ig-wet-07-v2';
 const glass=surface(512,(x,S)=>{
   x.fillStyle='#fff';x.fillRect(0,0,S,S);
   const r=S/24,h=Math.sqrt(3)*r;
   for(let i=-1;i<19;i++)for(let j=-1;j<16;j++){
    let a=i*r*1.5,b=h*(j+(i%2)*.5);
    x.beginPath(); for(let l=0;l<6;l++)x.lineTo(a+r*Math.cos(PI*l/3),b+r*Math.sin(PI*l/3));x.closePath();
    let k=100+Math.floor(rnd()*92);
    x.fillStyle='rgb('+k+','+k+','+k+')';x.fill();
    x.strokeStyle='rgba(255,255,255,.94)';x.lineWidth=2.1;x.stroke();
   }
   for(let i=0;i<1400;i++){
    x.fillStyle='rgba(255,244,190,.3)';x.fillRect(rnd()*S,rnd()*S,rnd()*2,rnd()*2)
   }
 });
 const haloTex=surface(128,(x,S)=>{
   let g=x.createRadialGradient(64,64,0,64,64,64);
   [[0,1],[.1,.76],[.33,.24],[.62,.07],[1,0]].forEach(([t,a])=>g.addColorStop(t,'rgba(255,255,255,'+a+')'));x.fillStyle=g;x.fillRect(0,0,S,S);
 },false);
 function node(parent,name,x=0,y=0,z=0){
   let g=new T.Group;g.name=name;g.position.set(x,y,z);if(parent)parent.add(g);return g
 }
 function light(r,g,b,grid=false){
   return new T.MeshBasicMaterial({color:new C(r,g,b),map:grid?glass:null})
 }
 const lamps=light(5.2,1.45,.08),ruby=light(9,.17,.04);
 function halo(parent,color,x,y,z,size,alpha){
   const m=new T.SpriteMaterial({map:haloTex,color,transparent:true,opacity:alpha,depthWrite:false,blending:T.AdditiveBlending});
   const s=new T.Sprite(m);s.scale.setScalar(size);s.position.set(x,y,z);s.name='halo';parent.add(s);return s
 }
 function mesh(parent,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    const a=new T.Mesh(g,m);a.position.set(x,y,z);a.rotation.set(rx,ry,rz);parent.add(a);return a
 }
 function label(parent,word,x,y,z,w,h,col='#f6ecda',ry=0,rx=0,rz=0){
    let key=word+col;
    if(!logos.has(key)){
      let tex=surface(256,(c,S)=>{
        c.fillStyle=c.strokeStyle=col;c.lineWidth=18;
        if(word==='wave'){
          for(let v of [54,128,202]){
            c.beginPath();c.moveTo(6,v);c.bezierCurveTo(76,v+48,97,v-50,167,v-4);c.quadraticCurveTo(205,v+17,250,v-6);c.stroke()
          }
        }else{
          c.textAlign='center';c.textBaseline='middle';c.font='900 248px sans-serif';c.fillText(word,128,139,242);
          if(word==='07'||word==='00')c.clearRect(0,120,256,5)
        }
        c.globalCompositeOperation='destination-out';
        for(let i=0;i<440;i++)c.fillRect(rnd()*256,rnd()*256,rnd()*4,rnd()*3);
      },false);
      tex.colorSpace=T.SRGBColorSpace;
      logos.set(key,new T.MeshStandardMaterial({map:tex,alphaTest:.35,roughness:.47,metalness:.14,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))
    }
    let a=mesh(parent,new T.PlaneGeometry(w,h),logos.get(key),x,y,z,rx,ry,rz);a.name='stencil-'+word;return a;
 }
 // Flat, clipped corners with an actual edge bevel, center origin, face toward +Z.
 function slab(xy,th,b){
    const l=xy.length,v=[],cx=xy.reduce((a,p)=>a+p[0],0)/l,cy=xy.reduce((a,p)=>a+p[1],0)/l;
    let area=0;for(let i=0;i<l;i++){let p=xy[i],q=xy[(i+1)%l];area+=p[0]*q[1]-p[1]*q[0]}
    if(area<0)xy=xy.slice().reverse();
    b=Math.min(b,th*.43);
    const ring=(z,k)=>xy.map(([x,y])=>[x+Math.sign(cx-x)*k,y+Math.sign(cy-y)*k,z]);
    let back=ring(-th/2,b),face=ring(th/2,b),rs=b?[back,ring(-th/2+b,0),ring(th/2-b,0),face]:[back,face];
    for(let i=0;i<l;i++){
      const j=(i+1)%l;v.push(cx,cy,th/2,...face[i],...face[j],cx,cy,-th/2,...back[j],...back[i]);
      for(let k=0;k<rs.length-1;k++){
        let p=rs[k],q=rs[k+1];v.push(...p[i],...p[j],...q[i], ...q[i],...p[j],...q[j])
      }
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g
 }
 function batch(parent,id,fn){
  if(!geoCache.has(id)){
    let a=[],b=[],c=[],uv=[],fi=[],far=[];
    let mats=paints;
    function add(geo,col,x,y,z,rx=0,ry=0,rz=0){
      if(!mats.has(col))mats.set(col,new C(col));
      let color=mats.get(col),isSteel=col===steel||col===brass||col===gunmetal,isRub=col===rub||col===voidC;
      if(rx||ry||rz)geo.applyMatrix4(new M().makeRotationFromEuler(new T.Euler(rx,ry,rz)));
      if(x||y||z)geo.translate(x,y,z);
      let gp=geo.attributes.position,gn=geo.attributes.normal,ind=geo.index?geo.index.array:null;
      let phase=rnd()*3;
      geo.computeBoundingBox();
      const extent=geo.boundingBox.getSize(new V());
      let width=Math.max(extent.x,extent.y,extent.z);
      if(width>=(id.startsWith('07')?.136:.216)||col===orange){
        const offset=a.length/3;
        for(let i=0;i<(ind?ind.length:gp.count);i++)far.push(offset+i)
      }
      for(let k=0;k<(ind?ind.length:gp.count);k++){
        let i=ind?ind[k]:k;
        let X=gp.getX(i),Y=gp.getY(i),Z=gp.getZ(i),u=gn.getX(i),v=gn.getY(i),w=gn.getZ(i);
        const xs=Math.abs(u),ys=Math.abs(v),zs=Math.abs(w),axis=xs>ys&&xs>zs?0:ys>zs?1:2;
        let edge=Math.max(xs,ys,zs)<.91;
        let ao=(.91+v*.11)*(edge?1.16:1)*(1+(phase-1.5)*.041);
        a.push(X,Y,Z);b.push(u,v,w);c.push(color.r*ao,color.g*ao,color.b*ao);
        uv.push((axis===0?Z:X)*1.27+phase,(axis===1?Z:Y)*1.27+phase);
        fi.push(isSteel?.415:isRub?.88:edge?.46:.595,isSteel?.83:isRub?.08:col===iron?.64:.26)
      }
    }
    const B=(co,x,y,z,w,h,d,k=.008,rx=0,ry=0,rz=0)=>{
      let r=w/2,s=h/2,m=Math.min(k*1.45,w*.23,h*.23);
      let geom=!m?new T.BoxGeometry(w,h,d):slab([[-r+m,-s],[r-m,-s],[r,-s+m],[r,s-m],[r-m,s],[-r+m,s],[-r,s-m],[-r,-s+m]],d,Math.min(k,w*.1,h*.1));
      add(geom,co,x,y,z,rx,ry,rz)
    };
    const P=(co,xy,d,x,y,z,bv=.008,rx=0,ry=0,rz=0)=>add(slab(xy,d,bv),co,x,y,z,rx,ry,rz);
    function D(co,x,y,z,r,d,axis='z',v=12,r2=r){
      add(new T.CylinderGeometry(r,r2,d,v),co,x,y,z,axis==='z'?H:0,0,axis==='x'?-H:0)
    }
    function line(co,p,q,r,r2=r,num=8){
      let f=new V(...p),h=new V(...q),dir=h.clone().sub(f),mid=f.clone().lerp(h,.5);
      let g=new T.CylinderGeometry(r2,r,Math.max(.0001,dir.length()),num);
      g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),dir.normalize()));
      add(g,co,...mid.toArray())
    }
    function hose(co,pts,r,segments=12){add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),segments,r,7,false),co,0,0,0)}
    function ring(co,x,y,z,r,t,ax='z',seg=20){add(new T.TorusGeometry(r,t,6,seg),co,x,y,z,ax==='y'?-H:0,ax==='x'?H:0)}
    const pin=(x,y,z,r=.012,ax='z',co=gunmetal)=>D(co,x,y,z,r,r*.5,ax,6);
    const stripe=(x,y,z,l,w,rot=-.76,co=orange)=>B(co,x,y,z,w,l,.003,0,0,0,rot);
    fn({B,P,D,line,hose,ring,pin,stripe,add});
    const g=new T.BufferGeometry();
    for(const [name,v,size] of [['position',a,3],['normal',b,3],['color',c,3],['uv',uv,2],['igFinish',fi,2]]) g.setAttribute(name,new T.Float32BufferAttribute(v,size));
    g.computeBoundingSphere();g.name=id;
    if(far.length&&far.length<.92*g.attributes.position.count){
      const low=new T.BufferGeometry();
      for(let attr in g.attributes)low.setAttribute(attr,g.attributes[attr]);
      low.setIndex(far);low.boundingSphere=g.boundingSphere;low.name=id+' / distant';g.igDistant=low
    }
    geoCache.set(id,g);
  }
  const g=mesh(parent,geoCache.get(id),coat);g.name=id;g.castShadow=g.receiveShadow=true;return g
 }
 const sides=[-1,1];
 function slit(p,m,x,y,z,w,h,d=.008){return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)}
 function disc(p,m,x,y,z,r,k=24){return mesh(p,new T.CircleGeometry(r,k),m,x,y,z)}
 function beam(p){
  let a=new T.CylinderGeometry(.005,.005,1,6);a.rotateX(H);a.translate(0,0,.5);
  let l=mesh(p,a,new T.MeshBasicMaterial({color:new C(6,.22,.04),opacity:.5,transparent:true,depthWrite:false}));l.visible=false;return l
 }
 function lodFor(group){
    const adjustable=[],micro=[];let last=false;
    group.traverse(o=>{
      if(o.geometry?.igDistant)adjustable.push([o,o.geometry,o.geometry.igDistant]);
      if(o.name.startsWith('stencil-')||o.isMesh&&o.material?.isMeshBasicMaterial&&!o.material.transparent&&o.geometry?.parameters?.radius<.038)micro.push(o)
    });
    return (distance2,low)=>{
      const limit=(low?16:26)*(last?.91:1);
      let distant=distance2>limit*limit;
      if(distant===last)return;
      last=distant;
      for(let [obj,full,small] of adjustable)obj.geometry=distant?small:full;
      for(let o of micro)o.visible=!distant
    }
 }
 const guard=slPlateKit(T,wet);
 const commander=slCommander(T,wet,beam);
 return {guard,commander,wet,coat}
}

// An isolated turntable scene, using the very same geometry and animation library as the level.
/* Museum copies have their own bones, indicators, and phase. No gameplay actor is activated. */
function slExhibit(T,key,rig,lens,base,parts){
  const root=rig.group, b=rig.bones, air=key==='gull'||key==='wasp', quad=key==='hound'||key==='warden';
  const sin=Math.sin,cos=Math.cos, pi=Math.PI, phase={gull:0,wasp:1.61,hound:.05,warden:2.08,turret:1.1}[key];
  root.name=key.toUpperCase();root.visible=true;
  // The display lighting is local. Level fog and weather stay on the other side of the menu.
  const paint=new Map();
  function replace(mat,geo){
    if(mat!==base.shell&&mat!==base.metal)return mat;
    const slot=(mat===base.metal?1:0)+(geo.attributes.color?0:2);
    if(paint.has(slot))return paint.get(slot);
    const out=new T.ShaderMaterial({
      name:'Display enamel '+slot,vertexColors:!!geo.attributes.color,toneMapped:false,
      uniforms:{metalType:{value:slot%2}},
      vertexShader:`
        #include <common>
        #include <skinning_pars_vertex>
        varying vec3 swatch,coatNormal,localPoint,toEye;
        void main(){
          vec3 transformed=position;
          vec3 objectNormal=normal;
          #include <skinbase_vertex>
          #include <skinnormal_vertex>
          #include <skinning_vertex>
          localPoint=position;
          #ifdef USE_COLOR
            swatch=color.rgb;
          #else
            swatch=vec3(.81,.86,.89);
          #endif
          vec4 mv=modelViewMatrix*vec4(transformed,1.);
          coatNormal=normalize(normalMatrix*objectNormal);
          toEye=isOrthographic?vec3(0.,0.,1.):-mv.xyz;
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader:`varying vec3 swatch,coatNormal,localPoint,toEye;
uniform float metalType;
float slSalt(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float slNoise(vec2 p){
 vec2 a=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(slSalt(a),slSalt(a+vec2(1.,0.)),f.x),mix(slSalt(a+vec2(0.,1.)),slSalt(a+1.),f.x),f.y);
}
// Weathering stays on each panel as the joints move. Fade tiny features before they flicker.
vec3 slEnamel(vec3 pigment,vec3 p,float metal,out float rough){
 vec2 q=vec2(p.x+.697*p.z-.21*p.y,p.y+.435*p.z+.16*p.x);
 vec2 fp=fwidth(q);
 float res=.66*min(fp.x,fp.y)+.34*max(fp.x,fp.y);
 float coarse=1.-smoothstep(.013,.032,res),fine=1.-smoothstep(.0026,.0083,res);
 rough=.57;
 if(coarse<=.001)return pigment*.915;
 float grain=slSalt(floor(q*394.));
 float bloom=slNoise(q*11.1+1.21);
 float seams=slNoise(q*vec2(112.,13.2)+3.08);
 float scale=slNoise(q*86.+1.91);
 float chip=smoothstep(.667,.815,.6*scale+.33*grain+.07*bloom);
 float rust=smoothstep(.68,.922,.68*seams+.32*bloom);
 float brightness=smoothstep(.07,.54,pigment.b);
 float textureFade=.43+.57*fine;
 rough=.34+.36*bloom+.13*seams+.14*chip;
 vec3 paint=pigment*(.915+.257*(bloom-.5)+(.266*(scale-.5)+.246*(grain-.5))*textureFade);
 paint=mix(paint,vec3(.20,.078,.023),rust*(.112+.136*brightness)*textureFade);
 paint=mix(paint,mix(vec3(.188,.096,.04),vec3(.074,.046,.029),brightness),chip*(.625-.172*metal)*textureFade);
 float nick=slSalt(floor(q*257.1+1.997));
 float chips=smoothstep(.801,.925,nick*.743+grain*.177+.08*scale)*textureFade;
 paint=mix(paint,mix(vec3(.156,.095,.047),vec3(.055,.035,.024),brightness),chips*(.672-.4*metal));
 float scratch=slSalt(floor(vec2(q.x+.274*q.y,q.y-.274*q.x)*vec2(34.,586.)));
 paint+=vec3(.159,.129,.102)*smoothstep(.90,.999,scratch)*smoothstep(.49,.84,scale)*fine;
 return mix(pigment*.915,paint,coarse);
}
void main(){
  vec3 n=normalize(coatNormal),v=normalize(toEye);
  vec3 F=normalize(vec3(-.52,.72,.56)),B=normalize(vec3(.68,.54,-.48));
  float a=max(0.,dot(n,F)),b=max(0.,dot(n,B));
  float rim=pow(1.-clamp(dot(v,n),0.,1.),3.);
  float gloss=pow(max(0.,dot(n,normalize(v+F))),mix(48.,77.,metalType));
  float bounce=pow(max(0.,dot(n,normalize(v+B))),37.);
  float streak=pow(max(0.,1.-abs(reflect(-v,n).y-.56)),14.);
  float metal=metalType;
  vec3 tint=mix(vec3(.553,.522,.505),vec3(.053,.060,.072),metal);
  vec3 dye=max(swatch,vec3(.001));
  vec3 albedo=pow(dye,vec3(1.24))*tint;
  float orange=smoothstep(.10,.42,dye.r-dye.b);
  albedo=mix(albedo,vec3(.94,.85,.66)*pow(dye,vec3(1.44)),orange*(1.-metal));
  float rough;
  albedo=slEnamel(albedo,localPoint,metal,rough);
  float polish=1.24-.36*rough;
  vec3 base=albedo*(vec3(.228,.26,.314)+.13*n.y+vec3(.92,.847,.741)*a+vec3(.255,.38,.58)*b);
  base+=vec3(.87,.921,1.)*((.013+metal*.063)*streak+(.07+.24*metal)*gloss+(.035+.061*metal)*rim)*polish;
  base+=vec3(.80,.91,1.)*(.38*bounce+.06*b*b);
  base+=vec3(.25,.115,.028)*max(0.,-n.x-.31)*max(0.,-n.y);
  base=base/(.95+.29*base);
  gl_FragColor=vec4(base,1.);
  #include <colorspace_fragment>
}
`
    });
    paint.set(slot,out);return out;
  }
  if(rig.extraMesh)rig.extraMesh.visible=false;
  if(key==='wasp'||key==='warden'){
    // The derived airframe and chassis have their own stencil.
    const label=b.body.children.find(el=>el.isMesh&&el.geometry.type==='PlaneGeometry'||el.isMesh&&el.material.map&&el.geometry.attributes.position.count===8);
    if(label&&key==='wasp')label.visible=false;
    if(key==='warden'){const old=b.body.children.find(el=>el.isMesh);if(old)old.visible=false}
  }
  root.traverse(o=>{
    if(!o.isMesh)return;
    o.frustumCulled=false;o.castShadow=false;
    o.material=Array.isArray(o.material)?o.material.map(q=>replace(q,o.geometry)):replace(o.material,o.geometry);
  });
  if(key==='warden')root.position.y=.094;
  if(key==='turret')root.position.y=.012;
  const feet=quad?Ky.legs.map(id=>({node:b['shin'+id],tip:new T.Vector3(0,-Ky.L2+Ky.footR*.6,0)})):[];
  const ik={};
    function show(time,move,hot){
    const t=time+phase, breathing=.5+.5*sin(2.75*t);
    const surge=hot*(.54+.46*Math.pow(.5+.5*cos(t*12),3));
    if(air){
      const quick=key==='wasp';
      root.position.y=(quick?.38:.47)+sin(t*2.02)*.019+move*.048*sin(t*3.3);
      b.body.rotation.set(.036*sin(1.64*t)+move*.15+hot*(quick?.29:.06),
        .07*sin(t*1.4)+move*.28*sin(t*1.96),.042*cos(t*1.83)+move*.186*cos(t*1.96));
      b.gimbalYaw.rotation.y=(.41-.32*hot)*sin(t*1.41);
      b.ball.rotation.x=.095+.09*cos(t*1.48)-hot*.158;
      b.gun.rotation.x=b.ball.rotation.x*.66;
      for(let j=0;j<4;j++){
        let z=b['rotor'+j];
        z.rotation.y=(j===1||j===2?-1:1)*((quick?12:8)*t*(1+j*.013)+.66*j+move*2.4*sin(t*3.2)+hot*1.14*sin(8*t));
      }
      let beat=t%1.36;
      b.strobeW.scale.setScalar(beat<.1?.96:.0001);
      b.strobeR.scale.setScalar(beat>.8&&beat<1||beat<.2?1:.04);
      b.strobeG.scale.copy(b.strobeR.scale);
      lens.color.setRGB(quick?6:1.1+4*hot,quick?.84:1.88-hot*1.6,quick?.08:2.75-hot*2.61).multiplyScalar(.82+.18*breathing+surge);
      if(quick){
        parts.coreMesh.scale.setScalar(1+.18*surge);
        parts.coreMat.color.setRGB(5.8+surge*5,2.47-1.94*hot,.122);
      }
    }else if(quad){
      // Ground the four contact points with the same leg solver as the mission.
      const heavy=key==='warden', step=t*(heavy?5.04:7.65);
      const roll=move*.043*cos(step),pitch=.009*sin(1.64*t)+.027*move*sin(step*2)-hot*.057;
      const height=Ky.stand+.006*sin(2*t)-hot*.105+move*(.014*sin(step*2)-.024);
      b.body.position.set(.01*move*sin(step),height,0);
      b.body.rotation.set(pitch,0,roll);
      b.head.rotation.set(.04+.082*sin(t*1.48)-hot*.105,(.35-.28*hot)*sin(t*1.4),.022*cos(t));
      b.turret.rotation.y=(.31-.22*hot)*sin(t*.96)+.035*hot*sin(t*3.2);
      b.gun.rotation.x=.038*sin(1.3*t)-hot*.08-pitch*.5;
      b.antenna.rotation.set(move*.15*sin(step+.3),0,-roll*1.7);
      b.beacon.scale.setScalar(t%1.34<.22||t%1.34>.42&&t%1.34<.54?1:.0001);
      lens.color.setRGB(1.96+surge*6.2,.86-.69*hot,.21-hot*.13);
      const ca=cos(pitch),sa=sin(pitch),cb=cos(roll),sb=sin(roll);
      for(let j=0;j<4;j++){
        const side=Ky.side[j],leg=Ky.legs[j],theta=step+(j===0||j===3?0:pi);
        let x=side*(Ky.footX+.033*hot)-b.body.position.x;
        let y=Ky.footR*.6+.117*move*Math.max(0,sin(theta))-height;
        let z=Ky.footZ[j]-.147*move*cos(theta)+Ky.fore[j]*hot*.076;
        const yy=y*ca+z*sa;
        US(ik,x*cb+yy*sb-side*Ky.hipX,-x*sb+yy*cb-Ky.hipY,-y*sa+z*ca-Ky.fore[j]*Ky.hipZ,side,Ky.l0,Ky.L1,Ky.L2-Ky.footR*.6);
        b['abd'+leg].rotation.z=ik.abd;b['thigh'+leg].rotation.x=ik.hip;b['shin'+leg].rotation.x=ik.knee;
      }
      if(heavy){
        parts.citvGrp.rotation.y=(1-hot)*sin(t*1.6)*1.72+hot*.22*sin(2.4*t);
        parts.haloRing.rotation.z=t*1.45;parts.innerRing.rotation.z=-2.1*t;
        parts.coreMat.color.setRGB(6.4+surge*6,2.5-hot*2.23,.12).multiplyScalar(.72+.37*breathing);
        parts.haloMat.color.copy(parts.coreMat.color);
      }
    }else{
      parts.head.rotation.y=(.145+move*.98)*sin(t*(1.15))*(1-hot)+hot*.22*sin(2*t);
      parts.gun.rotation.x=-.058+.046*sin(t*1.8)-move*.157*sin(t*2.3)-hot*.081;
      parts.radar.rotation.y=t*1.35+.32*sin(2.1*t)+move*2.12*sin(t);
      parts.beaconMat.color.setRGB(5.72,.9-.66*hot,.07).multiplyScalar(.4+.93*breathing+surge);
      parts.lensMat.color.setRGB(5.8+surge*6,2.4-hot*1.85,.11);
      parts.brlL.position.z=.14-hot*.05*Math.pow(Math.max(0,cos(t*12)),4);
      parts.brlR.position.z=.14-hot*.05*Math.pow(Math.max(0,-cos(t*12)),4);
    }
  }

  show(0,0,0);
  return {root,feet,air,show};
}

/* Scale the display, not the live actors. Each row stores a rest centre, a safety envelope and a catalogue angle. */
const slUnits={
 guard:{code:'IG-07',name:'港区铁卫',tag:'铁卫',role:'双足重装巡逻机',note:'铁卫高 2.24 米。左臂盾牌上的「07」和白色浪纹是它的标志。切换战斗姿态，查看右臂护甲展开。',motion:'行走',center:[1.122,0],box:[1.92,2.34,1.53],view:[-.33,.058],sole:[1,.64]},
 commander:{
    code:'IG-00',name:'铁卫指挥官',tag:'指挥官',role:'港区四足首领',note:'双环相位炮与六联潮汐阵列分置两肩。半血后进入过载，地面出现多重光圈。独眼和穹顶是弱点。',motion:'行走',center:[1.65,-.018],box:[5.81,3.54,4.96],view:[-.228,.125],sole:[2.68,2.05]
  },
 gull:{code:'GL-04',name:'海鸥',tag:'海鸥',role:'空中巡逻机',note:'橙色护圈和双尾翼勾勒出巡逻机的轮廓。机腹的蓝色镜头能独立转动，巡航时跟随机体侧倾。',motion:'巡航',center:[.44,0],box:[1.27,.809,1.19],view:[-.528,.443],sole:[.61,.46],air:true},
 wasp:{code:'WSP-07',name:'黄蜂',tag:'黄蜂',role:'高速突袭机',note:'前大后小的四组旋翼围绕分节机身。黄黑斜纹、尖头面甲和蜂巢灯阵在俯视时最容易辨认。',motion:'巡航',center:[.323,0],box:[1.01,.621,1.065],view:[-.618,.611],sole:[.52,.403],air:true},
 hound:{code:'H-03',name:'猎犬',tag:'猎犬',role:'轻型四足巡逻机',note:'低伏的头甲、横向琥珀目镜和上扬的长天线是猎犬的标志。切换侧视，观察对角两足交替迈步。',motion:'行走',center:[.592,-.093],box:[.958,1.38,2.136],view:[-.957,.152],sole:[.491,.901]},
 warden:{code:'W-09',name:'典狱长',tag:'典狱长',role:'重臂猿型守卫',note:'双臂装有震潮拳套。远处投射双束脉冲，靠近时蓄力砸地。面甲和背部发光核心是弱点。',motion:'行走',center:[1.156,.116],box:[3.17,2.546,2.918],view:[-.34,.137],sole:[1.481,1.292]},
 turret:{code:'T-06',name:'哨戒炮塔',tag:'炮塔',role:'固定哨戒单元',note:'三点支架和橙色支脚固定底座。切换巡扫，可以看到上层机体和顶部雷达各自转动。',motion:'巡扫',center:[.734,.014],box:[1.924,1.599,2.076],view:[-.766,.173],sole:[.97,.933]}
};
const slKeys=Object.keys(slUnits);
function slWall(ratio,compare=false){
 if(compare)return {w:21.96,h:6.48,slots:{
   commander:[-.429,.017,slDock.scale,0,.032],guard:[-6.49,-1.658,1,.038,.032],warden:[6.689,-1.624,1,-.114,.032],
   gull:[-7.57,1.523,1,.483,.43],wasp:[7.24,1.513,1,-.526,.581],
   hound:[-8.978,-2.188,1,1.044,.034],turret:[9.474,-2.046,1,-.712,.032]
 }};
 if(ratio<.90)return {w:5.82,h:8.83,slots:{
   gull:[-1.42,3.59,1.509,.477,.482],wasp:[1.42,3.59,1.877,-.44,.505],
   commander:[0,1.374,.817,0,.071],
   guard:[-1.455,-1.128,.801,.145,.045],warden:[1.328,-1.083,.712,-.341,.14],
   hound:[-1.379,-3.284,1.264,.909,.151],turret:[1.366,-3.134,1.165,-.692,.164]}};
 if(ratio<1.43)return {w:8.92,h:6.94,slots:{
   gull:[-3.013,2.422,1.506,.46,.39],wasp:[3.013,2.392,1.841,-.43,.451],
   commander:[0,1.183,.763,0,.073],
   guard:[-3.45,-.432,.929,.186,.06],warden:[3.184,-.554,.644,-.414,.151],
   hound:[-1.627,-2.193,1.278,.925,.143],turret:[1.431,-2.085,1.264,-.69,.184]}};
 return {w:11.59,h:5.68,slots:{
    guard:[-4.414,-.559,1.29,.243,.059],warden:[4.103,-.498,.883,-.433,.164],
    gull:[-3.822,1.825,1.69,.453,.399],wasp:[3.888,1.749,2.163,-.481,.547],
    commander:[-.165,.864,.935,0,.088],
    hound:[-1.872,-1.754,1.226,1.006,.169],turret:[1.451,-1.701,1.056,-.652,.152]}};
}
function slTurn(item,unit,x,y,sc,a,p,cy=unit.center[0],cz=unit.center[1]){
  item.pivot.position.set(x,y,0);
  item.pivot.rotation.set(p,a,0,'XYZ');
  item.pivot.scale.setScalar(sc);
  item.lift.position.set(0,-cy,-cz);
}


