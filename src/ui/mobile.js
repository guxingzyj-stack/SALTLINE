// Portrait browsing is temporary. Starting a game still requires landscape.
function slMobileDisplay(n){
 const doc=document,root=doc.documentElement,app=doc.getElementById('app');
 const gate=doc.getElementById('sl-rotate'),start=doc.getElementById('sl-wide');
 const hint=doc.getElementById('sl-wide-hint');
 const browse=doc.getElementById('sl-browse'),logo=gate.querySelector?.('.sl-wide-logo');
 if(logo)logo.innerHTML=slTitleStack().word;
 const query=s=>window.matchMedia?.(s)?.matches;
 const phone=!!(navigator.userAgentData?.mobile||/Android|iPhone|iPod|iPad|Mobile/i.test(navigator.userAgent)||
   (navigator.maxTouchPoints>0&&query('(pointer:coarse)')));
 const standalone=()=>navigator.standalone===true||query('(display-mode: standalone)')||query('(display-mode: fullscreen)');
 const current=()=>doc.fullscreenElement||doc.webkitFullscreenElement;
 const native=app.requestFullscreen||app.webkitRequestFullscreen;
 const supported=!!(native&&(app.requestFullscreen?doc.fullscreenEnabled:doc.webkitFullscreenEnabled)!==false);
 const orientation=window.screen?.orientation;
 let pending=null,lock=null,portrait=false,requested=false,blocked=false,failed=false;
 let browsing=false,waiting=null;
 root.dataset.phone=phone?'1':'0';
 function unlock(){
   try{orientation?.unlock?.()}catch(_){}
 }
 function release(){
   if(lock&&!lock.failed)unlock();
   lock=null;
 }
 function orient(){
   const name=portrait?'portrait':'landscape';
   if(!phone||pending||doc.hidden||browsing&&!portrait||!orientation?.lock)return;
   const full=!!current()||standalone();
   if(lock?.name===name&&lock.full===full)return;
   // Release the old direction first. If the new request fails, the player
   // can still rotate the device without getting stuck behind the gate.
   release();
   const request=lock={name,full};
   try{
     Promise.resolve(orientation.lock(name)).then(()=>{
       if(lock?.name===name)return;
       // A slow native request completed after exit or a different view.
       // Only restore a direction that the current view is still requesting.
       unlock();
       if(lock&&!lock.failed){lock=null;orient()}
     },()=>{request.failed=true});
   }catch(_){request.failed=true}
 }
 function setPortrait(enabled){
   if(!phone||portrait===!!enabled)return;
   portrait=!!enabled;
   release();
   sync();
   if(portrait&&!browsing)enter();
   else orient()
 }
 function deferPlay(run){
   if(!browsing)return false;
   waiting=run;browsing=false;sync();enter();return true
 }
 function sync(){
   const full=!!current()||standalone();
   root.dataset.immersive=full?'1':'0';
   const title=doc.getElementById('sl-expand');
   if(title){
     title.hidden=!phone||!supported||full;
     title.textContent=failed?'重试全屏':'全屏';
   }
   const label=doc.getElementById('fs-t');
   if(phone&&label)label.textContent=current()?'退出全屏':failed?'重试全屏':'进入全屏';
   const vertical=window.innerHeight>window.innerWidth;
   const canBrowse=!n.game||n.game.state==='title';
   if(browsing&&(!vertical&&!portrait||!canBrowse))browsing=false;
   if(browse)browse.hidden=!canBrowse;
   root.dataset.browsing=browsing?'1':'0';
   const next=phone&&!portrait&&!browsing&&vertical;
   if(blocked!==next){
     blocked=next;
     root.dataset.rotate=blocked?'1':'0';
     gate.hidden=!blocked;
     for(const el of app.children)if(el!==gate)el.inert=blocked;
   }
   if(blocked){
     if(n.game?.state==='playing'||n.game?.state==='intro')n.game.pause();
     start.hidden=full||!supported;
     start.disabled=!!pending;
     start.textContent=failed?'重试全屏':'全屏进入';
     hint.textContent=waiting?'请横放手机，切换后将开始行动。':full?'请将手机横过来。如未切换，请关闭系统的竖屏锁定。':
       !supported?'请将手机横过来。浏览器不支持网页全屏时，可尝试从主屏幕打开。':
       failed?'浏览器未允许全屏。请将手机横过来，或点下方按钮重试。':
       '请将手机横过来，或轻点下方按钮。';
   }else if(waiting&&!vertical&&!doc.hidden){
     const run=waiting;waiting=null;
     if(canBrowse)run()
   }
 }
 function finish(ok){
   pending=null;failed=!ok;
   if(ok||portrait)orient();
   sync()
 }
 function enter(){
   if(current()||standalone()){orient();sync();return}
   if(!supported){orient();return}
   if(pending)return;
   const request=pending={};
   const done=ok=>{if(pending===request)finish(ok)};
   requested=true;
   try{
     // Invoke in the same user gesture, before any async scene changes.
     const p=app.requestFullscreen?native.call(app,{navigationUI:'hide'}):native.call(app);
     if(p?.then)p.then(()=>done(true),()=>done(false));
     else setTimeout(()=>done(!!current()),1200);
   }catch(_){done(false)}
 }
 function change(){
   if(current()){finish(true);return}
   release();pending=null;failed=false;
   sync()
 }
 function restore(){
   if(doc.hidden){release();return}
   sync();
   if(current()||standalone()||portrait)orient()
 }
 for(const key of ['fullscreenchange','webkitfullscreenchange'])doc.addEventListener(key,change);
 for(const key of ['fullscreenerror','webkitfullscreenerror'])doc.addEventListener(key,()=>{if(pending)finish(false)});
 if(phone){
   for(const key of ['resize','orientationchange'])window.addEventListener(key,sync);
   window.visualViewport?.addEventListener('resize',sync);
   orientation?.addEventListener?.('change',sync);
   window.addEventListener('pagehide',release);
   window.addEventListener('pageshow',restore);
   doc.addEventListener('visibilitychange',restore);
   // An explicit exit is respected. Retry only on a new scene or a request
   // by the user, never on a slider, a drag or each tap in the game.
   app.addEventListener('click',ev=>{
     const button=ev.target.closest?.('button'),action=button?.dataset.act;
     // The preview button chooses its new direction in the gallery handler.
     if(ev.isTrusted===false||action==='fullscreen'||action==='solo'||button?.disabled)return;
     if(browse&&button===browse){
       waiting=null;browsing=true;release();sync();return
     }
     if(browsing&&button?.id!=='sl-expand')return;
     if(blocked&&button!==start)return;
     if(button===start||button?.id==='sl-expand'||!requested||
        ['bt-room','ig','deploy','redeploy','resume','retry','restart'].includes(action))enter();
   },true);
   window.addEventListener('keydown',ev=>{
     if(blocked){ev.stopImmediatePropagation();if(ev.code==='Enter'||ev.code==='Space')enter()}
   },true);
 }
 restore();
 return {phone,landscape:orient,enter,sync,setPortrait,deferPlay,get blocked(){return blocked}};
}
