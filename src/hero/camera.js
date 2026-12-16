function slHeroPlay(n) {
  const T=n.THREE, camera=n.camera, renderer=n.render, view=n.viewCamera;
  const player=n.player, item=n.weapon, world=n.physics;
  const firstFrame=renderer.frame;
  const pref='saltline.hero.camera.v1';
  let enabled=true;
  try { enabled=localStorage.getItem(pref)!=='first' } catch (_) {}
  if(n.params?.view==='first') enabled=false;
  if(n.params?.view==='third') enabled=true;
  let active=false, actor=null, mounted=null, finish=null, extent=1, clock=0, breath=0, walk=0, run=0, air=0, crouch=0;
  const vec=()=>new T.Vector3(), eye=vec(), front=vec(), pivot=vec(), target=vec(), arm=vec(), near=vec();
  const cameraPos=vec(), rotation=new T.Quaternion(), lastPos=vec();
  const clamp=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v));
  const approach=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
  const framingKey='saltline.hero.framing.v1';
  const distances={near:1.37,standard:1.69,far:2.36};
  let side=1, framing='standard';
  try {
    const saved=JSON.parse(localStorage.getItem(framingKey));
    if(saved?.side==='left')side=-1;
    if(Object.hasOwn(distances,saved?.distance))framing=saved.distance;
  } catch (_) {}
  let offset=side, follow=distances[framing], width=1, strideX=0, strideZ=1;
  let lastYaw=null, turn=0, reload=0, reloadWeight=0, swapWeight=0, kick=0;
  let empty=false,previousRig=null,poseSide=side;
  let landAt=-1, impact=0, hitAt=-1, hitStrength=0, slot=null;
  const pulse=x=>x<0||x>11?0:x*Math.exp(1-x);
  n.events?.on?.('player:land',ev=>{
    landAt=breath;impact=clamp((ev?.speed||0)/7);
  });
  n.events?.on?.('player:hit',ev=>{
    hitAt=breath;hitStrength=clamp((ev?.amount||0)/22,.25,1);
  });
  function sampleMotion(dt,travel,reset){
    const state=item.debug?.S, progress=state?.reload;
    const yaw=player.yaw,delta=lastYaw===null||reset?0:lastYaw-yaw;
    const rate=Math.atan2(Math.sin(delta),Math.cos(delta))/Math.max(.001,dt);
    turn=approach(turn,clamp(rate/4.2,-1,1),14,dt);
    lastYaw=yaw;
    // Base foot travel on the displacement actually made, including sliding
    // along a wall. Camera bob and its event corrections have a separate clock.
    const step=slHeroStepDistance(run,crouch,strideX,strideZ);
    const pivot=Math.min(Math.abs(rate),4.2)*dt*(1-walk)/.9;
    if(!reset)clock=(clock+Math.PI*(travel/step+pivot)*(1-air))%(Math.PI*2);
    swapWeight=clamp(state?.hol||0);
    kick=Number.isFinite(state?.lastShot)&&Number.isFinite(state.t)?pulse((state.t-state.lastShot)/.032):0;
    const rig=item.rigs?.[item.current];
    if(progress?.T>0&&(!progress.rig||progress.rig===rig)){
      // Switching shoulders mid-clip may move the camera, but never yank
      // the torso, wrist and held geometry across to the other side.
      if(!reloadWeight||rig!==previousRig||progress.t/progress.T<reload)poseSide=side;
      reload=clamp(progress.t/progress.T);
      empty=!!progress.empty;
      reloadWeight=1;
    }else if(reloadWeight>0){
      // Let the last sampled pose ease away on interruption. Never transfer
      // the previous item's reach across a slot change.
      reloadWeight=slot===item.current&&rig===previousRig&&reload<.96?Math.max(0,reloadWeight-dt*7.5):0;
      if(!reloadWeight)reload=0;
    }
    slot=item.current;previousRig=rig;
    breath+=dt;
  }
  const tools=document.createElement('div');
  tools.id='sl-camera-tools';
  tools.setAttribute('role','group');
  tools.setAttribute('aria-label','镜头控制');
  document.getElementById('ui').appendChild(tools);
  function control(id,key,action){
    const el=document.createElement('button');
    el.id=id;el.type='button';el.hidden=true;
    el.setAttribute('aria-keyshortcuts',key);
    tools.appendChild(el);
    // A second finger may not dispatch click while the movement stick is held.
    // Use touchstart once, keeping the native click path for mouse and keyboard.
    let touchAt=-Infinity;
    el.addEventListener('touchstart',ev=>{
      ev.stopPropagation();ev.preventDefault();
      touchAt=performance.now();
      if(playable())action();
    },{passive:false});
    el.addEventListener('click',ev=>{
      ev.stopPropagation();ev.preventDefault();
      if(ev.detail&&performance.now()-touchAt<750)return;
      if(playable())action();
      el.blur?.();
    });
    for(const type of ['pointerdown','mousedown'])el.addEventListener(type,ev=>ev.stopPropagation());
    return el;
  }
  const button=control('sl-hero-view','B',toggle);
  const swapButton=control('sl-hero-shoulder','Z',swap);
  function refresh(){
    const label=enabled?'第三人称':'第一人称';
    button.setAttribute('aria-label','切换视角，当前为'+label);
    button.setAttribute('aria-pressed',String(enabled));
    button.title='切换至'+(enabled?'第一人称':'第三人称')+' (B)';
    button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>'+
      (enabled?'<circle cx="12" cy="9" r="3"/><path d="M6 18c0-6 12-6 12 0"/>':'<path d="M4 12Q12 2 20 12Q12 22 4 12Z"/><circle cx="12" cy="12" r="2.4"/>')+
      '</svg><span>'+label+'</span><kbd>B</kbd>';
    const shoulder=side===1?'右肩':'左肩';
    swapButton.title='切换到'+(side===1?'左肩':'右肩')+' (Z)';
    swapButton.setAttribute('aria-label','左右换肩，当前为'+shoulder);
    swapButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="'+
      (side===1?'':'translate(24 0) scale(-1 1)')+'"><circle cx="7" cy="8" r="3.4"/>'+
      '<path d="M1 20v-1a6 6 0 0 1 12 0v1M12 10h10m-4-4 4 4-4 4"/></g></svg>'+
      '<span>'+shoulder+'</span><kbd>Z</kbd><kbd class="pad-key">View</kbd>';
    swapButton.hidden=button.hidden||!enabled;
  }
  function saveFraming(){
    try {localStorage.setItem(framingKey,JSON.stringify({side:side===1?'right':'left',distance:framing}))} catch (_) {}
    ready=false;
    refresh();
  }
  function set(value){
    enabled=!!value;ready=false;
    try {localStorage.setItem(pref,enabled?'third':'first')} catch (_) {}
    refresh(); return enabled;
  }
  function toggle(){return set(!enabled)}
  function swap(){
    if(!enabled)return;
    side=-side;
    saveFraming();
  }
  function select(value){
    if(value==='first')return set(false);
    if(value!=='left'&&value!=='right')return;
    side=value==='left'?-1:1;
    if(!enabled)set(true);
    saveFraming();
  }
  function setDistance(value){
    if(!Object.hasOwn(distances,value))return;
    framing=value;
    saveFraming();
  }
  function playable(){
    return n.game?.state==='playing' && !n.squad?.seated && player.alive && !n.btRoom && !n.studio?.active &&
           !n.bench && !n.params?.cam && document.documentElement.dataset.touchEdit!=='1';
  }
  refresh();
  window.addEventListener('keydown',ev=>{
    if(!playable()||ev.repeat||ev.defaultPrevented||ev.altKey||ev.metaKey||ev.ctrlKey||
      ev.target?.isContentEditable||/^(INPUT|SELECT|TEXTAREA)$/.test(ev.target?.tagName))return;
    if(ev.code==='KeyB'){ev.preventDefault();toggle()}
    if(ev.code==='KeyZ'&&enabled){ev.preventDefault();swap()}
  });
  // Sweep the near plane's bounding sphere. A single segment against expanded
  // collision boxes keeps corners clear even during fast 180-degree turns.
  function clearance(origin,delta) {
    const length=delta.length();
    near.copy(delta).multiplyScalar(1/length);
    const ground=world.raycast(origin,near,length+.2);
    let travel=ground?clamp((ground.dist-.17)/length):1;
    const pad=clamp(camera.near*Math.tan(camera.fov*Math.PI/360)*Math.hypot(camera.aspect,1)+.05,.16,.25);
    const dx=1/(delta.x||1e-10),dy=1/(delta.y||1e-10),dz=1/(delta.z||1e-10);
    // A normal shoulder sweep fits in the grid cell's padded envelope.
    // Long arms fall back to the full list in spatial.near().
    const radius=.5*Math.max(Math.abs(delta.x),Math.abs(delta.z))+pad;
    const boxes=world.spatial?.near?.(origin.x+.5*delta.x,origin.z+.5*delta.z,radius)||world.boxes||[];
    for(let i=0;i<boxes.length;i++){
      const box=boxes[i],lo=box.min,hi=box.max;
      const x1=(lo.x-pad-origin.x)*dx,x2=(hi.x+pad-origin.x)*dx;
      let t0=Math.max(0,Math.min(x1,x2)),t1=Math.min(travel,Math.max(x1,x2));
      if(t1<t0)continue;
      const z1=(lo.z-pad-origin.z)*dz,z2=(hi.z+pad-origin.z)*dz;
      t0=Math.max(t0,Math.min(z1,z2));t1=Math.min(t1,Math.max(z1,z2));
      if(t1<t0)continue;
      const y1=(lo.y-pad-origin.y)*dy,y2=(hi.y+pad-origin.y)*dy;
      t0=Math.max(t0,Math.min(y1,y2));t1=Math.min(t1,Math.max(y1,y2));
      if(t1<t0)continue;
      travel=Math.max(0,t0-.006);
      if(!travel)break;
    }
    return travel;
  }
  function shoulder(dt,paused){
    const p=player;
    const speed=p.speed??Math.hypot(p.vel?.x||0,p.vel?.z||0);
    const reset=lastYaw===null||lastPos.distanceToSquared(p.pos)>12||paused;
    const distanceMade=reset?0:Math.hypot(p.pos.x-lastPos.x,p.pos.z-lastPos.z);
    lastPos.copy(p.pos);
    walk=approach(walk,clamp(speed/(3.65-1.8*crouch)),15,dt);
    run=approach(run,p.sprinting?1:0,9,dt);
    air=approach(air,p.onGround===false?1:0,14,dt);
    crouch=approach(crouch,p.crouching?1:0,13,dt);
    // In the rig's local frame +X is the actor's left, +Z is forward.
    // Direction controls foot placement. Phase always advances, including
    // when walking backwards, so the planted foot remains the support foot.
    if(speed>.08&&p.vel){
      const sin=Math.sin(p.yaw),cos=Math.cos(p.yaw);
      const gain=paused?0:reset||walk<.15?1:1-Math.exp(-16*dt);
      strideX+=((p.vel.z*sin-p.vel.x*cos)/speed-strideX)*gain;
      strideZ+=((-p.vel.z*cos-p.vel.x*sin)/speed-strideZ)*gain;
    }
    if(!paused)sampleMotion(dt,distanceMade,reset);
    const ads=Math.max(p.ads||0,item.ads||0);
    const wantsScope=n.input.ads&&!item.debug?.S?.reload&&item.state!=='switching';
    if(!enabled||item.state==='dropped'||wantsScope||ads>.015){
      offset=side;follow=distances[framing];width=extent=1;tuck=0;
      return false;
    }
    // Do not bend the first-person ray. Only the render camera converges on
    // its visible endpoint. Vertical and horizontal framing follow screen size.
    eye.copy(camera.position);camera.getWorldDirection(front);
    const wall=world.raycast(eye,front,280);
    const hit=n.enemies?.raycast?.(eye,front,wall?wall.dist:280);
    const range=hit?.dist??wall?.dist??280;
    if(range<(active ? .58 : .75))return false;
    target.copy(eye).addScaledVector(front,range);
    const aspect=clamp(camera.aspect,.5,2.45);
    // Move along a shallow arc so the centre of the frame clears the helmet.
    offset=reset||!active?side:approach(offset,side,17,dt);
    follow=reset||!active?distances[framing]:approach(follow,distances[framing],11,dt);
    // Give the arms some space during the clip, within the same collision
    // sweep and chosen shoulder. Keep the original framing on narrow screens.
    const ramp=clamp(reload/.23)*clamp((1-reload)/.25);
    const reveal=ramp*ramp*(3-2*ramp)*reloadWeight*clamp((aspect-1.16)*2);
    const distance=follow+.21*run+.42*Math.max(0,1.21-aspect)+.09*reveal;
    const lateral=offset*(clamp(.43*aspect,.48,.88)+.17*reveal)*Math.sqrt(follow/1.69);
    const lift=-.158+.17*crouch+.43*(1-offset*offset)+.115*reveal;
    // Dampen running head bob without smoothing the look input.
    pivot.copy(eye);
    pivot.y+=clamp(p.pos.y+1.68-.63*crouch-eye.y,-.045,.045)*.82;
    // If just the shoulder is against a wall, try the same side closer to
    // the player. Check every actual camera segment, including eased returns.
    // Always probe the full span. Probing only the previous safe width would
    // make a stationary camera repeatedly widen and retract beside a wall.
    let slide=lateral;
    arm.set(lateral,lift,distance).applyQuaternion(rotation).add(pivot).sub(eye);
    let free=clearance(eye,arm);
    const limit=free<1&&Math.abs(lateral)>.38?Math.max(.53,.34/Math.abs(lateral),free*.98):1;
    width=reset?limit:Math.min(limit,approach(width,limit,8,dt));
    if(width<.999){
      const narrow=lateral*width;
      arm.set(narrow,lift,distance).applyQuaternion(rotation).add(pivot).sub(eye);
      const room=clearance(eye,arm);
      if(room>free+.001||room===1){
        slide=narrow;free=room;
      }else{
        width=1;
        arm.set(slide,lift,distance).applyQuaternion(rotation).add(pivot).sub(eye);
      }
    }
    extent=reset?free:Math.min(free,approach(extent,free,9,dt));
    if(extent*distance<(active ? .92 : 1.08))return false;
    cameraPos.copy(eye).addScaledVector(arm,extent);
    // When a corner blocks this shoulder only, pull the camera back to eye level.
    near.subVectors(target,cameraPos);
    const sight=near.length();
    near.multiplyScalar(1/sight);
    const obstruction=world.raycast(cameraPos,near,Math.max(0,sight-.08));
    // At the edge of a container, ease inward. Distant occluders must not
    // flip the player's chosen perspective as the far endpoint moves.
    if(obstruction&&obstruction.dist<1.08)return false;
    tuck=reset?0:approach(tuck,obstruction?1:0,11,dt);
    if(tuck>.006){
      arm.set(slide*(1-.32*tuck),lift+.26*tuck,distance*(1-.18*tuck)).applyQuaternion(rotation);
      arm.add(pivot).sub(eye);
      const shortened=Math.min(extent,clearance(eye,arm));
      if(shortened*distance*(1-.18*tuck)>1.06)cameraPos.copy(eye).addScaledVector(arm,shortened);
    }
    return true;
  }
  function showActor() {
    const role=n.squad?.active?.role||slHeroSelected();
    const shared=n.squad?.controlParts?.(n.squad.active)||null;
    if(!actor) {
      actor=slHeroModel(T,true,null,null,role,shared);
      actor.root.scale.setScalar(1.86/820);
      actor.root.visible=false;
      n.scene.add(actor.root);
    }else actor.setRole(role,shared);
    const rig=item.rigs?.[item.current], mesh=rig?.blackTide;
    const skin=mesh?.material?.uniforms?.skin?.value;
    if(mesh && (mounted!==mesh.geometry||skin!==finish)) {
      actor.equip(mesh.geometry,rig.rc6entry,mesh.material);
      mounted=mesh.geometry;finish=skin;
    }else if(!mesh&&mounted){
      actor.equip(null,null,null);mounted=finish=null;
    }
    const land=impact*pulse((breath-landAt)/.074),hurt=hitStrength*pulse((breath-hitAt)/.057);
    actor.pose({time:breath,combat:1,pitch:player.pitch,walk,phase:clock,strideX,strideZ,crouch,air,run,
      reload,reloadWeight,empty,turn,land,hurt,kick,swap:swapWeight,shoulderSide:poseSide});
    actor.root.rotation.y=Math.PI+player.yaw;
    actor.root.position.copy(player.pos);
    actor.environment(n,breath,air);
    actor.root.visible=true;
  }
  const hudCamera=new T.PerspectiveCamera();
  let ready=false, lastMode=false, cut=false, tuck=0;
  function prepare(dt){
    const playing=playable(), paused=n.game?.state==='paused';
    if(playing&&n.input.pressed?.('shoulder'))swap();
    ready=true;
    if(button.hidden===playing)button.hidden=!playing;
    if(swapButton.hidden===(playing&&enabled))swapButton.hidden=!(playing&&enabled);
    if(!playing&&!paused||n.squad?.seated||n.params?.noweapon){
      active=false;extent=width=1;tuck=walk=run=air=crouch=clock=0;
      lastYaw=slot=previousRig=null;empty=false;turn=breath=reload=reloadWeight=swapWeight=kick=impact=hitStrength=0;
      landAt=hitAt=-1;strideX=0;strideZ=1;return;
    }
    rotation.copy(camera.quaternion);
    active=shoulder(paused?0:clamp(dt||0,0,.08),paused);
    if(!active){cameraPos.copy(camera.position);n.squad?.frameCrew?.(camera);return}
    hudCamera.position.copy(cameraPos);hudCamera.lookAt(target);hudCamera.updateMatrixWorld(true);
    hudCamera.projectionMatrix.copy(camera.projectionMatrix);
    n.squad?.frameCrew?.(hudCamera);
  }
  renderer.frame=function(dt){
    if(!ready)prepare(dt);
    ready=false;cut=lastMode!==active;lastMode=active;
    if(cut&&renderer.renderer?.shadowMap)renderer.renderer.shadowMap.needsUpdate=true;
    if(!active)return firstFrame.call(this,dt);
    const mask=view.layers.mask;
    try {
      showActor();
      view.layers.mask=0; // hide both first-person hands and every first-person mesh together
      camera.position.copy(cameraPos);
      camera.lookAt(target);
      return firstFrame.call(this,dt);
    } finally {
      if(actor)actor.root.visible=false;
      view.layers.mask=mask;
      camera.position.copy(eye);
      camera.quaternion.copy(rotation);
      camera.updateMatrixWorld(true);
      view.matrixWorld.copy(camera.matrixWorld);
      view.matrixWorldInverse.copy(camera.matrixWorldInverse);
    }
  };
  return {
    set,toggle,prepare,select,setDistance,swap,swapButton,
    handoff(next){
      lastYaw=slot=previousRig=null;active=false;extent=width=1;
      landAt=hitAt=-1;clock=walk=run=turn=kick=air=reload=reloadWeight=swapWeight=0;
      if(next){
        const changed=(next.side==='left')!==(side<0)||enabled!==next.enabled;
        side=next.side==='left'?-1:1;enabled=next.enabled;offset=poseSide=side;
        if(changed)refresh()
      }
    },
    get distance(){return framing},
    get side(){return side===1?'right':'left'},
    get cut(){
      return cut
    },get hudCamera(){
      return active?hudCamera:camera
    },get enabled(){
      return enabled
    },get active(){
      return active
    },get actor(){
      return actor
    },cameraPos,button
  };
}

