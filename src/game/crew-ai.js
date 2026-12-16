// The two visible escorts start in the outer thirds of the frame. Space
// behind either shoulder stays clear, including when the view is mirrored.
// Narrow alleys have an inner option, then the controller's radial fallback.
const slCrewSpacing=[
  [],
  [[-2.65,2.22],[-2.27,1.38],[-1.76,.6],[-1.7,-.52]],
  [[2.76,1.56],[2.52,1.03],[2.12,.52],[1.72,-.37]],
  [[-1.49,-2.53],[1.49,-2.53],[0,-3.08],[0,-2.76]]
];
function slCrewSpot(nav,origin,slot,yaw,out,accept,first=0){
  const sn=Math.sin(yaw),cs=Math.cos(yaw);
  const options=slCrewSpacing[slot];
  for(let i=0;i<options.length;i++){
    const [side,ahead]=options[(first+i)%options.length];
    out.set(origin.x+cs*side-sn*ahead,origin.y,origin.z-sn*side-cs*ahead);
    if(nav.isWalkable(out.x,out.z)&&nav.clearLine(origin,out)&&(!accept||accept(out)))return out;
  }
  return null;
}
function slCrewSpawn(n,origin,id,yaw,members){
  if(!id)return origin.clone();
  return slCrewSpot(n.physics.nav,origin,id,yaw,new K,point=>{
    point.y=n.physics.groundHeight(point.x,point.z,origin.y+.28);
    return Math.abs(point.y-origin.y)<.4&&!members.some(m=>m.pos.distanceToSquared(point)<1.4**2);
  });
}

