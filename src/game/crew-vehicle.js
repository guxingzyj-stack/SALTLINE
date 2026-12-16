// RECON-4X4. Generated offline with tools/export_rover.py. A shared tyre mesh
// and face colours keep the assembled vehicle to seven draws before loading.
const slRoverData=/*@asset transport/rover.json*/null;
function slCrewTruckMesh(T){
  const root=new T.Group(),chassis=new T.Group(),wheels=[],geos=new Set();
  root.name='SL_Rover';chassis.name='Body';root.add(chassis);
  const {parts,palette,anchors}=slRoverData;
  const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.47,metalness:.39});
  const rubber=new T.MeshStandardMaterial({vertexColors:true,roughness:.74,metalness:.14});
  const lights=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
  const tints=palette.map(hex=>new T.Color(hex));
  function load(id,material){
    const [nv,nt,payload]=parts[id],bytes=BTGame.slInflate64(payload);
    if(bytes.length!==6*nv+7*nt)throw Error('Invalid vehicle mesh '+id);
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    const points=new Float32Array(nt*9),colors=new Uint8Array(nt*9);
    for(let i=0;i<nt;i++){
      const tint=tints[bytes[6*nv+6*nt+i]];
      for(let k=0;k<3;k++){
        const v=view.getUint16(nv*6+i*6+k*2,true)*6,j=i*9+k*3;
        for(let axis=0;axis<3;axis++)points[j+axis]=view.getInt16(v+2*axis,true)*.0001;
        colors[j]=Math.round(255*tint.r);colors[j+1]=Math.round(255*tint.g);colors[j+2]=Math.round(255*tint.b);
      }
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(points,3));
    geometry.setAttribute('color',new T.BufferAttribute(colors,3,true));
    geometry.computeVertexNormals();geometry.computeBoundingSphere();geos.add(geometry);
    const obj=new T.Mesh(geometry,material);
    obj.name=id;obj.receiveShadow=obj.castShadow=material!==lights;
    return obj;
  }
  chassis.add(load('Body',paint),load('Light',lights));
  const column=new T.Group(),steering=load('Steering',paint);
  column.position.fromArray(anchors.Steering);column.rotation.x=anchors.tilt;
  column.add(steering);chassis.add(column);
  const wheel=load('Wheel_FR',rubber);
  for(const name of ['Wheel_FL','Wheel_FR','Wheel_RL','Wheel_RR']){
    const hub=new T.Group(),rim=wheel.clone();hub.name=name;
    rim.name='Airless';rim.scale.x=name.endsWith('L')?-1:1;
    hub.position.fromArray(anchors[name]);hub.add(rim);root.add(hub);wheels.push(hub);
  }
  const parcel=slColdCaseMesh(T),cargo=parcel.root;
  cargo.position.fromArray(anchors.CargoSocket);cargo.visible=false;chassis.add(cargo);
  return {root,wheels,cargo,chassis,steering,dispose(){
    root.removeFromParent();parcel.dispose();
    geos.forEach(g=>g.dispose());paint.dispose();lights.dispose();rubber.dispose();
  }};
}

