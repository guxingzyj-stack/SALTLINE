async function W5(n){
 const baseline=slReefTiers().standard;
 for(let name of ['wasp','gull','turret','warden','mech','hound','boss'])Object.assign(Bi[name],baseline[name]);
 Object.assign(Bi,baseline.ai,{reefTier:0});
let e=su(+(n.params&&n.params.eseed||9001)),t=[],i=[],s=new At;
  s.name="enemies",n.scene.add(s);
  let o=n.mats.emissive(16777215,1),r=o&&o.isMeshBasicMaterial?o.clone():new An;
  r.color.setRGB(1,1,1),r.vertexColors=!0,r.needsUpdate=!0;
  let a=n.mats.emissive(16752704,6),l=a&&a.isMeshBasicMaterial?a:new An({
    color:16752704
  }),c=o&&o.toneMapped!==void 0?o.toneMapped:!0,u={
    shell:n.mats.get("armor_white",{
      triplanar:!0,vertexColors:!0
    }),metal:n.mats.get("gunmetal",{
      triplanar:!0,vertexColors:!0
    }),glow:r,lensBase:l,disc:new An({
      color:789775,transparent:!0,opacity:.42,depthWrite:!1,side:ln,toneMapped:c
    }),cone:new vn({
      uniforms:{
        uColor:{
          value:new Qe(1,.9,.74)
        },uGain:{
          value:.085
        }
      },vertexShader:`
        #include <common>
        #include <skinning_pars_vertex>
        varying float vT; varying vec3 vN; varying vec3 vV;
        void main() {
          #include <beginnormal_vertex>
          #include <skinbase_vertex>
          #include <skinnormal_vertex>
          #include <begin_vertex>
          #include <skinning_vertex>
          vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
          vN = normalMatrix * objectNormal; vV = -mv.xyz; vT = 1.0 - uv.y;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform vec3 uColor; uniform float uGain;
        varying float vT; varying vec3 vN; varying vec3 vV;
        void main() {
          float f = abs(dot(normalize(vN), normalize(vV)));
          f = f * f * (3.0 - 2.0 * f);
          float t = clamp(vT, 0.0, 1.0);
          float k = pow(1.0 - t, 1.7) * (0.35 + 0.65 * smoothstep(0.0, 0.06, t));
          gl_FragColor = vec4(uColor * (uGain * f * k), 1.0);
        }`,transparent:!0,blending:wr,depthWrite:!1,side:ln,fog:!1
    })
  },f={
    G:n,rng:e,list:t,t:0,playerSpeed:0,tokens:0,tokenT:-9,lastType:"",wantT:{
      gull:-9,hound:-9,wasp:-9,warden:-9,mech:-9
    },mergeSimple:k=>Tr(k,!1),requestToken(k){
      if(k.hasToken)return!0;
      let C=0;
      for(let Z of t)Z.alive&&C++;
      let A=C>5?Bi.maxTokensCrowd:Bi.maxTokens,F=f.t-f.tokenT,H=k.type==="gull"?"hound":"gull",N=f.lastType===k.type&&f.t-(f.wantT[H]||-9)<.5&&F<Bi.tokenGap*2.2;
      return f.tokens>=A||F<Bi.tokenGap||N?(f.wantT[k.type]=f.t,!1):(f.tokens++,f.tokenT=f.t,f.lastType=k.type,k.hasToken=!0,!0)
    },releaseToken(k){
      k.hasToken&&(k.hasToken=!1,f.tokens=Math.max(0,f.tokens-1))
    },targetFor(k){
      // A focus belongs to a roster member, not the current input device.
      const member=k.crewFocus;
      if(!n.squad?.enabled||!member||member===n.squad.active)return n.player;
      return member
    },think(k,C,A){
      let F=f.targetFor(k);
      if(k.passive||!F){
        k.los=!1;
        return
      }
      if(k.senseT-=C,k.senseT<=0||k.crewFocus&&!F.alive){
        k.senseT=.11+e()*.08;
        if(n.squad?.enabled&&k.type!=="boss"&&k.type!=="warden"){
          F=n.squad.aiTarget(k.sensor,k.crewFocus);
          k.crewFocus=F===n.player?n.squad.active:F;
        }
        let H=!1;
        if(F.alive!==!1){
          let N=F.eye||F.pos,Z=N.x-k.sensor.x,Q=N.y-k.sensor.y,W=N.z-k.sensor.z,J=Math.hypot(Z,Q,W);
          if(J<Bi.sightRange){
            let G=Math.hypot(Z,W)||1e-4,te=(Z*k.fwd.x+W*k.fwd.z)/G;
            (k.mode==="engage"||te>$D||J<3.5)&&(H=n.physics.lineOfSight(k.sensor,N)&&!n.game?.orbs?.blocks(k.sensor,N))
          }
        }
        k.los=H
      }
      k.los?(k.seeT+=C,k.noSeeT=0,k.lastKnown.copy(F.pos),k.exposure=Math.min(1,k.exposure+C*Bi.exposureUp)):(k.noSeeT+=C,k.seeT=Math.max(0,k.seeT-C*.6),k.exposure=Math.max(0,k.exposure-C*Bi.exposureDown)),k.mode==="engage"?(k.noSeeT>Bi.loseSight||F.alive===!1)&&(k.mode="search",k.modeT=Bi.searchTime+e()*3,f.releaseToken(k)):k.los&&k.seeT>(k.mode==="patrol"?A:A*.45)?(k.mode="engage",k.noSeeT=0,n.events.emit("enemy:alert",{
        enemy:k
      }),f.rally(k.pos,18,F.pos,k)):k.mode!=="patrol"&&(k.modeT-=C,k.modeT<=0&&(k.mode="patrol",k.home.x=k.pos.x,k.home.z=k.pos.z))
    },rally(k,C,A,F){
      for(let H of t)H===F||!H.alive||H.passive||H.mode==="engage"||H.pos.distanceToSquared(k)>C*C||(H.lastKnown.copy(A),H.mode="investigate",H.modeT=9+e()*4)
    },provoke(k){
      let C=n.squad?.attacker||n.player;
      !C||k.passive||!k.alive||(k.mode!=="engage"&&(k.lastKnown.copy(C.pos),k.mode="investigate",k.modeT=10,k.seeT=1,k.senseT=0),f.rally(k.pos,20,C.pos,k))
    },fireBolt(k,C,A,D){
      let F=null;
      for(let H=0;
      H<x.length;
      H++)if(!x[H].on){
        F=x[H];
        break
      }
      F&&(F.on=!0,F.life=1.3,F.pos.copy(k),F.dir.copy(C),F.from.copy(k),F.len=0,F.dmg=D||Bi.gull.boltDamage)
    },land(k){
      reefWreck.land(k)
    },addWreck(k){
 reefAct.endCast(k);if(!k.debris)i.push(k);reefWreck.add(k);
 if(i.length>Bi.maxWrecks){
   const a=i.find(o=>o.type!=="boss")||i[0];i.splice(i.indexOf(a),1);
   if(a?.debris)a.debris.life=Math.min(a.debris.life,a.debris.age+.08)
 }
},retire(k){
      reefAct.endCast(k);
      reefWreck.remove(k);
      k._deactivate();
      let C=t.indexOf(k);
      C>=0&&t.splice(C,1),C=i.indexOf(k),C>=0&&i.splice(C,1)
    }
  },h=WS(),p=VS(),d=[],m=[];
  for(let k=0;
  k<Bi.poolGulls;
  k++){
    let C=XS(f,h,u,k);
    d.push(C),s.add(C.rig.group)
  }
  for(let k=0;
  k<Bi.poolHounds;
  k++){
    let C=jS(f,p,u,k);
    m.push(C),s.add(C.rig.group)
  }
  function makeWaspRig(){
  let n=N5,e=new Oh,t=new Oh,i=(l,c,u,f,h)=>{e.bone(l,c,u,f,h),t.bone(l,c,u,f,h)};
  i("root",null,0,0,0),i("body","root",0,0,0);
  for(let l=0;l<4;l++)i("rotor"+l,"body",n.rotors[l][0]*.88,n.rotors[l][1]+.01,n.rotors[l][2]*.88);
  i("gimbalYaw","body",0,-.04,.22),i("ball","gimbalYaw",0,-.02,0),i("lamp","ball",0,0,.02),i("gun","body",0,-.06,-.04),i("strobeG","body",0,0,0),i("strobeR","body",0,0,0),i("strobeW","body",0,0,0);
  let s=(l,c,u,f,h)=>e.add(l,c,u,f,h);
  // Sleek matte-charcoal & hazard-orange loitering munition fuselage
  s("shell","body",Xe(Tt(.16,.072,.44,.022),0,.02,-.01),oc);
  s("shell","body",Xe(Tt(.11,.058,.24,.018),0,.016,.24,.09,0,0),oc);
  s("shell","body",Xe(Tt(.072,.042,.12,.012),0,.008,.36,.18,0,0),Hs);
  s("shell","body",Xe(Tt(.135,.018,.26,.006),0,.06,-.02),Hs);
  s("shell","body",Xe(Tt(.045,.012,.22,.004),0,.072,-.04),V1);
  for(let l of[-.05,.05])for(let c of[-.12,.08])s("metal","body",jy(l,.072,c),Bn);
  // Sharp recessed crimson hunter visor slit
  s("metal","body",Xe(Tt(.115,.036,.03,.006),0,.014,.335),k0);
  s("lens","body",Xe(Tt(.094,.016,.008,.002),0,.014,.354),[1,1,1],!1);
  // Swept forward-angled blade wings + vertical V-tail stabilizers
  for(let l of[1,-1]){
    s("shell","body",Xe(Tt(.24,.018,.13,.005),l*.18,.01,-.03,0,-l*.36,-l*.16),oc);
    s("shell","body",Xe(Tt(.075,.02,.125,.004),l*.28,-.008,.012,0,-l*.36,-l*.16),Hs);
    s("shell","body",Xe(Tt(.035,.021,.11,.003),l*.23,.002,-.01,0,-l*.36,-l*.16),V1);
    s("metal","body",Xe(Tt(.014,.095,.12,.004),l*.09,.06,-.2,-.28,l*.14,l*.34),oc);
    s("shell","body",Xe(Tt(.016,.024,.105,.003),l*.105,.095,-.21,-.28,l*.14,l*.34),Hs);
    // Protective belly roll-cage rails around warhead
    s("metal","body",bn([[l*.075,-.025,.14],[l*.115,-.115,.1],[l*.115,-.125,-.08],[l*.075,-.03,-.16]],.008,6),Bn);
  }
  // Underslung semi-recessed high-explosive warhead collar & radiator ring
  s("metal","body",Xe(Ms(.082,.095,.05,14),0,-.035,.02),k0);
  s("metal","body",Xe(new jn(.092,.012,6,18),0,-.055,.02,al,0,0),Os);
  s("metal","body",Xe(Tt(.11,.05,.1,.01),0,.008,-.26),k0);
  for(let c=0;c<4;c++)s("metal","body",Xe(Tt(.09,.006,.02,.001),0,-.008+c*.013,-.315),Bn);
  // Compact blackened carbon-shroud quad rotors
  for(let l=0;l<4;l++){
    let[cx,cy,cz]=n.rotors[l];cx*=.88;cy+=.01;cz*=.88;
    let h0=Math.sign(cx),p0=Math.sign(cz);
    s("metal","body",Vh([h0*.065,.01,p0*.09],[cx,cy-.035,cz],.015,.012,8),k0);
    s("shell","body",Xe(Tt(.05,.03,.05,.008),h0*.08,.01,p0*.11,0,h0*p0*.74,0),oc);
    s("metal","body",Xe(Ms(.032,.026,.058,10),cx,cy-.035,cz),k0);
    s("shell","body",Xe(new jn(.155,.014,6,22),cx,cy+.005,cz,al,0,0),oc);
    s("shell","body",Xe(new jn(.158,.006,6,22),cx,cy+.02,cz,al,0,0),Hs);
    for(let m0=0;m0<3;m0++){let a0=m0*2.094+l;s("metal","body",Xe(Tt(.12,.006,.014,.002),cx+Math.cos(a0)*.08,cy-.018,cz-Math.sin(a0)*.08,0,a0,0),k0);}
    s("metal","rotor"+l,Xe(Ms(.016,.018,.026,8),0,-.002,0),Bn);
    s("metal","rotor"+l,Xe(Tt(.135,.0035,.024,.001),.072,.006,0,.22,0,0),oc);
    s("metal","rotor"+l,Xe(Tt(.135,.0035,.024,.001),-.072,.006,0,-.22,0,0),oc);
    s("shell","rotor"+l,Xe(Tt(.022,.004,.025,.001),.132,.006,0,.22,0,0),Hs);
    s("shell","rotor"+l,Xe(Tt(.022,.004,.025,.001),-.132,.006,0,-.22,0,0),Hs);
    let dc=new Vc(.025,.142,20,1);dc.rotateX(-al);t.add("disc","body",Xe(dc,cx,cy+.006,cz),[1,1,1],!1);
  }
  s("glow","strobeR",Xe(ua(.013,8,6),.29,.03,.26),[14,.6,.2],!1);
  s("glow","strobeR",Xe(ua(.013,8,6),-.29,.03,.26),[14,.6,.2],!1);
  s("glow","strobeG",Xe(ua(.011,8,6),.29,.03,-.26),[12,3,.2],!1);
  s("glow","strobeW",Xe(ua(.012,8,6),0,.03,-.315),[14,1.2,.2],!1);
  let r=e.build(["shell","metal","glow","lens"]),a=t.build(["disc"]);
  r.extra=a;return r;
}

/* Shared CNC Polyhedral Armor Extruder, Lathe Builder & Volumetric Fresnel Searchlight Cone */
function extArmor(pts,depth,bev=.012,rad=0,holes=null,axis="x"){
  let cl=rad>0?EE(b0(pts,rad,2)):EE(pts),sh=new Qi();
  sh.moveTo(cl[0][0],cl[0][1]);for(let i=1;i<cl.length;i++)sh.lineTo(cl[i][0],cl[i][1]);sh.closePath();
  if(holes)for(let hp0 of holes){let hp=EE(hp0),p=new xr();p.moveTo(hp[0][0],hp[0][1]);for(let i=1;i<hp.length;i++)p.lineTo(hp[i][0],hp[i][1]);p.closePath();sh.holes.push(p);}
  let g0=new vr(sh,{depth,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev*.84,bevelSegments:2,curveSegments:5});
  g0.translate(0,0,-depth/2);
  if(axis==="x")g0.rotateY(-Math.PI/2);
  else if(axis==="y")g0.rotateX(Math.PI/2);
  g0.computeVertexNormals();
  return g0;
}
function latheArmor(prof,segs=18,axis="y"){
  let g0=new yr(prof.map(p=>new We(p[0],p[1])),segs);
  if(axis==="z")g0.rotateX(Math.PI/2);
  else if(axis==="x")g0.rotateZ(-Math.PI/2);
  g0.computeVertexNormals();
  return g0;
}
function mkSpotCone(rad,len,colRGB=[.65,.86,1],gain=.22){
  let cg=new El(rad,len,20,4,!0);cg.translate(0,-len/2,0);cg.rotateX(-al);
  let cm=new vn({
    uniforms:{uColor:{value:new Qe(colRGB[0],colRGB[1],colRGB[2])},uGain:{value:gain}},
    vertexShader:`
      varying float vT; varying vec3 vN; varying vec3 vV;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalMatrix * normal; vV = -mv.xyz; vT = 1.0 - uv.y;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader:`
      uniform vec3 uColor; uniform float uGain;
      varying float vT; varying vec3 vN; varying vec3 vV;
      void main(){
        float f = abs(dot(normalize(vN), normalize(vV)));
        f = f * f * (3.0 - 2.0 * f);
        float t = clamp(vT, 0.0, 1.0);
        float k = pow(1.0 - t, 1.75) * (0.32 + 0.68 * smoothstep(0.0, 0.07, t));
        gl_FragColor = vec4(uColor * (uGain * f * k), 1.0);
      }`,
    transparent:!0,blending:wr,depthWrite:!1,side:ln,fog:!1
  });
  let mesh=new ht(cg,cm);mesh.castShadow=!1;mesh.receiveShadow=!1;mesh.renderOrder=5;mesh.frustumCulled=!1;
  return {mesh,mat:cm};
}

function makeWardenRig(){
  let n=Ky,e=new Oh;
  e.bone("root",null,0,0,0);e.bone("body","root",0,n.stand,0);
  e.bone("neck","body",0,.06,.49);e.bone("head","neck",0,.12,.11);
  e.bone("turret","body",0,.2,.05);e.bone("gun","turret",0,.1,.02);
  e.bone("antenna","body",-.14,.2,-.48);e.bone("beacon","body",.14,.25,-.46);
  for(let i=0;i<4;i++){let s0=n.legs[i],o0=n.side[i];e.bone("abd"+s0,"body",o0*n.hipX,n.hipY,n.fore[i]*n.hipZ);e.bone("thigh"+s0,"abd"+s0,o0*n.l0,0,0);e.bone("shin"+s0,"thigh"+s0,0,-n.L1,0);}
  let t=(i,s0,o0,r0,a0)=>e.add(i,s0,o0,r0,a0);
  // High-contrast Maritime Naval Slate + Light Tactical Grey ERA + Hazard Orange (no more pitch-black muddiness!)
  let wHull=[.54,.60,.68],wPlate=[1.02,1.05,1.09],wDark=[.16,.18,.21];

  // Sculpted polyhedral chassis core + belly mine-deflector skid plate + mid-hull turbine intake
  t("metal","body",Xe(Tt(.35,.23,1.06,.024),0,-.01,0),k0);
  t("metal","body",Xe(extArmor([[-.46,-.11],[.48,-.11],[.54,-.06],[-.50,-.06]],.31,.010,.008),0,-.045,0),Os);
  t("shell","body",Xe(extArmor([[.10,.10],[.49,.08],[.54,.01],[.44,.16],[.12,.165]],.45,.014,.008),0,0,0),wPlate);
  t("shell","body",Xe(extArmor([[-.24,.10],[.10,.10],[.08,.162],[-.22,.158]],.46,.014,.008),0,0,0),wHull);
  t("shell","body",Xe(Tt(.16,.068,.36,.010),0,.148,-.05),Hs);
  for(let g0=0;g0<6;g0++)t("metal","body",Xe(Tt(.28,.012,.022,.003),0,.156,.08-g0*.038),k0);

  // Polyhedral Wedge Siege Dozer Blade + Staggered Sloped ERA Modules + Tow Shackles + Caged Searchlights
  let bladePts=[[.48,-.125],[.615,-.115],[.585,-.015],[.610,.065],[.515,.105],[.475,.02]];
  t("shell","body",Xe(extArmor(bladePts,.45,.014,.006),0,0,0),wHull);
  t("shell","body",Xe(Tt(.36,.075,.038,.008),0,.028,.592,.24,0,0),wPlate);
  for(let b0=-1;b0<=1;b0++){
    t("shell","body",Xe(Tt(.102,.068,.028,.006),b0*.115,.058,.582,.24,0,0),b0===0?Hs:wPlate);
  }
  for(let i=0;i<7;i++)t("shell","body",Xe(Tt(.052,.046,.028,.004),-.156+i*.052,-.108,.598,.18,0,0),i%2?wDark:V1);
  for(let i of[-.145,.145]){
    t("metal","body",Xe(latheArmor([[0,0],[.032,0],[.032,.018],[.026,.024],[.020,.024]],14,"z"),i,.018,.582),k0);
    t("metal","body",Xe(new jn(.030,.0045,6,14),i,.018,.604,0,0,0),Bn);
    t("glow","body",Xe(ki(.019,.019,.005,12),i,.018,.606),[12,3.8,.65],!1);
    t("metal","body",Xe(new jn(.022,.006,6,10),i*.95,-.098,.605,al,0,0),Bn);
  }

  // Faceted Multi-Tier Side Skirts + Composite ERA Bricks + Brass Hydraulic Accumulators + Roll Cages
  let skirtPts=[[-.32,-.05],[.36,-.05],[.42,.05],[.28,.125],[-.26,.12]];
  for(let i of[1,-1]){
    t("shell","body",Xe(extArmor(skirtPts,.068,.012,.008),i*.218,-.005,-.02,0,0,-i*.11),wHull);
    t("shell","body",Xe(extArmor([[.08,-.01],[.34,-.01],[.38,.085],[.10,.09]],.074,.010,.006),i*.222,.01,.02,0,0,-i*.11),wPlate);
    t("shell","body",Xe(Tt(.072,.042,.54,.008),i*.218,-.082,-.02),Hs);
    for(let er=0;er<3;er++){
      t("shell","body",Xe(Tt(.028,.068,.112,.007),i*.262,.046,-.18+er*.135,0,0,-i*.11),er===1?Hs:wPlate);
    }
    t("metal","body",Xe(ki(.026,.026,.22,12),i*.254,-.052,.16),Bn);
    t("metal","body",Xe(ki(.029,.029,.028,12),i*.254,-.052,.275),OD);
    t("metal","body",Xe(ki(.029,.029,.028,12),i*.254,-.052,.045),OD);
    t("metal","body",bn([[i*.19,.162,-.38],[i*.258,.168,-.28],[i*.258,.168,.38],[i*.19,.162,.46]],.014,6),Bn);
    t("metal","body",bn([[i*.24,-.04,.04],[i*.265,-.085,-.14],[i*.21,-.06,-.32]],.011,6),rl);
    for(let s0 of[-.22,.02,.26])t("metal","body",Xe(Ms(.01,.01,.06,6),i*.22,.152,s0),Bn);
    for(let s0=0;s0<5;s0++)t("metal","body",Xe(Tt(.012,.014,.11,.002),i*.258,-.035+s0*.026,-.16),k0);
    for(let s0 of[-.03,.085])for(let o0 of[-.24,.02,.16,.3])t("metal","body",OS(i*.264,s0,o0),Bn);
  }

  // Rear Dorsal Exposed Reactor Cage + Lathe Cooling Collar + Rear Louvered Bumper
  t("metal","body",Xe(Tt(.38,.048,.34,.01),0,.135,-.32),Os);
  t("metal","body",Xe(latheArmor([[.105,0],[.158,0],[.165,.022],[.152,.045],[.112,.045]],22,"y"),0,.145,-.30),Bn);
  t("metal","body",Xe(new jn(.154,.018,8,22),0,.225,-.30,al,0,0),Bn);
  for(let a0=0;a0<8;a0++){
    let ang=a0*Math.PI/4;
    t("metal","body",Xe(Tt(.016,.12,.056,.003),Math.cos(ang)*.156,.225,-.30+Math.sin(ang)*.156,0,-ang,0),a0%2?k0:Os);
  }
  for(let i of[-1,1]){
    t("metal","body",bn([[i*.16,.15,-.18],[i*.188,.355,-.24],[i*.188,.355,-.38],[i*.16,.15,-.46]],.014,6),Bn);
    t("metal","body",Xe(Ms(.019,.024,.16,10),i*.148,.23,-.44,-.18,0,0),OD);
  }
  t("shell","body",Xe(extArmor([[-.565,-.085],[-.50,-.085],[-.48,.085],[-.545,.085]],.37,.014,.008),0,0,0),wHull);
  for(let ri=0;ri<4;ri++)t("metal","body",Xe(Tt(.24,.014,.025,.003),0,-.055+ri*.022,-.568),k0);
  t("glow","body",Xe(Tt(.21,.018,.006,.002),0,.038,-.572),[12,1.2,.2],!1);

  // Corrugated Lathe Neck Bellows + Faceted Armored Riot-Visor Head
  t("metal","neck",Vh([0,-.02,-.02],[0,.11,.1],.056,.048,10),k0);
  for(let bi=0;bi<4;bi++){
    let s=.18+bi*.24;
    t("shell","neck",Vh([0,-.02+.13*s-.008,-.02+.12*s-.007],[0,-.02+.13*s+.008,-.02+.12*s+.007],.066,.066,12),rl);
  }
  for(let sd of[-1,1])t("metal","neck",Vh([sd*.058,0,.01],[sd*.058,.10,.09],.015,.015,8),HD);
  let headPts=[[-.14,-.065],[.135,-.065],[.16,.005],[.125,.082],[-.11,.085],[-.15,.02]];
  t("shell","head",Xe(extArmor(headPts,.25,.022,.010),0,.008,0),wPlate);
  t("shell","head",Xe(Tt(.275,.034,.11,.009),0,.072,.118,.14,0,0),wHull);
  t("shell","head",Xe(Tt(.225,.088,.042,.012),0,.002,.138),wDark);
  t("lens","head",Xe(Tt(.19,.034,.01,.003),0,.01,.161),[1,1,1],!1);
  t("shell","head",Xe(Tt(.12,.024,.24,.006),0,.092,-.01),Hs);
  for(let i of[-1,1]){
    t("shell","head",Xe(Tt(.046,.074,.16,.008),i*.142,.01,-.015),wHull);
    t("metal","head",Xe(latheArmor([[0,0],[.025,0],[.025,.022],[.018,.028]],12,"z"),i*.090,-.032,.138),Bn);
    t("glow","head",Xe(ki(.010,.010,.005,8),i*.090,-.032,.166),[14,2.8,.4],!1);
  }

  // Faceted Anti-Air Style Twin Autocannon Turret + Stepped Lathe Barrels + Slotted Cooling Shrouds
  t("metal","turret",Xe(latheArmor([[0,0],[.178,0],[.172,.028],[.155,.058],[0,.058]],22,"y"),0,-.01,0),k0);
  t("metal","turret",Xe(new jn(.168,.012,6,22),0,.018,0,al,0,0),Bn);
  t("shell","turret",Xe(extArmor([[-.14,.025],[.14,.025],[.11,.068],[-.12,.068]],.29,.010,.006),0,0,0),wHull);
  for(let i of[1,-1]){
    t("shell","turret",Xe(extArmor([[-.115,.035],[.115,.035],[.085,.162],[-.095,.158]],.052,.010,.006),i*.132,0,.01,0,0,-i*.08),wPlate);
    t("shell","turret",Xe(Tt(.054,.024,.185,.005),i*.136,.158,.005,0,0,-i*.08),Hs);
    for(let sm=0;sm<3;sm++){
      t("metal","turret",Xe(ki(.016,.018,.078,8),i*.172,.102+sm*.018,.06-sm*.032,-.38,i*.45,0),Os);
    }
  }
  t("shell","gun",Xe(extArmor([[-.15,-.055],[.13,-.055],[.15,.055],[.09,.072],[-.14,.068]],.215,.014,.008),0,0,-.01),wHull);
  t("shell","gun",Xe(Tt(.22,.026,.25,.006),0,-.038,-.02),Hs);
  for(let i of[-1,1]){
    t("metal","gun",Xe(ki(.038,.038,.17,12),i*.068,.008,.17),k0);
    for(let k1=0;k1<6;k1++)t("metal","gun",Xe(ki(.044,.044,.009,12),i*.068,.008,.102+k1*.025),Os);
    t("metal","gun",Xe(ki(.011,.011,.24,8),i*.068,.044,.21),Bn);
    // Lathe stepped heavy autocannon barrel + twin-chamber brake
    t("metal","gun",Xe(latheArmor([[.028,0],[.028,.16],[.024,.17],[.024,.36],[.041,.365],[.041,.44],[.034,.45],[.018,.45]],14,"z"),i*.068,.008,.12),Os);
    t("shell","gun",Xe(Tt(.066,.022,.048,.004),i*.068,.008,.525),Hs);
    t("metal","gun",Xe(Uo(.074,.074,.085,14),i*.138,-.012,-.055),k0);
    t("metal","gun",Xe(Uo(.030,.030,.092,10),i*.138,-.012,-.055),OD);
    t("metal","gun",bn([[i*.128,.012,-.02],[i*.108,.042,.02],[i*.068,.022,.04]],.016,6),OD);
  }
  t("glow","gun",Xe(ki(.016,.016,.005,8),0,.074,.095),[14,1.6,.22],!1);

  // Beacon & heavy comms mast
  t("metal","body",Xe(Ms(.026,.034,.065,10),.14,.2,-.46),k0);
  t("glow","beacon",Xe(ua(.027,10,6,1,1.25,1),0,.016,0),[16,2.2,.3],!1);
  t("metal","antenna",Xe(Ms(.016,.020,.065,8),0,.03,0),k0);
  t("metal","antenna",Xe(Ms(.0045,.0075,.72,6),0,.41,0),k0);
  t("shell","antenna",Xe(ua(.015,6,4),0,.77,0),Hs);

  // Heavy Faceted Hydraulic Quadruped Legs + 5-Bolt Hub + Dual Pistons + 3-Claw Siege Feet
  let thighArmorPts=[[-.072,-.02],[.078,-.02],[.084,-.18],[.056,-n.L1+.035],[-.058,-n.L1+.045],[-.078,-.20]];
  for(let i=0;i<4;i++){
    let s0=n.legs[i],o0=n.side[i],r0="abd"+s0,a0="thigh"+s0,l0="shin"+s0;
    t("metal",r0,Xe(ki(.082,.082,.195,14),-o0*.02,0,0),k0);
    t("shell",r0,Xe(extArmor([[-.098,.03],[.098,.03],[.082,.096],[-.082,.096]],.152,.012,.006),0,0,0),wHull);
    t("shell",r0,Xe(Tt(.156,.018,.175,.004),0,.098,0),V1);
    t("shell",a0,Xe(Uo(.10,.10,.094,18),0,0,0),wPlate);
    t("shell",a0,Xe(Uo(.104,.104,.022,18),o0*.015,0,0),Hs);
    t("metal",a0,Xe(Uo(.062,.062,.108,12),0,0,0),k0);
    for(let bo=0;bo<5;bo++){let u0=bo*1.2566;t("metal",a0,OS(o0*.054,Math.cos(u0)*.076,Math.sin(u0)*.076),Bn);}
    t("shell",a0,Xe(extArmor(thighArmorPts,.096,.016,.010),0,0,.008),wPlate);
    t("shell",a0,Xe(Tt(.10,.058,.152,.010),0,-.145,.008),Hs);
    t("metal",a0,Vh([0,-.06,-.10],[0,-n.L1*.62,-.096],.030,.030,10),Bn);
    t("metal",a0,Vh([0,-n.L1*.62,-.096],[0,-n.L1+.025,-.072],.015,.015,8),HD);
    t("metal",a0,bn([[o0*.052,-.07,.02],[o0*.068,-n.L1*.5,.045],[o0*.052,-n.L1+.04,.02]],.009,6),rl);
    t("metal",a0,Xe(Uo(.070,.070,.114,14),0,-n.L1,0),k0);
    t("shell",a0,Xe(extArmor([[.01,-n.L1-.045],[.092,-n.L1-.035],[.096,-n.L1+.045],[.015,-n.L1+.052]],.104,.012,.008),0,0,0),wHull);
    t("metal",l0,Xe(Ms(.045,.034,n.L2-.08,10),0,-(n.L2-.08)/2-.01,0),k0);
    t("metal",l0,Vh([0,-.05,-.064],[0,-n.L2+.10,-.056],.016,.016,8),HD);
    t("metal",l0,Vh([0,-.07,.052],[0,-n.L2+.11,.046],.012,.012,8),Bn);
    t("shell",l0,Xe(extArmor([[.005,-.04],[.068,-.05],[.062,-.285],[.005,-.295]],.088,.012,.006),0,0,0),wPlate);
    t("shell",l0,Xe(Tt(.090,.028,.074,.006),0,-.235,.034),V1);
    t("metal",l0,Xe(Ms(.040,.048,.044,10),0,-n.L2+.085,0),Bn);
    t("shell",l0,Xe(extArmor([[-.085,-n.L2+.008],[.095,-n.L2+.008],[.078,-n.L2+.075],[-.072,-n.L2+.075]],.146,.014,.008),0,0,0),wDark);
    t("metal",l0,Xe(Tt(.052,.042,.092,.01),-.046,-n.L2+.022,.098),k0);
    t("metal",l0,Xe(Tt(.052,.042,.092,.01),.046,-n.L2+.022,.098),k0);
    t("metal",l0,Xe(Tt(.074,.042,.080,.01),0,-n.L2+.022,-.090),k0);
  }
  return e.build(["shell","metal","glow","lens"]);
}

let waspRig=makeWaspRig(),wardenRig=makeWardenRig(),ws=[],wd=[];
function makeWasp(idx,preview){
  let d=XS(f,waspRig,u,50+idx),s=n,o=preview?()=>.5:e;
  d.type="wasp";
  d.rig.group.scale.setScalar(.86);
  let coreMat=new An({
      color:new Qe(7.5,3.8,.65)
    });
    try{
      let wl=s.mats.label("W-0"+(idx+1),{
        color:"black",font:"stencil",distress:.38
      }),wu=.12,wf=Math.min(.048,wu/(wl.aspect||3)),wg=new w0(wu,wf);
      wg.rotateX(-Math.PI/2);
      wg.rotateY(Math.PI);
      let wm=new ht(wg,wl.material);
      wm.position.set(0,.102,-.06);
      wm.castShadow=!1;
      wm.receiveShadow=!0;
      d.rig.bones.body.add(wm)
    }catch{}
  let coreMesh=new ht(ua(.076,16,12,1,.82,1.15),coreMat);
  coreMesh.position.set(0,-.062,.02);
  coreMesh.castShadow=!1;
  d.rig.bones.body.add(coreMesh);
  let baseAct=d._activate,baseDeact=d._deactivate,baseDmg=d.damage,baseUpd=d._update,waspTmpV=new K,waspDirV=new K;
  d.arming=!1;d.armT=0;d.weaveP=o()*6.28;d.detonated=!1;
  d._activate=function(pos,opts={}){
    baseAct.call(d,pos,opts);
    d.type="wasp";
    d.hp=Bi.wasp.hp;
    d.arming=!1;d.armT=0;d.detonated=!1;d.weaveP=o()*6.28;
    d.mode=opts.state==="alert"?"engage":"patrol";
    coreMat.color.setRGB(7.5,3.8,.65);
    coreMesh.scale.setScalar(1);
  };
  d._deactivate=function(){
    d.arming=!1;d.detonated=!1;
    baseDeact.call(d);
  };
  function blast(fromWho,dmgVal,sz){
    if(d.detonated)return;
    d.detonated=!0;
    let p0=d.pos.clone();
    try{s.fx&&s.fx.explosion&&s.fx.explosion(p0,sz)}catch{}
    try{s.combat&&s.combat.explode&&s.combat.explode(p0,Bi.wasp.explodeRadius,dmgVal,fromWho)}catch{}
    try{s.events.emit("explosion",{pos:p0,size:sz})}catch{}
  }
  d.damage=function(amt,pt,dir,part){
    if(!d.alive)return!1;
    let wasAlive=d.alive;
    let killed=baseDmg.call(d,amt,pt,dir,part);
    if(wasAlive&&!d.alive){
      blast("player",Bi.wasp.chainDamage,1.35);
      d.dieT=0;
    }
    return killed;
  };
  d._raycast=function(ro,rd,maxD,out){
    let hit=!1;
    if(KS(ro,rd,d.pos,.24,maxD,out)){out.part="weak";out.enemy=d;hit=!0;}
    if(KS(ro,rd,d.pos,.48,maxD,out)){if(!hit){out.part="body";out.enemy=d;hit=!0;}}
    return hit;
  };
  d._update=function(dt){
    if(!d.active)return;
    if(!d.alive){baseUpd.call(d,dt);return;}
    f.think(d,dt,.25);
    d.weaveP+=dt*5.5;
    let pl=f.targetFor(d),cfg=Bi.wasp;
    for(let r=0;r<4;r++){let rb=d.rig.bones["rotor"+r];rb&&(rb.rotation.y+=dt*(r%2?46:-46))}
    if(!d.passive&&pl&&pl.alive!==!1&&(d.mode==="engage"||d.mode==="investigate"||d.mode==="search")){
      let tx=pl.pos.x,ty=pl.pos.y+1.45,tz=pl.pos.z;
      let dx=tx-d.pos.x,dy=ty-d.pos.y,dz=tz-d.pos.z;
      let dist=Math.hypot(dx,dy,dz)||.001;
      if(!d.arming&&dist<=cfg.armDist){
        d.arming=!0;d.armT=cfg.fuse;
        s.events.emit("enemy:telegraph",{enemy:d,type:"wasp",time:cfg.fuse,pos:d.pos});
      }
      if(d.arming){
        d.armT-=dt;
        let pulse=.8+.6*Math.sin(d.weaveP*6);
        coreMat.color.setRGB(13.5*pulse,1.25*pulse,.35);
        coreMesh.scale.setScalar(1+.35*(1-Math.max(0,d.armT/cfg.fuse)));
        waspTmpV.set(dx/dist*2.5,dy/dist*2.5,dz/dist*2.5);
        d.vel.lerp(waspTmpV,Math.min(1,dt*8));
        d.pos.addScaledVector(d.vel,dt);
        if(d.armT<=0){
          d.alive=!1;
          f.releaseToken(d);
          blast("enemy",cfg.explodeDamage,1.55);
          s.events.emit("enemy:killed",{enemy:d,pos:d.pos,type:"wasp"});
          f.retire(d);
          return;
        }
      }else{
        let nx=dx/dist,ny=dy/dist,nz=dz/dist;
        let sx=-nz,sz2=nx;
        let wv=Math.sin(d.weaveP)*Math.min(3.2,dist*.35);
        let desX=nx*cfg.speed+sx*wv,desY=ny*cfg.speed+Math.cos(d.weaveP*.8)*.9,desZ=nz*cfg.speed+sz2*wv;
        d.vel.x+=(desX-d.vel.x)*Math.min(1,dt*4.5);
        d.vel.y+=(desY-d.vel.y)*Math.min(1,dt*4.5);
        d.vel.z+=(desZ-d.vel.z)*Math.min(1,dt*4.5);
        let step=d.vel.length()*dt;
        if(step>.001){
          waspDirV.copy(d.vel).divideScalar(d.vel.length());
          let hitW=s.physics.raycast(d.pos,waspDirV,step+.45);
          if(hitW){d.vel.addScaledVector(hitW.normal,6);d.pos.addScaledVector(hitW.normal,.2);}
          else d.pos.addScaledVector(d.vel,dt);
        }
        let gH=s.physics.groundHeight(d.pos.x,d.pos.z,d.pos.y+2);
        if(d.pos.y<gH+1.1)d.pos.y=gH+1.1;
        d.yaw=Math.atan2(dx,dz);
        d.pitch=Math.min(.45,Math.max(-.45,d.vel.length()*.03));
        d.roll=-wv*.08;
        let pulse=.75+.35*Math.sin(d.weaveP*2.2);
        coreMat.color.setRGB(11.5*pulse,1.9*pulse,.4);
      }
      d.rig.group.rotation.set(d.pitch,d.yaw,d.roll);
      d.sensor.copy(d.pos);
      d.fwd.set(Math.sin(d.yaw),0,Math.cos(d.yaw));
      d.muzzle.copy(d.pos);
      d.lens.color.setRGB(13,1.2,.35);
    }else{
      baseUpd.call(d,dt);
      coreMat.color.setRGB(7.5,3.8,.65);
    }
  };
  if(preview)Object.assign(preview,{coreMesh,coreMat});
  return d;
}

function makeWarden(idx,preview){
  let g=jS(f,wardenRig,u,20+idx);
  g.type="warden";
  g.isBoss=!1;
  g.rig.group.scale.setScalar(1.34);
  if(g.rig.bones&&g.rig.bones.body&&g.rig.bones.body.children[0])g.rig.bones.body.children[0].visible=!1;
  let coreMat=new An({color:new Qe(7.8,3.9,.65)});
  let laserMat=new An({color:new Qe(16,1.2,.25),transparent:!0,opacity:.65,depthWrite:!1});
  let laserGeo=new io(.007,.007,1,6,1);laserGeo.rotateX(Math.PI/2);laserGeo.translate(0,0,.5);
  let laserMesh=new ht(laserGeo,laserMat);
  laserMesh.position.set(0,.055,.32);laserMesh.visible=!1;laserMesh.castShadow=!1;
  if(g.rig.bones&&g.rig.bones.gun)g.rig.bones.gun.add(laserMesh);

  /* Independent Rotating CITV Panoramic Commander Sight on Turret */
  let citvGrp=new At;citvGrp.position.set(-.092,.168,-.035);
  if(g.rig.bones&&g.rig.bones.turret){
    let cBase=new ht(Ms(.042,.048,.045,14),u.metal);cBase.castShadow=!0;
    let cHead=new ht(Tt(.082,.058,.082,.012),u.shell);cHead.position.y=.042;cHead.castShadow=!0;
    let cLens=new ht(Tt(.048,.020,.008,.002),coreMat);cLens.position.set(0,.044,.042);
    citvGrp.add(cBase,cHead,cLens);
    g.rig.bones.turret.add(citvGrp);
  }

  /* Dual Volumetric Fresnel Searchlight Cones from Front Headlights */
  let spotL=mkSpotCone(.42,4.8,[.58,.84,1],.20),spotR=mkSpotCone(.42,4.8,[.58,.84,1],.20);
  spotL.mesh.position.set(-.145,.018,.61);spotR.mesh.position.set(.145,.018,.61);
  if(g.rig.bones&&g.rig.bones.body)g.rig.bones.body.add(spotL.mesh,spotR.mesh);

  try{
    let dl=n.mats.label("WD-0"+(idx+1),{color:"black",font:"stencil",distress:.34}),du=.22,df=Math.min(.08,du/(dl.aspect||3));
    let dg=new w0(du,df);dg.rotateX(-Math.PI/2);dg.rotateY(Math.PI);dg.translate(0,.167,.28);
    let sL=new w0(.19,.068);sL.rotateY(-Math.PI/2);sL.rotateZ(.11);sL.translate(-.261,.048,.22);
    let sR=new w0(.19,.068);sR.rotateY(Math.PI/2);sR.rotateZ(-.11);sR.translate(.261,.048,.22);
    let dm=new ht(f.mergeSimple([dg,sL,sR]),dl.material);dm.castShadow=!1;dm.receiveShadow=!0;
    g.rig.bones.body.add(dm);
  }catch{}
  let coreMesh=new ht(Ms(.095,.105,.16,16),coreMat);
  coreMesh.position.set(0,.225,-.3);coreMesh.castShadow=!1;
  g.rig.bones.body.add(coreMesh);
  let haloMat=new An({color:new Qe(10,2.2,.35),transparent:!0,opacity:.78});
  let haloRing=new ht(new jn(.138,.012,8,22),haloMat);
  haloRing.position.set(0,.232,-.3);haloRing.rotation.x=Math.PI/2;
  let innerRing=new ht(new jn(.108,.008,6,18),haloMat);
  innerRing.position.set(0,.262,-.3);innerRing.rotation.x=Math.PI/2;
  g.rig.bones.body.add(haloRing,innerRing);
  let baseAct=g._activate,baseDeact=g._deactivate,baseUpd=g._update,coreWorld=new K,wdPA=new K,wdPB=new K;
  g._activate=function(pos,opts={}){
    let prevC0=c0;c0=Bi.warden;
    try{baseAct.call(g,pos,opts);}finally{c0=prevC0;}
    g.type="warden";
    g.isBoss=!!opts.boss;
    g.hp=opts.hp||Bi.warden.hp;
    g.maxHp=g.hp;
    laserMesh.visible=!1;
    spotL.mesh.visible=spotR.mesh.visible=!0;
    coreMat.color.setRGB(7.8,3.9,.65);
  };
  g._deactivate=function(){
    laserMesh.visible=!1;
    spotL.mesh.visible=spotR.mesh.visible=!1;
    baseDeact.call(g);
  };
  g._raycast=function(ro,rd,maxD,out){
    let hit=!1;
    if(KS(ro,rd,g.headPos,.26,maxD,out)){out.part="weak";out.enemy=g;hit=!0;}
    let N=Math.cos(g.yaw),Z=Math.sin(g.yaw);
    coreWorld.set(g.pos.x-Z*.38,g.pos.y+1.24,g.pos.z-N*.38);
    if(KS(ro,rd,coreWorld,.28,maxD,out)){out.part="weak";out.enemy=g;hit=!0;}
    let Q=g.pos.y+.88;
    wdPA.set(g.pos.x-Z*.66,Q,g.pos.z-N*.66);wdPB.set(g.pos.x+Z*.68,Q,g.pos.z+N*.68);
    if(ZS(ro,rd,wdPA,wdPB,.44,maxD,out)){if(!hit){out.part="body";out.enemy=g;hit=!0;}}
    return hit;
  };
  g._update=function(dt){
    let prevC0=c0;c0=Bi.warden;
    try{baseUpd.call(g,dt);}finally{c0=prevC0;}
    if(g.alive){
      let p0=.8+.3*Math.sin(f.t*6+(g.hp<g.maxHp*.4?f.t*8:0));
      let hot=g.mode==="engage"||g.hp<g.maxHp*.4;
      coreMat.color.setRGB((hot?13.2:7.8)*p0,(hot?1.35:3.9)*p0,.45);
      haloRing.rotation.z+=dt*(hot?3.8:1.2);
      innerRing.rotation.z-=dt*(hot?5.2:1.8);
      haloMat.color.setRGB((hot?14:8)*p0,(hot?1.6:3.2)*p0,.35);
      citvGrp.rotation.y=hot?Math.sin(f.t*3.2+idx)*.45:(f.t*1.6+idx)%(Math.PI*2);
      if(hot){
        spotL.mat.uniforms.uColor.value.setRGB(1.55,.28,.08);
        spotR.mat.uniforms.uColor.value.setRGB(1.55,.28,.08);
        spotL.mat.uniforms.uGain.value=spotR.mat.uniforms.uGain.value=.26;
      }else{
        spotL.mat.uniforms.uColor.value.setRGB(.58,.84,1);
        spotR.mat.uniforms.uColor.value.setRGB(.58,.84,1);
        spotL.mat.uniforms.uGain.value=spotR.mat.uniforms.uGain.value=.19;
      }
      let showLaser=g.mode==="engage"&&g.los&&(g.es==="aim"||g.es==="tele"||g.es==="burst");
      laserMesh.visible=showLaser;
      if(showLaser&&n.player){
        let dist=Math.min(34,g.pos.distanceTo(n.player.pos));
        laserMesh.scale.set(g.es==="tele"||g.es==="burst"?1.6:.8,g.es==="tele"||g.es==="burst"?1.6:.8,Math.max(2,dist/1.34));
        laserMat.opacity=g.es==="tele"||g.es==="burst"?.9:.42;
      }
    }else{
      laserMesh.visible=!1;
      spotL.mesh.visible=spotR.mesh.visible=!1;
      coreMat.color.setRGB(.4,.1,.05);
      haloMat.color.setRGB(.2,.05,.02);
    }
  };
  if(preview){
    spotL.mesh.visible=spotR.mesh.visible=false;
    Object.assign(preview,{citvGrp,coreMat,haloRing,innerRing,haloMat});
  }
  return g;
}
for(let k=0;k<Bi.poolWasps;k++){let C=makeWasp(k);ws.push(C),s.add(C.rig.group)}
for(let k=0;k<Bi.poolWardens;k++){let C=makeWarden(k);wd.push(C),s.add(C.rig.group)}

let mc=[];
/* PaintGeo 2.0: Hemisphere Light + Vertical AO + Per-Triangle Convex Bevel Highlight & Crevice Darkening */
function paintGeo(geo,col,shade=!0){
  let g0=geo.index?geo.toNonIndexed():geo;
  g0.attributes.normal||g0.computeVertexNormals();
  let pos=g0.attributes.position.array,nrm=g0.attributes.normal.array,n0=pos.length/3,c0=new Float32Array(n0*3);
  if(!shade){
    for(let k=0;k<n0;k++){c0[k*3]=col[0];c0[k*3+1]=col[1];c0[k*3+2]=col[2];}
    g0.setAttribute("color",new nt(c0,3));return g0;
  }
  let minY=1e9,maxY=-1e9;
  for(let k=1;k<pos.length;k+=3){if(pos[k]<minY)minY=pos[k];if(pos[k]>maxY)maxY=pos[k];}
  let spanY=Math.max(.04,maxY-minY);
  for(let k=0;k<n0;k+=3){
    let cv=0,cc=0;
    for(let e0=0;e0<3;e0++){
      let a=(k+e0)*3,b=(k+(e0+1)%3)*3;
      let dx=pos[b]-pos[a],dy=pos[b+1]-pos[a+1],dz=pos[b+2]-pos[a+2];
      let d2=dx*dx+dy*dy+dz*dz;
      if(d2>1e-10){
        let cr=((nrm[b]-nrm[a])*dx+(nrm[b+1]-nrm[a+1])*dy+(nrm[b+2]-nrm[a+2])*dz)/Math.sqrt(d2);
        if(cr>cv)cv=cr;if(cr<cc)cc=cr;
      }
    }
    let edgeK=1+Math.min(.16,cv*.22)-Math.min(.28,-cc*.38);
    for(let v0=0;v0<3;v0++){
      let vi=k+v0,ny=nrm[vi*3+1],yh=(pos[vi*3+1]-minY)/spanY;
      let hemi=.62+.38*(ny*.5+.5);
      let vAO=.82+.18*Math.min(1,yh*1.35);
      let under=ny<-.45?.84:1;
      let d0=hemi*vAO*under*edgeK;
      c0[vi*3]=col[0]*d0;c0[vi*3+1]=col[1]*d0;c0[vi*3+2]=col[2]*d0;
    }
  }
  g0.setAttribute("color",new nt(c0,3));
  return g0;
}
function mergePart(list,mat){
  let clean=list.map(g0=>{
      for(let k of Object.keys(g0.attributes))k!=="position"&&k!=="normal"&&k!=="uv"&&k!=="color"&&g0.deleteAttribute(k);
      if(!g0.attributes.uv){
        let n0=g0.attributes.position.count;
        g0.setAttribute("uv",new nt(new Float32Array(n0*2),2));
      }
      return g0;
    });
  let mg=Tr(clean,!1);
  let m0=new ht(mg,mat);m0.castShadow=!0;m0.receiveShadow=!0;return m0;
}
let mechGeoCache={},turretGeoCache={};
function buildMechPart(defs,sh,mt,cache,key){
  let c=cache&&key?cache[key]:null;
  if(!c){
    let shL=[],mtL=[];
    let list=typeof defs==="function"?defs():defs;
    for(let[kind,geo,col]of list){let pg=paintGeo(geo,col);kind==="shell"?shL.push(pg):mtL.push(pg);}
    c={sh:shL.length?mergePart(shL,sh).geometry:null,mt:mtL.length?mergePart(mtL,mt).geometry:null};
    if(cache&&key)cache[key]=c;
  }
  let grp=new At;
  if(c.sh){let m=new ht(c.sh,sh);m.castShadow=!0;m.receiveShadow=!0;grp.add(m);}
  if(c.mt){let m=new ht(c.mt,mt);m.castShadow=!0;m.receiveShadow=!0;grp.add(m);}
  return grp;
}
const igKit=n.igKit||(n.igKit=igFoundry(ut));
function makeMech(idx){
  let s=n,o=e,model=igKit.guard();
  const {root,pelvis,torso,head,legL,legR,armL,foreL,armR,foreR,gun,mBrlL,mBrlR,muzzleNode,visorMat,coreMat,coreRing}=model;
  root.visible=false;root.name="IG-07 / "+(idx+1);
  const headSpot=mkSpotCone(.219,2.8,[.7,.86,1],.08);headSpot.mesh.position.set(.0,.01,.199);head.add(headSpot.mesh);
  let headW=new K,coreW=new K,pA=new K,pB=new K,aimDir=new K,tmpV=new K;
  const igArmor=[[model.panel,0,-.32,.044,0,.31,.044,.178],[armR,0,0,0,0,-.36,0,.176],[armL,0,0,0,0,-.36,0,.176],[foreR,-.03,-.109,.061,-.028,-.381,.12,.116]];
  for(let l of [legL,legR])igArmor.push([l.knee,0,0,0,0,-.54,-.02,.128]);

  let g={
    id:0,type:"mech",isBoss:!1,pos:root.position,alive:!1,active:!1,hp:240,maxHp:240,
    rig:{group:root,model},yaw:0,speed:0,stride:0,lastStepSign:0,strafeDir:1,strafeT:2,
    home:new K,lastKnown:new K,goal:new K,sensor:new K,fwd:new K(0,0,1),muzzle:new K,
    mode:"patrol",los:!1,seeT:0,noSeeT:0,senseT:0,exposure:0,modeT:0,passive:!1,hasToken:!1,
    path:null,wp:0,planT:0,atk:"idle",atkT:0,cool:1.2,shots:0,recoil:0,recL:0,recR:0,altShot:0,staggerP:0,staggerR:0,walkAmp:0,diePose:null,
    dieT:0,dieDir:1,vy:0,sink:0,smokeT:0,scale:1,
    damage(amt,pt,dir,part){
      if(!g.alive)return!1;
      g.hp-=amt;
      s.events.emit("enemy:hit",{enemy:g,point:pt,part:part||"body"});
      g.staggerP=Math.min(.45,g.staggerP+(part==="weak"?.22:.1));
      g.staggerR+=(o()-.5)*.22;
      f.provoke(g);
      if(g.hp<=0){
        g.diePose={
          py:pelvis.position.y,prx:pelvis.rotation.x,prz:pelvis.rotation.z,
          lhx:legL.hip.rotation.x,lkx:legL.knee.rotation.x,lax:legL.ankle.rotation.x,
          rhx:legR.hip.rotation.x,rkx:legR.knee.rotation.x,rax:legR.ankle.rotation.x,
          alx:armL.rotation.x,aly:armL.rotation.y,alz:armL.rotation.z,
          flx:foreL.rotation.x,fly:foreL.rotation.y,
          arx:armR.rotation.x,frx:foreR.rotation.x,
          tx:torso.rotation.x,ty:torso.rotation.y,tz:torso.rotation.z
        };
        g.alive=!1;g.dieT=0;g.vy=0;g.dieDir=o()<.5?-1:1;
        f.releaseToken(g);
        coreRing.getWorldPosition(coreW);try{s.fx&&s.fx.explosion&&s.fx.explosion(coreW,g.isBoss?1.6:1.05)}catch{}
        s.events.emit("enemy:killed",{enemy:g,pos:g.pos,type:"mech"});
        f.addWreck(g);
        return!0;
      }
      return!1;
    },
    _activate(pos,opts={}){
      g.active=!0;g.alive=!0;g.sink=0;g.dieT=0;g.hasToken=!1;
      g.isBoss=!!opts.boss;
      g.aimPose=0;g.altShot=0;
      g.scale=g.isBoss?1.26:1;
      root.scale.setScalar(g.scale);
      model.show(0,0,0);model.uniforms.uInspect.value=0;if(g._laser)g._laser.visible=false;
      headSpot.mesh.visible=!0;
      g.hp=opts.hp||(g.isBoss?Math.round(Bi.mech.hp*2.3):Bi.mech.hp);
      g.maxHp=g.hp;
      g.passive=!!opts.passive;
      g.pos.copy(pos);
      g.pos.y=s.physics.groundHeight(pos.x,pos.z,pos.y+1);
      g.home.copy(g.pos);g.goal.copy(g.pos);
      g.yaw=opts.yaw??o()*6.283;g.speed=0;g.stride=0;g.lastStepSign=0;
      g.mode=opts.state==="alert"?"investigate":"patrol";
      g.modeT=10;g.lastKnown.copy(opts.target||(s.player?s.player.pos:pos));
      g.los=!1;g.seeT=g.noSeeT=g.exposure=g.senseT=0;
      g.path=null;g.wp=0;g.planT=0;g.atk="idle";g.atkT=0;g.cool=.8+o()*.8;g.shots=0;
      g.recoil=0;g.recL=0;g.recR=0;g.staggerP=0;g.staggerR=0;g.walkAmp=0;g.diePose=null;g.strafeDir=o()<.5?-1:1;g.strafeT=1.6+o()*2;
      pelvis.position.set(0,512/390,0);pelvis.rotation.set(0,0,0);
      torso.rotation.set(0,0,0);head.rotation.set(0,0,0);
      armL.rotation.set(0,0,0);foreL.rotation.set(0,0,0);armR.rotation.set(0,0,0);foreR.rotation.set(0,0,0);
      model.pose(0,0,0);
      legL.hip.rotation.set(0,0,0);legL.knee.rotation.set(0,0,0);legL.ankle.rotation.set(0,0,0);
      legR.hip.rotation.set(0,0,0);legR.knee.rotation.set(0,0,0);legR.ankle.rotation.set(0,0,0);
      model.cycleRams();
      visorMat.color.setRGB(g.isBoss?14:7.8,g.isBoss?1.2:3.9,.55);
      coreMat.color.setRGB(g.isBoss?13.5:7.2,g.isBoss?1.3:3.6,.55);
      root.visible=!0;
    },
    _deactivate(){
      g.active=!1;g.alive=!1;g.isBoss=!1;headSpot.mesh.visible=!1;f.releaseToken(g);root.visible=!1;
    },
    _raycast(ro,rd,maxD,out){
      let hit=!1,sc=g.scale;
      head.getWorldPosition(headW);
      if(KS(ro,rd,headW,.166*sc,maxD,out)){out.part="weak";out.enemy=g;hit=!0;}
      coreRing.getWorldPosition(coreW);
      if(KS(ro,rd,coreW,.113*sc,maxD,out)){out.part="weak";out.enemy=g;hit=!0;}
      pA.set(g.pos.x,g.pos.y+.3*sc,g.pos.z);
      pB.set(g.pos.x,g.pos.y+1.84*sc,g.pos.z);
      if(ZS(ro,rd,pA,pB,.33*sc,maxD,out)){if(!hit){out.part="body";out.enemy=g;hit=!0;}}
      for(let c of igArmor){
        c[0].updateWorldMatrix(true,false);
        pA.set(c[1],c[2],c[3]).applyMatrix4(c[0].matrixWorld);pB.set(c[4],c[5],c[6]).applyMatrix4(c[0].matrixWorld);
        if(ZS(ro,rd,pA,pB,c[7]*sc,maxD,out)){hit=true;out.enemy=g;out.part="body"}
      }
      return hit;
    },
    _update(dt){
      if(!g.active)return;
      let sc=g.scale;
      if(typeof model!=="undefined" && model.lod && s.camera)model.lod(g.pos.distanceToSquared(s.camera.position),s.quality?.name==="low");
      if(!g.alive){
        if(g._laser)g._laser.visible=!1;
        headSpot.mesh.visible=!1;
        if(g.sink>0){g.sink+=dt;g.pos.y-=.24*dt;g.sink>3.2&&f.retire(g);return;}
        g.dieT+=dt;
        let t0=Math.min(1,g.dieT/.95),ease=t0*t0*(3-2*t0),lerp=(a,b)=>a+(b-a)*ease;
        let dp=g.diePose||{py:1.08,prx:0,prz:0,lhx:0,lkx:0,lax:0,rhx:0,rkx:0,rax:0,alx:0,aly:0,alz:0,flx:0,fly:0,arx:0,frx:0,tx:0,ty:0,tz:0};
        pelvis.position.y=lerp(dp.py,.34);
        pelvis.rotation.x=lerp(dp.prx,1.28);
        pelvis.rotation.z=lerp(dp.prz,.32*g.dieDir);
        legL.hip.rotation.x=lerp(dp.lhx,-.22);legL.knee.rotation.x=lerp(dp.lkx,1.12);legL.ankle.rotation.x=lerp(dp.lax,-.55);
        legR.hip.rotation.x=lerp(dp.rhx,-.36);legR.knee.rotation.x=lerp(dp.rkx,.95);legR.ankle.rotation.x=lerp(dp.rax,-.45);
        torso.rotation.x=lerp(dp.tx,.16);torso.rotation.y=lerp(dp.ty,0);torso.rotation.z=lerp(dp.tz,0);
        armL.rotation.x=lerp(dp.alx,-.85);armL.rotation.y=lerp(dp.aly,.25);armL.rotation.z=lerp(dp.alz,-.15);
        foreL.rotation.x=lerp(dp.flx,.35);foreL.rotation.y=lerp(dp.fly,.15);
        armR.rotation.x=lerp(dp.arx,-.95);foreR.rotation.x=lerp(dp.frx,.45);
        if(g.dieT>.9&&g.dieT-dt<=.9){
          s.events.emit("enemy:step",{pos:g.pos,type:"mech",enemy:g,speed:6,crash:!0});
          s.fx&&s.fx.dust&&s.fx.dust(g.pos,Qy);
        }
        visorMat.color.setRGB(.2,.06,.04);coreMat.color.setRGB(.3,.08,.04);model.animate(f.t,0,0,0,0);
        if(g.dieT<6){
          g.smokeT-=dt;
          if(g.smokeT<=0){
            g.smokeT=.16;
            tmpV.set(g.pos.x+(o()-.5)*.4,g.pos.y+.45,g.pos.z+(o()-.5)*.4);
            s.fx&&s.fx.smoke&&s.fx.smoke(tmpV,{size:.5,life:1.6,color:1513499,rise:1.1});
          }
        }
        return;
      }
      let cfg=Bi.mech;
      g.sensor.set(g.pos.x,g.pos.y+2.02*sc,g.pos.z);
      g.fwd.set(Math.sin(g.yaw),0,Math.cos(g.yaw));
      f.think(g,dt,.32);
      const pl=f.targetFor(g);
      let targetPos=pl&&pl.alive!==!1&&g.mode==="engage"?pl.pos:g.lastKnown;
      let dx=targetPos.x-g.pos.x,dz=targetPos.z-g.pos.z;
      let dist=Math.hypot(dx,dz)||.001;
      let wantYaw=g.yaw,moveX=0,moveZ=0,moveSpd=0;
      if(!g.passive&&pl&&pl.alive!==!1&&(g.mode==="engage"||g.mode==="investigate"||g.mode==="search")){
        wantYaw=Math.atan2(dx,dz);
        g.planT-=dt;
        if(g.mode!=="engage"||!g.los||dist>cfg.rangeMax){
          if(g.planT<=0){
            g.planT=cfg.replan+o()*.2;
            g.goal.copy(targetPos);
            try{g.path=s.physics.nav.findPath(g.pos,g.goal)}catch{g.path=null}
            g.wp=0;
            if(g.path&&g.path.length>1&&g.path[0].distanceToSquared(g.pos)<.5)g.wp=1;
          }
          let wp=g.path&&g.wp<g.path.length?g.path[g.wp]:targetPos;
          let wx=wp.x-g.pos.x,wz=wp.z-g.pos.z,wd0=Math.hypot(wx,wz);
          if(wd0<.6&&g.path&&g.wp<g.path.length-1){g.wp++;wp=g.path[g.wp];wx=wp.x-g.pos.x;wz=wp.z-g.pos.z;wd0=Math.hypot(wx,wz);}
          if(wd0>.25){moveX=wx/wd0;moveZ=wz/wd0;moveSpd=cfg.runSpeed*(g.isBoss?.92:1);}
        }else{
          g.strafeT-=dt;
          if(g.strafeT<=0){g.strafeT=1.5+o()*2;g.strafeDir=-g.strafeDir;}
          let sx=-dz/dist*g.strafeDir,sz=dx/dist*g.strafeDir;
          if(dist<cfg.rangeMin){moveX=-dx/dist*.7+sx*.5;moveZ=-dz/dist*.7+sz*.5;}
          else{moveX=sx;moveZ=sz;}
          let ml=Math.hypot(moveX,moveZ)||1;
          moveX/=ml;moveZ/=ml;
          moveSpd=g.atk==="burst"?cfg.strafeSpeed*.45:cfg.strafeSpeed;
        }
      }else if(!g.passive){
        let hx=g.home.x-g.pos.x,hz=g.home.z-g.pos.z,hd=Math.hypot(hx,hz);
        if(hd>2){wantYaw=Math.atan2(hx,hz);moveX=hx/hd;moveZ=hz/hd;moveSpd=cfg.patrolSpeed;}
      }
      if(moveSpd>.05){
        let nx=g.pos.x+moveX*moveSpd*dt,nz=g.pos.z+moveZ*moveSpd*dt;
        let ok=!0;
        try{ok=s.physics.nav.isWalkable(nx,nz)}catch{ok=!0}
        if(ok){g.pos.x=nx;g.pos.z=nz;}
        else{g.strafeDir=-g.strafeDir;moveSpd=0;}
      }
      g.pos.y=s.physics.groundHeight(g.pos.x,g.pos.z,g.pos.y+1.2);
      g.speed+=(moveSpd-g.speed)*Math.min(1,dt*8);
      let dyaw=O5(wantYaw,g.yaw);
      g.yaw+=Math.max(-3.2*dt,Math.min(3.2*dt,dyaw));
      root.rotation.y=g.yaw;
      let fwdDot=moveSpd>.05?(moveX*g.fwd.x+moveZ*g.fwd.z):0;
      let sideDot=moveSpd>.05?(moveX*(-g.fwd.z)+moveZ*g.fwd.x):0;
      let stepDir=fwdDot<-.25?-1:1;
      if(g.speed>.15){
        g.stride=(g.stride+stepDir*g.speed*2.35*dt/sc)%(Math.PI*2);
        if(g.stride<0)g.stride+=Math.PI*2;
        let sgn=Math.sin(g.stride)>=0?1:-1;
        if(g.lastStepSign&&sgn!==g.lastStepSign){
          s.events.emit("enemy:step",{pos:g.pos,type:"mech",enemy:g,speed:g.speed});
        }
        g.lastStepSign=sgn;
      }
      let strafeScale=moveSpd>.05&&Math.abs(fwdDot)<.35?.62:1;
      let targetAmp=g.speed>.15?Math.min(.58,g.speed*.15)*strafeScale:0;
      g.walkAmp+=(targetAmp-g.walkAmp)*Math.min(1,dt*10);
      let amp=g.walkAmp;
      let sL=Math.sin(g.stride),cL=Math.cos(g.stride);
      model.legsAt(sL,cL,amp,sideDot,1,stepDir);
      let engaged=!g.passive&&g.mode==="engage"&&g.los&&pl&&pl.alive!==!1;
      g.aimPose=(g.aimPose||0)+((engaged?1:0)-(g.aimPose||0))*Math.min(1,dt*5.5);
      let aimedOk=engaged&&Math.abs(dyaw)<.14&&g.aimPose>.84;
      g.cool=Math.max(0,g.cool-dt);
      if(g.atk==="idle"){
        if(aimedOk&&g.cool<=0&&dist<38&&f.requestToken(g)){
          g.atk="tele";g.atkT=cfg.telegraph;
          s.events.emit("enemy:telegraph",{enemy:g,type:"mech",time:cfg.telegraph,pos:g.sensor});
        }
      }else if(g.atk==="tele"){
        g.atkT-=dt;
        if(!engaged||Math.abs(dyaw)>.32){g.atk="idle";f.releaseToken(g);}
        else if(g.atkT<=0){
          g.atk="burst";g.shots=g.isBoss?cfg.burst+2:cfg.burst;g.atkT=0;
        }
      }else if(g.atk==="burst"){
        g.atkT-=dt;
        if(!engaged||Math.abs(dyaw)>.36){
          g.atk="idle";g.cool=.7;f.releaseToken(g);
        }else if(g.atkT<=0){
          g.atkT=cfg.burstGap;g.shots--;
          g.altShot^=1;muzzleNode.position.x=g.altShot?-24/390:24/390;if(g.altShot)g.recL=1;else g.recR=1;
          root.updateMatrixWorld(!0);
          muzzleNode.getWorldPosition(g.muzzle);
          if(pl){
            tmpV.set(pl.pos.x,pl.pos.y+1.1,pl.pos.z);
            aimDir.copy(tmpV).sub(g.muzzle).normalize();
            let hL=Math.hypot(aimDir.x,aimDir.z)||1;
            let aY=Math.atan2(aimDir.x,aimDir.z),eY=O5(aY,g.yaw);
            if(Math.abs(eY)>.2){let cY=g.yaw+Math.sign(eY)*.2;aimDir.x=Math.sin(cY)*hL;aimDir.z=Math.cos(cY)*hL;aimDir.normalize();}
            let sp=(cfg.spreadFar+(cfg.spreadNear-cfg.spreadFar)*g.exposure)*(1+f.playerSpeed*.35);
            aimDir.x+=(o()-.5)*2*sp;aimDir.y+=(o()-.5)*2*sp;aimDir.z+=(o()-.5)*2*sp;
            aimDir.normalize();
            f.fireBolt(g.muzzle,aimDir,g,g.isBoss?Math.round(cfg.boltDamage*1.25):cfg.boltDamage);
            s.fx&&s.fx.muzzleFlash&&s.fx.muzzleFlash(g.muzzle,aimDir,{scale:g.isBoss?.95:.72});
            s.events.emit("enemy:fire",{enemy:g,pos:g.muzzle,dir:aimDir,type:"mech"});
            g.recoil=.28;
          }
          if(g.shots<=0){
            g.atk="idle";
            g.cool=cfg.cooldown[0]+o()*(cfg.cooldown[1]-cfg.cooldown[0]);
            f.releaseToken(g);
          }
        }
      }
      g.recoil*=Math.exp(-14*dt);
      g.recL*=Math.exp(-18*dt);g.recR*=Math.exp(-18*dt);
      g.staggerP*=Math.exp(-8*dt);
      g.staggerR*=Math.exp(-8*dt);
      let aimPitch=0;
      if(engaged&&pl){
        let dy=(pl.pos.y+1.1)-(g.pos.y+1.55*sc);
        aimPitch=Math.max(-.45,Math.min(.45,-Math.atan2(dy,dist)));
      }
      let ap=g.aimPose||0;
      torso.rotation.x=-g.staggerP+ap*.08+(g.atk==="tele"?.05:0)+Math.sin(f.t*2.2+idx)*.015;
      torso.rotation.y=Math.max(-.32,Math.min(.32,dyaw*.55))*ap;
      torso.rotation.z=g.staggerR-sL*amp*.035;
      head.rotation.y=engaged?Math.max(-.4,Math.min(.4,dyaw*.6)):Math.sin(f.t*1.2+idx)*.45;
      head.rotation.x=aimPitch*.55*ap;
      model.pose(ap,sL*amp,g.recoil,aimPitch-torso.rotation.x,g.recL,g.recR);
      model.animate(f.t,ap,sL*amp,g.recL+g.recR);
      if(g.isBoss||engaged){
        headSpot.mat.uniforms.uColor.value.setRGB(1.65,.24,.08);
        headSpot.mat.uniforms.uGain.value=.24;
      }else{
        headSpot.mat.uniforms.uColor.value.setRGB(.62,.85,1);
        headSpot.mat.uniforms.uGain.value=.17;
      }
      if(!g._laser){
        let lm=new An({color:new Qe(16,2.2,.35),transparent:!0,opacity:.7,depthWrite:!1});
        let lg=new io(.006,.006,1,6,1);lg.rotateX(Math.PI/2);lg.translate(0,0,.5);
        g._laser=new ht(lg,lm);g._laserMat=lm;g._laser.position.set(0,0,0);g._laser.castShadow=!1;
        muzzleNode.add(g._laser);
      }
      let showML=engaged&&ap>.78&&(g.atk==="tele"||g.atk==="burst");
      g._laser.visible=showML;
      if(showML){
        g._laser.scale.set(g.atk==="tele"||g.atk==="burst"?1.5:.8,g.atk==="tele"||g.atk==="burst"?1.5:.8,Math.min(34,dist)/sc);
        g._laserMat.opacity=g.atk==="tele"||g.atk==="burst"?.88:.38;
      }
      let fl=g.atk==="tele"||g.atk==="burst"?1.6:.85+.25*Math.sin(f.t*5+idx);
      let low=g.hp<g.maxHp*.38;
      coreRing.rotation.z=0;
      visorMat.color.setRGB((g.isBoss||low||g.mode==="engage"?13.5:7.8)*fl,(g.isBoss||low||g.mode==="engage"?1.25:3.9)*fl,.45*fl);
      coreMat.color.setRGB((g.isBoss||low||g.mode==="engage"?13.0:7.2)*fl,(g.isBoss||low||g.mode==="engage"?1.35:3.6)*fl,.45*fl);
    }
  };
  return g;
}

for(let k=0;k<Bi.poolMechs;k++){let C=makeMech(k);mc.push(C),s.add(C.rig.group)}let tr=[]; function makeTurret(idx,preview){
  let s=n,o=preview?()=>.5:e,grp=new At;grp.visible=!1;grp.name="turret-"+idx;
  let sh=u.shell,mt=u.metal;
  let tShell=[1.06,1.09,1.13],tSlate=[.48,.55,.63],tDark=[.16,.18,.22];
  let lensMat=new An({color:new Qe(10,3.2,.4)});
  let beaconMat=new An({color:new Qe(12,1.6,.3)});
  let laserMat=new An({color:new Qe(16,1.1,.25),transparent:!0,opacity:.72,depthWrite:!1});

  /* 1. Lathe Lead-Screw Pedestal + Rubber Bellows + Toothed Slewing Ring + 3 Faceted Hydraulic Outriggers */
  grp.add(buildMechPart(()=>{
    let baseParts=[
      ["metal",Xe(latheArmor([[0,0],[.26,0],[.24,.06],[.18,.12],[.16,.44],[.19,.48],[.13,.76],[0,.76]],20,"y"),0,0,0),k0],
      ["shell",Xe(latheArmor([[.135,.48],[.158,.51],[.135,.54],[.158,.57],[.135,.60],[.158,.63],[.135,.66]],18,"y"),0,0,0),rl],
      ["shell",Xe(Ms(.285,.305,.10,20),0,.70,0),tDark],
      ["shell",Xe(Ms(.302,.302,.028,20),0,.73,0),V1],
      ["metal",Xe(new jn(.278,.024,8,24),0,.76,0,al,0,0),Bn]
    ];
    for(let gi=0;gi<12;gi++){
      let ga=gi*Math.PI/6;
      baseParts.push(["metal",Xe(Tt(.024,.036,.032,.004),Math.sin(ga)*.295,.76,Math.cos(ga)*.295,0,ga,0),Os]);
    }
    let legPts=[[.14,.58],[.24,.56],[.62,.10],[.66,.02],[.50,.02],[.15,.38]];
    for(let k=0;k<3;k++){
      let ang=k*2.0944,sx=Math.sin(ang),cz=Math.cos(ang);
      baseParts.push(
        ["shell",Xe(extArmor(legPts,.082,.012,.008),0,0,0,0,ang,0),tSlate],
        ["metal",Vh([sx*.22,.48,cz*.22],[sx*.50,.18,cz*.50],.018,.018,8),HD],
        ["metal",bn([[sx*.18,.52,cz*.18],[sx*.34,.42,cz*.34],[sx*.48,.16,cz*.48]],.011,6),rl],
        ["shell",Xe(extArmor([[-.11,0],[.14,0],[.11,.085],[-.09,.095]],.20,.012,.006),sx*.60,0,cz*.60,0,ang,0),tDark],
        ["shell",Xe(Tt(.15,.024,.16,.005),sx*.60,.096,cz*.60,0,ang,0),Hs],
        ["metal",Xe(Ms(.052,.058,.022,12),sx*.64,.011,cz*.64),Os]
      );
      for(let bi of[-.06,.06])baseParts.push(["metal",jy(sx*.64+cz*bi,.026,cz*.64-sx*bi),Bn]);
    }
    return baseParts;
  },sh,mt,turretGeoCache,"base"));

  /* 2. Wedge-Sloped Anti-Ricochet Unmanned Turret Cowl + Stamped Ammo Drum + Phased-Array Radar */
  let head=new At;head.position.set(0,.82,0);grp.add(head);
  let cowlPts=[[-.38,.01],[.20,.01],[.28,.12],[.16,.31],[-.28,.33],[-.41,.18]];
  head.add(buildMechPart(()=>{
    let headParts=[
      ["metal",Xe(Tt(.40,.26,.48,.022),0,.13,-.05),k0],
      ["shell",Xe(extArmor(cowlPts,.48,.024,.010),0,0,0),tShell],
      ["shell",Xe(extArmor([[-.26,.30],[.12,.30],[.08,.365],[-.22,.365]],.36,.012,.006),0,0,0),tSlate],
      ["shell",Xe(extArmor([[-.32,.04],[.16,.04],[.21,.16],[.12,.27],[-.26,.28]],.072,.012,.008),-.26,0,0,0,0,.13),tSlate],
      ["shell",Xe(extArmor([[-.32,.04],[.16,.04],[.21,.16],[.12,.27],[-.26,.28]],.072,.012,.008),.26,0,0,0,0,-.13),tSlate],
      // Stamped-rib Hazard Orange left ammo drum + brass feed chute + carry handle
      ["shell",Xe(extArmor([[-.21,0],[.11,0],[.11,.24],[-.18,.26]],.18,.016,.008),-.39,.01,0),Hs],
      ["shell",Xe(Tt(.19,.036,.28,.006),-.39,.245,-.04),V1],
      ["metal",bn([[-.35,.16,.08],[-.25,.18,.14],[-.15,.15,.16]],.022,6),OD],
      ["metal",bn([[-.47,.18,-.12],[-.505,.18,-.12],[-.505,.18,.02],[-.47,.18,.02]],.011,6),Bn],
      // Right external battery radiator pack + HV conduits
      ["shell",Xe(Tt(.09,.22,.28,.012),.35,.13,-.08),tDark],
      ["metal",bn([[.35,.05,.06],[.38,.05,.14],[.24,.08,.16]],.012,6),rl],
      ["metal",Xe(Tt(.34,.19,.08,.012),0,.14,-.37),Os]
    ];
    for(let ri=0;ri<3;ri++)headParts.push(["shell",Xe(Tt(.016,.15,.032,.004),-.485,.12,-.13+ri*.085),tDark]);
    for(let vi=0;vi<4;vi++){
      headParts.push(["metal",Xe(Tt(.29,.018,.032,.003),0,.06+vi*.05,-.415),Bn]);
      headParts.push(["metal",Xe(Tt(.024,.016,.24,.003),.402,.06+vi*.042,-.08),Bn]);
    }
    return headParts;
  },sh,mt,turretGeoCache,"head"));
  let ventCore=new ht(Tt(.24,.12,.012,.002),beaconMat);ventCore.position.set(0,.135,-.39);head.add(ventCore);

  /* Rotating Flat Phased-Array Micro-Radar Panel */
  let radar=new At;radar.position.set(.11,.365,-.14);head.add(radar);
  radar.add(buildMechPart(()=>[
    ["metal",Xe(Ms(.028,.036,.06,12),0,.028,0),k0],
    ["shell",Xe(extArmor([[-.11,.045],[.11,.045],[.095,.115],[-.095,.115]],.036,.007,.004,null,"z"),0,0,0,-.22,0,0),tShell],
    ["shell",Xe(Tt(.18,.018,.018,.003),0,.08,.02,-.22,0,0),Hs]
  ],sh,mt,turretGeoCache,"radar"));
  let beacon=new ht(new Gi(.048,12,10),beaconMat);beacon.position.set(-.10,.385,-.16);head.add(beacon);
  try{
      let tl=s.mats.label("TR-0"+(idx+1),{
        color:"black",font:"stencil",distress:.34
      }),tu=.18,tf=Math.min(.065,tu/(tl.aspect||3)),tg=new w0(tu,tf),tm=new ht(tg,tl.material);
      tm.position.set(0,.245,.245);
      tm.rotation.x=-.55;
      tm.castShadow=!1;
      tm.receiveShadow=!0;
      head.add(tm)
    }catch{}

  /* 3. Dual-Axis Gun Cradle + Lathe Multi-Ring EO Optic Gimbal + Slotted Shroud Barrels + Volumetric Cone */
  let gun=new At;gun.position.set(0,.15,.16);head.add(gun);
  gun.add(buildMechPart(()=>[
    ["metal",Xe(Tt(.36,.16,.24,.018),0,0,.04),k0],
    ["shell",Xe(extArmor([[-.06,-.09],[.18,-.09],[.22,.02],[.16,.11],[-.06,.11]],.24,.014,.008),0,.01,0),tDark],
    ["shell",Xe(Tt(.25,.034,.12,.008),0,.112,.18,.15,0,0),tShell],
    ["metal",Xe(latheArmor([[.052,0],[.096,0],[.096,.055],[.084,.072],[.068,.072]],18,"z"),0,.02,.185),Bn],
    // 3-claw protective roll-cage around weakpoint lens
    ["metal",Xe(Tt(.018,.042,.038,.004),0,.095,.245),k0],
    ["metal",Xe(Tt(.042,.018,.038,.004),-.088,-.02,.245),k0],
    ["metal",Xe(Tt(.042,.018,.038,.004),.088,-.02,.245),k0]
  ],sh,mt,turretGeoCache,"gun"));
  let brlL=new At,brlR=new At;
  brlL.position.set(-.142,0,.14);brlR.position.set(.142,0,.14);
  gun.add(brlL,brlR);
  for(let brl of[brlL,brlR]){
    brl.add(buildMechPart(()=>{
      let bp=[
        ["metal",Xe(ki(.048,.048,.27,12),0,0,.135),k0],
        ["metal",Xe(ki(.012,.012,.32,8),0,.045,.22),Bn],
        ["metal",Xe(latheArmor([[.032,0],[.032,.26],[.027,.27],[.027,.61],[.046,.615],[.046,.71],[.036,.72],[.018,.72]],14,"z"),0,0,0),Os],
        ["shell",Xe(Tt(.078,.026,.052,.005),0,0,.665),Hs]
      ];
      for(let ci=0;ci<5;ci++)bp.push(["metal",Xe(ki(.055,.055,.011,12),0,0,.045+ci*.045),Bn]);
      return bp;
    },sh,mt,turretGeoCache,"brl"));
  }
  let optic=new ht(new Gi(.078,16,12),lensMat);optic.position.set(0,.02,.238);gun.add(optic);
  let trSpot=mkSpotCone(.44,5.4,[.62,.86,1],.20);
  trSpot.mesh.position.set(0,.02,.26);gun.add(trSpot.mesh);
  let laserGeo=new io(.0055,.0055,1,6,1);laserGeo.rotateX(Math.PI/2);laserGeo.translate(0,0,.5);
  let laserMesh=new ht(laserGeo,laserMat);laserMesh.position.set(0,.02,.25);laserMesh.visible=!1;laserMesh.castShadow=!1;
  gun.add(laserMesh);
  let lensWorld=new K,muzzleWorld=new K,tmpD=new K,trBPos=new K,trPPos=new K,trSp=new K,trEnd=new K;
  let g={
    id:0,type:"turret",pos:grp.position,alive:!1,hp:Bi.turret.hp,maxHp:Bi.turret.hp,active:!1,
    rig:{group:grp},lens:lensMat,yaw:0,pitch:0,home:new K,lastKnown:new K,sensor:new K,
    fwd:new K(0,0,1),muzzle:new K,mode:"patrol",los:!1,seeT:0,noSeeT:0,senseT:0,exposure:0,
    modeT:0,passive:!1,hasToken:!1,atk:"idle",atkT:0,cool:1,shots:0,sweepP:o()*6.28,smokeT:0,dieT:0,
    lockT:0,recL:0,recR:0,altBrl:0,
    damage(amt,pt,dir,part){
      if(!g.alive)return!1;
      g.hp-=amt;
      s.events.emit("enemy:hit",{enemy:g,point:pt,part:part||"body"});
      f.provoke(g);
      if(g.hp<=0){
        g.alive=!1;f.releaseToken(g);g.dieT=0;laserMesh.visible=!1;trSpot.mesh.visible=!1;
        let p0=g.pos.clone();p0.y+=.88;
        try{s.fx&&s.fx.explosion&&s.fx.explosion(p0,.95)}catch{}
        try{s.fx&&s.fx.sparks&&s.fx.sparks(p0,new K(0,1,0),14)}catch{}
        s.events.emit("enemy:killed",{enemy:g,pos:g.pos,type:"turret"});f.addWreck(g);
        return!0;
      }
      return!1;
    },
    _activate(pos,opts={}){
      g.active=!0;g.alive=!0;g.passive=!!opts.passive;
      g.hp=opts.hp||Bi.turret.hp;g.maxHp=g.hp;
      g.pos.copy(pos);
      g.pos.y=s.physics.groundHeight(pos.x,pos.z,pos.y+1.2);
      g.home.copy(g.pos);g.yaw=opts.yaw??o()*6.283;g.pitch=0;
      g.mode=opts.state==="alert"?"engage":"patrol";g.modeT=8;
      g.lastKnown.copy(opts.target||(s.player?s.player.pos:g.pos));
      g.los=!1;g.seeT=g.noSeeT=g.senseT=g.exposure=0;
      g.atk="idle";g.atkT=0;g.cool=.8+o()*.8;g.shots=0;g.dieT=0;g.smokeT=0;g.lockT=0;g.recL=g.recR=0;
      head.rotation.set(0,g.yaw,0);gun.rotation.set(0,0,0);radar.rotation.set(0,0,0);
      brlL.position.z=.14;brlR.position.z=.14;laserMesh.visible=!1;trSpot.mesh.visible=!0;
      grp.visible=!0;
    },
    _deactivate(){
      g.active=!1;g.alive=!1;f.releaseToken(g);laserMesh.visible=!1;trSpot.mesh.visible=!1;grp.visible=!1;
    },
    _raycast(ro,rd,maxD,out){
      let hit=!1;
      lensWorld.set(g.pos.x+Math.sin(g.yaw)*.34,g.pos.y+.98,g.pos.z+Math.cos(g.yaw)*.34);
      if(KS(ro,rd,lensWorld,.2,maxD,out)){out.part="weak";out.enemy=g;hit=!0;}
      trBPos.set(g.pos.x,g.pos.y+.94,g.pos.z);
      if(KS(ro,rd,trBPos,.48,maxD,out)){if(!hit){out.part="body";out.enemy=g;hit=!0;}}
      trPPos.set(g.pos.x,g.pos.y+.42,g.pos.z);
      if(KS(ro,rd,trPPos,.36,maxD,out)){if(!hit){out.part="body";out.enemy=g;hit=!0;}}
      return hit;
    },
    _update(dt){
      if(!g.active)return;
      if(!g.alive){
        g.dieT+=dt;laserMesh.visible=!1;trSpot.mesh.visible=!1;
        gun.rotation.x+=(.68-gun.rotation.x)*Math.min(1,dt*5);
        head.rotation.z+=(.16-head.rotation.z)*Math.min(1,dt*4);
        radar.rotation.z+=(.42-radar.rotation.z)*Math.min(1,dt*5);
        let arc=g.dieT<6&&Math.sin(g.dieT*37)*Math.sin(g.dieT*61)>.78?6.5:0;
        lensMat.color.setRGB(.22+arc*.4,.08+arc*.6,.04+arc);
        beaconMat.color.setRGB(.18+arc*.8,.05+arc*.3,.02);
        if(g.dieT<8){
          g.smokeT-=dt;
          if(g.smokeT<=0){
            g.smokeT=.22;
            trSp.set(g.pos.x,g.pos.y+.95,g.pos.z);
            try{s.fx&&s.fx.smoke&&s.fx.smoke(trSp,{size:.4,life:1.5,color:1513499,rise:1})}catch{}
          }
        }
        return;
      }
      g.sensor.set(g.pos.x,g.pos.y+.98,g.pos.z);
      g.fwd.set(Math.sin(g.yaw),0,Math.cos(g.yaw));
      f.think(g,dt,.32);
      let cfg=Bi.turret,pl=f.targetFor(g);
      g.sweepP+=dt;
      radar.rotation.y+=dt*(g.mode==="engage"?4.8:2.1);
      g.recL*=Math.exp(-16*dt);g.recR*=Math.exp(-16*dt);
      brlL.position.z=.14-g.recL*.12;brlR.position.z=.14-g.recR*.12;
      if(!g.passive&&pl&&pl.alive!==!1&&(g.mode==="engage"||g.mode==="investigate"||g.mode==="search")){
        let tgt=g.los?pl.pos:g.lastKnown;
        let dx=tgt.x-g.pos.x,dz=tgt.z-g.pos.z,dy=(tgt.y+1.2)-(g.pos.y+.97);
        let hDist=Math.hypot(dx,dz)||.001;
        let wantY=Math.atan2(dx,dz),wantP=Math.max(-.55,Math.min(.55,-Math.atan2(dy,hDist)));
        let dyaw=O5(wantY,g.yaw);
        let maxStep=cfg.turnRate*dt;
        g.yaw+=Math.max(-maxStep,Math.min(maxStep,dyaw));
        g.pitch+=(wantP-g.pitch)*Math.min(1,dt*7.5);
        let dpitch=Math.abs(wantP-g.pitch),remYaw=Math.abs(O5(wantY,g.yaw));
        head.rotation.y=g.yaw;gun.rotation.x=g.pitch;
        let cp=Math.cos(g.pitch),sp0=-Math.sin(g.pitch);
        let dirX=Math.sin(g.yaw)*cp,dirY=sp0,dirZ=Math.cos(g.yaw)*cp;
        muzzleWorld.set(g.pos.x+dirX*.86,g.pos.y+.97+dirY*.86,g.pos.z+dirZ*.86);
        g.muzzle.copy(muzzleWorld);
        let onTarget=g.los&&hDist<cfg.range&&remYaw<.085&&dpitch<.12;
        g.lockT=onTarget?Math.min(1,g.lockT+dt):Math.max(0,g.lockT-dt*2.5);
        trSpot.mat.uniforms.uColor.value.setRGB(1.6,.24,.08);
        trSpot.mat.uniforms.uGain.value=.25;
        laserMesh.visible=g.los&&hDist<cfg.range+4;
        if(laserMesh.visible){
          laserMesh.scale.set(g.atk==="tele"||g.atk==="burst"?1.6:.85,g.atk==="tele"||g.atk==="burst"?1.6:.85,Math.min(hDist,cfg.range));
          laserMat.opacity=g.atk==="tele"||g.atk==="burst"?.92:.35+g.lockT*.4;
        }
        if(g.atk==="idle"){
          g.cool-=dt;
          lensMat.color.setRGB(10+4*g.lockT,3.5-1.5*g.lockT,.45);
          if(onTarget&&g.lockT>=.26&&g.cool<=0&&f.requestToken(g)){
            g.atk="tele";g.atkT=cfg.telegraph;
            s.events.emit("enemy:telegraph",{enemy:g,type:"turret",time:cfg.telegraph,pos:g.sensor});
          }
        }else if(g.atk==="tele"){
          g.atkT-=dt;
          lensMat.color.setRGB(16,1.2,.25);
          if(!g.los||remYaw>.28){g.atk="idle";g.lockT=0;f.releaseToken(g);}
          else if(g.atkT<=0){g.atk="burst";g.shots=cfg.burst;g.atkT=0;}
        }else if(g.atk==="burst"){
          g.atkT-=dt;
          lensMat.color.setRGB(16,1.4,.2);
          if(!g.los||remYaw>.34){g.atk="idle";g.cool=.6;f.releaseToken(g);}
          else if(g.atkT<=0){
            g.atkT=cfg.burstGap;g.shots--;
            g.altBrl^=1;if(g.altBrl)g.recL=1;else g.recR=1;
            tmpD.set(dirX,dirY,dirZ).normalize();
            let sp=(cfg.spreadFar+(cfg.spreadNear-cfg.spreadFar)*g.exposure)*(1+f.playerSpeed*.35);
            tmpD.x+=(o()-.5)*2*sp;tmpD.y+=(o()-.5)*2*sp;tmpD.z+=(o()-.5)*2*sp;tmpD.normalize();
            s.combat&&s.combat.enemyShot&&s.combat.enemyShot(muzzleWorld,tmpD,{damage:cfg.shotDamage,range:cfg.range+10});
            try{s.fx&&s.fx.muzzleFlash&&s.fx.muzzleFlash(muzzleWorld,tmpD,{scale:.68})}catch{}
            trEnd.copy(muzzleWorld).addScaledVector(tmpD,Math.min(hDist+4,42));
            try{s.fx&&s.fx.tracer&&s.fx.tracer(muzzleWorld,trEnd,{color:16748842})}catch{}
            s.events.emit("enemy:fire",{enemy:g,pos:muzzleWorld,dir:tmpD,type:"turret"});
            if(g.shots<=0){g.atk="idle";g.cool=cfg.cooldown[0]+o()*(cfg.cooldown[1]-cfg.cooldown[0]);f.releaseToken(g);}
          }
        }
      }else{
        laserMesh.visible=!1;g.lockT=0;
        trSpot.mat.uniforms.uColor.value.setRGB(.58,.84,1);
        trSpot.mat.uniforms.uGain.value=.18;
        g.yaw+=dt*.55;head.rotation.y=g.yaw;gun.rotation.x*=Math.exp(-5*dt);
        let bl=.5+.5*Math.sin(g.sweepP*4);
        lensMat.color.setRGB(7+3*bl,3.5,.5);
      }
      let sb=.4+.6*(Math.sin(g.sweepP*(g.mode==="engage"?10:3))>0?1:0);
      beaconMat.color.setRGB(12*sb,1.5*sb,.3*sb);
    }
  };
  if(preview){
    trSpot.mesh.visible=false;
    Object.assign(preview,{head,gun,radar,brlL,brlR,beaconMat,lensMat});
  }
  return g;
}
for(let k=0;k<Bi.poolTurrets;k++){let C=makeTurret(k);tr.push(C),s.add(C.rig.group)}
function makeBossTitan(idx){
  let s=n,o=e,model=igKit.commander();
  const {root,hull,eyeMat,domeMat,ventMat,laserMesh,laserMat,shieldL,shieldR,domeCage,legs,podR,podMuzzle,yokeL,cannonL,cBrlA,cBrlB,muzzleNode}=model;
  root.visible=false;
  let eyeSpot=mkSpotCone(.38,4.1,[1,.034,.012],.16);eyeSpot.mesh.position.set(0,-.194,1.86);hull.add(eyeSpot.mesh);
  let domeW=new K,eyeW=new K,shLW=new K,shRW=new K,pA=new K,pB=new K,muzzleW=new K,podW=new K,aimDir=new K,tmpV=new K;
  let bCfg=Bi.boss;
  let g={
    id:0,type:"boss",isBoss:!0,pos:root.position,alive:!1,hp:bCfg.hp,maxHp:bCfg.hp,active:!1,
    rig:{group:root,model},yaw:0,home:new K,goal:new K,lastKnown:new K,sensor:new K,fwd:new K(0,0,1),muzzle:new K,
    speed:0,stride:0,lastStepSign:0,strafeDir:1,strafeT:2,
    mode:"patrol",los:!1,seeT:0,noSeeT:0,exposure:0,senseT:0,modeT:0,passive:!1,hasToken:!1,
    path:null,wp:0,planT:0,atk:"idle",atkT:0,cool:1,salvoCool:3.2,shots:0,recoil:0,recA:0,recB:0,altShot:0,
    staggerP:0,staggerR:0,dieT:0,dieDir:1,sink:0,smokeT:0,sparkT:0,scale:slDock.scale,
    damage(amt,pt,dir,part){
      if(!g.alive)return!1;
      g.hp-=amt;
      s.events.emit("enemy:hit",{enemy:g,point:pt,part:part||"body"});
      g.staggerP=Math.min(.22,g.staggerP+(part==="weak"?.12:.04));
      g.staggerR+=(o()-.5)*.08;
      f.provoke(g);
      if(g.hp<=0){
        g.alive=!1;g.dieT=0;g.dieDir=o()<.5?-1:1;
        f.releaseToken(g);
        laserMesh.visible=!1;eyeSpot.mesh.visible=!1;
        model.emitter.getWorldPosition(domeW);
        try{s.fx&&s.fx.explosion&&s.fx.explosion(domeW,2.0)}catch{}
        try{s.fx&&s.fx.sparks&&s.fx.sparks(domeW,Qy,24)}catch{}
        s.events.emit("enemy:killed",{enemy:g,pos:g.pos,type:"boss"});
        f.addWreck(g);
        return!0;
      }
      return!1;
    },
    _activate(pos,opts={}){
      g.active=!0;g.alive=!0;g.isBoss=!0;g.sink=0;g.dieT=0;g.hasToken=!1;
      g.scale=opts.scale||slDock.scale;
      root.scale.setScalar(g.scale);
      g.hp=opts.hp||bCfg.hp;
      g.maxHp=g.hp;
      g.passive=!!opts.passive;
      g.pos.copy(pos);
      g.pos.y=s.physics.groundHeight(pos.x,pos.z,pos.y+1.2);
      g.home.copy(g.pos);g.goal.copy(g.pos);
      g.yaw=opts.yaw??(opts.target?Math.atan2(opts.target.x-g.pos.x,opts.target.z-g.pos.z):o()*6.283);
      root.rotation.y=g.yaw;g.speed=0;g.stride=0;g.lastStepSign=0;
      g.mode=opts.state==="alert"?"engage":"patrol";g.modeT=12;
      g.lastKnown.copy(opts.target||(s.player?s.player.pos:pos));
      g.los=!1;g.seeT=g.noSeeT=g.exposure=g.senseT=0;
      g.path=null;g.wp=0;g.planT=0;g.atk="idle";g.atkT=0;g.cool=.8;g.salvoCool=2.6;g.shots=0;
      g.recoil=g.recA=g.recB=g.staggerP=g.staggerR=0;g.strafeDir=o()<.5?-1:1;g.strafeT=2+o()*2;
      g.sparkT=.2;g.smokeT=0;
      hull.position.set(0,(1.18+120/137),0);hull.rotation.set(0,0,0);
      yokeL.rotation.set(0,0,0);cannonL.rotation.set(0,0,0);podR.rotation.set(0,0,0);
      model.deploy(0,1,0,0);
      shieldL.rotation.set(0,0,0);shieldR.rotation.set(0,0,0);
      model.uniforms.uInspect.value=0;model.walk(0,0);g.altShot=0;model.animate(0,1,0,0);
      eyeMat.color.setRGB(12,.063,.012);
      domeMat.color.setRGB(15,4.8,.35);
      ventMat.color.setRGB(11,2.4,.22);
      eyeSpot.mesh.visible=!0;laserMesh.visible=!1;
      root.visible=!0;
    },
    _deactivate(){
      g.active=!1;g.alive=!1;f.releaseToken(g);eyeSpot.mesh.visible=!1;laserMesh.visible=!1;root.visible=!1;
    },
    _raycast(ro,rd,maxD,out){
      let hit=!1,sc=g.scale,sn=Math.sin(g.yaw),cs=Math.cos(g.yaw);
      model.emitter.getWorldPosition(domeW);
      if(KS(ro,rd,domeW,.632*sc,maxD,out)){out.part="weak";out.enemy=g;hit=!0;}
      model.lens.getWorldPosition(eyeW);
      if(KS(ro,rd,eyeW,.237*sc,maxD,out)){out.part="weak";out.enemy=g;hit=!0;}
      pA.set(g.pos.x-sn*.85*sc,g.pos.y+2.236*sc,g.pos.z-cs*.85*sc);
      pB.set(g.pos.x+sn*.85*sc,g.pos.y+2.236*sc,g.pos.z+cs*.85*sc);
      if(ZS(ro,rd,pA,pB,.92*sc,maxD,out)){if(!hit){out.part="body";out.enemy=g;hit=!0;}}
      shLW.set(g.pos.x+cs*1.08*sc,g.pos.y+2.076*sc,g.pos.z-sn*1.08*sc);
      if(KS(ro,rd,shLW,.56*sc,maxD,out)){if(!hit){out.part="body";out.enemy=g;hit=!0;}}
      shRW.set(g.pos.x-cs*1.08*sc,g.pos.y+2.076*sc,g.pos.z+sn*1.08*sc);
      if(KS(ro,rd,shRW,.56*sc,maxD,out)){if(!hit){out.part="body";out.enemy=g;hit=!0;}}
      for(let l of legs){
        l.knee.getWorldPosition(pA);l.ankle.getWorldPosition(pB);
        if(KS(ro,rd,pB,.399*sc,maxD,out)){hit=true;out.enemy=g;out.part="body"}
        if(ZS(ro,rd,pA,pB,.219*sc,maxD,out)){hit=true;out.enemy=g;out.part="body"}
        l.hip.getWorldPosition(pB);
        if(ZS(ro,rd,pA,pB,.232*sc,maxD,out)){hit=true;out.enemy=g;out.part="body"}
      }
      for(const mount of [podR,cannonL]){
        mount.getWorldPosition(pA);pB.set(0,0,mount===podR?.84:1.04);mount.localToWorld(pB);
        if(ZS(ro,rd,pA,pB,.327*sc,maxD,out)){hit=true;out.enemy=g;out.part="body"}
      }
      for(let panel of [shieldR,shieldL]){
        panel.children[0].getWorldPosition(pA);
        if(KS(ro,rd,pA,.436*sc,maxD,out)){hit=true;out.enemy=g;out.part="body"}
      }
      return hit;
    },
    _update(dt){
      if(!g.active)return;
      let sc=g.scale;
      if(typeof model!=="undefined" && model.lod && s.camera)model.lod(g.pos.distanceToSquared(s.camera.position),s.quality?.name==="low");
      if(!g.alive){
        laserMesh.visible=!1;eyeSpot.mesh.visible=!1;
        if(g.sink>0){g.sink+=dt;g.pos.y-=.22*dt;g.sink>3.4&&f.retire(g);return;}
        g.dieT+=dt;
        let t0=Math.min(1,g.dieT/1.05),ease=t0*t0;
        hull.position.y=(1.18+120/137)*(1-ease*.64);
        hull.rotation.x=ease*.24;
        hull.rotation.z=ease*.22*g.dieDir;
        shieldL.rotation.z=-ease*.26;shieldR.rotation.z=ease*.26;
        cannonL.rotation.x=ease*.58;podR.rotation.x=ease*.45;
        model.walk(0,0,ease);model.animate(f.t,1,0,0,0);
        if(g.dieT>.98&&g.dieT-dt<=.98){
          s.events.emit("enemy:step",{pos:g.pos,type:"mech",enemy:g,speed:7,crash:!0});
          try{s.fx&&s.fx.dust&&s.fx.dust(g.pos,Qy)}catch{}
        }
        let arc=g.dieT<6&&Math.sin(g.dieT*29)*Math.sin(g.dieT*53)>.65?1:0;
        eyeMat.color.setRGB(.2,.04,.03);
        domeMat.color.setRGB(.4+arc*8,.12+arc*2.4,.04);
        ventMat.color.setRGB(.2+arc*4,.06+arc*1.1,.02);
        if(g.dieT<7){
          g.smokeT-=dt;
          if(g.smokeT<=0){
            g.smokeT=.14;
            tmpV.set(g.pos.x+(o()-.5)*.6,g.pos.y+1.6*sc,g.pos.z+(o()-.5)*.6);
            try{s.fx&&s.fx.smoke&&s.fx.smoke(tmpV,{size:.65,life:1.8,color:1513499,rise:1.2})}catch{}
          }
        }
        return;
      }
      g.sensor.set(g.pos.x,g.pos.y+2.17*sc,g.pos.z);
      g.fwd.set(Math.sin(g.yaw),0,Math.cos(g.yaw));
      f.think(g,dt,.32);
      let pl=s.player,targetPos=pl&&pl.alive!==!1&&g.mode==="engage"?pl.pos:g.lastKnown;
      let dx=targetPos.x-g.pos.x,dz=targetPos.z-g.pos.z;
      let dist=Math.hypot(dx,dz)||.001;
      let wantYaw=g.yaw,moveX=0,moveZ=0,moveSpd=0;
      if(!g.passive&&pl&&pl.alive!==!1&&(g.mode==="engage"||g.mode==="investigate"||g.mode==="search")){
        wantYaw=Math.atan2(dx,dz);
        g.planT-=dt;
        if(g.mode!=="engage"||!g.los||dist>18){
          // Never request foot-soldier paths outside the open apron.
          const h=dist>1e-4?1/dist:0;
          moveX=dx*h;moveZ=dz*h;moveSpd=Math.min(dist,(bCfg.runSpeed||3.1)*.82);
        }else{
          g.strafeT-=dt;
          if(g.strafeT<=0){g.strafeT=2.2+o()*2;g.strafeDir=-g.strafeDir;}
          let sx=-dz/dist*g.strafeDir,sz=dx/dist*g.strafeDir;
          if(dist<8.5){moveX=-dx/dist*.6+sx*.55;moveZ=-dz/dist*.6+sz*.55;}
          else{moveX=sx;moveZ=sz;}
          let ml=Math.hypot(moveX,moveZ)||1;moveX/=ml;moveZ/=ml;
          moveSpd=g.atk==="burst"?(bCfg.strafeSpeed||1.8)*.5:(bCfg.strafeSpeed||1.8)*.88;
        }
      }else if(!g.passive){
        let hx=g.home.x-g.pos.x,hz=g.home.z-g.pos.z,hd=Math.hypot(hx,hz);
        if(hd>2){wantYaw=Math.atan2(hx,hz);moveX=hx/hd;moveZ=hz/hd;moveSpd=bCfg.patrolSpeed||1.5;}
      }
      if(g.reefCast?.move)moveSpd=0;
      if(moveSpd>.05){
        let ox=g.pos.x,oz=g.pos.z,x=ox-g.home.x,z=oz-g.home.z;
        let tx=x+moveX*moveSpd*dt,tz=z+moveZ*moveSpd*dt;
        const rad=Math.hypot(tx,tz),limit=slDock.travel;
        if(rad>limit){
          let nx=tx/rad,nz=tz/rad;
          // Slide along the circle when pursuing a distant target, without spinning the feet in place.
          const phi=Math.atan2(nx,nz)+g.strafeDir*dt*.29*Math.max(0,moveX*nx+moveZ*nz);
          tx=limit*Math.sin(phi);tz=limit*Math.cos(phi)
        }
        g.pos.x=g.home.x+tx;g.pos.z=g.home.z+tz;
        moveSpd=Math.hypot(g.pos.x-ox,g.pos.z-oz)/Math.max(dt,.001)
      }
      g.pos.y=s.physics.groundHeight(g.pos.x,g.pos.z,g.pos.y+1.2);
      g.speed+=(moveSpd-g.speed)*Math.min(1,dt*6.5);
      let dyaw=O5(wantYaw,g.yaw);
      g.yaw+=Math.max(-1.65*dt,Math.min(1.65*dt,dyaw));
      root.rotation.y=g.yaw;
      if(g.speed>.15){
        g.stride+=g.speed*2.2*dt;
        let sgn=Math.sin(g.stride)>=0?1:-1;
        if(g.lastStepSign&&sgn!==g.lastStepSign)s.events.emit("enemy:step",{pos:g.pos,type:"mech",enemy:g,speed:g.speed+1.5});
        g.lastStepSign=sgn;
      }else g.stride*=Math.exp(-5*dt);
      let amp=Math.min(.42,g.speed*.14);
      model.walk(g.stride,amp/.42);
      hull.position.y=(1.18+120/137)+Math.abs(Math.sin(g.stride*2))*amp*.09;
      let engaged=!g.passive&&g.mode==="engage"&&g.los&&pl&&pl.alive!==!1;
      let aimPitch=0;
      if(engaged&&pl){
        let dy=(pl.pos.y+1.1)-(g.pos.y+2.726*sc);
        aimPitch=Math.max(-.45,Math.min(.45,-Math.atan2(dy,dist)));
      }
      yokeL.rotation.y+=(Math.max(-.38,Math.min(.38,dyaw*.7))-yokeL.rotation.y)*Math.min(1,dt*6);
      cannonL.rotation.x+=(aimPitch-cannonL.rotation.x)*Math.min(1,dt*7)+g.recoil*.12;
      podR.rotation.x+=(aimPitch*.6-podR.rotation.x)*Math.min(1,dt*5);
      podR.rotation.y+=(Math.max(-.22,Math.min(.22,dyaw*.35))-podR.rotation.y)*Math.min(1,dt*5);
      g.cool=Math.max(0,g.cool-dt);
      // Special attacks are committed once per tick after the articulated pose is up to date.
      g.recoil*=Math.exp(-14*dt);g.recA*=Math.exp(-18*dt);g.recB*=Math.exp(-18*dt);
      g.staggerP*=Math.exp(-8*dt);g.staggerR*=Math.exp(-8*dt);
      model.deploy(engaged?1:0,dt,g.recA,g.recB);
      hull.rotation.x=-g.staggerP+Math.sin(f.t*2.1)*.012;
      hull.rotation.z=g.staggerR+Math.sin(g.stride)*amp*.04;
      shieldL.rotation.z=Math.sin(g.stride)*amp*.06;shieldR.rotation.z=-Math.sin(g.stride)*amp*.06;
      domeCage.rotation.y=0;
      let showLaser=false;
      laserMesh.visible=showLaser;
      if(showLaser){
        laserMesh.scale.set(g.atk==="tele"||g.atk==="burst"?1.6:.85,g.atk==="tele"||g.atk==="burst"?1.6:.85,Math.min(40,dist)/sc);
        laserMat.opacity=g.atk==="tele"||g.atk==="burst"?.9:.42;
      }
      let pulse=.88+.18*Math.sin(f.t*5.5)+(g.atk!=="idle"?.28:0);
      domeMat.color.setRGB(6.7*pulse,2.1*pulse,.14*pulse);
      eyeMat.color.setRGB(12*pulse,.064*pulse,.009*pulse);model.animate(f.t,pulse,g.recA+g.recB+(g.atk==="tele"?g.reefCast?.wind||0:0),g.atk==="charge"?g.reefCast?.wind||0:0);
      ventMat.color.setRGB(11*pulse,2.4*pulse,.22*pulse);
      eyeSpot.mat.uniforms.uColor.value.setRGB(1.65,.22,.08);
      eyeSpot.mat.uniforms.uGain.value=engaged?.26:.18;
      g.sparkT-=dt;
      if(g.sparkT<=0){
        g.sparkT=engaged?.24:.5;
        tmpV.set(g.pos.x-Math.sin(g.yaw)*.08*sc,g.pos.y+3.296*sc,g.pos.z-Math.cos(g.yaw)*.08*sc);
        try{s.fx&&s.fx.sparks&&s.fx.sparks(tmpV,Qy,2)}catch{}
      }
    }
  };
  return g;
}

const reefWreck=slReefWrecks(n,f),reefAct=slReefPowers(n,f,s);
const wakeLive=wakeFleet(ut,n);
const tideUnits=slTideWorks(ut,n),tideRoster=new Set(["warden", "hound", "gull", "wasp", "turret"]);
for(let units of [d,m,wd,ws,tr])for(let unit of units)if(tideRoster.has(unit.type))tideUnits.install(unit);
let bt=[makeBossTitan(0)];
  s.add(bt[0].rig.group);   let x=[];
  for(let k=0;
  k<Bi.maxBolts;
  k++)x.push({
    on:!1,life:0,len:0,pos:new K,dir:new K,from:new K
  });
  let v=new io(.016,.03,1,6,1);
  v.rotateX(Math.PI/2),v.translate(0,0,-.5);
  let y=n.mats.emissive(16738858,14),b=y&&y.isMeshBasicMaterial?y:new An({
    color:new Qe(16738858).multiplyScalar(14)
  }),g=new Wo(v,b,Bi.maxBolts);
  g.frustumCulled=!1,g.castShadow=!1,g.receiveShadow=!1,g.count=0,g.instanceMatrix.setUsage(Ao),s.add(g);
  let E={
    point:new K,normal:new K,dist:0,surface:"concrete",enemy:null,part:null,dir:new K,from:"enemy"
  };
  function M(k){
    let C=n.player,A=0;
    for(let F=0;
    F<x.length;
    F++){
      let H=x[F];
      if(!H.on)continue;
      let N=Bi.gull.boltSpeed*k;
      H.life-=k;
      let Z=n.physics.raycast(H.pos,H.dir,N),Q=Z?Z.dist:N;
      let contact=null;
      if(n.squad?.enabled)contact=n.squad.impactTarget(H.pos,H.dir,Q);
      else if(C&&C.alive!==!1){
        JS.copy(H.pos).addScaledVector(H.dir,Q);
        nT.set(C.pos.x,C.pos.y+.35,C.pos.z);
        iT.set(C.pos.x,C.pos.y+(C.crouching?1:1.5),C.pos.z);
        if(jD(H.pos,JS,nT,iT)<.36*.36)contact=C;
      }
      if(contact){
        contact.damage(H.dmg||Bi.gull.boltDamage,H.from),H.on=!1;
        continue
      }
      if(Z){
        E.point.copy(Z.point),E.normal.copy(Z.normal),E.dist=Z.dist,E.surface=Z.surface,E.dir.copy(H.dir),n.events.emit("impact",E),H.on=!1;
        continue
      }
      if(H.life<=0){
        H.on=!1;
        continue
      }
      H.pos.addScaledVector(H.dir,N),H.len=Math.min(1.5,H.len+N),QS.setFromUnitVectors(ZD,H.dir),tT.set(1,1,Math.max(.2,H.len)),eT.compose(H.pos,QS,tT),g.setMatrixAt(A++,eT)
    }(A||g.count)&&(g.count=A,g.instanceMatrix.needsUpdate=!0)
  }
  let _=null,T=!1,w=0,S=new K,R=0;
  function z(k){
    if(!T){
      T=!0;
      try{
        _=n.render&&n.render.lightPool&&n.render.lightPool.acquire?n.render.lightPool.acquire():null
      }catch{
        _=null
      }
      _&&_.light&&(_.light.color.setRGB(1,.9,.75),_.light.distance=9)
    }
    if(!_||!_.light)return;
    let C=null,A=3600,F=n.camera?n.camera.position:null;
    for(let N of t){
      if(N.type!=="gull"||!N.alive)continue;
      let Z=F?N.pos.distanceToSquared(F):0;
      Z<A&&(A=Z,C=N)
    }
    let H=0;
    if(C){
      if(w-=k,w<=0){
        w=.1;
        let N=C.yaw+C.gy,Z=Math.cos(C.gp);
        nb.set(Math.sin(N)*Z,-Math.sin(C.gp),Math.cos(N)*Z).normalize();
        let Q=n.physics.raycast(C.sensor,nb,14);
        S.copy(C.sensor).addScaledVector(nb,(Q?Q.dist:8)-.6),R=Q?1:.3
      }
      H=26*R,_.light.position.lerp(S,1-Math.exp(-12*k))
    }
    _.light.intensity+=(H-_.light.intensity)*(1-Math.exp(-8*k))
  }
  let I=1,L=0,U={
    list:t,TUNE:Bi,
    exhibitRig(key){if(tideRoster.has(key))return tideUnits.build(key,true);
      const fittings={};
      let unit=key==='gull'?XS(f,h,u,0):key==='hound'?jS(f,p,u,0):key==='wasp'?makeWasp(0,fittings):
        key==='warden'?makeWarden(0,fittings):key==='turret'?makeTurret(0,fittings):null;
      if(!unit)throw Error('No display rig for '+key);
      return slExhibit(ut,key,unit.rig,unit.lens,u,fittings);
    },spawn(k,C,A={}){
      let F=k==="gull"?d:k==="hound"?m:k==="wasp"?ws:k==="warden"?wd:k==="mech"?mc:k==="turret"?tr:k==="boss"?bt:null;
      if(!F)return null;
      let H=null;
      for(let N of F)if(!N.active){
        H=N;
        break
      }
      if(!H&&(k==="hound"||k==="warden"||k==="mech")&&i.length){
        let N=i.find(q0=>q0.type===k&&!q0.alive)||i.find(q0=>q0.type===k);
        if(N){
          f.retire(N);
          H=N
        }
      }
      return H?(H.id=I++,H.crewFocus=null,t.push(H),H._activate(C,A),slReefApply(H,Bi,true),reefAct.reset(H),wakeLive.start(H),n.events.emit("enemy:spawn",{
        enemy:H
      }),H):null
    },raycast(k,C,A=300,seen=null){
      let F=null;
      for(let H=0;
      H<t.length;
      H++){
        let N=t[H];
        if(!N.alive||seen?.has(N))continue;
        let Z=N.pos.x-k.x,Q=N.pos.y+(N.type==="boss"?3.34:N.type==="mech"?1.2:N.type==="warden"?.95:N.type==="turret"?.75:N.type==="hound"?.6:0)-k.y,W=N.pos.z-k.z,J=Z*C.x+Q*C.y+W*C.z;
        let pad=N.type==="boss"?6.36:2.35,r2=N.type==="boss"?41:N.type==="warden"?5.14:N.type==="mech"?3.6:1.7;
        J<-pad||J>A+pad||Z*Z+Q*Q+W*W-J*J>r2||(F||(F={
          dist:1/0,point:new K,normal:new K,enemy:null,part:"body"
        }),N._raycast(k,C,A,F))
      }
      return F&&F.enemy?F:null
    },releaseDistant(members){
      // A long cargo route can leave several patrols in previous districts.
      // Recycle only off-screen units that no crew member is near; this does
      // not emit a kill, create a wreck or credit a player.
      for(let j=t.length-1;j>=0;j--){
        const unit=t[j];
        if(!unit.alive||unit.isBoss||unit.passive||unit.mode==="engage")continue;
        if(members.some(m=>m.alive&&!m.retired&&m.pos.distanceToSquared(unit.pos)<74**2))continue;
        const clip=unit.pos.clone().project(n.camera);
        if(clip.z>=-1&&clip.z<=1&&Math.abs(clip.x)<1.1&&Math.abs(clip.y)<1.1)continue;
        f.releaseToken(unit);
        f.retire(unit);
      }
    },aliveCount(){
      let k=0;
      for(let C of t)C.alive&&k++;
      return k
    },clear(){
      wakeLive.clear();
      for(const unit of t){
        unit.crewFocus=null;
        reefAct.endCast(unit);
        reefWreck.remove(unit)
      }
      for(let k of d)k.active&&k._deactivate();
      for(let k of m)k.active&&k._deactivate();
      for(let k of ws)k.active&&k._deactivate();
      for(let k of wd)k.active&&k._deactivate();
      for(let k of mc)k.active&&k._deactivate();
      for(let k of tr)k.active&&k._deactivate();
      for(let k of bt)k.active&&k._deactivate();
      t.length=0,i.length=0,f.tokens=0;
      for(let k of x)k.on=!1;
      g.count=0,_&&_.light&&(_.light.intensity=0)
    },alert(k,C=40){
      for(let A of t)!A.alive||A.passive||A.mode==="engage"||A.pos.distanceToSquared(k)>C*C||(A.lastKnown.copy(k),A.lastKnown.y=Math.max(0,k.y-1.6),A.mode==="patrol"&&n.events.emit("enemy:alert",{
        enemy:A,noise:!0
      }),A.mode="investigate",A.modeT=9+e()*4)
    },update(k){
      if(k<=0)return;
      k>.05&&(k=.05),f.t+=k,L-=k;
      let C=n.player;
      if(C){
        let A=C.vel?Math.hypot(C.vel.x,C.vel.z):C.speed||0;
        f.playerSpeed+=(A-f.playerSpeed)*(1-Math.exp(-6*k))
      }
      for(let A=t.length-1;
      A>=0;
      A--){
 const actor=t[A];if(!actor?.active)continue;
 const frame=actor.alive?k*(n.game?.orbs?.slow(actor)??1):k;
 if(!actor.reefLanded)actor._update(frame);if(actor.reefCast)reefAct.tick(actor,frame);
 if(actor.active)wakeLive.apply(actor);
 if(!actor.alive&&actor.active)reefWreck.tick(actor,k);
}
      wakeLive.tick(k);
      M(k),z(k)
    },debug:{
      ctx:f,gulls:d,hounds:m,wrecks:i,bolts:x,mats:u,tris:{
        gull:h.tris+h.extra.tris,hound:p.tris
      }
    }
  };
  return n.events.on("weapon:fire",k=>{
    if(L>0)return;
    L=.3;
    let C=k&&(k.origin||k.muzzle)||n.player&&n.player.pos;
    C&&U.alert(C,Bi.hearRadius)
  }),n.events.on("explosion",k=>{
    k&&k.pos&&U.alert(k.pos,30)
  }),n.events.on("game:state",k=>{
    k&&k.state==="title"&&U.clear()
  }),U
}
var rc=new K,ac=new K,lc=new K;
function jD(n,e,t,i){
  rc.copy(e).sub(n),ac.copy(i).sub(t),lc.copy(n).sub(t);
  let s=rc.dot(rc),o=ac.dot(ac),r=ac.dot(lc),a,l;
  if(s<=1e-9&&o<=1e-9)return lc.dot(lc);
  if(s<=1e-9)a=0,l=Math.min(1,Math.max(0,r/o));
  else{
    let h=rc.dot(lc);
    if(o<=1e-9)l=0,a=Math.min(1,Math.max(0,-h/s));
    else{
      let p=rc.dot(ac),d=s*o-p*p;
      a=d>1e-9?Math.min(1,Math.max(0,(p*r-h*o)/d)):0,l=(p*a+r)/o,l<0?(l=0,a=Math.min(1,Math.max(0,-h/s))):l>1&&(l=1,a=Math.min(1,Math.max(0,(p-h)/s)))
    }
  }
  let c=lc.x+rc.x*a-ac.x*l,u=lc.y+rc.y*a-ac.y*l,f=lc.z+rc.z*a-ac.z*l;
  return c*c+u*u+f*f
}
async function KD(n){
  let e=await W5(n);
  n.enemies=e;
  let t=(l,c,u)=>new K(l,c,u),i=n.params.eshow||"both",s=[3,1.45,3.9],o=[.5,.95,0],r=2.6;
  if(i==="gull")e.spawn("gull",t(0,1.6,0),{
    passive:!0,hover:1.6,patrolRadius:.02,yaw:.7
  }),s=[1.25,1.95,1.45],o=[0,1.52,0],r=1.2;
  else if(i==="hound")e.spawn("hound",t(0,0,0),{
    passive:!0,yaw:.9,patrolLine:[t(1.6,0,1.3),t(-1.6,0,-1.3)]
  }),s=[2.1,1,2.3],o=[.5,.62,.4],r=1.25;
  else if(i==="fight")e.spawn("hound",t(-7,0,-9),{
    state:"alert"
  }),e.spawn("hound",t(8,0,-7),{
    state:"alert"
  }),e.spawn("hound",t(0,0,-14),{
    state:"alert"
  }),e.spawn("gull",t(-5,6,-13),{
    state:"alert"
  }),e.spawn("gull",t(9,6,-11),{
    state:"alert"
  }),s=[5,2.6,10],o=[0,2.2,-5],r=7;
  else if(i==="dead"){
    let l=e.spawn("hound",t(0,0,0),{
      passive:!0,yaw:.8
    }),c=e.spawn("gull",t(-1.6,3.4,-.5),{
      passive:!0,hover:3.4,patrolRadius:.02
    });
    e.spawn("hound",t(2.2,0,-1.6),{
      passive:!0,yaw:-.6,patrolLine:[t(2.2,0,-1.6),t(3.4,0,-3)]
    });
    for(let u=0;
    u<30;
    u++)e.update(1/60);
    l.damage(999,l.pos,t(.6,0,-.8),"body");
    for(let u=0;
    u<110;
    u++)e.update(1/60);
    c.damage(999,c.pos,t(0,0,1),"body"),s=[2.6,1.3,3.2],o=[0,.5,0],r=.42
  }else e.spawn("gull",t(-.9,2.2,-.2),{
    passive:!0,hover:2.2,patrolRadius:.25,yaw:.5
  }),e.spawn("hound",t(.2,0,.6),{
    passive:!0,yaw:1.2,patrolLine:[t(2.6,0,1.2),t(-1.8,0,.2)]
  });
  n.params.epre!=null&&(r=+n.params.epre);
  for(let l=0,c=Math.round(r*60);
  l<c;
  l++)e.update(1/60);
  let a=!!n.params.efreeze;
  return{
    cam:s,target:o,update(l){
      a||e.update(l)
    }
  }
}
