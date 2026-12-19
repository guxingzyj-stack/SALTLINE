// One self-contained cold case for both the crew and the cargo socket.
// Bottom centre at the origin, metres, Y up. The display is geometry so it
// stays legible without a canvas, a font, a texture atlas or a loading step.
function slColdCaseMesh(T){
  const root=new T.Group();
  root.name='SL_ColdCase';
  const shell=0xe6eae2,white=0xfaf9ee,trim=0xaac2c0,frame=0x1b4551,edge=0x376271;
  const rubber=0x0d1d25,steel=0x8da1a7,belt=0xff8132,ice=0x8cfff8;
  const coat=bin('Case',new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.13}));
  const fittings=bin('Hardware',new T.MeshStandardMaterial({vertexColors:true,roughness:.39,metalness:.56}));
  const glow=bin('Indicator',new T.MeshBasicMaterial({vertexColors:true}));
  const rgb=new T.Color();
  function bin(name,material){
    return {name,material,positions:[],colors:[],index:[]}
  }
  // Faces do not share vertices across a crease. All points wind outwards.
  function face(bin,points){
    const base=bin.positions.length/3;
    for(const p of points){
      bin.positions.push(...p);
      bin.colors.push(rgb.r,rgb.g,rgb.b)
    }
    for(let i=2;i<points.length;i++)bin.index.push(base,base+i-1,base+i)
  }
  // The same chamfered profile works in the lid, end and front planes.
  // Positive depth follows the normal of the local drawing plane.
  let side=1;
  const front=(x,y,z)=>[x*side,y,z*side],end=(x,y,z)=>[z*side,y,-x*side];
  const deck=(x,y,z)=>[x,z,-y];
  function panel(bin,color,plane,x,y,z,width,height,depth,cut=0,bevel=0){
    rgb.set(color);
    function ring(offset,inset){
      const a=width/2-inset,b=height/2-inset,c=cut-inset*.586;
      const outline=cut?[
        [-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]
      ]:[[-a,-b],[a,-b],[a,b],[-a,b]];
      return outline.map(([u,v])=>plane(x+u,y+v,z+offset))
    }
    const d=depth/2;
    const rings=bevel?[ring(-d,bevel),ring(-d+bevel,0),ring(d-bevel,0),ring(d,bevel)]:
      [ring(-d,0),ring(d,0)];
    for(let k=1;k<rings.length;k++){
      const lo=rings[k-1],hi=rings[k];
      for(let j=0;j<lo.length;j++){
        const next=(j+1)%lo.length;
        face(bin,[lo[j],lo[next],hi[next],hi[j]])
      }
    }
    face(bin,rings[0].reverse());
    face(bin,rings[rings.length-1])
  }
  // Thin printed / illuminated strokes need only their outer face.
  function stroke(bin,color,plane,x,y,z,w,h,angle=0){
    rgb.set(color);
    const c=Math.cos(angle),s=Math.sin(angle);
    const point=(u,v)=>plane(x+u*c-v*s,y+u*s+v*c,z);
    face(bin,[point(-w/2,-h/2),point(w/2,-h/2),point(w/2,h/2),point(-w/2,h/2)])
  }
  function frost(plane,x,y,z){
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a);
      stroke(glow,ice,plane,x+.031*c,y+.031*s,z,.062,.009,a);
      for(const sign of [-1,1]){
        const b=a+sign*.88;
        stroke(glow,ice,plane,x+.032*c+.014*Math.cos(b),y+.032*s+.014*Math.sin(b),z,.028,.008,b)
      }
    }
  }
  // Sealed wall, bottom skid, gasket, lid and recessed status plate.
  panel(coat,shell,deck,0,0,.321,.942,.686,.527,.053,.014);
  panel(coat,rubber,deck,0,0,.037,.97,.726,.074,.061,.012);
  panel(coat,edge,deck,0,0,.084,.962,.717,.038,.06,.008);
  panel(coat,rubber,deck,0,0,.577,.963,.718,.044,.058,.007);
  panel(coat,frame,deck,0,0,.651,.975,.722,.108,.059,.014);
  panel(coat,trim,deck,0,0,.708,.77,.573,.018,.062,.006);
  panel(coat,shell,deck,0,0,.719,.743,.551,.012,.06);
  panel(coat,frame,deck,0,0,.729,.40,.22,.014,.042,.005);
  frost(deck,-.105,0,.737);
  for(let i=0;i<6;i++)
    stroke(glow,i<5?ice:edge,deck,-.009+i*.028,0,.737,.017,.081,-.22);
  for(const sign of [-1,1]){
    panel(coat,white,deck,0,sign*.205,.729,.387,.058,.017,.021);
    // One uninterrupted strip wraps around the top, both faces and the base.
    panel(coat,belt,end,0,.377,sign*.296,.739,.726,.078,.038,.004);
    stroke(coat,0xffae59,deck,sign*.296,0,.742,.018,.625);
    for(const s of [-1,1]){
      panel(coat,frame,deck,sign*.436,s*.31,.323,.114,.13,.52,.034);
      panel(coat,rubber,deck,sign*.43,s*.306,.06,.14,.148,.118,.043);
      panel(coat,edge,deck,sign*.43,s*.306,.65,.14,.144,.132,.043,.011)
    }
  }
  for(side of [1,-1]){
    // Both broad faces remain readable from either end of the vehicle.
    panel(coat,white,front,0,.326,.344,.486,.397,.028,.052,.009);
    panel(coat,frame,front,0,.357,.361,.407,.206,.021,.039,.006);
    panel(coat,rubber,front,0,.357,.373,.38,.178,.006,.034);
    frost(front,-.101,.357,.377);
    stroke(fittings,edge,front,-.014,.357,.377,.004,.119);
    // Seven-segment −18° readout.
    stroke(glow,ice,front,.015,.357,.377,.032,.011);
    for(const s of [-1,1])
      for(const x of [.05,.077,.124])stroke(glow,ice,front,x,.357+s*.025,.377,.011,.036);
    for(let i=-1;i<=1;i++)stroke(glow,ice,front,.10,.357+i*.049,.377,.045,.009);
    for(const s of [-1,1]){
      stroke(glow,ice,front,.15,.4+s*.008,.377,.019,.005);
      stroke(glow,ice,front,.15+s*.008,.4,.377,.005,.012);
      panel(fittings,rubber,front,s*.296,.522,.368,.109,.147,.014,.016);
      panel(fittings,steel,front,s*.296,.529,.375,.078,.097,.006,.009);
      stroke(fittings,rubber,front,s*.296,.509,.38,.06,.014);
      stroke(coat,0xffae59,front,s*.296,.273,.371,.018,.31);
      stroke(coat,rubber,front,s*.434,.301,.377,.023,.274);
      stroke(glow,ice,front,s*.434,.642,.38,.038,.012)
    }
    panel(fittings,rubber,front,0,.646,.363,.353,.054,.009,.014);
    stroke(glow,ice,front,0,.646,.368,.311,.015);
    for(const y of [.182,.208])
      stroke(coat,edge,front,0,y,.359,.295,.01);
    // Ribbed end caps with inset handhold, steel bail and safety tabs.
    panel(coat,trim,end,0,.326,.471,.444,.408,.023,.048,.009);
    panel(coat,frame,end,0,.411,.483,.385,.186,.018,.033,.005);
    panel(coat,rubber,end,0,.413,.493,.306,.122,.009,.022);
    for(const s of [-1,1]){
      panel(fittings,steel,end,s*.139,.397,.492,.04,.092,.012,.009);
      stroke(coat,belt,end,s*.139,.422,.5,.027,.014)
    }
    panel(fittings,steel,end,0,.367,.494,.257,.038,.012,.012);
    for(let i=-3;i<=3;i++)
      panel(coat,frame,end,i*.048,.214,.484,.023,.108,.009)
  }
  for(const bin of [coat,fittings,glow]){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(bin.positions,3));
    g.setAttribute('color',new T.Float32BufferAttribute(bin.colors,3));
    g.setIndex(bin.index);
    if(bin!==glow)g.computeVertexNormals();
    const mesh=new T.Mesh(g,bin.material);
    mesh.name=bin.name;mesh.receiveShadow=bin!==glow;mesh.castShadow=bin===coat;
    root.add(mesh)
  }
  return {root,dispose(){
    root.removeFromParent();
    for(const mesh of root.children){mesh.geometry.dispose();mesh.material.dispose()}
    root.clear()
  }}
}

