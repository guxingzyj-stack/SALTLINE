// The outer ring shares the original material library, label atlas and static
// batching. Coordinates use the same metre grid as the two inner districts.
function slBuildDistricts(t, scenario){
  const classic=scenario==="classic", T=t.THREE;
  const sites=[
    {id:"west", label:classic?"机修车间":"净水工区", x:-55,z:4},
    {id:"north",label:classic?"冷链货站":"雷达中心",x:-18,z:-38},
    {id:"south",label:classic?"铁路货场":"潮汐电站",x:-9,z:37}
  ];
  const interiors=t.districtInteriors=[];
  const {box,cyl,col,label}=t;
  const steel="steel_dark", zinc="steel_galv", concrete="concrete_dirty", roof="corrugated_roof",
    yellow="paint_yellow", white="paint_white", orange="paint_orange", teal="paint_teal",
    hazard="hazard_stripes", wood="wood_pallet", dark="rubber";
  const warm=t.G.mats.emissive(0xffb051,2.1), cold=t.G.mats.emissive(0x9fe0ff,1.9);
  const sides=[-1,1], half=Math.PI/2;
  const pipe=(m,a,b,r)=>t.rod(m,a,b,r,{seg:8});
  const text=(s,h,x,y,z,face,color="white")=>label(s,h,x,y,z,face,{color,font:"stencil",distress:.28});
  const base=(x,z,w,d,h,y=0,m="metal")=>col(x-w/2,y,z-d/2,x+w/2,y+h,z+d/2,m);
  const solid=(m,x,z,w,d,h,y=0)=>{
    box(m,w,h,d,x,y+h/2,z);
    base(x,z,w,d,h,y,m===concrete?"concrete":"metal");
  };
  function post(x,z,h,m=steel){
    box(m,.34,h,.34,x,h/2,z);
    box(concrete,.58,.28,.58,x,.14,z);
    box(hazard,.37,.62,.37,x,.65,z);
    base(x,z,.46,.46,h);
  }
  function frame(x,z,w,d){
    for(const k of sides){
      box(yellow,w,.008,.075,x,.013,z+k*d/2);
      box(yellow,.075,.008,d-.075,x+k*w/2,.013,z);
    }
  }
  function guard(x,z,length,y,alongX=true){
    const w=alongX?length:.065, d=alongX?.065:length;
    for(const h of [.48,1])box(yellow,w,.055,d,x,y+h,z);
    const count=Math.ceil(length/2.5);
    for(let i=0;i<=count;i++){
      const s=length*(i/count-.5);
      box(steel,.065,1,.065,x+(alongX?s:0),y+.5,z+(alongX?0:s));
    }
    base(x,z,w,d,1,y);
  }
  function shelter(x,z,w,d,h,accent,title,probeX=x){
    const edge=w/2-.35, span=d/2-.35;
    for(const k of sides){
      for(const end of sides)post(x+k*edge,z+end*span,h);
      box(steel,.26,.4,d,x+k*edge,h-.21,z);
      box(accent,.14,.78,d,x+k*w/2,h-.27,z);
      text(title,.49,x+k*(w/2+.084),h-.27,z,k>0?"x+":"x-");
      box(accent,w+.18,1,.18,x,h-.43,z+k*d/2);
      text(title,.66,x,h-.44,z+k*(d/2+.11),k>0?"z+":"z-");
      for(const end of sides){
        // Knee braces stiffen the long spans without adding extra pillars.
        box(steel,.16,2.6,.18,x+(1-edge)*end,h-1.08,z+k*span,{r:[0,0,-end*Math.PI/4]});
        box(warm,1.6,.065,.09,x+end*(edge-1.8),h-.82,z+k*(d/2+.11));
      }
    }
    for(const f of [-.32,0,.32]){
      box(steel,w,.32,.17,x,h-.22,z+d*f);
      box(cold,w*.46,.05,.16,x,h-.402,z+d*f);
    }
    solid(roof,x,z,w+.45,d+.45,.15,h);
    interiors.push({min:new T.Vector3(x-w/2,0,z-d/2),max:new T.Vector3(x+w/2,h,z+d/2),probeX});
  }

  // Banded timber and steel loads use one solid footprint per stack.
  function pallet(x,z,h=1.3,w=2.2,m=wood){
    const d=1.55;
    base(x,z,w,d,h,0,m===wood?"wood":"metal");
    for(const i of [-1,0,1])box(wood,.2,.17,d,x+i*(w/2-.13),.085,z);
    box(m,w,h-.17,d,x,(h+.17)/2,z);
    for(const k of sides)box(steel,.08,h-.15,d+.035,x+k*w*.31,(h+.17)/2,z);
    if(h>1.8)box(zinc,w+.03,.07,d+.03,x,h/2,z);
    text("SL",.22,x,.61,z+.78,"z+",m===wood?"black":"white");
  }
  function freight(x,z,m,height=0){
    box(m,6,2.5,2.44,x,height+1.25,z);
    for(const k of sides){
      for(let j=-5;j<=5;j++)box(m,.1,2.34,.04,x+j*.51,height+1.25,z+k*1.235);
      for(const y of [.08,2.42])box(steel,6.08,.14,.08,x,height+y,z+k*1.235);
      box(zinc,.07,2.34,.06,x+3.03,height+1.25,z+k*.48);
    }
    box(steel,2.35,.67,.085,x,height+1.72,z+1.27);
    text("SALTLINE",.38,x,height+1.72,z+1.32,"z+");
    base(x,z,6,2.5,2.5,height);
  }
  function compressor(x,z,y=0){
    box(white,2.5,1.36,.95,x,y+.68,z);
    for(const side of sides){
      cyl(steel,.51,.08,x+side*.59,y+.69,z+.49,{axis:"z",seg:12});
      for(let j=-2;j<=2;j++)box(zinc,.95,.044,.045,x+side*.59,y+.69+j*.16,z+.55);
    }
    if(y===0)base(x,z,2.5,1,1.36);
  }
  function office(x,z,accent,code){
    solid(concrete,x,z,9,5.6,.53);
    solid(white,x,z,8.85,5.45,3.35,.53);
    box(accent,9.24,.39,5.96,x,3.96,z);
    box(steel,8.91,1.31,5.51,x,2.12,z);
    box(accent,9,.23,5.55,x,1.28,z);
    for(const k of sides){
      for(let j=-3;j<=3;j++)box(zinc,.07,1.34,.046,x+j*1.2,2.12,z+2.765*k);
      for(let j=-1;j<=1;j++)box(zinc,.046,1.34,.07,x+4.46*k,2.12,z+j*1.3);
      box(cold,1.18,.075,.09,x+2.1*k,2.65,z+2.78*k);
      box(accent,1.45,2.83,.16,x-2.85*k,1.44,z+2.8*k);
      box(zinc,.45,.05,.1,x-2.85*k,1.18,z+2.92*k);
      text(code,.5,x+1.4*k,.82,z+2.75*k,k>0?"z+":"z-","black");
    }
    compressor(x+2,z,4.16);
    cyl(steel,.057,3.85,x-3,6.02,z,{seg:6});
    cyl(warm,.088,.15,x-3,8,z,{seg:6});
  }

  // A walk-through loading platform. Clearance under the deck is 2.7 m;
  // the stairs have a separate, solid riser at each 24 cm step.
  function platform(x,z){
    const h=2.88;
    for(const k of sides){
      for(const d of sides)post(x+3.72*k,z+d*2.15,h);
      guard(x,z+k*2.45,8,h);
      guard(x-4,z+k*1.8,1.3,h,false);
    }
    guard(x+4,z,4.9,h,false);
    solid(steel,x,z,8,4.9,.18,h-.18);
    t.metalRects.push([x-9,z-2.45,x+4,z+2.45]);
    for(let j=0;j<12;j++){
      const px=x-4-(11.5-j)*.4, y=(j+1)*.24;
      solid(steel,px,z,.4,2.25,y);
      box(yellow,.06,.02,2.24,px-.165,y,z);
    }
    for(const k of sides){
      const p=z+k*1.1;
      pipe(yellow,[x-8.8,.99,p],[x-4,h+.99,p],.041);
      for(const j of [0,5,10])box(steel,.057,1,.057,x-8.72+j*.4,j*.24+.55,p);
    }
    box(hazard,7.99,.16,.05,x,h-.1,z-2.47);
  }

  function truck(x,z,accent,chilled=false){
    // Wheel faces and a contrasting windscreen make the cab legible from the road.
    base(x,z,8.35,2.4,2.8);
    box(steel,8.15,.42,2.2,x,.75,z);
    box(accent,2.25,2.08,2.37,x+2.99,1.96,z);
    box(steel,2.34,.83,2.4,x+2.99,2.34,z);
    box(accent,2.4,.15,2.51,x+2.99,3.04,z);
    box(zinc,.12,.29,2.47,x+4.18,.71,z);
    box(accent,.12,.93,2.43,x+2.45,2.31,z);
    box(accent,.12,.93,2.43,x+4.06,2.31,z);
    box(steel,.16,.56,1.14,x+4.13,1.28,z);
    for(let i=0;i<4;i++)box(zinc,.062,.036,1.05,x+4.21,1.1+i*.12,z);
    box(zinc,.04,.79,.07,x+4.17,2.31,z);
    box(hazard,.085,.23,2.13,x-4.19,.84,z);
    for(const k of sides){
      box(warm,.13,.22,.46,x+4.12,1.15,z+.85*k);
      box(dark,.75,.05,.05,x+2.92,1.78,z+1.2*k);
      box(steel,.08,.08,.34,x+3.99,2.66,z+1.29*k);
      box(zinc,.15,.4,.18,x+3.99,2.5,z+1.42*k);
      box(hazard,1.75,.15,.04,x-.35,.73,z+1.11*k);
      for(const row of [-3.02,-1.69,3.2]){
        cyl(dark,.54,.29,x+row,.55,z+1.09*k,{axis:"z",seg:12});
        cyl(zinc,.27,.31,x+row,.55,z+1.1*k,{axis:"z",seg:8});
      }
    }
    if(!chilled){
      box(zinc,5.86,.24,2.4,x-1.24,1.05,z);
      for(const k of sides)box(accent,5.84,.49,.09,x-1.24,1.36,z+1.16*k);
      return;
    }
    box(white,5.84,2.64,2.4,x-1.24,2.28,z);
    base(x-1.24,z,5.84,2.4,.8,2.8);
    box(teal,5.9,.26,2.45,x-1.24,1.52,z);
    for(const k of sides)text("COLD  /  04",.5,x-1.24,2.73,z+1.212*k,k>0?"z+":"z-","black");
  }

  function works(){
    shelter(-60,-12,18,17,5.6,orange,"W1   /   SERVICE",-53.6);
    solid(roof,-60,-20.4,17.1,.16,5.5);
    for(const k of sides){
      box(steel,.23,.33,15,-60+5.9*k,4.6,-12);
      frame(-60+5.9*k,-12,3.8,12.2);
    }
    box(yellow,12.4,.37,.53,-60,4.31,-12);
    for(const end of sides)pipe(steel,[-60+end*.36,4.2,-12],[-60+end*.36,2.67,-12],.028);
    box(hazard,1.1,.35,.42,-60,2.66,-12);
    truck(-60,-12,orange);
    t.decal("oil_stain",2.4,-59.2,.018,-9.6,"y+");
    t.decal("grime_streak",3.3,-61,2.1,-20.3,"z+");
    for(const k of sides){
      box(orange,2.5,.58,.12,-60+k*5,3.8,-20.25);
      text(k>0?"BAY 02":"BAY 01",.34,-60+k*5,3.8,-20.18,"z+");
    }
    pallet(-53.5,-18,1.48,2.9);
    pallet(-66.5,-6,2.02,1.85,teal);
    t.place("toolbox_cart",-57.8,-9,half,{seed:12});
    t.place("tire_stack",-67.2,-15,0,{seed:14});
    freight(-66,-27,teal);
    freight(-58,-26,orange);
    freight(-58,-26,white,2.5);
    pallet(-49,-24,1.4);
    office(-64,14,orange,"CHECK IN");
    platform(-52,21);
    freight(-65,25,orange);
    pallet(-51,10,1.63);
    pallet(-50,12.2,1.2,1.95,teal);
    frame(-52,21,9.3,6.1);
  }
  function coldStore(){
    office(-63,-50,teal,"COLD 02");
    truck(-56,-39,teal,true);
    freight(-51,-50,white);
    freight(-51,-50,teal,2.5);
    shelter(-18,-47,27,13,6.12,teal,"N2   /   COLD STORAGE");
    solid(roof,-18,-52.7,23,.19,6);
    for(const k of sides){
      solid(white,-18+k*7,-49,7.45,6.9,4.34);
      const cx=-18+k*7;
      box(steel,4.56,3.45,.12,cx,1.75,-45.5);
      for(let j=1;j<=7;j++)box(zinc,4.53,.031,.06,cx,j*.46,-45.4);
      box(teal,4.9,.57,.18,cx,3.93,-45.47);
      text(k>0?"02  /  -4 C":"01  /  -8 C",.35,cx,3.92,-45.36,"z+");
      box(cold,3.85,.062,.16,cx,3.55,-45.34);
      box(hazard,4.63,.18,.11,cx,.16,-45.41);
      compressor(cx,-46.55,4.35);
      for(const i of sides)box(hazard,.37,1.08,.12,cx+i*2.51,.55,-45.48);
      frame(cx,-41,5.5,6.75);
    }
    pallet(-18,-50,1.58,2.66);
    pallet(-29,-40,1.15,2.25,teal);
    truck(-35,-51,teal,true);
    freight(-36,-41,teal);
    for(const x of [3,15]){
      freight(x,-53,teal);
      freight(x,-53,white,2.5);
      freight(x,-49,white);
      compressor(x,-47);
    }
    truck(18,-39,orange,true);
    frame(18,-39,10.5,4.8);
    pallet(2.7,-40,2.2,2.2);
    pallet(5.2,-40,1.2,2.5,teal);
    t.place("jersey_barrier",24.2,-47,half,{seed:37});
  }

  function freightYard(){
    // Rails are flush with the apron at both vehicle crossings.
    for(const dz of [-.77,.77])box(zinc,90,.028,.11,-22,.026,45+dz);
    for(let i=-66;i<=23;i+=1.17){
      if(Math.abs(i+43)>2.7)box(wood,.23,.018,2.65,i,.01,45);
    }
    for(const x of [-67,23]){
      solid(steel,x,45,.51,2.98,.93);
      box(hazard,.55,.31,3.1,x,.86,45);
    }
    for(const [x,m] of [[-60,orange],[-31,teal],[8,orange]]){
      box(steel,11.3,.47,2.64,x,1.03,45);
      box(yellow,11.4,.1,2.68,x,1.17,45);
      base(x,45,11.3,2.67,1.27);
      for(const k of sides){
        for(const i of [3.6,4.9])cyl(steel,.46,2.38,x+i*k,.47,45,{axis:"z",seg:10});
      }
      freight(x,45,m,1.27);
    }
    // Rail-mounted bridge crane and suspended spreader over the transfer lane.
    for(const k of sides){
      for(const end of sides)post(-9+end*10,45+k*5.8,9,orange);
      for(const end of sides){
        const x=-9+end*10,z=45+k*5.8;
        box(steel,.42,.57,.41,x,5.83,z);
        box(steel,.49,.21,.53,x,1.08,z);
        box(warm,.19,.09,.16,x,1.3,z-.14);
      }
      box(orange,21.5,1.21,.85,-9,9.15,45+k*5.8);
      text("S3   /   RAIL TRANSFER",.75,-9,9.17,45+k*6.24,k>0?"z+":"z-");
      box(yellow,21.6,.19,1,-9,9.8,45+k*5.8);
      box(orange,.57,.81,12.4,-9+k*10,8.8,45);
      for(const end of sides)box(orange,.37,4.15,.45,-9+end*8.6,7.26,45+k*5.8,{r:[0,0,end*Math.PI/4]});
      box(steel,.41,.42,12.9,-9+2.7*k,10.1,45);
      for(const end of sides)pipe(steel,[-9+2.7*k,9.9,45+end],[-9+2.7*k,5.62,45+end],.035);
      box(hazard,6.62,.45,.18,-9,5.5,45+k);
      box(yellow,.44,.47,2.3,-9+2.7*k,5.5,45);
      box(warm,1.6,.14,.12,-9+k*8,8.7,38.75);
    }
    box(orange,2.12,2.23,1.95,-1.87,7.35,39.2);
    box(steel,2.2,1.08,2,-1.87,7.57,39.2);
    box(hazard,2.19,.23,2,-1.87,6.42,39.2);
    for(const u of [-2.7,-1.87,-1.04])box(orange,.078,1.12,2.04,u,7.54,39.2);
    office(-61,38,orange,"RAIL 03");
    pallet(-52,38,1.38);
    freight(-61,53,teal);
    freight(-54,53,orange);
    freight(-54,53,white,2.5);
    pallet(-33,38,1.55,2.75);
    pallet(-32,53,1.84,2.75);
    freight(-14,53,teal);
    pallet(3,38,1.62,2.91,teal);
    office(17,37.7,teal,"DOCK 07");
    truck(14,52,orange);
    t.place("cable_reel",4,52,0,{seed:18});
  }

  // Treatment vessels stand on square concrete plinths. The upper pipework
  // is kept above head height, so the aisles between tanks remain walkable.
  function vessel(x,z,r,h,band){
    const w=2*r+.3;
    solid(concrete,x,z,w,w,.42);
    cyl(white,r,h-.42,x,(h+.42)/2,z,{seg:16});
    base(x,z,1.7*r,1.7*r,h-.42,.42);
    for(const y of [.64,h*.44,h-.28])cyl(zinc,r+.04,.105,x,y,z,{seg:16});
    cyl(band,r+.05,.74,x,h-.89,z,{seg:16});
    cyl(zinc,r+.07,.66,x,h+.31,z,{rTop:.48,seg:16});
    cyl(steel,.36,.83,x,h+.87,z,{seg:8});
    for(const k of sides)pipe(steel,[x+k*.28,.42,z+r],[x+k*.28,h+.14,z+r],.049);
    const count=Math.floor((h-.7)/.36);
    for(let i=0;i<count;i++)box(zinc,.59,.045,.055,x,.72+i*.36,z+r+.04);
    box(steel,.94,.33,.2,x+r*.55,1.82,z+.86*r);
    for(const k of sides){
      box(steel,.09,1.23,1.93,x+k*r,h*.52,z);
      text("H2O",.57,x+k*(r+.06),h*.52,z,k>0?"x+":"x-");
    }
  }
  function manifold(x,z,width,h){
    for(const k of sides){
      const offset=z+k*.36;
      const m=k<0?teal:orange;
      cyl(m,.27,width,x,h,offset,{axis:"x",seg:10});
      for(let f=-1;f<=1;f++)cyl(zinc,.32,.28,x+f*(width/2-.22),h,offset,{axis:"x",seg:10});
    }
  }
  function treatment(){
    office(-62,-25,teal,"WATER 05");
    for(const x of [-66,-58,-50]){
      vessel(x,-14,2.44,6.6,teal);
      cyl(teal,.19,4,x,4.4,-9.6,{axis:"z",seg:8});
      solid(steel,x,-7.7,.48,1.28,4.36);
      box(hazard,.5,.75,1.3,x,.75,-7.7);
      box(teal,.52,.52,1.31,x,3.97,-7.7);
      box(warm,.085,.13,.72,x+.25,3.94,-7.7);
      compressor(x,-4.8);
    }
    manifold(-58,-7.7,16.9,4.5);
    for(const x of [-65,-54]){
      vessel(x,15,3.35,8.5,teal);
      cyl(orange,.26,4.26,x,5,20.36,{axis:"z",seg:8});
      post(x,22.4,4.8);
    }
    manifold(-59.5,22.4,11.8,5);
    freight(-66,26,teal);
    pallet(-50,25,2.26,2.5);
    pallet(-49,8.5,1.26);
    t.place("jersey_barrier",-65,7,0,{seed:7});
    t.place("jersey_barrier",-48,-23,half,{seed:9});
  }
  function antenna(x,z,h){
    // Lattice tower with twin oblique braces per tier and a beacon.
    solid(concrete,x,z,2.5,2.5,.62);
    base(x,z,1.9,1.9,h-.62,.62);
    const count=Math.ceil(h/3), gap=h/count;
    for(const k of sides){
      for(const d of sides)box(steel,.14,h,.14,x+k*.85,h/2,z+d*.85);
      for(let j=0;j<count;j++){
        const d=j%2?1:-1, m=j%2?white:orange;
        pipe(m,[x-d*.85,j*gap,z+k*.85],[x+d*.85,(j+1)*gap,z+k*.85],.067);
        pipe(m,[x-k*.85,j*gap,z-d*.85],[x-k*.85,(j+1)*gap,z+d*.85],.067);
      }
    }
    box(steel,2.4,.28,2.4,x,h,z);
    for(const k of sides)box(white,.42,2.32,.35,x+k*.85,h+1.23,z);
    cyl(zinc,.085,3.41,x,h+1.74,z,{seg:7});
    cyl(warm,.15,.29,x,h+3.45,z,{seg:7});
  }
  function dish(x,z,k){
    solid(concrete,x,z,3.85,3.85,.64);
    cyl(steel,.77,3.4,x,2.34,z,{rTop:.48,seg:10});
    base(x,z,1.4,1.4,3.4,.64);
    cyl(yellow,.76,.32,x,3.41,z,{seg:10});
    const p=new T.Group();
    p.position.set(x,3.85,z);
    p.rotation.set(.66,0,k*.46);
    t.staticRoot.add(p);
    // A flared reflector with an opaque back and three struts to its focus.
    for(let j=0;j<3;j++){
      const a=j*2*Math.PI/3;
      t.rod(steel,[2.8*Math.cos(a),1.2,2.8*Math.sin(a)],[0,2.16,0],.051,{parent:p,seg:6});
    }
    const profile=[new T.Vector2(0,0),new T.Vector2(1.6,.32),new T.Vector2(2.84,1.17),
      new T.Vector2(2.84,1.24),new T.Vector2(1.6,.45),new T.Vector2(0,.1)];
    t.add(new T.LatheGeometry(profile,20),white,{parent:p});
    cyl(orange,.23,.49,0,2.18,0,{parent:p,seg:8});
  }
  function radar(){
    office(-63,-50,teal,"RX 02");
    antenna(-51,-47,14);
    dish(-63,-40,-1);
    freight(-54,-38,teal);
    const x=-18,z=-47;
    solid(concrete,x,z,13,12,3);
    box(orange,13.2,.39,12.2,x,2.31,z);
    box(steel,13.6,.23,12.6,x,3.06,z);
    for(const k of sides){
      box(steel,9.3,.96,.16,x,1.41,z+k*6.08);
      text("N2   /   RADAR",.67,x,1.4,z+k*6.18,k>0?"z+":"z-");
      box(cold,6.38,.064,.11,x,2.14,z+k*6.14);
      for(const j of sides)box(hazard,.42,1.27,.17,x+5.73*j,.74,z+k*6.03);
      for(let i=-1;i<=1;i++)box(steel,.37,2.99,.53,x+6.53*k,1.5,z+i*4.8);
      compressor(x+k*3,z+4.85,3.18);
    }
    cyl(steel,4.94,1.42,x,3.86,z,{seg:20});
    cyl(cold,4.96,.14,x,4.38,z,{seg:20});
    // A flat-shaded geodesic dome reads clearly even at the opposite quay.
    const shell=new T.IcosahedronGeometry(4.92,2);
    shell.computeVertexNormals();
    t.add(shell,white,{p:[x,5.48,z]});
    cyl(teal,4.96,.21,x,5.48,z,{seg:30});
    cyl(steel,.31,.51,x,10.48,z,{seg:8});
    cyl(warm,.15,.25,x,10.84,z,{seg:8});
    for(const k of sides)antenna(x+k*15,-51,k>0?10:12);
    pallet(-34,-41,2.21);
    pallet(-31,-41,1.3,2.6,orange);
    platform(10,-46);
    for(const k of sides)dish(22,-46+k*6,k);
    office(8,-38.7,orange,"LINK 02");
    freight(5,-54,teal);
    freight(12,-54,white);
    pallet(-3,-39,1.21,2.47);
  }

  function turbine(x,z){
    solid(concrete,x,z,4.25,8,.65);
    base(x,z,3.6,7.63,3.3,.65);
    cyl(teal,1.69,6.45,x,2.25,z,{axis:"z",seg:16});
    for(const k of sides){
      box(steel,3.29,.89,.54,x,1.06,z+k*2.88);
      box(hazard,3.4,.22,.65,x,.83,z+k*2.88);
      cyl(steel,1.69,.55,x,2.25,z+3.16*k,{axis:"z",seg:16});
      cyl(zinc,1.26,.32,x,2.25,z+3.49*k,{axis:"z",seg:16});
      cyl(orange,.56,.27,x,2.25,z+3.77*k,{axis:"z",seg:12});
      cyl(steel,.31,.09,x,2.25,z+3.92*k,{axis:"z",seg:10});
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        cyl(steel,.084,.085,x+Math.cos(a),2.25+Math.sin(a),z+3.66*k,{axis:"z",seg:6});
      }
      cyl(steel,1.74,.19,x,2.25,z+1.31*k,{axis:"z",seg:16});
    }
    box(zinc,1.74,.49,3,x,4,z);
  }
  function power(){
    office(-63,40,teal,"GRID 06");
    antenna(-51,39,12);
    for(const x of [-66,-58,-50])vessel(x,51,2.28,5.17,orange);
    // Sample the environment in the aisle between the two east generators.
    shelter(-9,47,28,15,6.36,teal,"S3   /   TIDAL POWER",-5);
    for(const x of [-17,-9,-1]){
      turbine(x,47);
      cyl(orange,.25,1.41,x,4.86,47,{seg:10});
      frame(x,47,5.36,9.65);
    }
    manifold(-9,47,17,5.56);
    for(const x of [-34,11]){
      for(const k of sides)post(x+k*2.7,47,5.42);
      manifold(x,47,7.2,5.56);
      compressor(x,43.3);
      compressor(x,51);
      pallet(x,37.7,1.55,2.66);
    }
    office(21,51,orange,"POWER 06");
    antenna(22,39,10);
    pallet(18,43,1.1);
    t.place("jersey_barrier",-29,53,0,{seed:8});
  }
  function marker(x,z,east,code){
    const m=classic?orange:teal;
    const panel=(m,w,h,d,y)=>box(m,east?d:w,h,east?w:d,x,y,z);
    base(x,z,east ? .6:4,east ? 4:.6,2.28);
    panel(concrete,4,.79,.6,.395);
    panel(m,3.85,1.38,.22,1.47);
    panel(steel,4,.16,.34,2.23);
    panel(warm,3.66,.042,.25,2.12);
    for(const k of sides){
      const face=east?(k===1?"x+":"x-"):(k===1?"z+":"z-");
      text(code,.44,x+(east?k*.125:0),1.51,z+(east?0:k*.125),face);
    }
  }

  if(classic){works(); coldStore(); freightYard()}
  else{treatment(); radar(); power()}
  marker(-47,8,true,classic?"W1  SERVICE":"W1  WATER");
  marker(-12,-37,false,classic?"N2  COLD":"N2  RADAR");
  marker(-15,36,false,classic?"S3  RAIL":"S3  TIDAL");
  return sites;
}