// Walking navigation has insufficient clearance. Build a 0.5 m grid only
// when routing, with space for a full turn, including the cell diagonals.
function slCrewTruckPath(world,from,target){
  const {w,h,cell,minX,minZ}=world.nav._grid(),r=2.68;
  const col=x=>Math.round((x-minX)/cell), row=z=>Math.round((z-minZ)/cell);
  const xOf=i=>minX+i%w*cell,zOf=i=>minZ+Math.floor(i/w)*cell;
  const prev=new Int32Array(w*h).fill(-1), queue=new Int32Array(w*h);
  for(let i=0;i<w*h;i++){
    const x=i%w,z=Math.floor(i/w);
    if(Math.min(x,z,w-x,h-z)*cell<r)prev[i]=-2;
  }
  for(const b of world.boxes){
    if(b.tag==='crew/rover'||b.bulletOnly||b.max.y<=.24||b.min.y>2.04)continue;
    const loX=Math.max(0,col(b.min.x-r)),hiX=Math.min(w-1,col(b.max.x+r));
    const loZ=Math.max(0,row(b.min.z-r)),hiZ=Math.min(h-1,row(b.max.z+r));
    for(let j=loZ;j<=hiZ;j++){
      const z=minZ+j*cell,dz=Math.max(0,b.min.z-z,z-b.max.z);
      for(let i=loX;i<=hiX;i++){
        const x=minX+i*cell,dx=Math.max(0,b.min.x-x,x-b.max.x);
        if(dx*dx+dz*dz<r*r)prev[j*w+i]=-2;
      }
    }
  }
  const start=row(from.z)*w+col(from.x);
  if(prev[start]!==-1)return null;
  let count=1,end=-1,best=5;
  queue[0]=prev[start]=start;
  for(let j=0;j<count;j++){
    const key=queue[j],dx=xOf(key)-target.x,dz=zOf(key)-target.z;
    const distance=Math.sqrt(dx*dx+dz*dz);
    if(distance>=2.48&&distance<best){best=distance;end=key}
    for(const step of [1,-1,w,-w]){
      const next=key+step;
      if(prev[next]===-1){prev[next]=key;queue[count++]=next}
    }
  }
  if(end<0)return null;
  const ids=[end],route=[];
  while(ids[ids.length-1]!==start)ids.push(prev[ids[ids.length-1]]);
  function clear(a,b){
    const dx=xOf(b)-xOf(a),dz=zOf(b)-zOf(a),steps=Math.ceil(Math.hypot(dx,dz)*4);
    for(let i=1;i<steps;i++){
      const key=row(zOf(a)+dz*i/steps)*w+col(xOf(a)+dx*i/steps);
      if(prev[key]<0)return false;
    }
    return true;
  }
  for(let i=ids.length-1;i>0;){
    let j=0;
    while(j<i-1&&!clear(ids[i],ids[j]))j++;
    route.push(new K(xOf(ids[j]),0,zOf(ids[j])));
    i=j;
  }
  return route;
}

