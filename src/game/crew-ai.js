// Field-only roster. Reuse the same animated joints as the playable hero.
// Nearby AI use a clustered mesh instead of drawing three extra hero meshes.
// Keep normals, palette seams and material bands on the surviving corners.
// Never rewrite the source: the equipment preview and the player share it.
function slCrewMesh(T,source,step){
  const p=source.attributes.position.array,faces=source.index.array;
  const cells=new Map(),representative=new Uint32Array(p.length/3);
  // The first point in a cell can be an outlier on the far edge of a
  // bevel. Preserve the centre of each suit patch and keep hard normals
  // and finish seams per corner instead of tearing the surface into spikes.
  const centres=source.attributes.coat?new Float32Array(p.length):null;
  const samples=centres&&new Uint32Array(representative.length);
  for(let i=0,j=0;j<p.length;i++,j+=3){
    const x=Math.round(p[j]/step),y=Math.round(p[j+1]/step),z=Math.round(p[j+2]/step);
    const id=x+4096*(y+4096*z);
    let selected=cells.get(id);
    if(selected===undefined)cells.set(id,selected=i);
    representative[i]=selected;
    if(centres){
      const q=3*selected;
      centres[q]+=p[j];centres[q+1]+=p[j+1];centres[q+2]+=p[j+2];
      samples[selected]++;
    }
  }
  if(centres)for(const index of cells.values()){
    const j=index*3,count=samples[index];
    centres[j]/=count;centres[j+1]/=count;centres[j+2]/=count;
  }
  const remap=new Int32Array(representative.length).fill(-1);
  const corners=[],indices=[];
  function keep(i){
    if(remap[i]<0){remap[i]=corners.length;corners.push(i)}
    indices.push(remap[i]);
  }
  for(let i=0;i<faces.length;i+=3){
    const a=faces[i],b=faces[i+1],c=faces[i+2];
    if(representative[a]===representative[b]||representative[b]===representative[c]||
       representative[c]===representative[a])continue;
    keep(a);keep(b);keep(c);
  }
  const reduced=new T.BufferGeometry();
  for(const [name,attr] of Object.entries(source.attributes)){
    const {array,itemSize,normalized}=attr,copy=new array.constructor(itemSize*corners.length);
    const values=name==='position'&&centres?centres:array;
    for(let i=0,item=0;i<corners.length;i++){
      const start=(name==='position'?representative[corners[i]]:corners[i])*itemSize;
      for(let j=0;j<itemSize;j++)copy[item++]=values[start+j];
    }
    reduced.setAttribute(name,new T.BufferAttribute(copy,itemSize,normalized));
  }
  reduced.setIndex(indices);
  reduced.computeBoundingSphere();
  return reduced;
}

