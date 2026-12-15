var En=n=>{
  let e=(+n).toPrecision(6).replace(/\.?0+$/,"");
  return/[.e]/.test(e)?e:e+".0"
},Ui=n=>`vec3(${n.map(En).join(", ")
})`,Sy=n=>`(F < 0.5 ? ${En(L1[0][n])
} : F < 1.5 ? ${En(L1[1][n])
} : F < 2.5 ? ${En(L1[2][n])
} : F < 3.5 ? ${En(L1[3][n])
} : ${En(L1[4][n])
})`,MD=`
float aBand(float x, float a, float b, float w) { return smoothstep(a - w, a, x) * (1.0 - smoothstep(b, b + w, x)); }
float aHash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float aNoise(vec3 x) { vec3 i = floor(x), q = fract(x); q = q * q * (3.0 - 2.0 * q);
  return mix(mix(mix(aHash(i), aHash(i + vec3(1, 0, 0)), q.x), mix(aHash(i + vec3(0, 1, 0)), aHash(i + vec3(1, 1, 0)), q.x), q.y),
             mix(mix(aHash(i + vec3(0, 0, 1)), aHash(i + vec3(1, 0, 1)), q.x), mix(aHash(i + vec3(0, 1, 1)), aHash(i + vec3(1, 1, 1)), q.x), q.y), q.z); }
// hc = (A, F, D, S), rs = rest position + zone. Returns albedo; rough, h (metres), kind as in surfaceJS.
vec3 armSurface(vec4 hc, vec4 rs, float gD, out float rough, out float h, out float kind) {
  float A = hc.x, F = hc.y, D = hc.z, S = hc.w, x = rs.x, y = rs.y, z = rs.z; vec3 col; h = 0.0;
  if (rs.w > 0.5) {
    float ang = atan(D, S);
    col = ${Ui(ys.navy)}; rough = 0.50; kind = 4.0;
    col *= 0.80 + 0.26 * smoothstep(-0.9, 0.6, F);
    float bandM = aBand(A, 0.128, 0.172, 0.0012), refl = aBand(A, 0.1445, 0.1555, 0.0008);
    col = mix(col, ${Ui(ys.orange)}, bandM); col = mix(col, ${Ui(ys.refl)}, refl); rough = mix(rough, 0.62, bandM); rough = mix(rough, 0.30, refl); kind = mix(kind, 5.0, refl);
    h += 0.00035 * bandM + 0.00015 * refl;
    float edge = aBand(A, 0.1268, 0.1292, 0.0006) + aBand(A, 0.1708, 0.1732, 0.0006);
    col = mix(col, ${Ui(ys.stitch)}, 0.55 * edge * step(fract(ang * 9.5), 0.62));
    float hem = 1.0 - smoothstep(0.0655, 0.0675, A), rib = 0.5 + 0.5 * cos(ang * 44.0);
    col = mix(col, ${Ui(ys.hem)}, hem); col *= mix(1.0, 0.62 + 0.5 * rib, hem); h += 0.0007 * rib * hem; rough = mix(rough, 0.82, hem); kind = mix(kind, 3.0, hem);
    float sa = atan(sin(ang + 1.9), cos(ang + 1.9)) / 0.045, seam = exp(-sa * sa) * (1.0 - hem);
    rough = mix(rough, 0.34, seam * 0.8); col *= 1.0 - 0.25 * seam;
  } else {
    float j1 = ${Sy(0)}, j2 = ${Sy(1)}, j3 = ${Sy(2)};
    float u = A < j1 ? A / j1 : A < j2 ? 1.0 + (A - j1) / (j2 - j1) : 2.0 + (A - j2) / (j3 - j2);
    float thumb = 1.0 - smoothstep(0.35, 0.65, F), digit = smoothstep(0.003, 0.010, A), cuff = smoothstep(0.0045, 0.0060, z);
    float sw = 0.025 + 0.31 * digit * mix(1.0, smoothstep(0.9, 1.15, u), thumb);
    float back = smoothstep(sw - 0.035, sw + 0.035, D), palmar = 1.0 - smoothstep(-sw - 0.035, -sw + 0.035, D), side = 1.0 - back - palmar;
    float r = length(rs.xyz);
    col = ${Ui(ys.olive)}; rough = 0.92; kind = 0.0;
    col = mix(col, ${Ui(ys.gusset)}, side); rough = mix(rough, 0.95, side);
    col = mix(col, ${Ui(ys.tan)}, palmar); rough = mix(rough, 0.66, palmar); kind = mix(kind, 1.0, palmar);
    float cap = smoothstep(2.40, 2.46, u) * (1.0 - palmar);
    col = mix(col, ${Ui(ys.tan)}, cap); rough = mix(rough, 0.66, cap); kind = mix(kind, 1.0, cap);
    float ex = (x - ${En(_5[0])}) / ${En(_5[2])}, ez = (z - ${En(_5[1])}) / ${En(_5[3])}, he = sqrt(ex * ex + ez * ez), heelOn = palmar * (1.0 - digit);
    float heel = (1.0 - smoothstep(0.94, 1.0, he)) * heelOn;
    vec3 wv = rs.xyz - ${Ui(yD)}, sdv = ${Ui(Du)}; float wt = clamp(dot(wv, sdv) / ${En(bD)}, 0.0, 1.0);
    float sdist = length(wv - sdv * wt), saddle = (1.0 - smoothstep(0.0158, 0.0168, sdist)) * (1.0 - smoothstep(0.30, 0.50, D));
    float reinf = max(heel, saddle) * (1.0 - cuff);
    col = mix(col, ${Ui(ys.tanDark)}, reinf); rough = mix(rough, 0.76, reinf); h += 0.0005 * reinf; kind = mix(kind, 1.0, reinf);
    float prow = max(aBand(he, 0.86, 0.89, 0.012) * heelOn, aBand(sdist, 0.0138, 0.0144, 0.0003) * (1.0 - smoothstep(-0.25, -0.05, D))) * (1.0 - cuff);
    float ge = 9.0, gE; vec3 gv; vec2 gl = vec2(0.0), gL;
${nc.map(n=>`    gv = rs.xyz - ${Ui(n.slice(0,3))
  }; gL = vec2(gv.x * ${En(n[3])
  } - gv.z * ${En(n[4])
  }, gv.x * ${En(n[4])
  } + gv.z * ${En(n[3])
  }); gE = length(vec3(gL.x * ${En(n[5])
  }, gv.y * ${En(n[6])
  }, gL.y * ${En(n[7])
  })); if (gE < ge) { ge = gE; gl = gL; }`).join(`
`)}
    float gs = 9.0; vec2 gp, gb;
${[0,1,2].map(n=>`    gp = rs.xz - vec2(${En(nc[n][0])
  }, ${En(nc[n][2]+.0045)
  }); gb = vec2(${En(nc[n+1][0]-nc[n][0])
  }, ${En(nc[n+1][2]-nc[n][2])
  }); gs = min(gs, length(gp - gb * clamp(dot(gp, gb) / dot(gb, gb), 0.0, 1.0)));`).join(`
