var iv="// SALTLINE_POST",sg="0.05",e_="0.05",W9="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ao=`
varying vec2 vUv;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,sv=`
uniform sampler2D tAdapt; uniform float uExposure, uKey, uMinE, uMaxE, uAuto;
float slExposure(){ float a = texture2D(tAdapt, vec2(0.5)).r; return uExposure * mix(1.0, clamp(pow(uKey / max(a, 1e-4), 0.85), uMinE, uMaxE), uAuto); }
`,G9=`${ao}
uniform sampler2D tDepth;
void main(){ gl_FragDepth = texture2D(tDepth, vUv).r; gl_FragColor = vec4(0.0); }`,q9=`${ao}
uniform sampler2D tDepth; uniform float uNear, uFar;
void main(){
  // exact texel fetch: sampling at a texel corner would pick rows unpredictably and band the AO on grazing floors
  ivec2 p = min(ivec2(gl_FragCoord.xy) * 2, textureSize(tDepth, 0) - 1);
  float d = texelFetch(tDepth, p, 0).r;
  float z = d < ${sg} ? 0.01 : (uNear * uFar) / (uFar - d * (uFar - uNear));
  gl_FragColor = vec4(z, 0.0, 0.0, 1.0);
}`,X9=`${ao}
uniform sampler2D tDepthHalf; uniform vec2 uTanHalf, uTexel; uniform float uRadius, uIntensity, uAspect; uniform vec3 slSunEye;
vec3 vpos(vec2 uv, float z){ return vec3((uv * 2.0 - 1.0) * uTanHalf * z, -z); }
void main(){
  float z0 = texture2D(tDepthHalf, vUv).r;
  if (z0 < ${e_} || z0 > 140.0) { gl_FragColor = vec4(1.0); return; }
  vec3 P = vpos(vUv, z0);
  vec2 ox = vec2(uTexel.x, 0.0), oy = vec2(0.0, uTexel.y);
  float zl = texture2D(tDepthHalf, vUv - ox).r, zr = texture2D(tDepthHalf, vUv + ox).r;
  float zd = texture2D(tDepthHalf, vUv - oy).r, zu = texture2D(tDepthHalf, vUv + oy).r;
  vec3 dx = abs(zl - z0) < abs(zr - z0) ? P - vpos(vUv - ox, zl) : vpos(vUv + ox, zr) - P;
  vec3 dy = abs(zd - z0) < abs(zu - z0) ? P - vpos(vUv - oy, zd) : vpos(vUv + oy, zu) - P;
  vec3 n = normalize(cross(dx, dy));
  float R = uRadius * (0.6 + 0.4 * clamp(z0 / 12.0, 0.0, 1.0));
  float rUv = clamp(R / (2.0 * z0 * uTanHalf.y), 3.0 * uTexel.y, 0.14);
  float R2 = R * R;
  float rot = ign(gl_FragCoord.xy) * 6.2831853;
  float sum = 0.0;
  for (int i = 0; i < AO_TAPS; i++) {
    float a = (float(i) + 0.5) / float(AO_TAPS);
    float th = a * 6.2831853 * 3.0 + rot;
    vec2 o = vec2(cos(th), sin(th)) * a * rUv; o.x /= uAspect;
    vec2 uv2 = vUv + o;
    float z2 = texture2D(tDepthHalf, uv2).r;
    vec3 v = vpos(uv2, z2) - P;
    float vv = dot(v, v), vn = dot(v, n);
    float f = max(R2 - vv, 0.0);
    sum += f * f * f * max((vn - (0.015 + 0.004 * z0)) / (vv + 0.004), 0.0);
  }
  float ao = max(0.0, 1.0 - uIntensity * sum * 5.0 / (R2 * R2 * R2 * float(AO_TAPS)));
  #if AO_TAPS > 16
  float facing=dot(n,slSunEye);
  if(facing>.18 && z0<34.0){
    float contact=0.;
    float bias=.018+.0026*z0;
    for(int j=0;j<8;j++){
      float q=(float(j)+.72+.28*sin(rot))*.125;
      vec3 hit=P+slSunEye*(.054+q*q*.96);
      if(hit.z>-.11) break;
      vec2 st=.5-.5*hit.xy/(hit.z*uTanHalf);
      if(any(lessThan(st,vec2(.001)))||any(greaterThan(st,vec2(.999))))break;
      float depth=texture2D(tDepthHalf,st).r;
      float delta=-hit.z-depth;
      float edge=smoothstep(bias,bias+.045,delta)*(1.-smoothstep(.14+.004*z0,.36+.005*z0,delta));
      contact=max(contact,edge*(1.-.62*q));
    }
    ao*=1.-.43*contact*smoothstep(.18,.59,facing)*(1.-smoothstep(16.,34.,z0));
  }
  #endif
  ao = mix(ao, 1.0, smoothstep(70.0, 140.0, z0));
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}`,Y9=`${ao}
uniform sampler2D tDepthHalf, tShadow;
uniform mat4 uShadowMatrix, uCamWorld;
uniform vec3 uCamPos, uSunRad, uAmb;
uniform vec3 slLampA[8],slLampD[8];
uniform int slLampCount;
uniform float slLampMist;
float slBeam(vec3 ro,vec3 rd,vec3 axis,float z){
    // Gaussian density around two sections of an elliptical pool of light
    float v=dot(rd,axis),a=dot(ro,axis),b=dot(ro,rd);
    float inv=1.0/max(1.0-.834*v*v,.15);
    float t=(.834*a*v-b)*inv;
    vec3 q=ro+t*rd;
    float along=dot(q,axis);
    float da=dot(q,q)-.834*along*along;
    float width=sqrt(inv);
    return exp2(-.42*max(da,0.0))*smoothstep(-2.4,2.4,t)*smoothstep(-2.5*width,2.5*width,z-t)*width;
}
uniform vec2 uTanHalf;
uniform float uHasShadow, uMaxDist, uSigma, uFarZ, uFarHaze, uFlicker, uBoxDust;
uniform vec3 uBoxMin, uBoxMax;
${nv}
float shape(float h){ return 0.30 + 0.70 * exp(-max(h, 0.0) / 5.5); }
float hg(float mu, float g){ float g2 = g * g; return (1.0 - g2) / (12.566371 * pow(max(1.0 + g2 - 2.0 * g * mu, 1e-4), 1.5)); }
float sunVis(vec3 p){
  vec4 sc = uShadowMatrix * vec4(p, 1.0);
  if (sc.x < 0.0 || sc.x > 1.0 || sc.y < 0.0 || sc.y > 1.0 || sc.z > 1.0 || sc.z < 0.0) return 1.0;
  float d = dot(texture2D(tShadow, sc.xy), vec4(0.99609375, 0.99609375 / 256.0, 0.99609375 / 65536.0, 1.0 / 16777216.0));
  return step(sc.z - 0.0006, d);
}
void main(){
  float z = texture2D(tDepthHalf, vUv).r;
  if (z < ${e_}) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec3 vd = vec3((vUv * 2.0 - 1.0) * uTanHalf, -1.0);
  float rl = length(vd);
  vec3 rd = normalize(mat3(uCamWorld) * vd);
  float dist = z * rl;
  bool isSky = z > uFarZ * 0.97;
  float maxD = min(dist, isSky ? uMaxDist * 0.55 : uMaxDist);
  float mu = dot(rd, uSunDir);
  // two-lobe phase: tight forward lobe for the gold glow toward the sun + a broad lobe so side-lit shafts stay visible
  float ph = min(hg(mu, 0.78) * 0.55 + hg(mu, 0.25) * 0.45, 1.15);
  float j = ign(gl_FragCoord.xy);
  vec3 acc = vec3(0.0); float T = 1.0; float tPrev = 0.0;
  for (int i = 0; i < VOL_STEPS; i++) {
    float f = (float(i) + 1.0) / float(VOL_STEPS);
    float t1 = maxD * f * (0.35 + 0.65 * f);              // denser sampling near the eye
    float ds = t1 - tPrev;
    vec3 p = uCamPos + rd * (tPrev + ds * j);
    float sh = uHasShadow > 0.5 ? sunVis(p) : 1.0;
    // dusty interior (the shed): thicker air so sun shafts through doors, louvres and roof holes read; less sky ambient
    vec3 bq = step(uBoxMin, p) * step(p, uBoxMax); float inb = bq.x * bq.y * bq.z;
    float ext = uSigma * shape(p.y) * (1.0 + uBoxDust * inb);
    float Ti = exp(-ext * ds);
    // art direction: beams near the eye read strongly (shafts between stacks), the far field stays a restrained veil
    float nearW = mix(2.3, 0.55, smoothstep(4.0, 85.0, tPrev + ds * j));
    vec3 src = uSunRad * (ph * sh * mix(nearW, 1.6, inb)) + uAmb * (0.40 + 0.60 * sh) * mix(1.0, 0.22, inb);
    acc += T * src * (1.0 - Ti);
    T *= Ti; tPrev = t1;
  }
  // analytic continuation for far geometry (ship, cranes, skyline): fades into the horizon colour of that direction
  if (!isSky && dist > uMaxDist) {
    float h1 = uCamPos.y + rd.y * uMaxDist, h2 = uCamPos.y + rd.y * dist;
    float tau = uSigma * uFarHaze * (dist - uMaxDist) * 0.5 * (shape(h1) + shape(h2));
    float Tf = exp(-tau);
    vec3 hc = horizonColor(rd) * 0.50 + uAmb * 0.6;
    acc += T * hc * (1.0 - Tf);
    T *= Tf;
  }
  if(slLampCount>0){
    float haze=0.;
    for(int k=0;k<8;k++){
      if(k>=slLampCount)break;
      vec3 d=slLampD[k],o=uCamPos-slLampA[k];
      float h=slBeam((o-4.8*d),rd,d,dist);
      h+=1.28*slBeam((o-1.82*d)*2.32,rd,d,dist*2.32);
      haze+=h*(1.-smoothstep(30.,86.,length(o)));
    }
    acc+=vec3(1.,.73,.41)*(.063*slLampMist*haze);
  }
  gl_FragColor = vec4(acc, T);
}`,QM=`${ao}
uniform sampler2D tSrc, tDepthHalf; uniform vec2 uDir;
void main(){
  float z0 = texture2D(tDepthHalf, vUv).r;
  float zc = min(z0, 300.0);
  vec4 acc = vec4(0.0); float ws = 0.0;
  for (int i = -3; i <= 3; i++) {
    vec2 uv = vUv + uDir * float(i);
    float z = min(texture2D(tDepthHalf, uv).r, 300.0);
    float w = (1.0 - abs(float(i)) * 0.22) * max(0.0, 1.0 - abs(z - zc) / (BLUR_TOL * zc + 0.02));
    acc += texture2D(tSrc, uv) * w; ws += w;
  }
  gl_FragColor = ws > 1e-4 ? acc / ws : texture2D(tSrc, vUv);
}`,$9=`${ao}
uniform sampler2D tColor, tDepth, tDepthHalf, tAO, tVol;
uniform vec2 uHalfRes; uniform float uNear, uFar, uAoOn, uVolOn, uAoStrength;
${sv}
void main(){
  vec3 col = max(texture2D(tColor, vUv).rgb, vec3(0.0));
  float d = texture2D(tDepth, vUv).r;
  if (d >= ${sg}) {
    float z = (uNear * uFar) / (uFar - d * (uFar - uNear));
    // joint bilateral upsample of the half-res buffers
    vec2 hp = vUv * uHalfRes - 0.5; vec2 f = fract(hp); vec2 base = (floor(hp) + 0.5) / uHalfRes; vec2 tx = 1.0 / uHalfRes;
    float ao = 0.0; vec4 vol = vec4(0.0); float ws = 0.0;
    float zc = min(z, 300.0);
    for (int k = 0; k < 4; k++) {
      vec2 o = vec2(float(k & 1), float(k >> 1));
      vec2 uv = base + o * tx;
      float zh = min(texture2D(tDepthHalf, uv).r, 300.0);
      float w = (o.x > 0.5 ? f.x : 1.0 - f.x) * (o.y > 0.5 ? f.y : 1.0 - f.y);
      w *= 1.0 / (0.015 + abs(zh - zc) / zc) ;
      w = max(w, 1e-5);
      ao += texture2D(tAO, uv).r * w; vol += texture2D(tVol, uv) * w; ws += w;
    }
    ao /= ws; vol /= ws;
    if (uAoOn > 0.5 && d < 0.99999) {
      // occlusion belongs to ambient light: fade it out on brightly lit pixels so sunlit surfaces never get dirty halos
      float lit = smoothstep(0.16, 0.85, luma(col) * slExposure());
      float a = mix(1.0, ao, uAoStrength * (1.0 - 0.8 * lit));
      col *= mix(vec3(a), vec3(1.0), vec3(0.0, 0.03, 0.07));      // faintly cool occlusion
    }
    if (uVolOn > 0.5) col = col * vol.a + vol.rgb;
  }
  gl_FragColor = vec4(col, step(${sg}, d));
}`,Z9=`${ao}
uniform sampler2D tColor, tDepth; uniform mat4 uInvViewProj, uPrevViewProj; uniform float uShutter; uniform vec2 uRes;
void main(){
  vec4 c0 = texture2D(tColor, vUv);
  float d = texture2D(tDepth, vUv).r;
  if (d < ${sg}) { gl_FragColor = c0; return; }
  vec4 wp = uInvViewProj * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); wp /= wp.w;
  vec4 pc = uPrevViewProj * wp;
  vec2 puv = pc.xy / max(pc.w, 1e-4) * 0.5 + 0.5;
  vec2 vel = (vUv - puv) * uShutter;
  float len = length(vel);
  if (pc.w <= 0.0 || len * uRes.y < 0.75) { gl_FragColor = c0; return; }
  vel *= min(1.0, 0.018 / len);
  float j = ign(gl_FragCoord.xy) - 0.5;
  vec3 acc = c0.rgb; float ws = 1.0;
  for (int i = 0; i < 9; i++) {
    vec2 uv = vUv + vel * ((float(i) + 0.5 + j) / 9.0 - 0.5);
    vec4 slTap=texture2D(tColor,uv);
    float w = step(.998,slTap.a)*step(${sg},texture2D(tDepth,uv).r);
    acc += slTap.rgb*w; ws += w;
  }
  gl_FragColor = vec4(acc / ws, 1.0);
}`,j9=`${ao}
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFirst;
float slNearGuard=1.0;
vec3 s(vec2 o){
  vec4 slTap=texture2D(tSrc, vUv + o * uTexel);
  slNearGuard=min(slNearGuard,slTap.a);
  return clamp(slTap.rgb, vec3(0.0), vec3(400.0));
}
float kw(vec3 c){ return 1.0 / (1.0 + luma(c) * 0.08); }
void main(){
  vec3 a = s(vec2(-2.0, 2.0)), b = s(vec2(0.0, 2.0)), c = s(vec2(2.0, 2.0));
  vec3 d = s(vec2(-2.0, 0.0)), e = s(vec2(0.0, 0.0)), f = s(vec2(2.0, 0.0));
  vec3 g = s(vec2(-2.0, -2.0)), h = s(vec2(0.0, -2.0)), i = s(vec2(2.0, -2.0));
  vec3 j = s(vec2(-1.0, 1.0)), k = s(vec2(1.0, 1.0)), l = s(vec2(-1.0, -1.0)), m = s(vec2(1.0, -1.0));
  vec3 col;
  if (uFirst > 0.5) {
    // partial Karis average on the first downsample: tames fireflies without killing the sun
    vec3 g0 = (a + b + d + e) * 0.25, g1 = (b + c + e + f) * 0.25, g2 = (d + e + g + h) * 0.25, g3 = (e + f + h + i) * 0.25, g4 = (j + k + l + m) * 0.25;
    float w0 = kw(g0) * 0.125, w1 = kw(g1) * 0.125, w2 = kw(g2) * 0.125, w3 = kw(g3) * 0.125, w4 = kw(g4) * 0.5;
    col = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
  } else {
    col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  }
  gl_FragColor = vec4(col, slNearGuard);
}`,K9=`${ao}
uniform sampler2D tLow, tHigh; uniform vec2 uTexel; uniform float uMix;
void main(){
  vec2 o = uTexel;
  vec3 t = texture2D(tLow, vUv).rgb * 4.0;
  t += (texture2D(tLow, vUv + vec2(o.x, 0.0)).rgb + texture2D(tLow, vUv - vec2(o.x, 0.0)).rgb + texture2D(tLow, vUv + vec2(0.0, o.y)).rgb + texture2D(tLow, vUv - vec2(0.0, o.y)).rgb) * 2.0;
  t += texture2D(tLow, vUv + o).rgb + texture2D(tLow, vUv - o).rgb + texture2D(tLow, vUv + vec2(o.x, -o.y)).rgb + texture2D(tLow, vUv + vec2(-o.x, o.y)).rgb;
  t *= 1.0 / 16.0;
  gl_FragColor = vec4(mix(texture2D(tHigh, vUv).rgb, t, uMix), 1.0);
}`,J9=`${ao}
uniform sampler2D tSrc; uniform vec2 uDir; uniform float uThreshold;
${sv}
void main(){
  float thr = uThreshold / max(slExposure(), 0.2);
  vec3 acc = vec3(0.0); float ws = 0.0;
  for (int i = -7; i <= 7; i++) {
    float x = float(i); float w = exp(-x * x / 18.0);
    vec3 c = texture2D(tSrc, vUv + uDir * x).rgb;
    c = max(c - vec3(thr), vec3(0.0));
    acc += c * w; ws += w;
  }
  gl_FragColor = vec4(acc / ws, 1.0);
}`,Q9=`${ao}
uniform sampler2D tPrev, tLum, tDepth; uniform vec2 uSunUv; uniform float uSunOn, uRate, uVisRate, uAspect;
void main(){
  float ls = 0.0, ws = 0.0;
  for (int y = 0; y < 5; y++) for (int x = 0; x < 7; x++) {
    vec2 uv = (vec2(float(x), float(y)) + 0.5) / vec2(7.0, 5.0);
    vec2 c = uv - 0.5;
    float w = 1.0 - 0.75 * smoothstep(0.1, 0.55, length(c));       // centre-weighted metering
    float l = luma(texture2D(tLum, uv).rgb);
    ls += log(max(l, 1e-4)) * w; ws += w;
  }
  float avg = clamp(exp(ls / ws), 0.002, 40.0);
  float vis = 0.0;
  for (int i = 0; i < 12; i++) {
    float r = sqrt((float(i) + 0.5) / 12.0) * 0.011; float th = float(i) * 2.39996323;
    vec2 uv = uSunUv + vec2(cos(th) / uAspect, sin(th)) * r;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) vis += 1.0;
    else vis += step(0.99999, texture2D(tDepth, uv).r);
  }
  vis = vis / 12.0 * uSunOn;
  vec4 prev = texture2D(tPrev, vec2(0.5));
  float a = mix(prev.r, avg, uRate);
  if (!(a > 0.0) || a > 1e4) a = avg;                                 // NaN / first-frame guard
  float v = mix(prev.g, vis, uVisRate);
  if (!(v >= 0.0)) v = vis;
  gl_FragColor = vec4(a, v, 0.0, 1.0);
}`,ek=`${ao}
${tv}
uniform float uAspect;
void main(){
  vec2 p = vUv * vec2(uAspect, 1.0);
  float acc = 0.0;
  for (int i = 0; i < 70; i++) {
    float fi = float(i);
    vec2 c = vec2(hash12(vec2(fi, 1.7)), hash12(vec2(fi, 9.2))) * vec2(uAspect, 1.0);
    float sz = mix(0.012, 0.085, pow(hash12(vec2(fi, 4.4)), 3.0));
    float r = length(p - c) / sz;
    float disc = (1.0 - smoothstep(0.86, 1.0, r)) * (0.35 + 0.65 * smoothstep(0.35, 0.98, r));
    acc += disc * mix(0.15, 0.7, hash12(vec2(fi, 6.1)));
  }
  float smudge = fbm5(vUv * vec2(5.0, 9.0) + 3.0) * fbm3(vUv * 2.3 + 9.0);
  float streaks = pow(n2(vec2(vUv.x * 90.0, vUv.y * 2.0)), 4.0) * 0.25;
  float v = acc * 0.55 + smudge * 0.9 + streaks;
  v *= 0.45 + 0.9 * smoothstep(0.15, 0.75, length(vUv - 0.5));
  gl_FragColor = vec4(vec3(v) * vec3(1.0, 0.96, 0.9), 1.0);
}`,tk=`${ao}
uniform sampler2D tScene, tBloom, tBlur, tStreak, tDirt;
${sv}
uniform vec3 uSunCol;
uniform vec2 uSunUv;
uniform float uTime, uAspect, uBloom, uDirt, uStreak, uFlare, uCA, uVignette;
uniform float uDamage, uLowHealth, uAds, uFlash, uFade, uSaturation, uSunOn, uThunder, uAgxMix;

// ---- AgX (Filament/Blender fit, as in three.js) ----
const mat3 SL_REC2020_TO_SRGB = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
const mat3 SL_SRGB_TO_REC2020 = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
vec3 slAgxContrast(vec3 x){ vec3 x2 = x * x; vec3 x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
vec3 slAgx(vec3 color){
  const mat3 inset = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
  const mat3 outset = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
  const float minEv = -12.47393, maxEv = 4.026069;
  color = inset * (SL_SRGB_TO_REC2020 * color);
  color = clamp((log2(max(color, 1e-10)) - minEv) / (maxEv - minEv), 0.0, 1.0);
  color = slAgxContrast(color);
  // "punchy"-style look: a little more contrast and chroma than the base AgX rendering
  float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = pow(max(color, vec3(0.0)), vec3(LOOK_POWER));
  color = l + (color - l) * LOOK_SAT;
  color = outset * color;
  color = pow(max(color, vec3(0.0)), vec3(2.2));
  return clamp(SL_REC2020_TO_SRGB * color, 0.0, 1.0);
}
vec3 slRRTODT(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
vec3 slAces(vec3 c){
  const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  return clamp(outM * slRRTODT(inM * (c * 1.3)), 0.0, 1.0);
}
vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c)); }

vec3 flare(vec2 uv, vec2 sun, float vis){
  vec2 asp = vec2(uAspect, 1.0);
  vec2 p = (uv - 0.5) * asp, s = (sun - 0.5) * asp;
  vec2 dv = p - s; float r = length(dv);
  vec3 c = vec3(0.0);
  // veiling glare + a few soft diffraction spikes
  float ang = atan(dv.y, dv.x);
  float spikes = pow(abs(cos(ang * 3.0 + 0.4)), 24.0) + 0.6 * pow(abs(cos(ang * 4.0 - 1.1)), 40.0);
  c += uSunCol * (0.020 / (r * r * 9.0 + 0.010) + 0.10 * exp(-r * 3.2));
  c += uSunCol * spikes * 0.30 * exp(-r * 5.5);
  // ghosts along the sun -> centre axis
  vec3 g = vec3(0.0);
  float k0 = length(p + s * 0.38);  g += vec3(0.30, 0.75, 0.55) * (1.0 - smoothstep(0.06, 0.085, k0)) * 0.050;
  float k1 = length(p + s * 0.82);  g += vec3(0.85, 0.45, 0.25) * (1.0 - smoothstep(0.030, 0.045, k1)) * 0.075;
  float k2 = length(p + s * 1.35);  g += vec3(0.35, 0.50, 0.95) * (1.0 - smoothstep(0.12, 0.17, k2)) * (0.4 + 0.6 * smoothstep(0.05, 0.16, k2)) * 0.040;
  float k3 = length(p - s * 0.45);  g += vec3(0.80, 0.70, 0.35) * (1.0 - smoothstep(0.018, 0.030, k3)) * 0.060;
  // halo ring opposite the sun
  float hr = length(p + s * 0.15);
  float halo = (hr - 0.52) * 16.0;
  g += vec3(0.45, 0.55, 0.85) * exp(-halo * halo) * 0.035 * smoothstep(0.1, 0.5, length(s));
  c += g * uSunCol * 2.4;
  return c * vis;
}

void main(){
  vec2 c = vUv - 0.5;
  float r2 = dot(c * vec2(uAspect, 1.0), c * vec2(uAspect, 1.0)) / (0.25 * (uAspect * uAspect + 1.0));   // 0 centre .. 1 corner
  vec4 ad = texture2D(tAdapt, vec2(0.5));
  // radial chromatic aberration (tiny; grows a little when hurt)
  vec2 off = c * r2 * (uCA + uDamage * 0.006);
  vec4 slBase = texture2D(tScene, vUv);
  vec4 slRed = texture2D(tScene, vUv + off), slBlue = texture2D(tScene, vUv - off);
  float slBackground = smoothstep(.91,.999,min(slBase.a,min(slRed.a,slBlue.a)));
  vec3 col = mix(slBase.rgb, vec3(slRed.r, slBase.g, slBlue.b), slBackground);
  // ADS: soften the periphery
  vec4 soft = texture2D(tBlur,vUv);
  col = mix(col, soft.rgb, slBackground*smoothstep(.75,.999,soft.a)*uAds*.75*smoothstep(.22,.85,r2));
  // bloom (energy conserving mix), lens dirt, anamorphic streak
  vec3 bloom = texture2D(tBloom, vUv).rgb;
  vec3 dirt = texture2D(tDirt, vUv).rgb;
  col = mix(col, bloom, uBloom);
  col += bloom * dirt * uDirt;
  col += texture2D(tStreak, vUv).rgb * vec3(0.45, 0.62, 1.0) * uStreak;
  // sun glare + flare (occlusion-tested)
  float vis = ad.g * uSunOn;
  if (vis > 0.002) { vec3 fl = flare(vUv, uSunUv, vis) * uFlare; col += fl * (1.0 + dirt * 1.5); }
  // exposure: manual * eye adaptation
  col *= slExposure();
  col += vec3(1.0, 0.97, 0.9) * uFlash * 2.5;
  // filmic curve: ACES (Hill fit) for punch and burning oranges, pulled toward AgX so highlights roll off to white
  col = mix(slAces(col), slAgx(col), uAgxMix);

  // ---- grade (display-linear) ----
  float l = luma(col);
  // split tone: teal shadows, warm highlights
  vec3 sh = vec3(0.86, 1.01, 1.11), hi = vec3(1.06, 1.0, 0.93);
  col *= mix(sh, hi, smoothstep(0.03, 0.55, l));
  // gentle S-curve
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.155);
  col += col * (0.37 / (1.0 + 16.0 * l)) * (1.0-smoothstep(0.09,0.6,l));
  // lifted, slightly teal blacks
  col = col * 0.991 + vec3(0.003, 0.0055, 0.0085);
  // saturation (gameplay driven)
  float sat = uSaturation * (1.0 - 0.65 * uLowHealth) * (1.0 - 0.5 * uDamage);
  l = luma(col);
  col = mix(vec3(l), col, sat);
  // vignette: base + low health + ADS tightening
  float vig = uVignette + uLowHealth * 0.55 + uAds * 0.22;
  float vr = smoothstep(0.15 - uAds * 0.08, 1.05, r2);
  col *= 1.0 - vig * vr * vr * (3.0 - 2.0 * vr) ;
  // damage: red-edged pulse
  float edge = smoothstep(0.18, 1.0, r2);
  col = mix(col, vec3(0.55, 0.02, 0.01) * (0.35 + l), clamp(uDamage * edge * 0.85 + uLowHealth * edge * edge * 0.25 * (0.75 + 0.25 * sin(uTime * 5.0)), 0.0, 1.0));
  col *= 1.0 - uFade;
  col = toSRGB(clamp(col, 0.0, 1.0));
  gl_FragColor = vec4(col, dot(col, vec3(0.299, 0.587, 0.114)));
}`,nk=`${ao}
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uTime, uGrain, uSharpen, uFxaa;
void main(){
  vec4 M = texture2D(tSrc, vUv);
  vec3 col = M.rgb;
  vec4 NW = texture2D(tSrc, vUv + vec2(-1.0, -1.0) * uTexel), NE = texture2D(tSrc, vUv + vec2(1.0, -1.0) * uTexel);
  vec4 SW = texture2D(tSrc, vUv + vec2(-1.0, 1.0) * uTexel), SE = texture2D(tSrc, vUv + vec2(1.0, 1.0) * uTexel);
  float lMin = min(M.a, min(min(NW.a, NE.a), min(SW.a, SE.a)));
  float lMax = max(M.a, max(max(NW.a, NE.a), max(SW.a, SE.a)));
  float contrast = lMax - lMin;
  if (uFxaa > 0.5 && contrast > max(0.0312, lMax * 0.10)) {
    vec2 dir = vec2(-((NW.a + NE.a) - (SW.a + SE.a)), (NW.a + SW.a) - (NE.a + SE.a));
    float dirReduce = max((NW.a + NE.a + SW.a + SE.a) * 0.03125, 0.0078125);
    float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
    dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * uTexel;
    vec4 A = 0.5 * (texture2D(tSrc, vUv + dir * (1.0 / 3.0 - 0.5)) + texture2D(tSrc, vUv + dir * (2.0 / 3.0 - 0.5)));
    vec4 B = A * 0.5 + 0.25 * (texture2D(tSrc, vUv - dir * 0.5) + texture2D(tSrc, vUv + dir * 0.5));
    col = mix(col, (B.a < lMin || B.a > lMax) ? A.rgb : B.rgb, uFxaa);
  }
  // light unsharp mask, backed off on strong edges (those belong to FXAA)
  vec3 blur = (NW.rgb + NE.rgb + SW.rgb + SE.rgb) * 0.25;
  float localDetail=(M.a-dot(blur,vec3(.299,.587,.114)));
  float gain = uSharpen * (1.0 - smoothstep(.085, .32, contrast));
  float amount=clamp(localDetail*gain,-.035,.035);
  col += vec3(clamp(amount, -.48*(M.a-lMin), .55*(lMax-M.a)));
  // animated, luminance-weighted film grain
  vec2 seed = gl_FragCoord.xy + fract(uTime * vec2(7.31, 3.17)) * vec2(311.7, 173.3);
  float g = hash12(seed) + hash12(seed + 57.3) - 1.0;
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col += g * uGrain * mix(1.0, 0.30, smoothstep(0.25, 0.9, l)) * (0.35 + 0.65 * smoothstep(0.0, 0.08, l));
  // dither against banding in the sky gradients
  col += (hash12(gl_FragCoord.xy * 1.37 + 11.0) + hash12(gl_FragCoord.xy * 0.71 + 3.0) - 1.0) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}`;
