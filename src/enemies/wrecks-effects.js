// Only temporary debris from mobile opponents clears under a rover.
// Walls, parked vehicles, mission cargo and heavy scenery stay solid.
function slLooseDebris(tag){
 return tag==='salvage/gull'||tag==='salvage/wasp'||tag==='salvage/hound'||tag==='salvage/mech';
}
function slReefWrecks(n,f){
 const V=ut.Vector3,anchor=new V(),other=new V(),tmp=new V(),vel=new V();
 const duration={gull:5,wasp:4,hound:9,mech:12,turret:11,warden:15,boss:22};
 const depth={gull:.7,wasp:.6,hound:1.05,mech:1.1,warden:2.2,turret:1.62,boss:4.25};
 function land(g){
   const floor=n.physics.groundHeight(g.pos.x,g.pos.z,g.pos.y+.12);
   if(g.pos.y<-1||floor< -1||!Number.isFinite(floor)){f.retire(g);return}
   g.reefLanded=true;
   g.rig.group.rotation.set(.23,g.yaw,.4);
   g.pos.y=floor+(g.type==="wasp"?.177:.23);
   if(g.loop){try{g.loop.stop()}catch{}g.loop=null}
   f.addWreck(g);
 }
 function add(g){
   if(g.debris)return;
   g.debris={age:0,terrain:g.pos.y,boxes:[],life:duration[g.type]||8,settled:false,sunk:0};
   sync(g);freePlayer(g);
 }
 function remove(g){
   if(g.debris){
     for(const b of g.debris.boxes)n.physics.removeBox?.(b);
     g.debris=null
   }
   g.reefLanded=false;
 }
 function sync(g){
   const d=g.debris,phys=n.physics;if(!d||!phys.addBox)return;
   const pos=g.pos,type=g.type,vis=g.rig.visual,rig=g.rig.model;
   const ca=Math.cos(g.yaw),sa=Math.sin(g.yaw);
   let count=0;
   function block(x,z,lo,hi,r,rz=r){
      let b=d.boxes[count];
      if(!b){
         b=phys.addBox([x-r,lo,z-rz],[x+r,hi,z+rz],{surface:"metal",tag:"salvage/"+type,noNav:true});
         b.wreck=g.id;d.boxes.push(b)
      }
      b.min.set(x-r,lo,z-rz);b.max.set(x+r,hi,z+rz);
      count++
   }
   function local(x,z,r,h,base=0){
     block(pos.x+x*ca+z*sa,pos.z-x*sa+z*ca,pos.y+base,pos.y+h,r)
   }
   if(type==='boss'){
     const fall=Math.min(1,g.dieT/1.05)**2;
     const underside=Math.max(.03,2.05-fall*2.21);
     local(0,0,1.55,5.39-2.14*fall,underside);
     local(0,1.49,1.08,4.25-2.31*fall,underside);
     local(0,-1.31,1.01,4.18-1.73*fall,underside);
     for(const side of [-1,1]){
       local(1.77*side,.04,.92,4.33-1.89*fall,Math.max(.05,underside-.34));
       local(1.97*side,1.18,.637,3.96-1.91*fall,Math.max(.03,underside-.27))
     }
     for(const l of rig.legs){
       l.ankle.getWorldPosition(anchor);l.knee.getWorldPosition(other);
       const r=l.end>0?.69:.64;
       block(anchor.x,anchor.z,pos.y,anchor.y+.43,r);
       for(const t of [.29,.61,.87]){
         tmp.lerpVectors(anchor,other,t);
         block(tmp.x,tmp.z,Math.max(pos.y,tmp.y-.65),tmp.y+.58,.436)
       }
     }
   }else if(type==='turret'){
     local(0,0,.428,1.285);
     local(0,.475,.211,1.137,.67);
     local(0,0,.61,.22)
   }else if(type==='mech'){
     const k=Math.min(1,g.dieT/.95);
     const fall=k*k*(3-2*k);
     local(0,0,.416,2.16-1.45*fall);
     local(0,.422*fall,.305,1.68-1.01*fall);
     local(0,-.72*fall,.32,.51);
     for(const limb of [rig.armL,rig.armR]){
       limb.getWorldPosition(anchor);
       block(anchor.x,anchor.z,Math.max(pos.y,anchor.y-.65),anchor.y+.225,.28)
     }
   }else if(type==='warden'||type==='hound'){
     const heavy=type==='warden';
     const ids=heavy?[0,1,2,4,5,6,7,8,14,15,16,17,18]:[0,1,2,3];
     for(const id of ids){
       const z=vis.zones[id];
       if(!z)continue;
       anchor.copy(z.point).applyMatrix4(z.node.matrixWorld);
       const r=z.r*(heavy?.98:1.05);
       block(anchor.x,anchor.z,pos.y,Math.max(pos.y+.34,anchor.y+r+(id===0&&heavy?.22:0)),r)
     }
   }else{
     const h=type==='wasp'?.177:.23;
     block(pos.x,pos.z,pos.y-h,pos.y+h+.04,type==='wasp'?.313:.39)
   }
 }
 function freePlayer(g){
   // An apron can collapse over the player. Resolve only an actual overlap.
   // Search outward through open space, with no crossing walls or falling off the quay.
   const pl=n.player,p=pl?.pos,d=g.debris;
   if(n.squad?.seated||!pl?.alive||!p||!d?.boxes.length||p.distanceToSquared(g.pos)>56)return;
   const pad=(zi.radius||.32)+.014,h=pl.height||1.75;
   function blocks(b,x,z){
     if(b.bulletOnly||b.max.y<=p.y+.41||b.min.y>=p.y+h)return false;
     const dx=Math.max(0,b.min.x-x,x-b.max.x),dz=Math.max(0,b.min.z-z,z-b.max.z);
     return dx*dx+dz*dz<pad*pad
   }
   if(!d.boxes.some(b=>blocks(b,p.x,p.z)))return;
   const ph=n.physics;
   const angle=Math.atan2(p.x-g.pos.x,p.z-g.pos.z);
   const tests=Array(24).fill(true);
   for(let ring=1;ring<=35;ring++){
     const r=.18*ring;
     for(let j=0;j<24;j++){
       if(!tests[j])continue;
       const a=angle+Math.PI/12*(j%2?-(j+1)/2:j/2);
       const x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;
       let valid=x<29.58;
       for(const b of ph.boxes){
         if(!blocks(b,x,z))continue;
         valid=false;
         if(!b.wreck){tests[j]=false;break}
       }
       if(!valid||ph.groundHeight(x,z,p.y+.44)<p.y-.85)continue;
       p.x=x;p.z=z;if(pl.vel){pl.vel.x=0;pl.vel.z=0}
       return
     }
   }
 }
 function tick(g,dt){
    const d=g.debris;if(!d||!g.active)return;
    d.age+=dt;
    if(!d.settled){
      if(!g.reefLanded){sync(g);freePlayer(g)}
      if(g.reefLanded||d.age>=1.65){
        d.settled=true;
        for(const b of d.boxes)b.noNav=false;
        if(d.boxes.length)n.physics.build?.()
      }
    }
    const car=n.squad?.car;
    if(!d.clearing&&car?.ready&&slLooseDebris(d.boxes[0]?.tag)&&Math.abs(g.pos.y-car.pos.y)<2.2){
      const dx=g.pos.x-car.pos.x,dz=g.pos.z-car.pos.z;
      const cs=Math.cos(car.yaw),sn=Math.sin(car.yaw);
      const ahead=-dx*sn-dz*cs;
      if(Math.abs(dx*cs-dz*sn)<1.44&&Math.abs(ahead)<2.35+Math.max(0,Math.sign(ahead)*car.speed*.18))
        d.clearing=dt;
    }else if(d.clearing)d.clearing+=dt;
    if(d.age>d.life||d.clearing){
      const q=Math.min(1,Math.max((d.clearing||0)/.18,(d.age-d.life)/(g.type==='boss'?2.5:1.4)));
      const target=depth[g.type]*q*q*(3-2*q),delta=target-d.sunk;
      d.sunk=target;g.pos.y-=delta;
      for(const b of d.boxes){b.min.y-=delta;b.max.y-=delta}
      if(q>=1)f.retire(g)
    }
 }
 return {land,add,remove,tick}
}

