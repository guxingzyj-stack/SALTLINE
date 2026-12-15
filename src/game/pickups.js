var xi={
  introSeconds:2.4,retryIntroSeconds:1.1,interactRange:2.2,interactFacing:.45,cutSeconds:2.4,patrol:{
    gull:2,hound:1,wasp:1,mech:1
  },waves:[{
    gull:2,hound:1,wasp:2,mech:1,warden:0
  },{
    gull:3,hound:1,wasp:2,mech:2,warden:1
  },{
    gull:3,hound:2,wasp:2,mech:2,warden:1
  },{
    gull:3,hound:2,wasp:3,mech:2,warden:1
  }],maxAlive:10,spawnStagger:.8,spawnFar:18,pursuitEvery:7,pursuitMinAlive:4,pursuitExtra:5,titleSpeed:1.15,titleFov:50
},lb=slReefTiers(),cs={
  firstDelay:3.5,breather:9,count:n=>Math.min(5+2*n,32),houndShare:n=>Math.min(.42,.18+.025*n),waspShare:n=>n<2?0:Math.min(.32,.14+.025*(n-1)),stagger:n=>Math.max(.35,.9-.04*n),extraAlive:n=>Math.min(6,Math.floor(n/2)),resupply:90,reserveCap:240,heal:35,killScore:{
    gull:100,hound:250,wasp:160,turret:180,mech:320,warden:650
  },waveBonus:500,bestKey:"saltline.holdout.best"
},dT=["北","东北","东","东南","南","西南","西","西北"],Vu={
  intro:"破袭手，这里是控制台。你已抵达 7 号防波堤要塞。四座中继周围部署了自动哨戒炮塔与重装机甲。切断全部四条中继——指挥塔顶、燃料掩体、南区能源站与防波堤北哨。",contact:"它发现你了。小心海鸥、猎犬，还有高速扑来的自爆黄蜂——空中点爆它能连锁炸伤敌群。",cut:["一条中继已熄灭。已从终端回收弹药——机械增援正在向中央广场合围。","两条已熄灭。指挥塔与防波堤高台视野极佳，注意空中黄蜂突袭。","三条已熄灭！重装典狱长已出动，利用燃料掩体与防爆墙绕后打击它的反应核心。"],all:"四条中继全灭！四足首领 IG-00 正在封锁接应船。注意红色独眼和琥珀色穹顶！",bossDown:"铁卫指挥官已摧毁！接应船已靠泊南端梯位，全速撤离！",low:"你中弹很重。躲到集装箱后面喘口气。",done:"破袭手已登船。盐线彻底断网。干得漂亮。"
},VuC={
  intro:"破袭手，这里是控制台。港口主控占据着泊位。切断它的三条上行链路——堆场、仓库、码头。",contact:"它发现你了。侦察无人机、重装机甲和自动炮塔都已上线，注意掩体。",cut:["一条中继已熄灭。它察觉到了——机械增援来袭。","两条已熄灭。重装守护者已投入拦截。"],all:"三条全灭！四足首领 IG-00 正在封锁码头。击毁它后登船！",low:"你中弹很重。躲到钢铁后面喘口气。",done:"破袭手已登船。盐线断网。干得漂亮。"
};// Salvage packs share a pair of instanced meshes across both stages.
// Only the inventory controller commits a change to reserve, never the HUD.
function slAmmoPacks(n,run){
 const T=ut,physics=n.physics,player=n.player,items=[],limit=24;
 const types={
   rifle:{label:"步枪",cap:240,count:12},
   shotgun:{label:"霰弹枪",cap:48,count:2},
   railgun:{label:"磁轨枪",cap:30,count:1},
   lmg:{label:"轻机枪",cap:300,count:18}
 };
 const starters={
   classic:[[-28,6],[-17,-3],[-9.5,15],[7,-13],[16,6]],
   expanded:[[-29.59,15.91],[-18,3],[-10,17],[4,-14],[16,6]]
 };
 const group=new T.Group();group.name="SALTLINE · 弹药回收";n.scene.add(group);
 function build(isPin){
   const vertices=[],normals=[],colors=[],tint=new T.Color();
   function box(x,y,z,w,h,d,color,r=0,bevel=0){
     const g=bevel?y_(w,h,d,bevel):new T.BoxGeometry(w,h,d);
     if(r)g.rotateZ(r);
     g.translate(x,y,z);
     let p=g.attributes.position,no=g.attributes.normal;
     tint.setHex(color);
     for(const i of g.index.array){
       vertices.push(p.getX(i),p.getY(i),p.getZ(i));
       normals.push(no.getX(i),no.getY(i),no.getZ(i));
       colors.push(tint.r,tint.g,tint.b)
     }
     g.dispose()
   }
   const dark=0x18242c,black=0x0b1117,gold=0xf5a72b,steel=0x6d7d82,light=0xffe595;
   if(isPin){
     box(0,0,0,.294,.294,.008,0xffba48,Math.PI/4);
     box(0,0,.006,.258,.258,.006,0x13202b,Math.PI/4);
     for(let j=-1;j<=1;j++){
       const h=j===0?.136:.104;
       box(.055*j,-.004,.012,.034,h,.005,light);
       box(.055*j,h/2-.005,.012,.024,.024,.005,light,Math.PI/4);
       box(.055*j,-.016-h/2,.012,.035,.009,.005,gold)
     }
     for(let j of [-1,1])box(j*.041,-.238,.004,.108,.021,.006,gold,j*.55)
   }else{
     box(0,.137,0,.532,.246,.318,dark,0,.025);
     box(0,.139,0,.541,.161,.328,gold,0,.014);
     box(0,.252,0,.564,.067,.352,0xffb332,0,.018);
     box(0,.217,0,.548,.018,.337,black);
     box(0,.04,0,.552,.046,.334,black,0,.009);
     for(const j of [-1,1]){
       box(j*.199,.157,0,.057,.274,.36,0x253642,0,.009);
       box(j*.274,.124,0,.028,.122,.21,dark,0,.006);
       box(j*.278,.145,0,.036,.042,.158,steel);
       box(j*.09,.305,0,.03,.057,.043,steel);
       box(0,.146,j*.166,.231,.111,.016,dark,0,.006);
       for(let b=-1;b<=1;b++)box(.044*b,.146,j*.178,.023,.072,.007,light,-.19);
       for(let k of [-1,1]){
         box(k*.199,.210,j*.181,.067,.08,.018,steel,0,.005);
         box(k*.199,.210,j*.194,.046,.035,.009,black)
       }
     }
     box(0,.329,0,.218,.034,.044,black,0,.009)
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
   geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   const mat=isPin?new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}):new T.MeshStandardMaterial({vertexColors:true,metalness:.16,roughness:.55,emissive:0x221706});
   const part=new T.InstancedMesh(geo,mat,limit);
   part.name=isPin?"弹药 · 金色标记":"弹药 · 回收盒";part.count=0;
   part.frustumCulled=false;part.castShadow=false;part.receiveShadow=!isPin;
   part.instanceMatrix.setUsage(T.DynamicDrawUsage);
   group.add(part);
   return part
 }
 const packs=build(false),pins=build(true),matrix=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0);
 const point=new T.Vector3(),size=new T.Vector3(),start=new T.Vector3(),end=new T.Vector3();
 const toast=si("div","h-salvage");
 toast.setAttribute?.("role","status");
 n.hud?.root?.appendChild?.(toast);
 let counter=0,until=0,full=false,dirty=true,help=true,reloadId=null;
 function display(text,seconds,style){
   until=run.time+seconds;toast.textContent=text;toast.className="h-salvage visible "+style
 }
 function clear(){
   items.length=0;counter=0;full=false;dirty=true;help=true;reloadId=null;
   packs.count=pins.count=0;group.visible=false;
   until=0;toast.textContent="";toast.className="h-salvage"
 }
 // Project aerial or inaccessible drops onto a nearby connected lane.
 function canStand(x,z){
   if(!physics.nav.isWalkable(x,z))return false;
   const h=physics.groundHeight(x,z,.42);
   if(!Number.isFinite(h)||h<-.02)return false;
   for(const b of physics.boxes){
     if(b.bulletOnly||b.max.y<=h+.015||b.min.y>h+1.78)continue;
     if(x>b.min.x-.37&&x<b.max.x+.37&&z>b.min.z-.37&&z<b.max.z+.37)return false
   }
   return true
 }
 function landing(x,z){
   if(!Number.isFinite(x)||!Number.isFinite(z))return null;
   x=Math.max(-38.8,Math.min(29.25,x));z=Math.max(-28.8,Math.min(28.8,z));
   const src=n.level.playerStart.pos,angle=Math.atan2(player.pos.z-z,player.pos.x-x);
   for(let ring=0;ring<=18;ring++){
     let count=ring?Math.min(32,ring*6):1,radius=.55*ring;
     for(let i=0;i<count;i++){
       const a=angle+6.28318530718*(i%2?-(i+1)/2:i/2)/count;
       const X=x+Math.cos(a)*radius,Z=z+Math.sin(a)*radius;
       if(!canStand(X,Z))continue;
       point.set(X,physics.groundHeight(X,Z,.42),Z);
       if(items.some(it=>it.pos.distanceToSquared(point)<.62))continue;
       if(!physics.nav.findPath(src,point))continue;
       return point.clone()
     }
   }
   return null
 }
 function put(x,z,mult,fixed){
   const pos=landing(x,z);if(!pos)return;
   if(items.length>=limit){
     const index=items.findIndex(it=>!it.fixed);
     if(index<0)return;
     items.splice(index,1)
   }
   const id=++counter,turn=Math.atan2(player.pos.x-pos.x,player.pos.z-pos.z)+.21*Math.sin(id*2.72);
   items.push({pos,mult,id,turn,fixed,created:run.time});
   dirty=true
 }
 function reset(){
   clear();
   for(const [x,z] of starters[run.scenario])put(x,z,1,true);
   group.visible=true;
   render()
 }
 function drop(event){
   const pos=event?.pos||event?.enemy?.pos;
   if(!pos||!player.alive)return;
   const kind=event.enemy?.isBoss?"boss":event.type||event.enemy?.type;
   const mult=kind==="boss"?3:kind==="warden"||kind==="mech"?2:1;
   const angle=Math.atan2(player.pos.z-pos.z,player.pos.x-pos.x);
   const offset=kind==="boss"?6.22:kind==="warden"?2.63:kind==="mech"?1.78:kind==="hound"||kind==="turret"?1.43:0;
   put(pos.x+offset*Math.cos(angle),pos.z+offset*Math.sin(angle),mult,false)
 }
 function render(){
   if(dirty){
     packs.count=items.length;
     for(let j=0;j<items.length;j++){
       const it=items[j];
       point.copy(it.pos);point.y+=.008;
       const scale=1+(it.mult-1)*.16;
       packs.setMatrixAt(j,matrix.compose(point,q.setFromAxisAngle(up,it.turn),size.setScalar(scale)))
     }
     packs.instanceMatrix.needsUpdate=true;dirty=false
   }
   let count=0;
   for(const it of items){
     const d=it.pos.distanceToSquared(player.pos);
     if(d>25*25||d<.48)continue;
     const scale=Math.min(1.62,.88+.054*Math.sqrt(d));
     point.copy(it.pos);point.y+=.79+.06*(it.mult-1)+.045*Math.sin(run.time*3.4+it.id);
     pins.setMatrixAt(count++,matrix.compose(point,n.camera.quaternion,size.setScalar(scale)))
   }
   pins.count=count;
   if(count)pins.instanceMatrix.needsUpdate=true
 }
 function target(w){
   const preferred=w.pending||w.current;
   let choice=null,ratio=Infinity;
   for(const slot of w.slots||[]){
     const type=types[slot.type||slot.id];
     if(!type||!Number.isFinite(slot.reserve)||slot.reserve>=type.cap)continue;
     if(slot.id===preferred)return slot;
     const r=slot.reserve/type.cap;
     if(r<ratio){ratio=r;choice=slot}
   }
   return choice
 }
 function openPath(pos){
   const feet=player.pos;
   start.set(feet.x,feet.y+.58,feet.z);
   end.set(pos.x,pos.y+.26,pos.z);
   return physics.lineOfSight(start,end)
 }
 function step(){
   if(until&&run.time>=until){until=0;toast.className="h-salvage"}
   if(!player.alive)return;
   let blocked=false,near=false;
   const gains={},w=n.weapon;
   for(let j=items.length-1;j>=0;j--){
     const it=items[j];
     if(!it.fixed&&run.time-it.created>90){items.splice(j,1);dirty=true;continue}
     const d=it.pos.distanceToSquared(player.pos);
     if(d>1.8*1.8){
       if(help&&it.fixed&&d<5.25*5.25&&Math.abs(it.pos.y-player.pos.y)<1&&openPath(it.pos))near=true;
       continue
     }
     if(Math.abs(it.pos.y-player.pos.y)>.94||!openPath(it.pos))continue;
     const slot=target(w);
     if(!slot){blocked=true;continue}
     const type=types[slot.type||slot.id],count=Math.min(type.cap-slot.reserve,type.count*it.mult);
     if(slot.id===(w.pending||w.current)&&slot.ammo===0)reloadId=slot.id;
     slot.reserve+=count;gains[slot.id]=(gains[slot.id]||0)+count;
     items.splice(j,1);dirty=true;
     n.events.emit("ammo:picked",{id:slot.id,count,source:it.fixed?"map":"enemy",pos:it.pos.clone()})
   }
   if(reloadId){
     if((w.pending||w.current)!==reloadId)reloadId=null;
     else if(!w.pending){if(w.current===reloadId&&w.ammo===0&&w.reserve>0)w.reloadNow();reloadId=null}
   }
   const ids=Object.keys(gains);
   if(ids.length){
     const msg=ids.map(id=>(types[w.slots.find(s=>s.id===id)?.type||id]?.label||"补给")+" +"+gains[id]).join("  ");
     display(ids.length===1?"已拾取 · "+msg:msg,1.65,"gain");
     help=false;
     n.events.emit("ui:click",{})
   }else if(blocked&&!full){
     display("备弹已满 · 弹药盒已保留",1.6,"full");help=false
   }else if(help&&near&&run.time>.45){
     display("靠近金色弹药盒自动拾取",3.4,"guide");help=false
   }
   full=blocked;
   render()
 }
 return {items,reset,clear,step,drop}
}

