// Local controller. IDs, inventory, orders and animation timers live on the
// actors. Only the selected actor is bound to the full first-person rig.
function slSquad(n){
  const p=n.player,game=n.game,input=n.input,hud=n.hud,w=n.weapon,orb=game.orbs;
  const calls=['海风','远帆','潮生','夜航'];
  const settings=game.menus.settings;
  const api={members:[],active:null,enabled:false,epoch:0,selecting:false,busy:false,
    start,clear,choose,command,capture,fall,update,afterFrame,cancel,regroup,pad,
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
  function kit(index){
    const data=w.saveKit();
    data.current=w.slots[index]?.id||w.slots[0].id;
    return data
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
    const slots=settings.crewSlots||[0,1,2,3];
    for(let id=0;id<count;id++){
      const prev=saved?copyRecord(saved.members[id]):null;
      const pos=prev?new K().fromArray(prev.pos):newPosition(origin,id);
      const m={id,team:'salt',name:calls[id],role:roles[id],health:100,maxHealth:100,alive:true,
        seat:-1,down:0,retired:false,revived:false,order:'follow',busy:false,assisted:0,
        yaw:cold?-.94:p.yaw,pitch:0,onGround:true,crouching:false,regen:10,
        kit:kit(slots[id]??id),orbs:orbData(),view:view(),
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
    orb.stock.splice(0,orb.stock.length,...m.orbs.stock);orb.sync();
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
        const slot=kit.slots.find(s=>s.id===kit.current),rig=w.rigs[kit.current];
        if(slot.ammo<rig.slot.magSize&&slot.reserve>0){
          const empty=slot.ammo===0;
          kit.animation={t:0,T:rig.reloadTime(empty),empty,seated:false,f:{}}
        }
      }
      if(kit.animation){
        const a=kit.animation;
        if((a.t+=dt)>=a.T){
          const s=kit.slots.find(s=>s.id===kit.current);
          if(!a.seated){const add=Math.min(w.rigs[s.id].slot.magSize-s.ammo,s.reserve);s.ammo+=add;s.reserve-=add}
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
    if(action){
      if(action.key!==kind){hold=0;kind=action.key}
      if(!input.down('interact')||held||api.selecting)hold=0;
      else hold+=dt;
      const duration=action.duration||.55;
      hud.setPrompt(action.text,action.progress??Math.min(1,hold/duration));
      alternate=action.alt;
      if(action.run&&hold+1e-6>=duration){
        held=true;hold=0;alternate=null;action.run();input.handoff();
        hud.setPrompt(null)
      }else if(!api.selecting&&alternate&&input.pressed("alternate"))doAlternate()
    }else {kind='';hold=0}
    ui.hidden=!playing()||(!hint&&!alternate);
    aux.textContent=hint||'';altButton.hidden=!alternate;
    if(alternate)altButton.textContent=(input.touch?'':input.device==='pad'?'R3  ':'F  ')+alternate.text;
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

// In the first release each actor selects a starting slot from the player's
// five saved presets. Switching never mutates the armory or its global role.
function slCrewSetup(n,squad,names,refresh){
  if(squad.settingUp||n.game.state!=='title')return;
  const settings=n.game.menus.settings,cold=settings.mode==='cold';
  const key=cold?'coldCrew':'crew',loadouts=n.weapon.slots;
  let count=settings[key]??(cold?4:1);
  const slots=Array.from({length:4},(_,i)=>settings.crewSlots?.[i]??i);
  const roles=slCrewRoles(settings),panel=si('dialog','sl-lineup');
  const icon=slTitleStack().icon;
  const mode=cold?'冷链抢运':settings.mode==='holdout'?'无尽固守':'任务行动';
  panel.setAttribute('aria-labelledby','lu-title');
  panel.setAttribute('aria-describedby','lu-help');
  panel.innerHTML='<header><div class="lu-title">'+icon('crew')+
    '<h2 id="lu-title" tabindex="-1" autofocus>小队编成</h2><small aria-live="polite"></small></div>'+
    '<div class="sl-count" role="group" aria-label="出发人数"></div></header>'+
    '<section><div class="lu-head"><span>行动队员</span><span>角色</span><span>首选装备</span></div>'+
    '<div class="sl-rows"></div></section>'+
    '<footer><p id="lu-help">队长沿用首页角色，点箭头切换角色和装备。</p>'+
    '<button type="button" value="cancel">取消</button>'+
    '<button type="button" value="ok">确认编队'+icon('deploy')+'</button></footer>';
  const counts=panel.querySelector('.sl-count'),rows=panel.querySelector('.sl-rows');
  const note=panel.querySelector('.lu-title small');
  // Distinct visors and accents use the same suit IDs as the in-game strip.
  const visor=[
    'M12 17h20l-4 6H16Z','M11 17h9v6h-6Zm13 0h9l-3 6h-6Z',
    'M11 17h22l-7 6h-8Zm9-9h4v7h-4Z','M10 17h24l-2 4H12Zm6 6h12v2H16Z',
    'M9 17h26l-13 6ZM5 12h3v12H5Z','M10 17h9l3 3 3-3h9l-4 6H14Z'
  ];
  function portrait(role){
    return '<svg aria-hidden="true" viewBox="0 0 44 44" data-suit="'+role+'">'+
      '<path fill="#496476" d="m3 39 2-6 9-5h16l9 5 2 6-9 3H12Z"/>'+
      '<path fill="#24394b" stroke="#9fb8c4" d="m7 15 6-9 9-3 9 3 6 9-1 11-5 3-4 7H17l-4-7-5-3Z"/>'+
      '<path fill="#819baa" d="M9 15l5-8 7-3-4 9Zm26 0-5-8-7-3 4 9ZM9 24l5 3 2 5-7-6Zm26 0-5 3-2 5 7-6Z"/>'+
      '<path fill="#04111d" d="M8 15h28l-3 9-9 4h-4l-9-4Z"/>'+
      '<path fill="currentColor" d="'+visor[+role-1]+'"/>'+
      '<path fill="none" stroke="#bacbd4" stroke-width="1.5" d="M18 30h8m-7 3h6M5 34l9 4m25-4-9 4"/></svg>';
  }
  function choice(row,kind,who,change){
    const box=si('span','lu-choice');
    const previous=si('button','lu-prev',icon('arrow'));
    const next=si('button',kind,'<span></span>'+icon('arrow'));
    const art=kind==='lu-loadout'?si('img'):null;
    if(art){art.alt='';art.draggable=false;next.prepend(art)}
    previous.type=next.type='button';
    const what=art?'首选装备':'角色';
    previous.setAttribute('aria-label',who+' 上一个'+what);
    function step(dir){
      const option=change(dir),value=art?option.short:option;
      if(art){
        const url=rc6Icon(option.art,option.optic);
        art.hidden=!url;
        if(url)art.src=url;
      }
      next.querySelector('span').textContent=value;
      next.setAttribute('aria-label',who+' '+what+' '+value+'，切换到下一个');
    }
    previous.onclick=()=>step(-1);
    next.onclick=()=>step(1);
    box.onkeydown=ev=>{
      if(ev.key!=='ArrowLeft'&&ev.key!=='ArrowRight')return;
      ev.preventDefault();ev.stopPropagation();
      if(!ev.repeat)step(ev.key==='ArrowLeft'?-1:1);
    };
    box.append(previous,next);row.append(box);step(0);
  }
  function draw(){
    for(const btn of counts.children)btn.setAttribute('aria-pressed',String(+btn.value===count));
    note.textContent=mode+'　/　'+(count===1?'独自出发':(count-1)+' 名 AI 队友');
    rows.replaceChildren();
    for(let i=0;i<count;i++){
      const row=si('div'),who=names[i];
      const badge=si('span','lu-member','<i>0'+(i+1)+'</i><span class="lu-face"></span><b></b><small>'+(i?'AI':'队长')+'</small>');
      badge.querySelector('b').textContent=who;
      const face=badge.querySelector('.lu-face');
      face.innerHTML=portrait(roles[i]);
      row.append(badge);
      if(i){
        choice(row,'sl-job',who,dir=>{
          if(dir){
            const options=slHeroRoster.map(r=>r.id).filter(id=>id===roles[i]||!roles.slice(0,count).includes(id));
            const next=options[(options.indexOf(roles[i])+dir+options.length)%options.length];
            const duplicate=roles.indexOf(next);
            if(duplicate>=count)roles[duplicate]=roles[i];
            roles[i]=next;
            face.innerHTML=portrait(next);
          }
          return slRoleIndex.get(roles[i]).name;
        });
      }else{
        const leader=si('span','sl-job','<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 9V6a4 4 0 0 1 8 0v3M4 9h12v9H4zm6 3v3"/></svg>');
        leader.append(slRoleIndex.get(roles[i]).name);
        row.append(leader);
      }
      choice(row,'lu-loadout',who,dir=>{
        slots[i]=(slots[i]+dir+loadouts.length)%loadouts.length;
        return loadouts[slots[i]];
      });
      rows.append(row);
    }
  }
  for(let i=1;i<=4;i++){
    const btn=si('button');
    btn.type='button';btn.textContent=i===1?'单人':i+' 人';btn.value=i;
    btn.onclick=()=>{count=i;draw()};
    counts.append(btn);
  }
  panel.querySelector('[value=ok]').onclick=()=>{
    settings[key]=count;settings.crewSlots=slots;settings.crewRoles=roles;cc(settings);refresh();panel.close();
  };
  panel.querySelector('[value=cancel]').onclick=()=>panel.close();
  panel.onclose=()=>{squad.settingUp=false;panel.remove()};
  draw();
  squad.settingUp=true;
  (document.fullscreenElement||document.webkitFullscreenElement||document.body).appendChild(panel);
  panel.showModal();
}