function slCrewAI(n,squad){
  const T=n.THREE,world=n.physics,nav=world.nav;
  const roster=new Map(),meshes=new Map();
  squad.packFor=m=>roster.get(m)?.actor?.parts.pack;
  const scene=Object.create(n); // slHeroLighting samples the actor's own position.
  const end=new K,low=new K,high=new K,spot=new K,from=new K,direction=new K;
  const mobile=n.quality.name==='low'||n.input.touch;
  const range=mobile?36:60;
  let time=0,heading=0,leader=null,unsubscribe=null;
  const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
  const approach=(a,b,s,dt)=>a+(b-a)*(1-Math.exp(-s*dt));
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z);

  // A stable member reference keeps the enemy's focus attached to the same
  // avatar even when the local controller changes. No global player swap.
  squad.aiTarget=function(origin,previous){
    let best=n.player,score=Infinity,fallback=n.player,nearest=Infinity;
    for(const mate of squad.members){
      const candidate=mate===squad.active?n.player:mate;
      if(!candidate.alive||mate.retired||mate.down>0)continue;
      const d=origin.distanceToSquared(candidate.eye)*(mate===previous ? .72 : 1);
      if(d<nearest){nearest=d;fallback=candidate}
      if(d<score&&d<Bi.sightRange**2&&world.lineOfSight(origin,candidate.eye)&&
         !n.game?.orbs?.blocks(origin,candidate.eye)){
        score=d;best=candidate;
      }
    }
    return score<Infinity?best:fallback;
  };
  // A single enemy event can only affect one member. Resolve the contact
  // against the current roster. A shot already in flight keeps its trajectory.
  squad.impactTarget=function(origin,dir,distance){
    end.copy(origin).addScaledVector(dir,distance);
    let best=null,nearest=Infinity;
    for(const mate of squad.members){
      const candidate=mate===squad.active?n.player:mate;
      if(!candidate.alive||mate.retired||mate.down>0)continue;
      const pos=candidate.pos;
      low.set(pos.x,pos.y+.35,pos.z);high.set(pos.x,pos.y+(candidate.crouching?1:1.5),pos.z);
      if(jD(origin,end,low,high)>=.36*.36)continue;
      const depth=spot.subVectors(pos,origin).dot(dir)+dir.y*.9;
      if(depth<nearest){nearest=depth;best=candidate}
    }
    return best;
  };

  function lite(key,source,step){
    if(!source.index||source.index.count<3000)return source;
    if(!meshes.has(key))meshes.set(key,slCrewMesh(T,source,step));
    return meshes.get(key);
  }
  function makeActor(mate){
    const actor=slHeroModel(T,true);
    actor.setRole(mate.role);
    // Keep the same mesh on both sides of boarding. The open cockpit puts
    // the helmet, shoulders and hands close to the camera even on phones.
    const detail=mobile?.82:n.quality.name==='medium'?.56:.36;
    for(const [key,part] of Object.entries(actor.parts)){
      const original=part.geometry;
      const unit=key==='head'||key.startsWith('hand')?6:/^(boot|shin|pack)/.test(key)?15:10;
      part.geometry=lite(original.userData.roleToken||key,original,unit*detail);
      if(part.geometry!==original)slReleasePart(original);
    }
    actor.root.scale.setScalar(1.86/820);
    actor.root.visible=false;
    n.scene.add(actor.root);
    return actor;
  }
  function equip(mate,state){
    const actor=state.actor;
    const rig=n.weapon.rigs?.[mate.kit?.current],mesh=mate.alive&&rig?.blackTide;
    if(!mesh){
      if(state.gear){actor.equip(null,null,null);state.gear=null}
      return;
    }
    if(state.gear===mesh.geometry)return;
    state.gear=mesh.geometry;
    actor.equip(mesh.geometry,rig.rc6entry,mesh.material);
    const geo=mesh.geometry;
    if(!geo.boundingSphere)geo.computeBoundingSphere();
    actor.item.geometry=lite(geo.uuid,geo,Math.max(.001,geo.boundingSphere.radius/(mobile?43:62)));
  }

  // Composite after the game post-process. On phones the scene may render
  // at 70% scale, but crew IDs should remain crisp at the native UI scale.
  function badge(){
    const el=document.createElement('div');
    el.className='sl-crew-label';
    el.setAttribute('aria-hidden','true');
    el.style.cssText='position:absolute;top:0;left:0;pointer-events:none;white-space:nowrap;'+
      'background:#071d2bd9;letter-spacing:.04em;padding:1px 6px;border-radius:2px;'+
      'border-bottom:2px solid currentColor;font:700 12px/16px var(--f-mono),sans-serif';
    const tick=document.createElement('i');
    tick.style.cssText='position:absolute;top:100%;left:50%;transform:translateX(-50%);'+
      'border:5px solid transparent;border-top-color:currentColor';
    const label=document.createElement('span');
    el.append(label,tick);el.hidden=true;
    return {el,label,value:'',x:0,y:0};
  }
  const projected=new K,placed=[];
  squad.drawLabels=function(container){
    if(!squad.enabled||!roster.size)return;
    const camera=n.hero12?.hudCamera||n.camera;
    if(camera===n.camera)camera.updateMatrixWorld();
    placed.length=0;
    for(const [m,s] of roster){
      const badge=s.badge,{el}=badge;
      const visible=n.game.state==='playing'&&m!==squad.active&&s.actor?.root.visible&&m.seat<0&&!m.retired;
      if(!visible){el.hidden=true;continue}
      projected.copy(m.pos);projected.y+=m.down>0?1.58:2.01;
      const blocked=!world.lineOfSight(camera.position,projected);
      projected.project(camera);
      if((blocked&&!m.down)||projected.z>1||projected.z<0||Math.abs(projected.x)>.9||Math.abs(projected.y)>.85){
        el.hidden=true;continue;
      }
      if(!el.parentElement)container.appendChild(el);
      const code=String(m.id+1).padStart(2,'0');
      const text=m.down>0?code+' +'+Math.ceil(m.down)+'s':innerHeight>510?code+' '+m.name:code;
      if(badge.value!==text){
        badge.label.textContent=badge.value=text;
        el.style.color=m.down>0?'#ffbf69':'#a2f5e9';
      }
      const x=Math.round((projected.x+1)*innerWidth*.5);
      let y=Math.round((1-projected.y)*innerHeight*.5);
      for(let i=0;i<placed.length;i++){
        if(placed.some(o=>Math.abs(o.x-x)<65&&Math.abs(o.y-y)<23))y-=24;
      }
      if(badge.x!==x||badge.y!==y){
        badge.x=x;badge.y=y;
        el.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-100%)';
      }
      el.hidden=false;
      el.style.opacity=blocked||Math.abs(projected.x)<.11&&Math.abs(projected.y)<.15?'.55':'1';
      placed.push(badge);
    }
  };
  function enlist(m){
    const state={badge:badge(),actor:makeActor(m),phase:m.id,run:0,walk:0,air:0,turn:0,sx:0,sz:1,
      route:null,goal:new K,planning:0,mode:'',way:0,pose:0,
      enemy:null,enemyId:null,check:0,cooldown:.52+m.id*.18,kick:0};
    equip(m,state);
    roster.set(m,state);
    return state;
  }
  function clear(){
    unsubscribe?.();unsubscribe=null;
    for(const s of roster.values()){
      s.rider?.dispose();
      s.actor?.dispose();
      s.badge.el.remove();
    }
    for(const geo of meshes.values())geo.dispose();
    roster.clear();meshes.clear();
    for(const enemy of n.enemies.list)enemy.crewFocus=null;
    time=0;leader=null;squad.attacker=null;placed.length=0;delete scene.player;
  }
  function reset(){
    clear();
    if(!squad.enabled||(!squad.car&&squad.members.length<2))return;
    unsubscribe=n.events.on('game:state',({state})=>{
      if(state!=='playing')for(const s of roster.values())s.badge.el.hidden=true;
    });
    sync();
  }

  // Explicit destinations belong to the mission/vehicle code. A follower
  // can change course but cannot finish, steal or cancel that assignment.
  const goal=new K;
  function route(m,s,dt){
    const pos=m.pos,vel=m.vel,target=m.destination;
    const mode=m.busy?'busy':target?'go':m.order;
    if(s.mode!==mode){s.mode=mode;s.route=null;s.planning=0}
    if(mode==='busy'||mode==='hold'||!m.alive){
      vel.x=vel.z=0;
      return;
    }
    let stop=.28;
    if(target)goal.copy(target);
    else{
      // Keep the flanking actors in the outside thirds of a shoulder view.
      // When the leader is in a vehicle, leave the boarding areas clear.
      const count=squad.members.length,slot=(m.id-squad.active.id+count)%count;
      const riding=squad.active.seat>=0;
      const side=(slot===1?-1:slot===2?1:0)*(riding?3.3:2.35);
      const back=side ? (riding?3.3:-1.7) : 4.1;
      const sin=Math.sin(heading),cos=Math.cos(heading);
      goal.copy(n.player.pos);
      goal.x+=side*cos+back*sin;goal.z+=back*cos-side*sin;
      stop=.63;
      if(!nav.isWalkable(goal.x,goal.z)||(!riding&&!nav.clearLine(n.player.pos,goal))){
        goal.copy(n.player.pos);stop=riding?3.6:1.6;
      }
    }
    const distance=gap(pos,goal);
    let vx=0,vz=0;
    if(distance>stop){
      s.planning-=dt;
      let waypoint=goal;
      if(nav.clearLine(pos,goal)){
        s.route=null;s.planning=0;
      }else{
        if(s.planning<=0||s.goal.distanceToSquared(goal)>16){
          s.planning=.5+.054*m.id;
          s.goal.copy(goal);s.route=nav.findPath(pos,goal);s.way=0;
        }
        if(s.route?.length){
          while(s.way<s.route.length-1&&gap(pos,s.route[s.way])<.42)s.way++;
          waypoint=s.route[s.way];
          // The nav grid reserves extra clearance. For the last few steps
          // use the capsule so a mate can reach stops beside parked vehicles.
          if(s.way===s.route.length-1&&gap(pos,waypoint)<.34)waypoint=goal;
        }
      }
      const d=gap(pos,waypoint);
      if(d>.01){
        const speed=Math.min(distance>6?6.4:4.6,Math.max(.7,d*3.5));
        vx=(waypoint.x-pos.x)*speed/d;
        vz=(waypoint.z-pos.z)*speed/d;
      }
    }
    if(!target){
      for(const other of squad.members){
        if(other===m||other.seat>=0||other.retired||Math.abs(pos.y-other.pos.y)>1.2)continue;
        const d=gap(pos,other.pos),margin=other===squad.active?1.36:1.08;
        if(d>=margin)continue;
        if(d<.002){vx+=m.id%2?2:-2;continue}
        const push=(margin-d)*4/d;
        vx+=(pos.x-other.pos.x)*push;vz+=(pos.z-other.pos.z)*push;
      }
    }
    vel.x=approach(vel.x,vx,16,dt);vel.z=approach(vel.z,vz,16,dt);
    if(Math.abs(vel.x)<.012)vel.x=0;
    if(Math.abs(vel.z)<.012)vel.z=0;
  }
  function move(m,s,dt){
    const pos=m.pos,vel=m.vel,px=pos.x,pz=pos.z;
    route(m,s,dt);
    if(!m.onGround||vel.x||vel.z){
      vel.y=Math.max(-40,vel.y-21*dt);
      const hit=world.moveCapsule(pos,vel,dt,zi.radius,zi.height,m.onGround!==false);
      pos.x=clamp(pos.x,Kn.min.x+.4,Kn.quayX-.4);
      pos.z=clamp(pos.z,Kn.min.z+.4,Kn.max.z-.4);
      m.onGround=hit.onGround;
      if(hit.hitWall)s.planning=Math.min(.15,s.planning);
      if(m.onGround)m.safe?.copy(pos);
    }
    m.eye.copy(pos);m.eye.y+=m.alive?zi.eye:zi.crouchEye;
    const length=Math.hypot(pos.x-px,pos.z-pz),speed=length/dt;
    s.walk=approach(s.walk,Math.min(1,speed/3.65),15,dt);
    s.run=approach(s.run,clamp((speed-4)/2.25,0,1),9,dt);
    s.air=approach(s.air,m.onGround?0:1,14,dt);
    if(speed>.08){
      const sin=Math.sin(m.yaw),cos=Math.cos(m.yaw);
      s.sx=approach(s.sx,((pos.z-pz)*sin-(pos.x-px)*cos)/length,16,dt);
      s.sz=approach(s.sz,((pz-pos.z)*cos+(px-pos.x)*sin)/length,16,dt);
    }
    s.phase=(s.phase+Math.PI*length/slHeroStepDistance(s.run,0,s.sx,s.sz)*(1-s.air))%(Math.PI*2);
  }
  function enemyPoint(enemy){
    const height=({gull:0,wasp:0,hound:.63,warden:.91,mech:1.27,turret:.88,boss:3.24})[enemy.type]??1;
    spot.copy(enemy.pos);spot.y+=height;
    return spot;
  }
  function canAssist(m,enemy){
    return world.lineOfSight(m.eye,enemyPoint(enemy))&&!n.game?.orbs?.blocks(m.eye,spot);
  }

  // The assist pulse is a game ability with its own cooldown. It consumes
  // no player inventory and must not be credited as an individual score.
  function support(m,s,dt){
    s.kick*=Math.exp(-dt*13);s.cooldown=Math.max(0,s.cooldown-dt);s.check-=dt;
    if(!m.alive||m.busy||m.destination||m.kit?.animation){s.enemy=null;s.check=0;return}
    if(s.enemy&&(!s.enemy.alive||s.enemy.id!==s.enemyId))s.enemy=null;
    if(s.check<=0){
      s.check=.25+.035*m.id;
      let best=22*22;
      s.enemy=null;
      for(const enemy of n.enemies.list){
        if(!enemy.alive||enemy.passive)continue;
        const d=m.pos.distanceToSquared(enemy.pos);
        if(d>=best||!canAssist(m,enemy))continue;
        s.enemy=enemy;s.enemyId=enemy.id;best=d;
      }
    }
    let yaw=m.yaw,pitch=0;
    if(s.enemy){
      direction.subVectors(enemyPoint(s.enemy),m.eye);
      yaw=Math.atan2(-direction.x,-direction.z);
      pitch=Math.atan2(direction.y,Math.hypot(direction.x,direction.z));
    }else if(Math.hypot(m.vel.x,m.vel.z)>.3)yaw=Math.atan2(-m.vel.x,-m.vel.z);
    else if(m.order==='follow')yaw=heading;
    const angle=turn(m.yaw,yaw);
    s.turn=approach(s.turn,clamp(-angle*2,-1,1),12,dt);
    m.yaw+=clamp(angle,-dt*5,dt*5);
    m.pitch=approach(m.pitch,clamp(pitch,-1,1),9,dt);
    if(s.enemy&&s.cooldown<=0&&Math.abs(angle)<.24&&canAssist(m,s.enemy)){
      from.copy(m.eye);from.y-=.18;
      direction.subVectors(spot,from).normalize();
      from.addScaledVector(direction,.48);
      n.fx?.tracer?.(from,spot,{color:0x76e6db,width:.026,speed:90});
      s.kick=1;s.cooldown=.82+m.id*.051;
      squad.attacker=m;
      try{s.enemy.damage(8,spot,direction,'body')}
      finally{squad.attacker=null}
    }
  }
  function show(m,s,dt){
    // The chase camera has no first-person avatar. The active driver or
    // passenger needs exactly the same seated figure as a computer teammate.
    if(m.seat>=0&&!m.retired&&squad.car){
      if(!s.riding){
        s.riding=true;s.badge.el.hidden=true;
        s.actor.equip(null,null,null);s.gear=null;
        s.rider??=slCrewSeat(T,s.actor,mobile);
      }
      s.rider.show(m,squad.car,time,scene);
      return;
    }
    if(s.riding){
      s.rider.leave();s.riding=false;s.pose=s.walk=s.run=s.air=s.turn=0;
    }
    const hidden=m===squad.active||m.retired;
    const d=m.pos.distanceToSquared(n.player.pos);
    if(hidden||d>range*range){
      s.actor.root.visible=false;
      s.badge.el.hidden=true;
      return;
    }
    const actor=s.actor;
    const camera=n.hero12?.active?n.hero12.cameraPos:n.player.eye;
    const near=Math.hypot(camera.x-m.pos.x,camera.z-m.pos.z)<.66;
    actor.root.visible=!near;
    actor.root.position.copy(m.pos);
    actor.root.rotation.y=Math.PI+m.yaw;
    if(near)return;
    s.pose-=dt;
    if(dt&&s.pose>0&&s.alive===m.alive)return;
    s.pose=d>400 ? .105 : d>100 ? .054 : 0;s.alive=m.alive;
    equip(m,s);
    const animation=m.alive&&m.kit?.animation;
    actor.pose({time:time+m.id*.48,combat:m.alive?(s.enemy?1:.28):0,
      pitch:m.alive?m.pitch:-.76,crouch:m.alive?(m.busy ? .85 : 0):1,
      reload:animation?.T>0?animation.t/animation.T:0,reloadWeight:animation?1:0,empty:!!animation?.empty,
      phase:s.phase,walk:m.alive?s.walk:0,run:s.run,strideX:s.sx,strideZ:s.sz,
      turn:s.turn,air:s.air,hurt:m.alive?0:1,kick:s.kick});
    scene.player=m;
    actor.environment(scene,time,s.air);
  }
  function sync(){
    if(!squad.enabled||!squad.active||(squad.members.length<2&&!squad.seated&&!roster.size))return;
    if(leader!==squad.active){
      leader=squad.active;heading=n.player.yaw;
      for(const s of roster.values()){
        s.route=null;s.planning=0;s.enemy=null;s.check=0;
      }
    }
    for(const m of squad.members)show(m,roster.get(m)||enlist(m),0);
  }
  function update(dt){
    if(!squad.enabled||!squad.active||dt<=0||n.game.state!=='playing')return;
    if(squad.members.length<2&&!squad.seated&&!roster.size)return;
    if(leader!==squad.active)sync();
    time+=dt;
    if(n.player.speed>.5||squad.active.seat>=0)heading+=turn(heading,n.player.yaw)*Math.min(1,dt*3.8);
    for(const m of squad.members){
      const s=roster.get(m)||enlist(m);
      if(m!==squad.active&&!m.retired&&m.seat<0){
        move(m,s,dt);
        support(m,s,dt);
      }
      show(m,s,dt);
    }
  }
  return {update,reset,clear,sync};
}
