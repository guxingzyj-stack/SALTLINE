function buildCitadelScene(t){
  let e=t.place, st=t.stack, bx=t.box, sl=t.slab, cy=t.cyl, rd=t.rod, cl=t.col, M=t.M;
  let conc=M("concrete"), concD=M("concrete_dirty"), stlD=M("steel_dark"), stlG=M("steel_galv"), stlW=M("steel_worn"), haz=M("hazard_stripes"), redP=M("paint_red"), yelP=M("paint_yellow"), orgP=M("paint_orange"), bluP=M("paint_blue"), roofM=M("corrugated_roof");

  // === ZONE 1: CENTRAL COMMAND BASTION (x: -4..4, z: 0..8, 2-level tactical fortress) ===
  let cX=0, cZ=4, platY=2.59;
  // Four corner heavy steel pillars supporting upper deck
  for(let sx of[-3.6,3.6])for(let sz of[-3.6,3.6]){
    bx(stlD,.48,platY,.48,cX+sx,platY/2,cZ+sz,{bevel:.02});
    bx(haz,.54,.7,.54,cX+sx,.35,cZ+sz,{bevel:.01});
    cl(cX+sx-.28,0,cZ+sz-.28,cX+sx+.28,platY,cZ+sz+.28,"metal");
  }
  // Upper command deck floor slab + walkable collider
  sl(stlW,cX-4.1,platY-.18,cZ-4.1,cX+4.1,platY,cZ+4.1,{bevel:.02});
  cl(cX-4.1,platY-.18,cZ-4.1,cX+4.1,platY,cZ+4.1,"metal");
  t.metalRects.push([cX-4.1,cZ-4.1,cX+4.1,cZ+4.1]);
  // Chest-high fortified parapet walls on upper deck with firing slits & entries at W/E
  for(let sz of[-3.95,3.95]){
    sl(conc,cX-3.9,platY,cZ+sz-.14,cX-1.1,platY+1.05,cZ+sz+.14,{bevel:.02});
    cl(cX-3.9,platY,cZ+sz-.16,cX-1.1,platY+1.05,cZ+sz+.16,"concrete",{noNav:!0});
    sl(conc,cX+1.1,platY,cZ+sz-.14,cX+3.9,platY+1.05,cZ+sz+.14,{bevel:.02});
    cl(cX+1.1,platY,cZ+sz-.16,cX+3.9,platY+1.05,cZ+sz+.16,"concrete",{noNav:!0});
    sl(stlG,cX-1.1,platY+.85,cZ+sz-.05,cX+1.1,platY+.96,cZ+sz+.05);
  }
  // Overhead radar mast + animated rotating radar bar on central bastion
  let mastX=cX+2.8, mastZ=cZ-2.8;
  cy(stlG,.14,4.2,mastX,platY+2.1,mastZ,{seg:10});
  let radarPivot=new At;
  radarPivot.position.set(mastX,platY+4.35,mastZ);
  radarPivot.userData.noMerge=!0;
  let radarBar=ns(ot(2.4,.22,.16),orgP,{cast:!0});
  let radarBeacon=ns(ot(.22,.22,.22),t.G.mats.emissive(16734240,8),{cast:!1});
  radarBeacon.position.set(0,.28,0);
  radarPivot.add(radarBar,radarBeacon);
  t.dynRoot.add(radarPivot);
  t.updaters.push(dt=>{radarPivot.rotation.y+=dt*1.45});
  // Ground-floor center cover crates & sandbags under the bastion
  e("sandbags",cX-1.2,cZ+1.2,.4,{seed:11},0);
  e("crate_stack",cX+1.5,cZ-1.4,-.3,{seed:12},0);
  e("sandbags",cX-2.8,cZ-2.6,ss*.5,{seed:13},platY);

  // === WEST & EAST ELEVATED APPROACHES (Stairs + Catwalks connecting into Central Bastion) ===
  // West container bridge & stairs
  st(-9.8,4,[[20,"orange"]],0,0);
  t.catwalk(-5.4,4,0,2.54,{seed:21});
  t.stairs(-14.2,4,0,0,{seed:22});
  // East catwalk & stairs down toward Quay
  t.catwalk(5.5,4,0,2.54,{seed:23});
  t.stairs(8.5,4,Math.PI,0,{seed:24});

  // === ZONE 2: NORTH FUEL BUNKER & INDUSTRIAL TANKS (x: -20..12, z: -26..-11) ===
  // Three massive vertical fuel silos with hazard bands & overhead pipe bridge
  let tankXs=[-14.5,-4.5,5.5], tankZ=-18.5;
  for(let idx=0;idx<tankXs.length;idx++){
    let tx=tankXs[idx];
    cy(stlW,3.1,7.4,tx,3.7,tankZ,{seg:18});
    cy(redP,3.14,.75,tx,5.4,tankZ,{seg:18});
    cy(haz,3.14,.45,tx,1.1,tankZ,{seg:18});
    cy(stlD,3.2,.22,tx,7.45,tankZ,{seg:18});
    cl(tx-3.1,0,tankZ-3.1,tx+3.1,7.6,tankZ+3.1,"metal");
  }
  // Overhead industrial pipe gantry connecting the 3 silos
  sl(stlD,-15,6.4,tankZ-.45,6,6.85,tankZ+.45);
  cy(yelP,.22,22,-4.5,7.15,tankZ,{axis:"x",seg:10});
  // Reinforced concrete blast walls framing the North Bunker CQB lanes
  sl(concD,-21,0,-12.2,-10.5,3.2,-11.5,{bevel:.03});
  cl(-21,0,-12.2,-10.5,3.2,-11.5,"concrete");
  sl(concD,-2.5,0,-12.2,9.5,3.2,-11.5,{bevel:.03});
  cl(-2.5,0,-12.2,9.5,3.2,-11.5,"concrete");
  // North bunker back wall & roof overhang shelter
  sl(concD,-20,0,-26.5,10,4.6,-25.8,{bevel:.03});
  cl(-20,0,-26.5,10,4.6,-25.8,"concrete");
  sl(roofM,-19.5,4.55,-26.2,9.5,4.8,-22.2);
  // Bunker interior tactical cover props
  e("forklift",-9.5,-15.5,.35,{seed:31},0);
  e("crate_stack",-10.2,-23.2,.2,{seed:32},0);
  e("ibc_tote",1.5,-22.5,0,{seed:33},0);
  e("pallet_stack",2.2,-14.5,-.2,{seed:34},0);
  e("generator",-17.5,-23.5,ss,{seed:35},0);
  e("jersey_barrier",-6.5,-12.8,0,{seed:36},0);
  e("jersey_barrier",10.8,-15.5,ss,{seed:37},0);
  e("cable_reel",-1.2,-14.8,.4,{seed:38},0);

  // === ZONE 3: SOUTH CONTAINER TRENCH & POWER YARD (x: -22..14, z: 14..26) ===
  st(-18.5,16.5,[[20,"teal"],[20,"grey"]],.12,0);
  st(-9.5,15.8,[[20,"blue",{doors:.7}]],-.08,0);
  st(3.5,16.2,[[40,"red"],[20,"yellow",{dx:-2}]],.05,0);
  st(-14.5,24.2,[[40,"green"],[20,"white"]],0,0);
  st(6.5,24.2,[[20,"orange"],[20,"teal"]],0,0);
  // South Power Station shelter around Relay C (-6, 0, 21.5)
  e("generator",-9.6,21.5,ss,{seed:41},0);
  e("generator",-2.4,21.5,-ss,{seed:42},0);
  e("sandbags",-6,18.6,0,{seed:43},0);
  e("jersey_barrier",-1.5,18.5,.35,{seed:44},0);
  e("jersey_barrier",-11.5,18.8,-.3,{seed:45},0);
  e("dumpster",11.5,21.5,ss,{seed:46},0);
  e("tire_stack",1.8,21.8,.2,{seed:47},0);
  e("crate_wood",-16.2,21.2,.4,{seed:48},0);

  // === ZONE 4: WEST BREACH ENTRY & DEFENSES (x: -35..-20, z: -12..24) ===
  st(-26.5,-4.5,[[20,"red"],[20,"grey"]],ss*.08,0);
  st(-25.5,9.5,[[20,"white",{reefer:!0}]],-.15,0);
  e("jersey_barrier",-29.5,13.5,.2,{seed:51},0);
  e("jersey_barrier",-28.5,20.5,-.25,{seed:52},0);
  e("sandbags",-24.5,17.2,ss*.8,{seed:53},0);
  e("jersey_barrier",-23.5,3.8,ss*.9,{seed:54},0);
  e("crate_stack",-28.5,4.2,.15,{seed:55},0);
  e("forklift",-24.2,-10.5,-.6,{seed:56},0);
  e("cable_reel",-30.5,-1.5,.2,{seed:57},0);

  // === ZONE 5: EAST BREAKWATER QUAY & NORTH OVERWATCH + BOSS ARENA (x: 15..29, z: -24..24) ===
  // North Quay Overwatch Deck (x: 20..26, z: -18..-12, y: 2.59) with stairs for Relay D
  let qX=22.6, qZ=-15;
  for(let sx of[-2.6,2.6])for(let sz of[-2.6,2.6]){
    bx(stlD,.38,platY,.38,qX+sx,platY/2,qZ+sz,{bevel:.02});
    cl(qX+sx-.22,0,qZ+sz-.22,qX+sx+.22,platY,qZ+sz+.22,"metal");
  }
  sl(stlW,qX-3,platY-.16,qZ-3,qX+3,platY,qZ+3,{bevel:.02});
  cl(qX-3,platY-.16,qZ-3,qX+3,platY,qZ+3,"metal");
  t.metalRects.push([qX-3,qZ-3,qX+3,qZ+3]);
  sl(conc,qX-2.9,platY,qZ-2.95,qX+2.9,platY+1.05,qZ-2.7,{bevel:.02});
  cl(qX-2.9,platY,qZ-2.95,qX+2.9,platY+1.05,qZ-2.7,"concrete",{noNav:!0});
  sl(conc,qX+2.7,platY,qZ-2.9,qX+2.95,platY+1.05,qZ+2.9,{bevel:.02});
  cl(qX+2.7,platY,qZ-2.9,qX+2.95,platY+1.05,qZ+2.9,"concrete",{noNav:!0});
  t.stairs(qX-4.5,qZ,0,0,{seed:61});
  e("sandbags",qX+1.4,qZ+1.6,-.5,{seed:62},platY);
  // Quay Mid/South Boss Arena tactical cover (open sightlines + sturdy pillars/barriers)
  st(18.5,-4.5,[[20,"blue"]],ss,0);
  e("jersey_barrier",16.76,3.74,ss*.15,{seed:63},0);
  e("jersey_barrier",24.2,4.25,-ss*.2,{seed:64},0);
  e("sandbags",10.65,7.8,.2,{seed:65},0);
  e("jersey_barrier",13.65,22.26,ss*.1,{seed:66},0);
  e("crate_stack",10.15,10.2,.3,{seed:67},0);
  e("bollard_mooring",28.6,-8,0,{seed:68},0);
  e("bollard_mooring",28.6,4,0,{seed:69},0);
  e("bollard_mooring",29.33,12.12,0,{seed:70},0);

  // High Floodlight Masts illuminating the dusk storm fortress
  for(let[lx,lz,lyaw]of[[-22,12,.5],[-16,-8,-.6],[12,-10,.8],[10,14,-1.1],[26,-22,2.4],[26,22,-2.2]]){
    e("light_mast",lx,lz,lyaw,{seed:80+Math.abs(Math.round(lx+lz))},0);
  }
  return{skylights:[],lights:[],update(){}};
}
// Coordinates in metres, shared by both port districts. The last berth stays open to the evacuation ramp.
const slDock=Object.freeze({x:19.8,z:13.55,radius:9.12,travel:2.9,scale:1.695});
function slApron(b){
 const {x,z,radius:R}=slDock;
 const T=ut, C=new T.Color(), pos=[],rgb=[],norm=[];
 const paints=[0xe9a03b,0x29343b,0xd7d3b9,0x53656e];
 function tri(p,q,r,tone,h){
   C.setHex(paints[tone]);
   for(const v of [p,q,r]){
     pos.push(x+v[0],h,z+v[1]);norm.push(0,1,0);rgb.push(C.r,C.g,C.b)
   }
 }
 function strip(a,c,d,e,t,h=.012){tri(a,c,d,t,h);tri(d,e,a,t,h)}
 const tau=2*Math.PI,at=(a,d)=>[Math.cos(a)*d,Math.sin(a)*d];
 for(let k=0;k<160;k++){
   let a=tau*k/160,u=a+tau/160;
   for(let [r,l,t]of [[R-.33,R-.12,(k%2?1:0)],[R-.47,R-.42,2],[5.3,5.336,3],[2.25,2.29,1]]){
     if(k%40<2||k%40>37||(r<6&&k%4===0))continue;
     strip(at(a,r),at(u,r),at(u+.016,l),at(a+.016,l),t)
   }
   if(k%4===0){let s=k%20===0?.34:.145;
     strip(at(a-.006,R-.57-s),at(a+.006,R-.57-s),at(a+.006,R-.57),at(a-.006,R-.57),2)
   }
 }
 const geo=new T.BufferGeometry();
 for(let [n,v]of [['position',pos],['normal',norm],['color',rgb]])geo.setAttribute(n,new T.Float32BufferAttribute(v,3));
 const paint=new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.7,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 b.add(geo,paint,{cast:false});
 for(let j of [-1,1]){
    for(let i=0;i<3;i++)b.box('paint_yellow',2.4,.009,.105,x,.011,z+j*(6.47+i*.26),{cast:false});
    b.label('IG-00',.55,x,.026,z+j*7.75,'y+',{color:'white',font:'stencil',distress:.36})
 }
}

