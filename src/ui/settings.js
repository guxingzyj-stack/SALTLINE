var lT="saltline.settings.v1",tL={
  quality:"auto",sens:1,invertY:!1,volume:.8,fov:zi.fov,difficulty:"standard",mode:"mission",scenario:"expanded",tod:"dusk",weather:"storm",density:"normal",view:1,aimAssist:"mid",adsSens:"mid",weaponFeel:"tactical",touchSize:"md",lefty:!1,touchSens:1,gyroSens:1,layout:null,manual:false,customLefty:false,grip:"duo",stickMode:"float",adsMode:"tap",customGrip:"duo"
},todT=[["dawn","拂晓"],["noon","正午"],["dusk","黄昏"],["night","深夜"]],wxT=[["clear","晴天"],["drizzle","小雨"],["storm","暴雨"],["fog","浓雾"]],dnT=[["low","稀疏"],["normal","标准"],["high","密集"],["swarm","狂潮"]],slTod={
  dawn:{
    clock:"05:42",label:"拂晓",dir:[-.76,.17,-.62],sunCol:[1,.46,.22],sunInt:10.5,zen:[.038,.048,.098],hor:[1,.36,.17],horAway:[.11,.15,.24],fog:[.31,.25,.31],envInt:1,exp:1
  },noon:{
    clock:"12:30",label:"正午",dir:[-.28,.86,-.42],sunCol:[1,.96,.9],sunInt:12.5,zen:[.16,.34,.62],hor:[.68,.78,.88],horAway:[.46,.58,.72],fog:[.52,.59,.68],envInt:1.25,exp:.92
  },dusk:{
    clock:"18:17",label:"黄昏",dir:[.78,.14,-.61],sunCol:[1,.34,.12],sunInt:9.8,zen:[.045,.032,.088],hor:[1,.28,.1],horAway:[.14,.1,.19],fog:[.34,.18,.2],envInt:.92,exp:1.04
  },night:{
    clock:"23:40",label:"深夜",dir:[-.45,.42,.78],sunCol:[.32,.48,.85],sunInt:3.2,zen:[.008,.012,.028],hor:[.045,.072,.13],horAway:[.022,.034,.065],fog:[.042,.062,.105],envInt:.58,exp:1.18
  }
},slWx={
  clear:{
    label:"晴天",rain:0,fogMul:.45,wet:.18,thunder:!1,sunMul:1.15
  },drizzle:{
    label:"小雨",rain:.45,fogMul:.95,wet:.72,thunder:!1,sunMul:.92
  },storm:{
    label:"暴雨",rain:1,fogMul:1.15,wet:1,thunder:!0,sunMul:.85
  },fog:{
    label:"浓雾",rain:.15,fogMul:2.35,wet:.55,thunder:!1,sunMul:.62
  }
},slDn={
  low:{
    label:"稀疏",mul:.65,aliveMul:.75
  },normal:{
    label:"标准",mul:1,aliveMul:1
  },high:{
    label:"密集",mul:1.45,aliveMul:1.35
  },swarm:{
    label:"狂潮",mul:1.9,aliveMul:1.75
  }
},slApplyEnv=(G,cfg)=>{
  try{
    let tp=slTod[cfg&&cfg.tod]||slTod.dusk,wp=slWx[cfg&&cfg.weather]||slWx.storm,R=G.render;
    G._fogMul=wp.fogMul;
    G._rainLevel=wp.rain;
    G._thunderOn=!!wp.thunder;
 if(G.mats?.uniforms?.wet)G.mats.uniforms.wet.value=wp.wet;
 if(G.igKit)G.igKit.wet.value=wp.wet;
 G._thunderFast=cfg&&cfg.weather==="storm";if(R){let sd=new K(tp.dir[0],tp.dir[1],tp.dir[2]).normalize();Z0.dir.copy(sd);Z0.color.setRGB(...tp.sunCol);Z0.intensity=tp.sunInt*wp.sunMul;
 T0.zenith.setRGB(...tp.zen);T0.horizon.setRGB(...tp.hor);T0.horizonAway.setRGB(...tp.horAway);T0.fog.setRGB(...tp.fog);
 R.sunDir&&R.sunDir.copy(sd);
      if(R.sun){
        slShadowWindow(R.sun);
        R.sun.color.setRGB(tp.sunCol[0],tp.sunCol[1],tp.sunCol[2]);
        R.sun.intensity=tp.sunInt*wp.sunMul;
      }
      if(R.sky&&R.sky.material&&R.sky.material.uniforms){
        let U=R.sky.material.uniforms;
        U.uSunDir&&U.uSunDir.value.copy(sd);
        U.uZen&&U.uZen.value.setRGB(tp.zen[0],tp.zen[1],tp.zen[2]);
        U.uHor&&U.uHor.value.setRGB(tp.hor[0],tp.hor[1],tp.hor[2]);
        U.uHorAway&&U.uHorAway.value.setRGB(tp.horAway[0],tp.horAway[1],tp.horAway[2]);
        U.uSunCol&&U.uSunCol.value.setRGB(tp.sunCol[0],tp.sunCol[1],tp.sunCol[2]);
      }
      if(R.scene&&R.scene.fog){
        R._baseFog==null&&(R._baseFog=R.scene.fog.density||.011);
        R.scene.fog.color.setRGB(tp.fog[0],tp.fog[1],tp.fog[2]);
        if("density"in R.scene.fog)R.scene.fog.density=R._baseFog*wp.fogMul;
      }
      if(R.scene&&"environmentIntensity"in R.scene)R.scene.environmentIntensity=tp.envInt;
      R.exposure=tp.exp;
      if(R.post)R.post.wet=wp.wet;
      if(R.renderer&&R.renderer.shadowMap)R.renderer.shadowMap.needsUpdate=!0;
    }
    if(G.ground&&G.ground.setRain){
      G.ground.setRain(wp.rain);
      if(G.ground.rain)G.ground.rain.visible=wp.rain>.01;
    }
  }catch(err){
    console.error("[env] apply failed",err)
  }
},scT=[["classic","经典泊位"],["expanded","扩展要塞"]],scPremise={
  classic:"港口的安防网络已经失控。切断四处中继，击毁码头首领机甲后登上接应船。",expanded:"高台哨位与重装机甲已上线。切断五处中继，击毁码头首领机甲后登船撤离。"
},scLoc={
  classic:["4 号泊位 · 经典泊位 · 05:42","切断四处中继，返回码头。顺序不限"],expanded:["盐线要塞 · 4 号泊位扩展区 · 18:17","切断五处中继，返回码头。顺序不限"]
},nLC={
  cold:"首箱送达后可再取一箱。叫船后到黄圈接通岸电、点亮引航灯，留在青圈掩护靠岸。",
  mission:"前往冷链货站、机修车间、铁路货场和临海码头，按任意顺序切断四处中继。",holdout:"在任意区域迎战机动编队。每波结束后可前往补给点休整。"
},cT=[[1,"贴身"],[2,"四分之三"],[3,"紧凑"]],uT=[["cold","冷链抢运"],["mission","任务"],["holdout","固守"]],nL={
  mission:"前往潮汐电站、净水工区、雷达中心、北哨高台和指挥塔顶，按任意顺序切断五处中继。",holdout:"在任意区域迎战机动编队。每波结束后可前往补给点休整。"
},ab=[["standard","标准"],["hard","困难"],["brutal","残酷"]],aaT=[["off","关"],["low","弱"],["mid","中"],["high","强"]],asT=[["low","低"],["mid","中"],["high","高"],["sync","同步"]],wfT=[["raw","硬核"],["tactical","战术"],["smooth","柔和"],["arcade","稳枪"]],slWf={
  raw:{
    recoil:1.15,spread:1.12
  },tactical:{
    recoil:.9,spread:.9
  },smooth:{
    recoil:.68,spread:.72
  },arcade:{
    recoil:.45,spread:.5
  }
},tsT=[["sm","小"],["md","中"],["lg","大"]],fT=[["auto","自动"],["low","流畅"],["medium","均衡"],["high","高清"],["ultra","极高"]];
function slSanLayout(L){
  try{
    if(!L||typeof L!=="object"||Array.isArray(L))return null;
    let o={},ok=!1;
    for(let k of["fire","fireL","ads","crouch","reload","jump","interact","gyro","pause","stick","toss","kits","phase"]){
      let p=L[k];
      if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y)){
        o[k]={
          x:Math.min(.98,Math.max(.02,p.x)),y:Math.min(.96,Math.max(.04,p.y))
        };
        ok=!0
      }
    }
    return ok?o:null
  }catch(err){
    return null
  }
}
function slFirstMission(params){
  // Keep saved choices and explicit launch modes intact.
  if(params?.autostart||params?.shot||params?.mode&&params.mode!=="cold")return false;
  try{return !localStorage.getItem(lT)}catch{return true}
}
function iL(params){
  let n={
    ...tL,...(slFirstMission(params)?{mode:"cold",scenario:"classic"}:{})
  };
  try{
    let e=JSON.parse(localStorage.getItem(lT)||"null");
    if(e&&typeof e==="object"){
      if(Number.isInteger(e.crew)&&e.crew>=1&&e.crew<=4)n.crew=e.crew;
      if(Number.isInteger(e.coldCrew)&&e.coldCrew>=1&&e.coldCrew<=4)n.coldCrew=e.coldCrew;
      if(Array.isArray(e.crewRoles))n.crewRoles=e.crewRoles.slice(0,4).map(id=>typeof id==="string"?id:null);
      if(Array.isArray(e.crewPicks))n.crewPicks=e.crewPicks.slice(0,4).map(id=>rc6ByKey.has(id)?id:null);
      if(Array.isArray(e.crewSlots))n.crewSlots=e.crewSlots.slice(0,4).map(v=>Number.isInteger(v)&&v>=0&&v<5?v:0);
    }
    e&&typeof e=="object"&&((e.quality==="auto"||fT.some(t=>t[0]===e.quality))&&(n.quality=e.quality),Number.isFinite(e.sens)&&(n.sens=Math.min(3,Math.max(.2,e.sens))),n.invertY=!!e.invertY,Number.isFinite(e.volume)&&(n.volume=Math.min(1,Math.max(0,e.volume))),Number.isFinite(e.fov)&&(n.fov=Math.min(95,Math.max(60,e.fov))),scT.some(t=>t[0]===e.scenario)&&(n.scenario=e.scenario),todT.some(t=>t[0]===e.tod)&&(n.tod=e.tod),wxT.some(t=>t[0]===e.weather)&&(n.weather=e.weather),dnT.some(t=>t[0]===e.density)&&(n.density=e.density),ab.some(t=>t[0]===e.difficulty)&&(n.difficulty=e.difficulty),uT.some(t=>t[0]===e.mode)&&(n.mode=e.mode),cT.some(t=>t[0]===e.view)&&(n.view=e.view),aaT.some(t=>t[0]===e.aimAssist)&&(n.aimAssist=e.aimAssist),asT.some(t=>t[0]===e.adsSens)&&(n.adsSens=e.adsSens),wfT.some(t=>t[0]===e.weaponFeel)&&(n.weaponFeel=e.weaponFeel),tsT.some(t=>t[0]===e.touchSize)&&(n.touchSize=e.touchSize),n.lefty=!!e.lefty,Number.isFinite(e.touchSens)&&(n.touchSens=Math.min(2.5,Math.max(.4,e.touchSens))),Number.isFinite(e.gyroSens)&&(n.gyroSens=Math.min(3,Math.max(.3,e.gyroSens))),n.layout=slSanLayout(e.layout),n.grip=e.grip==="claw"?"claw":"duo",n.customGrip=e.customGrip==="claw"?"claw":"duo",n.manual=!!n.layout&&e.manual!==false,n.customLefty=typeof e.customLefty==="boolean"?e.customLefty:n.lefty,n.adsMode=e.adsMode==="hold"?"hold":"tap",n.stickMode=e.stickMode==="fixed"?"fixed":"float")
  }catch{}
  return n
}
function cc(n){
  try{
    localStorage.setItem(lT,JSON.stringify(n))
  }catch{}
}
