async function ov(n){
  let e=n.params||{},t=document.getElementById("view"),i=new Qp({
    canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!0,stencil:!1
  });
  i.outputColorSpace=In,i.toneMapping=Cs,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=Bf,i.shadowMap.autoUpdate=!1,i.autoClear=!1,i.info.autoReset=!1,i.setClearColor(0,1);
  let s=i.getContext(),o={
    post:!1,shadow:!1,sky:!1,other:0
  };
  i.debug.onShaderError=(G,te,oe,ee)=>{
    let le="",xe="";
    try{
      le=G.getShaderSource(ee)||"",xe=(G.getShaderInfoLog(ee)||"")+" "+(G.getShaderInfoLog(oe)||"")+" "+(G.getProgramInfoLog(te)||"")
    }catch{}
    let j="material";
    le.includes(iv)?(o.post=!0,j="post pass "+(le.match(/SALTLINE_POST (\S+)/)||[])[1]):le.includes("SALTLINE_SKY")?(o.sky=!0,j="sky"):le.includes(JM)?(o.shadow=!0,j="material (soft shadow chunk active)"):o.other++,console.error(`[render] shader error in ${j
    }: ${xe.trim().slice(0,700)
    }`)
  };
  let r=new mr,a=new zn(zi.fov,16/9,.08,900);
  a.layers.set(Ia),a.rotation.order="YXZ",r.add(a);
  let l=new zn(zi.viewFov,16/9,.01,10);
  l.layers.set(Ro);
  let c=qM(),u=XM(c,n);
  r.add(u.mesh);
  let f=new Il(Z0.color,Z0.intensity);
  f.name="sun",f.castShadow=!0;
  let h=slShadowWindow(f),p=()=>Math.min(n.quality.shadow||2048,i.capabilities.maxTextureSize);
  f.shadow.mapSize.set(p(),p()),f.shadow.bias=-12e-5,f.shadow.normalBias=.02,f.shadow.radius=1,f.shadow.autoUpdate=!0,r.add(f,f.target),f.layers.enable(Ro);
  let d=!1;
  try{
    d=jM(h,{
      taps:20,searchTaps:8
    })
  }catch(G){
    console.warn("[render] soft shadows unavailable: "+G)
  }
  let m=6,x=[];
  for(let G=0;
  G<m;
  G++){
    let te=new Aa(16777215,0,12,2);
    te.userData={
      busy:!1,ttl:0,dur:0,peak:0,persistent:!1
    },te.layers.enable(Ro),r.add(te),x.push(te)
  }
  let v={
    lights:x,
    flash(G,te=16763008,oe=30,ee=10,le=.06){
      let xe=x.find(j=>!j.userData.busy)||x.filter(j=>!j.userData.persistent).sort((j,O)=>j.userData.ttl-O.userData.ttl)[0];
      xe&&(xe.position.copy(G),xe.color.set(te),xe.distance=ee,xe.intensity=oe,Object.assign(xe.userData,{
        busy:!0,ttl:le,dur:le,peak:oe,persistent:!1
      }))
    },acquire(){
      let G=x.find(te=>!te.userData.busy);
      return G?(G.userData.busy=!0,G.userData.persistent=!0,G.intensity=0,{
        light:G,release(){
          G.userData.busy=!1,G.userData.persistent=!1,G.intensity=0
        }
      }):null
    },update(G){
      for(let te of x){
        let oe=te.userData;
        oe.busy&&!oe.persistent&&(oe.ttl-=G,oe.ttl<=0?(oe.busy=!1,te.intensity=0):te.intensity=oe.peak*(oe.ttl/oe.dur))
      }
      // Only idle slots are borrowed. Flashes and persistent effects always
      // take priority. Reset previously lit slots on exit and level changes.
      for(let j=x.length-2;j<x.length;j++)if(!x[j].userData.busy)x[j].intensity=0;
      for(const site of n.level?.districts||[]){
        const pair=site.lamps;
        if(!pair)continue;
        const dx=a.position.x-(pair[0][0]+pair[1][0])*.5;
        const dz=a.position.z-(pair[0][2]+pair[1][2])*.5;
        const dist=dx*dx+dz*dz;
        if(dist>=24*24)continue;
        const weight=1-ks.smoothstep(dist,14*14,24*24);
        for(let j=0;j<2;j++){
          const light=x[x.length-1-j],lamp=pair[j];
          if(light.userData.busy)continue;
          light.position.set(lamp[0],lamp[1],lamp[2]);
          light.color.setHex(lamp[3]);light.distance=12;
          light.intensity=weight*lamp[4];
        }
        break
      }
    }
  },y=null;
  try{
    y=YM(i,u),r.environment=y.texture,r.environmentIntensity=n_
  }catch(G){
    console.error("[render] environment capture failed: "+(G&&G.stack||G))
  }
  const slMobile=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1;
function slTune(tier){
 const v={...tier};
 // On phones avoid both the half-float mirror pass and MSAA colour/depth
 // resolves. The post AA pass and the wet sky lobe remain active at every tier.
 if(n.display?.phone){
   v.msaa=0;
   v.planar=0;
 }else v.msaa=Math.max(0,Math.min(v.msaa|0,i.capabilities.maxSamples??4,slMobile?2:4));
 if(e.ao==="0")v.ao=false;
 if(e.vol==="0")v.volSteps=0;
 if(e.bloom==="0")v.bloom=false;
 if(e.mb==="1"||e.mb==="0")v.motionBlur=e.mb==="1";
 return v
}
n.quality=slTune(n.quality);
let b=new Xr(4,4);
  b.type=oo,b.minFilter=b.magFilter=Dn;
  let g=new Zn(4,4,{
    type:ro,format:$0,minFilter:x0,magFilter:x0,depthBuffer:!0,stencilBuffer:!1,depthTexture:b,samples:n.quality.msaa|0,generateMipmaps:!1
  }),E=null,M=e.post!=="0";
  if(e.ao==="0"&&(n.quality.ao=!1),e.vol==="0"&&(n.quality.volSteps=0),e.bloom==="0"&&(n.quality.bloom=!1),e.mb==="1"&&(n.quality.motionBlur=!0),M)try{
    E=t_(i,n,{
      noiseTex:c
    })
  }catch(G){
    M=!1,console.error("[render] post chain failed to initialise, using forward fallback: "+(G&&G.stack||G))
  }
  let _=!!(e.shot||e.show),T=!1,w={
    t:99,power:0,value:0
  };
  n.events&&n.events.on&&n.events.on("thunder",G=>{
    w.t=0,w.power=Math.min(1,G&&G.intensity||.6);
    let te=Math.PI*(.55+Math.random()*.9);
    u.material.uniforms.uFlashDir.value.set(Math.cos(te),.35+Math.random()*.3,Math.sin(te)*(Math.random()<.5?-1:1)).normalize()
  });
  const slAdapt=mode=>mode==="auto"&&!e.shot&&!e.show&&e.dynres!=="0";
let S={mode:slQMode(e),ceiling:n.quality.name,scale:1,enabled:slAdapt(slQMode(e)),acc:0,n:0,settle:3.5,upWait:4,upDelay:4,fast:0,floorHits:0};
function R(G){
 if(!S.enabled||!M||G>450||G<=0||document.hidden||n.game?.state==="paused"||n.game?.state==="title")return;
 S.settle-=G*.001;S.upWait-=G*.001;
 if(S.settle>0)return;
 S.acc+=G;S.n++;
 if(S.n<52&&S.acc<1000)return;
 const ms=S.acc/S.n;
 S.n=S.acc=0;
 const tiers=["low","medium","high","ultra"],idx=tiers.indexOf(n.quality.name),maxIdx=tiers.indexOf(S.ceiling);
 let scale=S.scale,next=null;
 if(ms>(slMobile?35:28)){
   S.fast=0;
   if(scale>.70){scale=Math.max(.70,scale-(ms>48?.20:.10));S.floorHits=0}
   else if(ms>39&&++S.floorHits>=2&&idx>0){next=tiers[idx-1];scale=.80}
   S.upWait=S.upDelay;S.upDelay=Math.min(10,S.upDelay*1.45);
 }else{
   S.floorHits=0;
   if(ms<(slMobile?23:18.5)&&S.upWait<=0){
     if(scale<1){scale=Math.min(1,scale+.10);S.upWait=1.6}
     else if(idx<maxIdx&&++S.fast>=5){next=tiers[idx+1];scale=.85;S.upWait=3}
     else S.upDelay=4;
   }else S.fast=0;
 }
 scale=Math.round(scale*100)/100;
 if(next){S.scale=scale;Q.setQuality({...jr[next]},"auto",true);n.events.emit("quality:auto",{name:next});return}
 if(scale!==S.scale){S.scale=scale;S.settle=.8;Q.resize()}
}
let z=[],I={},L=(G,te)=>{
    I[G]||(I[G]=1,console.error(te))
  },U={
    calls:0,tris:0
  },k=0,C=0;
  function A(){
    a.updateMatrixWorld(!0),l.matrixAutoUpdate=!1,l.matrixWorldAutoUpdate=!1,l.matrixWorld.copy(a.matrixWorld),l.matrixWorldInverse.copy(l.matrixWorld).invert()
  }
  function F(){
    i.toneMapping!==Of&&(i.toneMapping=Of),i.toneMappingExposure=.6*Q.exposure*(1-Math.min(1,Math.max(0,Q.post.fade))),i.setRenderTarget(null),i.clear(),i.shadowMap.needsUpdate=!0,i.render(r,a);
    if(l.layers.mask&&!n.squad?.seated){i.clearDepth();i.render(r,l)}
  }
  let H=new Il(new Qe(.78,.86,1),.9);
  H.name="viewmodel-key",H.castShadow=!1,H.layers.set(Ro),H.position.set(-.55,.75,.6),H.target.position.set(.1,-.1,-.4),a.add(H,H.target);
  let N=()=>{
    return !!(Q.interiorEnv&&slInteriorAt(n.level,a.position))
  };
  let lastSeat=false,lastCrew=0;
  function Z(G){
    // Moving geometry must never sample the previous car pose in the shadow map.
    const seated=!!n.squad?.seated,crew=n.squad?.epoch||0;
    const fresh=seated!==lastSeat||crew!==lastCrew||(seated&&n.squad.car?.moving);
    lastSeat=seated;lastCrew=crew;
    i.toneMapping!==Cs&&(i.toneMapping=Cs),i.toneMappingExposure=1,i.setRenderTarget(g),i.clear(!0,!0,!1),(fresh||n.quality.name==="ultra"||e.shot||(k&1)===0||!f.shadow.map)&&(i.shadowMap.needsUpdate=!0),i.render(r,a),T&&(E.copyDepth(b),i.setRenderTarget(g));
    if(l.layers.mask&&!seated){
      s.depthRange(0,.05);
      let te=r.environmentIntensity,oe=r.environment;
      const le=N();
      H.intensity=(Q.viewKey==null?.9:Q.viewKey)*(le?.55:1);
      le&&(r.environment=Q.interiorEnv),r.environmentIntensity=te*(le?i_/n_:1)*(Q.viewFill||1.1);
      try{
        i.render(r,l)
      }finally{
        s.depthRange(0,1),r.environmentIntensity=te,r.environment=oe
      }
    }
    if(E.run({
      hdr:g,camera:a,sun:f,dt:G,post:Q.post,exposure:Q.exposure,time:n.time?n.time.t:k/60,fast:_,thunder:w.value
    }),i.setRenderTarget(null),o.post)throw new Error("a post shader failed to compile")
  }
  let Q={
    renderer:i,scene:r,camera:a,viewCamera:l,sun:f,sky:u.mesh,sunDir:Z0.dir.clone(),lightPool:v,post:{
      damage:0,lowHealth:0,ads:0,flash:0,fade:0,saturation:1,focusDist:0,shake:0,wet:1
    },exposure:1,env:y?y.texture:null,interiorEnv:null,resolution:new We(4,4),depthTextureIsLive:!1,tune:E?E.TUNE:{},get advanced(){
      return M
    },get autoExposure(){
      return E?E.autoExposure:!1
    },set autoExposure(G){
      E&&(E.autoExposure=!!G)
    },get depthTexture(){
      if(!E)return null;
      T=!0;
      try{
        return E.ensureDepthCopy()
      }catch{
        return null
      }
    },addPrePass(G){
      z.push(G)
    },renderWorld(G,te){
      let oe=i.getRenderTarget(),ee=i.shadowMap.needsUpdate,le=i.toneMapping,xe=i.toneMappingExposure,j=G.layers.mask;
      G.layers.disable(Ro),i.shadowMap.needsUpdate=!1,i.toneMapping=Cs,i.toneMappingExposure=1;
      try{
        i.setRenderTarget(te),i.clear(),i.render(r,G)
      }finally{
        G.layers.mask=j,i.setRenderTarget(oe),i.shadowMap.needsUpdate=ee,i.toneMapping=le,i.toneMappingExposure=xe
      }
    },async onLevelReady(){
      i.shadowMap.needsUpdate=!0;
      try{
        J()
      }catch(G){
        console.error("[render] interior probe failed: "+(G&&G.stack||G))
      }try{
        if(M&&i.setRenderTarget(g),await i.compileAsync(r,a),Q.interiorEnv){
          let G=r.environment;
          r.environment=Q.interiorEnv;
          try{
            i.compile(r,l)
          }finally{
            r.environment=G
          }
        }
      }catch{}
      i.setRenderTarget(null),S.settle=3.5,S.acc=0,S.n=0
    },setQuality(G,mode=G.name,autoStep=false){
 n.quality=G=slTune(G);
 S.mode=mode,S.enabled=slAdapt(mode);
 if(!autoStep)Object.assign(S,{ceiling:G.name,scale:1,upWait:4,upDelay:4});
 Object.assign(S,{acc:0,n:0,floorHits:0,fast:0,settle:autoStep?2:3.5});
 i.shadowMap.needsUpdate=true;
 let te=p();
      f.shadow.mapSize.x!==te&&(f.shadow.mapSize.set(te,te),f.shadow.map&&(f.shadow.map.dispose(),f.shadow.map=null));
      let oe=G.msaa|0;
      g.samples!==oe&&(g.samples=oe,g.dispose()),E&&E.applyQuality(),Q.resize();
 n.events?.emit("quality:applied",{
        name:G.name,mode:S.mode
      })
    },resize(){
      let G=Math.max(2,t.clientWidth||window.innerWidth),te=Math.max(2,t.clientHeight||window.innerHeight),oe=Math.min(window.devicePixelRatio||1,2),ee=n.quality.scale||1;
      let le=ee*S.scale,xe=(slMobile?{
        low:86e4,medium:13e5,high:20e5,ultra:31e5
      }:{
        low:11e5,medium:17e5,high:26e5,ultra:40e5
      })[n.quality.name]||23e5;
 const slBase=G*oe*te*oe;
 le=Math.min(ee,Math.sqrt(xe/slBase),i.capabilities.maxTextureSize/Math.max(G*oe,te*oe))*S.scale;
 if(M){if(i.getPixelRatio()!==oe)i.setPixelRatio(oe);
 if(t.width!==Math.floor(G*oe)||t.height!==Math.floor(te*oe))i.setSize(G,te,!1);
        let O=Math.max(16,Math.round(G*oe*le)),q=Math.max(16,Math.round(te*oe*le));
        g.setSize(O,q),(b.image.width!==O||b.image.height!==q)&&(b.image.width=O,b.image.height=q,b.needsUpdate=!0),E&&E.resize(O,q),Q.resolution.set(O,q)
      }else i.setPixelRatio(oe*le),i.setSize(G,te,!1),Q.resolution.set(t.width,t.height);
      a.aspect=l.aspect=G/te,a.updateProjectionMatrix(),l.updateProjectionMatrix();
 n.events?.emit("quality:size",{
        name:n.quality.name
      })
    },frame(G){
      let te=performance.now();
      C&&R(te-C),C=te,k++,i.info.reset(),v.update(G);
      let oe=n.time?n.time.t:k/60;
      u.material.uniforms.uTime.value=oe,w.t+=G,w.value=w.t<.9?w.power*Math.exp(-w.t*5)*(.55+.45*Math.sin(w.t*47)*Math.sin(w.t*13+1))*.35:0,u.material.uniforms.uFlash.value=Math.max(0,w.value),A();
      slTrackShadow(f,a.position);
      n.level?.stream?.update(a,n.quality.name);
      for(let ee of z)try{
        ee(i,r,a)
      }catch(le){
        L("pre","[render] pre-pass threw: "+(le&&le.stack||le))
      }
      if(M)try{
        Z(G)
      }catch(ee){
        M=!1;
        try{
          s.depthRange(0,1),i.setRenderTarget(null)
        }catch{}
        console.error("[render] advanced pipeline disabled, falling back to forward rendering: "+(ee&&ee.stack||ee)),Q.resize()
      }
      M||F(),U={
        calls:i.info.render.calls,tris:i.info.render.triangles
      }
    },stats(){
      let G=i.info;
      return{
        calls:U.calls,tris:U.tris,geos:G.memory.geometries,tex:G.memory.textures,programs:G.programs?G.programs.length:0,res:[Q.resolution.x,Q.resolution.y],scale:S.scale,quality:n.quality.name,mode:S.mode,adaptive:S.enabled,advanced:M,softShadows:d,adapt:E&&e.shot?E.readAdapt():void 0
      }
    }
  },W=null;
  function J(){
    let G=n.level&&n.level.interiorBoxes;
    if(!G||!G.length){
      if(W?.out){W.out.dispose();W.out=null}
      Q.interiorEnv=null;
      return
    }
    let te=G[0],oe=te.probeX??(te.min.x+te.max.x)/2,ee=(te.min.z+te.max.z)/2,le=te.min.y+Math.min(2.4,(te.max.y-te.min.y)*.4);
    if(!W){
      let q=new Lc(128,{
        type:ro,generateMipmaps:!1
      });
      W={
        cubeRT:q,cam:new Dc(.15,300,q),pmrem:new Pa(i),out:null
      },W.cam.layers.set(Ia)
    }
    W.cam.position.set(oe,le,ee),W.cam.updateMatrixWorld(!0);
    let xe=i.toneMapping;
    i.toneMapping=Cs,u.material.uniforms.uEnv.value=1,i.shadowMap.needsUpdate=!0;
    try{
      n.level?.stream?.fullView();
      W.cam.update(i,r)
    }finally{
      u.material.uniforms.uEnv.value=0,i.toneMapping=xe,i.setRenderTarget(null)
    }
    W.out&&W.out.dispose(),W.out=W.pmrem.fromCubemap(W.cubeRT.texture),Q.interiorEnv=W.out.texture;
    let j=0,O=new Set;
    r.traverse(q=>{
      let ue=q.material?Array.isArray(q.material)?q.material:[q.material]:null;
      if(ue)for(let de of ue)!de||O.has(de)||!de.userData||de.userData.interior!==!0||!("envMap"in de)||(O.add(de),de.envMap=Q.interiorEnv,de.userData.keepEnvIntensity||(de.envMapIntensity=i_),de.needsUpdate=!0,j++)
    }),j&&console.log(`[render] interior probe assigned to ${j
    } material(s)`)
  }
  Q.captureInteriorProbe=J,Q.resize(),window.addEventListener("resize",()=>Q.resize());
  // Three restores its WebGL state first. Repaint GPU-only resources before
  // drawing the world again, even when the game is paused.
  t.addEventListener("webglcontextlost",event=>{
    event.preventDefault();
    Q.contextLost=true;
    n.game?.pause?.();
    // Detach render-target disposal hooks while they still refer to the
    // previous context. Otherwise a later resize deletes stale GL handles.
    g.dispose();
    E?.dispose();
    y?.dispose();y=null;
    if(W){W.out?.dispose();W.cubeRT.dispose();W.pmrem.dispose();W=null}
    Q.interiorEnv=Q.env=r.environment=null;
    f.shadow.map?.dispose();f.shadow.map=null;
    n.ground?.reflectionTarget?.dispose();
    n.mats?.releaseTargets?.();
    // Drop old VAO, instance and texture disposal callbacks as well. Three
    // uploads their retained CPU data again on the first visible frame.
    const buffers=new Set(),materials=new Set(),textures=new Set();
    r.traverse(node=>{
      if(node.isInstancedMesh)node.dispose();
      if(node.geometry)buffers.add(node.geometry);
      if(Array.isArray(node.material))node.material.forEach(m=>materials.add(m));
      else if(node.material)materials.add(node.material)
    });
    for(const geometry of buffers)geometry.dispose();
    for(const mat of materials){
      for(const value of Object.values(mat))if(value?.isTexture)textures.add(value);
      for(const uniform of Object.values(mat.uniforms||{}))if(uniform.value?.isTexture)textures.add(uniform.value);
      mat.dispose()
    }
    // Apron uniforms are injected by onBeforeCompile, outside mat.uniforms.
    for(const uniform of Object.values(n.ground?.uniforms||{}))if(uniform.value?.isTexture)textures.add(uniform.value);
    for(const tex of textures)if(!tex.isRenderTargetTexture)tex.dispose();
  });
  t.addEventListener("webglcontextrestored",()=>{
    try{
      C=0;S.settle=3.5;S.acc=S.n=0;
      i.setRenderTarget(null);i.shadowMap.needsUpdate=true;
      Q.resize();
      E?.resetHistory();
      n.mats?.restore?.();
      u.mesh.onBeforeRender();
      y=YM(i,u);r.environment=Q.env=y.texture;
      J();
      i.shadowMap.needsUpdate=true;
      n.events?.emit("render:restored");
    }finally{
      i.setRenderTarget(null);
      Q.contextLost=false;
    }
  });
  try{
    let G=new L0({
      color:8421504
    }),te=new ht(new R0(1,1,1),G);
    te.castShadow=te.receiveShadow=!0,te.position.set(0,.5,-3),r.add(te);
    let oe=()=>{
      A(),M?Z(.016):F()
    };
    try{
      oe()
    }catch(ee){
      M&&(M=!1,console.error("[render] advanced pipeline failed its self test, using forward fallback: "+(ee&&ee.message||ee)))
    }
    if(o.shadow&&d){
      KM(),d=!1,o.shadow=!1,i.shadowMap.type=lp,f.shadow.radius=2,G.dispose(),te.material=new L0({
        color:8421505
      }),console.warn("[render] soft shadow chunk rejected by the driver, using stock PCF");
      try{
        oe()
      }catch{
        M=!1
      }
    }
    if(o.sky&&console.error("[render] sky shader failed to compile"),r.remove(te),te.geometry.dispose(),G.dispose(),te.material.dispose(),!M){
      try{
        s.depthRange(0,1),i.setRenderTarget(null)
      }catch{}
      Q.resize()
    }
    k=0
  }catch(G){
    console.error("[render] self test threw: "+(G&&G.stack||G))
  }
  return Q
}
function ik(n){
  let e=new At;
  e.name="render-showcase";
  let t=f=>(e.add(f),f),i=new Gi(.42,48,24);
  for(let f=0;
  f<2;
  f++)for(let h=0;
  h<7;
  h++){
    let p=new L0({
      color:f?12170408:8006172,roughness:.06+h*.15,metalness:f?1:0
    }),d=new ht(i,p);
    d.position.set(-3.6+h*1.2,.42+f*1.05,f*-1.1),d.castShadow=d.receiveShadow=!0,t(d)
  }
  let s=[["paint_orange",-5.2,1.4,1.3,1.2,2.2],["steel_worn",4.6,1,.9,1,1.6],["paint_teal",5.6,.6,2.4,.9,3.6],["concrete",-2.2,.5,.5,2.6,3.2]];
  for(let[f,h,p,d,m,x]of s){
    let v=ns(Ei(p,d,m,.03,"bottom"),n.mats.get(f));
    v.position.set(h,0,x),v.rotation.y=h*.2,t(v)
  }
  for(let f=0;
  f<5;
  f++){
    let h=ns(Ei(.5,.5,.5,.02,"bottom"),n.mats.get("wood_pallet"));
    h.position.set(.5+f*.52,0,3.4+f%2*.04),t(h)
  }{
    let f=ns(Ei(.5,.5,.5,.02,"bottom"),n.mats.get("wood_pallet"));
    f.position.set(1.3,.5,3.42),f.rotation.y=.3,t(f)
  }
  let o=n.mats.get("concrete_dirty"),r=9,a=7.5,l=[[-14,-5.2],[-4.7,-1.6],[-1.1,1.9],[2.4,5.6],[6.3,14]];
  for(let[f,h]of l){
    let p=ns(ot(.4,a,h-f,"bottom"),o);
    p.position.set(r,0,(f+h)/2),t(p)
  }{
    let f=ns(ot(.4,1.2,28,"bottom"),o);
    f.position.set(r,a,0),t(f)
  }
  let c=[[-12,0,-9,6,4,.3],[-12,0,-3,6,4,.3],[-15,0,-6,.3,4,6.3],[-12,4,-6,6.6,.3,6.6]];
  for(let[f,h,p,d,m,x]of c){
    let v=ns(ot(d,m,x,"bottom"),n.mats.get("steel_dark"));
    v.position.set(f,h,p),t(v)
  }{
    let f=new ht(ot(2.4,.06,.06),n.mats.emissive(16756832,14));
    f.position.set(-12,3.6,-6),t(f)
  }{
    let f=new ht(new Gi(.06,12,8),n.mats.emissive(16726560,30));
    f.position.set(4.6,1.02,1.6),t(f)
  }
  return n.scene.add(e),{
    cam:[-8.5,1.7,4.2],target:[3,1.5,.4],update:()=>{
      let f=n.render.post,h=Math.round(n.camera.position.y*1e3)%10;
      f.damage=h===1?.8:0,f.lowHealth=h===2?.85:0,f.ads=h===3?1:0,f.flash=h===4?.35:0,f.fade=h===5?.5:0
    }
  }
}