function slSupplySite(n,id,label,x,z){
  return {id,label,pos:Rt(x,n.physics.groundHeight(x,z,2),z)}
}

// Use the outer ring only while it is occupied. The number of active
// characters is still determined by the session's existing budget.
function slOuterSpawns(ground,air){
  const out=[];
  for(const [zone,x,z] of [
    ["west",-43,-22],["west",-60,24],["west",-70,5],["west",-70,-24],["west",-45,19],["west",-55,-23],
    ["north",-68,-32],["north",-43,-52],["north",-6,-57],["north",-69,-56],
    ["north",-28,-33],["north",17,-33],["north",25,-53],
    ["south",-29,31],["south",18,31],["south",-43,31],["south",-43,53],
    ["south",-2,57],["south",-60,56],["south",26,38]
  ])out.push(ground(x,z,zone),air(x,11,z,zone));
  return out;
}
// Keep the original areas as the inner port. New ground is split into
// three non-overlapping districts which share one west-to-east loop.
function slPortZones(core,districts){
  const {min,max}=Kn;
  const edges={
    west:[[-75,-30],[-40,30]],
    north:[[-75,-60],[max.x,-30]],
    south:[[-75,30],[max.x,60]],
    exchange:[[min.x,-60],[-75,60]],
    freezer:[[min.x,min.z],[max.x,-60]],
    intermodal:[[min.x,60],[max.x,max.z]]
  };
  for(const z of core)if(z.name==="quay")z.max[0]=max.x;
  return core.concat(districts.map(({id,label})=>({
    name:id,label,min:edges[id][0],max:edges[id][1]
  })));
}
const slPortNames={gate:"港区入口",yard:"集装堆场",shed:"主仓库",quay:"临海码头"};
function slPortArea(level,pos){
  const z=level.zones?.find(z=>pos.x>=z.min[0]&&pos.x<z.max[0]&&pos.z>=z.min[1]&&pos.z<z.max[1]);
  if(level.scenario==="expanded"){
    if(z?.name==="yard")return "指挥中心";
    if(z?.name==="shed")return "燃料区";
  }
  return z?.label||slPortNames[z?.name]||"港区"
}
// Letters describe an optional loop. Every relay is available at the start.
function slPortMission(t,scenario){
  const sites=scenario==="classic"?[
    ["north","冷链货站",-18,-45],["west","机修车间",-61,-17],
    ["south","铁路货场",-16,42,Math.PI],["quay","临海码头",23,0,-.2]
  ]:[
    ["south","潮汐电站",-17,40.5,Math.PI],["west","净水工区",-54,-7.5],
    ["north","雷达中心",-27,-46],["quay","北哨高台",22.6,-15,-ss*.5,2.59],
    ["yard","指挥塔顶",0,4,ss,2.59]
  ];
  return sites.map(([zone,site,x,z,yaw=0,y=0],j)=>{
    const key=String.fromCharCode(65+j);
    const object=t.place("relay_node",x,z,yaw,{seed:1+j},y);
    return {id:"relay_"+key.toLowerCase(),site,label:"中继 "+key+" · "+site,zone,pos:Rt(x,y,z),object};
  });
}
function slAttachTerminals(t,missions){
  for(const {object} of missions){
    // Static parts were merged. Dynamic indicators have already been reparented.
    object.clear();
    t.dynRoot.add(object);
  }
}
function PgClassic(n,coldPort=false){
  let e=new At;e.name="level",n.scene.add(e);
  let t=uw(n);
  fP(t),hP(t);
  const districts=slBuildDistricts(t,"classic",coldPort);
  const i=dw(t),s=mw(t),m=slPortMission(t,"classic");
  na(t,[[-2,-27.5,1.2],[-2,-27.55,.08],[-1.4,-25.6],[-2.4,-23],[-1.9,-20.3]],.03,t.MI("rubber"),Zs.FLOOR+.028);
  Tv(t,20.4,-7.3,.2);
  na(t,[[20.5,-7],[21.4,-4.9],[22.4,-2.6],[22.9,-.7]],.03);
  slApron(t);slMastLights(n,t.dynRoot);t.staticRoot.updateMatrixWorld(!0);
  let l=[];t.staticRoot.traverse(R=>{R.userData&&R.userData.noMerge&&!(R.parent&&dP(R.parent,t.staticRoot))&&l.push(R)});
  for(let R of l)t.dynRoot.attach(R);
  let c=new Set;t.staticRoot.traverse(R=>{R.isMesh&&!Array.isArray(R.material)&&c.add(R.material)});
  let u=new Map;
  for(let R of c)if(!(!R.isMeshStandardMaterial||R.vertexColors||R.transparent||!R.name||!(n.mats.names||[]).includes(R.name)))try{
    let z=R.userData&&R.userData.interior?{
      interior:!0
    }:{};
    if(n.mats.get(R.name,z)!==R)continue;
    let I=n.mats.get(R.name,{
      ...z,vertexColors:!0
    });
    I!==R&&c.has(I)&&u.set(R,I)
  }catch{}
  t.staticRoot.traverse(R=>{
    if(!R.isMesh||Array.isArray(R.material))return;
    let z=u.get(R.material);
    z&&(R.material=z);
    let I=!R.material.transparent&&!R.material.isMeshBasicMaterial;
    R.castShadow=I,R.receiveShadow=!R.material.isMeshBasicMaterial
  });
  let f={count:0,update(){}};try{f=fw(t.staticRoot)}catch(R){console.error("[level] label atlas failed",R)}
  let h=ig(t.staticRoot,{stream:n.params?.stream!=="0"});h.name="level-merged",e.add(h),e.add(t.dynRoot);
  slAttachTerminals(t,m);
  t.staticRoot.clear();
  let p=0;h.traverse(R=>{if(R.isMesh){let z=R.geometry;p+=(z.index?z.index.count:z.attributes.position.count)/3}});
  let d={pos:Rt(-32,0,6),yaw:-ss},
      x=(R,z,I)=>({pos:Rt(R,0,z),zone:I,type:"ground"}),
      v=(R,z,I,L)=>({pos:Rt(R,z,I),zone:L,type:"air"}),
      y=[
        x(-19,-1.4,"yard"),x(3.5,-1.6,"yard"),x(10.1,16.4,"yard"),x(-3.2,16.6,"yard"),x(-16,26,"yard"),x(6,26,"yard"),x(4.2,-5.12,"yard"),x(-7.8,21.4,"yard"),x(-11.3,12.5,"yard"),x(17.5,22.2,"yard"),
        v(10,11,23.5,"yard"),v(2,11,21.5,"yard"),v(13,9,11,"yard"),v(-4,12.5,-4.5,"yard"),v(9,10,1.5,"yard"),v(-10,12,24.5,"yard"),
        x(-12.4,-24.8,"shed"),x(9.6,-25.3,"shed"),x(-13.4,-19.6,"shed"),x(4.6,-13.8,"shed"),x(-21,-27.2,"shed"),x(-18.6,-22,"shed"),x(13.6,-24,"shed"),x(-26.6,-15,"shed"),
        v(-8,5.4,-20.5,"shed"),v(5,5.2,-18,"shed"),v(-20,10.5,-20,"shed"),v(14.5,10,-22,"shed"),v(-2,12.5,-8.5,"shed"),
        x(27.7,-24.2,"quay"),x(18.3,-25.4,"quay"),x(27.2,-12.6,"quay"),x(16.3,21.78,"quay"),x(23.14,24.6,"quay"),x(18,24.4,"quay"),x(27.4,11.6,"quay"),
        v(36,9,4,"quay"),v(38,11,-6,"quay"),v(35,8.5,16,"quay"),v(24,12.5,10.5,"quay"),v(33.5,10,24.5,"quay"),v(22,13,-14,"quay")
      ],
      b=[{name:"gate",min:[-40,-30],max:[-24,30]},{name:"yard",min:[-24,-10],max:[16,30]},{name:"shed",min:[-24,-30],max:[16,-10]},{name:"quay",min:[16,-30],max:[40,30]}],
      g=[{min:Rt(Zs.X0,0,Zs.Z0),max:Rt(Zs.X1,Zs.RIDGE,Zs.Z1)}],
      E=[
        {pos:[-34,1.6,6.2],look:[-12,2.6,6.6]},{pos:[-20,1.8,5.6],look:[0,2.2,7]},{pos:[-7.3,5.2,7.3],look:[2,3.2,6]},
        {pos:[-7.7,6.8,.4],look:[-3,3,-12]},{pos:[-4.4,2.6,-8.6],look:[-2.4,2.8,-19.5]},{pos:[-3.2,2.2,-15],look:[-2,2.2,-20.5]},
        {pos:[4.2,2.6,-19.6],look:[12,3.2,-19.5]},{pos:[15,2.6,-19.5],look:[24,3.5,-6]},{pos:[20.2,2.8,-9],look:[23,2.5,0]},
        {pos:[25.9,2.5,1.5],look:[27.5,1.7,12]},{pos:[27.3,1.8,12],look:[29.6,.4,20]},{pos:[28.4,1.9,17.2],look:[31.5,-.8,21]}
      ],
      M=[
        Rt(-33.9,0,3.8),Rt(-27.3,0,2.3),Rt(-19.2,0,4.7),Rt(-17.4,0,4.9),Rt(-12.5,0,7.2),Rt(-9.3,0,6.4),Rt(-6.3,0,7.3),
        Rt(-2.9,0,6.1),Rt(-2.9,0,4.5),Rt(5.6,0,5.8),Rt(5.6,0,4.2),Rt(-2.2,0,10.4),Rt(5,0,8.9),Rt(-4.8,0,10.6),Rt(7.5,0,7.7),
        Rt(9.2,0,4.4),Rt(-1,0,13.6),Rt(-13.5,0,-1.5),Rt(-9.6,0,-.7),Rt(7.8,0,-1.5),Rt(-4.2,0,-2.2),Rt(-.9,0,-6.7),Rt(-6.7,0,-7),
        Rt(1.2,0,-8.9),Rt(-8.1,0,15.4),Rt(.6,0,16.9),Rt(4.2,0,15.7),Rt(-16,0,15.6),Rt(12,0,17.2),Rt(2.9,0,-17),Rt(4.2,0,-15.3),
        Rt(6.9,0,-20.6),Rt(-7.6,0,-17.4),Rt(-8.3,0,-14.3),Rt(9.6,0,-21.9),Rt(-13.2,0,-14.4),Rt(-11.6,0,-18.6),Rt(0,0,-25.8),
        Rt(-12.4,0,-25.8),Rt(21.4,0,-4.7),Rt(25.3,0,3.9),Rt(25.7,0,-4.4),Rt(20.2,0,-15.4),Rt(26.4,0,-15.4),Rt(19.2,0,22.74),
        Rt(27.75,0,6.65),Rt(20.6,0,21.2),Rt(27.4,0,22.4),Rt(19.6,0,-21.4),Rt(27,0,-16.2),Rt(25.6,0,6),Rt(9.37,2.59,12.4),
        Rt(4.4,2.59,12.4),Rt(13.4,0,6.6),Rt(11.6,0,4.9)
      ],
      _=n.physics.nav,
      T=R=>{
    if(!(!_||!_.isWalkable||R.y>.2||_.isWalkable(R.x,R.z)))for(let z of[.5,1,1.5,2])for(let I=0;
    I<8;
    I++){
      let L=R.x+Math.cos(I*.7854)*z,U=R.z+Math.sin(I*.7854)*z;
      if(_.isWalkable(L,U)){
        R.x=L,R.z=U;
        return
      }
    }
  };
  M.forEach(T),y.forEach(R=>{R.type==="ground"&&T(R.pos)});
  let w=!1;
  return{
    scenario:"classic",coldPort,root:e,playerStart:coldPort?{pos:Rt(-46,0,-15),yaw:-.94}:d,objectives:m,extraction:{pos:s.extraction.clone(),radius:2.5},
    supplies:[
      slSupplySite(n,"sup_yard","堆场补给箱",-10.5,6.2),
      slSupplySite(n,"sup_high","高台补给箱",-2.4,14.2),
      slSupplySite(n,"sup_shed","仓库补给箱",-4.2,-18.5),
      slSupplySite(n,"sup_quay","码头补给箱",18,23.5),
      ...districts.map(d=>slSupplySite(n,"sup_"+d.id,d.label+"补给箱",d.x,d.z))
    ],
    turrets:[
      {pos:Rt(3.2,0,6.8),yaw:-1.2},
      {pos:Rt(-9.5,Zs.FLOOR,-21),yaw:.6},
      {pos:Rt(-1.5,0,17.5),yaw:2.4},
      {pos:Rt(19.5,0,-12.5),yaw:-2.1}
    ],
    districts,enemySpawns:y,outerSpawns:slOuterSpawns(x,v).concat(coldPort?slColdSpawns(x,v):[]),zones:slPortZones(b,districts),interiorBoxes:g.concat(t.districtInteriors),cinematicPath:E,coverPoints:M,
    skylights:i.skylights,shedLights:i.lights,vantage:{stairsFoot:Rt(-2.2,0,12.4),roof:Rt(9.37,2.59,12.4)},
    stream:h.stream,
    stats:{stream:h.stream?.stats,labelsAtlased:f.count,containers:t.placed.filter(R=>R.name.startsWith("container")).length,props:t.placed.length,tris:Math.round(p),meshes:h.children.length+pP(t.dynRoot)},
    slBeams:t.dynRoot.userData.slBeams,placed:t.placed,explosives:t.explosives,
    groundSurfaceAt(R,z){return t.isMetal(R,z)?"metal":"concrete"},
    update(R){i.update(R),f.update(R);for(let z=0;z<t.updaters.length;z++)try{t.updaters[z](R)}catch(I){w||(w=!0,console.error("[level] updater threw",I))}}
  }
}

