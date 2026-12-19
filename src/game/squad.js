// Local controller. IDs, inventory, orders and animation timers live on the
// actors. Only the selected actor is bound to the full first-person rig.
function slSquad(n){
  const p=n.player,game=n.game,input=n.input,hud=n.hud,w=n.weapon,orb=game.orbs;
  const calls=['海风','远帆','潮生','夜航'];
  const settings=game.menus.settings;
  const api={members:[],active:null,enabled:false,epoch:0,selecting:false,busy:false,
    start,clear,choose,command,capture,fall,update,afterFrame,cancel,regroup,pad,rigFor,
    lineup:refresh=>slCrewSetup(n,api,calls,refresh),
    settingUp:false,
    get seated(){return api.enabled&&api.active?.seat>=0},
    get checkpoint(){return checkpoint},
    get delivered(){return mission?.delivered||0},
    get objective(){return mission?.title()||''},
    get hasAlternate(){return api.enabled&&game.state==='playing'&&!!alternate},
    target(){return mission?.target()||null},
    markers(){mission?.markers()},
    save:savePoint
  };
  let ai,car,crew,mission,checkpoint,ui,altButton,alternate,aux;
  function seatHUD(){
    const css=document.documentElement.classList;
    css.toggle('sl-riding',frameSeat);css.toggle('sl-passenger',frameSeat&&api.active.seat>0)
  }
  let request=null,wait=0,hold=0,kind='',held=false,padTime=0,skipView=false;
  let initialView=null,frameSeat=false;
  const view=()=>({side:n.hero12.side,enabled:n.hero12.enabled});
  const usable=m=>m&&m.alive&&!m.retired;
  const playing=()=>api.enabled&&game.state==='playing';
  const show=text=>hud.message(text,2.4);
  function kit(pair,config){
    const slots=pair.map((art,index)=>{
      const spec=rc6ByKey.get(art);
      return {id:rc6Slots[index],art,ammo:(config.tune[art]||spec.base).magSize,reserve:spec.reserve}
    });
    return {slots,current:slots[0].id,cooldown:0,autoReload:-1,animation:null,pending:null}
  }
  function rigFor(m){
    const slot=m.kit.slots.find(s=>s.id===m.kit.current);
    return w.crewRig(slot.art)
  }
  function orbData(){
    const {stock,selected,cooldown,charges,recover}=orb;
    return {stock:stock.slice(),selected,cooldown,charges,recover}
  }
  function newPosition(origin,id){
    if(!id)return origin.clone();
    for(let r=1.5;r<6;r+=.7)for(let i=0;i<12;i++){
      const a=(id*2.4+i*.524),x=origin.x+r*Math.cos(a),z=origin.z+r*Math.sin(a);
      if(!n.physics.nav.isWalkable(x,z))continue;
      const point=new K(x,n.physics.groundHeight(x,z,origin.y+.28),z);
      if(Math.abs(point.y-origin.y)<.75&&!api.members.some(m=>m.alive&&m.pos.distanceToSquared(point)<1))return point
    }
    return origin.clone()
  }
  // Plain records only. JSON would silently turn unlimited stock into null.
  function copyRecord(data){
    if(Array.isArray(data))return data.map(copyRecord);
    if(data&&typeof data==='object')return Object.fromEntries(
      Object.entries(data).map(([k,v])=>[k,copyRecord(v)]));
    return data
  }
  function start(run,saved,finish){
    const cold=run.mode==='cold';
    const size=+(n.params.crew??(cold?settings.coldCrew??4:settings.crew??1));
    const count=saved?.members.length||Math.max(1,Math.min(4,Math.trunc(size)||1));
    if(!cold&&count===1)return;
    api.enabled=true;api.epoch++;initialView=view();
    const roles=slCrewRoles(settings);
    const origin=cold?new K(-46,0,-15):p.pos.clone();
    const config=n.armory.state;
    for(let id=0;id<count;id++){
      const pair=slCrewPair(roles[id],id,settings,config);
      const supplies=orbData();
      supplies.stock[supplies.selected]=2+Number(rc7Bonus(pair));
      const prev=saved?copyRecord(saved.members[id]):null;
      const pos=prev?new K().fromArray(prev.pos):id===0?origin.clone():
        slCrewSpawn(n,origin,id,cold?-.94:p.yaw,api.members)||newPosition(origin,id);
      const m={id,team:'salt',name:calls[id],role:roles[id],health:100,maxHealth:100,alive:true,
        seat:-1,down:0,retired:false,revived:false,order:'follow',busy:false,assisted:0,
        yaw:cold?-.94:p.yaw,pitch:0,onGround:true,crouching:false,regen:10,
        kit:kit(pair,config),orbs:supplies,view:view(),
        ...prev,pos,eye:pos.clone(),vel:new K(),safe:pos.clone(),
        damage(amount,from){
          if(!playing()||!m.alive||!(amount>0))return;
          if(m===api.active){p.damage(amount,from);return}
          m.regen=0;m.health=Math.max(0,m.health-amount);
          if(m.health<=0){down(m);if(!api.members.some(usable))n.events.emit('player:dead',{})}
        }
      };
      m.eye.y+=zi.eye;api.members.push(m)
    }
    w.beginSquad(api.members);
    api.active=api.members[saved?.active||0];
    checkpoint=saved||null;
    if(!crew)crew=slCrewHUD(n,api);
    if(!ai||ai.navigation!==n.physics.nav){ai=slCrewAI(n,api);ai.navigation=n.physics.nav}
    if(cold){
      if(!car)car=slCrewVehicle(n,api);
      api.car=car;
      mission=slCrewCold(n,api,finish,saved?.delivered||0);
      api.mission=mission;
      if(!saved?.vehicle||!car.restore(saved.vehicle))car.reset(new K(-43,0,-17));
      if(saved)run.time=saved.time;
    }
    bind(api.active);ai.reset();
    if(!ui){
      ui=si("div","sl-context");
      aux=si("span","sl-hint");altButton=si("button","sl-alternate");
      altButton.type="button";ui.append(aux,altButton);document.getElementById("ui").append(ui);
      altButton.addEventListener("click",ev=>{
        ev.stopPropagation();altButton.blur();
        if(playing()&&alternate&&!api.selecting)doAlternate()
      })
    }
    ui.hidden=true;
    if(mission)mission.sync();
    crew.update()
  }
  function capture(){
    const m=api.active;
    if(!m||!api.enabled)return;
    m.pos.copy(p.pos);m.vel.copy(p.vel);m.eye.copy(p.eye);
    m.yaw=p.yaw;m.pitch=p.pitch;m.health=p.health;m.regen=p.regen;
    m.onGround=p.onGround;m.crouching=p.crouching;
    if(m.seat<0&&p.onGround)m.safe.copy(p.pos);
    // Do not overwrite the downed state during the death callback.
    if(m.alive)m.kit.current=w.current
  }
  function detach(){
    capture();
    const m=api.active;
    m.kit=w.saveKit();m.orbs=orbData();m.view=view()
  }
  function bind(m){
    api.active=m;wait=0;
    cancel();input.handoff();
    m.busy=false;
    orb.cancel();w.loadKit(m.kit);
    Object.assign(orb,{selected:m.orbs.selected,charges:m.orbs.charges,
      recover:m.orbs.recover,cooldown:m.orbs.cooldown});
    orb.stock.splice(0,orb.stock.length,...m.orbs.stock);orb.syncMember();
    p.takeControl(m);n.hero12.handoff(m.view);
    frameSeat=m.seat>=0;w.setVisible(!frameSeat&&m.alive);
    hud.setPrompt(null);hud.clearRadio?.();
    api.epoch++;
    seatHUD()
  }
  function choose(id){
    if(!playing()||id===api.active.id||!Number.isInteger(id)||request)return false;
    const target=api.members[id];
    if(!usable(target)){show(target?.down?'队员倒地，需先救援':'该队员暂不可用');return false}
    request={id,epoch:api.epoch};return true
  }
  function command(id){
    const m=api.members[id];
    if(!playing()||!usable(m)||m===api.active)return;
    if(m.seat>=0||m.destination||m.busy){show(m.name+' 正在执行任务');return}
    m.order=m.order==='hold'?'follow':'hold';
    show(m.name+(m.order==='hold'?' · 原地留守':' · 跟随行动'))
  }
  function transfer(next){
    const before=api.active;
    detach();bind(next);ai.sync();
    show(next.name+'  ·  '+(next.seat===0?'驾驶':next.seat>0?'乘坐':'徒步')+
      (before.down>0?'     '+before.name+' 等待救援':before.seat===0?'     '+before.name+' 接手驾驶':''));
    n.events.emit('squad:change',{from:before.id,to:next.id,epoch:api.epoch})
  }
  function cancel(){
    input.cancelBoard?.();
    crew?.cancel();request=null;padTime=0;api.selecting=false;
    held=false;kind='';hold=0;alternate=null;
    if(ui)ui.hidden=true
  }
  function pad(x,y,button,dt){
    if(!playing())return;
    if(skipView){if(!button){skipView=false;crew.pad(0,0,false)}return}
    if(button){
      padTime+=dt;if(padTime>=.2)crew.pad(x,y,true)
    }else if(padTime){
      if(padTime>=.2)crew.pad(x,y,false);else if(!api.seated)n.hero12.swap();
      padTime=0
    }
  }
  function clear(){
    if(!api.enabled)return;
    cancel();crew.clear();ai.clear();mission?.clear();car?.clear();
    api.enabled=false;api.active=null;api.members.length=0;
    api.car=api.mission=mission=checkpoint=null;api.cargo=null;
    api.epoch++;api.busy=false;frameSeat=false;wait=0;
    seatHUD();
    w.endSquad();
    n.hero12.handoff(initialView);hud.setPrompt(null)
  }
  function savePoint(){
    regroup();detach();
    // A checkpoint follows a completed delivery. No live cargo or pending
    // input can survive it. Never store mesh handles or mutable references.
    const members=api.members.map(m=>({
      role:m.role,pos:m.pos.toArray(),health:m.health,yaw:m.yaw,pitch:m.pitch,
      kit:m.kit,orbs:m.orbs,view:m.view,order:m.order,regen:m.regen
    }));
    checkpoint=copyRecord({members,active:api.active.id,vehicle:car.save(),
      time:game.run.time,delivered:mission.delivered,supplies:game.supplyState()})
  }
  function down(m){
    if(!m.alive)return;
    m.alive=false;m.health=0;m.down=m.revived?0:15;m.retired=m.revived;
    m.assisted=0;m.busy=false;m.destination=null;m.vel.set(0,0,0);
    if(m.retired)mission?.drop(m);
    if(m===api.active){
      cancel();input.handoff();wait=3;api.epoch++;w.setVisible(false);
      hud.setPrompt(null)
    }
  }
  function fall(){
    if(!api.enabled)return false;
    capture();
    if(!p.alive)down(api.active);
    const any=api.members.some(usable);
    if(!any){cancel();crew.clear()}
    return any
  }
  function revive(m,returning){
    if(returning){
      m.pos.copy(newPosition(api.members.find(usable).pos,m.id+1));m.safe.copy(m.pos);
      m.seat=-1;m.order='follow'
    }
    m.alive=true;m.health=returning?65:45;m.down=0;m.retired=false;
    m.assisted=0;m.helper=null;m.regen=0;m.revived=!returning;
    m.eye.copy(m.pos);m.eye.y+=zi.eye;
    if(m===api.active){wait=0;p.takeControl(m);w.setVisible(true);request=null}
  }
  function regroup(){
    if(!api.enabled||!api.members.some(usable))return;
    for(const m of api.members){
      if(!m.alive)revive(m,true);
      m.revived=false;
      if(m.aiding){m.destination=null;m.aiding=null;m.busy=false}
    }
  }
  function rescue(dt){
    let target=null;
    const me=api.active;
    for(const m of api.members){
      m.busy=false;
      if(m.aiding){m.aiding=null;m.destination=null}
      if(m===me||!m.alive)continue;
      m.regen+=dt;
      if(m.regen>p.tuning.regenDelay)m.health=Math.min(m.maxHealth,m.health+p.tuning.regenRate*dt);
      const kit=m.kit;
      kit.cooldown=Math.max(0,kit.cooldown-dt);
      for(const key of ['cooldown','recover'])m.orbs[key]=Math.max(0,m.orbs[key]-dt);
      const transition=kit.pending;
      if(transition){
        transition.t+=dt;
        if(transition.phase==='holster'&&transition.t>=oa.holster){
          transition.t-=oa.holster;transition.phase='draw';kit.current=transition.to
        }
        if(transition.phase==='draw'&&transition.t>=oa.draw)kit.pending=null
      }
      if(!kit.pending&&!kit.animation&&kit.autoReload>=0&&(kit.autoReload-=dt)<0){
        const slot=kit.slots.find(s=>s.id===kit.current),rig=rigFor(m);
        if(slot.ammo<rig.slot.magSize&&slot.reserve>0){
          const empty=slot.ammo===0;
          kit.animation={t:0,T:rig.reloadTime(empty),empty,seated:false,f:{}}
        }
      }
      if(kit.animation){
        const a=kit.animation;
        if((a.t+=dt)>=a.T){
          const s=kit.slots.find(s=>s.id===kit.current);
          if(!a.seated){const add=Math.min(rigFor(m).slot.magSize-s.ammo,s.reserve);s.ammo+=add;s.reserve-=add}
          kit.animation=null
        }
      }
    }
    const nearby=(m,d)=>m.seat<0&&d.seat<0&&m.pos.distanceToSquared(d.pos)<2.55**2&&
      n.physics.lineOfSight(m.eye,new K(d.pos.x,d.pos.y+.85,d.pos.z));
    for(const d of api.members){
      if(d.down<=0)continue;
      const human=me.alive&&!target&&nearby(me,d);
      if(human)target=d;
      let responder=null;
      if(human&&input.down('interact')&&!api.selecting)responder=me;
      else if(me.alive&&d!==me){
        const helper=api.members.filter(m=>m!==me&&m.alive&&!m.destination&&m.seat<0&&!m.busy&&m.order!=='hold')
          .sort((a,b)=>a.pos.distanceToSquared(d.pos)-b.pos.distanceToSquared(d.pos))[0];
        if(helper&&d.seat<0&&helper.pos.distanceToSquared(d.pos)<24**2){
          if(nearby(helper,d)){helper.busy=true;responder=helper}
          else {helper.aiding=d;helper.destination=d.pos}
        }
      }
      if(!responder||d.helper!==responder)d.assisted=0;
      d.helper=responder;
      if(responder)d.assisted+=Math.min(dt,d.down);
      d.down=Math.max(0,d.down-dt);
      if(d.assisted>=3-1e-6){
        revive(d,false);show(d.name+' 已获救');if(target===d)target=null
      }else if(d.down<=1e-6){
        d.down=0;d.retired=true;mission?.drop(d);if(target===d)target=null;
        show(d.name+' 暂时离队')
      }
    }
    return target
  }
  function doAlternate(){
    if(!alternate)return;
    const fn=alternate.run;alternate=null;held=true;hold=0;
    fn();input.handoff();afterFrame()
  }
  function interactions(dt,casualty){
    const me=api.active;
    const action=casualty?{key:'save',text:'救援 '+casualty.name,progress:casualty.assisted/3}:
      me.alive?mission?.action():null;
    alternate=null;api.busy=!!action;
    if(!input.down('interact'))held=false;
    const hint=me.alive?mission?.hint():wait>0?'选择队友接手 · 自动切换  '+Math.ceil(wait)+' 秒':'';
    const paired=input.touch&&action?.key==='board'&&action.alt?.key==='ride';
    const gesture=paired&&!api.selecting&&playing()?input.boardGesture?.(me):input.cancelBoard?.();
    if(action){
      if(action.key!==kind){hold=0;kind=action.key}
      if(!input.down('interact')||held||api.selecting)hold=0;
      else hold+=dt;
      const duration=action.duration||.55;
      if(action.key==='stop')hud.setPrompt(null);
      else hud.setPrompt(action.text,action.progress??Math.min(1,hold/duration),paired);
      alternate=action.alt;
      if(action.run&&(gesture==='drive'||hold+1e-6>=duration)){
        held=true;hold=0;alternate=null;action.run();input.handoff();
        hud.setPrompt(null)
      }else if(!api.selecting&&alternate&&(gesture==='ride'||input.pressed("alternate")))doAlternate()
    }else {kind='';hold=0}
    const showAlt=!!alternate&&!paired;
    ui.hidden=!playing()||(!hint&&!showAlt);
    if(aux.textContent!==(hint||''))aux.textContent=hint||'';
    if(altButton.hidden!==!showAlt)altButton.hidden=!showAlt;
    if(showAlt){
      const label=(input.touch?'':input.device==='pad'?'R3  ':'F  ')+alternate.text;
      if(altButton.textContent!==label)altButton.textContent=label
    }
  }
  function update(dt){
    capture();
    if(api.selecting){input.look.dx=input.look.dy=0;input.fire=input.ads=false}
    const current=api.active;
    let next=request?.epoch===api.epoch?api.members[request.id]:null;
    if(request&&!usable(next))show('队员状态已改变，未切换');
    request=null;
    if(!current.alive){
      wait=Math.max(0,wait-dt);
      if(wait<1e-6&&!usable(next))next=api.members.filter(usable)
        .sort((a,b)=>a.pos.distanceToSquared(current.pos)-b.pos.distanceToSquared(current.pos)||a.id-b.id)[0]
    }
    if(usable(next)&&next!==current){
      skipView=padTime>0;transfer(next)
    }
    const casualty=rescue(dt);
    if(api.car)car.update(dt);
    if(mission)mission.update(dt);
    interactions(dt,casualty);
    if(!playing())return;
    ai.update(dt);crew.update();
    if(frameSeat!==api.seated)afterFrame()
  }
  function afterFrame(){
    if(!api.enabled||!playing())return;
    if(api.seated!==frameSeat){
      frameSeat=api.seated;w.setVisible(!frameSeat&&p.alive);
      seatHUD();
      n.hero12.handoff(api.active.view);
      if(!frameSeat)p.takeControl(api.active);
      ai.sync()
    }
    if(api.seated)car.camera();
    mission?.sync()
  }
  n.events.on("game:state",ev=>{
    if(!api.enabled)return;
    if(ev.state!=='playing'){crew?.cancel();if(ui)ui.hidden=true}
    crew?.update();
    if(ev.state==='playing'&&ev.prev!=='paused'&&api.members.length>1)
      hud.radio?.(input.touch?"点头像切换队员，长按切换留守与跟随。":"按住 Tab 选择队员，松开接手。",3.5)
  });
  return api
}

function slCrewRoles(settings){
  const leader=slHeroSelected(),roles=[leader];
  const free=slHeroRoster.map(r=>r.id).filter(id=>id!==leader);
  for(let i=1;i<4;i++){
    const role=settings.crewRoles?.[i];
    roles.push(free.splice(Math.max(0,free.indexOf(role)),1)[0])
  }
  return roles
}

// The role determines slot 1. Slot 2 is a per-member choice from the full
// library. Older saves refer to an armory slot, never overwrite that preset.
const slCrewStandard={'01':'fx3','02':'fx1','03':'bt9','04':'fx5','05':'fx4','06':'bt86'};
function slCrewPair(role,id,settings,config){
  const base=slCrewStandard[role];
  const prefs=[settings.crewPicks?.[id],config.ids[settings.crewSlots?.[id]],
    id===0?config.ids.find(k=>rc6ByKey.get(k)?.group===5):null,
    ['g5','bt4','bt12','bt40'][id],...config.ids];
  return [base,prefs.find(art=>art!==base&&rc6ByKey.has(art))]
}