function t_(n,e,{
  noiseTex:t
}){
  let i=new pt;
  i.setAttribute("position",new nt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),i.setAttribute("uv",new nt(new Float32Array([0,0,2,0,0,2]),2));
  let s=new ht(i,null);
  s.frustumCulled=!1;
  let o=new Mr(-1,1,1,-1,0,1),r=[],a=(me,ge,ce,P={})=>{
    let D=new vn({
      name:"post-"+me,vertexShader:W9,fragmentShader:`${iv
      } ${me
      }
${ge
      }`,uniforms:ce,depthTest:!1,depthWrite:!1,blending:qo,toneMapped:!1,...P
    });
    return r.push(D),D
  };
  function l(me,ge){
    s.material=me,n.setRenderTarget(ge),n.render(s,o)
  }
  let c=ro,u=wi,f=x0,h=Dn,p=(me=c,ge=f,ce={})=>{
    let P=new Zn(4,4,{
      type:me,format:$0,minFilter:ge,magFilter:ge,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,...ce
    });
    return P.texture.generateMipmaps=!1,P
  },d=()=>e.quality,m=()=>({
    uSunDir:{
      value:Z0.dir
    },uZen:{
      value:T0.zenith
    },uHor:{
      value:T0.horizon
    },uHorAway:{
      value:T0.horizonAway
    },uSunCol:{
      value:Z0.color
    }
  }),x={
    volSunScale:.85,volAmbient:.2,volSigma:.0034,volMaxDist:170,volFarHaze:.42,volInteriorDust:6,aoRadius:.9,aoIntensity:1.6,aoStrength:.95,bloom:.065,bloomMix:.62,dirt:.1,streak:.03,streakThreshold:2.2,flare:.16,key:.12,minExposure:.6,maxExposure:2,adaptTau:1.5,agxMix:.25,ca:.0013,vignette:.3,grain:.02,sharpen:.3,lookPower:1.10,lookSat:1.16
  },v=!1;
  try{
    v=!!n.extensions.has("EXT_color_buffer_float")
  }catch{
    v=!1
  }
  let y={
    scene:p(c,f),motion:p(c,f),ldr:p(u,f),depthHalf:v?p(us,h,{
      format:Jc
    }):p(c,h),aoA:p(u,h),aoB:p(u,h),volA:p(c,h),volB:p(c,h),down:[],up:[],streakA:p(c,f),streakB:p(c,f),adapt:[p(c,h),p(c,h)],dirt:p(u,f),depthCopy:null
  },b=6;
  for(let me=0;
  me<b;
  me++)y.down.push(p(c,f));
  for(let me=0;
  me<b-1;
  me++)y.up.push(p(c,f));
  y.adapt[0].setSize(1,1),y.adapt[1].setSize(1,1),y.dirt.setSize(512,288);
  let g=0,E=0,M=!1,_={
    w:4,h:4,hw:2,hh:2
  },T={
    tAdapt:{
      value:null
    },uExposure:{
      value:1
    },uKey:{
      value:x.key
    },uMinE:{
      value:x.minExposure
    },uMaxE:{
      value:x.maxExposure
    },uAuto:{
      value:1
    }
  },w=a("depthcopy",G9,{
    tDepth:{
      value:null
    }
  },{
    depthTest:!0,depthWrite:!0,depthFunc:Xc,colorWrite:!1
  }),S=a("depthhalf",q9,{
    tDepth:{
      value:null
    },uNear:{
      value:.08
    },uFar:{
      value:900
    }
  }),R=a("ao",X9,{
    slSunEye:{
      value:new K
    },tDepthHalf:{
      value:y.depthHalf.texture
    },uTanHalf:{
      value:new We
    },uTexel:{
      value:new We
    },uRadius:{
      value:x.aoRadius
    },uIntensity:{
      value:x.aoIntensity
    },uAspect:{
      value:1
    }
  },{
    defines:{
      AO_TAPS:12
    }
  }),z=a("vol",Y9,{
    slLampA:{
      value:Array.from({
        length:8
      },()=>new K)
    },slLampD:{
      value:Array.from({
        length:8
      },()=>new K)
    },slLampCount:{
      value:0
    },slLampMist:{
      value:0
    },tDepthHalf:{
      value:y.depthHalf.texture
    },tShadow:{
      value:null
    },uShadowMatrix:{
      value:new Je
    },uCamWorld:{
      value:new Je
    },uCamPos:{
      value:new K
    },uSunRad:{
      value:new K
    },uAmb:{
      value:new K
    },uTanHalf:{
      value:new We
    },uHasShadow:{
      value:0
    },uMaxDist:{
      value:x.volMaxDist
    },uSigma:{
      value:x.volSigma
    },uFarZ:{
      value:900
    },uFarHaze:{
      value:x.volFarHaze
    },uFlicker:{
      value:0
    },uBoxDust:{
      value:0
    },uBoxMin:{
      value:new K(1e6,1e6,1e6)
    },uBoxMax:{
      value:new K(-1e6,-1e6,-1e6)
    },...m()
  },{
    defines:{
      VOL_STEPS:16
    }
  }),I=a("blur-ao",QM,{
    tSrc:{
      value:null
    },tDepthHalf:{
      value:y.depthHalf.texture
    },uDir:{
      value:new We
    }
  },{
    defines:{
      BLUR_TOL:"0.04"
    }
  }),L=a("blur-vol",QM,{
    tSrc:{
      value:null
    },tDepthHalf:{
      value:y.depthHalf.texture
    },uDir:{
      value:new We
    }
  },{
    defines:{
      BLUR_TOL:"0.30"
    }
  }),U=a("composite",$9,{
    tColor:{
      value:null
    },tDepth:{
      value:null
    },tDepthHalf:{
      value:y.depthHalf.texture
    },tAO:{
      value:y.aoA.texture
    },tVol:{
      value:y.volA.texture
    },uHalfRes:{
      value:new We
    },uNear:{
      value:.08
    },uFar:{
      value:900
    },uAoOn:{
      value:1
    },uVolOn:{
      value:1
    },uAoStrength:{
      value:x.aoStrength
    },...T
  }),k=a("motion",Z9,{
    tColor:{
      value:y.scene.texture
    },tDepth:{
      value:null
    },uInvViewProj:{
      value:new Je
    },uPrevViewProj:{
      value:new Je
    },uShutter:{
      value:.5
    },uRes:{
      value:new We
    }
  }),C=a("down",j9,{
    tSrc:{
      value:null
    },uTexel:{
      value:new We
    },uFirst:{
      value:0
    }
  }),A=a("up",K9,{
    tLow:{
      value:null
    },tHigh:{
      value:null
    },uTexel:{
      value:new We
    },uMix:{
      value:x.bloomMix
    }
  }),F=a("streak",J9,{
    tSrc:{
      value:null
    },uDir:{
      value:new We
    },uThreshold:{
      value:0
    },...T
  }),H=a("adapt",Q9,{
    tPrev:{
      value:null
    },tLum:{
      value:null
    },tDepth:{
      value:null
    },uSunUv:{
      value:new We(.5,.5)
    },uSunOn:{
      value:0
    },uRate:{
      value:1
    },uVisRate:{
      value:1
    },uAspect:{
      value:1
    }
  }),N=a("dirt",ek,{
    tNoise:{
      value:t
    },uAspect:{
      value:16/9
    }
  }),Z=a("grade",tk,{
    tScene:{
      value:null
    },tBloom:{
      value:y.up[0].texture
    },tBlur:{
      value:y.down[1].texture
    },tStreak:{
      value:y.streakB.texture
    },tDirt:{
      value:y.dirt.texture
    },...T,uSunCol:{
      value:Z0.color
    },uSunUv:{
      value:new We(.5,.5)
    },uTime:{
      value:0
    },uAspect:{
      value:1
    },uBloom:{
      value:x.bloom
    },uDirt:{
      value:x.dirt
    },uStreak:{
      value:x.streak
    },uFlare:{
      value:x.flare
    },uCA:{
      value:x.ca
    },uVignette:{
      value:x.vignette
    },uDamage:{
      value:0
    },uLowHealth:{
      value:0
    },uAds:{
      value:0
    },uFlash:{
      value:0
    },uFade:{
      value:0
    },uSaturation:{
      value:1
    },uSunOn:{
      value:0
    },uThunder:{
      value:0
    },uAgxMix:{
      value:x.agxMix
    }
  },{
    defines:{
      LOOK_POWER:x.lookPower.toFixed(3),LOOK_SAT:x.lookSat.toFixed(3)
    }
  }),Q=a("final",nk,{
    tSrc:{
      value:y.ldr.texture
    },uTexel:{
      value:new We
    },uTime:{
      value:0
    },uGrain:{
      value:x.grain
    },uSharpen:{
      value:x.sharpen
    },uFxaa:{
      value:1
    }
  }),W=new Je,J=new Je,G=new Je,te=new K,oe=new K,ee=!1,lastCrew=0;
  function le(){
const id=({test:0,low:0,medium:1,high:2,ultra:3})[d().name]??1;
let me=Math.max(6,d().volSteps|0),ge=[8,10,14,20][id];
x.aoRadius=[.70,.68,.82,.92][id];x.aoIntensity=[1.2,1.18,1.43,1.62][id];x.aoStrength=[.65,.70,.84,.91][id];
R.uniforms.uRadius.value=x.aoRadius;R.uniforms.uIntensity.value=x.aoIntensity;U.uniforms.uAoStrength.value=x.aoStrength;
x.sharpen=[.25,.38,.49,.55][id];x.grain=[.003,.0035,.004,.0035][id];x.ca=[0,.00012,.00016,.00013][id];
x.bloom=[.035,.040,.045,.048][id];x.dirt=[.008,.012,.017,.021][id];x.streak=[.006,.010,.015,.018][id];x.flare=[.06,.085,.105,.115][id];
x.vignette=.205;x.agxMix=.32;
Q.uniforms.uFxaa.value=[1,.96,.79,.64][id];
z.defines.VOL_STEPS!==me&&(z.defines.VOL_STEPS=me,z.needsUpdate=!0),R.defines.AO_TAPS!==ge&&(R.defines.AO_TAPS=ge,R.needsUpdate=!0)
  }
  function xe(me,ge){
    if(me=Math.max(8,me|0),ge=Math.max(8,ge|0),_.w=me,_.h=ge,_.hw=Math.max(4,Math.ceil(me/2)),_.hh=Math.max(4,Math.ceil(ge/2)),y.scene.setSize(me,ge),y.motion.setSize(me,ge),y.ldr.setSize(me,ge),y.depthCopy){
      y.depthCopy.setSize(me,ge);
      let D=y.depthCopy.depthTexture.image;
      (D.width!==me||D.height!==ge)&&(D.width=me,D.height=ge,y.depthCopy.depthTexture.needsUpdate=!0)
    }
    for(let D of[y.depthHalf,y.aoA,y.aoB,y.volA,y.volB])D.setSize(_.hw,_.hh);
    let ce=_.hw,P=_.hh;
    for(let D=0;
    D<b;
    D++)y.down[D].setSize(ce,P),D<b-1&&y.up[D].setSize(ce,P),ce=Math.max(2,ce>>1),P=Math.max(2,P>>1);
    y.streakA.setSize(y.down[2].width,y.down[2].height),y.streakB.setSize(y.down[2].width,y.down[2].height),ee=!1,le()
  }
  function j(){
    if(!y.depthCopy){
      let me=new Xr(_.w,_.h);
      me.type=oo,me.minFilter=me.magFilter=h,y.depthCopy=new Zn(_.w,_.h,{
        type:u,format:$0,minFilter:h,magFilter:h,depthBuffer:!0,stencilBuffer:!1,depthTexture:me,generateMipmaps:!1
      });
      // This may run inside an onBeforeRender callback. Restore the exact
      // active attachment and clear state, including offscreen captures.
      const target=n.getRenderTarget(),face=n.getActiveCubeFace(),mip=n.getActiveMipmapLevel();
      const color=n.getClearColor(new Qe()),alpha=n.getClearAlpha();
      try{
        n.setRenderTarget(y.depthCopy);n.setClearColor(0,1);n.clear(true,true,false);
      }finally{
        n.setRenderTarget(target,face,mip);n.setClearColor(color,alpha);
      }
    }
    return y.depthCopy.depthTexture
  }
  function O(me){
    y.depthCopy&&(w.uniforms.tDepth.value=me,l(w,y.depthCopy))
  }
  function q({
    hdr:me,camera:ge,sun:ce,dt:P,post:D,exposure:B,time:X,fast:re,thunder:Y
  }){
    let he=d(),V=ge.projectionMatrix.elements,ne=1/V[0],ye=1/V[5],Te=ne/ye,Re=me.depthTexture;
    T.tAdapt.value=y.adapt[g].texture,T.uExposure.value=B,T.uAuto.value=fe.autoExposure?1:0,T.uKey.value=x.key,T.uMinE.value=x.minExposure,T.uMaxE.value=x.maxExposure,M||(N.uniforms.uAspect.value=16/9,l(N,y.dirt),M=!0),S.uniforms.tDepth.value=Re,S.uniforms.uNear.value=ge.near,S.uniforms.uFar.value=ge.far,l(S,y.depthHalf);
    let Ue=1/_.hw,Ve=1/_.hh,ze=!!he.ao;
    ze&&(R.uniforms.slSunEye.value.copy(Z0.dir).transformDirection(ge.matrixWorldInverse),R.uniforms.uTanHalf.value.set(ne,ye),R.uniforms.uTexel.value.set(Ue,Ve),R.uniforms.uAspect.value=Te,l(R,y.aoA),I.uniforms.tSrc.value=y.aoA.texture,I.uniforms.uDir.value.set(Ue,0),l(I,y.aoB),I.uniforms.tSrc.value=y.aoB.texture,I.uniforms.uDir.value.set(0,Ve),l(I,y.aoA));
    let Ge=(he.volSteps|0)>0;
    if(Ge){
      let Oe=z.uniforms,mt=slInteriorAt(e.level,ge.position,true);
      Oe.uSigma.value=x.volSigma*(e._fogMul||1);
      mt?(Oe.uBoxMin.value.copy(mt.min),Oe.uBoxMax.value.copy(mt.max),Oe.uBoxDust.value=x.volInteriorDust):Oe.uBoxDust.value=0;
      let $e=ce.shadow&&ce.shadow.map?ce.shadow.map.texture:null;
      Oe.tShadow.value=$e,Oe.uHasShadow.value=$e?1:0,$e&&Oe.uShadowMatrix.value.copy(ce.shadow.matrix),Oe.uCamWorld.value.copy(ge.matrixWorld),Oe.uCamPos.value.setFromMatrixPosition(ge.matrixWorld),Oe.uTanHalf.value.set(ne,ye),Oe.uFarZ.value=ge.far;
      let Ke=ce.intensity*x.volSunScale;
      Oe.uSunRad.value.set(ce.color.r*Ke,ce.color.g*Ke,ce.color.b*Ke);
 Oe.slLampCount.value=0;
 if(he.name==="ultra"){
   const lights=e.level?.slBeams;
   if(lights?.length){
     const eye=Oe.uCamPos.value,m=ge.matrixWorld.elements;
     for(const b of lights){
       const x=b.o.x-eye.x+b.d.x*5,y=b.o.y-eye.y+b.d.y*5,z=b.o.z-eye.z+b.d.z*5;
       b.rank=x*x+y*y+z*z+Math.max(0,x*m[8]+y*m[9]+z*m[10])*280
     }
     lights.sort((a,b)=>a.rank-b.rank);
     const count=Math.min(lights.length,8);
     for(let k=0;k<count;++k){const b=lights[k];if(b.rank>8100)break;
       Oe.slLampA.value[k].copy(b.o);Oe.slLampD.value[k].copy(b.d);++Oe.slLampCount.value}
     Oe.slLampMist.value=(.19+.65*(e._rainLevel??1)+.14*(e._fogMul??1))*Math.max(.24,1.2-Z0.dir.y)
   }
 }
      let Bt=x.volAmbient*(1+Y*1.5);
      Oe.uAmb.value.set(T0.fog.r*Bt,T0.fog.g*Bt,T0.fog.b*Bt),l(z,y.volA),L.uniforms.tSrc.value=y.volA.texture,L.uniforms.uDir.value.set(Ue,0),l(L,y.volB),L.uniforms.tSrc.value=y.volB.texture,L.uniforms.uDir.value.set(0,Ve),l(L,y.volA)
    }{
      let Oe=U.uniforms;
      Oe.tColor.value=me.texture,Oe.tDepth.value=Re,Oe.uHalfRes.value.set(_.hw,_.hh),Oe.uNear.value=ge.near,Oe.uFar.value=ge.far,Oe.uAoOn.value=ze?1:0,Oe.uVolOn.value=Ge?1:0,l(U,y.scene)
    }
    let _e=y.scene.texture;
    // Do not smear the moving cabin, or blend two different viewpoints across a handoff.
    const crew=e.squad?.epoch||0,seated=!!e.squad?.seated;
    if(W.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),he.motionBlur&&!seated&&crew===lastCrew&&!e.hero12?.cut&&ee&&P>0&&D.ads<.001&&e.weapon?.state!=="reloading"&&e.weapon?.state!=="switching"){
      let Oe=k.uniforms;
      Oe.tDepth.value=Re,Oe.uInvViewProj.value.copy(G.copy(W).invert()),Oe.uPrevViewProj.value.copy(J),Oe.uShutter.value=(1.-ue(D.ads))*Math.min(.17,1/420/Math.max(P,.001)),Oe.uRes.value.set(_.w,_.h),l(k,y.motion),_e=y.motion.texture
    }
    if(J.copy(W),lastCrew=crew,ee=!seated,he.bloom){
      let Oe=_e,mt=_.w,$e=_.h;
      for(let Gt=0;
      Gt<b;
      Gt++)C.uniforms.tSrc.value=Oe,C.uniforms.uTexel.value.set(1/mt,1/$e),C.uniforms.uFirst.value=Gt===0?1:0,l(C,y.down[Gt]),Oe=y.down[Gt].texture,mt=y.down[Gt].width,$e=y.down[Gt].height;
      let Ke=y.down[b-1];
      for(let Gt=b-2;
      Gt>=0;
      Gt--)A.uniforms.tLow.value=Ke.texture,A.uniforms.tHigh.value=y.down[Gt].texture,A.uniforms.uTexel.value.set(1/Ke.width,1/Ke.height),l(A,y.up[Gt]),Ke=y.up[Gt];
      let Bt=1/y.streakA.width;
      F.uniforms.tSrc.value=y.down[2].texture,F.uniforms.uDir.value.set(Bt*1.5,0),F.uniforms.uThreshold.value=x.streakThreshold,l(F,y.streakA),F.uniforms.tSrc.value=y.streakA.texture,F.uniforms.uDir.value.set(Bt*5,0),F.uniforms.uThreshold.value=0,l(F,y.streakB)
    }
    te.copy(Z0.dir).multiplyScalar(500).add(oe.setFromMatrixPosition(ge.matrixWorld)).project(ge),ge.getWorldDirection(oe);
    let Ne=oe.dot(Z0.dir)>.05,ke=Math.max(Math.abs(te.x),Math.abs(te.y)),je=Ne?1-Math.min(1,Math.max(0,(ke-1)/.3)):0,Ze=te.x*.5+.5,qe=te.y*.5+.5;
    {
      let Oe=H.uniforms,mt=y.adapt[g],$e=y.adapt[1-g];
      Oe.tPrev.value=mt.texture,Oe.tLum.value=he.bloom?y.down[b-1].texture:_e,Oe.tDepth.value=Re,Oe.uSunUv.value.set(Ze,qe),Oe.uSunOn.value=je,Oe.uAspect.value=Te;
      let Ke=E<2||re;
      Oe.uRate.value=Ke?E<2?1:.6:1-Math.exp(-P/x.adaptTau),Oe.uVisRate.value=Ke?1:1-Math.exp(-P/.12),l(H,$e),g=1-g,E++
    }{
      let Oe=Z.uniforms;
      Oe.tScene.value=_e,Oe.tBlur.value=he.bloom?y.down[1].texture:_e,T.tAdapt.value=y.adapt[g].texture,Oe.uSunUv.value.set(Ze,qe),Oe.uSunOn.value=je,Oe.uAspect.value=Te,Oe.uTime.value=X,Oe.uBloom.value=he.bloom?x.bloom:0,Oe.uDirt.value=he.bloom?x.dirt:0,Oe.uStreak.value=he.bloom?x.streak:0,Oe.uFlare.value=x.flare,Oe.uAgxMix.value=x.agxMix,Oe.uCA.value=x.ca,Oe.uVignette.value=x.vignette,Oe.uDamage.value=ue(D.damage),Oe.uLowHealth.value=ue(D.lowHealth),Oe.uAds.value=ue(D.ads),Oe.uFlash.value=ue(D.flash),Oe.uFade.value=ue(D.fade),Oe.uSaturation.value=Number.isFinite(D.saturation)?D.saturation:1,l(Z,y.ldr)
    }{
      let Oe=Q.uniforms;
      Oe.uTexel.value.set(1/_.w,1/_.h),Oe.uTime.value=X,Oe.uGrain.value=x.grain,Oe.uSharpen.value=x.sharpen,l(Q,null)
    }
  }
  let ue=me=>me>0?me<1?me:1:0;
  function de(){
    for(let ge of r)ge.dispose();
    let me=[y.scene,y.motion,y.ldr,y.depthHalf,y.aoA,y.aoB,y.volA,y.volB,y.streakA,y.streakB,y.dirt,...y.down,...y.up,...y.adapt];
    y.depthCopy&&me.push(y.depthCopy);
    for(let ge of me)ge.dispose()
  }
  let $=new Uint16Array(4);
  function se(){
    try{
      n.readRenderTargetPixels(y.adapt[g],0,0,1,1,$);
      let me=Ic.fromHalfFloat($[0]),ge=Math.min(x.maxExposure,Math.max(x.minExposure,Math.pow(x.key/Math.max(me,1e-4),.85)));
      return{
        lum:+me.toFixed(4),auto:+ge.toFixed(3),sunVis:+Ic.fromHalfFloat($[1]).toFixed(2)
      }
    }catch{
      return null
    }
  }
  let fe={
    // The dirt pass runs once. Exposure and motion use previous frames.
    resetHistory(){M=false;E=g=0;ee=false},
    readAdapt:se,run:q,resize:xe,copyDepth:O,ensureDepthCopy:j,applyQuality:le,dispose:de,materials:r,rt:y,size:_,TUNE:x,autoExposure:!0,pass:l,quad:s,fsCam:o
  };
  return fe
}
var n_=2,i_=1;