// Pulse attacks are discrete, cancellable game events. Preview and impact read
// the same world coordinates. One cast can subtract health at most once.
function slReefPowers(n,f,host){
 const T=ut,V=T.Vector3,pi=Math.PI,up=new V(0,1,0);
 const container=new T.Group();container.name='围港 · 蓄力与回波';host.add(container);
 const ring=new T.RingGeometry(.954,1,64).rotateX(-pi/2);
 const blade=new T.RingGeometry(.9,1,15,1,0,1.32).rotateX(-pi/2);
 const field=new T.CircleGeometry(1,48).rotateX(-pi/2);
 const ray=new T.CylinderGeometry(1,1,1,8).rotateX(pi/2);
 const lamp=new T.SphereGeometry(1,10,6);
 const start=new V(),end=new V(),direction=new V(),aim=new V(),pAim=new V(),check=new V();
 const states=new Map();
 function paint(color,opacity){
   return new T.MeshBasicMaterial({color,opacity,transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false,fog:false})
 }
 function mesh(shape,mat,group){
    const m=new T.Mesh(shape,mat);m.frustumCulled=true;m.renderOrder=3;group.add(m);return m
 }
 function make(g){
   const root=new T.Group();root.name=g.type==='boss'?'IG-00 · 潮汐阵列':'W-09 · 震潮';
   container.add(root);root.visible=false;
   const hot=paint(0xff7432,1),lit=paint(0xffe5ae,1),pale=paint(0xff481d,.1),guide=paint(0xff8650,.35);
   const slots=Array.from({length:g.type==='boss'?3:2},()=>{
     const floor=new T.Group();root.add(floor);
     const edge=mesh(ring,hot,floor),sweep=mesh(ring,lit,floor),wash=mesh(field,pale,floor);
     const arcs=[0,1,2].map(()=>mesh(blade,lit,floor));
     const main=mesh(ray,lit,root),haze=mesh(ray,guide,root),flare=mesh(lamp,hot,root);
     return {floor,edge,sweep,wash,arcs,main,haze,flare}
   });
   const state={root,hot,lit,pale,guide,slots,wind:0,spool:0,move:null,after:null,phase:1,next:'drive',risk:false};
   states.set(g,state);return state
 }
 function endCast(g){
   const c=g.reefCast;if(!c)return;
   c.move=null;c.after=null;c.root.visible=false;c.wind=0;c.risk=false;
   f.releaseToken(g)
 }
 function reset(g){
   if(g.type!=='warden'&&g.type!=='boss')return;
   g.reefCast=states.get(g)||make(g);
   endCast(g);
   const c=g.reefCast;c.spool=0;c.phase=1;c.next='drive';g.cool=g.type==='warden'?1:.85;
 }
 function release(g,dt,c,move){
   const chief=g.type==='boss',tune=Bi[g.type];
   const rest=move.kind==='drive'?tune.cooldown[0]+f.rng()*(tune.cooldown[1]-tune.cooldown[0]):chief?tune.rest:tune.cooldown[0]+f.rng()*(tune.cooldown[1]-tune.cooldown[0]);
   g.cool=rest*(c.phase===2?.82:1);
   c.next=move.kind==='drive'?'array':'drive';
   if(chief)g.atk="idle";else g.es="cool";
   c.move=null;c.after=move;c.wind=0;c.risk=false;
   move.fade=.37;f.releaseToken(g)
 }
 function point(x,y,z,r){
    const h=n.physics.groundHeight(x,z,y+.35);
    return {at:new V(x,h+.046,z),radius:r}
 }
 function origin(g,kind,i,v){
    if(g.type==='warden'){
      const p=g.rig.visual.parts.cuffs[i%2];return p.socket.getWorldPosition(v)
    }
    const m=g.rig.model;
    if(kind==='drive')return (i%2===0?m.cBrlA:m.cBrlB).localToWorld(v.set(0,0,121/137));
    if(kind==='surge')return m.hull.localToWorld(v.set(0,-.58,0));
    const column=[0,1,-1][i%3],row=i%2===0?1:-1;
    return m.podR.localToWorld(v.set(column*33/137,row*17/137,141/137))
 }
 function arm(g,c,kind,p){
   const chief=g.type==='boss',q=Bi[g.type],dx=p.x-g.pos.x,dz=p.z-g.pos.z,dist=Math.hypot(dx,dz)||1;
   const x=dz/dist,z=-dx/dist,at=g.pos;
   let lead=q.telegraph,marks=[],label='';
   if(kind==='drive'){
     label='双环连射';marks.push({at:p.clone().addScaledVector(up,1.05),radius:0});
   }else if(kind==='array'){
     lead=q.lead;label=c.phase===2?'过载潮汐':'潮汐阵列';
     marks.push(point(p.x,p.y,p.z,q.reach));
     const side=(g.altShot?1:-1);
     if(c.phase===2)for(let i=1;i<q.phaseCount;i++){
       const shift=side*(i===1?1:-1)*q.reach*1.65;
       marks.push(point(p.x+x*shift,p.y,p.z+z*shift,q.reach*.90))
     }
   }else if(kind==='surge'){
     lead=q.lead+.42;label='核心震荡';
     marks.push(point(at.x,at.y,at.z,5.25));
   }else if(kind==='slam'){
     lead=q.telegraph+.17;label='双拳震地';
     marks.push(point(at.x+dx/dist*.72,at.y,at.z+dz/dist*.72,3.8));
   }else{
     label='双束脉冲';
     const r=1.48+.09*Bi.reefTier;
     for(const side of [-1,1])marks.push(point(p.x+x*.84*side,p.y,p.z+z*.84*side,r));
   }
   c.after=null;c.root.visible=true;
   c.move={kind,label,lead,marks,t:0,delay:0,shot:0,total:kind==='drive'?q.burst+(c.phase===2?1:0):1};
   if(chief)g.atk=kind==='drive'?'tele':'charge';else g.es='tele';
   n.events.emit('enemy:telegraph',{enemy:g,type:g.type,time:lead,pos:g.sensor||at,move:kind,melee:kind==='slam'||kind==='surge'});
   n.events.emit('reef:charge',{enemy:g,kind,lead,marks})
 }
 function beam(o,a,b,r){
   o.position.lerpVectors(a,b,.5);o.scale.set(r,r,Math.max(.01,a.distanceTo(b)));o.lookAt(b)
 }
 function draw(g,c,m,after){
   const u=Math.min(1,m.t/m.lead),fade=after?Math.max(0,m.fade/.37):1;
   const beat=.5+.5*Math.sin(f.t*(8+u*7));
   const kind=m.kind,drive=kind==='drive';
   const melee=kind==='slam'||kind==='surge';
   const p=n.player.pos;
   c.risk=false;
   c.hot.color.setHex(after?0xffba55:0xff491d);
   c.hot.opacity=(after?1:.76+.22*beat)*fade;
   c.pale.opacity=(after?.29:.059+.069*u)*fade;
   c.lit.opacity=(after?1:.64+.36*u)*fade;
   c.guide.opacity=(after?.49:.23+.15*beat)*fade;
   for(let i=0;i<c.slots.length;i++){
     const slot=c.slots[i],mark=m.marks[i];
     const rayOn=!!mark||((kind==='slam'||drive)&&i===1);
     slot.floor.visible=!!mark&&!drive;
     slot.main.visible=slot.haze.visible=slot.flare.visible=rayOn;
     if(!rayOn)continue;
     if(mark&&!drive){
       const center=mark.at,rad=mark.radius;
       slot.floor.position.copy(center);slot.floor.scale.setScalar(rad);
       slot.edge.scale.setScalar(1);
       slot.sweep.scale.setScalar(after?.28+.79*(1-fade):Math.max(.038,1-u));
       slot.sweep.position.y=.009;
       for(let j=0;j<3;j++){
         const a=slot.arcs[j];a.rotation.y=f.t*1.6+j*2*pi/3;
         a.scale.setScalar(1.067);a.position.y=.013
       }
       if(!after&&Math.hypot(center.x-p.x,center.z-p.z)<=rad&&Math.abs(center.y-p.y)<1.42)c.risk=true
     }
     const center=(mark||m.marks[0]).at;
     origin(g,kind,i,start);
     end.copy(center);if(!drive)end.y+=.05;
     direction.subVectors(end,start);const len=direction.length();
     if(len>.05){
       direction.multiplyScalar(1/len);
       const obstacle=n.physics.raycast(start,direction,len);
       if(obstacle)end.copy(obstacle.point)
     }
     const w=(after?.069*fade:drive?.015:.009+.009*u)*(g.type==='boss'?1.4:1);
     slot.main.visible=!melee||after;slot.haze.visible=!melee||after;
     beam(slot.main,start,end,w);beam(slot.haze,start,end,w*(after?3.8:3));
     slot.flare.position.copy(start);
     slot.flare.scale.setScalar((g.type==='boss'?.126:.078)*(1+u*.6+beat*.24)*fade)
   }
 }
 function shoot(g,m){
   const model=g.rig.model;
   origin(g,'drive',m.shot,start);g.muzzle.copy(start);
   g.altShot=m.shot%2===0?1:0;
   if(g.altShot)g.recA=1;else g.recB=1;
   // The two sight lines converge at the preview point. The burst never redirects after charge.
   direction.copy(m.marks[0].at).sub(start).normalize();
   f.fireBolt(start,direction,g,Bi.boss.boltDamage);
   n.fx?.muzzleFlash?.(start,direction,{scale:1.28});
   n.events.emit("enemy:fire",{enemy:g,pos:start,dir:direction,type:"mech",move:m.kind});
   g.recoil=.31;m.shot++;m.delay=Bi.boss.burstGap;
   n.events.emit("reef:pulse",{enemy:g,kind:m.kind,number:m.shot,from:start.clone()});
 }
 function impact(g,c,m){
   const pl=n.player,kind=m.kind,boss=g.type==='boss',q=Bi[g.type];
   const close=kind==='slam'||kind==='surge';
   const dmg=boss?q.pulseDamage+(kind==='surge'?4:0):close?q.lungeDamage:q.shotDamage;
   let hit=false,active=0;
   pAim.copy(pl.pos);pAim.y+=.86;
   for(let i=0;i<m.marks.length;i++){
      const {at,radius}=m.marks[i];
      origin(g,kind,i,start);
      aim.copy(at);aim.y+=.16;
      if(!n.physics.lineOfSight(start,aim)||(!close&&n.game?.orbs?.blocks(start,aim)))continue;
      active++;
      if(Math.hypot(pl.pos.x-at.x,pl.pos.z-at.z)<=radius&&Math.abs(pl.pos.y-at.y)<(close?.91:1.42)&&n.physics.lineOfSight(aim,pAim))hit=true;
      n.fx?.sparks?.(at,up,close?14:9);
      n.fx?.dust?.(at,up);
      if(i===0){
        direction.subVectors(aim,start).normalize();
        n.events.emit("enemy:fire",{enemy:g,pos:start,dir:direction,type:boss?'mech':'warden',move:kind});
        if(close)n.events.emit("enemy:melee",{enemy:g,pos:at})
      }
   }
   if(hit&&pl.alive!==false){pl.damage(dmg,g.pos);pl.addShake?.(boss?.155:.095)}
   n.events.emit('reef:impact',{enemy:g,kind,active,hit,damage:hit?dmg:0})
 }
 function tick(g,dt){
   const c=g.reefCast;if(!c)return;
   if(!g.active||!g.alive||!n.player||n.player.alive===false||g.passive){if(c.move||c.after)endCast(g);return}
   const chief=g.type==='boss',p=n.player.pos;
   const deltaX=p.x-g.pos.x,deltaZ=p.z-g.pos.z,dist=Math.hypot(deltaX,deltaZ);
   const yaw=Math.abs(O5(Math.atan2(deltaX,deltaZ),g.yaw));
   if(chief&&g.hp<=g.maxHp*.5&&c.phase===1){
     c.phase=2;c.next='array';g.cool=Math.min(g.cool,1.2);
     n.events.emit("reef:phase",{enemy:g,phase:2})
   }
   if(c.after){
     c.after.fade-=dt;
     if(c.after.fade<=0){c.after=null;c.root.visible=false}
     else draw(g,c,c.after,true)
   }
   if(!c.move){
     if(g.cool>0||g.mode!=='engage'||!g.los||dist>(chief?43:25))return;
     const near=dist<(chief?5.18:4.28)&&Math.abs(p.y-g.pos.y)<1.15;
     if((!near&&yaw>(chief?.32:.5))||!f.requestToken(g))return;
     arm(g,c,chief?(near?'surge':c.next):(near?'slam':'fork'),p)
   }
   const m=c.move,close=m.kind==='slam'||m.kind==='surge';
   if(!close&&(!g.los||n.game?.orbs?.blocks(g.sensor,n.player.eye||p))){
     endCast(g);g.cool=.92;if(chief)g.atk='idle';else g.es="cool";return
   }
   m.t+=dt;m.delay-=dt;
   c.wind=Math.min(1,m.t/m.lead);c.spool+=c.wind*dt*15;
   draw(g,c,m,false);
   if(m.t<m.lead)return;
   if(m.kind==='drive'){
     g.atk='burst';
     if(m.delay<=0)shoot(g,m);
     if(m.shot<m.total)return
   }else impact(g,c,m);
   release(g,dt,c,m)
 }
 return {tick,reset,endCast}
}

