// Shared touch and desktop studio. Only the phone requests orientation changes.
const slFaceIcons=/*@asset roster/icons.json*/null;
function slFitting(room){
 const $=sel=>room.querySelector(sel),button=id=>$('[data-act="'+id+'"]');
 const make=(tag,cls,parent,text='')=>{
   const el=document.createElement(tag);el.className=cls;el.textContent=text;
   parent.appendChild(el);return el
 };
 const paths={
  back:'M15 5L8 12l7 7',wide:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M12 8v8M9 11l3-3 3 3',
  reset:'M4 10a8 8 0 1 1 2 8M4 4v6h6',view:'M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  next:'M9 5l7 7-7 7',close:'M5 5l14 14M19 5L5 19'
 };
 const icon=id=>'<svg class="sf-svg" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[id]+'"/></svg>';
 const add=(parent,id,label,glyph)=>{
   const b=make('button','',parent);b.type='button';b.dataset.act=id;
   b.innerHTML=(glyph?icon(glyph):'')+label;return b
 };
 room.classList.add('sl-fitting');
 const center=$('.ah-center'),roster=$('.ah-roster'),stock=$('.ah-stock'),panel=$('.ah-panel'),deck=$('.ah-deck');
 const left=make('aside','sf-people',room),top=make('header','sf-head',left);
 top.appendChild(button('back'));button('back').innerHTML=icon('back')+'返回';
 make('h2','',top,'出战角色');
 left.appendChild(roster);
 for(const {id} of slHeroRoster){
   const target=button('role-'+id),pic=document.createElement('img');
   pic.src='data:image/webp;base64,'+slFaceIcons[id];pic.alt='';pic.draggable=false;
   target.prepend(pic)
 }
 const slots=make('div','sf-head',deck);slots.innerHTML='<h2>出战装备</h2>';
 const swap=add(slots,'change-current','<small>点按更换</small>');
 deck.prepend(slots);
 const quick=make('div','sf-quick',center),extra=make('div','sf-extra',center);
 const large=button('solo'),reset=button('reset');
 large.innerHTML=icon('wide')+'大图';reset.innerHTML=icon('reset');reset.setAttribute('aria-label','复位');
 quick.append(large,reset);
 const view=add(quick,'views','视角','view');
 for(const id of ['front','sideHero','rear','action','spin','sun','minus','plus'])extra.append(button(id));
 button('action').innerHTML='姿态';
 const motion=add(quick,'motions','动作'),inspect=add(quick,'details','结构特写');
 const bar=make('div','sf-bar',center);
 bar.append(motion,inspect);
 const moves=make('div','sf-extra sf-motions',center);
 const cuts=make('div','sf-extra sf-details',center);
 const choices=[['idle','待命'],['ready','战斗'],['walk','行走'],['strafe','侧移'],['crouch','蹲行'],['sprint','冲刺'],['reload','换弹'],['gait','步态循环']];
 for(const [id,label] of choices)add(moves,'motion-'+id,label);
 for(const opt of $('.ah-section').options)if(opt.value)add(cuts,'view-'+opt.value,opt.textContent);
 const popups={views:[view,extra],motions:[motion,moves],details:[inspect,cuts]};
 for(const [key,[trigger,content]] of Object.entries(popups)){
   content.id='sf-'+key;trigger.setAttribute('aria-controls',content.id);
   content.setAttribute('role','group');content.setAttribute('aria-label',trigger.textContent)
 }
 const head=make('div','sf-portrait-name',center);
 const portrait=make('div','sf-portrait-nav',center);
 portrait.append(button('role-prev'),button('role-next'));
 const hint=make('div','sf-rotate',center,'竖起手机查看全身');
 const toast=$('.ah-message');room.append(toast);
 // Pick a slot, browse, then confirm. All edits stay in the existing draft.
 const pickHeader=make('header','sf-head',stock);
 add(pickHeader,'cancel-pick','取消','back');
 const dest=make('h2','',pickHeader);
 stock.prepend(pickHeader);
 const line=make('select','sf-series',$('.ah-stock .ah-pick'));
 line.setAttribute('aria-label','筛选系列');
 for(const i of [-1,3,4,0,1,2])line.add(new Option(i<0?'全部系列':rc6Lines[i],String(i)));
 const meta=make('div','sf-pick-info',center);
 meta.innerHTML='<div class="sf-code"></div><div class="sf-kind"></div>';
 const tabs=make('nav','sf-tabs',center);
 tabs.setAttribute('aria-label','调整当前款式');
 const tabNames=['参数','外观','瞄具'];
 const pages=tabNames.map((name,i)=>{
   add(tabs,'page'+i,name).setAttribute('aria-controls','sf-page'+i);
   return make('section','sf-section',panel)
 });
 const tools=make('div','sf-panel-head',panel),title=make('h3','',tools);
 tools.append(button('undo'));button('undo').textContent='撤销';
 add(tools,'hide-panel','收起','close');
 panel.prepend(tools);
 pages.forEach((p,i)=>p.id='sf-page'+i);
 const captions=[...panel.querySelectorAll('.ah-capt')];
 pages[0].append($('.ah-sliders'),$('.ah-note'));
 const factory=button('factory');
 tools.insertBefore(factory,button('undo'));factory.textContent='复原';factory.setAttribute('aria-label','本款复原');
 pages[1].append(captions[0],$('.ah-paints'),captions[1],$('.ah-gear'),$('.ah-kit'));
 pages[2].append($('.ah-opt'),button('glassView'),button('live'));
 const commit=make('div','sf-commit',center);
 center.append(panel);
 const apply=add(commit,'equip','装备并保存');
 const badge=make('small','',commit);
 // The read-only meter never handles gestures. All changes require a button.
 for(const input of panel.querySelectorAll('input[data-stat]')){
   const row=make('div','sf-stat',input.parentNode.parentNode);
   const label=input.parentNode;row.append(label);input.hidden=true;
   if(input.dataset.stat==='rpm')label.querySelector('span').textContent='射速 / 分';
   const step=(name,delta)=>{
     const key=input.dataset.stat;
     const b=add(row,'adjust-'+key+(delta<0?'-down':'-up'),name);
     b.setAttribute('aria-label',(delta<0?'减少':'增加')+input.getAttribute('aria-label'));
     b.dataset.delta=delta;
   };
   step('−',-1);step('＋',1);
 }
 const number=i=>String(i+1).padStart(2,'0');
 let active=-1,opened='';
 function page(index=-1){
   active=index;title.textContent=tabNames[index]||'';
   room.dataset.panel=String(index);factory.hidden=index!==0;
   room.classList.toggle('sf-open',index>=0);
   pages.forEach((p,i)=>{
     p.hidden=i!==index;button('page'+i).setAttribute('aria-pressed',String(i===index));
     button('page'+i).setAttribute('aria-expanded',String(i===index));
   })
 }
 function menu(id){
   opened=id||'';
   for(const [key,[trigger,content]] of Object.entries(popups)){
     content.hidden=key!==id;trigger.setAttribute('aria-expanded',String(id===key))
   }
 }
 function pose(id){
   for(const [key,label] of choices){
     button('motion-'+key).setAttribute('aria-pressed',String(key===id));
     if(key===id)motion.textContent=id==='idle'?'动作':label
   }
 }
 function closeup(id){
   for(const el of cuts.children)el.setAttribute('aria-pressed',String(el.dataset.act==='view-'+(id||'all')));
   inspect.textContent=id&&id!=='all'?button('view-'+id).textContent:'结构特写'
 }
 let slot=0,source='fit',returnPanel=-1;
 function stage(next,i){
   if(next==='portrait'){source=room.dataset.stage;returnPanel=active}
   const returning=room.dataset.stage==='portrait';
   menu();room.dataset.stage=next;
   const big=next==='portrait';
   if(next==='fit')quick.append(reset,view);
   else bar.append(view,reset);
   large.innerHTML=big?icon('close')+'退出':icon('wide')+'大图';
   large.setAttribute('aria-label',big?'退出大图':'打开大图');
   page(returning&&next==='pick'?returnPanel:-1);
   if(next==='pick'&&i!==undefined){slot=i;dest.textContent='装备 · '+number(slot);line.value='-1'}
 }
 function refresh(draft,e,shown,changed,role){
   const hero=room.classList.contains('rc12-try');
   head.innerHTML=hero?'<b>'+role.id+'</b>'+role.name:'<b>'+e.code+'</b>'+e.name;
   hint.hidden=!hero||!room.classList.contains('sf-touch');
   for(const side of ['prev','next'])button('role-'+side).setAttribute('aria-label',(side==='prev'?'上一':'下一')+(hero?'位角色':'款装备'));
   if(room.dataset.stage!=='pick')return;
   const from=draft.ids.indexOf(e.key),other=from!==-1&&from!==slot;
   const valid=shown?.includes(e);
   const before=rc6ByKey.get(draft.ids[slot]);
   $('.sf-code').innerHTML='<b>'+e.code+'</b>'+e.name;
   $('.sf-kind').textContent=rc6Lines[e.line]+'  /  '+e.kind;
   apply.disabled=!valid||from===slot&&!changed;
   apply.textContent=!valid?'请选择款式':from===slot?(changed?'保存修改':'已装备'):
     other?'互换 '+number(slot)+' 与 '+number(from):'装备到 '+number(slot)+' 并保存';
   badge.textContent=valid?'当前 '+number(slot)+' · '+before.code:'暂无匹配';
 }
 function belt(ids,sel,iconFor){
   swap.setAttribute('aria-label','更换当前装备 '+number(ids.indexOf(sel)));
   $('.ah-belt').innerHTML=ids.map((key,i)=>{
     const e=rc6ByKey.get(key);
     return '<button type="button" data-slot="'+i+'" aria-label="更换 '+number(i)+' '+e.name+'" aria-pressed="'+(sel===key)+'">'+
     '<b>'+number(i)+'</b>'+iconFor(key)+'<span><strong>'+e.code+'</strong><small>'+e.name+'</small></span>'+icon('next')+'</button>'
   }).join('')
 }
 stage('fit');pose('idle');closeup('');
 return {stage,page,menu,refresh,belt,line,pose,closeup,get slot(){return slot},
   get more(){return opened},get tab(){return active},get source(){return source},
   get picking(){return room.dataset.stage==='pick'}};
}
