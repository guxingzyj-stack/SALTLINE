var p_={
  asphalt:{
    fn:"asphalt",size:1,tile:2,bump:1.6,hero:!0
  },concrete:{
    fn:"concrete",size:1,tile:3,bump:2.5
  },brick:{
    fn:"brick",size:.5,tile:1.8,bump:6
  },epoxy:{
    fn:"epoxy",size:.5,tile:4,bump:3
  },paint:{
    fn:"paint",size:1,tile:2.5,bump:2.5,p:[.5]
  },hull:{
    fn:"hull",size:.5,tile:4,bump:12
  },galv:{
    fn:"galv",size:.5,tile:1,bump:.8
  },metal:{
    fn:"metal",size:.5,tile:1,bump:.5,p:[1]
  },brushed:{
    fn:"brushed",size:.5,tile:.5,bump:.4
  },rust:{
    fn:"rust",size:.5,tile:1.2,bump:3
  },diamond:{
    fn:"diamond",size:.5,tile:.5,bump:2
  },corrugated:{
    fn:"corrugated",size:.5,tile:[.762,2.286],bump:19
  },chainlink:{
    fn:"chainlink",size:.5,tile:.5,bump:5
  },hazard:{
    fn:"hazard",size:.5,tile:1,bump:2.5
  },gunmetal:{
    fn:"gunmetal",size:.5,tile:.25,bump:.3,p:[.6]
  },anodized:{
    fn:"gunmetal",size:.5,tile:.25,bump:.25,p:[.2],seed:11
  },polymer:{
    fn:"polymer",size:.25,tile:.1,bump:.4
  },carbon:{
    fn:"carbon",size:.25,tile:.05,bump:.5
  },fabric:{
    fn:"fabric",size:.25,tile:.05,bump:.4
  },armor:{
    fn:"armor",size:.5,tile:.5,bump:.8
  },wood:{
    fn:"wood",size:.5,tile:1.2,bump:2.6
  },plastic:{
    fn:"plastic",size:.5,tile:1,bump:1
  },tarp:{
    fn:"tarp",size:.5,tile:1.5,bump:20
  },cardboard:{
    fn:"cardboard",size:.5,tile:1,bump:.8
  },rope:{
    fn:"rope",size:.25,tile:.1,bump:4
  },tire:{
    fn:"tire",size:.5,tile:[.5,.3],bump:7
  },glass:{
    fn:"glass",size:.5,tile:1.5,bump:1.5,p:[.3]
  },glass_dirty:{
    fn:"glass",size:.5,tile:1.5,bump:1.5,p:[1],seed:40
  },water:{
    fn:"water",size:.25,tile:4,bump:30
  }
},lk=[.42,.38,.5,0],nh=[.05,.62,.65,.7],La=[0,.7,.55,.5],ck=[.3,.6,.55,0],og=[.08,.62,.6,.5],m_=[.4,.5,.6,0],rg=[0,1,0,0],ag=[.22,.12,.35,.35],uk=[.14,.1,.8,.2],lg=[.07,.06,3,0],cg=[0,0,1,0],s0=(n,e={})=>({
  set:n,tint:0,color:16777215,rough:1,metal:1,wet:lk,macro:uk,nrm:1,...e
}),Dl=n=>s0("paint",{
  tint:1,color:n,wet:nh,macro:[.2,.16,.4,.45]
}),ug={
  asphalt:s0("asphalt",{
    wet:[.45,.3,.5,0],macro:ag
  }),concrete:s0("concrete",{
    macro:ag
  }),concrete_dirty:s0("concrete",{
    color:13616822,macro:[.3,.15,.35,.9]
  }),concrete_painted:s0("concrete",{
    tint:2,color:9343638,rough:.9,wet:[.15,.55,.6,.3],macro:[.14,.1,.5,.3]
  }),brick:s0("brick"),floor_epoxy:s0("epoxy",{
    wet:[.04,.75,.4,0],macro:[.12,.2,.45,.25]
  }),paint_red:Dl(8200729),paint_blue:Dl(2047846),paint_green:Dl(2906692),paint_yellow:Dl(12159516),paint_orange:Dl(11751962),paint_white:Dl(12172214),paint_grey:Dl(5922920),paint_teal:Dl(2055523),steel_galv:s0("galv",{
    wet:La
  }),steel_dark:s0("metal",{
    tint:1,color:4014406,rough:1.15,wet:La
  }),steel_worn:s0("metal",{
    tint:1,color:9080466,rough:.9,wet:La
  }),steel_bare:s0("brushed",{
    tint:1,color:11843771,wet:La,macro:lg
  }),steel_rust:s0("rust",{
    wet:ck
  }),diamond_plate:s0("diamond",{
    wet:La
  }),corrugated_roof:s0("corrugated",{
    wet:La
  }),chainlink:s0("chainlink",{
    tint:3,alphaCut:!0,side:2,wet:rg,macro:cg
  }),aluminium:s0("brushed",{
    tint:1,color:12896459,rough:1.15,wet:La,macro:lg
  }),brass:s0("brushed",{
    tint:1,color:12753477,rough:.9,wet:La,macro:[.1,.08,20,0]
  }),hazard_stripes:s0("hazard",{
    wet:nh
  }),gunmetal:s0("gunmetal",{
    tint:1,color:2764081,wet:[0,.75,.6,.5],macro:[.08,.06,6,0]
  }),anodized_black:s0("anodized",{
    tint:1,color:1184790,rough:.72,metal:.9,wet:[0,.75,.6,.5],macro:[.06,.05,6,0]
  }),polymer_black:s0("polymer",{
    tint:1,color:1513498,wet:[0,.7,.6,.5],macro:[.06,.06,6,0]
  }),polymer_tan:s0("polymer",{
    tint:1,color:7299144,wet:[0,.7,.6,.5],macro:[.06,.06,6,0]
  }),rubber:s0("polymer",{
    tint:1,color:1052688,rough:1.4,wet:[.05,.6,.6,.4],macro:[.06,.06,6,0]
  }),carbon:s0("carbon",{
    wet:[0,.8,.6,.5],macro:[.05,.05,6,0]
  }),glove_fabric:s0("fabric",{
    tint:1,color:2303530,wet:[.3,.7,.6,0],macro:[.08,.04,8,0]
  }),armor_white:s0("armor",{
    tint:1,color:11449528,wet:nh,macro:[.08,.08,2.5,.15]
  }),armor_orange:s0("armor",{
    tint:1,color:12670234,wet:nh,macro:[.08,.08,2.5,.15]
  }),wood_pallet:s0("wood",{
    wet:m_,macro:[.2,.1,.9,.4]
  }),wood_dark:s0("wood",{
    color:9074794,wet:m_,macro:[.2,.1,.9,.4]
  }),plastic_blue:s0("plastic",{
    tint:1,color:1920134,wet:og
  }),plastic_red:s0("plastic",{
    tint:1,color:9314074,wet:og
  }),plastic_grey:s0("plastic",{
    tint:1,color:4935508,wet:og
  }),tarp:s0("tarp",{
    tint:1,color:3885626,wet:og,macro:[.1,.1,1.2,.2]
  }),cardboard:s0("cardboard",{
    wet:[.4,.75,.6,0]
  }),rope:s0("rope",{
    macro:lg
  }),tire:s0("tire",{
    wet:[.1,.6,.6,.3],macro:lg
  }),glass:s0("glass",{
    tint:3,transparent:!0,wet:rg,macro:cg
  }),glass_dirty:s0("glass_dirty",{
    tint:3,transparent:!0,wet:rg,macro:cg
  }),hull_paint:s0("hull",{
    tint:1,color:1778219,wet:nh,macro:ag
  }),hull_red:s0("hull",{
    tint:1,color:6233880,wet:nh,macro:ag
  }),water_dark:s0("water",{
    wet:rg,macro:cg
  })
},fk=s0("metal",{
  tint:1,color:8027520,wet:La
}),hk=`
varying vec3 vSlPos;
#ifdef SL_TRIPLANAR
varying vec3 vSlONrm; varying vec3 vSlAx; varying vec3 vSlAy;
#endif
`,dk=`
#ifdef SL_TRIPLANAR
  vSlPos = position; vSlONrm = normal;
  vec3 slAx = vec3(1.0, 0.0, 0.0), slAy = vec3(0.0, 1.0, 0.0);
  #ifdef USE_SKINNING
    slAx = (skinMatrix * vec4(slAx, 0.0)).xyz; slAy = (skinMatrix * vec4(slAy, 0.0)).xyz;
  #endif
  #ifdef USE_INSTANCING
    slAx = mat3(instanceMatrix) * slAx; slAy = mat3(instanceMatrix) * slAy;
  #endif
  vSlAx = normalize(mat3(modelViewMatrix) * slAx); vSlAy = normalize(mat3(modelViewMatrix) * slAy);
#else
  vec4 slWP = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    slWP = instanceMatrix * slWP;
  #endif
  vSlPos = (modelMatrix * slWP).xyz;
#endif
`,pk=`
uniform float slFinish; uniform float uSlWet; uniform vec4 uSlWetP; uniform vec4 uSlMacro; uniform vec3 uSlUv; uniform vec2 uSlX;
varying vec3 vSlPos;
#ifdef SL_TRIPLANAR
varying vec3 vSlONrm; varying vec3 vSlAx; varying vec3 vSlAy;
vec3 slTw; vec2 slUx; vec2 slUy; vec2 slUz;
vec4 slTri(sampler2D t){ return texture2D(t, slUx) * slTw.x + texture2D(t, slUy) * slTw.y + texture2D(t, slUz) * slTw.z; }
#endif
vec4 slORM; vec2 slUv; float slWetK = 0.0; float slUp = 0.0; float slMac = 0.5; float slMac2 = 0.5; float slBead = 0.0;
float slH(vec3 p){ p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float slN3(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(slH(i), slH(i + vec3(1.0, 0.0, 0.0)), f.x), mix(slH(i + vec3(0.0, 1.0, 0.0)), slH(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(slH(i + vec3(0.0, 0.0, 1.0)), slH(i + vec3(1.0, 0.0, 1.0)), f.x), mix(slH(i + vec3(0.0, 1.0, 1.0)), slH(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}
`,mk=`
#ifdef SL_TRIPLANAR
  { vec3 slOn = normalize(vSlONrm); vec3 slW3 = pow(abs(slOn), vec3(6.0)); slTw = slW3 / (slW3.x + slW3.y + slW3.z);
    vec3 slQ = vSlPos * uSlUv.z; slUx = slQ.zy; slUy = slQ.xz; slUz = slQ.xy; }
  vec4 sampledDiffuseColor = slTri(map);
  slORM = slTri(roughnessMap);
#else
  slUv = vMapUv * uSlUv.xy;
  vec4 sampledDiffuseColor = texture2D(map, slUv);
  slORM = texture2D(roughnessMap, slUv);
#endif
#ifdef SL_FX
  {
    #ifdef FLAT_SHADED
      vec3 slVN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
    #else
      vec3 slVN = normalize(vNormal);
      #ifdef DOUBLE_SIDED
        slVN *= gl_FrontFacing ? 1.0 : -1.0;
      #endif
    #endif
    vec3 slWN = inverseTransformDirection(slVN, viewMatrix);
    vec3 slMp = vSlPos * uSlMacro.z;
    slMac = slN3(slMp); slMac2 = slN3(slMp * 3.7 + 11.3);
    float slM = slMac * 0.65 + slMac2 * 0.35 - 0.5;
    sampledDiffuseColor.rgb *= 1.0 + uSlMacro.x * slM * 2.0;
    float slGr = smoothstep(0.5, 0.85, slMac * 0.6 + slMac2 * 0.4 + (1.0 - slORM.r) * 0.3) * uSlMacro.w;
    sampledDiffuseColor.rgb *= 1.0 - slGr * 0.35;
    #if SL_TINT == 1
      sampledDiffuseColor.a *= 1.0 - slGr * 0.2;
    #endif
    // rain wetness: strongest on up-facing faces, streaky on verticals, none underneath
    slUp = smoothstep(0.15, 0.85, slWN.y);
    float slExpo = smoothstep(-0.4, -0.05, slWN.y);
    float slStreak = 0.0;
    #ifndef SL_TRIPLANAR
      float slSc = vSlPos.x + vSlPos.z;
      slStreak = slN3(vec3(slSc * 9.0, vSlPos.y * 0.55, slSc * 0.7 + 3.0)) * slN3(vec3(slSc * 29.0, vSlPos.y * 1.1, 7.0));
      slStreak = smoothstep(0.12, 0.42, slStreak) * smoothstep(0.3, 0.7, slN3(vec3(slSc * 1.1, vSlPos.y * 0.25, 1.7)));
    #endif
    float slW = uSlWet * uSlX.x * slExpo;
    slWetK = slW * mix(uSlWetP.z * (0.55 + 0.9 * slStreak), 0.75 + 0.5 * slMac, slUp);
    #ifndef SL_TRIPLANAR
      { float slLow = smoothstep(0.5, 0.0, vSlPos.y) * (1.0 - slUp) * slExpo;        // damp, splashed band where things meet the ground
        slWetK += slW * slLow * 0.6;
        float slLg = 1.0 - slLow * min(uSlMacro.w, 0.5) * 0.45;
        sampledDiffuseColor.rgb *= slLg;
        #if SL_TINT == 1
          sampledDiffuseColor.a *= slLg;
        #endif
      }
    #endif
    slWetK = clamp(slWetK, 0.0, 1.0);
    float slBf = clamp(1.0 - length(fwidth(vSlPos)) * 120.0, 0.0, 1.0);
    if (uSlWetP.w > 0.0 && slBf > 0.0) {
      float slB = slN3(vSlPos * 170.0) * 0.6 + slN3(vSlPos * 410.0 + 5.0) * 0.4;
      slBead = smoothstep(0.6, 0.68, slB) * uSlWetP.w * slW * slBf * (0.4 + 0.6 * slUp + 0.5 * slStreak);
    }
  }
#endif
#if SL_TINT == 1
  diffuseColor.rgb = sampledDiffuseColor.rgb + diffuse * sampledDiffuseColor.a;
#elif SL_TINT == 2
  { float slL = clamp(dot(sampledDiffuseColor.rgb, vec3(0.3333)) / 0.19, 0.55, 1.35);
    diffuseColor.rgb = mix(sampledDiffuseColor.rgb, diffuse * slL, sampledDiffuseColor.a * 0.96); }
#elif SL_TINT == 3
  diffuseColor *= sampledDiffuseColor;
#else
  diffuseColor.rgb *= sampledDiffuseColor.rgb;
#endif
#ifdef SL_FX
  { float slLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
    diffuseColor.rgb = mix(vec3(slLum), diffuseColor.rgb, 1.0 + 0.25 * slWetK * uSlWetP.x * 2.0);
    diffuseColor.rgb *= 1.0 - uSlWetP.x * slWetK; }
#endif
#ifdef SL_ACUT
  // alpha-tested wire mesh that survives distance: wires stay ~1 px wide through the mips (lowered threshold),
  // then dissolve into a stable ~1/3-coverage dither veil once the diamonds themselves are sub-pixel.
  { vec2 slFw = fwidth(slUv) * 512.0; float slLod = log2(max(max(slFw.x, slFw.y), 1e-4));
    float slThC = 0.5 * exp2(-clamp(slLod - 1.0, 0.0, 4.0));
    float slIgn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float slTh = mix(slThC, 0.05 + slIgn * 0.80, smoothstep(3.5, 5.5, slLod));
    diffuseColor.a = sampledDiffuseColor.a > slTh ? 1.0 : 0.0;
    // sub-pixel wires: the surviving fragments stand in for a much thinner wire, so dim them (no white sheets in the sun)
    diffuseColor.rgb *= mix(1.0, 0.45, smoothstep(1.5, 4.5, slLod)); }
#endif
`,gk=`
float roughnessFactor = roughness * slORM.g;
#ifdef SL_FX
  roughnessFactor += uSlMacro.y * ((slMac2 - 0.5) * 1.4 + (slMac - 0.5) * 0.8);
  roughnessFactor = mix(roughnessFactor, roughnessFactor * uSlWetP.y, slWetK);
  roughnessFactor = mix(roughnessFactor, 0.05, slBead);
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) && !defined( SL_TRIPLANAR )
  { float slNl = length(texture2D(normalMap, slUv).xyz * 2.0 - 1.0);
    roughnessFactor = sqrt(roughnessFactor * roughnessFactor + clamp(1.0 - slNl, 0.0, 1.0) * 0.6); }
#endif
roughnessFactor = clamp(roughnessFactor, 0.045, 1.0);
`,xk=`
float metalnessFactor = metalness * slORM.b;
`,vk=`
#ifdef SL_TRIPLANAR
  { vec3 slOn = normalize(vSlONrm);
    vec3 slTx = texture2D(normalMap, slUx).xyz * 2.0 - 1.0, slTy = texture2D(normalMap, slUy).xyz * 2.0 - 1.0, slTz = texture2D(normalMap, slUz).xyz * 2.0 - 1.0;
    slTx.xy *= normalScale; slTy.xy *= normalScale; slTz.xy *= normalScale;
    slTx = vec3(slTx.xy + slOn.zy, abs(slTx.z) * slOn.x); slTy = vec3(slTy.xy + slOn.xz, abs(slTy.z) * slOn.y); slTz = vec3(slTz.xy + slOn.xy, abs(slTz.z) * slOn.z);
    vec3 slNo = normalize(slTx.zyx * slTw.x + slTy.xzy * slTw.y + slTz.xyz * slTw.z);
    vec3 slA = normalize(vSlAx), slB = normalize(vSlAy); vec3 slC = cross(slA, slB);
    normal = normalize(slA * slNo.x + slB * slNo.y + slC * slNo.z);
    #ifdef DOUBLE_SIDED
      normal *= faceDirection;
    #endif
  }
#elif defined( USE_NORMALMAP_TANGENTSPACE )
  { vec3 mapN = texture2D(normalMap, slUv).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale * (1.0 - 0.45 * slWetK * slUp);
    normal = normalize(tbn * mapN); }
#endif
`,yk=Yt.aomap_fragment.replace("texture2D( aoMap, vAoMapUv ).r","slORM.r");function g_(n,e){Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+hk).replace("#include <project_vertex>",`#include <project_vertex>
`+dk),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+pk).replace("#include <map_fragment>",mk).replace("#include <roughnessmap_fragment>",gk).replace("#include <metalnessmap_fragment>",xk).replace("#include <normal_fragment_maps>",vk).replace("#include <aomap_fragment>",yk).replace("#include <opaque_fragment>",`
#ifdef SL_FX
  vec3 slNw=inverseTransformDirection(normal,viewMatrix);
  float slSky=.19+.81*smoothstep(-.45,.8,slNw.y);
  float slEdge=pow(1.0-saturate(dot(normal,normalize(vViewPosition))),3.0);
  float slWeight=slFinish*slSky*min(uSlX.x,1.0)*(0.42+0.58*slORM.r);
  outgoingLight += vec3(.52,.79,1.0)*slWeight*(.145*diffuseColor.rgb+(.010+.026*metalnessFactor)*slEdge+ .0045*metalnessFactor);
#endif
#include <opaque_fragment>`)
}
async function lv(n){
  let e=n.renderer||n.render&&n.render.renderer,t=n.params||{},i=+(t.tex||0)||n.quality&&n.quality.tex||1024,s=Math.min(i,1024),o=Math.min(8,e.capabilities.getMaxAnisotropy?e.capabilities.getMaxAnisotropy():1),r={
    finish:{
      value:0
    },wet:{
      value:t.wet!==void 0?+t.wet:1
    }
  },a={
    sets:0,bytes:0,ms:0
  },l=new Mr(-1,1,1,-1,0,1),c=new mr,u=new ht(new w0(2,2));
  u.frustumCulled=!1,c.add(u);
  let f=new Map,h=new Map,p=new Map,d=0,m=null,x=(I,L)=>new Gc({
    glslVersion:jf,vertexShader:s_,fragmentShader:I,uniforms:L,depthTest:!1,depthWrite:!1
  });
  function v(){
    return m||(m={
      normal:x(l_,{
        tH:{
          value:null
        },uK:{
          value:new We
        },uTexel:{
          value:0
        }
      }),copy:x(c_,{
        tA:{
          value:null
        },uSq:{
          value:0
        }
      })
    }),m
  }
  function y(I,L){
    u.material=L,e.setRenderTarget(I),e.render(c,l)
  }
  function b(I,L){
    let U=new Zn(I,I,{
      depthBuffer:!1,generateMipmaps:!0,minFilter:yn,magFilter:x0,wrapS:qs,wrapT:qs,anisotropy:o,colorSpace:L?In:ci
    });
    return a.bytes+=I*I*4*1.34,U
  }
  function g(I){
 let detail=I.size>=1||["armor","metal","hull","rust","corrugated","brushed","gunmetal","polymer"].includes(I.fn);
 let L=Math.round((detail?s:Math.min(512,s))*I.size);
    return I.hero&&i>=2048&&(L=2048),Math.max(32,L)
  }
  function E(I,rebuild=false){
    let L=p.get(I);
    if(L&&!rebuild)return L;
    let U=p_[I],k=performance.now(),C=g(U),A=Array.isArray(U.tile)?U.tile:[U.tile,U.tile],F=f.get(C);
    F||(F=new Zn(C,C,{
      count:3,depthBuffer:!1,generateMipmaps:!1,minFilter:Dn,magFilter:Dn,wrapS:qs,wrapT:qs
    }),f.set(C,F));
    let H=h.get(U.fn);
    H||(H=x(o_+cn[U.fn]+r_,{
      uP:{
        value:new Jt
      },uSeed:{
        value:0
      },uTexel:{
        value:0
      }
    }),h.set(U.fn,H));
    let N=U.p||[];
    H.uniforms.uP.value.set(N[0]||0,N[1]||0,N[2]||0,N[3]||0),H.uniforms.uSeed.value=U.seed||0,H.uniforms.uTexel.value=1/C;
    let Z=v(),Q=e.getRenderTarget(),W=e.autoClear,J=e.xr.enabled,G=e.shadowMap.autoUpdate;
    e.autoClear=!0,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,y(F,H);
    let [te,oe,ee]=L?L.targets:[b(C,!0),b(C,!1),b(C,!1)];
 if(L){a.bytes+=(C*C-L.size*L.size)*3*4*1.34;for(let view of L.targets)view.setSize(C,C);L.size=C}
 Z.copy.uniforms.tA.value=F.textures[0],Z.copy.uniforms.uSq.value=1,y(te,Z.copy),Z.copy.uniforms.tA.value=F.textures[1],Z.copy.uniforms.uSq.value=0,y(oe,Z.copy),Z.normal.uniforms.tH.value=F.textures[2],Z.normal.uniforms.uTexel.value=1/C,Z.normal.uniforms.uK.value.set(U.bump*.001*C/A[0],U.bump*.001*C/A[1]),y(ee,Z.normal),e.setRenderTarget(Q),e.autoClear=W,e.xr.enabled=J,e.shadowMap.autoUpdate=G;
    for(let le of[te,oe,ee])le.texture.repeat.set(1/A[0],1/A[1]),le.texture.name="sl_"+I;
    if(L){
      a.ms+=performance.now()-k;
      d=performance.now();
      return L
    }
 return L={
      key:I,albedo:te.texture,orm:oe.texture,normal:ee.texture,tile:A,size:C,targets:[te,oe,ee]
    },p.set(I,L),a.sets++,a.ms+=performance.now()-k,d=performance.now(),L
  }
  function M(){
    for(let I of f.values())I.dispose();
    f.clear();
    for(let I of h.values())I.dispose();
    h.clear()
  }
  let _=new Map,T=new Set;
  function w(I,L={}){
    let U=I+"|"+(L.vertexColors?"v":"")+(L.triplanar?"t"+(L.scale||1):"")+(L.doubleSide?"d":"")+(L.interior?"i":"")+(L.color!==void 0?"c"+L.color:""),k=_.get(U);
    if(k)return k;
    let C=ug[I];
    C||(T.has(I)||(T.add(I),console.warn(`[mats] unknown material "${I
    }" \u2014 using fallback`)),C=fk);
    let A;
    try{
      A=E(C.set)
    }catch(Q){
      return T.has("gen:"+C.set)||(T.add("gen:"+C.set),console.error(`[mats] texture set "${C.set
      }" failed: ${Q&&Q.message||Q
      }`)),k=new L0({
        color:L.color!==void 0?L.color:C.tint?C.color:8421504,roughness:.6,metalness:0,vertexColors:!!L.vertexColors
      }),k.name=I,_.set(U,k),k
    }
    let F=!!L.triplanar,H=!C.transparent&&!C.alphaCut;
    k=new L0({
      map:A.albedo,normalMap:A.normal,roughnessMap:A.orm,metalnessMap:A.orm,aoMap:A.orm,color:L.color!==void 0?L.color:C.color,roughness:C.rough,metalness:C.metal,vertexColors:!!L.vertexColors
    }),k.normalScale.set(C.nrm,C.nrm),k.name=I,(L.doubleSide||C.side===2)&&(k.side=ln),C.transparent&&(k.transparent=!0,k.depthWrite=!1,k.envMapIntensity=1.4),C.alphaCut&&(k.alphaTest=.5),k.defines={
      ...k.defines,SL_TINT:C.tint
    },F&&(k.defines.SL_TRIPLANAR=""),H&&(k.defines.SL_FX=""),C.alphaCut&&!F&&(k.defines.SL_ACUT="");
    let N={
      slFinish:r.finish,uSlWet:r.wet,uSlWetP:{
        value:new Jt(...C.wet)
      },uSlMacro:{
        value:new Jt(...C.macro)
      },uSlUv:{
        value:new K(1,1,F?(L.scale||1)/A.tile[0]:A.size)
      },uSlX:{
        value:new We(L.interior?.12:1,0)
      }
    };
    k.userData.sl=N,k.userData.set=A.key,k.userData.tile=A.tile,L.interior&&(k.userData.interior=!0),k.onBeforeCompile=Q=>g_(Q,N);
    let Z="sl2|"+C.tint+(F?"t":"")+(H?"f":"")+(C.alphaCut?"a":"");
    return k.customProgramCacheKey=()=>Z,_.set(U,k),k
  }
  function S(I=16777215,L=4){
    let U="em|"+I+"|"+L;
    if(_.has(U))return _.get(U);
    let k=new An({
      color:new Qe(I).multiplyScalar(L),toneMapped:!0
    });
    return k.name="emissive",_.set(U,k),k
  }
  let R=d_(n,o);
 const slResets=[];
 function slFinishTier(){r.finish.value=({low:.45,medium:.62,high:.83,ultra:1})[n.quality.name]??.5}
 slFinishTier();
 n.events?.on?.("quality:applied",slFinishTier);
 function retexture(){
  if(!slResets.length)return;
  let groupCost=0;
  do{const key=slResets.shift();groupCost+=g(p_[key])**2;E(key,true)}
  while(slResets.length&&groupCost<230400);
  if(!slResets.length){
    for(const tmp of f.values())tmp.dispose();f.clear();
    n.events?.emit("quality:surface",{pending:0})
  }
 }
 n.events?.on?.("quality:applied",()=>{
  if(+t.tex)return;
  i=n.quality.tex;s=Math.min(i,1024);
  slResets.length=0;
  for(let [key,set] of p)if(g(p_[key])!==set.size)slResets.push(key);
  slResets.sort((a,b)=>p_[b].size-p_[a].size);
  n.events?.emit("quality:surface",{pending:slResets.length})
 });
 n.render?.addPrePass?.(retexture);
 return{
    // GPU-generated maps have no CPU image for Three to re-upload.
    releaseTargets(){
      M();
      for(const set of p.values())for(const target of set.targets)target.dispose();
    },
    restore(){
      slResets.length=0;
      for(const key of p.keys())E(key,true);
      M();
      n.events?.emit("quality:surface",{pending:0});
    },
    get:w,emissive:S,decal:R.decal,label:R.label,number:R.number,names:Object.keys(ug),decalNames:R.names,uniforms:r,update(I){
      f.size&&performance.now()-d>4e3&&M()
    },prewarm(I){
      for(let L of I||Object.keys(ug))w(L)
    },stats(){
      return{
        pending:slResets.length,sets:a.sets,textureMB:+(a.bytes/1048576).toFixed(1),genMs:+a.ms.toFixed(0),decalMB:+(R.bytes()/1048576).toFixed(1)
      }
    },tileOf(I){
      let L=ug[I];
      return L?p_[L.set].tile:1
    }
  }
}
var bk=new Set(["gunmetal","anodized_black","polymer_black","polymer_tan","rubber","carbon","glove_fabric","armor_white","armor_orange"]);
function Mk(n){
  let e=new Gi(n,48,32),t=e.attributes.uv;
  for(let i=0;
  i<t.count;
  i++)t.setXY(i,t.getX(i)*2*Math.PI*n,t.getY(i)*Math.PI*n);
  return e
}
function fg(n,e){
  let t=new w0(n,e),i=t.attributes.uv;
  for(let s=0;
  s<i.count;
  s++)i.setXY(s,i.getX(s)*n,i.getY(s)*e);
  return t
}
function _k(n){
  let e=n.mats,t=new At;
  n.scene.add(t);
  let i=n.params.only?String(n.params.only).split(",").filter(Boolean):null,s=!i||i.includes("decals"),o=i?i.filter(x=>x!=="decals"):e.names,r=i?Math.max(1,o.length):10,a=1.9,l=3.6,c=Mk(.42),u=fg(1.5,1.5),f=fg(1.5,1.5).rotateX(-Math.PI/2),h=(x,v,y,b,g)=>{
    let E=new ht(x,v);
    return E.position.set(y,b,g),E.castShadow=E.receiveShadow=!0,t.add(E),E
  };
  o.forEach((x,v)=>{
    let y=(v%r-(r-1)/2)*a,b=-Math.floor(v/r)*l,g=e.get(x,x.startsWith("glass")||x==="chainlink"?{
      doubleSide:!0
    }:{});
    h(u,g,y,.76,b),h(f,g,y,.012,b+1.1),h(c,bk.has(x)?e.get(x,{
      triplanar:!0
    }):g,y,.46,b+1.25)
  });
  let p,d,m=r*a;
  if(i&&o.length?(p=[.25*m,1.5,2.6+m*.42],d=[0,.62,.5]):(p=[0,9.5,12],d=[0,0,-7]),s){
    let x=i&&!o.length?0:m/2+5.5,v=8.4,y=3.3,b=h(fg(v,y),e.get("paint_blue"),x,y/2,-1),g=h(fg(v,y),e.get("concrete"),x,y/2,-1.01);
    g.position.x+=v;
    let E=e.decalNames,M=-v/2+.25,_=y-.75,T=.62,w=(R,z,I)=>{
      let L=z*R.aspect;
      if(M+L>v*1.5-.2)return;
      M<v/2&&M+L>v/2-.15&&(M=v/2+.25);
      let U=new ht(new w0(L,z),R.material);
      U.position.set(x+M+L/2,_+z/2,-.996),U.renderOrder=2,t.add(U),M+=L+.14
    };
    [E.slice(0,9),E.slice(9,17),E.slice(17)].forEach((R,z)=>{
      M=-v/2+.25,_=y-.75-z*.78,R.forEach(I=>w(e.decal(I),T))
    }),M=-v/2+.25,_=y-.75-3*.78-.05,w(e.label("SALTLINE TERMINAL  B4-0271",{
      color:"white"
    }),.3),w(e.label("MAX GROSS 30480 KG",{
      color:"yellow",distress:.6
    }),.22),w(e.label("DANGER",{
      color:"red",distress:.2
    }),.3),w(e.label("KEEP CLEAR",{
      color:"black",font:"sans"
    }),.25),w(e.number(4),.3),w(e.number(7),.3),i&&!o.length&&(p=[v/2,1.7,7.2],d=[v/2,1.6,-1])
  }
  return n.params.wet!==void 0&&(e.uniforms.wet.value=+n.params.wet),console.log("[mats] "+JSON.stringify(e.stats())),{
    cam:p,target:d,update(){}
  }
}
var hg=.42,$s=.5,t1=.5;
function v_(n){
  let Ll=Kn.min.x,ru=Kn.min.z,f0=Math.round((Kn.quayX-Ll)/$s),co=Math.round((Kn.max.z-ru)/$s);
  let island=null,linked=false;
  let e=[],spatial=slSpatialIndex(e,n.params?.spatial!=="0"),t=!0,i=new Uint8Array(f0*co),s=new K,o={
    boxes:e,spatial,bounds:{
      min:Kn.min.clone(),max:Kn.max.clone()
    },resizePort(){
      if(Ll===Kn.min.x&&ru===Kn.min.z&&o.bounds.max.z===Kn.max.z)return;
      o.bounds.min.copy(Kn.min);o.bounds.max.copy(Kn.max);
      spatial=o.spatial=slSpatialIndex(e,n.params?.spatial!=="0");
      Ll=Kn.min.x;ru=Kn.min.z;
      f0=Math.round((Kn.quayX-Ll)/$s);co=Math.round((Kn.max.z-ru)/$s);
      h=new Float32Array(f0*co);p=new Int32Array(f0*co);
      d=new Uint32Array(f0*co);m=new Uint32Array(f0*co);x=0;t=true;
    },addBox(M,_,T={}){
      let w=x_(M),S=x_(_),R={
        min:new K(Math.min(w.x,S.x),Math.min(w.y,S.y),Math.min(w.z,S.z)),max:new K(Math.max(w.x,S.x),Math.max(w.y,S.y),Math.max(w.z,S.z)),surface:T.surface||"concrete",tag:T.tag||"",noNav:!!T.noNav,bulletOnly:!!T.bulletOnly,playerOnly:!!T.playerOnly
      };
      return e.push(R),spatial.invalidate(),t=t||!R.noNav,R
    },removeBox(M){
      let _=e.indexOf(M);
      _>=0&&(e.splice(_,1),spatial.invalidate(),t=t||!M.noNav)
    },build(){
      spatial.invalidate();a()
    },raycast(M,_,T=500){
      let w=T,S=null,R=-1,z=0,I=0,L=M.x,U=M.y,k=M.z,C=_.x,A=_.y,F=_.z;
      if(A<-1e-6){
        let J=(Kn.groundY-U)/A;
        if(J>0&&J<w)if(L+C*J<=Kn.quayX)w=J,I=1;
        else{
          let te=(Kn.seaY-U)/A;
          te>0&&te<w&&(w=te,I=2)
        }
      }
      let H=C===0?1/0:1/C,N=A===0?1/0:1/A,Z=F===0?1/0:1/F;
      const hits=spatial.segment(L,k,C,F,w);
      for(let J=0;J<hits.length;J++){
        let G=hits[J];
        if(G.playerOnly)continue;
        let te=0,oe=w,ee=-1,le=0,xe,j;
        if(C!==0){
          xe=(G.min.x-L)*H,j=(G.max.x-L)*H;
          let O=-1;
          if(xe>j){
            let q=xe;
            xe=j,j=q,O=1
          }
          if(xe>te&&(te=xe,ee=0,le=O),j<oe&&(oe=j),te>oe)continue
        }else if(L<G.min.x||L>G.max.x)continue;
        if(A!==0){
          xe=(G.min.y-U)*N,j=(G.max.y-U)*N;
          let O=-1;
          if(xe>j){
            let q=xe;
            xe=j,j=q,O=1
          }
          if(xe>te&&(te=xe,ee=1,le=O),j<oe&&(oe=j),te>oe)continue
        }else if(U<G.min.y||U>G.max.y)continue;
        if(F!==0){
          xe=(G.min.z-k)*Z,j=(G.max.z-k)*Z;
          let O=-1;
          if(xe>j){
            let q=xe;
            xe=j,j=q,O=1
          }
          if(xe>te&&(te=xe,ee=2,le=O),j<oe&&(oe=j),te>oe)continue
        }else if(k<G.min.z||k>G.max.z)continue;
        ee<0||(w=te,S=G,R=ee,z=le,I=0)
      }
      if(!S&&!I)return null;
      let Q=new K(L+C*w,U+A*w,k+F*w);
      if(I)return{
        dist:w,point:Q,normal:new K(0,1,0),surface:I===2?"water":n.level&&n.level.groundSurfaceAt?n.level.groundSurfaceAt(Q.x,Q.z):"concrete",box:null
      };
      let W=new K;
      return W.setComponent(R,z),{
        dist:w,point:Q,normal:W,surface:S.surface,box:S
      }
    },lineOfSight(M,_){
      s.subVectors(_,M);
      let T=s.length();
      return T<1e-4?!0:(s.multiplyScalar(1/T),!o.raycast(M,s,T-.05))
    },groundHeight(M,_,T=50){
      let w=M<=Kn.quayX?Kn.groundY:Kn.seaY;
      const floor=spatial.near(M,_);
      for(let S=0;S<floor.length;S++){
        let R=floor[S];
        R.bulletOnly||R.wreck||M>=R.min.x&&M<=R.max.x&&_>=R.min.z&&_<=R.max.z&&R.max.y<=T&&R.max.y>w&&(w=R.max.y)
      }
      return w
    },moveCapsule(M,_,T,w=.32,S=1.8,R=!0){
      let z={
        onGround:!1,hitWall:!1,hitCeil:!1,surface:"concrete"
      },I=_.x*T,L=_.z*T,U=Math.max(1,Math.ceil(Math.hypot(I,L)/(w*.6))),k=M.y;
      for(let Q=0;
      Q<U;
      Q++){
        M.x+=I/U,M.z+=L/U;
        for(let W=0;
        W<3;
        W++){
          let J=!1;
          const walls=spatial.near(M.x,M.z,w);
          for(let G=0;G<walls.length;G++){
            let te=walls[G];
            if(te.bulletOnly||te.max.y<=M.y+(R?hg:.08)||te.min.y>=M.y+S)continue;
            let oe=Math.max(te.min.x,Math.min(te.max.x,M.x)),ee=Math.max(te.min.z,Math.min(te.max.z,M.z)),le=M.x-oe,xe=M.z-ee,j=le*le+xe*xe;
            if(!(j>=w*w)){
              if(j>1e-10){
                let O=Math.sqrt(j),q=w-O;
                le/=O,xe/=O,M.x+=le*q,M.z+=xe*q;
                let ue=_.x*le+_.z*xe;
                ue<0&&(_.x-=le*ue,_.z-=xe*ue)
              }else{
                let O=M.x-te.min.x,q=te.max.x-M.x,ue=M.z-te.min.z,de=te.max.z-M.z,$=Math.min(O,q,ue,de);
                $===O?(M.x=te.min.x-w,_.x>0&&(_.x=0)):$===q?(M.x=te.max.x+w,_.x<0&&(_.x=0)):$===ue?(M.z=te.min.z-w,_.z>0&&(_.z=0)):(M.z=te.max.z+w,_.z<0&&(_.z=0))
              }
              J=!0,z.hitWall=!0
            }
          }
          if(!J)break
        }
      }
      let C=M.y+_.y*T,A=w*.7,F=M.x<=Kn.quayX+A?Kn.groundY:-50,H=null,N=1/0,Z=k+(R?hg:.08)+1e-4;
      const floor=spatial.near(M.x,M.z,A);
      for(let Q=0;Q<floor.length;Q++){
        let W=floor[Q];
        W.bulletOnly||M.x+A<W.min.x||M.x-A>W.max.x||M.z+A<W.min.z||M.z-A>W.max.z||(W.max.y<=Z&&W.max.y>F&&(F=W.max.y,H=W.surface),W.min.y>=k+S-.05&&W.min.y<N&&(N=W.min.y))
      }
      return _.y>0&&C+S>N?(M.y=N-S,_.y=0,z.hitCeil=!0):C<=F?(M.y=F,_.y<0&&(_.y=0),z.onGround=!0):R&&_.y<=0&&C-F<hg?(M.y=F,_.y=0,z.onGround=!0):M.y=C,z.onGround&&(z.surface=H||(n.level&&n.level.groundSurfaceAt?n.level.groundSurfaceAt(M.x,M.z):"concrete")),z
    },nav:{
      cell:$s,isWalkable(M,_){
        r();
        let T=l(M,_);
        return T>=0&&!i[T]
      },connected(from,to){
        r();
        const src=u(from.x,from.z),dest=u(to.x,to.z);
        if(src<0||dest<0)return false;
        // Drops only need reachability. Reuse the idle A* parent array as a
        // flood queue. Both algorithms prohibit crossing blocked corners, so
        // four neighbours give exactly the same connected components.
        if(!linked||(!island[src]&&!island[dest])){
          if(island?.length!==i.length)island=new Uint8Array(i.length);
          else island.fill(0);
          let tail=1;
          island[src]=1;p[0]=src;
          for(let head=0;head<tail;head++){
            // The outer edge of the pedestrian grid is always blocked.
            const k=p[head];
            if(!i[k-1]&&!island[k-1]){island[k-1]=1;p[tail++]=k-1}
            if(!i[k+1]&&!island[k+1]){island[k+1]=1;p[tail++]=k+1}
            if(!i[k-f0]&&!island[k-f0]){island[k-f0]=1;p[tail++]=k-f0}
            if(!i[k+f0]&&!island[k+f0]){island[k+f0]=1;p[tail++]=k+f0}
          }
          linked=true;
        }
        return island[src]===island[dest];
      },findPath(M,_){
        r();
        let T=u(M.x,M.z),w=u(_.x,_.z);
        if(T<0||w<0||(linked&&island[T]!==island[w]))return null;
        if(T===w||f(T,w))return[l(_.x,_.z)===w?new K(_.x,0,_.z):c(w)];
        let S=E(T,w);
        if(!S)return null;
        let R=[],z=0;
        for(;
        z<S.length-1;
        ){
          let I=z+1;
          for(let L=S.length-1;
          L>z+1;
          L--)if(f(S[z],S[L])){
            I=L;
            break
          }
          R.push(c(S[I])),z=I
        }
        return l(_.x,_.z)===w&&R.length&&R[R.length-1].set(_.x,0,_.z),R
      },randomPoint(M,_){
        r();
        for(let w=0;
        w<24;
        w++){
          let S=Math.random()*6.2832,R=Math.sqrt(Math.random())*_,z=M.x+Math.cos(S)*R,I=M.z+Math.sin(S)*R,L=l(z,I);
          if(L>=0&&!i[L])return new K(z,0,I)
        }
        let T=u(M.x,M.z);
        return T>=0?c(T):new K(M.x,0,M.z)
      },clearLine(M,_){
        r();
        let T=l(M.x,M.z),w=l(_.x,_.z);
        return T>=0&&w>=0&&f(T,w)
      },_grid:()=>(r(),{
        blocked:i,w:f0,h:co,minX:Ll,minZ:ru,cell:$s
      })
    }
  };
  function r(){
    t&&a()
  }
  function a(){
    linked=false;
    // A parked rover changes local obstacles several times per trip.
    // Reuse the walk mask for this footprint; fill only obstacle rows and edges.
    if(i.length!==f0*co)i=new Uint8Array(f0*co);else i.fill(0);
    t=false;
    for(let M of e){
      if(M.noNav||M.bulletOnly||M.max.y<hg+.05||M.min.y>1.5)continue;
      let _=Math.max(0,Math.floor((M.min.x-t1-Ll)/$s)),T=Math.min(f0-1,Math.floor((M.max.x+t1-Ll)/$s)),w=Math.max(0,Math.floor((M.min.z-t1-ru)/$s)),S=Math.min(co-1,Math.floor((M.max.z+t1-ru)/$s));
      if(_<=T)for(let R=w;R<=S;R++)i.fill(1,R*f0+_,R*f0+T+1)
    }
    i.fill(1,0,f0);i.fill(1,(co-1)*f0);
    const quay=Math.min(f0-1,Math.floor((Kn.quayX-t1-Ll)/$s+.5));
    for(let row=1;row<co-1;row++){
      i[row*f0]=1;
      i.fill(1,row*f0+quay,(row+1)*f0)
    }
  }
  function l(M,_){
    let T=Math.floor((M-Ll)/$s),w=Math.floor((_-ru)/$s);
    return T<0||w<0||T>=f0||w>=co?-1:w*f0+T
  }
  function c(M){
    return new K(Ll+(M%f0+.5)*$s,0,ru+(Math.floor(M/f0)+.5)*$s)
  }
  function u(M,_){
    let T=Math.floor((M-Ll)/$s),w=Math.floor((_-ru)/$s);
    if(T=Math.max(0,Math.min(f0-1,T)),w=Math.max(0,Math.min(co-1,w)),!i[w*f0+T])return w*f0+T;
    for(let S=1;
    S<=12;
    S++){
      let R=-1,z=1e9;
      for(let I=-S;
      I<=S;
      I++)for(let L=-S;
      L<=S;
      L++){
        if(Math.max(Math.abs(L),Math.abs(I))!==S)continue;
        let U=T+L,k=w+I;
        if(!(U<0||k<0||U>=f0||k>=co)&&!i[k*f0+U]){
          let C=L*L+I*I;
          C<z&&(z=C,R=k*f0+U)
        }
      }
      if(R>=0)return R
    }
    return-1
  }
  function f(M,_){
    let T=M%f0,w=Math.floor(M/f0),S=_%f0,R=Math.floor(_/f0),z=Math.abs(S-T),I=Math.abs(R-w),L=T<S?1:-1,U=w<R?1:-1,k=z-I;
    for(let C=0;
    C<600;
    C++){
      if(i[w*f0+T])return!1;
      if(T===S&&w===R)return!0;
      let A=2*k;
      if(A>-I&&A<z){
        if(i[w*f0+T+L]||i[(w+U)*f0+T])return!1;
        k+=z-I,T+=L,w+=U
      }else A>-I?(k-=I,T+=L):(k+=z,w+=U)
    }
    return!1
  }
  let h=new Float32Array(f0*co),p=new Int32Array(f0*co),d=new Uint32Array(f0*co),m=new Uint32Array(f0*co),x=0,v=[],y=[];
  function b(M,_){
    let T=v.length;
    for(v.push(M),y.push(_);
    T>0;
    ){
      let w=T-1>>1;
      if(y[w]<=_)break;
      v[T]=v[w],y[T]=y[w],T=w
    }
    v[T]=M,y[T]=_
  }
  function g(){
    let M=v[0],_=v.pop(),T=y.pop(),w=v.length;
    if(w){
      let S=0;
      for(;
      ;
      ){
        let R=2*S+1;
        if(R>=w||(R+1<w&&y[R+1]<y[R]&&R++,y[R]>=T))break;
        v[S]=v[R],y[S]=y[R],S=R
      }
      v[S]=_,y[S]=T
    }
    return M
  }
  function E(M,_){
    x++,v.length=0,y.length=0;
    let T=_%f0,w=Math.floor(_/f0),S=I=>{
      let L=Math.abs(I%f0-T),U=Math.abs(Math.floor(I/f0)-w);
      return L+U+(1.4142-2)*Math.min(L,U)
    };
    h[M]=0,d[M]=x,p[M]=-1,b(M,S(M));
    let R=0;
    for(;
    v.length;
    ){
      let I=g();
      if(I===_)break;
      if(m[I]===x)continue;
      if(m[I]=x,++R>i.length)return null;
      let L=I%f0,U=Math.floor(I/f0);
      for(let k=-1;
      k<=1;
      k++)for(let C=-1;
      C<=1;
      C++){
        if(!C&&!k)continue;
        let A=L+C,F=U+k;
        if(A<0||F<0||A>=f0||F>=co)continue;
        let H=F*f0+A;
        if(i[H]||m[H]===x||C&&k&&(i[U*f0+A]||i[F*f0+L]))continue;
        let N=h[I]+(C&&k?1.4142:1);
        (d[H]!==x||N<h[H])&&(h[H]=N,d[H]=x,p[H]=I,b(H,N+S(H)*1.00001))
      }
    }
    if(d[_]!==x)return null;
    let z=[];
    for(let I=_;
    I!==-1;
    I=p[I])z.push(I);
    return z.reverse(),z
  }
  return o
}
function x_(n){
  return n.isVector3?n.clone():new K(n[0],n[1],n[2])
}
