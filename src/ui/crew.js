// One HUD per game. The roster owns control and orders, the HUD only submits requests.
function slCrewHUD(n,squad){
  const ui=document.getElementById("ui"),tracker=n.hud.root.querySelector(".h-obj");
  const root=si("div","sl-crew");
  root.hidden=true;
  ui.appendChild(root);
  const bar=si("div","crew-strip"),row=si("div","crew-row");
  row.id="sl-crew-row";
  row.setAttribute("role","group");
  row.setAttribute("aria-label","点按接手队员，长按切换跟随或留守");
  const fold=si("button","crew-fold",'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 5 5 5-5M5 11l5 5 5-5"/></svg><span>小队</span>');
  fold.type="button";
  fold.setAttribute("aria-controls",row.id);
  bar.append(row,fold);
  const wheel=si("div","crew-wheel",
    '<div class="crew-disc"><div class="crew-core"><b></b><span></span><small></small></div><i class="crew-dot"></i></div>');
  const disc=wheel.firstChild,label=disc.querySelector("b"),hint=disc.querySelector("span"),dot=disc.querySelector("i");
  const secondary=disc.querySelector("small");
  wheel.hidden=true;
  root.append(bar,wheel);
  const cards=[];
  let press=null,selection=null,padHeld=false,wasDown=false,layoutDirty=true;
  const playable=()=>squad.enabled&&squad.members.length>1&&squad.active&&
    n.game?.state==="playing"&&!n.studio?.active&&!n.btRoom&&!document.hidden&&
    !n.display?.blocked&&document.documentElement.dataset.touchEdit!=="1";
  const current=m=>m.id===squad.active.id;
  const ready=m=>m.alive&&!m.retired&&!(m.down>0);
  function status(m){
    if(m.retired)return "暂退";
    if(m.down>0)return "倒地 "+Math.ceil(m.down);
    if(!m.alive)return "离场";
    if(m.seat>=0)return m.seat===0?"驾驶":"乘坐";
    if(m.busy)return "救援";
    if(squad.cargo===m.id)return "携带";
    return current(m)?"徒步":m.order==="hold"?"留守":"跟随";
  }
  function foldRow(shut){
    row.hidden=shut;
    fold.setAttribute("aria-expanded",String(!shut));
    fold.setAttribute("aria-label",shut?"展开小队":"收起小队");
    fold.title=shut?"展开小队":"收起小队";
    fold.lastChild.textContent=shut?"小队":"收起";
    ui.classList.toggle("crew-expanded",!shut);
    layoutDirty=true;
  }
  function toggleRow(){
    if(!playable())return;
    cancel();
    foldRow(!row.hidden);
    place();
  }

  // Shared helmet silhouette with the six suit visor shapes and their in-game accents.
  function portrait(role){
    const visor=[
      "M6 9h12l-2 3H8Z","M5 9h6v3H7Zm8 0h6l-2 3h-4Z",
      "M6 9h12l-4 3h-4Zm5-4h2v3h-2Z","M5 9h14l-1 2H6Zm4 3h6v2H9Z",
      "M5 9h14l-7 3ZM3 7h2v7H3Z","M5 9h5l2 2 2-2h5l-2 3H7Z"
    ];
    return '<svg viewBox="0 0 24 24" aria-hidden="true">'+
      '<path fill="#405c70" stroke="#adcad4" stroke-width="1.2" d="M4 8l2-4 4-2h4l4 2 2 4v6l-3 2-2 4H9l-2-4-3-2Z"/>'+
      '<path fill="#061522" d="M4 8h16l-2 5-4 2h-4l-4-2Z"/>'+
      '<path fill="currentColor" d="'+(visor[Number(role)-1]||visor[0])+'"/>'+
      '<path fill="#bad0d7" d="M10 16h4v2h-4ZM2 17l5 1 2 4H1Zm20 0 1 5h-8l2-4Z"/></svg>';
  }
  function card(m,host){
    const b=si("button","crew-person",portrait(m.role)+
      '<span class="crew-name"><b></b><strong></strong></span><em></em><small></small><i></i>');
    b.type="button";
    b.dataset.member=m.id;
    b.dataset.role=m.role;
    b.querySelector("b").textContent=String(m.id+1).padStart(2,"0");
    b.querySelector("strong").textContent=m.name;
    host.appendChild(b);
    return {b,tag:b.querySelector("em"),state:b.querySelector("small")};
  }
  function populate(){
    cancel();
    cards.length=0;
    row.replaceChildren();
    disc.querySelectorAll(".crew-person").forEach(el=>el.remove());
    squad.members.forEach((m,i)=>{
      const a=2*Math.PI*i/squad.members.length;
      const strip=card(m,row),dial=card(m,disc);
      dial.b.style.setProperty("--dx",Math.sin(a).toFixed(3));
      dial.b.style.setProperty("--dy",(-Math.cos(a)).toFixed(3));
      cards.push({member:m,strip,dial});
    });
    foldRow(false);
  }
  function render(c){
    const m=c.member,mine=current(m),state=status(m),out=!ready(m);
    const hp=out?0:Math.max(0,Math.min(100,Math.ceil(100*m.health/(m.maxHealth||100))));
    if(c.mine===mine&&state===c.value&&c.hp===hp)return;
    c.mine=mine;c.value=state;c.hp=hp;
    const tag=mine?"我":"AI";
    const text=m.name+" · "+tag+" · "+state+(out?" · 暂不可选":" · 生命 "+hp+"%");
    for(const {b,tag:badge,state:note} of [c.strip,c.dial]){
      b.setAttribute("aria-pressed",String(mine));
      b.setAttribute("aria-disabled",String(out||mine));
      b.setAttribute("aria-label",String(m.id+1)+"  "+text);
      b.title=text+(mine||out?"":"\n点按接手，长按切换跟随或留守");
      b.classList.toggle("out",out);
      b.style.setProperty("--life",hp+"%");
      badge.textContent=tag;
      note.textContent=state;
    }
  }
  // Measure on layout changes only. Keep the bar underneath the task and clear
  // of mirrored, three-finger and user-moved touch targets.
  function place(){
    if(root.hidden)return;
    const objective=tracker.getBoundingClientRect(),size=bar.getBoundingClientRect();
    const doc=document.documentElement,lefty=n.input.touch&&doc.dataset.lefty==="1";
    let x=lefty?objective.right-size.width:objective.left,y=objective.bottom+5;
    if(n.input.touch){
      const touch=ui.querySelector(".touch.sl-pad.on");
      const safe=touch?.querySelector(".sl-safe-probe");
      const edge=safe?getComputedStyle(safe):null;
      const low=(parseFloat(edge?.paddingLeft)||0)+4;
      const high=innerWidth-(parseFloat(edge?.paddingRight)||0)-size.width-4;
      const obstacles=Array.from(ui.querySelectorAll(".touch.sl-pad.on .t-btn,#sl-camera-tools,.hud .h-radar"))
        .map(el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height);
      const baseX=x;
      let best=Infinity;
      const candidates=[y,...obstacles.map(b=>b.bottom+3)];
      for(const top of candidates){
        if(top<objective.bottom||top+size.height>innerHeight*.48)continue;
        const across=obstacles.filter(b=>b.bottom>top-2&&b.top<top+size.height+2);
        for(const pos of [baseX,...across.flatMap(b=>[b.right+3,b.left-size.width-3])]){
          const left=Math.max(low,Math.min(high,pos));
          if(across.some(b=>b.right>left-2&&b.left<left+size.width+2))continue;
          const cost=Math.abs(baseX-left)+(top-objective.bottom)*3;
          if(cost<best){x=left;y=top;best=cost}
        }
      }
      x=Math.max(low,Math.min(x,high));
    }
    bar.style.left=Math.round(x)+"px";
    bar.style.top=Math.round(y)+"px";
    ui.style.setProperty("--crew-bottom",Math.ceil(y+size.height)+"px");
    layoutDirty=false;
  }
  function discardPress(){
    if(!press)return;
    const {button,timer}=press;
    clearTimeout(timer);
    button.classList.remove("pending");
    press=null;
  }
  function cancel(){
    discardPress();
    if(selection){
      selection=null;
      squad.selecting=false;
      wheel.hidden=true;
      for(const c of cards)c.dial.b.classList.remove("hot");
    }
  }
  function submit(i,epoch,command=false){
    const m=cards[i]?.member;
    cancel();
    if(!playable()||squad.epoch!==epoch||!m||m!==squad.members[i]||current(m))return;
    if(!ready(m)){n.hud.message(m.name+" · "+status(m)+"，无法接手",1.4);return}
    if(command)squad.command(m.id);
    else squad.choose(m.id);
  }
  const consume=ev=>{ev.preventDefault();ev.stopImmediatePropagation()};
  function indexOf(el){
    return cards.findIndex(c=>c.strip.b===el||c.dial.b===el);
  }
  root.addEventListener("pointerdown",ev=>{
    const button=ev.target.closest("button");
    if(!button||ev.button!==0)return;
    consume(ev);
    if(!playable()||press)return;
    if(row.contains(button))cancel();
    const i=indexOf(button),epoch=squad.epoch;
    // A first touch can activate the whole mobile HUD between pointerdown and
    // pointerup. Always hit-test against the control the user actually pressed.
    press={i,button,epoch,id:ev.pointerId,start:performance.now(),box:button.getBoundingClientRect()};
    try{button.setPointerCapture(ev.pointerId)}catch{discardPress();return}
    if(button===fold)return;
    button.classList.add("pending");
    press.timer=setTimeout(()=>{
      if(!press||press.button!==button)return;
      submit(i,epoch,true);
    },480);
  });
  function pointer(ev){
    if(!press||ev.pointerId!==press.id)return;
    consume(ev);
    const {button,i,epoch,start,box}=press;
    if(ev.type==="pointercancel"||ev.type==="lostpointercapture"||
       ev.clientX<box.left||ev.clientX>box.right||ev.clientY<box.top||ev.clientY>box.bottom){
      cancel();return;
    }
    if(ev.type==="pointerup"){
      if(button===fold)toggleRow();
      else submit(i,epoch,performance.now()-start>=480);
    }
  }
  for(const type of ["pointermove","pointerup","pointercancel","lostpointercapture"])root.addEventListener(type,pointer);
  root.addEventListener("click",ev=>{
    const b=ev.target.closest("button");
    if(!b)return;
    consume(ev);
    // Pointer clicks were already resolved on release. Keep native activation
    // available for keyboard and assistive technologies.
    if(ev.detail===0){
      if(b===fold)toggleRow();
      else submit(indexOf(b),squad.epoch);
    }
  });
  root.addEventListener("contextmenu",ev=>ev.preventDefault());

  function open(source){
    if(!playable()||selection||press||!cards.length)return;
    squad.selecting=true;
    wheel.hidden=false;
    const r=disc.getBoundingClientRect();
    selection={source,x:0,y:0,cx:r.left+r.width/2,cy:r.top+r.height/2,radius:r.width/2,epoch:squad.epoch,i:-1};
    point(0,0);
  }
  function point(x,y){
    const s=selection,d=Math.hypot(x,y),scale=Math.max(1,d/s.radius);
    s.x=x/scale;s.y=y/scale;
    const angle=Math.atan2(x,-y);
    const i=d<s.radius*.29?-1:(Math.round(angle*cards.length/(2*Math.PI))+cards.length)%cards.length;
    dot.hidden=i<0;
    dot.style.transform="translate("+s.x+"px,"+s.y+"px)";
    if(i!==s.i){
      cards[s.i]?.dial.b.classList.remove("hot");
      cards[i]?.dial.b.classList.add("hot");
      s.i=i;
    }
    const m=cards[i]?.member;
    const main=m?m.name:"选择队员";
    const help=!m?"回中取消":!ready(m)?status(m):current(m)?"当前队员":"松开接手";
    const tip=s.source==="key"&&m&&ready(m)&&!current(m)&&m.seat<0&&!m.busy&&!m.destination?
      (m.order==="hold"?"右键跟随":"右键留守"):"";
    if(label.textContent!==main)label.textContent=main;
    if(hint.textContent!==help)hint.textContent=help;
    if(secondary.textContent!==tip)secondary.textContent=tip;
  }
  window.addEventListener("keydown",ev=>{
    if(ev.code==="Escape"&&selection){consume(ev);cancel();return}
    if(selection?.source==="key"&&ev.code.startsWith("Arrow")){
      consume(ev);
      point((Number(ev.code==="ArrowRight")-Number(ev.code==="ArrowLeft"))*selection.radius,
            (Number(ev.code==="ArrowDown")-Number(ev.code==="ArrowUp"))*selection.radius);
      return;
    }
    if(ev.code!=="Tab"||!playable()||ev.defaultPrevented||ev.ctrlKey||ev.altKey||ev.metaKey||
       ev.target?.matches?.("input, textarea, select, [contenteditable=true]"))return;
    consume(ev);
    if(!ev.repeat)open("key");
  },true);
  window.addEventListener("keyup",ev=>{
    if(ev.code!=="Tab"||selection?.source!=="key")return;
    consume(ev);
    if(press)cancel();
    else submit(selection.i,selection.epoch);
  },true);
  window.addEventListener("mousemove",ev=>{
    if(!selection){
      if(ev.target?.nodeType&&root.contains(ev.target))consume(ev);
      return;
    }
    consume(ev);
    const s=selection;
    if(s.source!=="key"||press)return;
    if(n.input.locked)point(s.x+ev.movementX,s.y+ev.movementY);
    else point(ev.clientX-s.cx,ev.clientY-s.cy);
  },true);
  window.addEventListener("mousedown",ev=>{
    if(!selection||ev.button===0&&ev.target?.nodeType&&root.contains(ev.target))return;
    consume(ev);
    if(ev.button===0||ev.button===2)submit(selection.i,selection.epoch,ev.button===2);
    else cancel();
  },true);
  function pad(x,y,held){
    if(held&&!padHeld)open("pad");
    padHeld=held;
    if(selection?.source!=="pad")return;
    if(held)point(x*selection.radius,y*selection.radius);
    else submit(selection.i,selection.epoch);
  }
  function clear(){
    cancel();
    root.hidden=true;
    wasDown=false;
    ui.classList.remove("crew-expanded");
    if(n.game?.state!=="paused"){cards.length=0;padHeld=false}
  }
  function update(){
    if(!playable()){
      if(!root.hidden)clear();
      return;
    }
    if(root.hidden){
      root.hidden=false;
      layoutDirty=true;
      ui.classList.toggle("crew-expanded",!row.hidden);
    }
    if(cards.length!==squad.members.length||cards.some((c,i)=>c.member!==squad.members[i]))populate();
    if(selection&&selection.epoch!==squad.epoch||press&&press.epoch!==squad.epoch)cancel();
    const down=!ready(squad.active);
    if(down&&!wasDown)foldRow(false);
    wasDown=down;
    for(const c of cards)render(c);
    if(selection&&selection.i>=0)point(selection.x,selection.y);
    if(layoutDirty)place();
  }
  const relayout=()=>{cancel();layoutDirty=true};
  window.addEventListener("resize",relayout);
  window.addEventListener("blur",cancel);
  document.addEventListener("visibilitychange",cancel);
  n.events.on("game:state",ev=>{if(ev.state!=="playing")clear()});
  n.events.on("input:device",ev=>{
    layoutDirty=true;
    if(ev.device!=="pad")padHeld=false;
    if(!press&&selection?.source==="pad"&&ev.device!=="pad")cancel();
  });
  if(window.ResizeObserver){
    const observer=new ResizeObserver(()=>{layoutDirty=true});
    observer.observe(tracker);observer.observe(bar);
  }
  return {update,cancel,clear,pad};
}