function slCrewVehicle(n,squad){
  const pos=new K(),view=new K(),arm=new K(),look=new K();
  const world=n.physics,driver=()=>squad.members.find(m=>m.seat===0)||null;
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
  let model=null,speed=0,yaw=0,steer=0,route=null,destination=null;
  let request=null,message='',braking=false,wasHuman=false,turn=0,camArm=1;
  const invitations=[],parking=[];
  const status=(msg,ok=false)=>{message=msg;return ok};
  const hint=msg=>{message=msg;n.hud?.message?.(msg,2.5)};
  function local(x,z){
    return new K(pos.x+x*Math.cos(yaw)+z*Math.sin(yaw),pos.y,pos.z+z*Math.cos(yaw)-x*Math.sin(yaw));
  }
  // Parked body also affects walking routes. Three short boxes approximate the
  // vehicle's long axis without rebuilding the pedestrian grid while driving.
  function parked(value){
    if(value===!!parking.length)return;
    if(!value){
      for(const box of parking)world.removeBox(box);
      parking.length=0;
      return;
    }
    for(const offset of [-1.16,0,1.16]){
      const p=local(0,offset);
      parking.push(world.addBox([p.x-.81,p.y,p.z-.81],[p.x+.81,p.y+1.66,p.z+.81],
        {tag:'crew/rover',playerOnly:true}));
    }
  }
  function fits(x,z,heading){
    // Oriented rectangle vs. world AABBs. The last land column precedes the water.
    const hx=1.079,hz=2.042,c=Math.cos(heading),s=Math.sin(heading);
    const ax=Math.abs(c),az=Math.abs(s),width=hx*ax+hz*az,depth=hx*az+hz*ax;
    if(x-width<Kn.min.x||x+width>Kn.quayX||z-depth<Kn.min.z||z+depth>Kn.max.z)return false;
    for(const b of world.boxes){
      if(b.tag==='crew/rover'||b.bulletOnly||b.max.y<=.24||b.min.y>2.04)continue;
      if(x+width<b.min.x||x-width>b.max.x||z+depth<b.min.z||z-depth>b.max.z)continue;
      const bx=(b.max.x-b.min.x)*.5,bz=(b.max.z-b.min.z)*.5;
      const dx=x-b.min.x-bx,dz=z-b.min.z-bz;
      if(Math.abs(dx*c-dz*s)<=hx+bx*ax+bz*az&&Math.abs(dx*s+dz*c)<=hz+bx*az+bz*ax)return false;
    }
    return true;
  }
  function playerSync(m){
    if(m!==squad.active)return;
    const p=n.player;
    p.pos.copy(m.pos);p.vel.copy(m.vel);p.eye.copy(m.eye);
    p.yaw=m.yaw;p.pitch=m.pitch;p.speed=0;
    p.crouching=p.sprinting=false;p.onGround=true;
    p.forward.set(-Math.sin(p.yaw),0,-Math.cos(p.yaw));
    p.lastSafe?.copy(p.pos);
  }
  function sync(){
    if(!model)return;
    model.root.position.copy(pos);model.root.rotation.y=yaw;
    model.cargo.visible=squad.cargo==='car';
    const c=Math.cos(yaw),s=Math.sin(yaw);
    for(const m of squad.members){
      if(!(m.seat>=0))continue;
      const side=m.seat%2 ? .412 : -.412,z=m.seat>1 ? .535 : -.414;
      m.pos.set(pos.x+side*c+z*s,pos.y+.4,pos.z+z*c-side*s);
      m.eye.copy(m.pos);m.eye.y+=1.12;m.vel.set(-s*speed,0,-c*speed);
      m.yaw=yaw;m.pitch=0;playerSync(m);
    }
  }
  function release(entry){
    if(entry.mate.destination===entry.point)entry.mate.destination=null;
  }
  function cancel(){
    if(request){release(request);request=null}
    invitations.forEach(release);
    invitations.length=0;
  }
  function clear(){
    cancel();parked(false);
    for(const m of squad.members)m.seat=-1;
    model?.dispose();model=null;
    speed=yaw=steer=turn=0;camArm=1;
    braking=wasHuman=false;message='';destination=route=null;
  }
  function reset(spawnPos){
    clear();pos.copy(spawnPos);
    if(!fits(pos.x,pos.z,0))return status('车位不可用，请步行前往');
    model=slCrewTruckMesh(n.THREE);n.scene.add(model.root);
    pos.y=world.groundHeight(pos.x,pos.z,.24);
    parked(true);sync();return true;
  }
  function save(){
    if(!model)return null;
    return {pos:pos.toArray(),yaw,speed,destination:destination?.toArray()||null,
      seats:squad.members.filter(m=>m.seat>=0).map(m=>[m.id,m.seat])};
  }
  function restore(state){
    if(!state){clear();return false}
    const p=new K().fromArray(state.pos);
    if(!fits(p.x,p.z,state.yaw))return false;
    clear();model=slCrewTruckMesh(n.THREE);n.scene.add(model.root);
    pos.copy(p);yaw=state.yaw;speed=state.speed;
    destination=state.destination?new K().fromArray(state.destination):null;
    for(const [id,seat] of state.seats){
      const m=squad.members.find(m=>m.id===id&&m.alive&&m.seat<0);
      if(m&&seat>=0&&seat<4&&!squad.members.some(m=>m.seat===seat))m.seat=seat;
    }
    parked(!speed);sync();return true;
  }
  function near(m){
    return !!model&&m.alive&&m.seat<0&&Math.abs(m.pos.y-pos.y)<1&&m.pos.distanceToSquared(pos)<4.25**2
      &&world.lineOfSight(m.eye,view.copy(pos).setY(pos.y+1.33));
  }
  function canBoard(){
    return !!squad.active&&near(squad.active)&&Math.abs(speed)<.12;
  }
  function seat(m,index){
    m.seat=index;m.destination=null;
    if(squad.cargo===m.id)squad.cargo='car';
    sync();
  }
  function door(index){
    const side=index%2 ? 1 : -1;
    for(const offset of [1.83,2.04,2.26,2.43]){
      const p=local(side*offset,index>1 ? .63 : -.63);
      if(world.nav.isWalkable(p.x,p.z))return p;
    }
    return null;
  }
  function invite(){
    // A full crew fits in one car. Only nearby followers opt into a ride.
    const walkers=squad.members.filter(m=>m.seat<0&&m.alive&&m!==request?.mate);
    const nearest=walkers.filter(m=>!m.busy&&!m.destination&&m.order!=='hold'&&m.pos.distanceToSquared(pos)<7**2)
      .sort((a,b)=>a.pos.distanceToSquared(pos)-b.pos.distanceToSquared(pos));
    for(let index=1;index<=3&&nearest.length;index++){
      if(squad.members.some(m=>m.seat===index))continue;
      const point=door(index);
      if(!point)continue;
      const mate=nearest.shift();
      mate.destination=point;
      invitations.push({mate,index,point,left:2.8});
    }
  }
  function boarding(dt){
    for(let i=invitations.length-1;i>=0;i--){
      const invitation=invitations[i],{mate,index,point}=invitation;
      invitation.left-=dt;
      const available=mate!==squad.active&&mate.alive&&mate.seat<0&&!mate.busy&&mate.order!=='hold'
        &&mate.destination===point&&invitation.left>0&&Math.abs(speed)<.12
        &&!squad.members.some(m=>m.seat===index);
      if(available&&mate.pos.distanceToSquared(point)>.55**2)continue;
      release(invitation);invitations.splice(i,1);
      if(available)seat(mate,index);
    }
  }
  // Try the occupant's side first, then the opposite doorway and rear step.
  function landing(m){
    const side=m.seat%2?1:-1,z=m.seat>1?.55:-.58;
    const target=squad.target();
    let result=null,score=Infinity;
    for(const [dx,dz] of [[1.67*side,z],[-1.67*side,z],[1.73*side,-z],[-1.73*side,-z],[0,2.76],[0,-2.76]]){
      const point=local(dx,dz);
      // The navigation grid reserves half a metre plus a whole cell around
      // the parked hull. Check capsule clearance at the actual landing point.
      if(point.x<Kn.min.x+.4||point.x>Kn.quayX-.4||point.z<Kn.min.z+.4||point.z>Kn.max.z-.4)continue;
      point.y=world.groundHeight(point.x,point.z,.24);
      if(Math.abs(point.y-pos.y)>.25)continue;
      if(world.spatial.near(point.x,point.z,.4).some(b=>{
        if(b.bulletOnly||b.max.y<=point.y+.24||b.min.y>=point.y+1.86)return false;
        const x=Math.max(0,b.min.x-point.x,point.x-b.max.x),z=Math.max(0,b.min.z-point.z,point.z-b.max.z);
        return x*x+z*z<.38**2;
      }))continue;
      if(squad.members.some(other=>other!==m&&other.seat<0&&!other.retired&&other.pos.distanceToSquared(point)<.68**2))continue;
      if(!world.lineOfSight(m.eye,new K(point.x,point.y+1.35,point.z)))continue;
      const distance=target?point.distanceTo(target):0;
      if(distance<score){result=point;score=distance}
    }
    return result;
  }
  function disembark(m){
    const point=landing(m);
    if(!point)return false;
    m.seat=-1;m.pos.copy(point);m.eye.copy(point);m.eye.y+=zi.eye;m.vel.set(0,0,0);
    playerSync(m);
    if(m===squad.active){
      n.camera.position.copy(m.eye);n.camera.rotation.set(0,yaw,0,'YXZ');
      n.camera.updateMatrixWorld(true);
    }
    return true;
  }
  function stop(){
    cancel();destination=route=null;braking=true;
    return status(Math.abs(speed)>.12?'正在停车':'已停车',true);
  }
  function board(){
    if(!canBoard())return status('请靠近停稳的车辆');
    const old=driver();
    if(old&&!disembark(old))return status('驾驶侧没有下车空间');
    cancel();seat(squad.active,0);invite();braking=false;
    destination=squad.target()?.clone()||null;route=null;
    return status('已接手驾驶',true);
  }
  function ride(){
    const me=squad.active;
    if(!me?.alive||me.seat===0)return status('请切至乘客后请求接送');
    if(me.seat<0&&!canBoard())return status('请靠近停稳的车辆');
    if(request||invitations.length)return status('正在等候队友上车');
    const target=squad.target();
    if(!target)return status('暂无可前往的目标');
    if(Math.hypot(pos.x-target.x,pos.z-target.z)<3.4)return status('已在目标附近');
    const path=slCrewTruckPath(world,pos,target);
    if(!path?.length)return status('车道受阻，请将车开到空旷处');
    const index=me.seat>=0?me.seat:[1,2,3].find(i=>!squad.members.some(m=>m.seat===i));
    if(index===undefined)return status('乘客座已满');
    if(!driver()){
      const options=squad.members.filter(m=>m!==me&&m.alive&&!m.busy&&m.seat<0&&!m.destination&&m.order!=="hold")
        .sort((a,b)=>a.pos.distanceToSquared(pos)-b.pos.distanceToSquared(pos));
      const mate=options[0];
      if(!mate)return status('没有可接单的队友');
      const point=door(0);
      if(!point||!world.nav.findPath(mate.pos,point))
        return status('司机无法到达车门');
      mate.destination=point;request={mate,point,passenger:me,left:5};
    }
    if(me.seat<0)seat(me,index);
    invite();
    braking=false;destination=target.clone();route=path;
    return status(request?'已乘坐，等待司机上车':'已出发',true);
  }
  function exit(){
    const me=squad.active;
    if(!me?.alive||me.seat<0)return false;
    if(Math.abs(speed)>.12){stop();return status('停车后再下车')}
    if(!disembark(me))return status('没有落脚点，请换位置停车');
    stop();
    for(const m of squad.members)if(m.seat>=0&&m.order!=='hold')disembark(m);
    return status('已下车',true);
  }
  function update(dt){
    if(!model||dt<=0)return;
    boarding(dt);
    if(request){
      const {mate,passenger}=request;
      request.left-=dt;
      if(!mate.alive||!passenger.alive||passenger.seat<0||mate.busy||mate.destination!==request.point||request.left<=0){
        stop();hint('接送已取消，可下车自行驾驶');
      }else if(mate!==squad.active&&mate.pos.distanceToSquared(mate.destination)<.62**2){
        release(request);request=null;seat(mate,0);hint('司机已到，正在前往目标');
      }
    }
    const pilot=driver(),human=!!(pilot&&pilot===squad.active&&pilot.alive);
    if(pilot&&!pilot.alive)stop();
    if(wasHuman!==human){route=null;wasHuman=human}
    const step=clamp(dt,0,.1),throttle=n.input.move.y;
    let nextYaw=yaw,targetSpeed=0,brake=false;
    if(human){
      brake=n.input.down('jump');
      if(!throttle||brake)braking=false;
      targetSpeed=brake||braking?0:throttle*(throttle>=0?10:4.2);
      steer+=(clamp(n.input.move.x,-1,1)-steer)*Math.min(1,step*9);
      nextYaw-=steer*step*1.73*clamp(speed/2,-1,1);
    }else if(pilot?.alive&&destination&&!invitations.length){
      if(!route)route=slCrewTruckPath(world,pos,destination);
      if(!route){stop();hint('车道受阻，已停车')}
      else{
        while(route.length&&Math.hypot(route[0].x-pos.x,route[0].z-pos.z)<.24)route.shift();
        if(!route.length){stop();hint('已抵达，下车继续行动')}
        else{
          const point=route[0],dx=point.x-pos.x,dz=point.z-pos.z,d=Math.hypot(dx,dz);
          const angle=delta(Math.atan2(-dx,-dz),yaw);
          steer=clamp(-angle*2,-1,1);
          nextYaw+=clamp(angle,-2.7*step,2.7*step);
          if(Math.abs(angle)<.35)targetSpeed=Math.min(9,Math.sqrt(14*Math.max(0,d-.08)),d/step);
          else brake=true;
        }
      }
    }else steer*=Math.max(0,1-6*step);
    const limit=step*(brake||braking?15:!targetSpeed?7:Math.abs(targetSpeed)<Math.abs(speed)?10:5.8);
    speed+=clamp(targetSpeed-speed,-limit,limit);
    let distance=speed*step;
    if(distance||nextYaw!==yaw){
      const count=Math.max(1,Math.ceil(Math.abs(distance)/.2));
      for(let j=0;j<count;j++){
        const amount=distance/count,angle=yaw+delta(nextYaw,yaw)/(count-j);
        const x=pos.x-Math.sin(angle)*amount,z=pos.z-Math.cos(angle)*amount;
        if(!fits(x,z,angle)){
          speed=0;
          if(!human){stop();hint('前方受阻，已停车')}
          break;
        }
        pos.x=x;pos.z=z;yaw=angle;turn-=amount/.421;
      }
      pos.y=world.groundHeight(pos.x,pos.z,.24);
    }
    parked(!speed);
    for(const member of squad.members)
      if(member.seat>=0&&!member.alive&&Math.abs(speed)<.12)disembark(member);
    model.wheels.forEach((wheel,i)=>{
      if(i<2)wheel.rotation.y=-steer*.42;
      wheel.children[0].rotation.x=turn;
    });
    model.steering.rotation.y=-1.6*steer;
    model.chassis.rotation.z=steer*speed*.004;
    sync();
  }
  function camera(){
    if(!model||!squad.active||squad.active.seat<0)return false;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    view.copy(pos);view.y+=2.08;
    arm.set(5.56*s,1.87,5.56*c);
    const full=arm.length();arm.multiplyScalar(1/full);
    const hit=world.raycast(view,arm,full);
    const allowed=hit?clamp((hit.dist-.26)/full,0,1):1;
    camArm=Math.min(allowed,camArm+.05);
    n.camera.position.copy(view).addScaledVector(arm,full*camArm);
    look.set(pos.x-2.5*s,pos.y+1.11,pos.z-2.5*c);
    n.camera.lookAt(look);n.camera.updateMatrixWorld(true);
    return true;
  }
  return {reset,clear,update,camera,board,exit,ride,stop,canBoard,pos,save,restore,sync,
    get steering(){return steer},get chassis(){return model?.chassis},
    get driver(){return driver()},get yaw(){return yaw},get ready(){return !!model},
    get waiting(){return !!request||!!invitations.length},get speed(){return speed},
    get destination(){return destination},get message(){return message}};
}
