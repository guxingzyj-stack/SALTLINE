// Cold-chain assignment only. The inner port remains in the same coordinates.
// 175 × 216 m on land, compared with the original 105 × 120 m.
const slColdSites={freezer:[-106,-84],intermodal:[-102,84],dock:[22,30]};
function slColdBounds(n,cold){
  Kn.min.set(cold?-145:-75,0,cold?-108:-60);
  Kn.max.z=cold?108:60;
  n.physics?.resizePort?.();
}
// The pause chart and the asphalt painter use the same interrupted lines at junctions.
const slColdRoads=[];
for(const z of [-66,66])for(const [x,len] of [[-141,31],[-102,14],[-80,33],[-39,58]])slColdRoads.push([x,z,len]);
for(const z of [-33,31])for(const [x,len] of [[-141,31],[-102,14],[-80,7]])slColdRoads.push([x,z,len]);
for(const x of [-106,-84])for(const [z,len] of [[-62,25],[-29,29],[8,19],[35,27]])slColdRoads.push([x,z,len,true]);
for(const x of [-43,23])for(const [z,len] of [[-104,34],[-62,4],[58,4],[70,34]])slColdRoads.push([x,z,len,true]);
slColdRoads.push([-141,4,31],[-102,4,29],[-106,-81,11,true],[-102,70,8,true]);
function slColdSpawns(ground,air){
  const positions={
    freezer:[[-129,-85],[-116,-73],[-93,-85],[-90,-64],[-79,-98],[-56,-81],[-43,-65],[-27,-74],[-5,-84],[16,-73],[24,-97]],
    exchange:[[-81,-51],[-108,-43],[-131,-33],[-83,-23],[-112,-5],[-138,5],[-94,5],[-85,26],[-130,31],[-106,45],[-82,55]],
    intermodal:[[-134,79],[-126,65],[-116,84],[-95,71],[-79,87],[-64,68],[-43,81],[-22,66],[-7,84],[19,65],[23,89]]
  };
  const sites=[];
  for(const [zone,points] of Object.entries(positions)){
    for(const [x,z] of points)sites.push(ground(x,z,zone),air(x,10,z,zone));
  }
  return sites;
}
function slBuildColdPort(t,sites,kit){
  const freeze=0xb4ebff,sodium=0xffbc70;
  sites.push(
    {id:"freezer",label:"北港冷库",x:-115,z:-79,lamps:[[-111,4.8,-85,freeze,78],[-101,4.8,-85,freeze,80]]},
    {id:"exchange",label:"西港转运站",x:-107,z:11,lamps:[[-110,5.2,1,sodium,98],[-102,5.2,1,freeze,86]]},
    {id:"intermodal",label:"南港货场",x:-112,z:78,lamps:[[-107,6.2,86,sodium,126],[-97,6.2,86,freeze,119]]}
  );
  const {box,cyl,col,rod,ibeam}=t;
  const {shelter,post,frame,freight,pallet,office,truck,vessel,compressor,marker,solid,text}=kit;
  const steel="steel_dark",silver="steel_galv",white="paint_white",blue="paint_blue",teal="paint_teal";
  const orange="paint_orange",yellow="paint_yellow",red="paint_red",hazard="hazard_stripes";
  const lamp=t.G.mats.emissive(0xbaf2ff,2.15),amber=t.G.mats.emissive(0xffaa53,2.1);
  const parts=[-1,1];

  // Insulated storehouses have sealed, ribbed backs and a recessed apron.
  // Canopies are open on three sides to permit a drive-through stop.
  function store(x,z,w,accent,sign,face=1){
    const h=7.15;
    solid("concrete_dirty",x,z,w,10,.52);
    solid(white,x,z,w,10,h-.52,.52);
    box(steel,w+.4,.32,10.5,x,h+.09,z);
    box("corrugated_roof",w+.68,.12,10.6,x,h+.31,z);
    for(const side of parts){
      const end=x+side*(w*.5+.08);
      box(accent,.17,.75,10.18,end,h-.48,z);
      for(let k=-4;k<=4;k++)box(silver,.13,6.09,.055,end,3.6,z+k*1.1);
      box(accent,w,.81,.1,x,h-.45,z+5.05*side);
      for(let k=-w/2+.2;k<w/2;k+=1.2)box(silver,.05,5.7,.11,x+k,3.38,z+5.025*side);
      const cx=x+side*w*.32;
      compressor(cx,z+2.5,h+.4);
      box(steel,.23,.19,4.7,cx,h+.54,z-.3);
    }
    const front=z+5*face,plane=face>0?"z+":"z-";
    const bays=Math.floor(w/7);
    for(let j=0;j<bays;j++){
      const cx=x+(j+.5-bays*.5)*w/bays;
      box(steel,5.3,4.92,.26,cx,2.48,front+.15*face);
      box("steel_worn",4.79,4.56,.14,cx,2.29,front+.25*face);
      for(let k=1;k<12;k++)box(silver,4.78,.045,.052,cx,k*.38,front+.34*face);
      for(const side of parts){
        box(hazard,.22,1.65,.2,cx+side*2.53,.86,front+.32*face);
        box(steel,.34,.73,.19,cx+side*2.02,.42,front+.405*face);
      }
      box(accent,5.65,.48,.33,cx,4.87,front+.31*face);
      box(lamp,2.5,.064,.12,cx,4.72,front+.52*face);
      box(steel,3.05,.95,.075,cx,2.9,front+.395*face);
      text(sign+" / "+(j+1),.48,cx,2.9,front+.448*face,plane);
      col(cx-2.67,0,front-.49,cx+2.67,5.1,front+.49,"metal");
    }
  }

  // North: loading doors, cold store, refrigerant yard and reefer bays.
  store(-106,-97,28,teal,"N4");
  shelter(-106,-84,22,11,5.7,teal,"N4   /   FROST");
  frame(-106,-84,7,6);
  marker(-97,-75,false,"N4  COLD");
  truck(-129,-91,white,true);
  freight(-128,-77,blue);freight(-128,-77,white,2.5);
  pallet(-112,-86,1.38,2.2,white);pallet(-100,-81);
  office(-71,-83,teal,"QC  04");
  for(const x of [-72,-61,-50])vessel(x,-98,3.48,12,teal,(x+72)/11+1);
  for(const x of [-72,-61]){
    cyl(silver,.22,11,x+5.5,9.78,-98,{axis:"x",seg:10});
    cyl(steel,.145,11,x+5.5,10.26,-98,{axis:"x",seg:8});
  }
  truck(-56,-74,teal,true);
  store(-15,-97,30,blue,"02");
  for(const x of [-32,-12,8]){freight(x,-79,white);freight(x,-79,teal,2.5)}
  marker(15,-76,true,"02  PIER");

  // West: a transfer hall, separated yards and a high carrier bridge
  // across the two main lanes. All low support columns have nav bounds.
  shelter(-106,3,21,12,6.2,orange,"W5   /   TRANSFER");
  marker(-96,10,true,"W5  HUB");
  office(-128,14,orange,"W5  OPS");
  store(-126,-48,21,orange,"W5");
  truck(-123,-19,red);
  for(const s of parts){
    const z=16*s,x=-95;
    post(-114,z,7.7);post(-76,z,7.7);
    ibeam(steel,"x",38,x,7.4,z,{width:1.63,depth:.68,tf:.082,tw:.08});
    col(-114,7.06,z-.82,-76,8.67,z+.82,"metal");
    for(const d of parts){
      box(orange,38,.15,.13,x,8.57,z+d*.69);
      cyl(silver,.29,38,x,8.02,z+d*.343,{axis:"x",seg:10});
      for(let i=0;i<19;i++)box(steel,.12,1.29,.12,x-18+i*2,7.96,z+d*.69);
      box(steel,6,1.45,.19,x,7.92,z+d*.86);
      text("W5",.91,x,7.96,z+d*.976,d>0?"z+":"z-");
      box(amber,1.65,.086,.18,x+2.07*d,7.36,z+d*.99);
    }
  }
  for(const [x,z] of [[-95,-50],[-95,-17],[-126,42],[-92,44]]){
    freight(x,z,blue);
    freight(x,z,orange,2.5);
    freight(x,z+3.5,white);
    pallet(x+5,z+1);
  }
  for(const x of [-133,-120])vessel(x,55,3.5,10.5,orange,x===-133?4:5);

  // South: a rail bridge crane over the freight platform, with a suspended
  // spreader, warning lamps, tracks and grounded rolling stock.
  function gantry(x,z){
    const span=24;
    for(const k of parts){
      const cx=x+k*span/2;
      box(steel,.16,.055,23,cx,.037,z);
      solid(steel,cx,z,1.55,11,.62);
      for(const q of parts){
        const zz=z+q*4.65;
        solid(orange,cx,zz,.96,1,10,.62);
        box(hazard,1.02,1.36,1.07,cx,1.48,zz);
        box(steel,1.41,.64,1.44,cx,10.53,zz);
        rod(silver,[cx,3.4,zz],[cx,9.6,z],.19);
        box(white,1.02,.56,1.07,cx,8.52,zz);
        box(amber,.55,.18,.55,cx,11.84,zz);
      }
      box(orange,1.09,1.15,15.6,cx,11,z);
      const zz=z+k*4.65;
      solid(orange,x,zz,26.4,1.15,1.32,10.35);
      for(let d=-12;d<=12;d+=2)box(steel,.096,1.45,1.24,x+d,11,zz);
      box(steel,10,1.33,.12,x,11,zz+k*.662);
      text("S6   /   CARGO",.78,x,11,zz+k*.738,k>0?"z+":"z-");
      for(const side of parts)box(lamp,3.25,.124,.36,x+side*6,10.28,zz);
      for(const side of parts)cyl(steel,.049,5.2,x+k*3+4.6,9.51,z+side*1.025,{seg:6});
    }
    solid(steel,x+4.6,z,7,12,.53,11.68);
    box(white,4.92,1.71,4.88,x+4.6,13,z);
    box(silver,5.42,.17,5.44,x+4.6,13.9,z);
    box(steel,7,.45,2.55,x+4.6,6.68,z);
    box(hazard,6.8,.24,2.66,x+4.6,6.87,z);
    col(x+1,6.45,z-1.35,x+8.2,7,z+1.35,"metal");
    t.districtInteriors.push({min:Rt(x-11,0,z-4),max:Rt(x+11,10.2,z+4)});
  }
  gantry(-102,84);
  frame(-102,84,7,6);
  marker(-93,74,false,"S6  RAIL");
  office(-133,88,orange,"S6  RAIL");
  truck(-70,78,orange);
  for(const z of [95,101]){
    for(const q of parts)box("steel_worn",146,.066,.13,-65,.044,z+q*.83);
    for(let x=-137;x<8;x+=1.35)box("wood_pallet",.23,.044,2.54,x,.022,z);
    for(const x of z===95?[-62,-47,-32,-17,-2]:[-129,-114,-99,-84,-69]){
      solid(steel,x,z,14,2.8,.38,.86);
      for(const s of parts)for(const dx of [-.62,.62]){
        cyl(steel,.456,2.18,x+s*5.31+dx,.47,z,{axis:"z",seg:10});
        for(const q of parts)cyl(silver,.18,.2,x+s*5.31+dx,.47,z+q*1.06,{axis:"z",seg:8})
      }
      for(const k of parts){
        freight(x+k*3.23,z,k===1?teal:orange,1.24);
        box(yellow,.67,.19,2.89,x+k*5.8,1,z)
      }
    }
  }
  for(const x of [-54,-30,-7,10]){freight(x,79,blue);freight(x,79,red,2.5)}
  marker(15,83,true,"06  PIER");
  // Reserve a pair of existing local lights per district, plus unlit poles
  // along the main connectors. No extra shadow cameras or scene passes.
  for(const [x,z] of [[-85,-101],[-51,-84],[-18,-74],[14,-94],[-135,-7],[-121,25],[-80,53],[-129,72],[-72,90],[-28,88],[13,99]]){
    solid(steel,x,z,.65,.65,.91);
    cyl(silver,.121,11.1,x,6.45,z,{rTop:.071,seg:7});
    box(steel,3.04,.25,.72,x,12,z);
    for(const d of parts)box(lamp,1.16,.084,.57,x+d*.75,11.85,z);
    col(x-.15,0,z-.15,x+.15,12,z+.15,"metal")
  }
}
