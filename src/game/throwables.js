function slOrbVisuals(n){
 const T=ut,V=T.Vector3,PI=Math.PI,TAU=2*PI,up=new V(0,1,0),C=new T.Color();
 const scene=new T.Group(),preview=new T.Group(),active=new T.Group();
 scene.name="SALTLINE · 相位球";preview.name="落点预览";scene.add(preview,active);n.scene.add(scene);
 const mat=(color,alpha=1,light=false)=>new T.MeshBasicMaterial({
    color,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1,side:T.DoubleSide,blending:light?T.AdditiveBlending:T.NormalBlending,toneMapped:false
  });
 const mesh=(to,geo,m)=>{let o=new T.Mesh(geo,m);to.add(o);return o};
 const inst=(to,geo,m,total)=>{
   const o=new T.InstancedMesh(geo,m,total);
   o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);to.add(o);return o
 };
 const ico=new T.IcosahedronGeometry(1,1),sparkle=new T.OctahedronGeometry(1),panel=new T.BoxGeometry(1,1,1);
 const loop=new T.RingGeometry(.98,1,72),thin=new T.RingGeometry(.985,1,64),target=new T.RingGeometry(.79,1,48);
 const shell=new T.SphereGeometry(.134,16,9,0,TAU,0,1.12),rim=new T.TorusGeometry(.137,.009,5,24),core=new T.IcosahedronGeometry(.122,1);
 const outer=new T.MeshStandardMaterial({metalness:.52,color:0x2c3f4f,roughness:.31,emissive:0x10151b});
 const aura=mat(0xffffff,.96),dotMat=mat(0xffffff,1),dots=inst(preview,ico,dotMat,75),circle=mesh(preview,target,aura);
 const fan=mesh(preview,thin,mat(0xffffff,.47)),center=mesh(preview,ico,aura);
 const temp=new T.Object3D(),plain=new T.Quaternion(),matrix=new T.Matrix4(),scl=new V(),pt=new V(),aux=new V();
 const smokeCanvas=document.createElement("canvas");smokeCanvas.width=smokeCanvas.height=96;
 const ctx=smokeCanvas.getContext("2d"),fade=ctx.createRadialGradient(48,48,0,48,48,48);
 for(const [d,opacity] of [[0,1],[.32,.89],[.65,.44],[.88,.086],[1,0]])fade.addColorStop(d,"rgba(255,255,255,"+opacity+")");
 ctx.fillStyle=fade;ctx.fillRect(0,0,96,96);
 const cloudTexture=new T.CanvasTexture(smokeCanvas);
 function hidePath(){preview.visible=false}
 hidePath();
 function path(tr,spec,abort){
   const col=abort||!tr.ok?"#ff6157":spec.tint;
   preview.visible=true;
   dotMat.color.set(col).multiplyScalar(1.8);aura.color.set(col).multiplyScalar(1.38);
   fan.material.color.set(col);
   let count=0;
   for(let i=1;i<tr.count-1;i++){
     const p=tr.points[i],distance=p.distanceTo(tr.points[0]);
     if(distance<1.2)continue;
     const rad=Math.min(.089,.018+distance*.003)*(i%3===0?1.26:.87);
     dots.setMatrixAt(count++,matrix.compose(p,plain,scl.setScalar(rad)))
   }
   dots.count=count;dots.instanceMatrix.needsUpdate=true;
   pt.copy(tr.at).addScaledVector(tr.normal,.052);
   circle.position.copy(pt);circle.scale.setScalar(.38+.065*Math.sin(n.time.t*7));
   circle.quaternion.setFromUnitVectors(aux.set(0,0,1),tr.normal);
   fan.position.copy(pt);fan.quaternion.copy(circle.quaternion);
   fan.scale.setScalar(spec.radius);fan.visible=!abort&&tr.ok&&tr.normal.y>.65;
   center.position.copy(pt);center.scale.setScalar(.075)
 }
 function newGroup(entry,name){
   const group=new T.Group();group.name=name;entry.group=group;active.add(group);return group
 }
 function send(f){
   const group=newGroup(f,"飞行 · "+f.spec.name),item=f.model=new T.Group();group.add(item);
   const bright=mat(f.spec.tint);bright.color.multiplyScalar(2.7);
   mesh(item,core,bright);
   const cap=mesh(item,shell,outer);const cap2=mesh(item,shell,outer);cap2.rotation.x=PI;
   const hoops=mesh(item,rim,bright);hoops.rotation.x=PI/2;
   for(const sign of [-1,1]){
     const line=mesh(item,rim,bright);line.scale.setScalar(.83);line.rotation.x=PI/2;line.position.y=sign*.078
   }
   if(f.spec.phase){
     const glow=mesh(item,ico,mat(f.spec.tint,.19,true));glow.scale.setScalar(.215);
     const orbit=mesh(item,target,mat(f.spec.tint,.8,true));orbit.scale.setScalar(.249);
     f.ring=orbit;
   }
   f.trail=inst(group,ico,mat(f.spec.tint,.7,true),9);
   f.trail.count=0;item.visible=false
 }
 function flight(f){
   const tr=f.tr;f.model.position.copy(f.tip);
   f.model.visible=f.age>.044;f.model.rotation.set(f.age*8,.4+f.age*9,1.05);
   if(f.ring)f.ring.rotation.y=f.age*14;
   let count=0;
   for(let j=0;j<9;j++){
     const k=(f.age-.011*(j+1))/.046;
     if(k<.79)break;
     let i=Math.floor(k);
     pt.lerpVectors(tr.points[i],tr.points[i+1],k-i);
     f.trail.setMatrixAt(count++,matrix.compose(pt,plain,scl.setScalar((f.ring ? .113 : .073)*(1-j/10))))
   }
   f.trail.count=count;f.trail.instanceMatrix.needsUpdate=true
 }
 function field(z){
   const spec=z.spec,tint=spec.tint;
   const group=newGroup(z,"作用区 · "+spec.name);group.position.copy(z.pos);
   z.center=z.pos.clone();
   if(spec.id==="smoke"){
     z.center.y+=1.12;z.puffs=[];
     for(let i=0;i<14;i++){
       const m=new T.SpriteMaterial({color:[0xa7b7c4,0x758a9c,0xcad3de,0x95a9b9][i%4],map:cloudTexture,depthWrite:false,transparent:true,opacity:.03});
       const cloud=new T.Sprite(m);cloud.renderOrder=2+i%3;group.add(cloud);z.puffs.push(cloud)
     }
     animate(z);return
   }
   z.halo=mesh(group,loop,mat(tint,.83,true));z.halo.rotation.x=-PI/2;
   z.wave=mesh(group,thin,mat(tint,.8,true));z.wave.rotation.x=-PI/2;
   z.seed=mesh(group,ico,mat(tint,.85,true));z.seed.material.color.multiplyScalar(1.7);
   z.motes=inst(group,spec.id==="mend"?panel:sparkle,mat(tint,.9,true),spec.id==="mend"?32:42);
   if(spec.id==="arc"){
     z.links=[];z.wire=group.userData.wire=new T.BufferGeometry();
     const a=new T.Float32BufferAttribute(new Float32Array(12*12*2*3),3);a.setUsage(T.DynamicDrawUsage);
     z.wire.setAttribute("position",a);z.wire.setDrawRange(0,0);
     z.bolts=new T.LineSegments(z.wire,new T.LineBasicMaterial({color:tint,transparent:true,opacity:.88,blending:T.AdditiveBlending,depthWrite:false}));
     z.bolts.material.color.multiplyScalar(2.5);z.bolts.frustumCulled=false;group.add(z.bolts)
   }
   animate(z)
 }
 function spark(z,where){if(z.links.length<10)z.links.push({to:where.clone().sub(z.pos),until:z.age+.28})}
 function animate(z){
   const {spec:s,age:a}=z,life=a/s.duration,r=s.radius,fadeOut=Math.min(1,Math.max(0,(s.duration-a)*2.9)),size=Math.min(1,.1+a*3.4);
   if(s.id==="smoke"){
     for(let j=0;j<z.puffs.length;j++){
       const c=z.puffs[j],u=j*2.4+a*(j%2?.29:-.21),rad=2.32*size*((j*23)%14)/13;
       c.position.set(rad*Math.cos(u),.3+size*(.24+(j%5)*.48)+.19*Math.sin(u*2),rad*Math.sin(u));
       c.scale.setScalar(size*(5.1+.4*(j%4)+.44*Math.sin(2*u)));c.material.opacity=.8*fadeOut*size
     }
     return
   }
   const pulse=s.id==="pulse",mend=s.id==="mend",frost=s.id==="frost",arc=s.id==="arc";
   const phase=pulse?life:(a*(arc?2:.78))%1,reach=r*(pulse?1-(1-life)**3:size);
   z.halo.scale.setScalar(reach);z.halo.material.opacity=(pulse?1-life:.6)*fadeOut;
   z.wave.scale.setScalar(r*(.1+.9*phase)*size);z.wave.position.y=.08+.16*phase;
   z.wave.material.opacity=(1-phase)*fadeOut;
   z.seed.position.y=pulse ? .1 :.45+.08*Math.sin(a*5);z.seed.rotation.set(a,2*a,a*.7);
   z.seed.scale.setScalar(pulse?1.3*(1-life)**3+.015:.127+.039*Math.sin(6.283*phase));z.seed.material.opacity=fadeOut*.9;
   const effects=z.motes,count=mend?16:42;
   let index=0;
   for(let j=0;j<count;j++){
     const ang=j*2.39996+(pulse?0:a*(frost ? .06 :.24));
     const rise=(j*.2487+a*.63)%1,rad=reach*(.25+.73*((j*19)%43)/42);
     temp.position.set(Math.cos(ang)*rad,pulse?Math.sin(Math.PI*life)*(1+(j%6)*.44):.04+rise*(frost ? .44 :mend?1.98:1.08),Math.sin(ang)*rad);
     if(mend){
       temp.quaternion.copy(n.camera.quaternion);
       for(let k=0;k<2;k++){
         temp.scale.set(k?.058:.211,k?.211:.058,.038).multiplyScalar(.82+.25*Math.cos(rise*4));
         temp.updateMatrix();effects.setMatrixAt(index++,temp.matrix)
       }
     }else{
       if(pulse)temp.quaternion.setFromUnitVectors(up,pt.copy(temp.position).normalize());
       else temp.rotation.set(.25,.7*ang,Math.cos(ang)*.48);
       const depth=pulse?.047:frost?.087:.048;
       temp.scale.set(depth,pulse?.44*(1-life):frost?.2+.32*(j%3)*.46:.194,depth).multiplyScalar(size);
       temp.updateMatrix();effects.setMatrixAt(index++,temp.matrix)
     }
   }
   effects.count=index;effects.instanceMatrix.needsUpdate=true;effects.material.opacity=(pulse?1-life:.84)*fadeOut;
   if(arc){
     const pos=z.wire.attributes.position;let idx=0;
     function bolt(to,seed){
       let last=aux.copy(z.seed.position);
       for(let k=1;k<=12;k++){
         const f=k/12;pt.lerpVectors(z.seed.position,to,f);
         if(k!==12){
           let noise=Math.floor(a*18)+seed*3.76+k*12.1;
           pt.x+=Math.sin(noise*2.7)*.12;pt.y+=Math.cos(noise*1.63)*.165;pt.z+=Math.sin(noise*4.3)*.12
         }
         pos.setXYZ(idx++,last.x,last.y,last.z);pos.setXYZ(idx++,pt.x,pt.y,pt.z);last.copy(pt)
       }
     }
     for(let i=z.links.length-1;i>=0;i--){
       const j=z.links[i];if(a>=j.until){z.links.splice(i,1);continue}bolt(j.to,i)
     }
     for(let j=0;j<2;j++){const m=j*PI+Math.floor(a*6)*1.35;bolt(scl.set(Math.cos(m)*reach*.84,.06,Math.sin(m)*reach*.84),7+j)}
     z.wire.setDrawRange(0,idx);pos.needsUpdate=true;z.bolts.material.opacity=fadeOut*(z.links.length ? .95 : .5)
   }
 }
 function retire(obj){
   const g=obj.group;
   if(!g)return;
   active.remove(g);
   const unique=new Set();
   g.traverse(o=>{
     if(o.material&&o.material!==outer)unique.add(o.material);
     if(o.isInstancedMesh)o.dispose()
   });
   unique.forEach(m=>m.dispose());if(obj.wire)obj.wire.dispose();
   obj.group=null
 }
 function reset(){hidePath();for(const g of [...active.children])retire({group:g,wire:g.userData.wire})}
 return {hidePath,reset,send,path,flight,field,animate,spark,retire}
}

