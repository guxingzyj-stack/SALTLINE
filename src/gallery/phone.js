// Phone-specific layout for the same WebGL model, role buttons and loadout
// draft as the desktop gallery. Destination is chosen before the preview.
const slFaceIcons=/*@asset roster/icons.json*/null;
function slPhoneFitting(room){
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
 const view=add(quick,'views','视角','view');view.setAttribute('aria-expanded','false');
 view.setAttribute('aria-controls','sf-views');extra.id='sf-views';extra.hidden=true;
 for(const id of ['front','sideHero','rear','action','spin','sun','minus','plus'])extra.append(button(id));
 button('action').innerHTML='姿态';
 const head=make('div','sf-portrait-name',center);
 const portrait=make('div','sf-portrait-nav',center);
 portrait.append(button('role-prev'),button('role-next'));
 make('div','sf-rotate',center,'将手机竖起，查看全身');
 const toast=$('.ah-message');room.append(toast);
 // Pick a slot, browse, then confirm. All edits stay in the existing draft.
 const pickHeader=make('header','sf-head',stock);
 add(pickHeader,'cancel-pick','取消','back');
 const dest=make('h2','',pickHeader);
 stock.prepend(pickHeader);
 const line=make('select','sf-series',$('.ah-stock .ah-pick'));
 line.setAttribute('aria-label','筛选系列');
 for(const i of [-1,3,4,0,1,2])line.add(new Option(i<0?'全部系列':rc6Lines[i],String(i)));
 const meta=make('div','sf-pick-info',panel);
 meta.innerHTML='<div class="sf-code"></div><div class="sf-kind"></div>';
 const tabs=make('nav','sf-tabs',panel);
 const tabNames=['参数','外观','瞄具'];
 const pages=tabNames.map((name,i)=>{
   add(tabs,'page'+i,name);
   return make('section','sf-section',panel)
 });
 const captions=[...panel.querySelectorAll('.ah-capt')];
 pages[0].append($('.ah-sliders'),$('.ah-note'),button('factory'));
 pages[1].append(captions[0],$('.ah-paints'),captions[1],$('.ah-gear'),$('.ah-kit'));
 pages[2].append($('.ah-opt'),button('glassView'),button('live'));
 const commit=make('div','sf-commit',panel);
 const apply=add(commit,'equip','装备并保存');
 const badge=make('small','',commit);
 const title=$('.ah-title');title.append(button('undo'));button('undo').textContent='撤销';
 const number=i=>String(i+1).padStart(2,'0');
 function page(index){
   pages.forEach((p,i)=>{p.hidden=i!==index;button('page'+i).setAttribute('aria-pressed',String(i===index))})
 }
 function menu(open){
   extra.hidden=!open;view.setAttribute('aria-expanded',String(open))
 }
 let slot=0;
 function stage(next,i=slot){
   slot=i;menu(false);room.dataset.stage=next;
   const big=next==='portrait';
   large.innerHTML=big?icon('close')+'退出':icon('wide')+'大图';
   large.setAttribute('aria-label',big?'退出大图':'竖屏大图');
   if(next==='pick'){dest.textContent='选择装备 · '+number(slot);page(0);line.value='-1'}
 }
 function refresh(draft,e,shown,changed,role){
   head.innerHTML='<b>'+role.id+'</b>'+role.name;
   if(room.dataset.stage!=='pick')return;
   const from=draft.ids.indexOf(e.key),other=from!==-1&&from!==slot;
   const valid=shown?.includes(e);
   const before=rc6ByKey.get(draft.ids[slot]);
   $('.sf-code').innerHTML='<b>'+e.code+'</b>'+e.name;
   $('.sf-kind').textContent=rc6Lines[e.line]+'  /  '+e.kind;
   apply.disabled=!valid||from===slot&&!changed;
   apply.textContent=!valid?'请选择款式':from===slot?(changed?'保存修改':'已装备'):
     other?'互换 '+number(slot)+' 与 '+number(from):'装备到 '+number(slot)+' 并保存';
   badge.textContent=valid?'当前 '+number(slot)+'  ·  '+before.code+' '+before.name:'没有符合条件的款式';
 }
 function belt(ids,sel,iconFor){
   swap.setAttribute('aria-label','更换当前装备 '+number(ids.indexOf(sel)));
   $('.ah-belt').innerHTML=ids.map((key,i)=>{
     const e=rc6ByKey.get(key);
     return '<button type="button" data-slot="'+i+'" aria-label="更换 '+number(i)+' '+e.name+'" aria-pressed="'+(sel===key)+'">'+
     '<b>'+number(i)+'</b>'+iconFor(key)+'<span><strong>'+e.code+'</strong><small>'+e.name+'</small></span>'+icon('next')+'</button>'
   }).join('')
 }
 stage('fit');
 return {stage,page,menu,refresh,belt,line,get slot(){return slot},get more(){return !extra.hidden},get picking(){return room.dataset.stage==='pick'}};
}
