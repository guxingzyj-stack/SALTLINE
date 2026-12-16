// A seated rig uses the role's existing bind-space suit and field lighting.
// The rigid parts share a single draw. Keep the source geometry immutable so
// dismounting and swapping characters never affect a different actor.
function slCrewSeat(T,actor,mobile){
  const parts=actor.parts,skin=parts.chest.material,scale=.00210;
  // Packs are stowed. This also leaves the rear row's knees clear of the
  // front seats. Bind-space tint and normals stay attached to each panel.
  const nodes=Object.keys(parts).filter(k=>k!=='pack');
  // These are already the field LODs. A second clustering pass would move
  // visor corners and break small panel seams at close range.
  const sources=nodes.map(k=>parts[k].geometry);
  const geometry=new T.BufferGeometry();
  const count=sources.reduce((n,g)=>n+g.attributes.position.count,0);
  const joints=new Uint8Array(count),Index=count>=65535?Uint32Array:Uint16Array;
  const indices=new Index(sources.reduce((sum,g)=>sum+g.index.count,0));
  for(const [name,attr] of Object.entries(sources[0].attributes)){
    const data=new attr.array.constructor(count*attr.itemSize);
    let offset=0;
    for(const g of sources){
      const src=g.attributes[name].array;
      data.set(src,offset);offset+=src.length;
    }
    geometry.setAttribute(name,new T.BufferAttribute(data,attr.itemSize,attr.normalized));
  }
  let base=0,indexOffset=0;
  sources.forEach((g,index)=>{
    const size=g.attributes.position.count;
    joints.fill(index,base,base+size);
    for(const i of g.index.array)indices[indexOffset++]=base+i;
    base+=size;
  });
  geometry.setAttribute('joint',new T.BufferAttribute(joints,1));
  geometry.setIndex(new T.BufferAttribute(indices,1));
  geometry.boundingSphere=new T.Sphere(new T.Vector3(0,500,100),440);
  const material=new T.ShaderMaterial({
    uniforms:{...skin.uniforms,seatPose:{value:nodes.map(k=>parts[k].matrix)}},
    vertexShader:`
      attribute vec4 coat;
      attribute vec3 tint;
      attribute float joint;
      uniform mat4 seatPose[${nodes.length}];
      varying vec3 W,N,P,C;
      varying vec4 M;
      void main(){
        mat4 jointMatrix=seatPose[int(joint)];
        M=coat;C=tint;P=position;
        N=mat3(modelMatrix)*mat3(jointMatrix)*normal;
        vec4 w=modelMatrix*jointMatrix*vec4(position,1.);
        W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    // The chase camera sees the rear of the helmets. Match a pair of narrow
    // reflective tabs to each role's visor colour, above the headrests.
    fragmentShader:skin.fragmentShader.replace('#include <tonemapping_fragment>',`
      float tape=max(abs(abs(P.x)-19.)-15.,abs(P.y+.12*abs(P.x)-790.)-5.);
      float edgeWidth=clamp(.5*fwidth(tape),.75,6.);
      float tag=(1.-smoothstep(-edgeWidth,edgeWidth,tape))*smoothstep(16.,28.,-P.z);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,1.28*slTrim,tag);
      #include <tonemapping_fragment>
    `)
  });
  const rider=new T.Mesh(geometry,material),root=actor.root;
  rider.name='SL_Rover / '+actor.role;rider.visible=false;
  root.add(rider);
  const v=(...args)=>new T.Vector3(...args);
  const rot=(x,y=0,z=0)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
  const ref=v(),axis=v(),pole=v(),turn=new T.Quaternion();
  const upper=Math.hypot(23,131),fore=Math.hypot(10,117);
  const thigh=Math.hypot(19,152,3),shin=Math.hypot(14,169,3);
  function place(name,bind,point,q){
    const part=parts[name];
    part.quaternion.copy(q);
    part.position.copy(point).sub(ref.copy(bind).applyQuaternion(q));
  }
  function link(name,bind,end,at,to){
    turn.setFromUnitVectors(axis.subVectors(end,bind).normalize(),pole.subVectors(to,at).normalize());
    place(name,bind,at,turn);
  }
  function bend(a,b,bias,l,h){
    axis.subVectors(b,a);
    const d=axis.length(),x=(l*l+d*d-h*h)/(2*d);
    axis.normalize();
    bias.addScaledVector(axis,-bias.dot(axis)).normalize();
    return a.clone().addScaledVector(axis,x).addScaledVector(bias,Math.sqrt(Math.max(0,l*l-x*x)));
  }
  // Character axes point left and forward. Coordinates here are in the same
  // 820-unit bind space as hero/actor.js, relative to the seat's floor origin.
  const hips=v(0,363,-26);
  function legs(rear){
    place('waist',v(0,403,0),hips,rot(-.035));
    for(const s of [-1,1]){
      const side=s<0?'R':'L',hip=hips.clone().setX(s*49);
      // Rear boots rest on the floor. The front pair reaches the raised,
      // sloped pedal box without dropping the toes below the lower cowl.
      const foot=v(s*77,rear?292:328,(rear?205:284)+s*3);
      const knee=bend(hip,foot,v(s*.13,1,.35),thigh,shin);
      link('thigh'+side,v(s*49,403,0),v(s*68,251,3),hip,knee);
      link('shin'+side,v(s*68,251,3),v(s*82,82,0),knee,foot);
      place('boot'+side,v(s*82,82,0),foot,rot(rear?0:-.18,s*.07));
    }
  }
  function torso(m,car,time){
    const driving=m.seat===0&&m.alive,steer=car.steering||0;
    const t=time+1.64*m.id,breath=1.3*Math.sin(t*1.9);
    const sway=Math.min(1,Math.abs(car.speed)*.12)*Math.sin(time*12.2);
    const lean=m.alive?(driving?.17:.076)+.004*breath+.009*sway:.36;
    const tilt=driving?steer*.037:0;
    const spine=rot(lean,0,tilt),chest=v(0,460+breath+sway,-20+lean*52);
    const anchor=v(0,500,0);
    const at=(x,y)=>v(x,y-500,0).applyQuaternion(spine).add(chest);
    place('chest',anchor,chest,spine);
    place('pack',anchor,chest,spine);
    const glance=driving?-.31*steer:.19*Math.sin(t*.85)+(m.seat%2?-.18:.18);
    place('head',v(0,698,0),at(0,698),rot(m.alive?.035+.012*breath:.62,glance,tilt));
    for(const s of [-1,1]){
      const side=s<0?'R':'L',shoulder=at(s*108,663);
      // Both palms slide along the tilted rim at full lock. Passengers rest
      // their hands on their thighs above the front and rear footwells.
      const a=.28+s*steer*.73,r=.153;
      const palm=driving?v(s*r*Math.cos(a),1.02+.94*r*Math.sin(a),.333+.34*r*Math.sin(a)).divideScalar(scale):
        v(s*65,m.seat>1?484:449,81+s*6);
      const cuff=s<0?v(-26,0,3):v(-12,-18,-4);
      const elbow=bend(shoulder,palm,v(s*.32,-1,-.58),upper,fore+cuff.length());
      const wrist=elbow.clone().lerp(palm,fore/(fore+cuff.length()));
      link('arm'+side,v(s*108,663,0),v(s*131,532,0),shoulder,elbow);
      link('fore'+side,v(s*131,532,0),v(s*141,415,0),elbow,wrist);
      link('hand'+side,v(),cuff,palm,wrist);
    }
  }
  let seat=-1,refresh=0,alive;
  function show(m,car,time,scene){
    const changed=seat!==m.seat;
    if(changed){
      seat=m.seat;legs(seat>1);
      for(const part of Object.values(parts))part.visible=false;
      rider.visible=true;
      root.scale.setScalar(scale);
    }
    // Copy chassis roll without parenting to the truck. The actor and the
    // truck have independent lifetimes and must never dispose each other's meshes.
    root.visible=true;
    root.rotation.set(0,car.yaw,car.chassis?.rotation.z||0,'YZX');
    root.position.set(seat%2?.412:-.412,0,seat>1?.535:-.414).applyQuaternion(root.quaternion).add(car.pos);
    root.rotateY(Math.PI);
    if(changed||time>=refresh||m.alive!==alive){
      alive=m.alive;refresh=time+(seat===0?0:mobile?.07:.04);
      torso(m,car,time);
      scene.player=m;
      actor.environment(scene,time,1);
    }
  }
  function leave(){
    if(seat<0)return;
    seat=-1;rider.visible=false;
    root.scale.setScalar(1.86/820);root.rotation.set(0,0,0,'XYZ');
    for(const part of Object.values(parts))part.visible=true;
  }
  return {show,leave,dispose(){rider.removeFromParent();geometry.dispose();material.dispose()}};
}