// Companion assist is a role ability. Different rhythms, comparable
// sustained contribution. Armour and difficulty still apply on the enemy.
const slCrewSupport={
  '01':{range:32,delay:.36,power:9},
  '02':{range:40,delay:.42,power:10},
  '03':{range:36,delay:.48,power:12},
  '04':{range:31,delay:.64,power:16},
  '05':{range:44,delay:.76,power:19},
  '06':{range:35,delay:.32,power:8}
};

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
  const tint=source.attributes.tint?.array;
  const centres=source.attributes.coat?new Float32Array(p.length):null;
  const samples=centres&&new Uint32Array(representative.length);
  for(let i=0,j=0;j<p.length;i++,j+=3){
    const x=Math.round(p[j]/step),y=Math.round(p[j+1]/step),z=Math.round(p[j+2]/step);
    // Keep the coloured inset, the shell around it and the fabric beneath
    // on separate surfaces. Folding them into one cell causes z-fighting.
    const pigment=centres?tint[j]+256*tint[j+1]:0;
    const id=x+2048*(y+2048*(z+2048*pigment));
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
  const roster=new Map(),meshes=new Map(),pins=[];
  squad.packFor=m=>roster.get(m)?.actor?.parts.pack;
  squad.controlParts=m=>roster.get(m)?.actor?.control;
  const scene=Object.create(n); // slHeroLighting samples the actor's own position.
  const end=new K,low=new K,high=new K,spot=new K,from=new K,direction=new K;
  const mobile=n.quality.name==='low'||n.input.touch;
  const range=mobile?36:60;
  let time=0,heading=0,leader=null,unsubscribe=null,pathReady=false;
  let marked=null,markUntil=0;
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
    const actor=slHeroModel(T,true,null,null,mate.role);
    actor.control=mobile?{}:null;
    actor.levels=[];
    // Keep the same mesh on both sides of boarding. The open cockpit puts
    // the helmet, shoulders and hands close to the camera even on phones.
    const detail=mobile?.78:n.quality.name==='medium'?.53:.33;
    for(const [key,part] of Object.entries(actor.parts)){
      // Its shader indexes the finger islands by the original gl_VertexID.
      if(key==='handL')continue;
      const original=part.geometry;
      const unit=key==='head'||key.startsWith('hand')?6:key==='pack'?11:/^(boot|shin)/.test(key)?15:10;
      part.geometry=lite(original.userData.roleToken||key,original,unit*detail);
      // Switching control previously decoded the new role in the same
      // frame, then threw it away on the next switch. Keep a reference to
      // each already-decoded original needed by the shoulder camera. Phones
      // retain only the head and pack, reusing the existing near LOD elsewhere.
      if(part.geometry!==original){
        if(mobile&&key!=='head'&&key!=='pack'){
          actor.control[key]=part.geometry;
          if(!part.geometry.boundingBox)part.geometry.computeBoundingBox();
          slReleasePart(original);
        }else if(original.userData.roleToken)pins.push(original);
      }
      if(part.geometry.index.count>3000)
        actor.levels.push({part,near:part.geometry,step:unit*(mobile?2.15:1.64)});
    }
    actor.root.scale.setScalar(1.86/820);
    actor.root.visible=false;
    n.scene.add(actor.root);
    return actor;
  }
  // Build at most one extra part per tick, only for members who actually
  // leave the near area. Near copies are also the source for the merged seats.
  let lodBudget=0;
  const begin=mobile?9:15,back=begin-2;
  function detailFor(s,d){
    const radius=s.distant?back:begin;
    const distant=d>radius*radius;
    if(!distant&&!s.distant)return;
    s.distant=distant;
    for(const slot of s.actor.levels){
      if(distant&&!slot.far){
        const key='far:'+slot.near.uuid;
        if(!meshes.has(key)){
          if(!lodBudget)continue;
          lodBudget--;
        }
        slot.far=lite(key,slot.near,slot.step);
      }
      slot.part.geometry=distant?slot.far:slot.near;
    }
  }
  function fieldMesh(geo){
    if(!geo.boundingSphere)geo.computeBoundingSphere();
    return lite(geo.uuid,geo,Math.max(.001,geo.boundingSphere.radius/(mobile?43:62)));
  }
  function equip(mate,state){
    const actor=state.actor;
    const rig=squad.rigFor?.(mate)??n.weapon.rigs?.[mate.kit?.current],mesh=mate.alive&&rig?.blackTide;
    if(!mesh){
      if(state.gear){actor.equip(null,null,null);state.gear=null}
      return;
    }
    if(state.gear===mesh.geometry)return;
    state.gear=mesh.geometry;
    actor.equip(mesh.geometry,rig.rc6entry,mesh.material);
    actor.item.geometry=fieldMesh(mesh.geometry);
  }

  // Composite after the game post-process. On phones the scene may render
  // at 70% scale, but crew IDs should remain crisp at the native UI scale.
  function badge(m){
    const el=document.createElement('div');
    el.className='sl-crew-label';
    el.setAttribute('aria-hidden','true');
    el.style.cssText='position:absolute;top:0;left:0;pointer-events:none;white-space:nowrap;'+
      'background:linear-gradient(100deg,#071d2bee,#071d2bbe);letter-spacing:.04em;'+
      'padding:1px 6px;border-radius:2px;border-bottom:1px solid currentColor;'+
      'box-shadow:0 2px 5px #0014203d;font:700 12px/16px var(--f-mono),sans-serif';
    const tick=document.createElement('i');
    tick.style.cssText='position:absolute;top:100%;left:50%;transform:translateX(-50%);'+
      'border:4px solid transparent;border-top-color:currentColor';
    const code=document.createElement('b'),label=document.createElement('span');
    label.style.color='#f4faff';
    el.append(code,label,tick);el.hidden=true;
    const color=['','#65e8b6','#61d1ff','#ffda68','#ff8766','#c7b2ff','#ffaa53'][Number(m.role)];
    code.textContent=String(m.id+1).padStart(2,'0');
    return {el,label,color,value:null,x:0,y:0};
  }
  // The simulation runs before the camera moves. Use this frame's resolved
  // shoulder after the collision sweep, even immediately after switching.
  // A small release margin stops a stationary companion blinking on and off.
  squad.frameCrew=function(camera){
    if(!squad.enabled||!roster.size)return;
    const eye=camera.position,dx=n.player.eye.x-eye.x,dz=n.player.eye.z-eye.z;
    const reach=dx*dx+dz*dz;
    for(const [m,s] of roster){
      if(m.seat>=0||m===squad.active||m.retired||!s.inRange)continue;
      const x=m.pos.x-eye.x,z=m.pos.z-eye.z,y=eye.y-m.pos.y;
      const margin=s.obscured?.16:0;
      const t=reach>.1?clamp((x*dx+z*dz)/reach,0,1):0;
      const body=(x-dx*t)**2+(z-dz*t)**2;
      s.obscured=y>-.4&&y<(m.alive?2.26:1.76)&&
        (x*x+z*z<(1.04+margin)**2||body<(.59+margin)**2);
      s.actor.root.visible=!s.obscured;
    }
  };
  const projected=new K,labelPosition=new K,placed=[];
  squad.drawLabels=function(container){
    if(!squad.enabled||!roster.size)return;
    const camera=n.hero12?.hudCamera||n.camera;
    if(camera===n.camera)camera.updateMatrixWorld();
    placed.length=0;
    for(const [m,s] of roster){
      const badge=s.badge,{el}=badge;
      const visible=n.game.state==='playing'&&m!==squad.active&&s.actor?.root.visible&&m.seat<0&&!m.retired;
      if(!visible){el.hidden=true;continue}
      labelPosition.copy(m.pos);labelPosition.y+=m.down>0?1.58:2.01;
      projected.copy(labelPosition).project(camera);
      if(projected.z>1||projected.z<0||Math.abs(projected.x)>.9||Math.abs(projected.y)>.85){
        el.hidden=true;continue;
      }
      const blocked=!world.lineOfSight(camera.position,labelPosition);
      if(blocked&&!m.down){el.hidden=true;continue}
      if(!el.parentElement)container.appendChild(el);
      const text=m.down>0?' +'+Math.ceil(m.down)+'s':innerHeight>510?' '+m.name:'';
      if(badge.value!==text){
        badge.label.textContent=text;
        el.style.color=m.down>0?'#ffbf69':badge.color;
        badge.value=text;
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
    const state={badge:badge(m),actor:makeActor(m),phase:m.id,run:0,walk:0,air:0,turn:0,sx:0,sz:1,
      route:null,goal:new K,planning:0,mode:'',way:0,pose:0,
      enemy:null,enemyId:null,check:0,cooldown:.16+m.id*.04,kick:0,combat:.28,crouch:0,
      assist:slCrewSupport[m.role],gaze:{yaw:0,pitch:0},blocked:new WeakMap(),offset:0,shiftAt:0};
    // Assemble the shared seat buffers during deployment. A boarding event
    // updates the pose only, even when the entire team gets in at once.
    if(squad.car)state.rider=slCrewSeat(T,state.actor,mobile);
    // The player can hand back either outfit. Prepare the other display
    // mesh and animation bindings before attaching the current outfit.
    for(const slot of m.kit?.slots||[]){
      if(slot.id===m.kit.current)continue;
      const rig=n.weapon.crewRig?.(slot.art),mesh=rig?.blackTide;
      if(!mesh)continue;
      state.actor.equip(mesh.geometry,rig.rc6entry,mesh.material);
      fieldMesh(mesh.geometry);
      state.actor.equip(null,null,null);
    }
    equip(m,state);
    roster.set(m,state);
    return state;
  }
  function clear(){
    unsubscribe?.();unsubscribe=null;
    for(const s of roster.values()){
      detailFor(s,0);
      s.rider?.dispose();
      s.actor?.dispose();
      s.badge.el.remove();
    }
    for(const geo of meshes.values())geo.dispose();
    for(const original of pins)slReleasePart(original);
    pins.length=0;
    roster.clear();meshes.clear();ranked.length=0;
    for(const enemy of n.enemies.list)enemy.crewFocus=null;
    time=markUntil=0;marked=null;lodBudget=0;leader=null;squad.attacker=null;placed.length=0;delete scene.player;
  }
  function reset(){
    clear();
    if(!squad.enabled||(!squad.car&&squad.members.length<2))return;
    const hide=n.events.on('game:state',({state})=>{
      if(state!=='playing')for(const s of roster.values())s.badge.el.hidden=true;
    });
    const mark=n.events.on('player:hitEnemy',({enemy,killed})=>{
      if(!killed&&enemy?.alive){marked=enemy.id;markUntil=time+1.6}
    });
    unsubscribe=()=>{hide();mark()};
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
      // The usual arrival margin can leave the companion just behind the
      // very corner that prompted the change of formation.
      stop=s.offset&&!riding ? .12 : .63;
      if(riding){
        const side=slot===1?-3.3:slot===2?3.3:0,back=side?3.3:4.1;
        const sin=Math.sin(heading),cos=Math.cos(heading);
        goal.copy(n.player.pos);
        goal.x+=side*cos+back*sin;goal.z+=back*cos-side*sin;
        if(!nav.isWalkable(goal.x,goal.z)){goal.copy(n.player.pos);stop=3.6}
      }else if(!slCrewSpot(nav,n.player.pos,slot,heading,goal,null,s.offset)){
        goal.copy(n.player.pos);stop=1.6;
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
        // A turn or handoff can invalidate three long routes together.
        // Walkers use the previous waypoint until their next planning turn.
        if(pathReady&&(s.planning<=0||s.goal.distanceToSquared(goal)>16)){
          pathReady=false;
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
  const heights={gull:0,wasp:0,hound:.63,warden:.91,mech:1.27,turret:.88,boss:3.24};
  const ranked=[],scores=[];
  const trail={color:0x76e6db,width:.022,speed:120,intensity:9,trail:false};
  function enemyPoint(enemy){
    spot.copy(enemy.pos);spot.y+=heights[enemy.type]??1;
    return spot;
  }
  function visible(origin){
    return world.lineOfSight(origin,spot)&&!n.game?.orbs?.blocks(origin,spot);
  }
  function eligible(m){
    return m!==squad.active&&m.alive&&!m.retired&&!m.busy&&!m.destination&&
      !m.kit?.animation&&!m.kit?.pending&&m.seat!==0;
  }
  // Passenger support stays on the occupant's side of the cabin. The driver
  // never participates, and a camera orbit cannot rotate these view sectors.
  function available(m,s,e){
    if(!e.alive||e.passive)return false;
    const d=m.pos.distanceToSquared(e.pos);
    if(d>s.assist.range**2)return false;
    if(m.seat>0){
      const yaw=squad.car.yaw,x=e.pos.x-m.pos.x,z=e.pos.z-m.pos.z;
      const side=(m.seat%2?1:-1)*(x*Math.cos(yaw)-z*Math.sin(yaw));
      if(side<.28*Math.sqrt(x*x+z*z))return false;
    }
    // Keep the original quiet approach to distant, unaware patrols.
    return d<=22**2||e.mode!=='patrol'||e.los||e.id===marked;
  }
  function blocked(s,e){
    let memo=s.blocked.get(e);
    if(!memo){memo={};s.blocked.set(e,memo)}
    memo.id=e.id;memo.until=time+(n.enemies.list.length>3 ? .65 : .27);
  }
  // If a teammate can see a threat but this follower cannot, try another
  // valid point in the same formation. No pursuit, no extra path searches.
  function reposition(m,s,e){
    if(m.seat>=0||m.order!=='follow'||squad.active.seat>=0||s.shiftAt>time||
       n.player.speed>.5||m.pos.distanceToSquared(n.player.pos)>16)return;
    const count=squad.members.length,slot=(m.id-squad.active.id+count)%count;
    const options=slCrewSpacing[slot],cs=Math.cos(heading),sn=Math.sin(heading);
    s.shiftAt=time+.58;
    enemyPoint(e);
    for(let i=1;i<options.length;i++){
      const index=(s.offset+i)%options.length,[side,ahead]=options[index],p=n.player.pos;
      goal.set(p.x+cs*side-sn*ahead,p.y,p.z-sn*side-cs*ahead);
      if(!nav.isWalkable(goal.x,goal.z)||!nav.clearLine(p,goal))continue;
      goal.y+=zi.eye-.18;
      if(!visible(goal))continue;
      s.offset=index;s.shiftAt=time+1.25;
      return;
    }
  }
  function acquire(m,s){
    // Rank the small live pool without sorting or allocating each frame.
    // Prefer urgent threats and the player's recent hits. Keep a bias for
    // the current target to prevent repeated turns between equal candidates.
    ranked.length=0;
    for(const e of n.enemies.list){
      if(!available(m,s,e))continue;
      const memo=s.blocked.get(e);
      if(memo&&memo.id===e.id&&memo.until>time)continue;
      let score=64+m.pos.distanceToSquared(e.pos);
      if(e.reefCast?.risk||e.type==='wasp')score*=.31;
      if(e.los||e.hasToken)score*=.6;
      if(e.id===marked)score*=.28;
      if(e.hp<=s.assist.power*(1-(e.armor||0)))score*=.72;
      if(e===s.enemy)score*=.66;
      let k=ranked.length;
      while(k&&scores[k-1]>score){ranked[k]=ranked[k-1];scores[k]=scores[k-1];k--}
      ranked[k]=e;scores[k]=score;
    }
    s.check=time+.16;
    let cover=null;
    for(let i=0;i<Math.min(3,ranked.length);i++){
      const e=ranked[i];
      enemyPoint(e);
      if(visible(m.eye)){
        if(s.enemy!==e)s.cooldown=Math.max(s.cooldown,.12);
        s.enemy=e;s.enemyId=e.id;
        return;
      }
      blocked(s,e);
      if(!cover&&(e.id===marked||e.los))cover=e;
    }
    s.enemy=null;
    if(ranked.length>3)s.check=time+.08;
    if(cover)reposition(m,s,cover);
    else if(time>s.shiftAt)s.offset=0;
  }

  // The assist pulse is a game ability with its own cooldown. It consumes
  // no player inventory and must not be credited as an individual score.
  function support(m,s,dt,scan){
    s.kick*=Math.exp(-dt*13);s.cooldown=Math.max(0,s.cooldown-dt);
    if((m.seat>0)!==!!s.riding){
      s.enemy=null;s.check=s.offset=0;
      if(m.seat>0){s.gaze.yaw=squad.car.yaw;s.gaze.pitch=0}
    }
    if(!eligible(m)){
      s.enemy=null;s.check=s.offset=0;s.turn=approach(s.turn,0,12,dt);
      if(!m.destination||!m.alive||m.busy)return;
    }
    if(s.enemy&&(s.enemy.id!==s.enemyId||!available(m,s,s.enemy))){s.enemy=null;s.check=0}
    if(scan)acquire(m,s);
    const riding=m.seat>0,look=riding?s.gaze:m;
    let yaw=riding?squad.car.yaw:m.yaw,pitch=0;
    if(s.enemy){
      direction.subVectors(enemyPoint(s.enemy),m.eye);
      yaw=Math.atan2(-direction.x,-direction.z);
      pitch=clamp(Math.atan2(direction.y,Math.hypot(direction.x,direction.z)),-1,1);
    }else if(!riding){
      if(Math.hypot(m.vel.x,m.vel.z)>.3)yaw=Math.atan2(-m.vel.x,-m.vel.z);
      else if(m.order==='follow')yaw=heading;
    }
    const angle=turn(look.yaw,yaw),rate=dt*(s.enemy?7:5);
    const swivel=clamp(angle,-rate,rate);
    look.yaw+=swivel;
    look.pitch=approach(look.pitch,pitch,12,dt);
    if(!riding){
      s.turn=approach(s.turn,clamp(-angle*2,-1,1),12,dt);
      // Stationary turns still move the feet.
      s.phase=(s.phase+Math.PI*Math.min(Math.abs(swivel),4.2*dt)*(1-s.walk)*(1-s.air)/.9)%(Math.PI*2);
    }
    if(!s.enemy||s.cooldown>0||m.kit?.cooldown>0||Math.abs(angle-swivel)>.18||Math.abs(pitch-look.pitch)>.18)return;
    // The target may have moved behind cover between decisions. Recheck
    // both the view and the lower effect origin before accepting a hit.
    from.copy(m.eye);from.y-=riding ? .06 : .18;
    if((!scan&&!visible(m.eye))||!visible(from)){
      if(s.enemy.los||s.enemy.id===marked)reposition(m,s,s.enemy);
      blocked(s,s.enemy);s.enemy=null;s.check=0;return;
    }
    direction.subVectors(spot,from).normalize();
    from.addScaledVector(direction,Math.min(.48,from.distanceTo(spot)*.5));
    n.fx?.tracer?.(from,spot,trail);
    s.kick=1;s.cooldown=s.assist.delay*(riding?1.35:1);
    squad.attacker=m;
    try{s.enemy.damage(s.assist.power,spot,direction,'body')}
    finally{squad.attacker=null}
  }
  function show(m,s,dt){
    // The chase camera has no first-person avatar. The active driver or
    // passenger needs exactly the same seated figure as a computer teammate.
    if(m.seat>=0&&!m.retired&&squad.car){
      if(!s.riding){
        detailFor(s,0);
        s.riding=true;s.badge.el.hidden=true;
        s.gaze.yaw=squad.car.yaw;s.gaze.pitch=0;
        s.enemy=null;s.check=s.offset=0;
        s.actor.equip(null,null,null);s.gear=null;
        s.rider??=slCrewSeat(T,s.actor,mobile);
      }
      s.rider.show(m,squad.car,time,scene,s.enemy?s.gaze:null);
      return;
    }
    if(s.riding){
      s.rider.leave();s.riding=false;s.pose=s.walk=s.run=s.air=s.turn=0;
    }
    const hidden=m===squad.active||m.retired;
    const d=m.pos.distanceToSquared(n.player.pos);
    s.inRange=!hidden&&d<=range*range;
    if(!s.inRange){
      s.obscured=false;
      s.actor.root.visible=false;
      s.badge.el.hidden=true;
      return;
    }
    const actor=s.actor;
    detailFor(s,d);
    actor.root.visible=true;
    actor.root.position.copy(m.pos);
    actor.root.rotation.y=Math.PI+m.yaw;
    const aim=m.alive?(s.enemy?1:.28):0,bend=m.alive?(m.busy?.85:m.crouching&&m.order==='hold'?1:0):1;
    s.combat=dt?approach(s.combat,aim,12,dt):aim;
    s.crouch=dt?approach(s.crouch,bend,14,dt):bend;
    s.pose-=dt;
    if(dt&&s.pose>0&&s.alive===m.alive)return;
    const resting=!s.enemy&&!m.busy&&!m.kit?.animation&&s.walk<.02&&Math.abs(s.turn)<.02&&s.air<.02;
    s.pose=d>400 ? .105 : d>100 ? .054 : resting&&mobile ? .04 : 0;s.alive=m.alive;
    equip(m,s);
    const animation=m.alive&&m.kit?.animation;
    actor.pose({time:time+m.id*.48,combat:s.combat,
      pitch:m.alive?m.pitch:-.76,crouch:s.crouch,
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
        s.route=null;s.planning=0;s.enemy=null;s.check=s.offset=s.shiftAt=0;
      }
    }
    for(const m of squad.members)show(m,roster.get(m)||enlist(m),0);
  }
  function update(dt){
    if(!squad.enabled||!squad.active||dt<=0||n.game.state!=='playing')return;
    if(squad.members.length<2&&!squad.seated&&!roster.size)return;
    if(leader!==squad.active)sync();
    time+=dt;lodBudget=1;pathReady=true;
    if(n.player.speed>.5||squad.active.seat>=0)heading+=turn(heading,n.player.yaw)*Math.min(1,dt*3.8);
    if(time>=markUntil)marked=null;
    // At most one search per tick. Overdue members take priority even at
    // low frame rates. Each hit still gets its own fresh visibility check.
    let scan=null;
    for(const [m,s] of roster){
      if(eligible(m)&&s.check<=time&&(!scan||s.check<scan.check))scan=s;
    }
    for(const m of squad.members){
      const s=roster.get(m)||enlist(m);
      if(m!==squad.active&&!m.retired){
        if(m.seat<0)move(m,s,dt);
        support(m,s,dt,s===scan);
      }
      show(m,s,dt);
    }
  }
  return {update,reset,clear,sync};
}