function slWeatherState(g,out){
  let name=g.quality?.name;
  out.set(name==="ultra"?3:name==="high"?2:name==="medium"?1:0,g._rainLevel??1,Math.min(1,Math.max(0,((g._fogMul??1.15)-1.15)/1.2)));
}
function slMastLights(g,root){
 let lamps=root.userData.slMasts;
 const beams=root.userData.slBeams=[];
 if(lamps)for(let j=0;j<lamps.length;j+=4)for(let b of [0,1]){
   let l=lamps[j+b],r=lamps[j+b+2]||l;
   if(l)beams.push({o:new K((l[0]+r[0])*.5,l[1],(l[2]+r[2])*.5),d:new K(l[3],l[4],l[5]).normalize(),rank:0})
 }
 if(!lamps?.length)return;
 let T=ut, geo=new T.BufferGeometry(),pos=[],uv=[],dir=[],idx=[];
 for(let [x,y,z,dx,dy,dz] of lamps){
   let b=pos.length/3;
   for(let i=0;i<4;i++){
     pos.push(x,y,z);dir.push(dx,dy,dz);uv.push(i%2?1:-1,i<2?-1:1);
   }
   idx.push(b,b+1,b+2,b+2,b+1,b+3);
 }
 geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
 geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
 geo.setAttribute("slDir",new T.Float32BufferAttribute(dir,3));
 geo.setIndex(idx);
 let mat=g._slMastMat??=new T.ShaderMaterial({
  name:"Port light scattering",transparent:true,depthWrite:false,depthTest:true,
  blending:T.AdditiveBlending,toneMapped:false,
  uniforms:{slWeather:{value:new T.Vector3()}},
  vertexShader:`
    uniform vec3 slWeather;
    attribute vec3 slDir;
    varying vec2 vPoint,vAxis;
    varying float vGain;
    void main(){
      vec3 p=(modelViewMatrix*vec4(position,1.0)).xyz;
      vec3 a=normalize(mat3(modelViewMatrix)*slDir);
      float facing=dot(a,normalize(-p));
      float gain=smoothstep(-0.03,0.82,facing)*smoothstep(4.0,12.0,-p.z);
      gain*=1.0-smoothstep(45.0,112.0,-p.z);
      if(slWeather.x<0.5||gain<0.001){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}
      vGain=gain;
      vPoint=uv*(slWeather.x>1.5?3.8:1.45);
      vAxis=a.xy;
      p+=normalize(-p)*0.18;
      p.xy+=vPoint;
      gl_Position=projectionMatrix*vec4(p,1.0);
    }`,
  fragmentShader:`
    uniform vec3 slWeather;
    varying vec2 vPoint,vAxis;
    varying float vGain;
    void main(){
      float r=length(vPoint);
      float intensity=exp(-r*8.0)*1.90+exp(-r*3.3)*0.46;
      if(slWeather.x>1.5){
        float weather=0.28+slWeather.y*0.5+slWeather.z*0.72;
        intensity+=weather*exp(-r*1.18)*0.16;
        if(slWeather.x>2.5){
          vec2 axis=normalize(vAxis+vec2(0.00001));
          float along=max(dot(vPoint,axis),0.0);
          float crossbeam=dot(vPoint,vec2(axis.y,-axis.x));
          float width=0.16+along*0.44;
          intensity+=weather*smoothstep(0.0,0.32,along)*exp(-1.8*crossbeam*crossbeam/(width*width)-along*0.82)*0.19;
          intensity+=exp(-abs(vPoint.x)*1.2-abs(vPoint.y)*24.0)*0.22;
        }
        intensity*=1.0-smoothstep(2.2,3.8,r);
      }else intensity*=1.0-smoothstep(0.92,1.45,r);
      gl_FragColor=vec4(vec3(1.0,0.76,0.48)*intensity*vGain,1.0);
    }`
 });
 let mesh=new T.Mesh(geo,mat);
 mesh.name="Harbor lamp mist";
 mesh.frustumCulled=false;
 mesh.raycast=()=>{};
 mesh.onBeforeRender=()=>slWeatherState(g,mat.uniforms.slWeather.value);
 root.add(mesh);
}
function Pg(n,sc,coldPort=false){
  if(!sc){
    const settings=iL(n.params);
    coldPort=(n.params?.mode||settings.mode)==="cold";
    sc=coldPort?"classic":settings.scenario;
  }
  slColdBounds(n,coldPort);
  return sc==="classic"?PgClassic(n,coldPort):PgExpanded(n);
}
function slSwitchScenario(n,sc,coldPort=false){
  let target=sc==="classic"?"classic":"expanded";
  if(n.level&&n.level.scenario===target&&!!n.level.coldPort===coldPort)return!1;
  try{
    // Both roots own GPU buffers. The label atlas is unique to one map,
    // unlike the surface materials which stay cached across switches.
    const oldGeometry=new Set(),atlases=new Set();
    n.explosives?.dispose?.();
    for(const root of [n.level?.root,n.explosives?.root]){
      if(!root)continue;
      n.scene.remove(root);
      root.traverse(o=>{
        if(o.geometry)oldGeometry.add(o.geometry);
        if(o.isInstancedMesh)o.dispose();
        if(o.material?.name==="label_atlas")atlases.add(o.material);
      })
    }
    for(const geo of oldGeometry)geo.dispose();
    for(const atlas of atlases){atlas.map.dispose();atlas.dispose()}
    n.enemies?.clear?.();
    if(n.physics&&Array.isArray(n.physics.boxes)){
      let bx=n.physics.boxes;
      for(let k=bx.length-1;k>=0;k--)if(bx[k].tag!=="backdrop")bx.splice(k,1);
      n.physics.spatial?.invalidate();
    }
    n.level=Pg(n,target,coldPort);
    n.backdrop?.syncSkyline?.();
    n.physics&&n.physics.build&&n.physics.build();
    let nv=n.physics&&n.physics.nav;
    if(nv&&nv.isWalkable){
      let snap=R=>{
        if(!(R.y>.2||nv.isWalkable(R.x,R.z)))for(let z of[.5,1,1.5,2,3])for(let I=0;
        I<8;
        I++){
          let L=R.x+Math.cos(I*.7854)*z,U=R.z+Math.sin(I*.7854)*z;
          if(nv.isWalkable(L,U)){
            R.x=L,R.z=U;
            return
          }
        }
      };
      (n.level.coverPoints||[]).forEach(snap);
      (n.level.enemySpawns||[]).forEach(R=>{R.type==="ground"&&snap(R.pos)});
    }
    try{n.explosives=yE(n)}catch(err){console.error("[switch] explosives failed",err)}
    try{n.render&&n.render.onLevelReady&&n.render.onLevelReady()}catch{}
    n.game&&n.game.onLevelChanged&&n.game.onLevelChanged();
    return!0;
  }catch(err){
    console.error("[switch] slSwitchScenario failed",err);
    return!1;
  }
}
function PgExpanded(n){
  let e=new At;e.name="level",n.scene.add(e);
  let t=uw(n);
  hP(t);
  const districts=slBuildDistricts(t,"expanded");
  let i=buildCitadelScene(t), s=mw(t);
  const m=slPortMission(t,"expanded");
  slApron(t);slMastLights(n,t.dynRoot);t.staticRoot.updateMatrixWorld(!0);
  let l=[];t.staticRoot.traverse(R=>{R.userData&&R.userData.noMerge&&!(R.parent&&dP(R.parent,t.staticRoot))&&l.push(R)});
  for(let R of l)t.dynRoot.attach(R);
  let c=new Set;t.staticRoot.traverse(R=>{R.isMesh&&!Array.isArray(R.material)&&c.add(R.material)});
  let u=new Map;
  for(let R of c)if(!(!R.isMeshStandardMaterial||R.vertexColors||R.transparent||!R.name||!(n.mats.names||[]).includes(R.name)))try{
    let z=R.userData&&R.userData.interior?{
      interior:!0
    }:{};
    if(n.mats.get(R.name,z)!==R)continue;
    let I=n.mats.get(R.name,{
      ...z,vertexColors:!0
    });
    I!==R&&c.has(I)&&u.set(R,I)
  }catch{}
  t.staticRoot.traverse(R=>{
    if(!R.isMesh||Array.isArray(R.material))return;
    let z=u.get(R.material);
    z&&(R.material=z);
    let I=!R.material.transparent&&!R.material.isMeshBasicMaterial;
    R.castShadow=I,R.receiveShadow=!R.material.isMeshBasicMaterial
  });
  let f={count:0,update(){}};try{f=fw(t.staticRoot)}catch(R){console.error("[level] label atlas failed",R)}
  let h=ig(t.staticRoot,{stream:n.params?.stream!=="0"});h.name="level-merged",e.add(h),e.add(t.dynRoot);
  slAttachTerminals(t,m);
  t.staticRoot.clear();
  let p=0;h.traverse(R=>{if(R.isMesh){let z=R.geometry;p+=(z.index?z.index.count:z.attributes.position.count)/3}});
  let d={pos:Rt(-33,0,18),yaw:-ss*.65},
      x=(R,z,I)=>({pos:Rt(R,0,z),zone:I,type:"ground"}),
      v=(R,z,I,L)=>({pos:Rt(R,z,I),zone:L,type:"air"}),
      y=[
        x(-18,-3,"yard"),x(-12,11,"yard"),x(-3,-6,"yard"),x(10,-4,"yard"),x(12,11,"yard"),x(-1,12,"yard"),x(8,19,"yard"),x(-18,12,"yard"),
        v(-8,10,6,"yard"),v(6,11,8,"yard"),v(-14,12,-2,"yard"),v(12,10,-2,"yard"),v(0,13,18,"yard"),v(-12,11,22,"yard"),
        x(-18,-15,"shed"),x(-9,-18,"shed"),x(0,-15,"shed"),x(11,-22,"shed"),x(-12,-24,"shed"),x(3,-24,"shed"),
        v(-10,10,-16,"shed"),v(4,10,-18,"shed"),v(-16,11,-22,"shed"),v(12,11,-20,"shed"),
        x(22,-8,"quay"),x(26,-2,"quay"),x(22,4.53,"quay"),x(27.52,20.03,"quay"),x(18,22,"quay"),x(25,-22,"quay"),
        v(34,10,2,"quay"),v(36,11,-12,"quay"),v(34,9,16,"quay"),v(24,12,8,"quay"),v(32,10,23,"quay"),v(22,12,-18,"quay")
      ],
      b=[
        {name:"gate",min:[-40,-30],max:[-22,30]},
        {name:"yard",min:[-22,-11],max:[16,30]},
        {name:"shed",min:[-22,-30],max:[16,-11]},
        {name:"quay",min:[16,-30],max:[40,30]}
      ],
      g=[],
      E=[
        {pos:[-33,2.4,19],look:[0,4.5,4]},
        {pos:[-18,4.2,12.6],look:[0,3.2,4]},
        {pos:[-6,5.2,9],look:[1,3.5,3]},
        {pos:[6,4.8,6],look:[-4,3.5,-16]},
        {pos:[2,5.2,-7],look:[0,4.7,-19]},
        {pos:[-8,6.8,-10],look:[8,4.8,-15]},
        {pos:[11,7.2,-5],look:[22,4.5,-12]},
        {pos:[18,6.3,1],look:[28,4,11]},
        {pos:[24,3.2,10],look:[31,2,19]},
        {pos:[27,2.1,16],look:[31.5,-.8,21]}
      ],
      M=[
        Rt(-28,0,15),Rt(-23,0,16),Rt(-16,0,12),Rt(-12,0,8),Rt(-8,0,11),Rt(-4,0,6),Rt(4,0,6),Rt(9,0,8),
        Rt(-6,0,-2),Rt(4,0,-4),Rt(11,0,-5),Rt(-16,0,-5),Rt(-10,0,-14),Rt(-2,0,-14),Rt(6,0,-14),
        Rt(-9,0,-22),Rt(1,0,-22),Rt(10,0,-21),Rt(-15,0,20),Rt(-6,0,19),Rt(2,0,20),Rt(11,0,19),
        Rt(20,0,-8),Rt(25,0,-6),Rt(21,0,5),Rt(24.18,0,5.47),Rt(11.21,0,9.86),Rt(15.7,0,21.86),Rt(0,2.59,4),Rt(22.6,2.59,-15)
      ],
      _=n.physics.nav,
      T=R=>{
    if(!(!_||!_.isWalkable||R.y>.2||_.isWalkable(R.x,R.z)))for(let z of[.5,1,1.5,2,3])for(let I=0;
    I<8;
    I++){
      let L=R.x+Math.cos(I*.7854)*z,U=R.z+Math.sin(I*.7854)*z;
      if(_.isWalkable(L,U)){
        R.x=L,R.z=U;
        return
      }
    }
  };
  M.forEach(T),y.forEach(R=>{R.type==="ground"&&T(R.pos)});
  let w=!1;
  return{
    scenario:"expanded",root:e,playerStart:d,objectives:m,extraction:{pos:s.extraction.clone(),radius:2.5},
    supplies:[
      slSupplySite(n,"sup_yard","堆场补给箱",-10.5,6.2),
      slSupplySite(n,"sup_high","南区补给箱",-2.4,13.5),
      slSupplySite(n,"sup_shed","燃料区补给箱",.5,-18.5),
      slSupplySite(n,"sup_quay","码头补给箱",18,23.5),
      ...districts.map(d=>slSupplySite(n,"sup_"+d.id,d.label+"补给箱",d.x,d.z))
    ],
    turrets:[
      {pos:Rt(3.2,2.59,6.8),yaw:-1.2},
      {pos:Rt(-9.5,0,-21),yaw:.6},
      {pos:Rt(-.5,0,20),yaw:2.4},
      {pos:Rt(20.8,2.59,-12.5),yaw:-2.1}
    ],
    districts,enemySpawns:y,outerSpawns:slOuterSpawns(x,v),zones:slPortZones(b,districts),interiorBoxes:g.concat(t.districtInteriors),cinematicPath:E,coverPoints:M,
    skylights:i.skylights,shedLights:i.lights,
    vantage:{stairsFoot:Rt(-14.2,0,4),roof:Rt(0,2.59,4)},
    stream:h.stream,
    stats:{stream:h.stream?.stats,labelsAtlased:f.count,containers:t.placed.filter(R=>R.name.startsWith("container")).length,props:t.placed.length,tris:Math.round(p),meshes:h.children.length+pP(t.dynRoot)},
    slBeams:t.dynRoot.userData.slBeams,placed:t.placed,explosives:t.explosives,
    groundSurfaceAt(R,z){return t.isMetal(R,z)?"metal":"concrete"},
    update(R){i.update(R),f.update(R);for(let z=0;z<t.updaters.length;z++)try{t.updaters[z](R)}catch(I){w||(w=!0,console.error("[level] updater threw",I))}}
  }
}
