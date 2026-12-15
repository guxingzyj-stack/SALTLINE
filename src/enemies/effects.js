function wakeSteam(T,root){
 let g=wakeSteam.shape;
 if(!g){
   let points=[];
   for(let i=0;i<20;i++)for(let [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
     points.push(x,y,i)
   }
   g=wakeSteam.shape=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 }
 const uniforms={vent:{value:new T.Vector4()},steam:{value:new T.Vector4()}};
 const mat=new T.ShaderMaterial({name:'Heat bleed',transparent:true,depthWrite:false,toneMapped:false,uniforms,
 vertexShader:`
 uniform vec4 vent,steam;
 varying vec4 flow;
 void main(){
   float i=position.z, ember=step(11.,i);
   float p=fract(steam.x*(.675+.64*ember)+i*.618034);
   float f=i*2.394+steam.x*1.7;
   vec4 v=modelViewMatrix*vec4(vent.xyz,1.);
   float unit=vent.w*length(modelViewMatrix[1].xyz);
   vec3 drift=vec3(.189*sin(3.81*f)+.15*sin(2.14*f),.052*cos(f),0.);
   v.xyz+=(drift*p+vec3(p*p*.174,p*(.83+ember*.21),0.))*unit;
   vec2 r=mix(vec2(.149+.237*p),vec2(.007,.018+.018*p),ember);
   v.xy+=unit*position.xy*r;
   flow=vec4(position.xy,p,i);
   gl_Position=projectionMatrix*v;
 }`,fragmentShader:`
 uniform vec4 steam;
 varying vec4 flow;
 float wh(vec2 p){vec3 q=fract(p.xyx*vec3(.1323,.2341,.334));q+=dot(q,q.yzx+23.5);return fract((q.x+q.y)*q.z);}
 float fb(vec2 p){
   vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(wh(a),wh(a+vec2(1.,0.)),f.x),mix(wh(a+vec2(0.,1.)),wh(a+1.),f.x),f.y);
 }
 void main(){
   float t=flow.z,i=flow.w,r2=dot(flow.xy,flow.xy);
   if(r2>1.)discard;
   float amp=(1.-smoothstep(.0,.99,t))*steam.y;
   if(i>10.5)gl_FragColor=vec4(2.51,.45+.236*sin(i),.026,amp*(1.-r2));
   else{
     vec2 uv=flow.xy+vec2(i*8.,steam.x*.28+i*.69);
     float haze=fb(uv*3.83)*.66+.34*fb(uv*9.);
     float cloud=pow(max(0.,1.-r2+.56*(haze-.53)),2.);
     vec3 c=mix(vec3(.039,.042,.051),vec3(.314,.341,.393),t*(.61+haze));
     c+=vec3(1.40,.213,.004)*exp(-t*17.)*(1.-r2)*(.55+.57*haze);
     gl_FragColor=vec4(c,clamp(amp*.648*cloud,0.,.66));
   }
   #include <colorspace_fragment>
 }`});
 const mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;mesh.renderOrder=3;mesh.name='Vent vapour';root.add(mesh);
 return {mesh,uniforms}
}

function wakeUniforms(T){
 return {wakeState:{value:new T.Vector4(0,0,0,0)},wakePit0:{value:new T.Vector4(0,0,0,0)},wakePit1:{value:new T.Vector4(0,0,0,0)},wakePit2:{value:new T.Vector4(0,0,0,0)}}
}
function wakeRig(T,m,id){
 if(m.wake)return m.wake;
 const root=m.root,plates=m.wakePlates||m.parts?.wakePlates||[],boss=id==='commander';
 const size=({guard:.59,commander:1.26,gull:.262,wasp:.236,hound:.411,warden:.861,turret:.442})[id];
 const u=m.uniforms||m.wakeMaterial.uniforms,v=u.wakeState.value;
 const V=T.Vector3,temp=new V(),inv=new T.Matrix4(),live=new V();
 const pits=[u.wakePit0.value,u.wakePit1.value,u.wakePit2.value],slots=pits.map(vec=>({vec,node:null,pt:new V(),r:0}));
 let damaged=0,plume=null,seat=null,pulse=0,previous=0;
 const q=m.wake={ratio:1,plates,reset,hit,state,slots};
 const cut=plates.length===2?[.68,.348]:[.68,.48,.25,.22];
 function reset(){
   damaged=pulse=0;seat=null;previous=0;q.ratio=1;v.set(0,0,0,0);
   for(const s of slots){s.node=null;s.vec.set(0,0,0,0)}
   for(const p of plates)p.visible=true;
   if(plume)plume.mesh.visible=false;
   if(m.setOverdrive)m.setOverdrive(1,0,true)
 }
 function store(node,at,r,world){
   const p=slots.pop();slots.unshift(p);for(let i=0;i<3;i++)slots[i].vec=pits[i];p.node=node;p.pt.copy(at);p.r=r;
   if(world)node.worldToLocal(p.pt);
 }
 function center(node){
   let geo=node.geometry;
   if(!geo)return temp.set(0,0,0);
   if(!geo.boundingSphere)geo.computeBoundingSphere();
   return temp.copy(geo.boundingSphere.center)
 }
 function hit(at,strength,t){
   root.updateWorldMatrix(true,true);
   const dist=root.getWorldScale(live).x||1;
   let node=null,d0=1e6;
   if(at&&Number.isFinite(at.x+at.y+at.z)){
     root.traverseVisible(z=>{
       if(!z.isMesh||z.material?.uniforms!==u||!z.geometry)return;
       let d=center(z).applyMatrix4(z.matrixWorld).distanceTo(at);
       const r=z.geometry.boundingSphere.radius*dist;
       d=Math.max(0,d-r)+.154*d;
       if(d<d0){d0=d;node=z}
     })
   }
   const power=Math.min(1,.55+strength*2.56);
   if(node&&d0<size*dist*.761){
      store(node,at,size*(.286+.153*power),true);
   }else{
      const p=plates[Math.min(damaged,plates.length-1)];
      if(p)store(p,center(p),size*.398,false)
   }
   pulse=1;previous=t
 }
 function state(health,t,snap=false,drop=null,far=false){
   let hp=Math.max(0,Math.min(1,health));
   if(hp>q.ratio+.00001)reset();
   if(hp===1&&q.ratio===1)return;
   q.ratio=hp;
   root.updateWorldMatrix(true,false);
   const s=Math.abs(live.setFromMatrixScale(root.matrixWorld).x)||1;
   for(let j=damaged;j<plates.length&&hp<=cut[j];j++){
     const p=plates[j];p.updateWorldMatrix(true,false);
     if(drop&&p.visible&&!far)drop(p,j,size,s);
     seat=p;p.visible=false;damaged=j+1;
     store(p,center(p),size*.478,false)
   }
   if(m.setOverdrive)m.setOverdrive(hp,t,snap);
   v.set(1-hp,snap?0:pulse*Math.max(0,1-(t-previous)*6.3),boss&&hp>0&&hp<=.5?(hp<=.25?2:1):0,t);
   if(far){for(let c of pits)c.w=0}else for(let z of slots){
     if(!z.node)continue;
     z.node.updateWorldMatrix(true,false);
     temp.copy(z.pt).applyMatrix4(z.node.matrixWorld);z.vec.set(temp.x,temp.y,temp.z,1/(z.r*s))
   }
   if(seat&&hp>0&&hp<=.48&&!far){
     if(!plume)plume=wakeSteam(T,root);
     plume.mesh.visible=true;seat.updateWorldMatrix(true,false);
     inv.copy(root.matrixWorld).invert();
     center(seat).applyMatrix4(seat.matrixWorld).applyMatrix4(inv);
     if(boss){
       temp.y+=.21;
       temp.x+=Math.sign(temp.x)*.172;
       temp.z+=Math.sign(temp.z)*.127
     }else if(m.parts&&id!=='warden')temp.y+=size*.091;
     else temp.x+=Math.sign(temp.x)*size*.174;
     const f=plume.uniforms;
     f.vent.value.set(temp.x,temp.y,temp.z,size*(hp<=.25?1.51:1.1));
     f.steam.value.set(t+size*3,hp<=.25?1.14:.75,0,0);
   }else if(plume)plume.mesh.visible=false
 }
 reset();return q
}

// Detached shells are purely visual. Their simulation never touches the mission RNG or colliders.
function wakeFleet(T,n){
 const pool=[],relative=new T.Matrix4(),origin=new T.Vector3(),scale=new T.Vector3(),quat=new T.Quaternion();
 let current=null,index=0,ground=0;
 function drop(p,j,size,s){
   if(!p.isMesh||!p.geometry||!n.scene)return;
   let d=pool[index];index=(index+1)%14;
   if(!d){
      const body=new T.Group(),part=new T.Mesh(p.geometry,p.material);
      body.name='Detached plating';body.add(part);n.scene.add(body);
      d=pool[(index+13)%14]={body,part,velocity:new T.Vector3(),age:0,init:new T.Vector3()}
   }
   const {body,part}=d;
   part.geometry=p.geometry;part.material=p.material;
   if(!p.geometry.boundingSphere)p.geometry.computeBoundingSphere();
   const mid=p.geometry.boundingSphere.center;
   if(n.preview){
     relative.copy(n.scene.matrixWorld).invert().multiply(p.matrixWorld);
   }else relative.copy(p.matrixWorld);
   relative.decompose(origin,quat,scale);
   d.age=0;d.init.copy(scale);body.scale.copy(scale);body.quaternion.copy(quat);
   body.position.copy(mid).applyMatrix4(relative);part.position.copy(mid).negate();
   if(n.preview)origin.set(0,0,0);
   else current.rig.group.getWorldPosition(origin);
   d.velocity.subVectors(body.position,origin);d.velocity.y=0;
   if(d.velocity.lengthSq()<.001)d.velocity.x=j%2?1:-1;
   d.velocity.normalize().multiplyScalar(.69+size*.767);d.velocity.y=.776+.237*j;
   d.y=ground+Math.max(.016,.06*size*s);d.bounce=0;d.rot=j%2?-1:1;body.visible=true
 }
 function tick(dt){
   for(const d of pool){
     let b=d.body;if(!b.visible)continue;d.age+=dt;
     if(d.age>=2.54){b.visible=false;continue}
     if(d.bounce<2){
       d.velocity.y-=9.81*dt;b.position.addScaledVector(d.velocity,dt);
       b.rotateX(dt*3.66*d.rot);b.rotateZ(dt*5.6*d.rot);
       if(b.position.y<=d.y&&d.velocity.y<0){
         b.position.y=d.y;d.velocity.multiplyScalar(.364);d.velocity.y*=-.702;
         d.bounce++;
       }
     }
     if(d.age>1.88)b.scale.copy(d.init).multiplyScalar(Math.max(0,(2.54-d.age)/.66));
   }
 }
 function start(g){
   const m=g.rig.model||g.rig.visual;if(!m)return;
   const q=wakeRig(T,m,g.type==='boss'?'commander':g.type==='mech'?'guard':g.type);
   q.reset();
   g.wakeNote=(pt,loss)=>{
     apply(g);
     if(g.alive){
        q.hit(pt,loss/Math.max(g.maxHp,1),n.time.t);
        apply(g)
     }
   };
 }
 function apply(g){
   const m=g.rig.model||g.rig.visual;if(!m?.wake||g.hp>=g.maxHp&&m.wake.ratio===1)return;
   const far=n.camera&&g.pos.distanceToSquared(n.camera.position)>((n.quality?.name==='low'?20:35)**2);
   current=g;ground=g.pos.y;
   if(m.wake.ratio>g.hp/g.maxHp&&(g.type==='wasp'||g.type==='gull')&&n.physics?.groundHeight)ground=n.physics.groundHeight(g.pos.x,g.pos.z,g.pos.y+.12);
   if(!Number.isFinite(ground))ground=g.pos.y-.5;
   m.wake.state(g.alive?g.hp/Math.max(1,g.maxHp):0,n.time.t,false,drop,far)
 }
 return {start,apply,tick,drop,clear(){for(const d of pool)d.body.visible=false}}
}

