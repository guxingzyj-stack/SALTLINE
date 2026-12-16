// The outer ring shares the original material library, label atlas and static
// batching. Coordinates use the same metre grid as the two inner districts.
function slBuildDistricts(t, scenario, coldPort=false){
  const classic=scenario==="classic", T=t.THREE;
  const sites=[
    {id:"west", label:classic?"机修车间":"净水工区", x:-55,z:4},
    {id:"north",label:classic?"冷链货站":"雷达中心",x:-18,z:-38},
    {id:"south",label:classic?"铁路货场":"潮汐电站",x:-9,z:37}
  ];
  // Two existing point-light slots can illuminate the nearest occupied bay.
  // Store centres in world space, independently of mesh merging and streaming.
  const ice=0xc0e5ff,amber=0xffc284;
  const lighting=classic?[
    [[-62.9,4.88,-8.3,ice,64],[-55.8,4.88,-14.2,amber,52]],
    [[-25,4.78,-42.2,ice,56],[-11,4.78,-42.2,ice,56]],
    [[-16.86,8.16,38.67,amber,106],[-1.1,8.16,38.67,amber,106]]
  ]:[
    [[-65.55,3.7,-6.96,amber,28],[-50,3.7,-6.96,amber,28]],
    [[-21.12,2.73,-39.94,ice,15],[-14.9,2.73,-39.94,ice,15]],
    [[-13.72,5.56,41.6,ice,64],[-4.31,5.56,41.6,ice,64]]
  ];
  sites.forEach((site,j)=>site.lamps=lighting[j]);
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
  // Shared fittings keep secondary detail in the existing material batches.
  // Columns and overhead hardware sit inside the original gameplay envelope.
  function post(x,z,h,m=steel){
    box(m,.26,h,.32,x,h/2,z);
    for(const k of sides)box(m,.34,h-.28,.036,x,h/2+.14,z+k*.157);
    box(concrete,.58,.28,.58,x,.14,z,{bevel:.027});
    box(steel,.50,.07,.50,x,.308,z);
    box(hazard,.37,.62,.37,x,.67,z);
    box(steel,.39,.06,.39,x,.989,z);
    box(steel,.43,.115,.43,x,h-.064,z);
    for(const side of sides)for(const end of sides){
      cyl(zinc,.033,.056,x+.198*side,.365,z+.198*end,{seg:6});
    }
    base(x,z,.46,.46,h);
  }
  function frame(x,z,w,d){
    // Painted perimeter with interrupted corners. No coplanar crossing strips.
    for(const k of sides){
      box(yellow,w,.007,.075,x,.014,z+k*d/2);
      box(yellow,.075,.007,d-.077,x+k*w/2,.014,z);
      for(const s of sides){
        box(white,.61,.008,.085,x+s*(w*.5-.31),.021,z+k*(d*.5-.14));
      }
    }
  }
  function guard(x,z,length,y,alongX=true,skip=-1){
    const w=alongX?length:.065, d=alongX?.065:length;
    for(const h of [.48,1])box(yellow,w,.055,d,x,y+h,z);
    box(steel,alongX?length:.045,.13,alongX?.045:length,x,y+.072,z);
    const count=Math.ceil(length/2.5);
    for(let i=0;i<=count;i++){
      if(i===skip||(!alongX&&length>4&&(i===0||i===count)))continue;
      const s=length*(i/count-.5),px=x+(alongX?s:0),pz=z+(alongX?0:s);
      box(steel,.065,1,.065,px,y+.5,pz);
      box(zinc,.11,.18,.11,px,y+.105,pz);
      box(yellow,.083,.115,.083,px,y+.97,pz);
    }
    base(x,z,w,d,1,y);
  }
  function shelter(x,z,w,d,h,accent,title,probeX=x){
    const edge=w/2-.35, span=d/2-.35;
    for(const k of sides){
      for(const end of sides){
        const px=x+end*edge,pz=z+k*span;
        post(px,pz,h);
        // Crimped rain leader, wall clips and a protected lower sleeve.
        cyl(zinc,.071,h-.44,px+.243*end,(h+.12)/2,pz,{seg:8});
        cyl(steel,.09,1.28,px+.243*end,.96,pz,{seg:8});
        for(const y of [1.54,h*.53,h-.74])box(steel,.19,.072,.19,px+.225*end,y,pz);
        box(steel,.45,.52,.43,px,h-.51,pz);
        box(zinc,.51,.14,.45,px,h-.8,pz);
        box(steel,.16,2.6,.18,x+(1-edge)*end,h-1.08,pz,{r:[0,0,-end*Math.PI/4]});
        const lx=x+end*(edge-1.8);
        box(steel,1.87,.2,.153,lx,h-.72,z+k*(d/2+.14));
        box(warm,1.62,.077,.056,lx,h-.738,z+k*(d/2+.223));
        // Small contrasting identification marks at each end of the fascia.
        for(let j=0;j<3;j++)box(white,.095,.40,.022,x+end*(edge-.12-.22*j),h-.39,z+k*(d/2+.1),{r:[0,0,-.36]});
      }
      t.ibeam(steel,"z",d,x+k*edge,h-.21,z,{width:.29,depth:.4,tf:.059,tw:.048});
      box(accent,.14,.78,d,x+k*w/2,h-.27,z);
      text(title,.49,x+k*(w/2+.084),h-.27,z,k>0?"x+":"x-");
      box(accent,w+.18,1,.18,x,h-.43,z+k*d/2);
      box(steel,w+.32,.10,.29,x,h-.96,z+k*d/2);
      box(zinc,w+.44,.086,.33,x,h+.084,z+k*(d/2+.06));
      // Dark signage substrate stays readable under the setting sun.
      box(steel,w*.56,.79,.084,x,h-.422,z+k*(d/2+.115));
      text(title,.666,x,h-.414,z+k*(d/2+.168),k>0?"z+":"z-");
      box(zinc,.24,.17,d+.36,x+k*(w/2+.132),h+.065,z);
      box(steel,.06,.135,d+.36,x+k*(w/2+.247),h+.056,z);
    }
    for(const f of [-.32,0,.32]){
      const pz=z+d*f;
      t.ibeam(steel,"x",w,x,h-.22,pz,{depth:.32,width:.234,tf:.046,tw:.05});
      for(const sign of sides){
        const cx=x+sign*w*.168;
        box(steel,w*.275,.096,.31,cx,h-.411,pz);
        box(cold,w*.253,.045,.205,cx,h-.469,pz);
        for(const end of sides)box(zinc,.11,.125,.33,cx+end*w*.132,h-.426,pz);
      }
    }
    solid(roof,x,z,w+.45,d+.45,.15,h);
    // A raised ridge vent with louvers breaks up the roofline from street level.
    const length=w*.63;
    box(dark,length,.58,1.84,x,h+.405,z);
    box(zinc,length+.4,.11,2.24,x,h+.75,z);
    for(const k of sides){
      for(let j=0;j<3;j++)box("steel_worn",length,.055,.12,x,h+.29+j*.14,z+k*.956,{r:[k*.38,0,0]});
      for(let j=-2;j<=2;j++)box(accent,.12,.57,.20,x+j*length*.247,h+.43,z+k*.967);
      // Trussed end bays and insulated cable trays. Leave overhead crane clearance.
      const bx=x+k*(edge-1.45);
      box(steel,.37,.132,d-.4,bx,h-.184,z);
      for(const s of sides)box(orange,.052,.057,d-.4,bx+s*.097,h-.274,z);
      for(let j=-3;j<=3;j++)box(zinc,.45,.075,.10,bx,h-.311,z+j*d*.145);
    }
    interiors.push({min:new T.Vector3(x-w/2,0,z-d/2),max:new T.Vector3(x+w/2,h,z+d/2),probeX});
  }

  function pallet(x,z,h=1.3,w=2.2,m=wood){
    const d=1.55, metal=m!==wood;
    base(x,z,w,d,h,0,metal?"metal":"wood");
    for(const i of [-1,0,1])box(wood,.2,.15,d,x+i*(w/2-.13),.075,z);
    box(wood,w,.055,d,x,.167,z);
    box(m,w,h-.23,d,x,(h+.195)/2,z,{bevel:.026});
    const count=Math.ceil(h/(metal?.88:.295));
    for(let j=1;j<count;j++)box(metal?zinc:dark,w+.006,metal?.058:.016,d+.007,x,.196+(h-.23)*j/count,z);
    for(const k of sides){
      const sx=x+k*w*.318, strap=metal?steel:orange;
      box(strap,.071,h-.15,d+.035,sx,(h+.15)/2,z);
      box(zinc,.104,.14,.042,sx,.39,z+.803);
      if(metal){
        for(const end of sides)box(zinc,.074,h-.285,.084,x+k*(w*.5-.042),h*.5+.086,z+end*.74);
      }else box(steel,.21,.10,d+.009,sx,h-.079,z);
    }
    box(white,.52,.31,.019,x,.556,z+.78);
    text(metal?"QC":"SL",.221,x,.553,z+.797,"z+","black");
  }
  function freight(x,z,m,height=0){
    const y=height+1.25;
    box(m,5.96,2.39,2.41,x,y,z);
    for(const k of sides){
      for(let j=-9;j<=9;j++)box(m,.139,2.27,.064,x+j*.301,y,z+k*1.223);
      for(const b of [.074,2.426])box(steel,6,.136,.112,x,height+b,z+k*1.215);
      // Paired corner castings and end seals separate stacked freight.
      for(const end of sides){
        box(m,.128,2.33,.135,x+end*2.937,y,z+k*1.167);
        for(const v of [.081,2.419])box("steel_worn",.193,.162,.169,x+end*2.933,height+v,z+k*1.176);
      }
      box(steel,2.64,.685,.075,x,height+1.73,z+k*1.279);
      text("SALTLINE",.407,x,height+1.73,z+k*1.326,k>0?"z+":"z-");
      box(white,.44,.34,.025,x+2.38*k,height+.49,z+k*1.258);
      box(yellow,.345,.155,.025,x+2.38*k,height+.515,z+k*1.277);
      box(dark,.052,2.32,1.12,x+3.003,y,z+k*.556);
      box(m,.057,2.238,1.054,x+3.034,y,z+k*.551);
      for(const u of [.32,.818]){
        box(zinc,.065,2.31,.049,x+3.086,y,z+k*u);
        for(const v of [.42,1.98])box(steel,.10,.091,.146,x+3.092,height+v,z+k*u);
      }
      box(zinc,.067,.062,.555,x+3.143,height+.815,z+k*.576);
      for(const v of [.29,1.23,2.17])box(zinc,.096,.105,.27,x+3.062,height+v,z+k*1.056);
      for(let j=0;j<4;j++)box(m,.052,2.26,.147,x-2.992,y,z+k*(.117+j*.267));
    }
    base(x,z,6,2.5,2.5,height);
  }
  function compressor(x,z,y=0){
    // Encased, recessed impellers behind a protective grille.
    box(white,2.49,1.29,.83,x,y+.707,z-.051,{bevel:.047});
    for(const side of sides){
      const cx=x+side*.591,cy=y+.722;
      box(steel,.24,.084,.88,x+side*.868,y+.042,z);
      cyl(zinc,.545,.06,cx,cy,z+.377,{axis:"z",seg:20});
      cyl(dark,.494,.071,cx,cy,z+.384,{axis:"z",seg:20});
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3;
        box("steel_worn",.153,.30,.03,cx+.275*Math.sin(a),cy+.275*Math.cos(a),z+.436,{r:[0,0,-a+.38]});
      }
      cyl(zinc,.13,.057,cx,cy,z+.433,{axis:"z",seg:10});
      for(let j=-3;j<=3;j++)box(steel,2*Math.sqrt(.25-(j*.132)**2),.023,.03,cx,cy+j*.132,z+.483);
      box(steel,.612,.477,.055,cx,cy,z-.474);
      for(let j=0;j<3;j++)box(zinc,.56,.032,.053,cx,cy-.121+j*.124,z-.509);
    }
    if(y===0)base(x,z,2.5,1,1.36);
  }
  function office(x,z,accent,code){
    const sill=1.28;
    solid(concrete,x,z,9,5.6,.53);
    // Separate the insulated shell and dark ribbon behind the recessed glass.
    base(x,z,8.85,5.45,3.35,.53);
    box(white,8.85,.85,5.45,x,.955,z);
    box(steel,8.59,1.55,5.18,x,2.095,z);
    box(white,8.85,1.08,5.45,x,3.34,z);
    box(accent,9.24,.39,5.96,x,3.96,z);
    box(zinc,9.27,.070,5.99,x,4.132,z);
    box(accent,9,.21,5.55,x,sill,z);
    for(const k of sides){
      const face=k>0?"z+":"z-",doorX=x-2.85*k;
      const glassZ=z+k*2.726;
      box("glass_dirty",8.83,1.423,.021,x,2.093,glassZ);
      box("glass_dirty",.021,1.423,5.43,x+4.42*k,2.093,z);
      for(const y of [1.422,2.79]){
        box(steel,8.94,.09,.145,x,y,z+2.715*k);
        box(steel,.145,.09,5.53,x+4.42*k,y,z);
      }
      for(let j=-3;j<=3;j++){
        const cx=x+j*1.179;
        if(Math.abs(cx-doorX)<.78)continue;
        box(zinc,.072,1.35,.097,cx,2.12,z+2.74*k);
        if(j*k>0){
          // Recessed blinds stop short of the frame.
          const height=j===k?4:2;
          for(let q=0;q<height;q++)box("paint_grey",1.136,.088,.054,cx-.59*k,2.68-.126*q,z+2.649*k);
        }
      }
      for(let j=-1;j<=1;j++)box(zinc,.124,1.34,.073,x+4.411*k,2.12,z+j*1.292);
      for(const end of sides){
        box(steel,.17,3.26,.16,x+4.384*end,2.15,z+2.691*k);
        box(zinc,.112,1.34,.082,x+4.406*end,2.127,z+2.556*k);
        box(zinc,.13,2.91,.12,doorX+end*.74,1.453,z+2.806*k);
      }
      box(steel,7.9,.105,.149,x,2.688,z+2.605*k);
      box(k>0?warm:cold,2.92,.122,.058,x+1.126*k,2.637,z+2.668*k);
      box(accent,1.42,2.81,.172,doorX,1.435,z+2.805*k);
      box(steel,.89,.729,.07,doorX,1.94,z+2.894*k);
      box("glass_dirty",.74,.585,.021,doorX,1.94,z+2.942*k);
      box("diamond_plate",1.35,.28,.027,doorX,.216,z+2.899*k);
      box(steel,.116,.378,.043,doorX+.535*k,1.155,z+2.905*k);
      box(zinc,.294,.051,.088,doorX+.455*k,1.185,z+2.97*k);
      box(steel,1.868,.131,.512,doorX,2.943,z+2.893*k);
      box(warm,1.38,.044,.08,doorX,2.86,z+3.074*k);
      box(steel,3.33,.649,.048,x+1.4*k,3.323,z+2.744*k);
      text(code,.458,x+1.4*k,3.328,z+2.779*k,face);
      const px=x+3.95*k;
      box(steel,.12,3.16,.099,px,2.125,z+2.81*k);
      box(white,.449,.586,.18,px,1.18,z+2.84*k);
      box(cold,.162,.044,.041,px,1.32,z+2.941*k);
      for(let j=0;j<5;j++)box(zinc,.14,.064,1.46,x+4.44*k,3.12+j*.116,z);
    }
    compressor(x+2,z,4.17);
    cyl(steel,.12,.7,x-3,4.5,z,{seg:8});
    cyl(steel,.057,3.42,x-3,6.36,z,{seg:7});
    box(white,.23,.885,.112,x-3,7.19,z+.127);
    cyl(warm,.088,.15,x-3,8.1,z,{seg:7});
  }
  function platform(x,z){
    const h=2.88;
    for(const k of sides){
      for(const d of sides)post(x+3.72*k,z+d*2.15,h);
      guard(x,z+k*2.45,8,h);
      guard(x-4,z+k*1.8,1.3,h,false,k>0?1:0);
      t.ibeam(steel,"x",8,x,h-.19,z+k*2.209,{depth:.23,width:.178});
      // Tie each short side into the corner uprights.
      for(const end of sides){
        const px=x+k*3.72;
        t.rod(steel,[px,h-.922,z+end*2.15],[px,h-.178,z+end*1.405],.084,{seg:6});
      }
    }
    guard(x+4,z,4.9,h,false);
    solid("diamond_plate",x,z,8,4.9,.18,h-.18);
    t.metalRects.push([x-9,z-2.45,x+4,z+2.45]);
    for(let j=0;j<12;j++){
      const px=x-4-(11.5-j)*.4, y=(j+1)*.24;
      solid(steel,px,z,.4,2.25,y);
      box("diamond_plate",.374,.022,2.23,px,y,z);
      box(yellow,.067,.048,2.24,px-.173,y-.001,z);
    }
    for(const k of sides){
      const p=z+k*1.1;
      pipe(yellow,[x-8.8,.99,p],[x-4,h+.99,p],.041);
      pipe(yellow,[x-8.8,.47,p],[x-4,h+.47,p],.032);
      for(const j of [0,5,10]){
        box(steel,.057,1,.057,x-8.72+j*.4,j*.24+.55,p);
        box(zinc,.119,.14,.121,x-8.72+j*.4,j*.24+.27,p);
      }
      box("steel_worn",5.545,.154,.092,x-6.4,1.41,z+k*1.131,{r:[0,0,.54042]});
      box(hazard,7.99,.16,.05,x,h-.1,z+k*2.47);
    }
  }
  function truck(x,z,accent,chilled=false){
    // Both carriers use the same cab-over chassis. Keep the tyres and edge
    // protection inside the truck footprint and the mirrors above head height.
    base(x,z,8.35,2.4,2.8);
    box(steel,8.15,.42,1.63,x,.75,z);
    box(accent,2.31,1.03,2.34,x+2.96,1.36,z,{bevel:.092});
    // Rake just the leading edge. Match the windshield and its recessed
    // backing while keeping the rear cab pillar plumb.
    for(const [mat,w,h,d] of [[dark,2.26,.98,2.28],["glass",2.3,.96,2.33]]){
      const g=box(mat,w,h,d,x+2.96,2.32,z).geometry,p=g.attributes.position;
      for(let j=0;j<p.count;j++)if(p.getX(j)>0)p.setX(j,p.getX(j)-.175*(p.getY(j)+.48));
      g.computeVertexNormals();
    }
    box(accent,2.234,.22,2.43,x+2.904,2.87,z,{bevel:.068});
    box(steel,.399,.075,2.39,x+3.954,2.777,z);
    box(zinc,.23,.29,2.37,x+4.075,.724,z,{bevel:.039});
    box(steel,.18,.097,2.21,x+4.083,.557,z);
    box(dark,.073,.49,1.29,x+4.123,1.34,z);
    for(let i=0;i<4;i++)box(zinc,.044,.036,1.18,x+4.179,1.17+i*.11,z);
    box(accent,.062,.964,.056,x+4.028,2.32,z,{r:[0,0,.173]});
    box(white,.061,.141,2.174,x+4.096,1.746,z);
    box(steel,.066,.148,.556,x+4.124,1.74,z);
    text("SALTLINE",.091,x+4.164,1.74,z,"x+");
    box(yellow,.043,.151,.461,x+4.185,.731,z);
    text(chilled?"N2 04":"W1 18",.109,x+4.21,.731,z,"x+","black");
    box(steel,.21,.31,2.35,x-4.051,.755,z);
    box(hazard,.032,.18,1.41,x-4.166,.77,z);
    for(const row of [-3.02,-1.69,3.2])cyl(steel,.11,1.85,x+row,.54,z,{seg:6,axis:"z"});
    for(const k of sides){
      box(accent,.49,.98,.097,x+2.04,2.315,z+1.149*k);
      box(accent,.14,.98,.13,x+3.977,2.315,z+1.107*k,{r:[0,0,.173]});
      box(steel,.052,.96,.064,x+3.44,2.32,z+1.162*k);
      box(dark,.034,.95,.036,x+2.31,1.342,z+1.164*k);
      box(dark,.32,.08,.06,x+2.56,1.673,z+1.175*k);
      box(white,1.683,.109,.029,x+3.166,1.491,z+1.169*k);
      box(yellow,.123,.064,.043,x+3.927,1.479,z+1.183*k);
      box(steel,.043,.095,.191,x+4.192,.735,z+.844*k);
      box(dark,.029,.035,.711,x+4.106,2.004,z+.558*k,{r:[k*.128,0,0]});
      box(steel,.033,.035,.492,x+4.123,1.91,z+.702*k,{r:[k*.349,0,0]});
      box(steel,.132,.082,.32,x+3.988,2.58,z+1.268*k);
      box(steel,.117,.43,.226,x+4.057,2.422,z+1.417*k);
      box(zinc,.018,.366,.18,x+3.995,2.422,z+1.417*k);
      box(steel,.093,.316,.471,x+4.106,1.102,z+.893*k);
      box(warm,.028,.141,.373,x+4.16,1.096,z+.893*k);
      box(warm,.063,.071,.156,x+4.026,2.875,z+.944*k);
      box("paint_red",.063,.154,.289,x-4.157,.799,z+.911*k);
      // Recessed tool lockers, side underrun rails and step treads.
      box(zinc,2.13,.53,.45,x+.29,.633,z+.939*k);
      box(steel,2.16,.065,.09,x+.29,.404,z+1.164*k);
      box(hazard,1.89,.116,.061,x+.29,.731,z+1.176*k);
      for(const u of [-.411,.968])box(steel,.089,.511,.083,x+u,.641,z+k*1.173);
      for(const u of [1.894,2.277])box(steel,.069,.5,.136,x+u,.666,z+k*.872);
      for(const y of [.42,.68])box("diamond_plate",.65,.066,.377,x+2.034,y,z+k*1.006);
      box(steel,2.665,.19,.376,x-2.357,1.075,z+1.019*k);
      box(steel,1.33,.142,.338,x+3.2,1.157,z+1.04*k);
      box(dark,.056,.55,.336,x-3.649,.746,z+k*1.01);
      for(const row of [-3.02,-1.69,3.2]){
        cyl("tire",.54,.351,x+row,.54,z+1.006*k,{axis:"z",seg:16});
        cyl(zinc,.29,.066,x+row,.54,z+1.163*k,{axis:"z",seg:14});
        cyl(steel,.207,.064,x+row,.54,z+1.186*k,{axis:"z",seg:10});
        cyl(zinc,.112,.057,x+row,.54,z+1.214*k,{axis:"z",seg:8});
        for(let i=0;i<5;i++){
          const a=i*Math.PI*.4;
          box(dark,.047,.057,.032,x+row+.239*Math.cos(a),.54+.239*Math.sin(a),z+1.193*k,{r:[0,0,a]});
        }
      }
    }
    if(!chilled){
      box("diamond_plate",5.86,.24,2.4,x-1.24,1.05,z);
      box(accent,.094,1.41,2.37,x+1.641,1.85,z);
      for(const k of sides){
        box(accent,5.84,.49,.09,x-1.24,1.418,z+1.146*k);
        box(zinc,5.87,.06,.12,x-1.24,1.666,z+1.147*k);
        for(let i=0;i<=4;i++)box(steel,.074,.579,.071,x-4.091+i*1.415,1.353,z+1.18*k);
        box(zinc,.111,1.37,.112,x+1.613,1.855,z+.841*k);
      }
      box(accent,.078,.49,2.19,x-4.121,1.417,z);
      return;
    }
    box(white,5.84,2.64,2.372,x-1.24,2.28,z,{bevel:.046});
    base(x-1.24,z,5.84,2.4,.8,2.8);
    box(steel,.35,.485,1.61,x+1.807,3.294,z);
    for(const y of [3.18,3.29,3.4])box(zinc,.044,.039,1.52,x+1.979,y,z);
    box(dark,.036,2.43,.037,x-4.164,2.29,z);
    for(const k of sides){
      for(const y of [1.065,3.52])box(zinc,5.886,.112,.062,x-1.24,y,z+1.183*k);
      box(teal,5.809,.268,.044,x-1.24,1.55,z+1.19*k);
      for(const u of [-4.103,1.604])box(zinc,.104,2.563,.073,x+u,2.282,z+1.18*k);
      text("COLD  /  04",.482,x-1.24,2.729,z+1.197*k,k>0?"z+":"z-","black");
      cyl(zinc,.039,2.316,x-4.184,2.273,z+.386*k,{seg:6});
      for(const y of [1.34,2.98])box(steel,.072,.077,.251,x-4.171,y,z+1.046*k);
      box(steel,.081,.064,.441,x-4.189,1.74,z+.507*k);
    }
  }

  function works(){
    shelter(-60,-12,18,17,5.6,orange,"W1   /   SERVICE",-53.6);
    solid(roof,-60,-20.4,17.1,.16,5.5);
    // Underslung crane. Hangers bear on the three canopy rafters, the
    // transverse trolley runs below them and the hook hangs over the bed.
    for(const k of sides){
      const rx=-60+5.9*k;
      t.ibeam(steel,"z",15,rx,4.814,-12,{width:.26,depth:.282,tf:.043,tw:.063});
      for(const row of [-17.44,-12,-6.56]){
        box(steel,.16,.49,.18,rx,5.161,row);
        box(zinc,.32,.067,.346,rx,4.984,row);
      }
      box(steel,.49,.296,1.348,rx,4.589,-12);
      for(const dz of [-.47,.47])cyl(zinc,.155,.54,rx,4.641,-12+dz,{axis:"x",seg:10});
      frame(rx,-12,3.8,12.2);
    }
    box(yellow,12.4,.438,.52,-60,4.264,-12);
    for(const y of [4.08,4.47])box(steel,12.52,.053,.645,-60,y,-12);
    for(let i=0;i<8;i++)box(yellow,.071,.396,.601,-65.6+i*1.6,4.263,-12);
    const hx=-61.1;
    box(steel,1.553,.147,.96,hx,4.012,-12);
    for(const dz of [-.39,.39]){
      box(yellow,1.343,.392,.098,hx,4.193,-12+dz);
      text("5 T",.249,hx,4.19,-12+dz*1.15,dz<0?"z-":"z+","black");
    }
    cyl("steel_worn",.235,1.231,hx,3.786,-12,{axis:"x",seg:12});
    for(const end of sides){
      cyl(orange,.287,.127,hx+end*.622,3.782,-12,{axis:"x",seg:10});
      box(steel,.128,.291,.43,hx+end*.617,3.843,-12);
      for(const dz of [-.135,.135])box(dark,.036,1.051,.036,hx+end*.351,3.108,-12+dz);
    }
    box(hazard,1.063,.306,.417,hx,2.666,-12,{bevel:.034});
    cyl(steel,.09,.241,hx,2.461,-12,{seg:8});
    t.tube("steel_worn",[[hx,2.4,-12],[hx-.145,2.27,-12],[hx-.152,2.139,-12],[hx-.07,2.081,-12],[hx+.117,2.107,-12],[hx+.16,2.249,-12]],.056,{radial:6});
    truck(-60,-12,orange);
    t.decal("oil_stain",2.4,-59.2,.018,-9.6,"y+");
    t.decal("grime_streak",3.3,-61,2.1,-20.3,"z+");
    // Wall-mounted service boards, hose drums and air line. The clear
    // aisle in front of the relay remains unchanged.
    box(steel,17.15,.282,.097,-60,.142,-20.284);
    box(zinc,16.79,.139,.144,-60,4.63,-20.212);
    for(let i=0;i<=6;i++)box(steel,.12,4.82,.129,-68.22+i*2.74,2.657,-20.26);
    for(const y of [2.91,3.11])cyl(y<3?orange:steel,.054,16.69,-60,y,-20.162,{axis:"x",seg:8});
    for(const k of sides){
      const x=-60+k*5;
      box(orange,2.73,.63,.156,x,3.851,-20.18);
      text(k>0?"BAY 02":"BAY 01",.402,x,3.84,-20.09,"z+");
      box(steel,3.19,.084,.331,x,3.487,-20.095);
      box(warm,2.91,.039,.151,x,3.438,-19.998);
      box(steel,2.49,1.471,.166,x,1.71,-20.153);
      box(zinc,2.621,.093,.351,x,.972,-20.108);
      for(let j=0;j<5;j++){
        const tx=x-.806+j*.26,span=.677-j*.072;
        box(zinc,.064,span,.06,tx,2.066-span/2,-20.047);
        box(j%2?orange:yellow,.093,.173,.086,tx,2.146,-20.041);
      }
      box(orange,.691,.98,.171,x+.798,1.851,-19.992);
      for(const y of [1.651,1.929,2.207])box(steel,.558,.075,.069,x+.8,y,-19.891);
      const reel=x-k*2.23;
      box(steel,.793,.843,.167,reel,1.913,-20.154);
      cyl(dark,.317,.201,reel,1.913,-19.992,{axis:"z",seg:14});
      cyl(orange,.373,.046,reel,1.913,-19.889,{axis:"z",seg:14});
      cyl(zinc,.105,.07,reel,1.913,-19.85,{axis:"z",seg:8});
      box(dark,.051,1.614,.051,reel+.313,2.107,-19.987);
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
    // Paired insulated coolant returns bridge the loading lane.
    for(const z of [-49.84,-50.34]){
      cyl(zinc,.163,7.89,-18,4.603,z,{axis:"x",seg:10});
      for(const dx of [-3.6,-1.16,1.16,3.6])cyl(teal,.19,.132,-18+dx,4.603,z,{axis:"x",seg:10});
    }
    for(const dx of [-3.81,3.81])box(steel,.196,.231,1.16,-18+dx,4.443,-50.09);
    box(steel,7.185,.74,.196,-18,3.652,-52.539);
    text("N2   /   TRANSIT",.428,-18,3.65,-52.427,"z+");
    box(cold,4.1,.052,.109,-18,3.297,-52.399);
    for(const k of sides){
      solid(white,-18+k*7,-49,7.45,6.9,4.34);
      const cx=-18+k*7;
      box(steel,7.52,.139,6.994,cx,4.292,-49);
      box(steel,7.49,.258,6.944,cx,.152,-49);
      box(dark,4.78,3.52,.104,cx,1.76,-45.512);
      // Recessed sectional doors, compression seals and rub rails.
      for(let j=0;j<7;j++){
        box("paint_grey",4.491,.448,.091,cx,.47+j*.46,-45.418);
        box(zinc,4.458,.032,.029,cx,.287+j*.46,-45.363);
      }
      for(const dx of [-1.332,0,1.332]){
        box(dark,1.087,.342,.071,cx+dx,1.858,-45.35);
        box("glass",.978,.249,.038,cx+dx,1.858,-45.297);
        box(cold,.933,.028,.024,cx+dx,1.917,-45.312);
      }
      box(teal,5.317,.616,.302,cx,3.892,-45.421);
      text(k>0?"02  /  -4 C":"01  /  -8 C",.396,cx,3.888,-45.26,"z+");
      box(steel,5.42,.102,.41,cx,3.541,-45.378);
      box(cold,3.85,.058,.094,cx,3.489,-45.194);
      box(hazard,4.647,.182,.153,cx,.112,-45.395);
      box("diamond_plate",4.413,.022,.63,cx,.012,-45.008);
      compressor(cx,-46.174,4.35);
      for(const i of sides){
        const x=cx+i*2.407;
        box(steel,.271,3.49,.321,x,1.761,-45.401);
        box(zinc,.055,3.393,.152,x-i*.138,1.776,-45.275);
        box(hazard,.323,1.148,.247,x,.613,-45.327);
        box(dark,.198,.952,.114,x,.581,-45.168);
        for(const y of [.242,.918,2.117,3.209])box(zinc,.118,.089,.061,x,y,-45.213);
        box(teal,.139,4.163,6.952,cx+i*3.679,2.123,-49);
        for(let j=0;j<=4;j++)box(zinc,.048,3.967,.067,cx+i*3.729,2.187,-51.941+j*1.478);
        box(steel,.141,.131,3.81,cx+i*.94,4.416,-48.21);
        box(zinc,.094,.657,.081,cx+i*3.179,3.818,-45.532);
      }
      const panel=cx-k*2.988;
      box(steel,.397,.718,.173,panel,1.417,-45.47);
      box(yellow,.296,.487,.069,panel,1.397,-45.353);
      box(warm,.218,.088,.032,panel,1.535,-45.306);
      box(dark,.137,.099,.042,panel,1.307,-45.306);
      box(zinc,.048,1.907,.054,panel,2.73,-45.533);
      t.decal("hazard_voltage",.188,panel,.891,-45.537,"z+");
      t.decal("rust_run",.475,cx+k*2.729,3.92,-45.534,"z+");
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
    for(const dz of [-.77,.77]){
      box(steel,90,.017,.215,-22,.024,45+dz);
      box(zinc,90,.014,.089,-22,.033,45+dz);
    }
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
        // Separate the two wheel faces and axle so the bogie is open
        // under the flatcar. The wheel tread contacts the top of the rail.
        const bogie=x+k*4.211;
        box(hazard,.117,.291,2.09,x+5.644*k,1.014,45);
        box(steel,.402,.228,.573,x+5.719*k,.862,45);
        for(const i of [-.618,.618]){
          cyl(steel,.123,2.259,bogie+i,.468,45,{axis:"z",seg:6});
          for(const j of sides)cyl("steel_worn",.428,.21,bogie+i,.468,45+j*.776,{axis:"z",seg:14});
        }
        for(const j of sides){
          const z=45+j*1.056;
          box(steel,1.889,.282,.259,bogie,.512,z);
          box(steel,1.41,.314,.202,bogie,.745,z);
          for(const i of [-.618,.618])cyl(zinc,.136,.11,bogie+i,.483,z+j*.136,{axis:"z",seg:8});
          for(const y of [.543,.649,.754])box(zinc,.547,.051,.172,bogie,y,z+j*.069);
        }
        for(const i of [-2.938,2.938])box(yellow,.188,.178,.105,x+i,1.25,45+k*1.297);
        for(const i of [-5.226,-3.775,3.775,5.226])box(zinc,.069,.349,.127,x+i,.982,45+k*1.304);
        box(zinc,5.369,.093,.092,x,.813,45+k*1.313);
        text("SL  /  20",.185,x,.983,45+k*1.331,k>0?"z+":"z-");
      }
      freight(x,45,m,1.27);
    }
    // Rail-mounted bridge crane and suspended spreader over the transfer lane.
    for(const k of sides){
      for(const end of sides)post(-9+end*10,45+k*5.8,9,orange);
      for(const end of sides){
        const x=-9+end*10,z=45+k*5.8;
        box(orange,.436,7.44,.423,x,4.916,z);
        box(steel,.516,.496,.495,x,5.83,z);
        box(steel,.524,.271,.527,x,1.12,z);
        box(orange,.839,1.053,.805,x,8.231,z);
        box(warm,.234,.079,.095,x,1.309,z+.201*k);
        for(const y of [2.192,4.964,7.319])box(zinc,.474,.083,.46,x,y,z);
        for(const s of sides)box(zinc,.073,.102,.049,x+s*.125,5.812,z+k*.249);
        box(steel,.34,4.189,.331,x,7.256,z-k*1.374,{r:[-k*Math.PI/4,0,0]});
      }
      box(orange,21.5,1.21,.85,-9,9.15,45+k*5.8);
      text("S3   /   RAIL TRANSFER",.75,-9,9.17,45+k*6.24,k>0?"z+":"z-");
      box(yellow,21.6,.19,1,-9,9.8,45+k*5.8);
      box(steel,21.65,.115,1,-9,8.547,45+k*5.8);
      for(const i of [-10.287,-8.71,-7.137,-5.56,5.56,7.137,8.71,10.287]){
        box(orange,.131,1.163,1.027,-9+i,9.159,45+k*5.8);
      }
      box(orange,.57,.81,12.4,-9+k*10,8.8,45);
      for(const end of sides)box(orange,.37,4.15,.45,-9+end*8.6,7.26,45+k*5.8,{r:[0,0,end*Math.PI/4]});
      // Service walkway, edge rail and the trolley runway above the girder.
      box(zinc,21.34,.087,.168,-9,9.929,45+k*5.632);
      for(const y of [10.394,10.859])box(yellow,21.55,.069,.069,-9,y,45+k*6.231);
      for(let j=0;j<=12;j++)box(steel,.063,1.005,.064,-19.72+j*1.787,10.377,45+k*6.231);
      for(const end of sides){
        const xa=-9+end*10.339;
        box(steel,.314,.488,.441,xa,10.071,45+k*5.673);
        cyl(warm,.095,.189,xa,10.394,45+k*5.673,{seg:8});
        box(steel,1.301,.178,.224,-9+end*7.978,8.659,45+k*6.234);
        box(warm,1.152,.073,.051,-9+end*7.978,8.62,45+k*6.367);
      }
      const tx=-9+2.7*k;
      t.ibeam(steel,"z",12.15,tx,10.353,45,{width:.394,depth:.432,tf:.072,tw:.135});
      box(yellow,5.913,.329,.33,-9,10.305,45+1.846*k);
      for(const end of sides){
        const rz=45+end*5.632;
        box(orange,1.212,.412,.559,tx,10.183,rz);
        for(const dx of [-.363,.363])cyl(steel,.198,.66,tx+dx,10.172,rz,{axis:"z",seg:10});
        box(orange,.822,.481,.297,tx,10.586,45+end*1.518);
        // A pair of falls for each sheave carries the spreader.
        for(const u of [-1,1])pipe(dark,[tx+u*.285,10.668,45+1.068*end],[tx+u*.178,5.806,45+.85*end],.034);
        cyl(steel,.204,.223,tx,5.797,45+.85*end,{axis:"z",seg:10});
        box(steel,.414,.207,.408,tx,5.233,45+end*.908);
      }
      cyl("steel_worn",.393,2.964,tx,10.847,45,{axis:"z",seg:14});
      for(const dz of [-1.368,-.733,.733,1.368])cyl(steel,.438,.074,tx,10.847,45+dz,{axis:"z",seg:12});
      cyl(teal,.272,.605,tx,10.71,43.118,{axis:"z",seg:10});
      box(hazard,6.62,.402,.194,-9,5.482,45+k);
      box(yellow,.426,.47,2.3,tx,5.5,45);
      // Service panels are fixed above the plinths, clear of the track.
      box(steel,.472,.844,.163,-19,1.929,45+k*6.034);
      box(orange,.379,.581,.072,-19,1.866,45+k*6.133);
      box(warm,.245,.054,.049,-19,2.23,45+k*6.124);
      t.decal("hazard_voltage",.23,-19,1.866,45+k*6.178,k>0?"z+":"z-");
      for(const row of [-1,1]){
        const x=-9+row*10;
        box(steel,.066,6.824,.074,x+.169,4.783,45+k*6.029);
        for(const y of [1.731,3.761,5.881,7.44])box(zinc,.122,.089,.119,x+.163,y,45+k*6.014);
      }
    }
    // A festoon cable folds between trolley clips inside the rear beam.
    // Short, tangent-aligned strips avoid tessellating a full tube per loop.
    const cableZ=50.312;
    box(steel,9.047,.096,.164,-14.532,8.739,cableZ);
    for(let i=0;i<6;i++){
      const x=-18.811+1.414*i,drop=1.09-.066*i;
      box(yellow,.13,.217,.138,x,8.604,cableZ);
      if(i===5)continue;
      const y=f=>8.544-drop*Math.sin(Math.PI*f);
      for(let j=0;j<6;j++){
        const dx=1.414/6,a=y(j/6),b=y((j+1)/6);
        box(dark,Math.hypot(dx,b-a)+.022,.052,.045,x+dx*(j+.5),(a+b)/2,cableZ,{r:[0,0,Math.atan2(b-a,dx)]});
      }
    }
    // Narrow grating and access ladder connect the operator's cab to the
    // east end of the service walkway. Keep the deck clear below.
    box(steel,3.012,.154,2.617,-1.663,6.188,39.2);
    box(orange,2.12,2.292,1.95,-1.87,7.389,39.2,{bevel:.092});
    box(dark,2.171,1.109,1.996,-1.87,7.572,39.2);
    box("glass",2.202,1.086,2.029,-1.87,7.572,39.2);
    box(hazard,2.19,.23,2,-1.87,6.42,39.2);
    for(const u of [-2.843,-1.87,-.895])box(orange,.078,1.173,2.072,u,7.54,39.2);
    for(const u of [-2.974,-.766])for(const dz of [-.86,.31,.86])box(orange,.076,1.181,.072,u,7.576,39.2+dz);
    box(steel,2.582,.146,2.536,-1.87,8.219,39.2);
    box(warm,1.146,.092,.084,-1.87,8.142,37.988);
    for(const side of sides){
      box(steel,.124,.152,2.573,-1.86+side*.856,6.078,39.2);
      box(steel,.405,.143,.353,-1.86+side*.856,5.944,38.302);
      box(cold,.298,.05,.232,-1.86+side*.856,5.863,38.302);
      box(zinc,.527,.133,.079,-1.87+side*.715,6.661,38.194);
    }
    text("03",.223,-1.891,6.792,38.211,"z-");
    for(const u of [-.679,-.121])box(yellow,.055,4.688,.055,u,8.493,38.478);
    for(let i=0;i<13;i++)box(zinc,.564,.049,.059,-.399,6.44+i*.309,38.489);
    for(const y of [6.358,8.131,9.503])box(steel,.549,.067,.367,-.413,y,38.632);
    for(const end of sides){
      box(steel,.161,.152,1.941,-9+end*1.132,5.448,45);
      box(yellow,2.988,.08,.105,-9,5.5+end*.041,45,{r:[0,end*.715,0]});
      for(const side of sides){
        const px=-9+side*2.7,pz=45+end*.908;
        cyl(steel,.105,.206,px,5.065,pz,{seg:8});
        box(zinc,.276,.094,.145,px,4.977,pz);
      }
    }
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
  function vessel(x,z,r,h,band,serial){
    const w=2*r+.3,seg=32;
    solid(concrete,x,z,w,w,.42);
    // A flared anchoring skirt, enamel shell and rolled steel seams.
    cyl(white,r,h-.42,x,(h+.42)/2,z,{seg,open:true});
    base(x,z,1.7*r,1.7*r,h-.42,.42);
    cyl(steel,r+.135,.26,x,.55,z,{rTop:r+.025,seg});
    cyl(zinc,r+.04,.078,x,.71,z,{seg});
    cyl(zinc,r+.026,.075,x,h*.44,z,{seg});
    cyl(band,r+.031,.84,x,h-.76,z,{seg});
    cyl(zinc,r+.09,.24,x,h-.07,z,{rTop:r+.045,seg});
    cyl(zinc,r,.41,x,h+.235,z,{rTop:.47,seg,open:true});
    cyl(steel,.47,.54,x,h+.61,z,{seg:12});
    cyl(band,.58,.15,x,h+.88,z,{seg:12,rTop:.48});
    cyl(zinc,.26,.32,x,h+1.06,z,{seg:10});
    cyl(steel,.36,.12,x,h+1.25,z,{seg:10,rTop:.26});

    // Leave a break in the circular handrails directly above the ladder.
    // Its tangent is offset from the feed line so the pipe never crosses it.
    const ladder=new T.Group(),radius=r-.12;
    ladder.position.set(x,0,z);
    ladder.rotation.y=-.69;
    t.staticRoot.add(ladder);
    const gap=Math.asin(.45/radius),arc=2*(Math.PI-gap);
    for(const y of [.54,1.05]){
      const rail=new T.TorusGeometry(radius,.036,4,24,arc);
      rail.rotateZ(half+gap).rotateX(half);
      t.add(rail,yellow,{p:[0,h+y,0],parent:ladder});
    }
    for(let i=0;i<=12;i++){
      const a=gap+i*arc/12;
      box(steel,.063,1.08,.063,Math.sin(a)*radius,h+.515,Math.cos(a)*radius,{parent:ladder});
    }
    for(const k of sides){
      box(steel,.065,h+.64,.073,k*.32,h/2+.74,r+.109,{parent:ladder});
      for(const y of [.76,h*.5,h-.15])box(zinc,.066,.071,.36,k*.32,y,r-.036,{parent:ladder});
      box(yellow,.066,.071,.36,k*.32,h+1.03,r-.036,{parent:ladder});
      box(yellow,.185,.071,.07,k*.387,h+1.03,radius*Math.cos(gap),{parent:ladder});
      box(yellow,.073,1.07,.083,k*.32,h+.52,r+.109,{parent:ladder});
    }
    for(let y=.72;y<h+.08;y+=.335)box(zinc,.59,.049,.059,0,y,r+.109,{parent:ladder});

    // The calibration bar follows the shell. The fill height identifies
    // individual tanks even through the gaps between the support columns.
    const gauge=new T.Group(),len=h-2.48,fill=len*(.45+(serial%4)*.116);
    gauge.rotation.y=.58;
    gauge.position.set(x,0,z);
    t.staticRoot.add(gauge);
    box(steel,.345,len+.14,.09,0,1.04+len/2,r+.034,{parent:gauge});
    box(dark,.123,len,.044,-.05,1.04+len/2,r+.082,{parent:gauge});
    box(yellow,.093,fill,.027,-.05,1.04+fill/2,r+.112,{parent:gauge});
    box(cold,.154,.05,.023,-.05,1.04+fill,r+.125,{parent:gauge});
    for(let i=0;i<=10;i++)box(white,i%5?.059:.114,.027,.021,.096,1.04+i*len/10,r+.084,{parent:gauge});
    // Round access cover and the visible shoulder of its fastening studs.
    cyl(steel,.49,.17,x,1.59,z+r-.01,{axis:"z",seg:16});
    cyl(zinc,.415,.08,x,1.59,z+r+.095,{axis:"z",seg:16,rTop:.36});
    box(band,.39,.074,.069,x,1.59,z+r+.158);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      cyl(steel,.043,.05,x+.301*Math.cos(a),1.59+.301*Math.sin(a),z+r+.146,{axis:"z",seg:6});
    }
    for(const k of sides){
      box(steel,.105,.96,1.82,x+k*r,h*.53,z);
      box(band,.035,.96,.14,x+k*(r+.059),h*.53,z-.79*k);
      text((band===teal?"W":"E")+"0"+serial,.57,x+k*(r+.068),h*.53,z,k>0?"x+":"x-");
    }
  }
  function manifold(x,z,width,h){
    for(const k of sides){
      const offset=z+k*.36;
      const m=k<0?teal:orange;
      cyl(m,.27,width,x,h,offset,{axis:"x",seg:14,open:true});
      for(const dir of sides){
        const end=x+dir*width/2;
        cyl(zinc,.336,.12,end-dir*.061,h,offset,{axis:"x",seg:12});
        cyl(steel,.276,.071,end+dir*.024,h,offset,{axis:"x",seg:10});
        cyl(m,.168,.042,end+dir*.069,h,offset,{axis:"x",seg:8});
        cyl(zinc,.31,.16,x+dir*width*.265,h,offset,{axis:"x",seg:10});
      }
    }
  }
  function treatment(){
    // Only the upper feed crosses over the blue collector before turning
    // down into the orange one. Keep the elbows above the service aisle.
    function feed(x,start,end,y){
      const span=end-start;
      cyl(teal,.206,span-.28,x,y,start+span*.5-.245,{axis:"z",seg:12,open:true});
      cyl(steel,.354,.19,x,y,start+.035,{axis:"z",seg:12});
      for(const z of [start+.17,end-.84])cyl(zinc,.28,.14,x,y,z,{axis:"z",seg:12});
      const u=x+.67;
      t.tube(orange,[[u,y+.8,start-.24],[u,y+.8,end-.08],
        [u,y+.69,end+.21],[u,y+.49,end+.36],[u,y,end+.36]],.135,{radial:8,tension:.26});
      cyl(steel,.232,.27,u,y+.8,start-.028,{axis:"z",seg:12});
      cyl(zinc,.177,.134,u,y+.8,start+.18,{axis:"z",seg:10});
      cyl(zinc,.176,.13,u,y+.32,end+.36,{seg:10});
      for(const k of sides)box(steel,1.41,.14,.15,x+.335,y-.24,end+k*.36);
    }
    office(-62,-25,teal,"WATER 05");
    for(const [j,x] of [-66,-58,-50].entries()){
      vessel(x,-14,2.44,6.6,teal,j+1);
      feed(x,-11.56,-7.7,4.5);
      solid(steel,x,-7.7,.48,1.28,4.36);
      box(hazard,.5,.75,1.3,x,.75,-7.7);
      box(teal,.52,.52,1.31,x,3.97,-7.7);
      box(warm,.085,.13,.72,x+.25,3.94,-7.7);
      // A sealed local meter, valve wheel and protected cable riser.
      box(zinc,.12,1.22,.86,x+.28,2.15,-7.7);
      box(steel,.055,1.04,.76,x+.36,2.15,-7.7);
      cyl(zinc,.235,.088,x+.408,2.33,-7.7,{seg:16,axis:"x"});
      cyl(white,.191,.019,x+.454,2.33,-7.7,{seg:16,axis:"x"});
      for(let l=-2;l<=2;l++){
        const a=.895*l;
        box(l===2?orange:dark,.018,.042,.014,x+.468,2.33+.151*Math.cos(a),-7.7+.151*Math.sin(a),{r:[a,0,0]});
      }
      box(dark,.018,.198,.028,x+.47,2.39,-7.7+(j-1)*.04,{r:[(j-1)*.61,0,0]});
      for(const k of sides)box(k>0?cold:orange,.053,.09,.19,x+.39,1.878,-7.7+k*.14);
      cyl(zinc,.055,1.87,x+.215,2.99,-8.217,{seg:8});
      cyl(zinc,.076,.26,x,1.42,-6.99,{axis:"z",seg:8});
      t.add(new T.TorusGeometry(.197,.031,5,12),orange,{p:[x,1.42,-6.89]});
      for(const s of [0,half])box(orange,.04,.392,.042,x,1.42,-6.89,{r:[0,0,s]});
      compressor(x,-4.8);
    }
    manifold(-58,-7.7,18.4,4.5);
    for(const [j,x] of [-65,-54].entries()){
      vessel(x,15,3.35,8.5,teal,j+4);
      feed(x,18.35,22.4,5);
      post(x,22.4,4.8);
      box(steel,.52,.21,1.39,x,4.72,22.4);
    }
    manifold(-59.5,22.4,13.4,5);
    freight(-66,26,teal);
    pallet(-50,25,2.26,2.5);
    pallet(-49,8.5,1.26);
    t.place("jersey_barrier",-65,7,0,{seed:7});
    t.place("jersey_barrier",-48,-23,half,{seed:9});
  }
  function antenna(x,z,h){
    solid(concrete,x,z,2.5,2.5,.62);
    base(x,z,1.9,1.9,h-.62,.62);
    const count=Math.ceil(h/3), gap=(h-.76)/count;
    // Tie each bay into a horizontal belt. Brace ends meet at the columns.
    for(const k of sides){
      for(const d of sides){
        const u=x+k*.85,v=z+d*.85;
        box(steel,.14,h-.6,.14,u,h*.5+.3,v);
        box(zinc,.45,.12,.45,u,.68,v);
        box(orange,.21,.39,.21,u,.91,v);
      }
      for(let j=0;j<count;j++){
        const d=j%2?1:-1,m=j%2?white:orange,y=.71+j*gap;
        box(zinc,1.81,.087,.09,x,y,z+k*.85);
        box(zinc,.09,.087,1.81,x+k*.85,y,z);
        t.rod(m,[x-d*.85,y,z+k*.85],[x+d*.85,y+gap,z+k*.85],.075,{seg:5});
        t.rod(m,[x-k*.85,y,z-d*.85],[x-k*.85,y+gap,z+d*.85],.075,{seg:5});
      }
      // Small two-tone equipment cases fill the otherwise hollow plinth.
      box(teal,1.12,1.54,.36,x,1.39,z+k*.44);
      box(zinc,1.24,.08,.48,x,2.18,z+k*.44);
      box(hazard,.99,.18,.05,x,1.71,z+k*.62);
    }
    box(steel,2.68,.22,2.68,x,h,z);
    box(orange,2.71,.09,2.71,x,h+.13,z);
    box(dark,.17,h-.7,.21,x+.31,h*.5+.35,z-.1);
    for(const d of sides)box(zinc,.053,h-1.02,.071,x+d*.23,h*.5+.43,z+.713);
    for(let j=0;j<(h-1.04)/.44;j++)box(zinc,.49,.042,.045,x,1+j*.44,z+.726);
    if(h>=12){
      const y=h-gap*.64;
      box(steel,2.5,.15,.46,x,y,z+.89);
      for(const d of sides){
        box(zinc,.12,.84,.39,x+d*.66,y+.33,z+1.04);
        cyl(white,.42,.29,x+d*.66,y+.45,z+1.31,{axis:"z",seg:12});
        cyl(teal,.434,.072,x+d*.66,y+.45,z+1.41,{axis:"z",seg:12,open:true});
      }
    }
    for(const k of sides){
      box(zinc,.14,2.72,.16,x+k*.86,h+1.47,z);
      for(const y of [.58,2.09])box(steel,.17,.12,.6,x+k*.86,h+y,z);
      for(const f of sides)box(white,.41,2.21,.18,x+k*.86,h+1.33,z+f*.34);
      box(warm,.26,.11,.12,x+k*1.16,h+.03,z+1.31);
    }
    cyl(zinc,.085,3.41,x,h+1.74,z,{seg:7});
    cyl(warm,.15,.29,x,h+3.45,z,{seg:7});
  }
  function dish(x,z,k){
    solid(concrete,x,z,3.85,3.85,.64);
    cyl(steel,.77,3.22,x,2.23,z,{rTop:.48,seg:16});
    base(x,z,1.4,1.4,3.4,.64);
    cyl(zinc,1.22,.15,x,.71,z,{seg:16});
    cyl(orange,.94,.29,x,.9,z,{seg:16});
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4;
      box(steel,.15,.09,.14,x+1.07*Math.sin(a),.83,z+1.07*Math.cos(a),{r:[0,a,0]});
    }
    cyl(zinc,.84,.21,x,3.17,z,{seg:16});
    cyl(yellow,.76,.23,x,3.39,z,{seg:16});
    cyl(steel,.36,1.81,x,3.54,z,{axis:"x",seg:12});
    for(const d of sides)cyl(orange,.23,.13,x+d*.94,3.54,z,{axis:"x",seg:10});
    const p=new T.Group();
    p.position.set(x,4.72,z);
    p.rotation.set(.66,0,k*.46);
    t.staticRoot.add(p);
    // Connect both tilted housings to their fixed shaft beneath the shell.
    for(const d of sides){
      const end=new T.Vector3(.53*d,-.23,0).applyEuler(p.rotation).add(p.position);
      t.rod(zinc,[x+.64*d,3.54,z],end.toArray(),.148,{seg:8});
    }
    // The shell has two skins, an edge return, and a six-rib back frame.
    // Unwrap the painted surface in metres to match the adjacent metalwork.
    const profile=[[.26,.004],[.89,.11],[1.65,.38],[2.32,.77],[2.84,1.17],
      [2.84,1.27],[2.32,.88],[1.65,.49],[.89,.22],[.26,.114]];
    const bowl=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),24);
    const {position,uv}=bowl.attributes;
    for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i),position.getZ(i));
    t.add(bowl,white,{parent:p});
    cyl(zinc,.29,.22,0,.048,0,{parent:p,seg:12});
    cyl(steel,.73,.34,0,-.095,0,{parent:p,seg:12});
    cyl(teal,.58,.11,0,-.28,0,{parent:p,seg:12});
    for(let j=0;j<6;j++){
      const angle=j*Math.PI/3,dx=Math.sin(angle),dz=Math.cos(angle);
      const at=(r,y)=>[dx*r,y,dz*r];
      t.rod(zinc,at(.58,-.16),at(1.70,.33),.091,{parent:p,seg:5});
      t.rod(zinc,at(1.70,.33),at(2.86,1.19),.082,{parent:p,seg:5});
      box(orange,.34,.18,.14,dx*2.86,1.21,dz*2.86,{parent:p,r:[0,angle,0]});
    }
    for(let j=0;j<3;j++){
      const a=j*2*Math.PI/3;
      t.rod(steel,[2.8*Math.sin(a),1.2,2.8*Math.cos(a)],[0,2.16,0],.051,{parent:p,seg:6});
    }
    cyl(orange,.23,.45,0,2.18,0,{parent:p,seg:10});
    cyl(steel,.28,.09,0,1.99,0,{parent:p,seg:10});
  }
  function radome(x,z){
    // Inset the panels from the shared geodesic edges and return each edge
    // to the darker seal beneath. The drum hides the cut line at the bottom.
    const shell=new T.IcosahedronGeometry(4.87,4);
    shell.rotateZ(Math.atan(2/(1+Math.sqrt(5))));
    const source=shell.attributes.position,points=[],uv=[],tones=[];
    const vertices=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
    const across=new T.Vector3(),up=new T.Vector3(),normal=new T.Vector3(),center=new T.Vector3();
    const push=(p,r,g,b)=>{
      points.push(p.x,p.y,p.z);
      uv.push(p.dot(across),p.dot(up));
      tones.push(r,g,b);
    };
    for(let i=0;i<source.count;i+=3){
      vertices.forEach((v,j)=>v.fromBufferAttribute(source,i+j));
      const [a,b,c]=vertices;
      if(Math.max(a.y,b.y,c.y)<-1.3)continue;
      across.subVectors(b,a).normalize();
      up.subVectors(c,a);
      normal.crossVectors(across,up).normalize();
      up.crossVectors(normal,across);
      center.copy(a).add(b).add(c).multiplyScalar(1/3);
      const rim=vertices.map(v=>v.clone().lerp(center,.05));
      const top=vertices.map(v=>v.clone().lerp(center,.105).addScaledVector(normal,.044));
      const shade=.8+.2*((i*47)%31)/30;
      // Thin orange registration marks repeat once per quadrant at the skirt.
      const accent=center.y>-.9&&center.y<.4&&Math.min(Math.abs(center.x),Math.abs(center.z))<.57;
      for(const v of vertices)push(v,.055,.08,.095);
      for(const v of top)accent?push(v,1,.28,.055):push(v,.96*shade,.99*shade,shade);
      for(let j=0;j<3;j++){
        const next=(j+1)%3;
        for(const v of [rim[j],rim[next],top[next],rim[j],top[next],top[j]])push(v,.48,.55,.61);
      }
    }
    shell.dispose();
    const plates=new T.BufferGeometry();
    plates.setAttribute("position",new T.Float32BufferAttribute(points,3));
    plates.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    plates.setAttribute("color",new T.Float32BufferAttribute(tones,3));
    plates.computeVertexNormals();
    t.add(plates,t.M(white,{vertexColors:true}),{p:[x,5.48,z]});
    cyl(steel,4.93,1.32,x,3.82,z,{seg:40});
    cyl(zinc,5.02,.16,x,3.26,z,{seg:40});
    cyl(teal,4.99,.18,x,3.49,z,{seg:40});
    cyl(cold,4.95,.077,x,4.14,z,{seg:40,open:true});
    cyl(steel,5.02,.165,x,4.42,z,{seg:40});
    cyl(zinc,4.96,.07,x,4.533,z,{seg:40});
    for(let j=0;j<20;j++){
      const a=j*Math.PI/10,s=Math.sin(a),c=Math.cos(a);
      box(zinc,.18,.81,.16,x+4.95*s,3.95,z+4.95*c,{r:[0,a,0]});
      box(j%5?steel:orange,.3,.28,.24,x+4.97*s,3.72,z+4.97*c,{r:[0,a,0]});
    }
    cyl(zinc,.52,.16,x,10.41,z,{rTop:.35,seg:12});
    cyl(steel,.26,.26,x,10.58,z,{seg:10});
    cyl(warm,.135,.23,x,10.81,z,{seg:8});
  }
  function radarDeck(x,z){
    // Thin rail returns leave a gap where the rear maintenance ladder lands.
    function rail(dx,dz,len,alongX){
      const n=Math.ceil(len/2.2);
      for(let j=0;j<=n;j++){
        const a=len*(j/n-.5);
        // The side rails already own the four corner posts.
        if(alongX&&Math.abs(dx+a)>6.56)continue;
        box(zinc,.066,1.02,.066,x+dx+(alongX?a:0),3.68,z+dz+(alongX?0:a));
      }
      for(const [m,y,w] of [[steel,3.24,.15],[zinc,3.68,.044],[yellow,4.18,.061]]){
        box(m,alongX?len+.055:.058,w,alongX?.058:len+.055,x+dx,y,z+dz);
      }
    }
    for(const k of sides)rail(k*6.57,0,12.08,false);
    rail(0,6.04,13.14,true);
    rail(-2.66,-6.04,7.82,true);
    rail(4.39,-6.04,4.36,true);
    for(const k of sides){
      const u=x+1.73+.36*k;
      box(zinc,.057,3.86,.07,u,2.23,z-6.44);
      for(const y of [.54,1.9,3.12])box(steel,.064,.11,.53,u,y,z-6.22);
      box(yellow,.07,.73,.085,u,3.79,z-6.44);
      box(yellow,.077,.07,.47,u,4.16,z-6.25);
    }
    for(let j=0;j<10;j++)box(steel,.74,.05,.074,x+1.73,.36+j*.304,z-6.445);
    for(const k of sides){
      compressor(x+4.45*k,z+4.91,3.18);
      for(const dz of [-.12,.12]){
        cyl(zinc,.06,1.06,x+2.74*k,3.46,z+4.91+dz,{seg:6,axis:"x"});
        cyl(zinc,.06,.97,x+2.28*k,3.46,z+4.48+dz,{seg:6,axis:"z"});
      }
      box(steel,.23,.39,.46,x+2.28*k,3.35,z+4.91);
    }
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
    box(zinc,13.63,.061,12.63,x,2.97,z);
    box(steel,13.11,.32,12.11,x,.18,z);
    // A recessed shutter between the two equipment bays, under a projecting
    // nameplate. The fire door faces the loading lane at the rear.
    box(dark,3.89,2.47,.19,x,1.24,z+6.095);
    for(let j=0;j<10;j++)box(steel,3.64,.207,.1,x,.143+.224*j,z+6.201);
    box(hazard,3.69,.14,.115,x,.1,z+6.23);
    box(teal,6.65,.82,.44,x,2.63,z+6.3);
    box(steel,6.82,.103,.78,x,3.065,z+6.31);
    text("N2   /   RADAR",.57,x,2.64,z+6.54,"z+");
    box(cold,5.86,.053,.081,x,2.22,z+6.49);
    box(steel,2.24,2.55,.27,x-2.08,1.29,z-6.1);
    box(steel,2.67,.14,.81,x-2.08,2.58,z-6.32);
    box(warm,1.96,.061,.081,x-2.08,2.51,z-6.67);
    text("N2",.43,x-2.08,2.24,z-6.26,"z-");
    box(steel,.61,.95,.185,x+.565,1.19,z-6.09);
    box(zinc,.53,.85,.057,x+.565,1.19,z-6.2);
    box(dark,.37,.21,.045,x+.565,1.41,z-6.24);
    box(cold,.24,.046,.039,x+.565,1.44,z-6.26);
    for(const dx of [.44,.68])cyl(zinc,.033,.8,x+dx,.395,z-6.104,{seg:6});
    for(const k of sides){
      const u=x-2.08+.49*k;
      box(teal,.95,1.96,.054,u,1,z-6.25);
      box(dark,.72,.47,.038,u,1.55,z-6.29);
      box(zinc,.69,.075,.062,u,1,z-6.35);
      box(zinc,.13,.11,.1,u,1,z-6.313);
      const v=x+k*1.94;
      box(zinc,.155,2.33,.15,v,1.17,z+6.23);
      box(orange,.25,.84,.29,v,.45,z+6.23);
      box(warm,.085,.38,.049,v,1.82,z+6.31);
      for(const y of [.36,1.89])box(steel,.093,.22,.048,u+k*.43,y,z-6.292);
      box(steel,.22,.48,.135,x+k*2.31,1.24,z+6.07);
      box(cold,.064,.064,.04,x+k*2.31,1.34,z+6.142);
      box(warm,.064,.064,.04,x+k*2.31,1.18,z+6.142);
      for(const j of sides)box(zinc,.069,.47,.057,x+k*(3.03+j*.086),2.63,z+6.535);
      // Louver the outer bays, with the inner wall visible between blades.
      for(const f of sides){
        const cx=x+k*4.47,cz=z+f*6.08;
        box(dark,2.34,1.25,.14,cx,1.28,cz);
        for(let i=0;i<7;i++)box(zinc,2.18,.068,.14,cx,.8+i*.16,cz+.094*f,{r:[.37*f,0,0]});
        box(steel,2.53,.087,.29,cx,1.95,cz+.036*f);
        box(steel,.32,2.97,.33,x+6.14*k,1.5,cz);
        box(hazard,.34,1.07,.35,x+6.14*k,.65,cz);
      }
      const wall=x+6.53*k,face=k>0?"x+":"x-";
      for(let i=-1;i<=1;i++)box(steel,.37,2.91,.47,wall,1.48,z+i*4.8);
      for(const f of sides){
        box(steel,.13,1.57,3.89,wall,1.21,z+2.39*f);
        for(let j=-1;j<=1;j++){
          const cz=z+2.39*f+1.245*j;
          // Carry the metre grid across each row to avoid stamping the same
          // paint chips on the corner of every panel.
          const panel=box(teal,.07,1.41,1.19,wall+k*.088,1.21,cz);
          const uv=panel.geometry.attributes.uv;
          for(let p=0;p<uv.count;p++)uv.setXY(p,uv.getX(p)+cz,uv.getY(p)+1.21);
          box(steel,.051,.33,.065,wall+k*.138,1.22,cz-.48);
          for(const y of [.74,1.68])box(zinc,.045,.12,.076,wall+k*.135,y,cz+.584);
        }
        for(const y of [.68,.78,.88])box(steel,.046,.04,.62,wall+k*.138,y,z+2.39*f+1.22);
      }
      text("N2",.63,wall+k*.144,1.29,z+2.39*k,face);
      for(const y of [2.63,2.8])cyl(zinc,.054,10.49,wall+k*.21,y,z,{seg:7,axis:"z"});
      for(const j of [-5.22,-2.38,0,2.38,5.22])box(steel,.32,.38,.083,wall+k*.138,2.7,z+j);
    }
    radome(x,z);
    radarDeck(x,z);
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

  function turbine(x,z,id){
    const axis="z",y=2.32;
    solid(concrete,x,z,4.25,8,.65);
    base(x,z,3.6,7.63,3.3,.65);
    cyl(teal,1.61,5.98,x,y,z,{axis,seg:24,open:true});
    for(const k of sides){
      // Separate mounting feet and a shoulder on each end casting.
      box(steel,3.36,.81,.59,x,1.075,z+k*2.88);
      box(hazard,3.47,.19,.68,x,.81,z+k*2.88);
      for(const side of sides)box(zinc,.36,.79,.43,x+side*1.43,1.254,z+k*2.88,{r:[0,0,side*.45]});
      cyl(steel,1.676,.54,x,y,z+3.17*k,{axis,seg:24});
      cyl(zinc,1.70,.113,x,y,z+3.33*k,{axis,seg:24});
      cyl(dark,1.441,.097,x,y,z+3.449*k,{axis,seg:24});
      // Deep radial vanes give the end grille real parallax at ground level.
      for(let j=0;j<18;j++){
        const a=j*Math.PI/9;
        box("steel_worn",.51,.096,.139,x+1.16*Math.cos(a),y+1.16*Math.sin(a),z+k*3.543,{r:[0,0,a+.27*k]});
      }
      cyl(zinc,.958,.237,x,y,z+3.603*k,{axis,seg:24});
      cyl(orange,k>0?.597:.49,.241,x,y,z+3.809*k,{axis,seg:18,rTop:k>0?.49:.597});
      cyl(steel,.366,.108,x,y,z+3.934*k,{axis,seg:16});
      cyl(zinc,.172,.063,x,y,z+3.976*k,{axis,seg:12});
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        cyl(steel,.078,.092,x+.769*Math.cos(a),y+.769*Math.sin(a),z+3.756*k,{axis,seg:6});
      }
      cyl(steel,1.665,.19,x,y,z+1.31*k,{axis,seg:24});

      // Longitudinal cooling fins sit on the cylindrical shell.
      for(let j=-2;j<=2;j++){
        const a=j*.196;
        box(teal,.117,.065,5.76,x+k*1.633*Math.cos(a),y+1.633*Math.sin(a),z,{r:[0,0,k*a]});
      }
      box(steel,.14,.85,1.97,x+k*1.687,y,z);
      box(orange,.051,.78,.152,x+k*1.766,y,z+.856*k);
      text("TG 0"+id,.42,x+k*1.776,y,z,k>0?"x+":"x-");

      const px=x+k*.39,pz=z+k*.36;
      cyl(k>0?orange:teal,.186,1.27,px,4.926,pz,{seg:10,open:true});
      for(const py of [4.65,5.201])cyl(zinc,.261,.116,px,py,pz,{seg:10});
    }
    // The junction box reaches the front casting, so numbers read clearly
    // between the suspended pipes and the inspection cover.
    box(zinc,1.635,.865,4.59,x,4.17,z-.957);
    box(steel,1.501,.523,.133,x,4.302,z-3.317);
    text("TG 0"+id,.365,x-.11,4.302,z-3.4,"z-");
    box(id===2?warm:cold,.098,.335,.047,x+.59,4.302,z-3.394);
  }
  function power(){
    office(-63,40,teal,"GRID 06");
    antenna(-51,39,12);
    for(const [j,x] of [-66,-58,-50].entries())vessel(x,51,2.28,5.17,orange,j+1);
    // Sample the environment in the aisle between the two east generators.
    shelter(-9,47,28,15,6.36,teal,"S3   /   TIDAL POWER",-5);
    for(const [j,x] of [-17,-9,-1].entries()){
      turbine(x,47,j+1);
      frame(x,47,5.36,9.65);
    }
    manifold(-9,47,17,5.56);
    for(const x of [-34,11]){
      for(const k of sides){
        post(x+k*2.7,47,5.42);
        box(steel,.56,.15,1.43,x+k*2.7,5.308,47);
      }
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
    const accent=classic?orange:teal;
    const panel=(m,w,h,d,y,u=0,v=0)=>box(m,east?d:w,h,east?w:d,x+(east?v:u),y,z+(east?u:v));
    base(x,z,east ? .6:4,east ? 4:.6,2.28);
    panel(concrete,4,.59,.6,.295);
    panel(steel,3.94,.079,.54,.62);
    panel(accent,3.89,1.38,.242,1.489);
    panel(steel,4,.129,.39,2.21);
    const [id,...name]=code.trim().split(/\s+/);
    for(const k of sides){
      const face=east?(k>0?"x+":"x-"):(k>0?"z+":"z-");
      const sign=east?-k:k;
      const plate=(str,height,u)=>text(str,height,x+(east?k*.177:u*sign),1.52,z+(east?u*sign:k*.177),face);
      panel(steel,.19,1.52,.3,1.39,k*1.88);
      panel(zinc,.265,.097,.41,.68,k*1.88);
      panel(steel,2.444,1.14,.039,1.49,.53*sign,k*.145);
      panel(warm,.94,.045,.086,2.087,-1.27*sign,k*.156);
      panel(zinc,.05,1.14,.035,1.49,-.737*sign,k*.146);
      plate(id,.713,-1.254);plate(name.join(" "),.515,.532);
      for(const u of [-1.51,-1.23,-.95])panel(yellow,.158,.13,.031,.419,u*sign,k*.313);
    }
  }
  if(classic){works(); coldStore(); freightYard()}
  else{treatment(); radar(); power()}
  marker(-47,8,true,classic?"W1  SERVICE":"W1  WATER");
  marker(-12,-37,false,classic?"N2  COLD":"N2  RADAR");
  marker(-15,36,false,classic?"S3  RAIL":"S3  TIDAL");
  if(coldPort)slBuildColdPort(t,sites,{shelter,post,frame,freight,pallet,office,truck,vessel,compressor,marker,solid,text});
  return sites;
}