// T03. One authoritative cargo location: a marked spot, a crew ID or the car.
function slCrewCold(n,squad,finish,delivered){
  const T=n.THREE,run=n.game.run,car=squad.car,hud=n.hud;
  const site=([x,z])=>new K(x,0,z);
  const cold=site(slColdSites.freezer),rail=site(slColdSites.intermodal),dock=site(slColdSites.dock);
  const boat=n.level.extraction.pos,ground=cold.clone(),root=new T.Group();
  root.name='T03 / Cold chain';n.scene.add(root);
  const coldCase=slColdCaseMesh(T),box=coldCase.root,seal=new T.Group(),geo=new T.BoxGeometry();
  const marking=new T.MeshStandardMaterial({color:0x58dedb,roughness:.68,metalness:.17,emissive:0x16746e});
  root.add(box,seal);
  for(const sign of [-1,1]){
    const a=new T.Mesh(geo,marking),b=new T.Mesh(geo,marking);
    a.position.set(sign*3.98,.055,0);a.scale.set(.085,.055,8);
    b.position.set(0,.055,sign*3.98);b.scale.set(8,.055,.085);
    a.receiveShadow=b.receiveShadow=true;seal.add(a,b)
  }
  seal.position.copy(dock);
  const zone=new T.Mesh(new T.RingGeometry(8.86,9,72),new T.MeshBasicMaterial({
    color:0x71ffdb,transparent:true,opacity:.76,depthWrite:false,side:T.DoubleSide
  }));
  zone.rotation.x=-Math.PI/2;zone.position.copy(dock);zone.position.y+=.07;root.add(zone);
  let stage=delivered?(delivered===1?'choice':'call'):'collect',timer=0,inside=false;
  let lastTitle='',lastCount='',lastMarker='';
  // Flush deck fittings leave the parking lane and walking mesh unchanged.
  // The illuminated footprint is the actual interaction radius.
  const stations=[
    {key:'shore',name:'岸电',task:'接通岸电',pos:site([24,36])},
    {key:'lamp',name:'引航灯',task:'点亮引航灯',pos:site([27.5,29])}
  ];
  const reach=2.3,leg=15,arrival=leg*3;
  const rim=new T.RingGeometry(reach-.075,reach,48);
  const hub=new T.CylinderGeometry(.55,.64,.11,12);
  const lens=new T.CylinderGeometry(.34,.39,.06,12);
  const casing=new T.MeshStandardMaterial({color:0x29424d,roughness:.48,metalness:.45});
  for(const station of stations){
    const base=new T.Mesh(hub,casing),light=new T.MeshBasicMaterial({color:0xffba4e});
    const band=new T.Mesh(rim,light),cap=new T.Mesh(lens,light);
    base.position.copy(station.pos);base.position.y=.065;
    band.rotation.x=-Math.PI/2;band.position.y=.012;cap.position.y=.085;
    base.add(band,cap);root.add(base);base.visible=false;
    Object.assign(station,{base,light,band})
  }
  let phase=0,online=0,boost=0,flashUntil=0;
  const pending=()=>stage==='hold'&&online===phase?stations[phase]||null:null;
  const limit=()=>(phase+1)*leg;
  const blocked=()=>pending()&&timer>=limit();
  const onDeck=m=>m.alive&&!m.retired&&m.seat<0&&near(m.pos,dock,9);
  function deckLights(){
    for(let i=0;i<stations.length;i++){
      const s=stations[i],live=i<online;
      s.base.visible=stage==='hold'||stage==='escape';
      if(!s.base.visible)continue;
      s.band.visible=s===pending();
      s.light.color.setHex(live?0x65f2dc:s.band.visible?0xffb042:0x436478);
      if(s.band.visible)s.light.color.multiplyScalar(.85+.25*Math.sin(run.time*4))
    }
  }
  squad.cargo=delivered?'delivered':'ground';
  function setCargo(next){
    // Interactions run after the vehicle tick. Remove the rack copy now,
    // before showing the carried case or returning the dock to its idle state.
    const unload=squad.cargo==='car';
    squad.cargo=next;
    if(unload)car.sync()
  }
  const label=()=>delivered?'第二箱':'首箱';
  const say=s=>hud.message(s,2.8);
  const near=(a,b,d)=>Math.hypot(a.x-b.x,a.z-b.z)<=d&&Math.abs(a.y-b.y)<2.7;
  function title(){
    if(stage==='collect')return delivered?'南港货场 · 取第二箱':'北港冷库 · 取首箱';
    if(stage==='deliver')return '运至码头 · '+label();
    if(stage==='choice'||stage==='call')return '码头 · 呼叫接应';
    if(stage==='hold'){
      if(squad.seated)return '下车守住码头';
      if(!inside&&!pending())return '返回码头范围';
      return pending()?.task||['守住供电区','守住引航灯','掩护接应船靠岸'][phase]
    }
    return '步行登船撤离'
  }
  function target(){
    if(stage==='escape')return boat;
    if(stage==='collect')return ground;
    if(pending())return pending().pos;
    return dock
  }
  function showRover(){
    return car.ready&&!squad.seated&&stage!=='hold'&&stage!=='escape'&&
      car.pos.distanceToSquared(n.player.pos)>36&&car.pos.distanceToSquared(target())>25
  }
  function markers(){
    const items=[{id:'cold',short:stage==='collect'?'货箱':stage==='escape'?'接应船':pending()?.name||'码头',
      pos:target(),kind:'extract'}];
    if(showRover())
      items.push({id:'rover',short:'越野车',pos:car.pos,kind:'relay'});
    hud.setMarkers(items)
  }
  function sync(){
    if(!squad.enabled)return;
    const loc=squad.cargo;
    const carrier=Number.isInteger(loc)?squad.members[loc]:null;
    // Let the same animated torso carry the case through crouch and running.
    // In first person the hidden actor automatically hides its attached case.
    const pack=carrier&&(carrier===squad.active?n.hero12?.actor?.parts.pack:squad.packFor?.(carrier));
    const parent=pack||root;
    if(box.parent!==parent)parent.add(box);
    box.visible=loc==='ground'||!!pack;
    if(loc==='ground'){
      box.scale.setScalar(1);box.position.copy(ground)
    }else if(pack){
      const scale=.43*820/1.86,geometry=pack.geometry;
      if(!geometry.boundingBox)geometry.computeBoundingBox();
      box.scale.setScalar(scale);
      box.position.set(0,526,geometry.boundingBox.min.z-.38*scale)
    }
    seal.visible=['deliver','choice','call'].includes(stage);zone.visible=stage==='hold';
    deckLights();
    const text=title();
    if(text!==lastTitle){lastTitle=text;hud.setObjective(text)}
    const owner=loc==='car'?'车载':Number.isInteger(loc)?squad.members[loc].name+'携带':'';
    const tally=stage==='hold'?holdStatus():
      '已交付 '+delivered+' / 2'+(owner?'  ·  '+owner:'');
    if(lastCount!==tally){hud.setTally(tally);lastCount=tally}
    const mark=stage+'/'+showRover()+'/'+(pending()?.key||'');
    if(mark!==lastMarker){lastMarker=mark;markers()}
  }
  // The outer port spans multiple districts. Populate the
  // current leg and its adjacent districts instead of simulating the whole
  // harbour. Keep the session's device and density cap for every wave.
  const encounters=new Set();
  const tier=()=>n.enemies?.TUNE?.reefTier||0;
  const density=()=>(slDn[n.game.menus.settings.density]||slDn.normal).mul;
  const scale=()=>Math.sqrt(density())*(.48+.13*squad.members.length)*(1+.14*tier());
  let scan=1;
  function patrol(){
    if(delivered||n.enemies?.stub)return;
    const posts=[
      ['gull',-68,-32],['hound',-70,-24],['gull',-43,-52],['hound',-81,-51],
      ['mech',-43,-65],['wasp',-83,-23],['hound',-69,-56],['gull',-94,5],
      ['mech',-60,24],['wasp',-43,31],['gull',-56,-81]
    ];
    const count=Math.min(slPortLimit(n,xi.maxAlive)-1,Math.max(2,Math.round(6*scale())));
    for(const [type,x,z] of posts.slice(0,count)){
      const air=type==='gull'||type==='wasp';
      if(!air&&!n.physics.nav.isWalkable(x,z))continue;
      n.enemies.spawn(type,new K(x,air?10:0,z),{state:'patrol'})
    }
  }
  function wave(key,types){
    if(encounters.has(key))return;
    encounters.add(key);
    const count=Math.max(1,Math.round(types.length*scale()));
    const duration=stage==='hold'?14:10;
    for(let i=0;i<count;i++){
      const type=types[i%types.length],at=run.time+1+i*1.7;
      run.queue.push({type,at,until:at+duration})
    }
    run.waveHot=duration+count*1.7
  }
  function respond(dt){
    if((scan-=dt)>0)return;
    scan=.65;
    n.enemies?.releaseDistant?.(squad.members);
    const pos=n.player.pos;
    if(stage==='collect'){
      if(!delivered&&near(pos,cold,55))wave('freezer',['gull','hound','mech']);
      if(delivered&&near(pos,rail,55))wave('intermodal',['wasp','gull','hound','mech']);
    }
    if(stage==='deliver'&&near(pos,dock,56))
      wave('approach'+delivered,delivered?['gull','mech','wasp']:['hound','gull','wasp'])
  }
  function drop(member){
    if(squad.cargo!==member.id)return;
    ground.copy(member.safe);setCargo('ground');stage='collect';
    say('货箱留在原地，前往标记取回');sync()
  }
  function take(){
    setCargo(squad.active.id);stage='deliver';sync();
    wave('take'+delivered,['gull','hound','mech']);say(n.input.touch?'已取箱 · 上车自动装载':'已取箱 · 上车自动装载，或步行交付')
  }
  function deliver(){
    delivered++;setCargo('delivered');stage=delivered===1?'choice':'call';
    squad.save();sync();n.events.emit('objective:done',{id:'cargo'+delivered,index:delivered,total:2});
    say(delivered===1?'首箱已交付，已保存检查点 A':'全数送达，已保存检查点 B')
  }
  function second(){
    ground.copy(rail);stage='collect';setCargo('ground');
    wave('return',['gull','hound']);
    say('前往南港货场。返回码头可放弃支线。');sync()
  }
  function call(){
    stage='hold';setCargo('delivered');timer=0;
    inside=squad.members.some(onDeck);run.queue.length=0;
    wave('hold1',['gull','mech','hound','wasp']);
    hud.warn('接通岸电 · 击退来敌可加快接应',3);sync()
  }
  function holdStatus(){
    if(blocked())return '等待'+pending().name+' · 已暂停';
    if(!inside)return '圈内无人 · 已暂停';
    const note=run.time<flashUntil?'击退 −2秒':online+'/2 已启用';
    return '接应 '+Math.ceil(arrival-timer)+'秒 · '+note
  }
  function connect(station){
    if(station!==pending()||!onDeck(squad.active)||!near(squad.active.pos,station.pos,reach))return;
    online++;
    n.events.emit('objective:done',{id:station.key,index:online,total:stations.length});
    say(station.name+'已启用 · 留在青圈内掩护');sync()
  }
  // Kills help, but never require spawns or substitute for a manual handoff.
  // Apply the credit in the mission tick so wave changes never occur inside
  // an enemy death callback. No credits carry across a gate.
  let credit=0;
  const offKill=n.events.on('enemy:killed',event=>{
    if(stage!=='hold'||n.game.state!=='playing'||!squad.members.some(onDeck)||
       boost+credit>=6||timer+credit+2>limit())return;
    const p=event?.pos||event?.enemy?.pos;
    if(p&&Math.hypot(p.x-dock.x,p.z-dock.z)<=36)credit+=2
  });
  function useStation(pos){
    const s=pending();
    if(s&&onDeck(squad.active)&&near(pos,s.pos,reach))
      return {key:s.key,text:s.task,duration:1.1,run:()=>connect(s)}
  }
  function update(dt){
    respond(dt);
    if(stage!=='hold')return;
    inside=squad.members.some(onDeck);
    if(!inside){credit=0;return}
    if(credit){boost+=credit;timer+=credit;credit=0;flashUntil=run.time+1.3}
    timer+=dt;
    if(timer<limit()-1e-6)return;
    timer=limit();
    if(pending())return;
    phase++;boost=0;
    if(phase===1){
      wave('hold2',['hound','gull','mech','wasp']);hud.warn('岸电稳定 · 点亮引航灯',3)
    }else if(phase===2){
      wave('hold3',['wasp','hound','gull']);hud.warn('航道已确认 · 掩护靠岸',3)
    }else{
      stage='escape';run.queue.length=0;hud.warn('接应船已靠岸 · 步行登船',4)
    }
  }
  const drive=fn=>()=>{fn();if(car.message)say(car.message)};
  function action(){
    const me=squad.active,pos=me.pos;
    if(me.seat>=0){
      const move=Math.abs(car.speed)>.12;
      // One immediate passenger stop, never a hold that turns into an exit
      // when the AI reaches its destination under the player's finger.
      if(n.input.touch&&move&&me.seat>0)
        return {key:'stop',text:'停车',run:drive(car.stop),alt:{text:'请求停车',run:drive(car.stop)}};
      const alt=me.seat===0?null:(car.destination||car.waiting)?
        {text:'请求停车',run:drive(car.stop)}:{text:'请队友开车',run:drive(car.ride)};
      return {key:'exit',text:move?'停车':'下车',run:drive(car.exit),alt}
    }
    if(delivered===1&&stage==='deliver'&&near(pos,dock,4)&&squad.cargo!==me.id&&
       !(squad.cargo==='car'&&near(car.pos,dock,5)))
      return {key:'abandon',text:'放弃支线并接应',duration:1.25,run:call};
    if(stage==='escape'&&near(pos,boat,n.level.extraction.radius||2.5))
      return {key:'leave',text:'确认登船',run:finish};
    const station=useStation(pos);
    if(station)return station;
    if(stage==='collect'&&near(pos,ground,2.4))return {key:'take',text:'提取'+label(),run:take};
    if(near(pos,dock,4)){
      const owner=squad.cargo;
      if(stage==='deliver'&&(owner===me.id||owner==='car'&&near(car.pos,dock,5)))
        return {key:'deliver',text:'交付'+label(),run:deliver};
      if(stage==='choice'||stage==='call')
        return {key:'call',text:'呼叫接应',duration:.85,run:call,
          alt:stage==='choice'?{text:'去取第二箱',run:second}:null};
    }
    if(car.canBoard()){
      let alt=squad.members.length>1?{key:'ride',text:'乘坐 · AI 驾驶',run:drive(car.ride)}:null;
      if(squad.cargo==='car'&&!near(car.pos,dock,5))
        alt={text:'取下货箱',run:()=>{setCargo(me.id);sync();say('已取下货箱，步行运往码头')}};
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
      const driver=squad.active.seat===0;
      if(n.input.device==='pad')return (driver?'A 制动':'乘坐中')+' · B 装填 · RT 开火   '+speed;
      if(n.input.touch)return (driver?'驾驶中':car.destination?'乘坐中':'已停靠')+'  '+speed;
      return (driver?'方向控制 · 空格制动':car.destination?'队友驾驶':'已停靠')+' · 鼠标瞄射   '+speed
    }
    if(stage==='choice'&&near(squad.active.pos,dock,4))return '呼叫后关闭支线';
    if(stage==='collect'&&delivered&&near(squad.active.pos,dock,5))return '离车可放弃支线';
    if(stage==='deliver'&&squad.cargo==='car'&&near(squad.active.pos,dock,4)&&!near(car.pos,dock,5))
      return '请把车停进交货区或取下货箱';
    return ''
  }
  function clear(){
    offKill();rim.dispose();hub.dispose();lens.dispose();casing.dispose();
    for(const station of stations)station.light.dispose();
    coldCase.dispose();root.removeFromParent();geo.dispose();marking.dispose();
    zone.geometry.dispose();zone.material.dispose();hud.setMarkers([])
  }
  return {get stage(){return stage},get delivered(){return delivered},get timer(){return timer},get online(){return online},
    target,title,action,hint,update,sync,clear,drop,markers,dock,patrol}
}
