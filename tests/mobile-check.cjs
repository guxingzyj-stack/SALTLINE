'use strict';
// Exercise the screen controller from the built HTML with browser event stubs.
// Native touch, rendering and layout are checked separately in Chrome.
const assert=require('node:assert/strict');
const {loadGame}=require('./smoke.cjs');
const settle=()=>new Promise(done=>setImmediate(done));
function sandbox({touch=true,mode='normal',standalone=false,rotation='deny'}={}){
 const {slMobileDisplay,ctx}=loadGame(),doc=ctx.document,app=doc.body;
 const els={app,ui:{},'sl-rotate':{hidden:true},'sl-wide':{dataset:{}},'sl-wide-hint':{},'sl-expand':{},'fs-t':{}};
 els['sl-browse']={dataset:{}};
 const gate=els['sl-rotate'],wide=els['sl-wide'],home=els['sl-expand'];
 app.children=[gate,els.ui];doc.getElementById=id=>els[id]||null;
 ctx.navigator.maxTouchPoints=touch?5:0;
 ctx.navigator.standalone=standalone;
 ctx.matchMedia=q=>({matches:touch&&q==='(pointer:coarse)'});
 ctx.innerWidth=390;ctx.innerHeight=844;
 const order=[],native={angle:null};
 if(rotation!=='missing')ctx.screen.orientation={
   lock(name){
     order.push(name);
     if(rotation==='deny'||rotation==='manual'&&name==='portrait')return Promise.reject(Error('manual rotation'));
     if(rotation==='slow'&&name==='portrait')return new Promise(resolve=>{
       native.turn=()=>{native.angle=name;resolve()}
     });
     native.angle=name;return Promise.resolve()
   },
   unlock(){order.push('unlock');native.angle=null}
 };
 function enter(){
   order.push('fullscreen');
   if(mode==='deny')return Promise.reject(Error('denied'));
   if(mode==='slow')return new Promise(resolve=>{native.complete=resolve});
   if(mode==='webkit'){
     doc.webkitFullscreenElement=app;doc.send('webkitfullscreenchange');return;
   }
   doc.fullscreenElement=app;
   doc.send('fullscreenchange');return Promise.resolve()
 }
 if(mode==='webkit')app.webkitRequestFullscreen=enter;
 else if(mode!=='missing')app.requestFullscreen=enter;
 if(mode==='disabled')doc.fullscreenEnabled=false;
 const game={state:'title',paused:0,pause(){this.paused++;this.state='paused'}};
 const controller=slMobileDisplay({game});
 function rotate(portrait=false){
   ctx.innerWidth=portrait?390:844;ctx.innerHeight=portrait?844:390;ctx.send('resize')
 }
 function click(id,button={dataset:{act:id}},trusted=true){
   app.send('click',{isTrusted:trusted,target:{closest:()=>button}})
 }
 return {els,doc,app,game,controller,click,rotate,gate,wide,home,order,native};
}
async function preview(){
 const t=sandbox({rotation:'normal'});
 t.rotate();t.click('bt-room');await settle();
 assert.deepEqual(t.order,['fullscreen','landscape']);
 t.click('solo');t.controller.setPortrait(true);await settle();
 assert.deepEqual(t.order,['fullscreen','landscape','unlock','portrait']);
 for(const vertical of [true,false,true]){
   t.rotate(vertical);
   assert(t.gate.hidden&&!t.els.ui.inert&&!t.controller.blocked);
 }
 t.doc.hidden=true;t.doc.send('visibilitychange');assert.equal(t.native.angle,null);
 t.doc.hidden=false;t.doc.send('visibilitychange');await settle();
 assert.equal(t.native.angle,'portrait');
 t.click('solo');t.controller.setPortrait(false);await settle();
 assert.equal(t.native.angle,'landscape');
 assert(!t.gate.hidden&&t.els.ui.inert&&t.controller.blocked);
 t.rotate();assert(t.gate.hidden&&!t.els.ui.inert);
 const count=t.order.length;
 t.controller.setPortrait(false);t.doc.send('fullscreenchange');
 assert.equal(t.order.length,count);

 // With no native lock or a rejected portrait lock, neither the previous
 // landscape lock nor the modal may stop the player rotating the phone.
 for(const options of [{rotation:'manual'},{mode:'missing',rotation:'missing'},{mode:'deny'}]){
   const s=sandbox(options);
   s.rotate();s.click('bt-room');await settle();
   s.click('solo');s.controller.setPortrait(true);await settle();s.rotate(true);
   assert.equal(s.native.angle,null);
   assert(s.gate.hidden&&!s.els.ui.inert);
   s.controller.setPortrait(false);await settle();
   assert(s.controller.blocked&&!s.gate.hidden);
   s.rotate();assert(s.gate.hidden);
 }

 // Late native completions must not turn a closed preview back to portrait.
 const slow=sandbox({rotation:'slow'});
 slow.rotate();slow.click('solo');assert.deepEqual(slow.order,[]);
 slow.controller.setPortrait(true);await settle();
 assert.deepEqual(slow.order,['fullscreen','portrait']);
 slow.controller.setPortrait(false);await settle();slow.native.turn();await settle();
 assert.equal(slow.native.angle,'landscape');
 slow.controller.setPortrait(true);
 slow.doc.fullscreenElement=null;slow.doc.send('fullscreenchange');
 slow.native.turn();await settle();
 assert.equal(slow.native.angle,null);
 assert.equal(slow.order.filter(x=>x==='fullscreen').length,1);

 const pending=sandbox({mode:'slow',rotation:'normal'});
 pending.rotate();pending.controller.setPortrait(true);pending.controller.setPortrait(false);
 assert.deepEqual(pending.order,['fullscreen']);
 pending.doc.fullscreenElement=pending.app;pending.doc.send('fullscreenchange');
 assert.equal(pending.native.angle,'landscape');
 pending.doc.fullscreenElement=null;pending.doc.send('fullscreenchange');
 pending.native.complete();await settle();
 assert.equal(pending.native.angle,null);
}
async function check(){
 const test=sandbox();
 const {order,gate,game,click,home,wide,rotate,doc,els,app}=test;
 assert.equal(test.controller.blocked,true);
 assert.equal(gate.hidden,false);
 assert.equal(els.ui.inert,true);
 assert.deepEqual(order,[]);
 click('deploy');click('',wide,false);assert.deepEqual(order,[]);
 click('',wide);await settle();
 assert.deepEqual(order,['fullscreen','landscape']);
 assert.equal(doc.fullscreenElement,app);
 assert.equal(gate.hidden,false);
 rotate();assert.equal(els.ui.inert,false);assert.equal(gate.hidden,true);
 for(const id of ['bt-room','solo','ig','deploy','resume','retry','redeploy'])click(id);
 assert.equal(order.length,2);
 game.state='playing';rotate(true);rotate(true);assert.equal(game.paused,1);
 rotate();assert.equal(game.state,'paused');
 doc.fullscreenElement=null;doc.send('fullscreenchange');
 assert.equal(home.hidden,false);click('fullscreen');click('role-01');
 assert.equal(order.length,2);
 click('bt-room');await settle();assert.deepEqual(order,['fullscreen','landscape','fullscreen','landscape']);
 for(const mode of ['missing','disabled']){
   const t=sandbox({mode});
   assert(t.wide.hidden);t.rotate();t.click('bt-room');await settle();
   assert(t.gate.hidden&&t.home.hidden&&!t.els.ui.inert);
   assert(!t.order.includes('fullscreen'));
 }
 const denied=sandbox({mode:'deny'});
 denied.click('',denied.wide);await settle();
 assert.match(denied.wide.textContent,/重试/);assert.equal(denied.wide.disabled,false);
 denied.rotate();assert.equal(denied.home.hidden,false);assert(!denied.els.ui.inert);
 const safari=sandbox({mode:'webkit'});safari.rotate();safari.click('bt-room');await settle();
 assert.deepEqual(safari.order,['fullscreen','landscape']);
 const installed=sandbox({standalone:true});installed.rotate();installed.click('deploy');await settle();
 assert.deepEqual(installed.order,['landscape']);
 const desktop=sandbox({touch:false});desktop.click('deploy');desktop.click('bt-room');
 desktop.controller.setPortrait(true);desktop.controller.setPortrait(false);await settle();
 assert(desktop.gate.hidden&&!desktop.controller.phone);assert.deepEqual(desktop.order,[]);
 const port=sandbox({rotation:'manual'});
 const browse=()=>port.click('',port.els['sl-browse']);
 browse();port.click('bt-room');await settle();
 assert(port.gate.hidden&&!port.els.ui.inert);
 assert.deepEqual(port.order,[]);
 port.controller.setPortrait(true);port.controller.setPortrait(false);
 assert(!port.controller.blocked);
 let started=0;
 assert(port.controller.deferPlay(()=>started++));await settle();
 assert(port.controller.blocked&&started===0);
 browse();port.rotate();assert.equal(started,0);
 port.rotate(true);browse();port.controller.deferPlay(()=>started++);await settle();
 port.rotate();port.rotate();assert.equal(started,1);
 port.game.state='playing';port.rotate(true);
 assert(port.els['sl-browse'].hidden&&port.controller.blocked);
 await preview();
 console.log('通过   暂用竖屏浏览、取消出击与转横屏后单次开始，实战保持横屏限制');
 console.log('通过   手机首触全屏、横屏锁定请求、旋转遮罩、实战暂停、手动退出及重新进入');
 console.log('通过   全屏被拒、未开放、接口缺失、WebKit、独立窗口及桌面回退');
 console.log('通过   大图竖屏、手动旋转、退出恢复横屏、前后台切换及延迟响应');
}
check().catch(e=>{console.error(e);process.exitCode=1});