function slOrbHud(n){
 const root=n.hud?.root;
 const panel=si("div","h-orbs"),hint=si("div","h-orb-note"),veil=si("div","h-orb-fog");
 if(!root?.appendChild)return {bar(){},note(){},fog(){}};
 hint.setAttribute("role","status");veil.setAttribute("aria-hidden","true");
 root.appendChild(veil);root.appendChild(panel);root.appendChild(hint);
 let prior="",last="",fogT=-1;
 function bar(api){
   if(n.input.touch)return;
   const pad=n.input.device==="pad",key=[pad,api.selected,...api.stock,api.phase,api.charges,api.recover>0].join("/");
   if(key===prior)return;
   prior=key;
   const legend=pad?"方向键 ↑↓ 选择 · 按住 RB 预览，松开投出":"5–9 选择 · 按住 G 预览，松开投出";
   panel.innerHTML='<div class="orb-row">'+slOrbList.map((s,j)=>'<div class="orb-cell'+(api.selected===j?' on':'')+(api.stock[j]?'':' empty')+'" style="--orb:'+s.tint+'">'+slPadSvg(s.icon)+'<span>'+(pad?'':(j+5)+' ')+s.name+'</span><b>'+api.stock[j]+'</b></div>').join("")+'</div><div class="orb-legend">'+legend+"</div>"
   if(api.phase){
     const badge=si("div","orb-cell phase-cell");
     badge.classList.toggle("empty",!api.charges||api.recover>0);
     badge.innerHTML=slPadSvg("phase")+"<span>"+(pad?"LB":"H")+" 榴弹</span><b>"+api.charges+"</b>";
     panel.firstElementChild.appendChild(badge)
   }
 }
 function note(text,tint="#fff"){
   const key=text+tint;
   if(key===last)return;
   last=key;hint.className="h-orb-note"+(text?" shown":"")+(n.game?.orbs?.aiming?" aim":"");
   hint.style.setProperty("--orb",tint);hint.textContent=text
 }
 function fog(value){
   let step=Math.round(value*40);
   if(step!==fogT){veil.style.opacity=String(step/40);fogT=step}
 }
 return {bar,note,fog}
}

