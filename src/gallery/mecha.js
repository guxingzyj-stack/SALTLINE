const slEnemyGuideTitle='敌方图鉴';
function SlStudio(n){
 const T=ut,app=document.getElementById('app'),room=document.createElement('section');
 room.id='ig-room';room.hidden=true;room.tabIndex=-1;
 room.setAttribute('role','dialog');room.setAttribute('aria-label',slEnemyGuideTitle);room.setAttribute('aria-modal','true');
 const roster=['all',...slKeys], views={front:0,side:Math.PI/2,rear:Math.PI,overhead:0,angle:0};
 const makeRow=items=>items.map(([id,txt,label])=>'<button type="button" data-ig="'+id+'"'+(label?' aria-label="'+label+'"':'')+'>'+txt+'</button>').join('');
 const cells=slKeys.map((id,i)=>'<button type="button" data-ig="'+id+'" aria-label="'+slUnits[id].name+'" title="'+slUnits[id].name+' · '+(i+1)+'"><i style="--x:'+(i*100/6)+'%"></i><span>'+slUnits[id].tag+'</span></button>').join('');
 room.innerHTML=`
   <header class="sg-head">
     <div class="sg-logo"><i></i><b>SALTLINE<svg viewBox="0 0 756 132" fill="currentColor" aria-hidden="true"><use href="#sl-wordmark"/></svg></b><span>${slEnemyGuideTitle}</span></div>
     <button type="button" class="sg-scale" data-ig="scale" aria-pressed="false">体型对比</button>
     <button type="button" class="sg-damage" data-ig="damage" title="切换战损外观，按 D 或点击循环。复位恢复完整装甲。" aria-pressed="false">战损预览</button>
     <div class="sg-counter"><b>07</b><span> / 07</span></div>
     <button data-ig="back" class="sg-exit">返回首页</button>
   </header>
   <main class="sg-main">
      <aside aria-live="polite" class="sg-info"><small></small><h2></h2><strong></strong><p></p></aside>
      <div class="sg-field" aria-label="点击选择，拖动旋转，双指缩放"></div>
   </main>
   <div class="sg-bottom">
    <div class="sg-bar">
      <div class="sg-mode" role="group" aria-label="展示动作">${makeRow([['stand','待机'],['walk','移动'],['ready','战斗']])}</div>
      <div class="sg-hint"></div>
      <div class="sg-angles" role="group" aria-label="观察角度" hidden>${makeRow([['front','正面'],['side','侧面'],['rear','背面'],['overhead','俯视'],['angle','斜视']])}</div>
      <div class="sg-tools" role="group" aria-label="展台控制">${makeRow([['pause','暂停'],['spin','自转'],['reset','复位'],['out','−','缩小'],['in','＋','放大']])}</div>
    </div>
    <nav aria-label="选择敌人">
     <button data-ig="all" title="全员同屏 · 0"><i aria-hidden="true"></i><span>全员</span></button>${cells}
    </nav>
   </div>`;
 app.appendChild(room);
 const $=s=>room.querySelector(s),pad=$('.sg-field'),r=n.renderer,btn=k=>$('[data-ig="'+k+'"]');
 let actReset=true,damageLevel=0,physicalScale=false;const models={},activePointers=new Map(),v=new T.Vector3(),oc=new T.OrthographicCamera(-1,1,1,-1,.02,100);
 const inverse=new T.Matrix4(),ray=new T.Raycaster(),pointer=new T.Vector2();
 let scene,cam,spot,shadowTex,prior,act=false,key='all',viewKey='',mode='stand',spin=false,paused=false;
 let zoom=1,dy=0,yaw=0,pitch=0,clock=0,ready=0,run=0,started=0,box=null,dirty=true,drawCam;
 const dim=()=>[room.clientWidth||innerWidth,room.clientHeight||innerHeight];
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 function init(){
   scene=new T.Scene();cam=new T.PerspectiveCamera(32,1,.04,100);
   const tex=(s,f)=>{
     const c=document.createElement('canvas');c.width=c.height=s;f(c.getContext('2d'),s);
     let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map
   };
   scene.background=tex(512,(c,S)=>{
     let g=c.createRadialGradient(278,241,13,277,218,354);
     g.addColorStop(0,'#637583');g.addColorStop(.47,'#2a3a48');g.addColorStop(.82,'#14212b');g.addColorStop(1,'#070f17');c.fillStyle=g;c.fillRect(0,0,S,S);
     for(let x=0;x<S;x+=64){c.fillStyle='rgba(6,12,26,.061)';c.fillRect(x,0,1,S)}
   });
   if(n.scene.environment)scene.environment=n.scene.environment;scene.environmentIntensity=.37;
   scene.add(new T.HemisphereLight(0xe2efff,0xa49589,1.64));
   function light(x,y,z,c,p){
     let a=new T.DirectionalLight(c,p);a.position.set(x,y,z);scene.add(a);return a
   }
   spot=light(-4,6,4,0xffefdf,2.45);light(4,3,3,0xc5defe,1.31);light(2,4,-5,0xa4deff,3.5);light(-4,2,-3,0xff8b44,1.68);
   spot.castShadow=!!r.shadowMap?.enabled;
   if(spot.castShadow){
     Object.assign(spot.shadow.camera,{left:-3.5,right:3.5,top:3.5,bottom:-3.5,near:.5,far:17});spot.shadow.camera.updateProjectionMatrix();
     spot.shadow.mapSize.set(1024,1024);spot.shadow.bias=-.00025;spot.shadow.normalBias=.015
   }
   const deck=tex(1024,(c,S)=>{
     c.fillStyle='#26343f';c.fillRect(0,0,S,S);c.translate(512,512);
     let g=c.createRadialGradient(0,0,0,0,0,512);
     g.addColorStop(0,'#38464f');g.addColorStop(.76,'#27333c');g.addColorStop(1,'#16222c');c.fillStyle=g;c.fillRect(-512,-512,1024,1024);
     function circle(r,w,color,a=0,b=2*Math.PI){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(0,0,r,a,b);c.stroke()}
     for(let i=0;i<48;i++){c.rotate(Math.PI/24);c.fillStyle='#18222c';c.fillRect(365,-1,148,2);c.fillStyle=i%4?'#91a5a9':'#f8ac52';c.fillRect(i%4?448:431,-1,i%4?10:27,2.2)}
     for(let i=0;i<4;i++){c.rotate(Math.PI/2);circle(474,8,'#e79445',-.185,.185);circle(472,2,'#86979e',.195,1.371)}
     for(let i of [241,361,369,410,422,486,502])circle(i,2,'#0e1920');
     circle(402,1.4,'#657481');circle(490,3,'#495566');
     for(let j=0;j<11000;j++){let k=Math.random();c.fillStyle=k>.5?'#0001':'#fff1';c.fillRect(Math.random()*1024-512,Math.random()*1024-512,1.6,1.4)}
   });deck.anisotropy=4;

   spot.castShadow=false;
   shadowTex=tex(192,(c,S)=>{
     let g=c.createRadialGradient(96,96,0,96,96,95);
     g.addColorStop(0,'#000e');g.addColorStop(.31,'#000a');g.addColorStop(.66,'#0004');g.addColorStop(1,'#0000');
     c.fillStyle=g;c.fillRect(0,0,S,S)
   });
 }
 function shadow(opacity){
   const mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:shadowTex,transparent:true,opacity,depthWrite:false}));
   mesh.rotation.x=-Math.PI/2;return mesh
 }
 function load(id){
   if(models[id])return models[id];
   const ig=n.igKit||(n.igKit=igFoundry(T)),unit=slUnits[id];
   const m=id==='guard'||id==='commander'?ig[id]():n.enemies.exhibitRig(id);
   const pivot=new T.Group(),lift=new T.Group(),base=shadow(unit.air?.32:.68);
   pivot.name='exhibit:'+id;pivot.userData.exhibit=id;
   scene.add(pivot);pivot.add(lift);lift.add(m.root,base);
   base.position.y=-.011;base.scale.set(unit.sole[0],unit.sole[1],1);
   const feet=id==='guard'?[m.legL,m.legR]:id==='commander'?m.legs:m.feet||[];
   const contacts=feet.map(()=>{const a=shadow(.82);lift.add(a);return a});
   return models[id]={m,lift,pivot,base,contacts,feet};
 }
 function angle(k){
   const all=key==='all',boss=key==='commander',u=slUnits[key];
   zoom=1;dy=0;spin=false;viewKey=all?'':k;dirty=true;
   if(all){yaw=0;pitch=0;return}
   yaw=k==='angle'?u.view[0]:views[k]+(boss&&k==='side'?.088:0);
   pitch=k==='angle'?u.view[1]:boss?({front:.10,side:.057,rear:.095,overhead:.512})[k]:k==='overhead'?1.34:0;
 }
 function reset(){angle(['guard','commander'].includes(key)?'front':'angle')}
 function buttons(){
   const all=key==='all';
   const damageBtn=btn('damage');
   damageBtn.textContent=['战损预览','轻损 64%','重损 44%','临界 18%'][damageLevel];
   damageBtn.dataset.scar=String(damageLevel);
   damageBtn.setAttribute('aria-label',damageBtn.textContent+'，剩余生命百分比，点击切换状态');
   btn('scale').hidden=!all;
   btn('scale').textContent=physicalScale?'分开展示':'体型对比';
   $('.sg-hint').textContent=physicalScale?'实战比例　/　铁卫 2.24 m　·　指挥官 5.60 m':'点击单位查看详情　·　拖动旋转';
   for(let el of room.querySelectorAll('button[data-ig]')){
     const k=el.dataset.ig;
     if(!['back','reset','in','out'].includes(k))el.setAttribute('aria-pressed',String(k==='damage'&&damageLevel>0||k==='scale'&&physicalScale||k===key||k===mode||(viewKey===k&&!spin)||k==='spin'&&spin||k==='pause'&&paused));
   }
   btn('pause').textContent=paused?'继续':'暂停';
   btn('walk').textContent=all?'巡逻':slUnits[key].motion;
   $('.sg-angles').hidden=all;$('.sg-hint').hidden=!all;
   $('.sg-info').hidden=all;
   $('.sg-counter b').textContent=all?'全员':String(roster.indexOf(key)).padStart(2,'0');
   $('.sg-counter span').textContent=' / 07';
 if(!all){
   const tier=lb[n.game?.difficulty]||lb.standard;
   const t=tier[key==='commander'?'boss':key==='guard'?'mech':key];
   $('.sg-counter b').textContent=tier.label;
   $('.sg-counter span').textContent='  ·  '+t.hp+' HP  ·  机身减伤 '+Math.round(100*t.armor)+'%';
 }
 }
 function show(k){
   actReset=true;key=k;room.setAttribute('data-rig',k);
   for(const id of slKeys){
     if(k==='all'||k===id)load(id).pivot.visible=true;
     else if(models[id])models[id].pivot.visible=false;
   }
   if(k!=='all'){
     const d=slUnits[k];
     for(const [tag,txt] of [['small',d.code],['h2',d.name],['strong',d.role],['p',d.note]])$('.sg-info '+tag).textContent=txt
   }
   activePointers.clear();reset();buttons()
 }
 function open(k='all'){
   if(act||n.game?.state!=='title')return;
   if(!scene)init();
   damageLevel=0;physicalScale=false;prior=document.activeElement;mode='stand';clock=0;started=0;ready=run=0;paused=false;
   show(roster.includes(k)?k:'all');
   room.hidden=false;app.classList.add('ig-open');act=true;
   room.focus({preventScroll:true});n.input?.setGameplay?.(false)
 }
 function close(){
   if(!act)return;
   activePointers.clear();room.hidden=true;app.classList.remove('ig-open');
   act=false;spin=false;paused=false;
   if(r.shadowMap)r.shadowMap.needsUpdate=true;
   prior?.focus?.({preventScroll:true})
 }
 function adjust(z){zoom=clamp(zoom*z,.72,key==='all'?2.3:3.2);if(zoom<=1.04)dy=0;dirty=true}
 function cmd(k){
   if(!act)return;
   if(k==='back')return close();
   if(k==='scale'&&key==='all'){physicalScale=!physicalScale;reset();buttons();return}
   if(roster.includes(k))return show(k);
   if(['stand','walk','ready'].includes(k)){mode=k;paused=false}
   if(k in views&&key!=='all')angle(k);
   if(k==='pause')paused=!paused;
   if(k==='spin'){spin=!spin;viewKey='';if(spin)paused=false}
   if(k==='damage'){damageLevel=(damageLevel+1)%4}if(k==='reset'){damageLevel=0;reset()}if(k==='in')adjust(1.2);if(k==='out')adjust(1/1.2);
   buttons()
 }
 room.addEventListener('click',e=>{const b=e.target.closest('button[data-ig]');if(b)cmd(b.dataset.ig)});
 function pick(x,y){
   if(key!=='all'||!drawCam||!box)return;
   const rect=room.getBoundingClientRect();
   pointer.set((x-rect.left)*2/box.w-1,1-(y-rect.top)*2/box.h);
   ray.setFromCamera(pointer,drawCam);
   let nearest='',distance=1.01;
   for(const id of slKeys){
     const a=models[id],p=a.pivot;
     if(!p.visible)continue;
     const unit=slUnits[id],sc=p.scale.x;
     const dx=ray.ray.origin.x-p.position.x,dy=ray.ray.origin.y-p.position.y;
     const rx=.55*sc*Math.max(unit.box[0],unit.box[2]),ry=.53*sc*(unit.box[1]+(unit.air?.17:0));
     const value=(dx/rx)**2+(dy/ry)**2;
     if(value<distance){distance=value;nearest=id}
   }
   if(nearest)show(nearest)
 }
 function pinch(){let [a,b]=activePointers.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}
 pad.addEventListener('pointerdown',e=>{
   if(!act||e.button>0)return;
   activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY,dist:0});pad.setPointerCapture?.(e.pointerId);
   if(activePointers.size>1)for(const p of activePointers.values())p.dist=100;
   spin=false;buttons()
 });
 pad.addEventListener('pointermove',e=>{
   const p=activePointers.get(e.pointerId);if(!p)return;
   const gap=pinch(),dx=e.clientX-p.x,delta=e.clientY-p.y;
   p.x=e.clientX;p.y=e.clientY;p.dist+=Math.hypot(dx,delta);
   if(activePointers.size>1){if(gap>6)adjust(pinch()/gap);return}
   if(p.dist<4)return;
   if(viewKey&&(dx||delta&&zoom<=1.24)){viewKey='';buttons()}
   yaw+=dx*.008;
   if(zoom>1.24||e.shiftKey)dy=clamp(dy+delta/Math.max(100,box?.h0||innerHeight),-.5,.5);
   else pitch=key==='all'?clamp(pitch+delta*.005,-.16,.235):clamp(pitch+delta*.005,-.38,1.50)
 });
 pad.addEventListener('pointerup',e=>{
   const p=activePointers.get(e.pointerId);activePointers.delete(e.pointerId);
   if(p&&p.dist<7&&!activePointers.size)pick(e.clientX,e.clientY)
 });
 for(const k of ['pointercancel','lostpointercapture'])pad.addEventListener(k,e=>activePointers.delete(e.pointerId));
 pad.addEventListener('wheel',e=>{e.preventDefault();adjust(Math.exp(clamp(-e.deltaY*.0015,-.31,.31)))},{passive:false});
 pad.addEventListener('dblclick',()=>cmd('reset'));
 window.addEventListener('keydown',e=>{
   if(!act)return;
   const k=e.code;
   if(k==='Escape')cmd('back');
   else if(k==='ArrowLeft'||k==='ArrowRight'){yaw+=k==='ArrowLeft'?.19:-.19;viewKey='';spin=false;buttons()}
   else if(k==='Equal'||k==='ArrowUp'||k==='NumpadAdd')cmd('in');
   else if(k==='Minus'||k==='ArrowDown'||k==='NumpadSubtract')cmd('out');
   else if(/^Digit[0-7]$/.test(k))cmd(roster[+k.slice(-1)]);
   else if(k==='KeyD')cmd('damage');
   else if(k==='KeyR')cmd('reset');
   else if(k==='KeyP')cmd('pause');
   else if(k==='Tab'){
     const list=[...room.querySelectorAll('button')].filter(b=>!b.closest('[hidden]'));
     let i=list.indexOf(document.activeElement);
     list[(i<0?(e.shiftKey?list.length-1:0):(i+list.length+(e.shiftKey?-1:1))%list.length)]?.focus()
   }else if(e.target.tagName==='BUTTON'&&['Space','Enter','NumpadEnter'].includes(k))return;
   else if(k==='Space')cmd('pause');
   e.preventDefault();e.stopImmediatePropagation()
 },true);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{dirty=true}).observe(pad);
 function measure(w,h){
   const q=room.getBoundingClientRect(),b=pad.getBoundingClientRect();
   let w0=b.width||w,h0=b.height||h,x0=b.left-q.left+w0/2,y0=b.top-q.top+h0/2;
   box={w,h,w0,h0,x0,y0};dirty=false;
 }
 function ground(id,item){
   const size=id==='commander'?.625:id==='guard'?.301:id==='warden'?.346:.146;
   if(!item.feet.length)return;
   const inv=inverse.copy(item.lift.matrixWorld).invert();
   for(let i=0;i<item.feet.length;i++){
     const foot=item.feet[i],a=item.contacts[i];
     if(foot.node)a.position.copy(foot.tip).applyMatrix4(foot.node.matrixWorld);
     else a.position.setFromMatrixPosition(foot.ankle.matrixWorld);
     a.position.applyMatrix4(inv);
     a.material.opacity=clamp(.84-(a.position.y-(foot.node?.036:.15))*2.5,.12,.86);
     a.position.y=-.004;a.position.z+=id==='commander'?foot.end*.173:id==='guard'?.075:0;
     a.scale.set(size,size*1.16,1)
   }
 }
 function frame(now){
   if(!act)return;
   let dt=started?clamp((now-started)/1000,0,.07):0;started=now;
   if(!paused){clock+=dt;if(spin)yaw+=dt*.45}
   const [w,h]=dim();
   if(dirty||!box||w!==box.w||h!==box.h)measure(w,h);
   const {w0,h0,x0,y0}=box,ratio=w0/h0,all=key==='all',boss=key==='commander',guard=key==='guard';
   const alpha=paused?0:1-Math.exp(-8*dt);ready+=((mode==='ready'?1:0)-ready)*alpha;run+=((mode==='walk'?1:0)-run)*alpha;
   const ortho=all||['front','side','rear','overhead'].includes(viewKey);
   let worldW,worldH;
   if(all){
      const group=slWall(ratio,physicalScale);
      worldW=group.w;worldH=group.h;
      for(const id of slKeys){
        let [x,y,scale,a,p]=group.slots[id];
        slTurn(models[id],slUnits[id],x,y,scale,a+yaw,p+pitch);
      }
   }else{
      const u=slUnits[key],z=u.box,sa=Math.abs(Math.sin(yaw)),ca=Math.abs(Math.cos(yaw)),cp=Math.abs(Math.cos(pitch)),sp=Math.abs(Math.sin(pitch));
      const cy=u.center[0];
      slTurn(models[key],u,0,0,1,yaw,pitch,cy);
      worldW=(z[0]*ca+z[2]*sa)*1.055;
      worldH=(z[1]*cp+(z[2]*ca+z[0]*sa)*sp)*1.044;
      if(guard||boss){
        if(ortho){
          worldW=guard?(viewKey==='side'?1.72:1.98):(viewKey==='side'?5.42:6.15);
          worldH=guard?2.42:viewKey==='overhead'?5.49:3.94;
        }else{
          worldW=guard?2.27:7.36;worldH=guard?2.62+.22*sp:4.09+3.65*sp
        }
      }else if(!ortho){
        worldW=Math.max(z[0],z[2])*(u.air?1.36:key==='warden'?1.353:1.285);
        worldH=(z[1]*cp+Math.max(z[0],z[2])*sp)*(key==='warden'?1.18:1.129);
      }
   }
   const need=Math.max(worldW/w0,worldH/h0)*1.015;
   let scale=need/zoom;
   if(!Number.isFinite(scale)||scale<=0)return;
   const xshift=w*.5-x0,yshift=h*.5-y0-dy*h0;
   const distance=ortho?24:need*h/(2*Math.tan(Math.PI*(boss?17:24)/360));
   if(ortho){
     Object.assign(oc,{left:(xshift-w*.5)*scale,right:(xshift+w*.5)*scale,top:(h*.5-yshift)*scale,bottom:(-h*.5-yshift)*scale});
     drawCam=oc;
   }else{
     cam.fov=boss?17:24;cam.zoom=zoom;cam.far=Math.max(100,distance+22);cam.setViewOffset(w,h,xshift,yshift,w,h);
     drawCam=cam
   }
   drawCam.position.set(0,0,distance);drawCam.updateProjectionMatrix();drawCam.updateMatrixWorld(true);
   for(const id of slKeys){
     const item=models[id];if(!item?.pivot.visible)continue;
     item.m.show(clock,run,ready,ortho?0:1);
     const wear=wakeRig(T,item.m,id);
     if(item.fall&&(!damageLevel||actReset))item.fall.clear();
     if(damageLevel&&!item.fall&&!paused)item.fall=wakeFleet(T,{scene:item.lift,preview:true});
     wear.state([1,.64,.44,.18][damageLevel],clock,paused||actReset||!dt,paused||actReset?null:item.fall?.drop);
     if(item.fall&&!paused)item.fall.tick(dt);
     item.pivot.updateMatrixWorld(true);
     ground(id,item)
   }
   actReset=false;let tone=r.toneMapping,old=r.toneMappingExposure;
   try{
     r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;
     r.setRenderTarget(null);r.clear();r.render(scene,drawCam)
   }finally{r.toneMapping=tone;r.toneMappingExposure=old}
 }
 return {get active(){return act},open,close,frame}
}


// Five port units. Geometry is shared by type, but articulation and signalling are per actor.
// All diagrams are laid out in right-handed local metres, +Z forward.