`)}
    float lobe = clamp(1.15 - ge, 0.0, 1.0), guard = max(1.0 - smoothstep(0.94, 1.0, ge), (1.0 - smoothstep(0.0066, 0.0074, gs)) * smoothstep(0.004, 0.006, y - ${En(nc[1][1]-.011)
})) * smoothstep(0.15, 0.35, D);
    float top = smoothstep(0.835, 0.875, D), fs = fract(u);
    float ribs = aBand(fs, 0.24, 0.80, 0.02) * (1.0 - 0.85 * (aBand(fs, 0.405, 0.435, 0.008) + aBand(fs, 0.605, 0.635, 0.008)));
    float bars = top * ribs * (u < 2.0 ? 1.0 : 0.0) * (u < 1.0 ? 1.0 - thumb : 1.0) * digit;
    float rz = (${En(w5[0])} + ${En(w5[2])} * x - z) / ${En(w5[1])}, ri = clamp(floor(rz + 0.5), 0.0, 2.0);
    float plate = aBand((rz - ri) * ${En(w5[1])}, -0.0016, 0.0016, 0.0006) * aBand(x, -0.0175 + 0.004 * ri, 0.0200 - 0.002 * ri, 0.0012) * smoothstep(0.62, 0.70, D) * (1.0 - digit);
    float rub = max(guard, max(bars, plate));
    col = mix(col, ${Ui(ys.rubber)}, rub); rough = mix(rough, 0.46, rub); kind = mix(kind, 2.0, rub);
    float rim = aBand(ge, 0.80, 0.87, 0.02) * guard;
    float slot = (aBand(gl.y, -0.0052, -0.0036, 0.0004) + aBand(gl.y, 0.0012, 0.0028, 0.0004)) * aBand(gl.x, -0.0052, 0.0052, 0.0006) * (1.0 - smoothstep(0.70, 0.80, ge)) * guard;
    h += 0.0011 * bars + 0.0010 * plate + 0.0006 * guard * (0.4 + 0.6 * lobe) - 0.00035 * rim - 0.0006 * slot;
    col *= (1.0 + 0.5 * guard * lobe * lobe) * (1.0 - 0.3 * rim) * (1.0 - 0.55 * slot);
    float dash = step(fract(r / 0.0024), 0.60), free = (1.0 - rub) * (1.0 - cuff) * (1.0 - saddle);
    float gd = clamp(gD, 25.0, 700.0), sA = abs(D - sw) / gd, sB = abs(D + sw) / gd, sd = min(sA, sB), groove = (1.0 - smoothstep(0.0, 0.0006, sd)) * free;
    float row = aBand(sd, 0.0010, 0.0016, 0.00025) * free * (sA < sB ? step(sw, D) : step(D, -sw));
    float cs = abs(u - 2.43) * (j3 - j2), capSeam = (1.0 - smoothstep(0.0, 0.0006, cs)) * (1.0 - palmar);
    float capRow = aBand(cs, 0.0010, 0.0016, 0.00025) * (1.0 - palmar) * step(fract(S * 5.5 + D * 2.0), 0.6);
    float gr = max(groove, capSeam); h -= 0.00045 * gr; col *= 1.0 - 0.45 * gr;
    float st = max(row * dash, max(capRow, prow * 0.55)); col = mix(col, ${Ui(ys.stitch)}, 0.85 * st); h += 0.00022 * st;
    float c1 = (A - j1) / 0.0013, c2 = (A - j2) / 0.0013, c0 = (A - 0.0135) / 0.0014;
    float cre = (exp(-c1 * c1) + exp(-c2 * c2)) * digit, root = exp(-c0 * c0) * (1.0 - thumb) * palmar;
    h -= 0.0006 * (cre * palmar + root) + 0.00025 * cre * back * (1.0 - rub); col *= 1.0 - 0.35 * (cre * palmar + root);
    float ang = atan(y, x), rib = 0.5 + 0.5 * cos(ang * 46.0);
    col = mix(col, ${Ui(ys.cuff)}, cuff); col *= mix(1.0, 0.70 + 0.45 * rib, cuff); h = mix(h, 0.0005 * rib, cuff); rough = mix(rough, 0.88, cuff); kind = mix(kind, 3.0, cuff);
    float strap = aBand(z, 0.0165, 0.0345, 0.0005) * smoothstep(-0.55, -0.45, D) * cuff;
    col = mix(col, ${Ui(ys.strap)}, strap); h = mix(h, 0.0012, strap); rough = mix(rough, 0.80, strap); kind = mix(kind, 0.0, strap);
    float tabE = strap * aBand(x, 0.0080, 0.0280, 0.0008) * smoothstep(0.2, 0.3, D); col = mix(col, ${Ui(ys.rubber)
}, tabE); h += 0.0009 * tabE; rough = mix(rough, 0.45, tabE); kind = mix(kind, 2.0, tabE);
    float srow = strap * (1.0 - tabE) * (aBand(z, 0.0176, 0.0186, 0.0003) + aBand(z, 0.0324, 0.0334, 0.0003)) * step(fract(ang * 14.0), 0.6); col = mix(col, ${Ui(ys.stitch)}, 0.8 * srow);
    float tab = aBand(z, 0.0078, 0.0140, 0.0003) * aBand(x, -0.0225, -0.0090, 0.0005) * smoothstep(0.3, 0.4, D); col = mix(col, ${Ui(ys.tab)
}, tab); h += 0.0006 * tab; rough = mix(rough, 0.7, tab); kind = mix(kind, 0.0, tab);
    col *= 1.0 - 0.4 * aBand(z, 0.0040, 0.0064, 0.0006);
  }
  return col;
}
// sub-millimetre detail by kind: weave (0), pebbled grain (1), moulded rubber (2), knit rib (3), waxed ripstop + beads (4), glass bead tape (5)
vec3 armMicro(vec3 col, vec4 hc, vec4 rs, vec3 rn, float kind, float wet, inout float rough, inout float h) {
  vec3 p = rs.xyz, an = abs(rn); an = an * an; an /= an.x + an.y + an.z + 1e-5;
  float px = max(length(dFdx(p)), length(dFdy(p))), fine = 1.0 - smoothstep(0.00018, 0.00050, px);      // fade detail the pixels cannot hold
  float wf = 5712.0, weave = (sin(p.y * wf) * sin(p.z * wf)) * an.x + (sin(p.x * wf) * sin(p.z * wf)) * an.y + (sin(p.x * wf) * sin(p.y * wf)) * an.z;
  float n1 = aNoise(p * 950.0), n2 = aNoise(p * 2300.0 + 7.3), big = aNoise(p * 90.0 + 3.1);
  float kFab = 1.0 - min(1.0, abs(kind - 0.0)), kLea = 1.0 - min(1.0, abs(kind - 1.0)), kRub = 1.0 - min(1.0, abs(kind - 2.0)), kRib = 1.0 - min(1.0, abs(kind - 3.0)), kShell = 1.0 - min(1.0, abs(kind - 4.0)), kRefl = 1.0 - min(1.0, abs(kind - 5.0));
  h += fine * (kFab * 0.00005 * weave + kLea * 0.00011 * (n1 * 0.7 + n2 * 0.3 - 0.5) + kRub * 0.00003 * (n2 - 0.5) + kRib * 0.00006 * weave + kShell * 0.000035 * weave + kRefl * 0.00004 * (n2 - 0.5));
  col *= 1.0 + fine * (kFab * 0.06 * weave + kLea * 0.16 * (n1 - 0.5) + kRib * 0.08 * weave + kShell * 0.04 * weave) + (big - 0.5) * (0.16 * kLea + 0.10 * kFab + 0.10 * kShell + 0.06 * kRub);
  rough += (big - 0.5) * (0.10 * kLea + 0.10 * kShell + 0.12 * kRub) + fine * (n1 - 0.5) * 0.10 * kLea;
  // rain beads on the shell (laid out in the sleeve's own angle / length coordinates) and, sparser, on the rubber
  if (wet > 0.01 && (kShell + kRefl + kRub) > 0.3) {
    vec2 q = rs.w > 0.5 ? vec2(atan(hc.z, hc.w) * 0.046, hc.x) : vec2(dot(p, vec3(0.8, 0.0, 0.6)), dot(p, vec3(-0.42, 0.7, 0.57)));
    float bead = 0.0, wetR = 0.0;
    for (int o = 0; o < 2; o++) {
      float cell = o == 0 ? 0.0085 : 0.0041; vec2 g = q / cell + float(o) * 13.7, id = floor(g), fr = fract(g);
      float r1 = aHash(vec3(id, 1.0 + float(o))), r2 = aHash(vec3(id, 5.0)), r3 = aHash(vec3(id, 9.0));
      float rad = (o == 0 ? 0.0019 : 0.0010) * (0.55 + 0.6 * r3), on = step(r1, (o == 0 ? 0.42 : 0.5) * wet * (rs.w > 0.5 ? 1.0 : 0.5));
      float d = length((fr - (0.25 + 0.5 * vec2(r2, r3))) * cell) / rad;
      bead = max(bead, on * sqrt(max(0.0, 1.0 - d * d)) * rad * 0.55); wetR = max(wetR, on * (1.0 - smoothstep(0.85, 1.0, d)));
    }
    h += bead; rough = mix(rough, 0.07, wetR); col *= 1.0 - 0.18 * wetR;
  }
  rough = clamp(rough, 0.05, 1.0);
  return col;
}
vec3 armBump(vec3 N, vec3 vp, float h) {
  vec3 dpx = dFdx(vp), dpy = dFdy(vp), r1 = cross(dpy, N), r2 = cross(N, dpx);
  float det = dot(dpx, r1); vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(det) * N - g);
}
`;
function QE(n){
  let e=new n.MeshStandardMaterial({
    color:16777215,roughness:.8,metalness:0
  });
  return e.name="saltline_arm",e.onBeforeCompile=t=>{
    Object.assign(t.uniforms,BTGame.armClip);
    t.fragmentShader=BTGame.btCut(t.fragmentShader,true);
    t.uniforms.uArmWet=kh,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aRest; attribute vec4 aHand; varying vec4 vArmRest; varying vec4 vArmHand; varying vec3 vArmN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vArmRest = aRest; vArmHand = aHand; vArmN = normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uArmWet; varying vec4 vArmRest; varying vec4 vArmHand; varying vec3 vArmN;
`+MD).replace("#include <map_fragment>",`#include <map_fragment>
  vec3 armPx = dFdx(-vViewPosition), armPy = dFdy(-vViewPosition), armNg = normalize(cross(armPx, armPy)), armR1 = cross(armPy, armNg), armR2 = cross(armNg, armPx);
  float armGD = length(dFdx(vArmHand.z) * armR1 + dFdy(vArmHand.z) * armR2) / max(abs(dot(armPx, armR1)), 1e-12);
  float armRough, armH, armKind; vec3 armCol = armSurface(vArmHand, vArmRest, armGD, armRough, armH, armKind);
  armCol = armMicro(armCol, vArmHand, vArmRest, normalize(vArmN), armKind, uArmWet, armRough, armH);
  diffuseColor.rgb = armCol;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = armRough;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  normal = armBump(normal, -vViewPosition, armH);`)
  .replace("#include <lights_pars_begin>",n.ShaderChunk.lights_pars_begin.replace(
    "light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );",
    `light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
     light.color /= 1.0 + .28 * max(light.color.r, max(light.color.g, light.color.b));`))
  },e.customProgramCacheKey=()=>"saltline-arm-rc4",e
}
JE();
var U0=K,la=St,iS=Je,nl=Cu.upper,Lu=Cu.fore,ic=Math.PI,Iy=[.42,.84],sS={
  flex:[-1.22,1.4],deviation:[-.61,.35],twist:[-1.66,1.66]
},S5={
  right:[.8,-.6,0],left:[-.8,-.6,0]
},oS=[.04,.22,.16,0],_D=[.16,.2,.2],wD=(n,e)=>cy(n,Fr,e),rS=(n,e={})=>Jl(n,e.palm===void 0?{
  ...e,palm:Fr
}:e);
function Lh(n){
  return n.map(e=>e.type==="capsule"?vs([-e.a[0],e.a[1],e.a[2]],[-e.b[0],e.b[1],e.b[2]],e.r):mn([-e.c[0],e.c[1],e.c[2]],e.h,[e.q[0],-e.q[1],-e.q[2],e.q[3]],e.r))
}
var Ry={};
function aS(n="right"){
  if(Ry[n])return Ry[n];
  let e=n==="left"?qE(My()):My(),t=new pt;
  return t.setAttribute("position",new nt(e.position,3)),t.setAttribute("normal",new nt(e.normal,3)),t.setAttribute("skinIndex",new nt(e.skinIndex,4)),t.setAttribute("skinWeight",new nt(e.skinWeight,4)),t.setAttribute("aRest",new nt(e.rest,4)),t.setAttribute("aHand",new nt(e.hand,4)),t.setIndex(new nt(e.index,1)),t.boundingSphere=new an(new U0(0,0,.2),.7),t.boundingBox=new B0(new U0(-.5,-.5,-.5),new U0(.5,.5,.9)),t.userData={
    triCount:e.triCount,buildMs:e.ms
  },Ry[n]=t
}
var eS=null;
function lS(){
  return eS||(eS=QE(ut))
}
var F1=new U0,tS=new U0,nS=new U0,Nr=new U0,tl=new U0,Ph=new U0,yo=new U0,sr=new U0,zh=new U0,N1=new U0,Fu=new U0,bs=new la,ni=new la,E5=new la,Cy=new la,ky=new la,Dh=new iS,ED=new U0,Py=new U0(0,0,1),SD=new _0,Ih=(n,e)=>n.isVector3?e.copy(n):e.set(n[0],n[1],n[2]);
function Fh(n,e={}){
  let t=e.side==="left"?"left":"right",i=t==="left"?-1:1,s=new At;
  s.name="arm-"+t;
  let o=T1.map(A=>{
    let F=new qr;
    return F.name=A,F
  }),r=o,a=r[0],l=r[1],c=r[2],u=r[3],f=r[4];
  s.add(a),a.add(l),l.add(c,u,f),l.position.set(0,0,-nl),c.position.set(0,0,-.09),u.position.set(0,0,-.2),f.position.set(0,0,-Lu);
  let h=[],p=[],d=[],m=[];
  for(let A=0;
  A<5;
  A++)for(let F=0;
  F<3;
  F++){
    let H=r[l0.digit(A,F)],N=r[l0.helper(A,F)],Z=F?r[l0.digit(A,F-1)]:f,Q=t0[A];
    Z.add(H,N),F?H.position.set(0,0,-Q.len[F-1]):H.position.set(Q.base[0]*i,Q.base[1],Q.base[2]),N.position.copy(H.position),m.push(H.position.clone()),h.push(_h(A,F,jl,new la)),p.push(H),d.push(N)
  }
  let x=A=>(i<0&&(A.y=-A.y,A.z=-A.z),A),v=new Float32Array(Un),y=new Float32Array(Un),b=new Float32Array(5),g=new Float32Array(5),E=0;
  function M(){
    for(let A=0;
    A<Un;
    A++)y[A]=v[A];
    for(let A=0;
    A<4;
    A++)y[4+A]+=oS[A]*E;
    for(let A=0;
    A<5;
    A++){
      let F=b[A];
      F!==0&&(y[A*4+1]+=F,y[A*4+2]+=F*.6,A&&(y[A*4]+=F*.4))
    }
    ly(y);
    for(let A=0;
    A<5;
    A++)for(let F=0;
    F<3;
    F++){
      let H=A*3+F,N=p[H],Z=d[H];
      x(_h(A,F,y,N.quaternion)),Z.quaternion.copy(x(bs.copy(h[H]))).slerp(N.quaternion,.5);
      let Q=A===0&&F===0?0:y[A*4+F]-jl[A*4+F],W=Math.sin(Math.min(Math.max(Q,0),2)*.5);
      F1.set(0,_D[F]*t0[A].rad[F]*W*W,0).applyQuaternion(Z.quaternion),Z.position.copy(m[H]).add(F1)
    }
  }
  function _(A){
    for(let F=0;
    F<Un;
    F++)v[F]=A[F]
  }
  let T={
    reach:0,wristFlex:0,wristDeviation:0,twist:0,violation:0,lean:0,elbow:new U0,shoulder:new U0
  },w=new U0,S=new U0,R=new la,z=!1,I={
    x:0,y:0,vx:0,vy:0
  };
  function L(A,F,H,N,Z,Q){
    Ih(A,Nr),Nr.x*=i,Ih(F,tl),tl.x*=i,E5.copy(H),x(E5),N?(Ih(N,sr),sr.x*=i):sr.set(.8,-.6,0),yo.subVectors(tl,Nr);
    let W=yo.length()||1e-6;
    yo.multiplyScalar(1/W);
    let J=(nl+Lu)*.999,G=Math.abs(nl-Lu)+.02,te=0;
    W>J&&Z>0&&(te=Math.min(Z,W-J),Nr.addScaledVector(yo,te),W-=te);
    let oe=Math.max(0,W-J);
    oe>0?(W=J,tl.copy(Nr).addScaledVector(yo,W)):W<G&&(W=G,tl.copy(Nr).addScaledVector(yo,W));
    let ee=(W*W+nl*nl-Lu*Lu)/(2*W),le=Math.sqrt(Math.max(0,nl*nl-ee*ee));
    sr.addScaledVector(yo,-sr.dot(yo)),sr.lengthSq()<1e-8&&(sr.set(0,-1,0).addScaledVector(yo,yo.y),sr.lengthSq()<1e-8&&sr.set(1,0,0).addScaledVector(yo,-yo.x)),sr.normalize(),Ph.copy(Nr).addScaledVector(yo,ee).addScaledVector(sr,le),zh.crossVectors(sr,yo).normalize(),Fu.subVectors(Nr,Ph).normalize(),N1.crossVectors(Fu,zh),Cy.setFromRotationMatrix(Dh.makeBasis(zh,N1,Fu)),Fu.subVectors(Ph,tl).normalize(),N1.crossVectors(Fu,zh),ky.setFromRotationMatrix(Dh.makeBasis(zh,N1,Fu)),bs.copy(ky).invert().multiply(E5),bs.w<0&&(bs.x=-bs.x,bs.y=-bs.y,bs.z=-bs.z,bs.w=-bs.w);
    let xe=2*Math.atan2(bs.z,bs.w);
    for(;
    xe>ic/2;
    )xe-=2*ic;
    for(;
    xe<=-1.5*ic;
    )xe+=2*ic;
    ni.setFromAxisAngle(Py,-xe).multiply(bs),ni.w<0&&(ni.x=-ni.x,ni.y=-ni.y,ni.z=-ni.z,ni.w=-ni.w);
    let j=Math.sqrt(ni.x*ni.x+ni.y*ni.y+ni.z*ni.z),O=2*Math.atan2(j,ni.w),q=j>1e-9?O/j:2,ue=-ni.x*q,de=ni.y*q,$=xe+ic/2,se=sS;
    return T.reach=oe,T.lean=te,T.wristFlex=ue,T.wristDeviation=de,T.twist=$,T.violation=Math.max(0,se.flex[0]-ue,ue-se.flex[1],se.deviation[0]-de,de-se.deviation[1],se.twist[0]-$,$-se.twist[1]),Q&&(T.elbow.set(Ph.x*i,Ph.y,Ph.z),T.shoulder.set(Nr.x*i,Nr.y,Nr.z),a.position.copy(T.shoulder),x(a.quaternion.copy(Cy)),x(l.quaternion.copy(Cy).invert().multiply(ky)),x(f.quaternion.copy(bs)),x(R.setFromAxisAngle(Py,xe*Iy[0])),c.quaternion.copy(R),x(u.quaternion.setFromAxisAngle(Py,xe*Iy[1])),F1.set(tl.x*i,tl.y,tl.z),z&&S.subVectors(F1,w),w.copy(F1),z=!0),T
  }
  _(jl),M(),a.position.set(0,0,nl+Lu),s.updateMatrixWorld(!0);
  let U=new _a(o),k=new Gr(aS(t),e.material||lS());
  k.name="arm-mesh-"+t,k.frustumCulled=!1,k.castShadow=!1,k.receiveShadow=!0,s.add(k),k.bind(U,new iS);
  let C={
    side:t,group:s,mesh:k,bones:o,skeleton:U,ik:T,pose:v,hand:f,bone:Object.fromEntries(T1.map((A,F)=>[A,o[F]])),triCount:k.geometry.userData.triCount,setLayer(A){
      return s.traverse(F=>F.layers.set(A)),C
    },setVisible(A){
      return s.visible=!!A,C
    },setFingers(A,F=1){
      return A=Za(A),F>=1?_(A):tn(v,v,A,F),M(),C
    },blendFingers(A,F,H){
      return tn(v,Za(A),Za(F),H),M(),C
    },setFinger(A,F,H=1){
      typeof A=="string"&&(A=Eh.indexOf(A));
      for(let N=0;
      N<4;
      N++)v[A*4+N]+=(F[N]-v[A*4+N])*H;
      return M(),C
    },setTrigger(A){
      return A=A<0?0:A>1?1:A,A!==E&&(E=A,M()),C
    },get trigger(){
      return E
    },get shown(){
      return y
    },solve(A,F,H,N=null,Z=null){
      return L(A,F,H,N,Z&&Z.lean?Z.lean:0,!0)
    },solveMatrix(A,F,H=null,N=null){
      return F.decompose(tS,ni,ED),L(A,tS,E5.copy(ni),H,N&&N.lean?N.lean:0,!0)
    },findPole(A,F,H,N=null){
      let Z=Ih(A,new U0),Q=Ih(F,new U0),W=H.clone(),J=Q.clone().sub(Z).normalize(),G=Ih(N||S5[t],new U0);
      G.addScaledVector(J,-G.dot(J)).normalize();
      let te=new U0().crossVectors(J,G),oe=new U0,ee=new U0,le=1e9;
      for(let xe=0;
      xe<24;
      xe++){
        let j=xe/24*2*ic;
        ee.copy(G).multiplyScalar(Math.cos(j)).addScaledVector(te,Math.sin(j));
        let O=L(Z,Q,W,ee,0,!1),q=O.violation+.12*(1-Math.cos(j));
        q<le&&(le=q,oe.copy(ee))
      }
      return oe
    },fitGrip(A,F={}){
      let H=A;
      if(F.space==="parent"||F.space==="world"){
        let Z=s.parent;
        s.updateWorldMatrix(!0,!0),Dh.copy(f.matrixWorld).invert(),Z&&F.space==="parent"&&Dh.multiply(Z.matrixWorld),H=Th(A,Dh)
      }
      i<0&&(H=Lh(H));
      let N=rS(H,F);
      return F.apply!==!1&&(_(N),M()),N
    },socket(A,F,H,N,Z){
      return i>0?M5(A,F,H,N,Z):(nS.set(-F.x,F.y,F.z),ni.set(H.x,-H.y,-H.z,H.w),M5(A,nS,ni,N,Z),N.x=-N.x,Z.y=-Z.y,Z.z=-Z.z,N)
    },gripFrame(A,F,H){
      let N=nn[A].frame;
      return F.copy(N.p),H.copy(N.q),i<0&&(F.x=-F.x,H.y=-H.y,H.z=-H.z),F
    },penetration(A,F){
      return Kl(y,i<0?Lh(A):A,F)
    },selfPenetration(A){
      return cy(y,Fr,A)
    },clearInertia(){
      b.fill(0);g.fill(0);I.x=I.y=I.vx=I.vy=0;
      S.set(0,0,0);z=false;M()
    },impulse(A=1){for(let F=0;F<5;F++)g[F]+=A*(1.6+.3*F);I.vx+=A*.5,I.vy-=A*.35},update(A){
      if(!(A>0))return;
      const decay=Math.exp(-17*A),theta=Math.sqrt(611)*A;
      const cos=decay*Math.cos(theta),sin=decay*Math.sin(theta)/Math.sqrt(611);
      let dirty=false;
      for(let h=0;h<5;h++){
        const a=b[h],v=g[h];
        if(a===0&&v===0)continue;
        dirty=true;
        const val=(cos+17*sin)*a+sin*v,vel=(cos-17*sin)*v-900*sin*a;
        if(!Number.isFinite(val+vel)||(Math.abs(val)<.00004&&Math.abs(vel)<.003)){b[h]=g[h]=0}
        else {b[h]=Math.max(-.18,Math.min(.18,val));g[h]=Math.max(-4,Math.min(4,vel))}
      }
      if(dirty)M();
      const damp=Math.exp(-9*A),ang=Math.sqrt(179)*A;
      const wc=damp*Math.cos(ang),ws=damp*Math.sin(ang)/Math.sqrt(179);
      const vx=I.vx-Math.max(-.54,Math.min(.54,S.y*9)),vy=I.vy+Math.max(-.54,Math.min(.54,S.x*9*i));
      I.vx=(wc-9*ws)*vx-260*ws*I.x;I.vy=(wc-9*ws)*vy-260*ws*I.y;
      I.x=(wc+9*ws)*I.x+ws*vx;I.y=(wc+9*ws)*I.y+ws*vy;
      S.set(0,0,0);
      let H=Math.max(-.06,Math.min(.06,I.x)),N=Math.max(-.06,Math.min(.06,I.y));
      Math.abs(H)>1e-5||Math.abs(N)>1e-5?(bs.set(H*.5,N*.5,0,1).normalize(),c.quaternion.copy(R).multiply(bs)):c.quaternion.copy(R)
    },dispose(){
      s.parent&&s.parent.remove(s),U.dispose()
    }
  };
  return e.layer!=null&&C.setLayer(e.layer),C
}
async function TD(n){
  let e=Fh(n,{
    side:"right"
  }),t=Fh(n,{
    side:"left"
  }),i=new At;
  i.name="hands-studio",n.scene.add(i);
  let s={
    view:"back",pose:["relaxed","relaxed"],poseSet:!1,blend:null,trig:0,grip:null,held:"rifle",gun:null,t:0
  },o={
    rifle:[.118,-.122,-.275,.034,.085,-.03],pistol:[.135,-.078,-.5,.06,.12,-.07]
  },r={
    p:new U0,q:new la
  },a=new U0(0,-.055,.085),l=new U0(0,-.04,-.256),c=new U0(0,-.012,.045),u=new U0,f=new la,h=new U0,p=new la,d=[0,1.68,4],m={
    back:[[.2,1.34,.78],[0,1.25,0],26,0],palm:[[.2,1.34,.78],[0,1.25,0],26,ic],side:[[.74,1.3,.34],[0,1.24,0],26,0],arm:[[.62,1.02,.62],[.06,.98,0],30,0]
  },x=typeof window<"u"?window.__setShot:null;
  function v(){
    let M=s.view==="fp";
    for(let _ of[e,t])(M?n.camera:i).add(_.group),_.setLayer(M?Ro:Ia),_.group.position.set(0,0,0),_.group.quaternion.identity();
    if(!M){
      let _=m[s.view]||m.back;
      i.position.set(0,1.16,0),i.rotation.set(ic/2,0,0),i.rotateZ(_[3]);
      for(let T of[e,t]){
        let w=T===e?1:-1;
        T.bone.upperArm.position.set(.125*w,0,nl+Lu);
        for(let S of["upperArm","forearm","forearmTwist1","forearmTwist2","hand"])T.bone[S].quaternion.identity()
      }
    }
  }
  function y(){
    let M=s.view==="fp";
    if(s.blend){
      let _=s.blend[2]!=null?+s.blend[2]:.5-.5*Math.cos(s.t*1.6);
      e.blendFingers(s.blend[0],s.blend[1],_),t.blendFingers(s.blend[0],s.blend[1],_)
    }else s.poseSet?(e.setFingers(s.pose[0]),t.setFingers(s.pose[1])):s.grip?(e.setFingers("foregrip"),t.setFingers("foregrip")):M&&s.held==="pistol"?(e.setFingers(s.trig?"trigger":"pistol_grip"),t.setFingers("pistol_support")):M?(e.setFingers(s.trig?"trigger":"rifle_grip"),t.setFingers("foregrip")):(e.setFingers(s.pose[0]),t.setFingers(s.pose[1]));
    if(e.setTrigger(s.trig==="anim"?.5-.5*Math.cos(s.t*4):+s.trig||0),!!M)if(s.grip)for(let _ of[e,t]){
      let T=_===e?1:-1;
      h.set(s.grip[0]+.11*T,s.grip[1],s.grip[2]),p.setFromRotationMatrix(Dh.makeBasis(zh.set(0,.86*T,-.5*T).normalize(),N1.set(-T,0,0),Fu.set(0,.5,.86).normalize())),_.socket("foregrip",h,p,u,f),_.solve(er[_.side],u,f,null,{
        lean:.15
      })
    }else{
      let _=s.gun||o[s.held]||o.rifle,T=s.held==="pistol";
      r.p.set(_[0],_[1],_[2]),r.q.setFromEuler(SD.set(_[3]||0,_[4]||0,_[5]||0,"YXZ")),h.copy(T?c:a).applyQuaternion(r.q).add(r.p),e.socket(T?"pistol_grip":"rifle_grip",h,r.q,u,f),e.solve(er.right,u,f,null,{
        lean:.2
      }),T||h.copy(l).applyQuaternion(r.q).add(r.p),t.socket(T?"pistol_support":"foregrip",h,r.q,u,f),t.solve(er.left,u,f,null,{
        lean:.2
      })
    }
  }
  function b(M,_){
    if(M.hview&&(s.view=M.hview),M.hpose!=null){
      let w=String(M.hpose).split(",");
      s.pose=[di[w[0]]?w[0]:"relaxed",di[w[1]||w[0]]?w[1]||w[0]:"relaxed"],s.poseSet=M.hpose!=="",s.blend=null
    }
    if(M.hblend!=null){
      let w=String(M.hblend).split(",");
      s.blend=di[w[0]]&&di[w[1]]?w:null
    }
    M.htrig!=null&&(s.trig=M.htrig==="anim"?"anim":+M.htrig),M.hgrip!=null&&(s.grip=M.hgrip===""?null:String(M.hgrip).split(",").map(Number)),M.hheld!=null&&(s.held=M.hheld==="pistol"?"pistol":"rifle"),M.hgun!=null&&(s.gun=M.hgun===""?null:String(M.hgun).split(",").map(Number)),M.hwet!=null&&(kh.value=+M.hwet),v(),y();
    for(let w of[e,t])console.log(`[hands] ${w.side
    }: view ${s.view
    }, ${w.triCount
    } tris`+(s.view==="fp"?`, reach ${w.ik.reach.toFixed(3)
    } flex ${w.ik.wristFlex.toFixed(2)
    } dev ${w.ik.wristDeviation.toFixed(2)
    } twist ${w.ik.twist.toFixed(2)
    } violation ${w.ik.violation.toFixed(2)
    }`:""));
    let T={};
    if(!M.cam)if(s.view==="fp")T.cam=[...d,d[0]+.28,d[1]-.01,d[2]+1].join(","),M.fov||(T.fov=74);
    else{
      let w=m[s.view]||m.back;
      T.cam=[...w[0],...w[1]].join(","),M.fov||(T.fov=w[2])
    }
    return!_&&x&&x(T),T
  }typeof window<"u"&&(window.__setShot=M=>{
    M&&(M.hview||M.hpose!=null||M.hblend!=null||M.htrig!=null||M.hgrip!=null||M.hheld!=null||M.hgun!=null||M.hwet!=null)&&b(M,!1),x&&x(M)
  },window.__hands={
    R:e,L:t,st:s,apply:M=>b(M,!1)
  });
  let g=b(n.params||{},!0),E=g.cam?g.cam.split(",").map(Number):[.2,1.34,.78,0,1.25,0];
  return g.fov&&!(n.params&&n.params.fov)&&(n.camera.fov=g.fov,n.camera.updateProjectionMatrix()),{
    cam:E.slice(0,3),target:E.slice(3,6),R:e,L:t,state:s,update(M){
      s.t+=M,(s.trig==="anim"||s.blend&&s.blend[2]==null)&&y(),e.update(M),t.update(M)
    }
  }
}
var W0=K,Ur=St,Nu=Je,Nh=new W0(1,1,1),cS=n=>(n=n<0?0:n>1?1:n,n*n*n*(n*(6*n-15)+10));
function fS(n,e){
  let t=new W0(n[0],n[1],n[2]).normalize().negate(),i=new W0(e[0],e[1],e[2]);
  return i.addScaledVector(t,-i.dot(t)).normalize(),new Ur().setFromRotationMatrix(new Nu().makeBasis(new W0().crossVectors(i,t),i,t))
}
function hS(n,e,t,i){
  return new W0(n==="left"?-i[0]:i[0],i[1],i[2]).applyQuaternion(e).negate().add(new W0(t[0],t[1],t[2]))
}
function il(n,e,t,i=new Ur){
  let s=typeof e=="string"?nn[e].frame:e,o=new W0,r=new Ur,a=n==="left",l=a?new W0(-t.x,t.y,t.z):t,c=a?new Ur(i.x,-i.y,-i.z,i.w):i;
  return r.copy(c).multiply(new Ur().copy(s.q).invert()),o.copy(s.p).negate().applyQuaternion(r).add(l),a&&(o.x=-o.x,r.y=-r.y,r.z=-r.z),{
    p:o,q:r
  }
}
function AD(n){
  let e=-1e9,t=new W0,i=new Ur,s=(o,r,a)=>{
    let l=-Fr(o,r,a);
    l>e&&(e=l)
  };
  for(let o of n)if(o.type==="capsule"){
    let r=new W0(...o.a),a=new W0(...o.b),l=a.clone().sub(r),c=l.length()||1e-9;
    l.multiplyScalar(1/c);
    let u=new W0(1,0,0);
    Math.abs(l.x)>.9&&u.set(0,1,0),u.addScaledVector(l,-u.dot(l)).normalize();
    let f=new W0().crossVectors(l,u);
    for(let h=0;
    h<=8;
    h++)for(let p=0;
    p<12;
    p++){
      let d=p/12*Math.PI*2;
      t.copy(r).addScaledVector(l,c*h/8).addScaledVector(u,Math.cos(d)*o.r).addScaledVector(f,Math.sin(d)*o.r),s(t.x,t.y,t.z)
    }
  }else{
    i.set(o.q[0],o.q[1],o.q[2],o.q[3]);
    let r=o.h,a=6;
    for(let l=0;
    l<6;
    l++){
      let c=l>>1,u=l&1?1:-1,f=(c+1)%3,h=(c+2)%3;
      for(let p=0;
      p<=a;
      p++)for(let d=0;
      d<=a;
      d++){
        let m=[0,0,0];
        m[c]=u*r[c],m[f]=(p/a*2-1)*Math.max(0,r[f]-o.r),m[h]=(d/a*2-1)*Math.max(0,r[h]-o.r),t.set(m[0],m[1],m[2]).applyQuaternion(i),s(t.x+o.c[0],t.y+o.c[1],t.z+o.c[2])
      }
    }
  }
  return e
}
function ca(n,e,t,i,s,o={}){
  let r=new Nu().compose(t,i,Nh).invert(),a=Th(s,r);
  e==="left"&&(a=Lh(a));
  let l=Jl(a,{
    palm:Fr,...o
  });
  return{
    name:n,side:e,p:t.clone(),q:i.clone(),pose:l,shapes:a,depth:Kl(l,a).depth,palm:()=>AD(a)
  }
}
function dS(n,e,t,i=null){
  let s=n.shapes;
  if(i){
    let r=new Nu().compose(n.p,n.q,Nh).invert(),a=Th(i,r);
    n.side==="left"&&(a=Lh(a)),s=s.concat(a)
  }
  let o=Jl(s,{
    palm:Fr,...t
  });
  return{
    ...n,name:e,pose:o,shapes:s,depth:Kl(o,s).depth
  }
}
function Uu(n,e,t,i,s=null,o={}){
  s=s||n.pose;
  let r=new W0(i[0],i[1],i[2]).applyMatrix4(new Nu().compose(n.p,n.q,Nh).invert());
  n.side==="left"&&(r.x=-r.x);
  let a=Float32Array.from(s);
  if(o.start)for(let c=0;
  c<4;
  c++)a[t*4+c]=o.start[c];
  let l=FE(a,t,[r.x,r.y,r.z],o);
  return{
    ...n,name:e,pose:a,depth:Kl(a,n.shapes).depth,miss:l
  }
}
var T5=tr();
function pS(n,e,t=n.pose,i=.5){
  Sh(t,e,T5);
  let s=t0[e],o=e*4,r=new W0().copy(T5.j[o+2]).lerp(T5.j[o+3],i);
  return r.addScaledVector(new W0(0,-1,0).applyQuaternion(T5.q[e*3+2]),s.rad[2]+(s.rad[3]-s.rad[2])*i),n.side==="left"&&(r.x=-r.x),r.applyMatrix4(new Nu().compose(n.p,n.q,Nh))
}
var Dy=tr(),U1=new W0,uS=new W0;
function RD(n,e,t,i,s,o,r,a){
  Sh(n,e,Dy);
  let l=t0[e],c=Dy.j,u=e*4,f=-1e9;
  for(let p=e===0?1:0;
  p<3;
  p++){
    let d=c[u+p],m=c[u+p+1],x=p===2?l.rad[3]/l.len[2]:0;
    for(let v=0;
    v<6;
    v++){
      let y=e===0&&p===1?a+(1-a)*v/5:v/5,b=y*(1-x),g=l.rad[p]+(l.rad[p+1]-l.rad[p])*y-h5(t,d.x+(m.x-d.x)*b,d.y+(m.y-d.y)*b,d.z+(m.z-d.z)*b);
      g>f&&(f=g)
    }
  }
  U1.copy(c[u+2]).lerp(c[u+3],.55),uS.set(0,-1,0).applyQuaternion(Dy.q[e*3+2]),U1.addScaledVector(uS,l.rad[2]+(l.rad[3]-l.rad[2])*.55);
  let h=Math.hypot(U1.x-i,U1.y-s,U1.z-o);
  return{
    cost:h+6*Math.max(0,f+r),miss:h,deep:f
  }
}
function R5(n,e,t,i,s={}){
  let o=new W0(i[0],i[1],i[2]).applyMatrix4(new Nu().compose(n.p,n.q,Nh).invert());
  n.side==="left"&&(o.x=-o.x);
  let r=Float32Array.from(s.base||n.pose),a=t*4,l=s.skin??8e-4,c=[0,0,0,0],u=[0,0,0,0],f=[0,0,0,0],h=[7,6,4,5];
  for(let x=0;
  x<4;
  x++)c[x]=xs.min[a+x],u[x]=xs.max[a+x];
  let p=1e9,d=0,m=0;
  for(let x=0;
  x<3;
  x++){
    let v=[0,0,0,0];
    for(v[0]=0;
    v[0]<h[0];
    v[0]++)for(v[1]=0;
    v[1]<h[1];
    v[1]++)for(v[2]=0;
    v[2]<h[2];
    v[2]++)for(v[3]=0;
    v[3]<h[3];
    v[3]++){
      for(let b=0;
      b<4;
      b++)r[a+b]=c[b]+(u[b]-c[b])*(h[b]>1?v[b]/(h[b]-1):.5);
      let y=RD(r,t,n.shapes,o.x,o.y,o.z,l,s.root??.35);
      if(y.cost<p){
        p=y.cost,d=y.miss,m=y.deep;
        for(let b=0;
        b<4;
        b++)f[b]=r[a+b]
      }
    }
    for(let y=0;
    y<4;
    y++){
      let b=(u[y]-c[y])/(h[y]-1);
      c[y]=Math.max(xs.min[a+y],f[y]-b),u[y]=Math.min(xs.max[a+y],f[y]+b)
    }
  }
  for(let x=0;
  x<4;
  x++)r[a+x]=f[x];
  return{
    ...n,name:e,pose:r,depth:Kl(r,n.shapes).depth,miss:d,deep:m
  }
}
function mS(n,e=n.pose,t=[1,2,3,4]){
  let i=ra(e,tr()),s=new Nu().compose(n.p,n.q,Nh),o=n.side==="left"?-1:1,r=[],a=l=>new W0(l.x*o,l.y,l.z).applyMatrix4(s).toArray();
  for(let l of t)for(let c=0;
  c<3;
  c++){
    let u=t0[l],f=i.j[l*4+c],h=i.j[l*4+c+1],p=c===2?h.clone().lerp(f,u.rad[3]/u.len[2]):h;
    r.push(vs(a(f),a(p),(u.rad[c]+u.rad[c+1])/2))
  }
  return r
}
function gi(n,e,t){
  let i=n.attributes.position.array,s=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9],r=0;
  for(let a=0;
  a<i.length;
  a+=3){
    let l=i[a],c=i[a+1],u=i[a+2];
    l<e[0]||l>t[0]||c<e[1]||c>t[1]||u<e[2]||u>t[2]||(r++,l<s[0]&&(s[0]=l),l>o[0]&&(o[0]=l),c<s[1]&&(s[1]=c),c>o[1]&&(o[1]=c),u<s[2]&&(s[2]=u),u>o[2]&&(o[2]=u))
  }
  return{
    min:s,max:o,n:r
  }
}
function Bu(n,e,t,i=.01){
  let s=[];
  for(let o=t[1];
  o>e[1]+1e-9;
  o-=i){
    let r=gi(n,[e[0],Math.max(e[1],o-i),e[2]],[t[0],o,t[2]]);
    r.n&&s.push({
      y:o-i/2,x0:r.min[0],x1:r.max[0],z0:r.min[2],z1:r.max[2],n:r.n
    })
  }
  return s
}
function gS(n){
  let e=Math.max(...n.map(l=>l.z1-l.z0)),t=n.filter(l=>l.z1-l.z0>.75*e),i=l=>{
    let c=0,u=0,f=0,h=0;
    for(let m of t)c+=m.y,u+=m[l],f+=m.y*m.y,h+=m.y*m[l];
    let p=t.length,d=p>1?(p*h-c*u)/(p*f-c*c):0;
    return[(u-d*c)/p,d]
  },s=i("z0"),o=i("z1"),r=l=>s[0]+s[1]*l,a=l=>o[0]+o[1]*l;
  return{
    rake:Math.atan(-(s[1]+o[1])/2),hw:Math.max(...t.map(l=>Math.max(-l.x0,l.x1))),top:Math.max(...n.map(l=>l.y)),bottom:Math.min(...n.map(l=>l.y)),front:r,back:a,centre:l=>(r(l)+a(l))/2,depth:l=>a(l)-r(l)
  }
}
var xS={
  shoulder:{
    right:[er.right[0],er.right[1],er.right[2]],left:[er.left[0],er.left[1],er.left[2]]
  },lean:.2
},A5=n=>({
  p:new W0,q:new Ur,pose:new Float32Array(Un),trig:0,pole:new W0().fromArray(S5[n]),sh:new W0().fromArray(xS.shoulder[n])
});
function vS(n,e=1){
  let t=Fh(n,{
    side:"right"
  }),i=Fh(n,{
    side:"left"
  }),s=[t,i];
  for(let S of s)S.setLayer(e),n.camera&&n.camera.add(S.group);
  let o={
    r:A5("right"),l:A5("left")
  },r=[o.r,o.l];
  o.r.pose.set(di.relaxed),o.l.pose.set(di.relaxed);
  let a=s.map((S,R)=>({
    last:A5(S.side),from:A5(S.side),fromL:{
      p:new W0,q:new Ur
    },v:new W0,w:new W0,side:R?-1:1
  })),l=new W0,c=new Ur,u=new W0,f=new Float32Array(Un),h={
    lean:xS.lean
  },p=new Ur,d=new Ur,m=new W0,x=new W0,v=new W0,y=1,b=0,g=!0,E=-1,M=null,_=!1,T=!1;
  return{
    right:t,left:i,list:s,targets:o,state:a,get dropping(){
      return E>=0
    },setVisible(S){
      if(g=!!S,E<0)for(let R of s)R.group.visible=g
    },blend(S=.2){
      for(let arm of s)arm.clearInertia();
      if(_){
        for(let R of a)R.from.p.copy(R.last.p),R.from.q.copy(R.last.q),R.from.pose.set(R.last.pose),R.from.pole.copy(R.last.pole),R.from.sh.copy(R.last.sh);
        y=0,b=S,T=!0
      }
    },snap(){
      y=1,b=0,T=!1;
      for(let arm of s)arm.clearInertia()
    },attach(S,R=null,z=0){
      M=S?{
        root:S
      }:null;
      for(let I of s)(S||n.camera).add(I.group),I.setLayer(S?z:e);
      S&&(p.setFromEuler(new _0(R.r[0],R.r[1],R.r[2],"YXZ")),d.copy(p).invert(),m.fromArray(R.p),M.qi=d.clone(),M.p=m.clone()),y=1
    },update(S,R,z){
      if(E>=0||!R||!R.armTargets)return;
      R.armTargets(o,S);
      let I=y<1&&b>0?cS(y+=S/b):1;
      if(I>=1&&(y=1),T){
        T=!1,d.copy(z.quaternion).invert();
        for(let L of a)L.fromL.p.copy(L.from.p).sub(z.position).applyQuaternion(d),L.fromL.q.copy(d).multiply(L.from.q)
      }
      if(I<1)for(let L of a)L.from.p.copy(L.fromL.p).applyQuaternion(z.quaternion).add(z.position),L.from.q.copy(z.quaternion).multiply(L.fromL.q);
      for(let L=0;
      L<2;
      L++){
        let U=r[L],k=a[L],C=s[L],A=U.pose;
        M?(l.copy(U.p),c.copy(U.q),u.copy(U.pole).applyQuaternion(M.qi),x.copy(U.sh).sub(M.p).applyQuaternion(M.qi)):(l.copy(U.p).applyQuaternion(z.quaternion).add(z.position),c.copy(z.quaternion).multiply(U.q),u.copy(U.pole),x.copy(U.sh)),I<1&&(l.lerpVectors(k.from.p,l,I),c.slerp(k.from.q,1-I),u.lerpVectors(k.from.pole,u,I),x.lerpVectors(k.from.sh,x,I),A=tn(f,k.from.pose,U.pose,I)),k.last.p.copy(l),k.last.q.copy(c),k.last.pose.set(A),k.last.pole.copy(u),k.last.sh.copy(x),C.setFingers(A),C.setTrigger(U.trig),C.solve(x,l,c,u,h),C.update(S)
      }
      _=!0
    },startDrop(S=Math.random){
      if(_){
        E=0,y=1;
        for(let R of a)R.from.p.copy(R.last.p),R.from.q.copy(R.last.q),R.from.pose.set(R.last.pose),R.v.set(R.side*(.1+S()*.08),-.05,.1),R.w.set(-1.5-S()*.5,R.side*.5,R.side*(.7+S()*.4))
      }
    },dropUpdate(S){
      if(E<0)return;
      E+=S;
      let R=cS(E/.15);
      for(let z=0;
      z<2;
      z++){
        let I=a[z],L=s[z];
        if(!L.group.visible)continue;
        I.v.y-=2.2*S,I.from.p.addScaledVector(I.v,S);
        let U=I.w.length()*S;
        U>0&&(c.setFromAxisAngle(v.copy(I.w).normalize(),U),I.from.q.multiply(c)),L.setFingers(tn(f,I.from.pose,di.relaxed,R)),L.setTrigger(0),L.solve(I.last.sh,I.from.p,I.from.q,I.last.pole,h),L.update(S),I.last.p.copy(I.from.p),I.last.q.copy(I.from.q),(E>.9||I.from.p.y<-.6)&&(L.group.visible=!1)
      }
    },restore(){
      if(!(E<0)){
        E=-1,y=1,_=!1;
        for(let S of s)S.group.visible=g
      }
    },report(){
      return s.map(S=>({
        side:S.side,reach:S.ik.reach,violation:S.ik.violation,lean:S.ik.lean,flex:S.ik.wristFlex,deviation:S.ik.wristDeviation,twist:S.ik.twist
      }))
    },dispose(){
      for(let S of s)S.dispose()
    }
  }
}
var Pn=K,Fo=St,C5=.076,yS=0,bS=(n,e)=>({
  p:n.p.map((t,i)=>t-e.p[i]),r:n.r.map((t,i)=>t-e.r[i])
}),Ly=(n,e,t,i,s,o,r)=>({
  name:n,HIP:e,ADS:{
    p:[0,-wn.sightY,t],r:[0,0,0]
  },SPRINT:bS(i,e),SPRINT_ARC:s,RELOAD:bS(o,e),RACK:r
}),Fy={
  p:[0,0,0],r:[-.16,0,.62]
},Ny=[.494,.305,-.83],Uy=[Ly("close",{
  p:[.1,-.109,-.219],r:[-.045,.035,.09]
},-.1065,{
  p:[.07,-.205,-.27],r:[.25,.8,.32]
},{
  p:[-.01,-.022,.02],r:[-.06,.02,.07]
},{
  p:[.088,-.022,-.295],r:Ny
},Fy),Ly("threequarter",{
  p:[.143,-.173,-.397],r:[.065,.14,.04]
},-.1115,{
  p:[.07,-.16,-.3],r:[-.2,.85,.35]
},{
  p:[-.008,-.02,.03],r:[.05,.02,.06]
},{
  p:[.09,-.035,-.34],r:Ny
},Fy),Ly("compact",{
  p:[.165,-.172,-.345],r:[.045,.075,.03]
},-.1115,{
  p:[.13,-.185,-.3],r:[-.28,.55,.15]
},{
  p:[-.006,-.016,.02],r:[.04,.02,.05]
},{
  p:[.1,-.04,-.31],r:Ny
},Fy)],B1=(n,e,t)=>n<e||n>=t?0:Ot((n-e)/(t-e)),Uh=n=>new Fo().setFromAxisAngle(new Pn(1,0,0),n),By=n=>new Fo().setFromAxisAngle(new Pn(0,1,0),n),CD=[1,0,0,1],kD=[1.6,1.1,.8,1],PD=d0({
  thumb:[1.35,.7,.6,.3],fingers:[1.6,1.1,.7,0]
}),MS=.0275,sc={
  grip:{
    web:[-.0335,-.012,-.045],tilt:.22,roll:-.3,drop:.012,lift:.0025
  },foreYaw:-.8,foreTip:.08,foreDrop:.008,pinchAt:.15,pinchYaw:0,cupYaw:0,handle:{
    fingers:[.85,.4,-.34],back:[-.36,.1,-1]
  },shR:[.2,-.18,.4],shL:[-.17,-.24,.05],poleR:[.3,-.95,0],poleL:[-.5,-.85,0],sprintShR:[.19,-.24,.1],sprintPoleR:[.9,-.4,0]
};
function ID(n){
  let e=wn.grip,t=wn.handguard,i=wn.handguardR,s=wn.magPos,o=wn.handlePos,r={},a=gi(n.poly,[-.02,e[1]-.065,e[2]-.045],[.02,e[1]+.058,e[2]+.05]),l=gS(Bu(n.poly,[-.02,e[1]-.06,e[2]-.045],[.02,e[1]+.03,e[2]+.05])),c=l.rake,u=a.max[1],f=l.bottom-.005,h=(u+f)/2,p=(u-f)/2/Math.cos(c),d=l.depth(h)/2*Math.cos(c);
  r.gripDim={
    rake:c,hw:l.hw,hl:p,hd:d+8e-4,c:[0,h,l.centre(h)-8e-4]
  };
  let m=mn(r.gripDim.c,[l.hw,p,r.gripDim.hd],Uh(-c),l.hw*.9),x=gi(n.ano,[-.03,e[1]+.045,e[2]-.17],[.03,e[1]+.125,e[2]+.028]),v=-gi(n.ano,[-.03,-.018,e[2]-.12],[0,-.008,e[2]-.02]).min[0],y=mn([0,(x.min[1]+x.max[1])/2,(x.min[2]+x.max[2])/2],[v,(x.max[1]-x.min[1])/2,(x.max[2]-x.min[2])/2],null,.003),b=mn([0,s[1]-.0345,s[2]],[v+.001,.0345,.0355],null,.003),g=mn([0,.002,x.max[2]+.09],[.014,.016,.09],null,.01),E=gi(n.ano,[-.009,e[1]-.004,e[2]-.115],[.009,e[1]+.006,e[2]-.03]);
  r.tang=new Pn(0,E.min[1]+MS,l.back(E.min[1]+MS));
  let M=mn([0,(E.min[1]+E.max[1])/2,(E.min[2]+E.max[2])/2],[(E.max[0]-E.min[0])/2,(E.max[1]-E.min[1])/2,(E.max[2]-E.min[2])/2],null,.0018),_=Bu(n.gun,[-.0034,e[1]+.012,e[2]-.092],[.0034,e[1]+.043,e[2]-.058],.006),T=_[Math.floor(_.length/2)];
  r.triggerAt=[0,T.y,T.z0];
  let w=vs([-.0031,T.y+.006,T.z0+.0028],[.0031,T.y-.01,T.z0+.0028-.003],.003);
  r.grip=[m,y,b,g,M],r.trigger=[w];
  let S=Bu(n.poly,[-.03,-i-.085,t[2]-.03],[.03,-i+.002,t[2]+.03]),R=S.slice(1),z=Math.min(...R.map(te=>te.z0)),I=Math.max(...R.map(te=>te.z1)),L=Math.max(...R.map(te=>te.x1)),U=gi(n.poly,[-.03,-i-.085,t[2]-.03],[.03,-i+.002,t[2]+.03]);
  r.foreTop=new Pn(0,U.max[1],(z+I)/2),r.foreDim={
    hw:L,hd:(I-z)/2,len:U.max[1]-U.min[1]
  },r.fore=[mn([0,(U.max[1]+U.min[1])/2,(z+I)/2],[L,(U.max[1]-U.min[1])/2,(I-z)/2],null,.01),mn([t[0],t[1],t[2]],[i,i,.146],null,.008)];
  let k=Bu(n.mag,[-1,-1,-1],[1,0,1],.02),C=te=>(te.z0+te.z1)/2,A=[];
  for(let te=0;
  te<k.length-1;
  te++){
    let oe=k[te],ee=k[Math.min(k.length-2,te+1)],le=k[Math.max(0,te-1)],xe=Math.atan2(C(le)-C(ee),le.y-ee.y||1);
    A.push(mn([0,oe.y,C(oe)],[Math.max(-oe.x0,oe.x1),.0125,(oe.z1-oe.z0)/2*Math.cos(xe)],Uh(xe),.003))
  }
  let F=gi(n.mag,[-1,-1,-1],[1,1,1]),H=gi(n.mag,[-1,F.min[1],-1],[1,F.min[1]+.012,1]),N=k[k.length-2],Z=k[k.length-3],Q=Math.atan2(C(Z)-C(N),Z.y-N.y)*1.25;
  r.magAxis=te=>{
    let oe=0;
    for(;
    oe<k.length-2&&-k[oe+1].y<te;
    )oe++;
    let ee=k[oe],le=k[oe+1],xe=Math.min(1,Math.max(0,(-te-ee.y)/(le.y-ee.y)));
    return{
      z:C(ee)+(C(le)-C(ee))*xe,tilt:Math.atan2(C(ee)-C(le),ee.y-le.y),hw:Math.max(-ee.x0,ee.x1),hd:(ee.z1-ee.z0)/2
    }
  },r.magTilt=Q,r.magLen=-F.min[1];
  let W=k[k.length-1],J=C(N)+(C(N)-C(Z))*.9;
  r.plate=new Pn(0,(H.min[1]+W.y+.01)/2-.004,J),A.push(mn([0,r.plate.y+.0045*Math.cos(Q),r.plate.z+.0045*Math.sin(Q)],[F.max[0],.0045,.034],Uh(Q),.003)),r.mag=A;
  let G=gi(n.bolt,[-1,-1,-1],[-v-.0015,1,1]);
  return r.knob=vs([G.min[0]+.003,o[1],o[2]],[G.max[0],o[1],o[2]],(G.max[1]-G.min[1])/2),r.knobTip=G.min[0],r.handle=[r.knob,y,mn([0,wn.railTop-.004,o[2]],[.011,.006,.1],null,.002)],r
}