// Units are tuned for the two Saltline arenas.
const slOrbList=[
 {id:"pulse",name:"脉冲",hint:"范围冲击",icon:"toss",tint:"#ffae4a",radius:5.6,duration:.72},
 {id:"frost",name:"霜冻",hint:"区域减速",icon:"frost",tint:"#65e1ff",radius:5.1,duration:4.5},
 {id:"smoke",name:"烟幕",hint:"遮挡视线",icon:"smoke",tint:"#d9e4ef",radius:4.1,duration:7},
 {id:"arc",name:"电弧",hint:"持续放电",icon:"arc",tint:"#cb9bff",radius:4.8,duration:4},
 {id:"mend",name:"修复",hint:"恢复生命",icon:"mend",tint:"#69f4ae",radius:4,duration:5}
];
function slOrbSystem(n,playing){
 const T=ut,V=T.Vector3,r=n.input,p=n.player,physics=n.physics;
 const fields=[],flights=[],stock=[2,2,2,2,2];
 const fx=slOrbVisuals(n),ui=slOrbHud(n);
 const step=.046,maxSteps=68;
 const tmp=new V(),dir=new V(),mid=new V(),end=new V(),up=new V(0,1,0);
 const track=()=>({points:Array.from({length:maxSteps+1},()=>new V()),count:0,at:new V(),normal:new V(),ok:false,target:null,surface:""});
 const aim=track(),gp=()=>r.device==="pad";
 let sender="",queue=false,feedback="",hold=0,lastHint="",intro=true,spawnTime=0;
 const api={sync,stock,selected:0,aiming:false,aborting:false,cooldown:0,fields,flights,aim,begin,release,cancel,select,step:tick,reset,clear,refill,blocks,slow};
 // Per-member game skill. Both equipped slots share the same three charges.
 const phaseSpec={...slOrbList[0],name:"相位榴弹",tint:"#6cf3ef",phase:true};
 const phaseMax=3;
 const equipped=()=>rc6ByKey.get(n.weapon?.art)?.group===5;
 Object.assign(api,{phase:false,charges:0,recover:0,syncMember(){
   api.phase=equipped()&&!n.weapon.pending;
   hold=0;feedback="";sync()
 }});
 function ready(phase=false){return playing()&&p.alive&&!document.hidden&&(phase||!n.squad?.seated)&&!n.squad?.selecting}
 function sync(){r.orbUI?.sync?.();ui.bar(api)}
 function notify(text,life=1.45){feedback=text;hold=life}
 function begin(owner){
   if(!ready()||api.aiming||queue||api.cooldown>0)return false;
   if(!stock[api.selected]){notify(stock.some(Boolean)?"当前已用完 · 请切换":"投掷物已用完 · 寻找绿色补给箱");return false}
   r.orbUI?.close?.();sender=owner;api.aiming=true;api.aborting=false;intro=false;
   n.events.emit("ui:hover",{});sync();return true
 }
 function cancel(){
   if(api.aiming||queue)hold=0;
   api.aiming=false;api.aborting=false;queue=false;sender="";
   fx.hidePath();ui.note("");sync()
 }
 function release(owner){
   if(owner!==sender||!api.aiming)return;
   if(api.aborting||!ready()){cancel();return}
   sender="";api.aiming=false;queue=true;sync()
 }
 function select(i){
   if(!ready()||i<0||i>=stock.length||i!==Math.floor(i))return false;
   if(!stock[i]){notify("此类已用完 · 绿色补给箱可补满");return false}
   cancel();intro=false;api.selected=i;r.orbUI?.close?.();const spec=slOrbList[i];
   notify(spec.name+"球 · "+spec.hint,1.1);n.events.emit("ui:click",{});sync();return true
 }
 function rotate(by){
   for(let i=1;i<=5;i++){let z=(api.selected+i*by+5)%5;if(stock[z])return select(z)}
   notify("投掷物已用完 · 寻找绿色补给箱")
 }
 function refill(full=false){
   let changed=false;
   const next=Math.min(phaseMax,api.charges+(full?phaseMax:1));
   if(next!==api.charges){api.charges=next;changed=true}
   for(let i=0;i<5;i++){const old=stock[i];stock[i]=Math.max(old,Math.min(2,stock[i]+(full?2:1)));changed||=stock[i]!==old}
   if(changed){
     const label=api.phase?"投掷物和相位榴弹":"投掷物";
     notify(label+(full?"已补满":"补充 · 每类 +1"));sync()
   }
 }
 function clear(){
   cancel();fields.length=flights.length=0;
   fx.reset();r.orbUI?.close?.();ui.note("");ui.fog(0);hold=0;feedback="";intro=true;spawnTime=0;
   api.cooldown=api.recover=0;api.phase=false;aim.ok=false
 }
 function reset(){clear();stock.fill(2);
 const kit=n.armory?.state;
 api.charges=phaseMax;api.phase=equipped();
 api.selected=Math.max(0,slOrbList.findIndex(item=>item.id===kit?.gear));
 if(rc7Bonus(kit?.ids))stock[api.selected]+=1;
 sync()}
 function controls(){
   if(r.pressed("orbStop")||api.aiming&&(r.pressed("orbNext")||r.pressed("orbPrev"))){cancel();return}
   if(r.pressed("phase")&&api.phase){castPhase();return}
   for(let i=0;i<5;i++)if(r.pressed("orb"+i)){select(i);return}
   if(r.pressed("orbNext"))rotate(1);else if(r.pressed("orbPrev"))rotate(-1);
   if(r.pressed("orbThrow"))begin("keys");
   if(sender==="keys"&&!r.down("orbThrow"))release("keys")
 }
 // Sweep every segment of the display arc. Never charge an invalid off-map throw.
 function trace(tr,terrainOnly=false,phase=false){
   const yaw=p.yaw-(r.look?.dx||0)*(p.lookScale||1);
   const pitch=Math.min(1.35,Math.max(-1.47,p.pitch-(r.look?.dy||0)*(p.lookScale||1)));
   let x=-Math.sin(yaw)*Math.cos(pitch)*16.5,z=-Math.cos(yaw)*Math.cos(pitch)*16.5,y=16.5*Math.sin(pitch)+5.2;
   const origin=tr.points[0],vehicle=phase&&n.squad?.seated;
   if(vehicle){
     n.squad.car.aimOrigin(origin);
     n.camera.getWorldDirection(tmp)
   }else origin.copy(p.eye);
   tr.count=1;tr.ok=false;tr.target=null;tr.normal.copy(up);tr.surface="air";
   // The phase orb glides along a short animated arc and bursts at its
   // endpoint even if there is no surface. A nearer collision ends it early.
   const ticks=phase?22:maxSteps;
   for(let i=1;i<=ticks;i++){
     const t=i*step,prev=tr.points[i-1],next=tr.points[i];
     if(phase){
       const u=i/ticks,d=40*u;
       if(vehicle){
         next.copy(origin).addScaledVector(tmp,d);
         next.y-=4*u*u*u
       }else next.set(p.eye.x-Math.sin(yaw)*Math.cos(pitch)*d,
         p.eye.y+Math.sin(pitch)*d-4*u*u*u,p.eye.z-Math.cos(yaw)*Math.cos(pitch)*d);
     }else next.set(p.eye.x+x*t,p.eye.y+y*t-8.45*t*t,p.eye.z+z*t);
     tr.count++;dir.subVectors(next,prev);
     const len=dir.length();if(len<.0001)continue;
     dir.multiplyScalar(1/len);
     const wall=physics.raycast(prev,dir,len),mob=terrainOnly?null:n.enemies.raycast(prev,dir,wall?wall.dist:len);
     const hit=mob?.enemy&&mob.dist>=0&&mob.dist<=len&&(!wall||mob.dist<wall.dist)?mob:wall;
     if(hit){
       next.copy(prev).addScaledVector(dir,hit.dist);
       tr.surface=hit.surface||"mech";tr.target=hit.enemy||null;
       if(hit.normal?.lengthSq()>1e-5)tr.normal.copy(hit.normal).normalize();else tr.normal.copy(dir).negate();
       if(tr.normal.dot(dir)>0)tr.normal.negate();
       tr.ok=tr.surface!=="water"&&slInWorld(next)&&next.y>-.6;
       break
     }
     if(!slInWorld(next)||next.y< -2)break
     if(phase&&i===ticks)tr.ok=true;
   }
   tr.at.copy(tr.points[tr.count-1]);
   return tr
 }
 function castPhase(){
   if(!ready(true)||api.aiming||queue||api.recover>0||!equipped())return;
   const w=n.weapon;
   if(w.pending||w.state==="switching"||w.state==="reloading"||w.state==="inspect"||
      ["reload","swap","weapon1","weapon2","weapon3","weapon4","weapon5"].some(key=>r.pressed(key)))return;
   if(!api.charges){notify("榴弹已用完 · 前往补给点");return}
   const tr=trace(track(),false,true);
   if(!tr.ok){notify("超出港区 · 已取消");return}
   if(tr.target)trace(tr,true,true);
   const f={tr,spec:phaseSpec,age:0,span:(tr.count-1)*step,tip:tr.points[0].clone()};
   flights.push(f);fx.send(f);
   api.charges--;api.recover=1.35;intro=false;
   r.orbUI?.close?.();p.addShake?.(.075);r.rumble?.(.24,.3,72);
   n.events.emit("phase:cast",{remaining:api.charges});
   notify("相位榴弹  ·  余 "+api.charges,.95);sync()
 }
 function toss(){
   queue=false;fx.hidePath();
   if(!ready()||!stock[api.selected]||api.cooldown>0)return;
   const tr=trace(track()),spec=slOrbList[api.selected];
   if(!tr.ok){notify("落点超出场地 · 已取消");return}
   // The preview is only a prediction. A machine may move away during flight.
   if(tr.target)trace(tr,true);
   const span=(tr.count-1)*step;
   const flight={tr,spec,age:0,span,tip:new V().copy(tr.points[0]),id:tr.target?.id};
   flights.push(flight);fx.send(flight);stock[api.selected]--;api.cooldown=.55;
   notify(spec.name+"球  −1   ·   余 "+stock[api.selected],.95);sync();
   n.events.emit("orb:throw",{kind:spec.id,count:stock[api.selected]});n.events.emit("ui:click",{});
   r.rumble?.(.11,.13,40)
 }
 function travel(f,dt){
   const tr=f.tr;
   let elapsed=Math.min(f.age+dt,f.span);
   // Check the live robot hull again as an actor can cross the preview after release.
   while(f.age<elapsed-1e-7){
     const i=Math.min(tr.count-2,Math.floor(f.age/step+1e-6));
     const when=Math.min(elapsed,(i+1)*step);
     end.lerpVectors(tr.points[i],tr.points[i+1],Math.min(1,(when-i*step)/step));
     dir.subVectors(end,f.tip);const len=dir.length();
     const mob=len>1e-5?n.enemies.raycast(f.tip,dir.multiplyScalar(1/len),len):null;
     if(mob?.enemy?.alive&&mob.dist>=0&&mob.dist<=len){
       f.tip.addScaledVector(dir,mob.dist);tr.normal.copy(dir).negate();tr.target=mob.enemy;tr.ok=true;f.id=mob.enemy.id;tr.at.copy(f.tip);f.age=f.span;break
     }
     f.tip.copy(end);f.age=when
   }
   if(f.age+1e-6>=f.span){if(tr.ok)impact(f);else fx.retire(f);return true}
   fx.flight(f);return false
 }
 function body(enemy,to){
   to.copy(enemy.pos);
   to.y+=({boss:2.5,mech:1.08,hound:.56,warden:.9,turret:.65}[enemy.type]||0);
   return to
 }
 function affects(z,e,direct){
   body(e,mid);
   const pad=e.isBoss||e.type==="boss"?2.1:e.type==="mech" ? .55 : .18;
   if(direct)return 0;
   const dist=Math.max(0,mid.distanceTo(z.pos)-pad);
   return dist<=z.spec.radius&&physics.lineOfSight(z.pos,mid)?dist:-1
 }
 function zap(z,initial){
   let hits=0;
   // A kill can synchronously recycle an actor. Iterate over a snapshot.
   for(const e of [...n.enemies.list]){
     if(!e.alive)continue;
     const direct=initial&&e===z.target&&e.id===z.targetId,d=affects(z,e,direct);
     if(d<0)continue;
     let amount=z.spec.id==="pulse"?Math.round(155*(1-.66*d/z.spec.radius)):21;
     const pt=mid.clone(),direction=pt.clone().sub(z.pos).normalize();
     const killed=!!e.damage(amount,pt,direction,"body");hits++;
     n.events.emit("player:hitEnemy",{enemy:e,part:"body",killed,weak:false});
     if(z.spec.id==="arc")fx.spark(z,pt);
   }
   return hits
 }
 function impact(f){
   const {tr,spec}=f;
   fx.retire(f);
   const pos=tr.at.clone().addScaledVector(tr.normal,.14);
   const z={spec,pos,age:0,next:.5,target:tr.target,targetId:f.id};
   fields.push(z);
   fx.field(z);
   if(spec.id==="pulse"||spec.id==="arc")zap(z,true);
   if(spec.id==="pulse"){
     n.fx?.explosion?.(pos.clone(),.85);p.addShake?.(.26*Math.max(0,1-p.pos.distanceTo(pos)/18));
     n.events.emit("explosion",{pos:pos.clone(),size:.6})
   }else n.events.emit("ui:click",{});
   n.events.emit("orb:impact",{kind:spec.id,phase:!!spec.phase,pos:pos.clone()})
 }
 function slow(e){
   if(!e.alive)return 1;
   for(const z of fields)if(z.spec.id==="frost"&&affects(z,e,false)>=0)return e.isBoss||e.type==="boss" ? .6 : .22;
   return 1
 }
 function blocks(a,b){
   for(const z of fields){
     if(z.spec.id!=="smoke")continue;
     dir.subVectors(b,a);
     const tau=Math.min(1,Math.max(0,tmp.subVectors(z.center,a).dot(dir)/Math.max(.0001,dir.lengthSq())));
     if(tmp.copy(a).addScaledVector(dir,tau).distanceToSquared(z.center)<z.spec.radius**2)return true
   }
   return false
 }
 function fieldTick(dt){
   let repair=false,veil=0;
   for(let j=fields.length-1;j>=0;j--){
     let z=fields[j],s=z.spec;
     z.age+=dt;
     if(z.age+1e-7>=s.duration){fx.retire(z);fields.splice(j,1);continue}
     if(s.id==="arc"&&z.age>=z.next){zap(z,false);z.next+=.5}
     if(s.id==="mend"&&p.alive&&z.pos.distanceToSquared(p.pos)<=s.radius*s.radius&&physics.lineOfSight(z.pos,p.eye)){repair=true}
     if(s.id==="smoke")veil=Math.max(veil,Math.max(0,Math.min(1,(s.radius-p.eye.distanceTo(z.center))*1.4))*Math.min(1,z.age*3,s.duration-z.age));
     fx.animate(z)
   }
   if(repair&&p.alive)p.heal(dt*22);
   ui.fog(veil);
   return repair
 }
 function tick(dt){
   const was=api.recover>0,active=equipped()&&!n.weapon.pending;
   api.recover=Math.max(0,api.recover-dt);
   if(api.phase!==active||was!==(api.recover>0)){api.phase=active;sync()}
   const cd=api.cooldown>0;api.cooldown=Math.max(0,api.cooldown-dt);if(cd&&api.cooldown===0)sync();
   if(hold>0)hold-=dt;
   if(!ready()){
     if(sender||queue)cancel();
     if(!n.squad?.enabled)return;
     if(ready(true)&&api.phase&&r.pressed("phase"))castPhase()
   }
   else controls();
   const repair=fieldTick(dt);
   for(let j=flights.length-1;j>=0;j--)if(travel(flights[j],dt))flights.splice(j,1);
   if(queue)toss();
   if(api.aiming){
     trace(aim);const spec=slOrbList[api.selected];
     fx.path(aim,spec,api.aborting);
     const dist=Math.round(p.eye.distanceTo(aim.at));
     const instruction=r.touch?"松手投出 · 滑到 × 取消":gp()?"松开 RB 投出 · 方向键取消":"松开 G 投出 · X 取消";
     const message=api.aborting?"松手取消":!aim.ok?"落点超出场地":spec.name+"球  "+dist+" m   ·   "+instruction;
     ui.note(message,api.aborting||!aim.ok?"#ff8875":spec.tint)
   }else{
     if(intro&&!n.squad?.seated&&(spawnTime+=dt)>6.3&&hold<=0){
       intro=false;
       if(r.touch)notify("点「选择」切换投掷物 · 按住预览落点",3.5)
     }
     ui.note(hold>0?feedback:repair?"修复区内  + "+Math.ceil(p.health)+" HP":"",hold>0?slOrbList[api.selected].tint:"#69f4ae")
   }
   if(lastHint!==r.device){lastHint=r.device;sync()}
 }
 return api
}

