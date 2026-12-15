function openBlackTide(n,prior){
 if(n.btRoom||n.studio?.active||n.game?.state!=="title")return;
 const T=ut,r=n.renderer,app=document.getElementById("app"),room=document.createElement("section");
 const arm=n.armory,items=arm.catalog,series=[3,4,0,1,2],shelf=series.flatMap(i=>items.filter(e=>e.line===i));
 const mobile=!!n.display?.phone;
 let draft=arm.state,changed=false,shown,selection=draft.ids[0],focusOnly=false,detail=false,preview=false,live=null,panX=0,panY=0;
 const rc8Glyphs=[
  "M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15M11 12H13",
  "M12 1V7M12 17V23M1 12H7M17 12H23M9 5A7.6 7.6 0 0 0 5 9M5 15A7.6 7.6 0 0 0 9 19M15 19A7.6 7.6 0 0 0 19 15M19 9A7.6 7.6 0 0 0 15 5",
  "M9 16A5.4 5.4 0 1 1 15 16M12 13V22M2 12H5M19 12H22M10 20H14",
  "M8 13L12 9L16 13M2 12H6M18 12H22M12 15V22M9 17H15M5 10V14M19 10V14",
  "M12 1V8M12 16V23M1 12H8M16 12H23M12 9A3 3 0 1 0 12.01 9M5 10V14M19 10V14M10 5H14M10 19H14",
  "M5 7V4H8M16 4H19V7M3 12H8M16 12H21M12 6V9M12 16V20M14 14Q19 14 20 20M11 12H13",
  "M6 5Q0 12 6 19M18 5Q24 12 18 19M6 12H9M15 12H18M12 15V20M9 5H15"
 ];
 const scopeButtons=()=>rc8Glyphs.map((path,i)=>btn('optic'+i,'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/><circle cx="12" cy="12" r=".75"/></svg><span>'+['原装','全息','变倍','综合','热像','火控','宽视'][i]+'</span>')).join('');
 
 const btn=(id,t,cl="")=>'<button type="button" class="'+cl+'" data-act="'+id+'">'+t+'</button>';
 const roleArrow=d=>'<svg aria-hidden="true" viewBox="0 0 18 18"><path d="'+d+'"/></svg>';
 const roleCards=slHeroRoster.map(({id,name})=>btn('role-'+id,
   '<b>'+id+'</b><span>'+name+'</span>'+roleArrow('M3 9l4 4 8-9'),'ah-role')).join('');
 const categories=[["all","全部类型"],["rifle","步枪与卡宾"],["pdw","冲锋枪"],["pistol","手枪"],["shotgun","霰弹枪"],["railgun","精确与磁轨"],["lmg","轻机枪"]];
 const metrics=[["damage","游戏伤害"],["rpm","射速"],["magSize","弹匣容量"],["stability","稳定性"]];
 room.id="rc6-room";room.tabIndex=-1;
 room.setAttribute("aria-label","枪械展厅与主角试装");room.setAttribute("role","dialog");room.setAttribute("aria-modal","true");
 room.innerHTML=`
  <header class="ah-top">
   <h2><b>SALTLINE</b>角色与枪械</h2><div class="ah-message" aria-live="polite"></div>
   ${btn("tune","参数与装备","ah-mobile")}${btn("solo","全屏展示")}${btn("save","保存配置","ah-primary")}${btn("back","返回")}
  </header>
  <section class="ah-stock">
    <div class="ah-pick"></div>
    <div id="sf-options" class="sf-options" role="listbox" hidden></div>
    <div class="ah-list"></div>
  </section>
  <section class="ah-center">
   <div class="ah-title"><div><b></b><strong></strong><small></small></div><em></em>
    <nav class="ah-display" aria-label="展示方式">
     ${btn("hero","主角试装")}${btn("single","单件展示")}
    </nav></div>
   <nav class="ah-opt" aria-label="更换瞄具">${scopeButtons()}</nav>
   <main aria-label="三维模型，拖动旋转，双指缩放"><i></i></main>
   <nav class="ah-angles" aria-label="主角视角与姿态" hidden>
    <div class="ah-unit" aria-hidden="true"><b></b><span></span></div>
    ${btn("front",'<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 9V5L10 2L16 5V9L13 15H7ZM5 7L10 9L15 7M3 18H17"/></svg>正面')}
    ${btn("sideHero",'<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 10V6L7 3H12L16 7V10L14 15H10L8 12H5ZM11 7L16 9M3 18H17"/><circle cx="8" cy="8" r="1.7"/></svg>侧面')}
    ${btn("rear",'<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 10V6L7 3H13L16 6V10L14 15H6ZM4 10H7L8 8H12L13 10H16M8 15V13H12V15M3 18H17"/></svg>背面')}
    ${btn("action",'<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 7V3H7M13 3H17V7M17 13V17H13M3 13V17H7M6 10H14M10 6V14"/></svg><span>战斗</span>姿态')}
    ${btn("reload",'<svg aria-hidden="true" viewBox="0 0 20 20"><path/></svg><b>换弹</b><span>演示</span>')}
    ${btn("gait",'<svg aria-hidden="true" viewBox="0 0 20 20"><path/></svg><span class="ah-stop">停止</span><b>步态</b><span class="ah-demo">演示</span>')}
   </nav>
   <nav class="ah-roster" aria-label="出战角色" hidden>
    <div class="ah-roster-head">
     <strong>出战角色</strong><span aria-live="polite"></span>
     ${btn("role-prev",roleArrow('M11 3 5 9l6 6'))}
     ${btn("role-next",roleArrow('M7 3l6 6-6 6'))}
    </div>
    ${roleCards}
   </nav>
   <div class="ah-tools">
    ${btn("prev","‹")
  }${btn("side","侧视")
  }${btn("spin","旋转")
  }${btn("sun","灯光")
  }${btn("minus","−")
  }<output>100%</output>${btn("plus","＋")
  }${btn("reset","复位")
  }${btn("glassView","瞄具特写")
  }${btn("live","开镜预览")
  }${btn("next","›")
  }
   </div>
  </section>
  <section class="ah-panel">
   <div class="ah-pick"><strong>参数与装备</strong>${btn("factory","本款复原")}${btn("tune","完成","ah-mobile")}</div>
   <div class="ah-sliders">
    ${metrics.map(([k,label])=>'<label><span>'+label+'</span><output data-value="'+k+'"></output><input aria-label="'+label+'" data-stat="'+k+'" type="range"></label>').join("")}
   </div>
   <div class="ah-note"></div>
   <div class="ah-capt">外观涂装</div>
   <div class="ah-paints">${rc6Finishes.map((v,i)=>btn("paint"+i,'<i></i>'+v)).join("")}</div>
   <div class="ah-capt">开局投掷物</div>
   <div class="ah-gear">${slOrbList.map((v,i)=>btn("gear"+i,'<i style="background:'+v.tint+'"></i>'+v.name)).join("")}</div>
   <div class="ah-kit"></div>
  </section>
  <footer class="ah-deck">
   <div><strong>出战配置</strong><small>点击槽位装入或互换</small></div>
   <nav class="ah-belt" aria-label="出战槽位"></nav>
   ${btn("undo","撤销更改")}
  </footer>
  <aside class="ah-unsaved" hidden><div><h3>保存本次配置？</h3><p>保存后，下次出战将使用这套装备。</p><div>${btn("cancel","继续编辑")}${btn("discard","放弃更改")}${btn("accept","保存并返回","ah-primary")}</div></div></aside>
 `;
 const $=q=>room.querySelector(q),all=q=>[...room.querySelectorAll(q)],actButton=id=>$('[data-act="'+id+'"]');
 for(let i=0;i<7;i++){const el=actButton('optic'+i);el.title=rc7Scopes[i];el.setAttribute("aria-label",rc7Scopes[i])}
 const pad=$('main'),pointers=new Map(),dialog=$('.ah-unsaved'),cap=$('.ah-message');
 room.classList.toggle('sf-touch',mobile);
 const studio=slFitting(room);
 const filters=slStockFilters($('.ah-stock'),shelf,categories,series,()=>{
   preview=detail=false;refresh()
 });
 const offRestore=n.events.on('render:restored',()=>{shadowKey='';dirty=true});
 const defaultYaw=-.48;
 for(const [id,txt] of Object.entries({minus:'缩小',plus:'放大',next:'下一款',prev:'上一款',sun:'切换灯光'}))actButton(id).setAttribute("aria-label",txt);
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,600);
 cam.position.z=260;
 const u={classicFinish:{value:false},theme:{value:0},skin:{value:0},viewScale:{value:1},lightVP:{value:new T.Matrix4()},lightNV:{value:new T.Matrix3()},softRange:{value:0},depthKey:{value:null}};
 u.crop={value:new T.Vector4()};
 const studyFS="uniform vec4 crop;\n"+BTGame.fMain.replace("void main(){","void main(){if(any(lessThan(gl_FragCoord.xy,crop.xy))||any(greaterThan(gl_FragCoord.xy,crop.zw)))discard;");
 const mat=new T.ShaderMaterial({vertexShader:BTGame.vMain,fragmentShader:studyFS,uniforms:u});
 const floor=new T.Vector4();
 const light=new T.ShaderMaterial({
    depthWrite:false,depthTest:false,uniforms:{
      heroFloor:{
        value:floor
      },center:{
        value:new T.Vector2(.5,.5)
      },ratio:{
        value:2
    },theme:u.theme,desktop:{value:!mobile}
    },vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:`
 varying vec2 v;
 uniform vec2 center;
 uniform float ratio, theme;
 uniform bool desktop;
 uniform vec4 heroFloor;
 void main(){
   vec2 p=v-center;p.x*=ratio;
   vec2 d=p*vec2(.68,1.1);
   float a=exp(-5.1*dot(d,d));
   vec3 accent=theme<.5?vec3(.282,.369,.436):theme<1.5?vec3(.49,.548,.587):vec3(.34,.30,.28);
   vec3 c=mix(vec3(.029,.054,.076),accent,a);
   c+=.032*exp(-pow(abs(d.y-.28)*5.,2.))*a;
   if(desktop){
     // Broad overhead light, cool edge fill and a dark floor.
     float shaft=p.x+.34*p.y;
     float overhead=smoothstep(-.36,.43,p.y);
     c*=mix(vec3(.54,.65,.73),vec3(.79,.91,.98),a);
     c+=vec3(.097,.13,.145)*overhead*exp(-6.*shaft*shaft);
     c+=vec3(.048,.037,.021)*overhead*exp(-42.*(shaft-.51)*(shaft-.51));
     c*=.86+.14*smoothstep(-.53,-.2,p.y);
   }
   vec2 floorPoint=p+vec2(0.,.18);
   floorPoint*=vec2(2.5,22.);
   if(heroFloor.z>0.){
     vec2 foot=(v-heroFloor.xy)*vec2(ratio,1.)/heroFloor.z;
     foot.y*=8.;
     float radius=length(foot);
     float ring=1.-smoothstep(.0,.028,abs(radius-1.));
     c*=1.-heroFloor.w*(.53*exp(-2.7*dot(foot,foot))+.09*exp(-.6*dot(foot,foot)));
     c+=heroFloor.w*ring*vec3(.058,.095,.105);
     if(desktop){
       float rim=1.-smoothstep(.0,.012,abs(radius-1.135));
       float reflection=exp(-12.*abs(foot.y))*(1.-smoothstep(.83,1.65,radius));
       c+=heroFloor.w*(rim*.65+reflection*.48)*vec3(.08,.17,.19);
     }
   }else c*=1.-.33*exp(-dot(floorPoint,floorPoint));
   c+=.013*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))-.5);
   gl_FragColor=vec4(c,1.);
 }`});
 const bg=new T.Mesh(new T.PlaneGeometry(2,2),light);bg.frustumCulled=false;bg.renderOrder=-99;scene.add(bg);
 const buffer=new T.Vector2(),canAA=(r.capabilities?.maxSamples||0)>=4&&n.quality?.name!=="low";
 let target;
 const present=new T.Mesh(bg.geometry,new T.ShaderMaterial({
   uniforms:{source:{value:null}},depthTest:false,depthWrite:false,
   vertexShader:"varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}",
   fragmentShader:"varying vec2 tc;uniform sampler2D source;void main(){gl_FragColor=texture2D(source,tc);}"
 }));
 present.frustumCulled=false;
 let model,zoom=1,yaw=0,pitch=0,dx=0,dy=0,spin=false,stamp=0,dirty=true,w=0,h=0,b,closed=false,timer=0;
 const clamp=(x,a,b)=>Math.min(b,Math.max(x,a));
 const spinRoot=new T.Group(),angleNav=$('.ah-angles'),roster=$('.ah-roster');
 spinRoot.visible=false;scene.add(spinRoot);
 let actor=null,trying=true,combat=0,poseCache=null,poseAt=-1e4,replay=null;
 const initialRole=slHeroSelected();
 let role=slHeroRoster.find(r=>r.id===initialRole)||slHeroRoster[0];
 for(const [side,label,key] of [['prev','上一位角色','Q'],['next','下一位角色','E']]){
   const arrow=actButton('role-'+side);
   arrow.setAttribute('aria-label',label);arrow.setAttribute('aria-keyshortcuts',key);
   arrow.title=label+' ('+key+')';
 }
 for(const {id,name} of slHeroRoster){
   const button=actButton('role-'+id);
   button.style.setProperty('--suit','rgb('+slSuitColors[id][0].map(k=>Math.round(60+k*195)).join(',')+')');
   button.setAttribute('aria-label',id+' '+name);
   button.title='选用 '+id+' '+name;
 }
 const replayButton=actButton('reload'),gaitButton=actButton('gait');
 const gaits=['行走','侧移','蹲行','冲刺'],clips=['walk','strafe','crouch','sprint'];
 const combatPose=()=>replay?1:combat;
 actButton('action').setAttribute('aria-label','战斗姿态');
 actButton('action').title='切换待命与战斗姿态';
 const onHero=()=>trying&&!preview&&!detail;
 const reduceMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
 // Playback owns its clock and never advances the equipment simulation.
 function reloadDuration(){
   const rig=Object.values(n.weapon?.rigs||{}).find(r=>r.rc6entry?.key===selection);
   const duration=rig?.reloadTime?.(false);
   return Number.isFinite(duration)&&duration>0?duration:actor.reloadDuration;
 }
 function setDemo(kind=null,soloClip=-1){
   if(replay?.original){
     if(onHero())({yaw,pitch,zoom,dx,dy}=replay.original);
     if(poseCache)Object.assign(poseCache,replay.original);
   }
   const gait=kind==='gait',reload=kind==='reload';
   replay=kind?{kind,start:null,soloClip}:null;
   if(reload)replay.duration=reloadDuration();
   const standard=!spin&&zoom===1&&!dx&&!dy&&yaw===defaultYaw&&pitch===.038;
   // Walk in a full-body view. Restore a previous close-up on stop, unless
   // the player has taken over the framing during playback.
   if(replay&&(standard||(gait&&!spin&&(zoom>1||dx||dy)))){
     replay.original={yaw,pitch,zoom,dx,dy};
     if(standard){yaw=gait?-.97:-.88;pitch=gait?.045:.084}
     if(gait){zoom=Math.min(1,zoom);dx=dy=0}
   }
   for(const [button,name,playing] of [[replayButton,'换弹',reload],[gaitButton,'步态',gait]]){
     press(button,playing);
     button.querySelector('path').setAttribute('d',playing?'M5 5H15V15H5Z':'M6 3L17 10L6 17Z');
     button.setAttribute('aria-label',(playing?'停止':'')+name+'演示');
   }
   replayButton.querySelector('b').textContent=reload?'停止':'换弹';
   replayButton.title=reload?'停止换弹演示':'循环播放换弹演示';
   gaitButton.querySelector('.ah-stop').hidden=!gait;
   gaitButton.querySelector('.ah-demo').hidden=gait;
   gaitButton.querySelector('b').textContent=gait?gaits[0]:'步态';
   studio.pose(soloClip>=0?clips[soloClip]:kind||(combat?'ready':'idle'));
   gaitButton.title=gait?'停止步态演示':'循环演示战术行走、侧移、蹲行和冲刺';
   dirty=true
 }
 function sampleGait(pose,elapsed){
   // Each clip spans whole strides. The feet meet the same phase on every
   // boundary, including the wrap from sprint to a tactical walk.
   const position=elapsed/3.25,clip=Math.floor(position),single=replay.soloClip>=0;
   const stage=single?replay.soloClip:clip%4,t=position-clip;
   const x=Math.min(1,t*6),fade=x*x*(3-2*x);
   const blend=i=>stage===i?(single&&clip?1:fade):!single&&clip&&(stage+3)%4===i?1-fade:0;
   const angle=blend(1)*Math.PI*.5;
   pose.walk=clip?1:fade;
   pose.run=blend(3);pose.crouch=blend(2);
   pose.strideX=Math.sin(angle);pose.strideZ=Math.cos(angle);
   pose.phase=t*(stage===2?6:stage===3?10:8)*Math.PI;
   if(replay.stage===stage)return;
   replay.stage=stage;
   gaitButton.querySelector('b').textContent=gaits[stage];
   gaitButton.style.setProperty('--stage',stage);
   gaitButton.title='停止步态演示 · '+gaits[stage]+' '+(stage+1)+'/4';
 }
 function fitHero(){
   const active=onHero();
   spinRoot.visible=active;model.visible=!preview&&!active;
   if(!active)return;
   if(!actor){
     actor=slHeroModel(T,false,u.crop,u.theme);
     actor.root.scale.setScalar(.1);actor.root.position.y=-41;
     spinRoot.add(actor.root)
   }
   actor.equip(model.geometry,entry(),mat);
   u.softRange.value=0
 }
 function markRole(){
   spinRoot.name=role.id+' / '+role.name;
   $('.ah-unit b').textContent=role.id;
   $('.ah-unit span').textContent=role.name;
   $('.ah-roster-head span').textContent=role.name;
   for(const {id} of slHeroRoster)press(actButton('role-'+id),id===role.id);
   pad.setAttribute('aria-label',role.id+' '+role.name+'试装，拖动旋转，双指缩放');
 }
 function chooseRole(value){
   if(!onHero()||!actor)return;
   const count=slHeroRoster.length;
   const delta=value==='prev'?-1:value==='next'?1:0;
   const next=delta?slHeroRoster[(slHeroRoster.indexOf(role)+delta+count)%count]:slHeroRoster.find(r=>r.id===value);
   if(!next||next===role)return;
   // Only commit a role after its model has loaded. The equipment draft
   // and the current animation, framing and orbit stay independent.
   actor.setRole(next.id);
   slHeroSelect(next.id);
   const homepage=document.querySelector('.m-title [data-f="title-role"]');
   if(homepage)homepage.textContent=next.name;
   role=next;markRole();dirty=true;
   status('已选用 '+role.id+' '+role.name+' · 下次出战生效')
 }
 function showMode(){
   const active=onHero();
   room.classList.toggle('sf-preview',preview||detail);
   if(!active&&replay)setDemo();
   press(actButton('hero'),active);
   press(actButton('single'),!trying&&!preview&&!detail);
   angleNav.hidden=roster.hidden=!active;
   room.classList.toggle("rc12-try",active);
   if(active)markRole();
   else pad.setAttribute('aria-label','单件模型，拖动旋转，双指缩放');
   actButton('side').hidden=active;
   if(detail&&trying)actButton('glassView').textContent='返回试装'
 }
 function viewAngle(id){
   if(replay&&(id==='action'||id==='default'))setDemo();
   if(replay)replay.original=null;
   spin=false;stamp=0;dx=dy=0;zoom=1;
   if(id==='action')combat=1-combatPose();
   if(id==='default')combat=0;
   yaw=id==='front'?0:id==='rear'?Math.PI:id==='sideHero'?-Math.PI/2:combat?-.96:defaultYaw;
   pitch=id==='front'||id==='rear'||id==='sideHero'?0:combat?.067:.038;
   update()
 }
 function enterMode(isHero){
   if(isHero===trying&&!detail&&!preview)return;
   trying=isHero;preview=detail=false;panX=panY=0;
   pointers.clear();cut="";anchor=null;syncOpt();home();status()
 }
 const entry=()=>rc6ByKey.get(selection);
 const opticFor=key=>draft.tune[key]?.optic??rc6ByKey.get(key)?.base.optic;
 const originalView=e=>e.line===0||e.group===6?e.group:0;
 const picture=key=>'<img alt="" draggable="false" src="'+rc6Icon(key,opticFor(key))+'">';
 const press=(el,v)=>el.setAttribute("aria-pressed",String(!!v));
 setDemo();
 function status(msg){
   changed=JSON.stringify(rc6Clean(draft))!==JSON.stringify(arm.state);
   room.classList.toggle("rc6-changed",changed);
   actButton("undo").disabled=!changed;
   actButton("save").textContent=changed?"保存配置":"已保存";
   studio.refresh(draft,entry(),shown,changed,role);
   actButton("save").disabled=!changed;
   clearTimeout(timer);
   cap.textContent=msg||(preview?"拖动查看港区 · 切换瞄具对比":changed?"更改尚未保存":"拖动旋转模型 · 双指或滚轮缩放");
   cap.classList.toggle("rc6-toast",!!msg);
   if(msg)timer=setTimeout(()=>status(),2050);
 }
 function update(){
   dx=clamp(dx,-.43*zoom,.43*zoom);dy=clamp(dy,-.43*zoom,.43*zoom);
   if(onHero()){
     poseCache={yaw,pitch,dx,dy,zoom,combat};
     for(const [id,a] of [['front',0],['sideHero',-Math.PI/2],['rear',Math.PI]])
       press(actButton(id),!spin&&Math.abs(pitch)<.001&&Math.cos(a-yaw)>.999999);
     press(actButton('action'),combatPose());
     if(!replay)studio.pose(combat?'ready':'idle')
   }
   $('.ah-tools output').textContent=Math.round(zoom*100)+'%';press(actButton('spin'),spin);dirty=true
 }
 // Object-space anchors keep the inspection centred through rotation and optic swaps.
 const probe=new T.Vector3(),bounds=new WeakMap();
 let cut="",anchor=null;
 function panelBounds(geo){
   if(bounds.has(geo))return bounds.get(geo);
   const P=geo.attributes.position,tag=geo.attributes.btPanel,box=new T.Box3();
   if(tag)for(let i=0;i<P.count;i++)if(tag.getX(i))box.expandByPoint(probe.fromBufferAttribute(P,i));
   if(box.isEmpty())box.copy(geo.boundingBox);
   bounds.set(geo,box);
   return box
 }
 function locate(){
   anchor=null;
   if(onHero()||detail||preview||!cut)return;
   const geo=model.geometry,e=entry(),f=e.group,isP=e.type==="pistol",legacy=e.line===2;
   const size=geo.boundingBox.getSize(new T.Vector3()),pt=new T.Vector3();
   const rail=cut==="rail",center=cut==="body",mag=cut==="mag";
   let width=rail?31:center?39:37,height=rail?14:center?19:17;
   if(mag){
     const box=panelBounds(geo),v=box.getSize(new T.Vector3());
     box.getCenter(pt);pt.y+=.022*v.y;
     width=Math.max(23,v.x*1.32,v.z*1.3);height=Math.max(15,v.y*1.24,v.z*1.2);
     if(e.key==="old4"){pt.y-=20;width=52;height=39}
     if(e.key==="old9"){pt.y-=4;height=27}
   }else if(f){
     const mid=f===6?458:409;
     const forward=(e.line===0?[0,653,658,654,696,678,755]:[0,660,670,701,730,683,738])[f]+(e.line===4?6:0);
     pt.set((center?mid:forward)*.12,(118-(rail?90:center?117:114))*.12,rail?0:1.6).sub(geo.userData.rc6Centre)
   }else{
     // Field of view varies for short and tall profiles in the archive.
     const o=geo.userData.rc6Centre;
     if(legacy){
       const ref={old4:[-12,15,23,14],old9:[-11,7,17,6.6],old12:[-11,1,12,.32],old40:[-12,.8,rail?5:19,rail?2.55:.4]}[e.key];
       pt.set(ref[center?0:2],ref[center?1:3]+(rail?size.y*.07:0),0);
       if(o)pt.sub(o);
     }else{
       const ref={bt9:[39,65,0],bt4:[36,73,3],bt12:[39,67,-1.4],bt40:[36,rail?55:64,0],bt86:[38,71,-1.55]}[e.key];
       pt.set(ref[center?0:1],ref[2]+(rail?size.z*.46:0),0);
       if(o)pt.sub(o);
     }
     if(isP){width*=1.36;height*=1.83}
   }
   anchor={pt,width,height}
 }
 function inspect(id){
   if(onHero())enterMode(false);
   if(id==="side"||id==="all"||!id){home(id==="side");return}
   if(detail||preview||!["rail","fore","body","mag"].includes(id))return;
   cut=id;studio.closeup(id);
   spin=false;stamp=0;dx=dy=0;zoom=1;
   const mode={rail:[-.81,.64],fore:[-.45,.27],body:[.29,.19],mag:[-.39,-.18]}[id];
   yaw=mode[0];pitch=mode[1];locate();update()
 }

 // One cached object-space depth pass, refreshed only for a new mesh or its reverse.
 let atlas=null,caster,depthCam,shadowKey="",localProjection=new T.Matrix4(),inv=new T.Matrix4();
 function shade(){
   if(n.quality?.name==="low"||preview||detail||!T.DepthTexture||r.capabilities?.maxTextureSize<1536){u.softRange.value=0;return}
   const side=Math.cos(yaw)*Math.cos(pitch)>=0?1:-1,geo=model.geometry;
   const key=geo.id+"."+side;
   if(!atlas){
     const d=new T.DepthTexture(1536,1536,T.UnsignedIntType);
     d.minFilter=d.magFilter=T.NearestFilter;
     atlas=new T.WebGLRenderTarget(1536,1536,{depthTexture:d,depthBuffer:true,stencilBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});
     depthCam=new T.OrthographicCamera(-1,1,1,-1,.5,240.5);
     caster=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false}));
     u.depthKey.value=d
   }
   const span=geo.boundingBox.getSize(probe).length()*1.03;
   if(shadowKey!==key){
     caster.geometry=geo;
     depthCam.position.set(-.4,.88,.69*side).normalize().multiplyScalar(120.5);
     depthCam.lookAt(0,0,0);
     Object.assign(depthCam,{left:-span/2,right:span/2,top:span/2,bottom:-span/2});
     depthCam.updateProjectionMatrix();depthCam.updateMatrixWorld(true);
     localProjection.multiplyMatrices(depthCam.projectionMatrix,depthCam.matrixWorldInverse);
     r.setRenderTarget(atlas);r.clear();r.render(caster,depthCam);
     shadowKey=key
   }
   model.updateMatrixWorld(true);
   inv.copy(model.matrixWorld).invert();
   u.lightVP.value.multiplyMatrices(localProjection,inv);
   u.lightNV.value.getNormalMatrix(inv.premultiply(depthCam.matrixWorldInverse));
   u.softRange.value=span
 }

 function home(side=false,reset=false){
   studio.closeup(side?"side":"");cut="";anchor=null;spin=false;stamp=0;dx=dy=0;
   if(onHero()){
     if(side)return viewAngle('sideHero');
     if(!poseCache||reset)return viewAngle('default');
     ({yaw,pitch,dx,dy,zoom,combat}=poseCache);update();return
   }
   yaw=side?0:detail?-.63:-.308;pitch=side?0:detail?.23:.148;zoom=1;update()}
 function filterList(){
   shown=filters.list();
   centerList=!mobile;
   for(const a of ["prev","next","solo"])actButton(a).disabled=!shown.length&&!focusOnly;
   $('.ah-list').innerHTML=shown.map(e=>'<button type="button" data-art="'+e.key+'" aria-label="'+e.code+' '+e.name+' '+e.kind+'">'+picture(e.key)+'<span><b>'+e.code+'</b><small>'+e.name+'</small></span><em></em></button>').join("")||
     '<p>当前系列暂无此类型。</p>'+btn('clear','显示全部');
 }
 function mark(){
   for(const el of all('[data-art]')){
     const j=draft.ids.indexOf(el.dataset.art);press(el,el.dataset.art===selection);
     el.querySelector("em").textContent=j>=0?(j+1):"";
   }
   const e=entry(),pos=draft.ids.indexOf(selection);
   const choice=opticFor(selection),lens=rc7Scopes[choice];
   for(let a=0;a<7;a++)press(actButton('optic'+a),a===choice);
   actButton('glassView').textContent=detail?'返回整枪':'瞄具特写';
   actButton('glassView').disabled=!choice&&!originalView(e);
   actButton('glassView').title=(choice||originalView(e))?'独立旋转当前瞄具':'选择 OS 系列后可单独查看';
   press(actButton('glassView'),detail);
   actButton('live').textContent=preview?'退出预览':'开镜预览';
   press(actButton('live'),preview);
   room.classList.toggle("rc8-live",preview);showMode();
   $('.ah-title b').textContent=detail?(choice?"OS-0"+choice:e.code):e.code;
   $('.ah-title strong').textContent=detail?lens:e.name;
   $('.ah-title small').textContent=detail?e.code+" · "+e.name:rc6Lines[e.line]+"  /  "+e.kind;
   $('.ah-title em').textContent=(choice?"OS-0"+choice+" · "+lens:"原装瞄具")+(pos>=0?"   /   槽位 "+(pos+1):"");
   $('.ah-title em').classList.toggle('worn',pos>=0);
   for(const k of ['prev','next']){
    const a=actButton(k),dir=k==='prev'?'上一':'下一';
    a.setAttribute('aria-label',dir+(detail||preview?'个瞄具':'款模型'));
    a.title=a.getAttribute('aria-label')||dir
   }
   if(!studio.picking)studio.belt(draft.ids,selection,picture);
   studio.refresh(draft,e,shown,changed,role);
   gear()
 }
 function gear(){
   const j=Math.max(0,slOrbList.findIndex(o=>o.id===draft.gear));
   for(let k=0;k<5;k++)press(actButton('gear'+k),k===j);
   $('.ah-kit').textContent=slOrbList[j].hint+(rc7Bonus(draft.ids)?" · 装备加成 +1":" · 开局优先选中")
 }
 function sliders(){
    const e=entry(),param=rc6Tune(e,draft.tune[selection]),bounds=rc6Bounds(e);
    for(const [key] of metrics){
      const input=$('input[data-stat="'+key+'"]'),[lo,hi]=bounds[key];
      input.min=lo;input.max=hi;input.step=1;input.value=param[key];
      readout(input)
    }
    for(let i=0;i<rc6Finishes.length;i++)press(actButton('paint'+i),param.finish===i);
    u.skin.value=detail?0:param.finish;
    $('.ah-note').textContent=e.group===5?"相位榴弹 ×3 · " + (n.input?.touch?"点「榴弹」":n.input?.device==="pad"?"按 LB":"按 H") + "施放，补给箱补满。":e.type==="shotgun"?"伤害按单枚计算，每次发出 8 枚。":e.type==="pistol"?"备弹不限 · 每款参数单独保存。":"每款参数单独保存，调整后可带入关卡。";
    dirty=true
 }
 function readout(input){
   const id=input.dataset.stat;
   $('output[data-value="'+id+'"]').textContent=input.value+(id==='stability'?'%':'');
   const row=input.closest('.sf-stat');
   row.classList.toggle('is-adjusted',+input.value!==rc6Tune(entry(),arm.state.tune[selection])[id]);
   row.querySelector('[data-delta="-1"]').disabled=+input.value<=+input.min;
   row.querySelector('[data-delta="1"]').disabled=+input.value>=+input.max;
   row.style.setProperty('--fill',(100*(+input.value-input.min)/(input.max-input.min))+'%')
 }
 function edit(k,v){
   const e=entry();draft.tune[e.key]={...rc6Tune(e,draft.tune[e.key]),[k]:v};status()
 }
 let centerList=false;
 function choose(arg){
   const item=typeof arg==="number"?items[arg]:rc6ByKey.get(arg);
   if(!item)return;
   const keep=cut;selection=item.key;
   if(!opticFor(selection)&&!originalView(item))detail=false;
   showAsset();
   if(replay?.kind==='reload'){replay.start=null;replay.duration=reloadDuration()}
   if(!shown.some(e=>e.key===selection)){
     filters.reset();filterList()
   }
   pointers.clear();home();if(keep)inspect(keep);mark();sliders();
   const visible=$('[data-art="'+selection+'"]');
   const list=$('.ah-list');
   if(visible&&centerList&&list.clientHeight&&visible.offsetHeight){
     const rows=Math.floor(list.clientHeight/visible.offsetHeight);
     const current=shown.indexOf(item);
     const top=list.children[Math.max(0,current-Math.floor(rows/2))];
     list.scrollTop=top.offsetTop-list.firstElementChild.offsetTop;
     centerList=false
   }
   else if(visible&&list.firstElementChild===visible)list.scrollTop=0;
   else visible?.scrollIntoView?.({block:'nearest',inline:'nearest'})
 }
 function showAsset(){
   const item=entry(),mode=opticFor(selection);
   if(detail&&!mode&&!originalView(item))detail=false;
   const geo=detail?BTGame.rc7Look(mode,mode?0:originalView(item)):rc6GeoFor(selection,mode);
   if(model)model.geometry=geo;
   else{model=new T.Mesh(geo,mat);scene.add(model)}
   if(!geo.boundingBox)geo.computeBoundingBox();locate();fitHero();
   u.classicFinish.value=!detail&&item.line===2;
   u.viewScale.value=detail?2.12:item.type==="pistol"?1.68:1;
   dirty=true
 }
 function syncOpt(){
   showAsset();mark();sliders();
   const row=$('[data-art="'+selection+'"] img');
   if(row)row.src=rc6Icon(selection,opticFor(selection))
 }
 function advance(d){
   if(detail||preview){
     const i=opticFor(selection);
     return act('optic'+(detail&&!originalView(entry())?1+(i-1+d+6)%6:(i+d+7)%7))
   }
   const cycle=shown;
   if(!cycle.length)return;
   const i=cycle.indexOf(entry());choose(cycle[(i+d+cycle.length)%cycle.length].key)
 }
 function refresh(){
   filterList();
   if(shown.length)choose(shown.includes(entry())?selection:shown[0].key);
   else mark()
 }
 function assign(i){
   if(i<0||i>4)return;
   const prev=draft.ids.indexOf(selection);
   if(i===prev){status("已在槽位 "+(i+1));return}
   if(prev>=0)draft.ids[prev]=draft.ids[i];
   draft.ids[i]=selection;
   mark();status(prev>=0?"已互换槽位 "+(prev+1)+" 与 "+(i+1):entry().name+" 已装入槽位 "+(i+1))
 }
 function save(){
   try{
    if(!arm.apply(draft)){status("请返回标题页后保存");return false}
    draft=arm.state;mark();sliders();
    status(arm.stored?"已保存 · 下次出战生效":"本次已生效，浏览器禁止本地保存");
    return true
   }catch(error){console.error('[armory] apply failed',error);status("配置未生效，请重试");return false}
 }
 function solo(enable){
   if(enable===focusOnly)return;
   focusOnly=enable;pointers.clear();
   studio.stage(enable?'portrait':studio.source);
   if(studio.picking)revealSelected=true;
   if(mobile)n.display.setPortrait(enable&&onHero());
   // Keep an active animation, the selected detail and the unsaved loadout.
   if(onHero()&&!replay){zoom=1;dx=dy=0;update()}
   else if(!onHero()){zoom=1;dx=dy=0}
   status();dirty=true
 }
 // Edits stay in the draft until the destination is confirmed.
 function pickSlot(i){
   if(i<0||i>=5||focusOnly)return;
   setDemo();pointers.clear();
   draft=arm.state;studio.stage('pick',i);filters.reset();
   trying=false;preview=detail=false;cut='';anchor=null;poseCache=null;
   filterList();choose(draft.ids[i]);status();
   if(!mobile)$('[data-art][aria-pressed=true]')?.focus({preventScroll:true})
 }
 function endPick(commit){
   const i=studio.slot;
   if(commit){
     if(!shown.includes(entry()))return;
     const old=draft.ids.slice();
     if(old[i]!==selection)assign(i);
     if(!save()){draft.ids=old;mark();return}
   }
   draft=arm.state;studio.stage('fit');setDemo();
   trying=true;preview=detail=false;poseCache=null;cut='';anchor=null;
   filters.reset();filterList();
   choose(draft.ids[i]);status(commit?(arm.stored?'已保存 · '+entry().name+' 已装备':'本次已装备，浏览器未能保存'):null);
   if(!mobile)$('[data-slot="'+i+'"]')?.focus({preventScroll:true})
 }
 function adjust(f,x=0,y=0){
   if(replay)replay.original=null;
   const old=zoom;zoom=clamp(old*f,.6,4);
   dx=x+(dx-x)*zoom/old;dy=y+(dy-y)*zoom/old;update()
 }
 function act(id){
   if(filters.open){filters.close();if(id==='back')return}
   if(['views','motions','details','shortcuts'].includes(id)){
     studio.menu(studio.more===id?'':id);return
   }
   if(id==='back'&&studio.more)return studio.menu();
   if(!['minus','plus','sun'].includes(id))studio.menu();
   if(id==='change-current')return pickSlot(draft.ids.indexOf(selection));
   if(id==='equip'&&studio.picking)return endPick(true);
   if(id==='back'&&focusOnly)return solo(false);
   if(id==='hide-panel'||id==='back'&&studio.tab>=0||/^page[0-2]$/.test(id)){
     const target=id.startsWith('page')?+id.slice(-1):-1;
     const next=target===studio.tab?-1:target;
     if(next!==2&&(preview||detail))enterMode(trying);
     studio.page(next);dirty=true;return
   }
   if(id==='cancel-pick'||id==='back'&&studio.picking)return endPick(false);
   if(!studio.picking&&['glassView','single','live','tune'].includes(id))return;
   if(id.startsWith('role-')&&focusOnly&&!onHero())return advance(id==='role-prev'?-1:1);
   if(id.startsWith('motion-')&&onHero()){
     const move=id.slice(7),clip=clips.indexOf(move);
     if(move==='idle'||move==='ready'){
       setDemo();combat=move==='ready'?1:0;zoom=1;dx=dy=0;return update()
     }
     if(clip>=0)setDemo('gait',clip);
     else setDemo(move);
     return update()
   }
   if(id==='hero'||id==='single')return enterMode(id==='hero');
   if(id.startsWith('role-'))return chooseRole(id.slice(5));
   if((id==='reload'||id==='gait')&&onHero()){setDemo(replay?.kind===id?null:id);return update()}
   if(id==='front'||id==='rear'||id==='action'||id==='sideHero'||(id==='side'&&onHero())){
     if(!onHero())enterMode(true);
     return viewAngle(id==='side'?'sideHero':id)
   }
   if(id.startsWith("view-"))return inspect(id.slice(5));
   if(id==='back'){
     if(preview)return act('live');
     if(detail)return act("glassView");
     if(cut)return home();
     if(changed){dialog.hidden=false;actButton('accept').focus();return}
     return close()
   }
   if(id==='cancel'){dialog.hidden=true;actButton('back').focus();return}
   if(id==='discard')return close();
   if(id==='accept'){dialog.hidden=true;if(save())close();return}
   if(id==='save'){save();return}
   if(id==='live'){
     detail=false;preview=!preview;panX=panY=0;syncOpt();home();status();return
   }
   if(id==='glassView'&&(opticFor(selection)||originalView(entry()))){
     preview=false;detail=!detail;syncOpt();home();status();return
   }
   if(/^optic[0-6]$/.test(id)){
     const mode=+id.slice(-1);
     if(mode===opticFor(selection))return;
     const leave=detail&&!mode&&!originalView(entry());
     edit('optic',mode);
     if(leave)detail=false;
     syncOpt();if(leave)home();return
   }
   if(id==='undo'){draft=arm.state;filterList();syncOpt();status("已撤销本次更改");return}
   if(id==='tune'){room.classList.toggle('rc6-open');dirty=true;return}
   if(id==='solo')return solo(!focusOnly);
   if(id==='spin'&&preview)return;
   if(id==='spin'){if(replay)replay.original=null;spin=!spin;stamp=0;update();return}
   if(id==='side'||id==='reset'){panX=panY=0;return home(id==='side',true)}
   if(id==='plus'||id==='minus')return adjust(id==='plus'?1.23:1/1.23);
   if(id==='prev'||id==='next')return advance(id==='prev'?-1:1);
   if(id==='sun'){u.theme.value=(u.theme.value+1)%3;actButton(id).textContent=['灯光','白昼','夜港'][u.theme.value];dirty=true;return}
   if(id==='factory'){delete draft.tune[selection];detail=false;syncOpt();home();status("已恢复本款参数与外观");return}
   if(id==='clear'||id==='clear-filters'){
     filters.reset();preview=detail=false;refresh();
     $('[data-filter=type]').focus({preventScroll:true});return
   }
   if(id.startsWith('paint')){edit('finish',+id.slice(5));sliders();return}
   if(id.startsWith('gear')){const i=+id.slice(4);draft.gear=i?slOrbList[i].id:"auto";gear();status();return}
 }
 // Arrow navigation stays in the active list. Tab skips its other rows.
 function listKey(e){
   const key=e.code,target=e.target;
   if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(key))return false;
   const group=target.closest?.('.ah-list,.ah-roster,.ah-belt,.sf-extra,.sf-tabs');
   if(!group)return false;
   const buttons=[...group.querySelectorAll('button:enabled')].filter(b=>b.offsetParent!==null);
   const i=buttons.indexOf(target);
   if(i<0)return false;
   const step=group.classList.contains('sf-extra')&&['ArrowUp','ArrowDown'].includes(key)?2:1;
   const next=key==='Home'?0:key==='End'?buttons.length-1:
     clamp(i+(['ArrowDown','ArrowRight'].includes(key)?step:-step),0,buttons.length-1);
   e.preventDefault();
   const item=buttons[next];
   item.focus({preventScroll:true});item.scrollIntoView({block:'nearest',inline:'nearest'});
   if(next!==i&&(item.dataset.art||item.classList.contains('ah-role')))item.click();
   return true
 }
 function key(e){
   if(e.metaKey||e.ctrlKey||e.altKey)return;
   const k=e.code;e.stopImmediatePropagation();
   if(filters.key(e))return;
   if(!mobile&&dialog.hidden&&listKey(e))return;
   if(e.target.dataset?.filter&&(k==='ArrowUp'||k==='ArrowDown')){
     e.preventDefault();studio.menu();filters.click(e.target);return
   }
   if(k==="Escape"){e.preventDefault();if(e.repeat)return;if(!dialog.hidden)act('cancel');else if(room.classList.contains('rc6-open'))act('tune');else act('back');return}
   if(k==="Tab"){
     const list=[...(dialog.hidden?room:dialog).querySelectorAll("button,input")].filter(x=>{
       if(x.disabled||x.tabIndex<0||x.offsetParent===null||getComputedStyle(x).visibility==='hidden')return false;
       const group=x.closest('.ah-list,.ah-roster,.ah-belt');
       if(!group||mobile)return true;
       return group.contains(document.activeElement)?x===document.activeElement:x.getAttribute('aria-pressed')==='true'
     });
     const at=list.indexOf(document.activeElement);
     if(list.length){e.preventDefault();list[(at<0?(e.shiftKey?list.length-1:0):at+(e.shiftKey?-1:1)+list.length)%list.length].focus()}
     return
   }
   if(!dialog.hidden||e.target.tagName==="INPUT"||e.target.tagName==="BUTTON"&&["Enter","NumpadEnter","Space"].includes(k)){
     if(e.repeat&&e.target.tagName==='BUTTON'&&!e.target.dataset.delta)e.preventDefault();
     return
   }
   if(e.repeat&&['KeyF','KeyV','KeyR'].includes(k))return;
   e.preventDefault();
   if(k==='KeyQ'||k==='KeyE'){if(onHero()&&!e.repeat)chooseRole(k==='KeyQ'?'prev':'next')}
   else if(k==='KeyV')act('live');
   else if(k==='Equal'||k==='NumpadAdd')act('plus');
   else if(k==='Minus'||k==='NumpadSubtract')act('minus');
   else if(k==='Space')act('spin');
   else if(k==='KeyR')act('reset');
   else if(k==='KeyF')act('solo');
   else if(k==='ArrowLeft'||k==='ArrowRight'){
     if(!studio.picking&&onHero())chooseRole(k==='ArrowLeft'?'prev':'next');
     else advance(k==="ArrowLeft"?-1:1)
   }
   else if(!focusOnly&&/^Digit[1-5]$/.test(k)&&!studio.picking)pickSlot(+k.slice(-1)-1)
 }
 function close(){
   if(closed)return;closed=true;clearTimeout(timer);
   stopStep();offRestore();
   replay=null;
   if(mobile&&focusOnly)n.display.setPortrait(false);
   n.btRoom=null;n.rc6Last=selection;window.removeEventListener('keydown',key,true);window.removeEventListener('resize',update);
   pointers.clear();app.classList.remove('bt-open');room.remove();
   actor?.dispose();
    actor=null;
    atlas?.dispose();
    caster?.material.dispose();
    live?.dispose();
    target?.dispose();
    present.material.dispose();
    bg.geometry.dispose();
    light.dispose();
    mat.dispose();
    scene.clear();
   prior?.focus?.({preventScroll:true})
 }
 let revealSelected=false;
 function frame(now){
   if(closed)return;
   if(n.game?.state!=='title')return close();
   if(spin){yaw+=stamp?Math.min(.06,(now-stamp)*.001)*.51:0;stamp=now;dirty=true}
   const active=onHero();
   if(active){
     if(spin&&poseCache)poseCache.yaw=yaw;
     if((replay||!reduceMotion?.matches)&&!document.hidden&&now-poseAt>=1000/30-.2)dirty=true
   }
   const W=app.clientWidth||innerWidth,H=app.clientHeight||innerHeight;
   if(studio.picking&&(revealSelected||w!==W||h!==H)){
     $('[data-art="'+selection+'"]')?.scrollIntoView({block:'nearest',inline:'nearest'});
     revealSelected=false
   }
   if(!dirty&&w===W&&h===H)return;dirty=false;w=W;h=H;
   b=pad.getBoundingClientRect();
   const size=model.geometry.boundingBox.getSize(new T.Vector3());
   const viewWidth=Math.max(1,b.width);
   const stance=combatPose();
   // Leave more room for the changing silhouette in narrow portrait views.
   const vertical=focusOnly&&b.height>b.width;
   const side=Math.sin(yaw),reach=Math.abs(side);
   const longModel=['railgun','lmg'].includes(entry().type);
   const range=stance?41+reach*(longModel?27:19):38+Math.max(0,Math.cos(yaw)*side)*8;
   const fullBody=Math.max((focusOnly?85:87)/Math.max(1,b.height),
     (vertical?range:stance?70:44)/viewWidth);
   if(active&&replay?.kind==='reload'&&replay.original){
     // Keep a 60-unit window for the entire arm sweep on compact screens.
     // In the automatic three-quarter view the midpoint sits left of the spine.
     const focus=clamp(fullBody*viewWidth/60,1,1.67);
     const offset=vertical?0:10*focus/(fullBody*Math.max(1,b.width));
     if(zoom!==focus||dx!==offset){zoom=focus;dx=offset;dy=.457*(zoom-1);update()}
   }
   const unit=active?fullBody/zoom:anchor?Math.max(anchor.width/Math.max(b.width,1),anchor.height/Math.max(b.height,1))/zoom:Math.max((detail?Math.hypot(size.x,size.z)*1.29:size.x*1.105)/Math.max(1,b.width),(detail?Math.hypot(size.y,size.z)*1.39:size.y*1.21)/Math.max(1,b.height))/zoom;
   if(active){
     const pose={combat:stance,time:reduceMotion?.matches?0:now*.001,reload:0,reloadWeight:1};
     if(replay){
       replay.start??=now;
       const elapsed=Math.max(0,now-replay.start)*.001;
       if(replay.kind==='gait')sampleGait(pose,elapsed);
       else pose.reload=clamp((elapsed%(replay.duration+.6))/replay.duration,0,1)
     }
     poseAt=now;actor.pose(pose);
     spinRoot.rotation.set(pitch,yaw,0,'XYZ');
   }else model.rotation.set(pitch,yaw,0,'ZYX');
   if(anchor)probe.copy(anchor.pt).applyEuler(model.rotation);else probe.set(0,0,0);
   const shift=active&&vertical?(stance?-(longModel?10:7.7)*side:1.45*Math.cos(yaw))/unit:0;
   const x=b.left+b.width*(.5+dx)+shift-probe.x/unit,y=b.top+b.height*(.5+dy)+probe.y/unit;
   Object.assign(cam,{left:-x*unit,right:(w-x)*unit,top:y*unit,bottom:(y-h)*unit});cam.updateProjectionMatrix();
   light.uniforms.center.value.set((b.left+b.width*.5)/w,1-(b.top+b.height*.5)/h);
   light.uniforms.ratio.value=w/h;
   if(active)floor.set(x/w,1-(y+41*Math.cos(pitch)/unit)/h,24/unit/h,Math.max(0,1-2.7*Math.abs(pitch)));
   else floor.z=0;

   const old=r.getRenderTarget();
   try{
     const px=r.getDrawingBufferSize(buffer),q=px.x*px.y;
     const smooth=canAA && q>0 && q<=2460000;
     if(smooth){
       if(!target){
         target=new T.WebGLRenderTarget(px.x,px.y,{depthBuffer:true,stencilBuffer:false,samples:4});
         present.material.uniforms.source.value=target.texture;
       }else if(target.width!==px.x||target.height!==px.y)target.setSize(px.x,px.y)
     }
     u.crop.value.set(b.left*px.x/w,(h-b.top-b.height)*px.y/h,(b.left+b.width)*px.x/w,(h-b.top)*px.y/h);
     if(!active){model.visible=!preview;shade()}
     r.setRenderTarget(smooth?target:null);r.clear();r.render(scene,cam);
     if(preview){
       if(!live)live=BTGame.rc8Live();
       live.apply(entry(),opticFor(selection),u.skin.value);
       live.render(r,b,w,h,panX,panY,u.theme.value)
     }
     if(smooth){r.setRenderTarget(null);r.clear();r.render(present,cam)}
   }finally{if(old)r.setRenderTarget(old)}
 }
 // A swipe never changes a parameter. A deliberate hold repeats slowly at
 // first, then accelerates on larger ranges. Stop on gesture loss.
 let stepTimer,repeatDone=false,stepPointer=null;
 function stepStat(button,step=1){
   const input=button.closest('.sf-stat').querySelector('input');
   const value=clamp(+input.value+step*Number(button.dataset.delta),+input.min,+input.max);
   if(+input.value===value)return;
   input.value=value;edit(input.dataset.stat,value);readout(input)
 }
 function stopStep(){
   clearTimeout(stepTimer);stepPointer=null
 }
 room.addEventListener('pointerdown',e=>{
   stopStep();repeatDone=false;
   const target=e.target.closest('button[data-delta]');
   if(!target||target.disabled||!e.isPrimary||e.button!==0)return;
   stepPointer={id:e.pointerId,x:e.clientX,y:e.clientY};
   target.setPointerCapture(e.pointerId);
   let count=0;
   const repeat=()=>{
     if(target.disabled||closed||document.hidden||!target.offsetWidth)return stopStep();
     repeatDone=true;count++;
     stepStat(target,count>10&&target.closest('.sf-stat').querySelector('[data-stat=rpm]')?10:1);
     stepTimer=setTimeout(repeat,count>5?85:140)
   };
   stepTimer=setTimeout(repeat,480)
 });
 room.addEventListener('pointermove',e=>{
   const p=stepPointer;
   if(p&&p.id===e.pointerId&&Math.hypot(p.x-e.clientX,p.y-e.clientY)>8){repeatDone=true;stopStep()}
 });
 for(const event of ['pointercancel','lostpointercapture','pointerup'])room.addEventListener(event,stopStep);
 room.addEventListener('click',e=>{
   const t=e.target.closest("button");
   if(!t){filters.close();return}
   if(t.disabled||(!dialog.hidden&&!dialog.contains(t)))return;
   if(t.dataset.filter||t.dataset.choice!==undefined){studio.menu();filters.click(t);return}
   if(filters.open)filters.close();
   if(t.dataset.art){
     studio.menu();detail=false;preview=false;choose(t.dataset.art);
     return
   }
   if(t.dataset.slot!=null)return pickSlot(+t.dataset.slot);
   if(t.dataset.delta){if(!repeatDone||e.detail===0)stepStat(t);repeatDone=false;return}
   if(t.dataset.act)act(t.dataset.act)
 });
 room.addEventListener('input',e=>{if(e.target.dataset.stat){edit(e.target.dataset.stat,+e.target.value);readout(e.target)}});
 pad.oncontextmenu=e=>e.preventDefault();
 pad.ondblclick=()=>act('reset');
 pad.onpointerdown=e=>{
   if(filters.open){filters.close();return}
   if(studio.more){studio.menu();return}
   if(pointers.size>=2)return;
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button!==0||e.shiftKey});pad.setPointerCapture(e.pointerId);
   spin=false;update();
 };
 pad.onpointermove=e=>{
   const p=pointers.get(e.pointerId);if(!p||!b)return;
   if(replay)replay.original=null;
   const x=e.clientX-p.x,y=e.clientY-p.y;
   const q=[...pointers.values()].find(a=>a!==p);
   if(preview){
     const k=rc8AngleFor(opticFor(selection),entry().type)/52;
     panX=clamp(panX-x*k/b.height,-.88,.88);panY=clamp(panY+y*k/b.height,-.23,.23)
   }else if(q){
     const d=Math.hypot(q.x-p.x,q.y-p.y);
     if(d>6)adjust(Math.hypot(q.x-e.clientX,q.y-e.clientY)/d,((q.x+p.x)/2-b.left)/b.width-.5,((q.y+p.y)/2-b.top)/b.height-.5);
     dx+=x/(2*b.width);dy+=y/(2*b.height);
   }else if(p.pan||e.shiftKey){dx+=x/b.width;dy+=y/b.height}
   else{yaw+=x*.009;pitch=onHero()?clamp(pitch+y*.008,-.84,.84):pitch+y*.009}
   p.x=e.clientX;p.y=e.clientY;update()
 };
 pad.onpointercancel=pad.onpointerup=pad.onlostpointercapture=e=>pointers.delete(e.pointerId);
 pad.addEventListener('wheel',e=>{
   if(e.ctrlKey||e.metaKey)return;
   e.preventDefault();e.stopPropagation();
   if(!b||preview||filters.open)return;
   const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?b.height:1);
   adjust(Math.exp(clamp(-delta*.0015,-.3,.3)),(e.clientX-b.left)/b.width-.5,(e.clientY-b.top)/b.height-.5)
 },{passive:false});
 n.btRoom={frame,close,choose,assign,save,act,get hero(){return actor},get tryOn(){return onHero()},get index(){return items.indexOf(entry())},get draft(){return rc6Clean(draft)}};
 try{
   app.appendChild(room);app.classList.add('bt-open');n.input?.setGameplay?.(false);
   window.addEventListener('keydown',key,true);window.addEventListener('resize',update);
   room.focus({preventScroll:true});filterList();choose(selection);status();frame(performance.now())
 }catch(e){close();throw e}
}

