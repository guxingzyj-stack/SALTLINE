// T03. One authoritative cargo location: a marked spot, a crew ID or the car.
function slCrewCold(n,squad,finish,delivered){
  const T=n.THREE,run=n.game.run,car=squad.car,hud=n.hud;
  const cold=new K(-18,0,-38),rail=new K(-16,0,32),dock=new K(22,0,30);
  const boat=n.level.extraction.pos,ground=cold.clone(),root=new T.Group();
  root.name='T03 / Cold chain';n.scene.add(root);
  const box=new T.Group(),seal=new T.Group(),geo=new T.BoxGeometry();
  const colors=[0xe7e3d7,0x1a4753,0xffa849,0x58dedb].map((color,i)=>
    new T.MeshStandardMaterial({color,roughness:.68,metalness:.17,emissive:i===3?0x16746e:0}));
  function part(parent,color,x,y,z,a,b,c){
    const obj=new T.Mesh(geo,colors[color]);
    obj.position.set(x,y,z);obj.scale.set(a,b,c);
    obj.castShadow=false;obj.receiveShadow=true;parent.add(obj)
  }
  root.add(box,seal);
  part(box,0,0,.34,0,.94,.63,.68);
  part(box,1,0,.66,0,1,.11,.74);
  part(box,3,0,.73,0,.56,.024,.22);
  for(const x of [-.34,.34])part(box,2,x,.39,0,.058,.7,.76);
  for(const z of [-.35,.35]){
    part(box,1,0,.34,z,.41,.29,.02);part(box,3,0,.34,z,.075,.2,.031);part(box,3,0,.34,z,.22,.07,.031)
  }
  for(const sign of [-1,1]){
    part(seal,3,sign*3.98,.055,0,.085,.055,8);
    part(seal,3,0,.055,sign*3.98,8,.055,.085)
  }
  seal.position.copy(dock);
  const zone=new T.Mesh(new T.RingGeometry(8.86,9,72),new T.MeshBasicMaterial({
    color:0x71ffdb,transparent:true,opacity:.76,depthWrite:false,side:T.DoubleSide
  }));
  zone.rotation.x=-Math.PI/2;zone.position.copy(dock);zone.position.y+=.07;root.add(zone);
  let stage=delivered?(delivered===1?'choice':'call'):'collect',timer=0,inside=false;
  let lastTitle='',lastCount='',lastMarker='';
  squad.cargo=delivered?'delivered':'ground';
  const label=()=>delivered?'第二箱':'首箱';
  const say=s=>hud.message(s,2.8);
  const near=(a,b,d)=>Math.hypot(a.x-b.x,a.z-b.z)<=d&&Math.abs(a.y-b.y)<2.7;
  function title(){
    if(stage==='collect')return delivered?'铁路货场 · 取第二箱':'冷链货站 · 取首箱';
    if(stage==='deliver')return '运至码头 · '+label();
    if(stage==='choice'||stage==='call')return '码头 · 呼叫接应';
    if(stage==='hold')return inside?'守住码头':'返回码头范围';
    return '步行登船撤离'
  }
  function target(){
    if(stage==='escape')return boat;
    if(stage==='collect')return ground;
    return dock
  }
  function showRover(){
    return car.ready&&!squad.seated&&stage!=='hold'&&stage!=='escape'&&
      car.pos.distanceToSquared(n.player.pos)>36&&car.pos.distanceToSquared(target())>25
  }
  function markers(){
    const items=[{id:'cold',short:stage==='collect'?'货箱':stage==='escape'?'接应船':'码头',
      pos:target(),kind:'extract'}];
    if(showRover())
      items.push({id:'rover',short:'越野车',pos:car.pos,kind:'relay'});
    hud.setMarkers(items)
  }
  function sync(){
    if(!squad.enabled)return;
    const loc=squad.cargo;
    box.visible=loc==='ground'||Number.isInteger(loc);
    if(loc==='ground'){box.scale.setScalar(1);box.position.copy(ground)}
    else if(Number.isInteger(loc)){
      const carrier=squad.members[loc];
      box.visible=carrier!==squad.active;
      box.scale.setScalar(.48);
      box.position.copy(carrier.pos);box.position.y+=.81;
      box.position.x+=Math.sin(carrier.yaw)*.31;box.position.z+=Math.cos(carrier.yaw)*.31
    }
    seal.visible=['deliver','choice','call'].includes(stage);zone.visible=stage==='hold';
    const text=title();
    if(text!==lastTitle){lastTitle=text;hud.setObjective(text)}
    const owner=loc==='car'?'车载':Number.isInteger(loc)?squad.members[loc].name+'携带':'';
    const tally=stage==='hold'?'接应倒计时  '+Math.ceil(45-timer)+' 秒':
      '已交付 '+delivered+' / 2'+(owner?'  ·  '+owner:'');
    if(lastCount!==tally){hud.setTally(tally);lastCount=tally}
    const mark=stage+'/'+showRover();
    if(mark!==lastMarker){lastMarker=mark;markers()}
  }
  function wave(types){
    types.forEach((type,i)=>run.queue.push({type,at:run.time+1+i*1.8,until:run.time+20+i*2}));
    run.waveHot=20
  }
  function drop(member){
    if(squad.cargo!==member.id)return;
    ground.copy(member.safe);squad.cargo='ground';stage='collect';
    say('货箱留在原地，前往标记取回');sync()
  }
  function take(){
    squad.cargo=squad.active.id;stage='deliver';sync();
    wave(['gull','hound','mech']);say('已取箱 · 上车自动装载，或步行交付')
  }
  function deliver(){
    delivered++;squad.cargo='delivered';stage=delivered===1?'choice':'call';
    squad.save();sync();n.events.emit('objective:done',{id:'cargo'+delivered,index:delivered,total:2});
    say(delivered===1?'首箱已交付，已保存检查点 A':'全数送达，已保存检查点 B')
  }
  function second(){
    ground.copy(rail);stage='collect';squad.cargo='ground';
    say('前往铁路货场。返回码头可放弃支线。');sync()
  }
  function call(){
    stage='hold';squad.cargo='delivered';timer=0;
    wave(['gull','mech','hound','wasp']);hud.warn('接应船将在 45 秒后抵达',3);sync()
  }
  function update(dt){
    if(stage!=='hold')return;
    inside=squad.members.some(m=>m.alive&&m.seat<0&&near(m.pos,dock,9));
    if(!inside)return;
    const old=timer;timer=Math.min(45,timer+dt);
    if(old<21&&timer>=21)wave(['hound','gull','mech','wasp']);
    if(timer>=45-1e-6){timer=45;stage='escape';hud.warn('接应船已靠岸 · 步行登船',4)}
  }
  const drive=fn=>()=>{fn();if(car.message)say(car.message)};
  function action(){
    const me=squad.active,pos=me.pos;
    if(me.seat>=0){
      const move=Math.abs(car.speed)>.12;
      const alt=me.seat===0?null:(car.destination||car.waiting)?
        {text:'请求停车',run:drive(car.stop)}:{text:'请队友开车',run:drive(car.ride)};
      return {key:'exit',text:move?'停车':'下车',run:drive(car.exit),alt}
    }
    if(delivered===1&&stage==='deliver'&&near(pos,dock,4)&&squad.cargo!==me.id&&
       !(squad.cargo==='car'&&near(car.pos,dock,5)))
      return {key:'abandon',text:'放弃支线并接应',duration:1.25,run:call};
    if(stage==='escape'&&near(pos,boat,n.level.extraction.radius||2.5))
      return {key:'leave',text:'确认登船',run:finish};
    if(stage==='collect'&&near(pos,ground,4))return {key:'take',text:'提取'+label(),run:take};
    if(near(pos,dock,4)){
      const owner=squad.cargo;
      if(stage==='deliver'&&(owner===me.id||owner==='car'&&near(car.pos,dock,5)))
        return {key:'deliver',text:'交付'+label(),run:deliver};
      if(stage==='choice'||stage==='call')
        return {key:'call',text:'呼叫接应',duration:.85,run:call,
          alt:stage==='choice'?{text:'去取第二箱',run:second}:null};
    }
    if(car.canBoard()){
      let alt=squad.members.length>1?{text:'乘坐 · AI 驾驶',run:drive(car.ride)}:null;
      if(squad.cargo==='car'&&!near(car.pos,dock,5))
        alt={text:'取下货箱',run:()=>{squad.cargo=me.id;say('已取下货箱，步行运往码头')}};
      return {key:'board',text:'驾驶',run:drive(car.board),alt}
    }
    if(delivered===1&&stage==='collect'&&near(pos,dock,5))
      return {key:'abandon',text:'放弃支线并接应',duration:1,run:call};
    return null
  }
  function hint(){
    if(squad.seated){
      const speed=Math.round(Math.abs(car.speed)*3.6)+' km/h';
      if(car.waiting)return '等待队友上车';
      return squad.active.seat===0?(n.input.touch?'摇杆驾驶':'方向控制 · 空格制动')+'   '+speed:
        (car.destination?'队友驾驶':'已停靠')+'   '+speed
    }
    if(stage==='choice'&&near(squad.active.pos,dock,4))return '呼叫后关闭支线';
    if(stage==='collect'&&delivered&&near(squad.active.pos,dock,5))return '离车可放弃支线';
    if(stage==='deliver'&&squad.cargo==='car'&&near(squad.active.pos,dock,4)&&!near(car.pos,dock,5))
      return '请把车停进交货区或取下货箱';
    return ''
  }
  function clear(){
    root.removeFromParent();geo.dispose();colors.forEach(c=>c.dispose());
    zone.geometry.dispose();zone.material.dispose();hud.setMarkers([])
  }
  return {get stage(){return stage},get delivered(){return delivered},get timer(){return timer},
    target,title,action,hint,update,sync,clear,drop,markers,dock}
}
