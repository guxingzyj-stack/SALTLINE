// Stage edits in the dialog. Only confirmation changes future deployments.
function slCrewSetup(n,squad,names,refresh){
  if(squad.settingUp||n.game.state!=='title')return;
  const settings=n.game.menus.settings,cold=settings.mode==='cold';
  const key=cold?'coldCrew':'crew',config=n.armory.state;
  let count=settings[key]??(cold?4:1),editing=-1;
  const roles=slCrewRoles(settings),picks=roles.map((role,i)=>slCrewPair(role,i,settings,config)[1]);
  const panel=si('dialog','sl-lineup'),icon=slTitleStack().icon;
  const mode=cold?'冷链抢运':settings.mode==='holdout'?'无尽固守':'任务行动';
  const two=()=>cold||count>1;
  const button=(css,html)=>{
    const el=si('button',css,html);el.type='button';return el
  };
  panel.setAttribute('aria-labelledby','lu-title');
  panel.setAttribute('aria-describedby','lu-help');
  panel.innerHTML='<header><div class="lu-title">'+icon('crew')+
    '<h2 id="lu-title" tabindex="-1" autofocus>小队编成</h2><small aria-live="polite"></small></div>'+
    '<div class="sl-count" role="group" aria-label="出发人数"></div></header>'+
    '<section class="lu-squad"><div class="lu-head"><span>行动队员</span><span>角色</span><span>职业标配</span><span>自选装备</span></div>'+
    '<div class="sl-rows"></div></section>'+
    '<section class="lu-picker" hidden><nav aria-label="筛选自选装备"></nav><div class="lu-grid"></div></section>'+
    '<footer><p id="lu-help" aria-live="polite"></p><button type="button" value="cancel">取消</button>'+
    '<button type="button" value="ok">确认编队'+icon('deploy')+'</button></footer>';
  const find=sel=>panel.querySelector(sel),counts=find('.sl-count'),rows=find('.sl-rows');
  const title=find('h2'),note=find('.lu-title small'),help=find('#lu-help');
  const cancel=find('[value=cancel]'),confirm=find('[value=ok]'),picker=find('.lu-picker');
  const grid=find('.lu-grid'),tabs=find('.lu-picker nav'),plan=find('.lu-squad');
  function item(parent,art,style){
    const e=rc6ByKey.get(art),phase=e.group===5,short=style==='list'?e.name:e.kind;
    parent.dataset.art=art;
    const pic=si('img');pic.alt='';pic.draggable=false;
    pic.src=rc6Icon(art,config.tune[art]?.optic);
    const description=si('span','lu-item-name','<b>'+e.code+'</b><small>'+short+
      (phase?'<em>榴弹</em>':'')+'</small>');
    parent.replaceChildren(pic,description);
    parent.title=e.code+' '+e.name+' · '+e.kind+(phase?' · 支持相位榴弹':'');
  }
  function choose(i){
    const first=slCrewStandard[roles[i]],current=picks[i];
    editing=i;counts.hidden=plan.hidden=confirm.hidden=true;picker.hidden=false;
    title.textContent='自选装备';note.textContent=names[i]+'　/　'+slRoleIndex.get(roles[i]).name;
    help.textContent='点选后返回编队。标有「榴弹」的装备可使用相位榴弹。';
    cancel.textContent='返回编队';
    const filters=[['全部',()=>true],['常用',e=>config.ids.includes(e.key)],['榴弹',e=>e.group===5],
      ['步枪',e=>e.group!==5&&e.type==='rifle'&&e.group!==1],['精确',e=>e.type==='railgun'],
      ['其他',e=>e.group===1||['pistol','shotgun','lmg'].includes(e.type)]];
    const priority=e=>e.key===current?-1:config.ids.includes(e.key)?0:1;
    const list=rc6Catalog.filter(e=>e.key!==first).sort((a,b)=>priority(a)-priority(b));
    function filter(active,test){
      for(const tab of tabs.children)tab.setAttribute('aria-pressed',String(tab===active));
      grid.replaceChildren();
      for(const e of list.filter(test)){
        const b=button('lu-option');
        item(b,e.key,'list');
        b.setAttribute('aria-label',b.title);
        b.setAttribute('aria-pressed',String(e.key===current));
        b.onclick=()=>{picks[i]=e.key;back()};
        grid.append(b)
      }
      grid.scrollTop=0
    }
    tabs.replaceChildren();
    for(const [label,test] of filters){
      const b=button('',label);
      b.onclick=()=>filter(b,test);tabs.append(b)
    }
    filter(tabs.firstChild,filters[0][1]);tabs.firstChild.focus({preventScroll:true})
  }
  function back(){
    const id=editing;editing=-1;
    counts.hidden=plan.hidden=confirm.hidden=false;picker.hidden=true;
    cancel.textContent='取消';title.textContent='小队编成';
    const scroll=plan.scrollTop;draw();plan.scrollTop=scroll;
    rows.children[id].querySelector('.lu-loadout').focus({preventScroll:true})
  }
  function draw(){
    for(const btn of counts.children)btn.setAttribute('aria-pressed',String(+btn.value===count));
    note.textContent=mode+'　/　'+(count===1?'独自出发':(count-1)+' 名 AI 队友');
    panel.classList.toggle('lu-solo',!two());
    help.textContent=two()?'标配随角色变化，点右侧装备可更换第二把。':'单人行动沿用「角色配装」中的五个装备位。';
    rows.replaceChildren();
    for(let i=0;i<count;i++){
      const row=si('div'),who=names[i];
      const badge=si('span','lu-member','<i>0'+(i+1)+'</i>'+slCrewPortrait(roles[i])+
        '<b>'+who+'</b><small>'+(i?'AI':'队长')+'</small>');
      row.append(badge);
      const base=si('span','lu-issued'),pick=button('lu-loadout');
      function redraw(){
        const first=slCrewStandard[roles[i]];
        if(picks[i]===first)picks[i]=slCrewPair(roles[i],i,settings,config)[1];
        item(base,first);item(pick,picks[i]);pick.insertAdjacentHTML('beforeend',icon('arrow'));
        pick.setAttribute('aria-label',who+' 更换自选装备，当前 '+pick.title)
      }
      if(i){
        const group=si('span','lu-choice'),prev=button('lu-prev',icon('arrow'));
        const next=button('sl-job','<span></span>'+icon('arrow'));
        prev.setAttribute('aria-label',who+' 上一个角色');
        function step(dir){
          if(dir){
            const options=slHeroRoster.map(r=>r.id).filter(id=>id===roles[i]||!roles.slice(0,count).includes(id));
            const role=options[(options.indexOf(roles[i])+dir+options.length)%options.length];
            const duplicate=roles.indexOf(role);
            if(duplicate>=count)roles[duplicate]=roles[i];
            roles[i]=role;
            badge.querySelector('.sl-portrait').outerHTML=slCrewPortrait(role);
            redraw()
          }
          const name=slRoleIndex.get(roles[i]).name;
          next.querySelector('span').textContent=name;
          next.setAttribute('aria-label',who+' '+name+'，切换角色')
        }
        prev.onclick=()=>step(-1);next.onclick=()=>step(1);
        group.onkeydown=ev=>{
          if(ev.key!=='ArrowLeft'&&ev.key!=='ArrowRight')return;
          ev.preventDefault();ev.stopPropagation();
          if(!ev.repeat)step(ev.key==='ArrowLeft'?-1:1)
        };
        group.append(prev,next);row.append(group);step(0)
      }else{
        const leader=si('span','sl-job','<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 9V6a4 4 0 0 1 8 0v3M4 9h12v9H4zm6 3v3"/></svg>');
        leader.append(slRoleIndex.get(roles[i]).name);row.append(leader)
      }
      if(two()){
        pick.onclick=()=>choose(i);redraw();row.append(base,pick)
      }else row.append(si('span','lu-armory','沿用角色配装　·　5 件'));
      rows.append(row)
    }
  }
  for(let i=1;i<=4;i++){
    const btn=button('',i===1?'单人':i+' 人');btn.value=i;
    btn.onclick=()=>{count=i;draw()};counts.append(btn)
  }
  confirm.onclick=()=>{
    settings[key]=count;settings.crewPicks=picks;settings.crewRoles=roles;
    delete settings.crewSlots;cc(settings);refresh();panel.close()
  };
  cancel.onclick=()=>editing<0?panel.close():back();
  panel.oncancel=ev=>{if(editing>=0){ev.preventDefault();back()}};
  panel.onclose=()=>{squad.settingUp=false;panel.remove()};
  draw();squad.settingUp=true;
  (document.fullscreenElement||document.webkitFullscreenElement||document.body).appendChild(panel);
  panel.showModal()
}
