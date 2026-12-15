const rc6Slots=["rifle","pistol","shotgun","railgun","lmg"];
const rc6Default=["bt9","bt4","bt12","bt40","bt86"];
const rc6Lines=["星隼","黑潮","经典","191 原版","191 未来"];
const rc6Finishes=["原厂","苔岩","极夜","赤铜"];
const rc6Catalog=[
 ["fx1",0,"XF-01","蜂鸟","冲锋枪","rifle",19,920,26,182],
 ["fx2",0,"XF-02","夜鸮","卡宾枪","rifle",24,780,30,150],
 ["fx3",0,"XF-03","游隼","步枪","rifle",29,680,32,160],
 ["fx4",0,"XF-04","远星","精确射手","railgun",84,128,12,30],
 ["fx5",0,"XF-05","雷隼","下挂卡宾","rifle",27,640,30,150],
 ["fx6",0,"XF-06","磐石","轻机枪","lmg",22,750,75,225],
 ["bt9",1,"PAC-9","夜航","步枪","rifle",26,720,30,150],
 ["bt4",1,"PAC-4","短鳍","手枪","pistol",34,420,15,Infinity],
 ["bt12",1,"BR-12","破门","霰弹枪","shotgun",18,86,8,32],
 ["bt40",1,"SR-40","极光","磁轨枪","railgun",125,54,5,20],
 ["bt86",1,"MG-86","风暴","轻机枪","lmg",21,720,60,180],
 ["old9",2,"PAC-9","长岸","步枪","rifle",26,720,30,150],
 ["old4",2,"PAC-4","水手长","手枪","pistol",34,420,15,Infinity],
 ["old12",2,"BR-12","破门原型","霰弹枪","shotgun",18,86,8,32],
 ["old40",2,"SR-40","磁轨原型","磁轨枪","railgun",125,54,5,20]
,
 ...[3,4].flatMap(line=>["隼翼","风切","长堤","望海","鸣潮","铁幕"].map((name,i)=>{
   const dark=line===3,n=i+1,group=["冲锋枪","卡宾枪","步枪","精确射手","下挂卡宾","轻机枪"][i];
   const type=n===6?"lmg":n===4?"railgun":"rifle";
   return [(dark?"g":"n")+n,line,(dark?"191-A":"191-F")+n,dark?name:["流光","寒星","曙光","远岚","星潮","昼蚀"][i],group,type,...(dark?
     [[20,870,26,182],[25,740,30,150],[30,650,32,160],[88,122,12,30],[28,604,30,150],[23,715,75,225]]:
     [[18,960,28,180],[23,816,32,160],[28,704,32,160],[82,131,12,30],[26,662,32,150],[21,780,78,225]])[i]]
 }))
].map(([key,line,code,name,kind,type,damage,rpm,magSize,reserve])=>Object.freeze({key,line,code,name,kind,type,group:line===0||line>=3?+key.slice(-1):0,reserve,
 base:Object.freeze({damage,rpm,magSize,stability:100,finish:0,optic:line===0?+key.slice(-1):0})}));
const rc6ByKey=new Map(rc6Catalog.map(v=>[v.key,v]));
function rc8AngleFor(o,t){return o?[0,57,43,37,24,53,46][o]:t==="railgun"?26:52}
function rc7Bonus(ids){return ids?.some(k=>rc6ByKey.get(k)?.group===5)}
const rc7Scopes=["原装","微型全息","智能变倍","综合战术","远程热像","火控全息","宽视重型"];
function rc6GeoFor(key,optic){
 const e=rc6ByKey.get(key);
 if(!e)throw Error("Unknown armory entry");
 return e.group||optic?BTGame.rc7Object(e,optic??e.base.optic).geo:e.line===2?BTGame.rc6LegacyGeo(e.type):BTGame.getGeo(e.type);
}
function rc6FitFor(e,optic){
 if(e.group||optic)return BTGame.rc7Object(e,optic??e.base.optic).fit;
 if(e.line===2)return BTGame.rc6LegacyPose[e.type];
 return null
}
function rc6Bounds(e){
 const t=e.base;
 return {damage:[Math.max(1,Math.round(.5*t.damage)),Math.round(t.damage*1.65),1],rpm:[Math.round(t.rpm*.6),Math.min(1200,Math.round(t.rpm*1.42)),1],
 magSize:[Math.max(1,Math.round(.5*t.magSize)),Math.round(t.magSize*1.65),1],stability:[65,140,1],finish:[0,3,1],optic:[0,6,1]};
}
function rc6Tune(entry,values){
 const res={},ranges=rc6Bounds(entry);
 for(const [k,[min,max]] of Object.entries(ranges)){
   let val=values?.[k];if(k==="optic"&&(!Number.isInteger(val)||val<0||val>6))val=entry.base.optic;res[k]=Number.isFinite(val)?Math.min(max,Math.max(min,Math.round(val))):entry.base[k]
 }
 return res
}
function rc6Clean(src){
 const ids=[],tune={};
 for(const id of (Array.isArray(src?.ids)?src.ids.slice(0,5):[])){
   ids.push(rc6ByKey.has(id)&&!ids.includes(id)?id:null)
 }
 for(let i=0;i<5;i++)if(!ids[i])ids[i]=!ids.includes(rc6Default[i])?rc6Default[i]:rc6Default.find(k=>!ids.includes(k));
 for(const rec of rc6Catalog){
   const val=rc6Tune(rec,src?.tune?.[rec.key]);
   if(Object.keys(val).some(k=>rec.base[k]!==val[k]))tune[rec.key]=val;
 }
 return {ids,tune,gear:slOrbList.some(o=>o.id===src?.gear)?src.gear:"auto"}
}
function rc6Create(n,bind){
 const key="saltline.armory.v2";let src=null;
 try{src=JSON.parse(localStorage.getItem(key))}catch{}
 if(!Array.isArray(src?.ids)){
   try{
    const old=JSON.parse(localStorage.getItem("saltline.armory.v1"));
    if(Array.isArray(old?.ids)){
      for(const item of rc6Catalog){
        const saved=old.tune?.[item.key];
        if(saved&&typeof saved==="object")saved.optic=saved.optic===1?item.group:saved.optic===0?0:item.base.optic
      }
      src=old
    }
   }catch{}
 }
 let state=rc6Clean(src);
 return {catalog:rc6Catalog,stored:true,get state(){return rc6Clean(state)},
   apply(value){
     if(n.game?.state&&n.game.state!=="title")return false;
     const next=rc6Clean(value);
     bind(next);
     state=next;
     try{localStorage.setItem(key,JSON.stringify(next));this.stored=true}catch{this.stored=false}
     n.events?.emit("rc6:loadout",{slots:n.weapon?.slots});
     return true
   }
 }
}
function rc6Supply(slots,rifle,shot,rail,heavy,limit=240){
 for(const slot of slots){
  const type=slot.type||slot.id,top={rifle:limit,shotgun:48,railgun:30,lmg:300}[type],add={rifle,shotgun:shot,railgun:rail,lmg:heavy}[type];
  if(Number.isFinite(slot.reserve)&&add&&slot.reserve<top)slot.reserve=Math.min(top,slot.reserve+add)
 }
}
function rc6LowSupply(n){
 const sl=n.weapon?.slots||[];
 return sl.some(slot=>Number.isFinite(slot.reserve)&&slot.reserve<({rifle:45,shotgun:8,railgun:5,lmg:50}[slot.type||slot.id]||0))
}

