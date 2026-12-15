var Qo={
  model:[8,8,440,112],p_model:[456,8,300,112],rack:[764,8,420,150],p_rack:[1192,8,340,120],qr:[1540,8,150,150],cart:[1698,8,230,150],warn:[8,166,640,170],optic:[656,166,420,84],light:[1084,166,420,84],p_name:[1512,166,340,78],p_cal:[656,258,340,50],p_sn:[1004,258,340,50],sn:[1352,258,400,50],proof:[1760,258,200,60],maker:[8,344,880,56],cal:[896,344,880,56],prop:[8,408,1100,56],p_maker:[1116,408,880,56],p_prop:[8,472,900,56],safe:[916,472,96,60],semi:[1020,472,96,60],auto:[1124,472,96,60],dots:[1228,472,96,60],nm:[1332,472,660,50],tag:[8,610,560,200],arrow:[580,610,120,60],index:[710,610,60,60]
};
for(let n=0;
n<20;
n++)Qo["r"+(2+n*2)]=[8+n*100,540,92,60];
var y1=2048,b1=1024;
function Fz(){
  let n=document.createElement("canvas");
  n.width=y1,n.height=b1;
  let e=n.getContext("2d");
  e.clearRect(0,0,y1,b1),e.textBaseline="middle";
  let t=(h,p,d,m,x="left")=>{
    let[v,y,b,g]=Qo[h];
    e.font=d,e.fillStyle=m,e.textAlign=x,e.fillText(p,x==="left"?v+4:v+b/2,y+g/2+2,b-8)
  },i='"Barlow Condensed", "Arial Narrow", Arial, sans-serif',s='"IBM Plex Mono", "Courier New", monospace',o='"Big Shoulders Display", "Barlow Condensed", Impact, sans-serif',r="rgba(158,160,158,0.92)",a="rgba(206,198,160,0.92)",l="rgba(196,52,36,0.95)";
  t("model","PAC-9",`700 104px ${o
  }`,r),t("maker","LONGSHORE ARMS WORKS  \xB7  SALTLINE",`600 44px ${i
  }`,r),t("cal","CAL 5.8\xD740   SN PA-004217",`500 38px ${s
  }`,r),t("prop","PROPERTY OF PORT AUTHORITY \u2014 BERTH 4 ARMOURY",`600 40px ${i
  }`,r),t("sn","PA-004217",`500 40px ${s
  }`,r,"center"),t("nm","BARREL NUT 54 N\xB7m  \xB7  DO NOT OIL THREADS",`600 34px ${i
  }`,r),t("safe","S",`700 46px ${i
  }`,r,"center"),t("semi","1",`700 46px ${i
  }`,r,"center"),t("auto","A",`700 46px ${i
  }`,l,"center"),t("rack","B4-07",`800 142px ${o
  }`,a,"center");
  for(let h=0;
  h<20;
  h++)t("r"+(2+h*2),"T"+(2+h*2),`600 40px ${s
  }`,"rgba(150,152,150,0.88)","center");
  t("optic","HX-2 REFLEX",`700 62px ${i
  }`,r,"center"),t("light","900 LM  IPX8",`600 56px ${i
  }`,r,"center"),t("p_model","PAC-4",`700 104px ${o
  }`,r),t("p_name","BOSUN",`600 70px ${i
  }`,r),t("p_cal","9\xD719  PA-SVC",`500 38px ${s
  }`,r),t("p_sn","SN PB-011902",`500 38px ${s
  }`,r),t("p_rack","B4-11",`800 112px ${o
  }`,a,"center"),t("p_maker","LONGSHORE ARMS WORKS  \xB7  SALTLINE",`600 44px ${i
  }`,r),t("p_prop","PROPERTY OF PORT AUTHORITY \u2014 BERTH 4",`600 40px ${i
  }`,r);
  {
    let[h,p]=Qo.warn;
    e.fillStyle=r,e.textAlign="left",e.font=`600 38px ${i
    }`,["WARNING \u2014 CLEAR CHAMBER BEFORE","STOWAGE. AUTHORISED BREACH","PERSONNEL ONLY. PA-REG 44/7"].forEach((d,m)=>e.fillText(d,h+4,p+32+m*52,630))
  }{
    let[h,p,d,m]=Qo.dots;
    e.fillStyle=r,e.beginPath(),e.arc(h+24,p+m/2,11,0,7),e.fill(),e.fillStyle=l,e.beginPath(),e.arc(h+68,p+m/2,11,0,7),e.fill()
  }
  let c=7,u=()=>(c=c*16807%2147483647,c/2147483647);
  {
    let[h,p,d]=Qo.qr,m=16,x=(d-12)/m;
    e.fillStyle=r;
    for(let v=0;
    v<m;
    v++)for(let y=0;
    y<m;
    y++)(y===0||v===m-1||v===0&&y%2===0||y===m-1&&v%2===1||y>0&&v>0&&y<m-1&&v<m-1&&u()>.52)&&e.fillRect(h+6+y*x,p+6+v*x,x+.5,x+.5)
  }{
    let[h,p,d,m]=Qo.cart,x=h+d/2,v=p+m/2;
    e.strokeStyle=r,e.fillStyle=r,e.lineWidth=6,e.beginPath(),e.ellipse(x,v,d/2-8,m/2-8,0,0,7),e.stroke(),e.lineWidth=3,e.beginPath(),e.ellipse(x,v,d/2-20,m/2-20,0,0,7),e.stroke(),e.lineWidth=7,e.beginPath(),e.moveTo(x,v-36),e.lineTo(x,v+30),e.moveTo(x-16,v-20),e.lineTo(x+16,v-20),e.stroke(),e.beginPath(),e.arc(x,v+2,30,.25,Math.PI-.25),e.stroke(),e.beginPath(),e.arc(x,v-42,7,0,7),e.stroke(),e.font=`700 30px ${i
    }`,e.textAlign="center",e.fillText("L",x-62,v+2),e.fillText("W",x+62,v+2)
  }{
    let[h,p,,d]=Qo.proof,m=p+d/2;
    e.strokeStyle=r,e.fillStyle=r,e.lineWidth=4,e.font=`700 30px ${i
    }`,e.textAlign="center",e.beginPath(),e.arc(h+34,m,24,0,7),e.stroke(),e.fillText("P",h+34,m+2),e.beginPath(),e.moveTo(h+100,m-26),e.lineTo(h+126,m),e.lineTo(h+100,m+26),e.lineTo(h+74,m),e.closePath(),e.stroke(),e.fillText("4",h+100,m+2),e.strokeRect(h+144,m-22,44,44),e.fillText("N",h+166,m+2)
  }{
    let[h,p,d,m]=Qo.tag;
    e.fillStyle="rgba(186,184,174,0.97)",e.fillRect(h+4,p+4,d-8,m-8),e.fillStyle="rgba(24,24,26,0.96)",e.textAlign="left",e.font=`700 40px ${i
    }`,e.fillText("PORT AUTHORITY  \xB7  BERTH 4",h+22,p+38,d-44),e.font=`500 30px ${s
    }`,e.fillText("ASSET 0407-A   INSP 11/26",h+22,p+172,d-44);
    let x=h+22;
    for(;
    x<h+d-30;
    ){
      let v=2+Math.floor(u()*4)*2;
      e.fillRect(x,p+66,v,78),x+=v+2+Math.floor(u()*3)*2
    }
  }{
    let[h,p,d,m]=Qo.arrow;
    e.fillStyle=r,e.beginPath(),e.moveTo(h+8,p+m/2-7),e.lineTo(h+d-40,p+m/2-7),e.lineTo(h+d-40,p+8),e.lineTo(h+d-8,p+m/2),e.lineTo(h+d-40,p+m-8),e.lineTo(h+d-40,p+m/2+7),e.lineTo(h+8,p+m/2+7),e.fill()
  }{
    let[h,p,d,m]=Qo.index;
    e.fillStyle="rgba(214,214,208,0.95)",e.fillRect(h+d/2-5,p+6,10,m-12)
  }
  e.globalCompositeOperation="destination-out";
  for(let h=0;
  h<5200;
  h++){
    e.fillStyle=`rgba(0,0,0,${.2+u()*.55
    })`;
    let p=u()<.92?1+u()*2:3+u()*7;
    e.fillRect(u()*y1,u()*b1,p,p*(.4+u()))
  }{
    let[h,p,d,m]=Qo.rack;
    for(let x=0;
    x<260;
    x++){
      e.fillStyle=`rgba(0,0,0,${.3+u()*.6
      })`;
      let v=2+u()*9;
      e.fillRect(h+u()*d,p+u()*m,v*(.5+u()*2),v*.6)
    }
  }
  let f=new Rs(n);
  return f.colorSpace=In,f.anisotropy=8,f.generateMipmaps=!0,f.minFilter=yn,f
}
var Nz=[[2,1],[4,3],[6,15],[8,17],[10,19],[12,21],[14,23],[26,35],[28,37],[30,39],[32,41]].map(([n,e])=>["r"+n,0,.04362,-.09211+e*.01001,.003,"T"]),ty={
  rifle:[["model",-.01522,-.035,.066,.0092,"L"],["maker",-.01522,-.0452,.0672,.003,"L"],["cal",-.01522,-.05,.0672,.0027,"L"],["prop",-.01522,-.0712,.0675,.0024,"L"],["cart",-.01522,-.061,.054,.008,"L"],["proof",-.01522,-.0612,.08,.0034,"L"],["auto",-.01642,-.0262,-.0335,.0038,"L"],["semi",-.01642,-.0252,-.049,.0038,"L"],["safe",-.01642,-.0362,-.0605,.0038,"L"],["warn",-.01652,-.0082,.033,.0058,"L"],["qr",-.01652,-.007,-.044,.0078,"L"],["sn",-.01652,-.0098,-.079,.0026,"L"],["cal",-.01812,.0244,0,.0022,"L"],["rack",-.01702,-.003,-.203,.019,"L"],["optic",-.01935,.0735,.021,.0024,"L"],["model",.01522,-.035,.069,.0092,"R"],["maker",.01522,-.0452,.0672,.003,"R"],["prop",.01522,-.0712,.0675,.0024,"R"],["tag",.01522,-.06,.067,.0094,"R"],["auto",.01642,-.0262,-.0335,.0038,"R"],["semi",.01642,-.0252,-.049,.0038,"R"],["safe",.01642,-.0362,-.0605,.0038,"R"],["sn",.01652,-.0098,-.067,.003,"R"],["proof",.01652,.001,.0808,.0036,"R"],["nm",.01812,.0244,.05,.002,"R"],["rack",.01702,-.003,-.203,.019,"R"],["optic",.01935,.0725,.025,.0022,"R"],...Nz],pistolSlide:[["p_model",-.01292,-6e-4,.047,.0066,"L"],["p_name",-.01292,-6e-4,.0225,.004,"L"],["p_maker",-.01292,-.0038,-.024,.0017,"L"],["cart",-.01292,6e-4,-.03,.0048,"L"],["p_cal",.01292,-6e-4,.047,.0036,"R"],["proof",.01292,-.001,-.035,.0026,"R"]],pistolFrame:[["p_prop",-.01282,-.0196,.061,.002,"L"],["qr",-.01282,-.025,.086,.0048,"L"],["p_sn",.01282,-.0196,.064,.0024,"R"],["p_rack",.01282,-.025,.08,.0036,"R"]]
},bE=`vec3 dBump(vec3 N, float h){ vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition); float dhx = dFdx(h), dhy = dFdy(h);
  vec3 r1 = cross(dpdy, N), r2 = cross(N, dpdx); float det = dot(dpdx, r1); vec3 g = sign(det) * (dhx * r1 + dhy * r2);
  return normalize(abs(det) * N - g); }
`,ny=null;
function Uz(){
  if(ny)return ny;
  let n=new L0({
    map:Fz(),transparent:!0,roughness:.78,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:ln
  });
  return n.name="weapon_markings",n.onBeforeCompile=e=>{
    e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+bE).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = dBump(normal, -diffuseColor.a * 0.00005);`)
  },n.customProgramCacheKey=()=>"pac-markings-2",ny=n
}
function M1(n){
  let e=n&&n[0]&&n[0][0];
  e==="model"?n=ty.rifle:e==="p_model"?n=ty.pistolSlide:e==="p_prop"&&(n=ty.pistolFrame);
  let t=[],i=[],s=[],o=[];
  for(let[l,c,u,f,h,p,d=0]of n){
    let[m,x,v,y]=Qo[l],b=h*v/y,g=m/y1,E=(m+v)/y1,M=1-x/b1,_=1-(x+y)/b1,T=t.length/3,w;
    if(p==="L"?w=[[c,u-h/2,-(f+b/2)],[c,u-h/2,-(f-b/2)],[c,u+h/2,-(f-b/2)],[c,u+h/2,-(f+b/2)]]:p==="R"?w=[[c,u-h/2,-(f-b/2)],[c,u-h/2,-(f+b/2)],[c,u+h/2,-(f+b/2)],[c,u+h/2,-(f-b/2)]]:w=[[c-b/2,u,-(f-h/2)],[c+b/2,u,-(f-h/2)],[c+b/2,u,-(f+h/2)],[c-b/2,u,-(f+h/2)]],d){
      let R=Math.cos(d),z=Math.sin(d),I=u,L=-f;
      for(let U of w){
        let k=U[1]-I,C=U[2]-L;
        U[1]=I+k*R-C*z,U[2]=L+k*z+C*R
      }
    }
    for(let R of w)t.push(R[0],R[1],R[2]);
    i.push(g,_,E,_,E,M,g,M);
    let S=p==="L"?[-1,0,0]:p==="R"?[1,0,0]:[0,1,0];
    for(let R=0;
    R<4;
    R++)s.push(S[0],S[1],S[2]);
    o.push(T,T+1,T+2,T,T+2,T+3)
  }
  let r=new pt;
  r.setAttribute("position",new et(t,3)),r.setAttribute("uv",new et(i,2)),r.setAttribute("normal",new et(s,3)),r.setIndex(o);
  let a=new ht(r,Uz());
  return a.renderOrder=2,a
}
function ME(n,e){
  let t=new Qi;
  n.forEach((a,l)=>l?t.lineTo(a[0],a[1]):t.moveTo(a[0],a[1])),t.closePath();
  let i=new Wc(t);
  i.translate(0,0,-e);
  {
    let a=1e9,l=-1e9,c=1e9,u=-1e9;
    for(let p of n)a=Math.min(a,p[0]),l=Math.max(l,p[0]),c=Math.min(c,p[1]),u=Math.max(u,p[1]);
    let f=i.attributes.position,h=i.attributes.uv;
    for(let p=0;
    p<f.count;
    p++)h.setXY(p,(f.getX(p)-a)/(l-a),(f.getY(p)-c)/(u-c))
  }
  let s=new vn({
    transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:ln,uniforms:{
      uBright:{
        value:7
      },uSun:{
        value:Z0.dir
      },uSunCol:{
        value:Z0.color
      },uZen:{
        value:T0.zenith
      },uHor:{
        value:T0.horizonAway
      },uTilt:{
        value:.1
      },uEnv:{
        value:1
      }
    },vertexShader:`
      varying vec3 vView, vFwd, vRight, vUp, vWPos, vWN; varying vec2 vUv;
      uniform float uTilt;
      void main(){
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0); vView = mv.xyz;
        vFwd = (modelViewMatrix * vec4(0.0, 0.0, -1.0, 0.0)).xyz; vRight = (modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz; vUp = (modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
        vWPos = (modelMatrix * vec4(position, 1.0)).xyz;
        vWN = normalize(mat3(modelMatrix) * normalize(vec3(0.0, -uTilt, 1.0)));   // real sights tilt the glass a few degrees
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vView, vFwd, vRight, vUp, vWPos, vWN; varying vec2 vUv;
      uniform float uBright, uEnv; uniform vec3 uSun, uSunCol, uZen, uHor;
      void main(){
        vec3 d = normalize(vView), fw = normalize(vFwd);
        float k = max(dot(d, fw), 1e-3);
        vec2 a = vec2(dot(d, normalize(vRight)), dot(d, normalize(vUp))) / k;      // tangent of the angle off the bore axis
        float r = length(a), px = max(fwidth(r), 1e-5);
        float dotR = max(0.0011, px * 0.9), ringW = max(0.00045, px * 0.6);
        float dotI = 1.0 - smoothstep(dotR - px, dotR + px, r);
        float ring = 1.0 - smoothstep(ringW - px * 0.5, ringW + px, abs(r - 0.0128));
        float ang = atan(a.y, a.x);
        float tick = (1.0 - smoothstep(0.0, px * 1.2 + 0.0004, min(abs(a.x), abs(a.y)))) * step(0.0128, r) * (1.0 - smoothstep(0.0165, 0.0175, r));
        float ret = clamp(dotI + ring * 0.8 + tick * 0.8, 0.0, 1.0);
        // faint halo so the bloom has something to hold on to
        ret += 0.05 * exp(-r * r / 0.00002);
        vec3 retCol = vec3(1.0, 0.11, 0.045) * ret * uBright;
        // coated glass: sky/sun reflection through a ruby-teal dichroic coating, stronger at grazing angles
        vec3 wv = normalize(vWPos - cameraPosition); vec3 n = normalize(vWN); if (dot(n, wv) > 0.0) n = -n;
        vec3 rf = reflect(wv, n);
        float fres = pow(1.0 - abs(dot(wv, n)), 3.0);
        vec3 sky = mix(uHor, uZen, clamp(rf.y * 1.4 + 0.2, 0.0, 1.0));
        float sd = max(dot(rf, uSun), 0.0);
        sky += uSunCol * (pow(sd, 6.0) * 0.6 + pow(sd, 90.0) * 6.0);
        sky = mix(vec3(0.050, 0.047, 0.043), sky, uEnv); sd *= uEnv;               // under a roof the glass mirrors the room, not the sky
        // multi-layer dichroic coating: the reflected tint walks teal -> violet -> amber as the glass turns away from the
        // eye (thin-film path length grows with the angle), a soft diagonal sheen band, and a thin dark edge
        float band = smoothstep(0.25, 0.5, vUv.x * 0.6 + vUv.y) * (1.0 - smoothstep(0.62, 0.95, vUv.x * 0.6 + vUv.y));
        float ndv = abs(dot(wv, n)), ph = (1.0 - ndv) * 2.6 + vUv.y * 0.35 + vUv.x * 0.12;
        vec3 film = 0.5 + 0.5 * cos(6.2832 * (ph + vec3(0.62, 0.30, 0.12)));
        vec3 coat = mix(mix(vec3(0.30, 0.52, 0.95), vec3(1.0, 0.62, 0.28), clamp(fres * 2.2 + vUv.y * 0.75 - 0.15, 0.0, 1.0)), film * vec3(0.85, 1.0, 0.95), 0.28);
        vec2 e = abs(vUv - 0.5) * 2.0; float edge = smoothstep(0.90, 1.0, max(e.x, e.y));
        float refl = 0.12 + 0.60 * fres + 0.07 * band;
        // dust and a thumb smear on the outer surface: only where light rakes it
        vec2 dc = vUv * vec2(150.0, 100.0), di = floor(dc); float dh = fract(sin(dot(di, vec2(127.1, 311.7))) * 43758.5453);
        float speck = step(0.988, dh) * (1.0 - smoothstep(0.10, 0.36, length(fract(dc) - 0.5 - (fract(dh * 57.3) - 0.5) * 0.5)));
        vec2 sq = (vUv - vec2(0.70, 0.30)) * vec2(1.0, 1.7); float smudge = exp(-dot(sq, sq) * 9.0) * (0.6 + 0.4 * sin(vUv.x * 90.0 + vUv.y * 60.0));
        float lit = 0.06 + 1.6 * pow(sd, 3.0) + fres;
        // faint emitter glow that stays visible off-axis (what you see of a powered sight from the hip)
        vec2 eg = (vUv - vec2(0.5, 0.16)) * vec2(1.0, 1.6); retCol += vec3(1.0, 0.10, 0.04) * 0.20 * exp(-dot(eg, eg) * 60.0) * (1.0 - smoothstep(0.985, 0.9995, k));
        vec3 col = (sky * 1.5 + vec3(0.03, 0.035, 0.045)) * coat * refl * (1.0 - edge) + retCol;
        col += (uHor * 0.5 + uSunCol * 0.25) * lit * (speck * 0.45 + smudge * 0.03);
        float alpha = clamp(0.20 + 0.32 * fres + 0.05 * band + 0.6 * edge + speck * 0.2 * lit + smudge * 0.02, 0.0, 0.94);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }),o=new ht(i,s);
  o.renderOrder=5;
  let r=0;
  return o.onBeforeRender=(a,l)=>{
    let c=l.environmentIntensity||1;
    c>r&&(r=c);
    let u=Math.min(1,Math.max(0,(c/r-.55)/.4));
    s.uniforms.uEnv.value+=(u-s.uniforms.uEnv.value)*.12
  },o
}
function l5(){
  let n=[],e=[],t=[],i=[],s=(d,m,x,v,y)=>{
    let b=n.length/3;
    for(let g of[d,m,x,v])n.push(g[0],g[1],g[2]);
    e.push(0,0,1,0,1,1,0,1);
    for(let g=0;
    g<4;
    g++)t.push(y);
    i.push(b,b+1,b+2,b,b+2,b+3)
  };
  s([-.13,-.13,-.03],[.13,-.13,-.03],[.13,.13,-.03],[-.13,.13,-.03],0),s([-.13*.7,-.13*.7,-.09],[.13*.7,-.13*.7,-.09],[.13*.7,.13*.7,-.09],[-.13*.7,.13*.7,-.09],0);
  let r=.065,a=.34;
  s([-r,0,.01],[r,0,.01],[r,0,-a],[-r,0,-a],1),s([0,-r,.01],[0,r,.01],[0,r,-a],[0,-r,-a],1);
  let l=.17,c=.05,u=.035;
  s([-l,-c,u],[l,-c,u],[l,c,u],[-l,c,u],2),s([-l,0,u+c],[l,0,u+c],[l,0,u-c],[-l,0,u-c],2),s([-.05,-.05,-.01],[.05,-.05,-.01],[.05,.05,-.01],[-.05,.05,-.01],3),s([-.03,-.03,.02],[.03,-.03,.02],[.03,.03,.02],[-.03,.03,.02],4);
  let f=new pt;
  f.setAttribute("position",new et(n,3)),f.setAttribute("uv",new et(e,2)),f.setAttribute("aType",new et(t,1)),f.setIndex(i);
  let h=new vn({
    transparent:!0,depthWrite:!1,blending:wr,side:ln,uniforms:{
      uSeed:{
        value:0
      },uInt:{
        value:0
      },uHeat:{
        value:0
      },uJet:{
        value:1
      }
    },vertexShader:`attribute float aType; varying vec2 vUv; varying float vType;
      void main(){ vUv = uv; vType = aType; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv; varying float vType; uniform float uSeed, uInt, uHeat, uJet;
      float h1(float n){ return fract(sin(n * 127.1 + uSeed * 311.7) * 43758.5453); }
      void main(){
        vec2 p = vUv * 2.0 - 1.0; float r = length(p), a = atan(p.y, p.x); float I = 0.0; vec3 tintc = vec3(1.0, 0.50, 0.16);
        if (vType < 0.5) {
          float n1 = 3.0 + floor(h1(1.0) * 3.0), n2 = 5.0 + floor(h1(2.0) * 4.0);
          float pet = pow(abs(cos(a * n1 * 0.5 + h1(3.0) * 6.283)), 5.0) * (0.55 + 0.45 * h1(4.0));
          pet += pow(abs(cos(a * n2 * 0.5 + h1(5.0) * 6.283)), 14.0) * 0.55;
          float reach = 0.35 + 0.65 * pet;
          I = (0.25 + pet) * smoothstep(reach, reach * 0.15, r) * (0.75 + 0.25 * sin(r * 26.0 + h1(6.0) * 20.0));
        } else if (vType < 1.5) {
          float y = vUv.y, x = p.x * (1.0 + 0.5 * sin(y * 17.0 + h1(7.0) * 30.0) * y);
          float wdt = mix(0.20, 0.75, smoothstep(0.0, 0.35, y)) * (1.0 - y * 0.75);
          I = exp(-x * x / (wdt * wdt * 0.35)) * pow(1.0 - y, 1.4) * (0.7 + 0.3 * sin(y * 31.0 + h1(8.0) * 9.0)) * 0.9;
        } else if (vType < 2.5) {
          float u = abs(p.x), len = 0.55 + 0.45 * h1(9.0 + step(0.0, p.x));
          float wv = p.y * (1.0 + u * 3.0) + 0.12 * sin(u * 14.0 + h1(10.0) * 20.0) * u;
          I = exp(-wv * wv * 22.0) * smoothstep(len, 0.06, u) * smoothstep(0.02, 0.10, u) * 0.85 * uJet;
        } else if (vType < 3.5) {
          I = exp(-r * r * 5.0) * 2.4 * smoothstep(1.0, 0.6, r); tintc = vec3(1.0, 0.82, 0.58);
        } else {
          gl_FragColor = vec4(vec3(1.0, 0.28, 0.06) * exp(-r * r * 4.0) * smoothstep(1.0, 0.5, r) * uHeat, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          return;
        }
        vec3 col = mix(tintc, vec3(1.0, 0.90, 0.70), clamp(I * I * 0.7, 0.0, 1.0)) * I * uInt;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }),p=new ht(f,h);
  return p.renderOrder=10,p.frustumCulled=!1,p
}
var iy={
  value:1
},Bz={
  pac9_anodised:{
    kind:0,color:[.038,.039,.043],roughness:.54,metalness:.1
  },pac9_phosphate:{
    kind:1,color:[.042,.042,.043],roughness:.66,metalness:.2
  },pac9_polymer:{
    kind:2,color:[.034,.035,.038],roughness:.6,metalness:0
  },pac9_polymer_tan:{
    kind:2,color:[.15,.112,.068],roughness:.6,metalness:0
  },pac4_nitride:{
    kind:3,color:[.034,.035,.039],roughness:.47,metalness:.35
  },pac9_matte:{
    kind:4,color:[1,1,1],roughness:.86,metalness:0
  }
},Hz=`
varying vec3 vObjP; varying vec3 vWNrm; varying vec3 vONrm; varying vec4 vSurf; uniform float uRain;
float dh3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float dn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(dh3(i), dh3(i + vec3(1,0,0)), f.x), mix(dh3(i + vec3(0,1,0)), dh3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(dh3(i + vec3(0,0,1)), dh3(i + vec3(1,0,1)), f.x), mix(dh3(i + vec3(0,1,1)), dh3(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec2 dh2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
vec2 dDrops(vec2 uv, float cell, float seed, float thr){ vec2 g = uv / cell, i = floor(g), f = fract(g); float best = 0.0;
  for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) { vec2 o = vec2(float(a), float(b)); vec2 r = dh2(i + o + seed);
    float keep = step(thr, fract(r.x * 7.31 + r.y * 3.17)); vec2 c = o + 0.2 + 0.6 * r; float rad = (0.14 + 0.20 * fract(r.x * 13.7)) * keep;
    float d = length(f - c); best = max(best, sqrt(max(rad * rad - d * d, 0.0))); }
  return vec2(best * cell, step(1e-6, best)); }
`+bE,Oz=`
vec3 dP = vObjP; vec3 dAn = abs(vONrm);
vec2 dUV = (dAn.y > dAn.x && dAn.y > dAn.z) ? dP.xz : (dAn.x > dAn.z ? dP.zy : dP.xy);
float dEdge = vSurf.x, dCav = vSurf.y, dBare = vSurf.z, dZone = vSurf.w;
float dPx = length(fwidth(dP));                                         // metres of surface per pixel
float dNear = 1.0 - smoothstep(0.00020, 0.00075, dPx);                  // micro detail fades out before it can alias
vec3 dQ = mat3(0.36, 0.48, -0.80, -0.80, 0.60, 0.0, 0.48, 0.64, 0.60) * dP;       // turned domain: the noise lattice never lines up with the gun
float dLo = dn3(dQ * 34.0), dMid = dn3(dQ * 180.0 + 7.0);
float dGr = (dh3(floor(dP * 2900.0)) - 0.5) * dNear;                    // finest grain: one hash
float dScr = dn3(dP * vec3(640.0, 640.0, 21.0) + 3.0);                  // long fine scratches along the bore
float dHt = 0.0, dR = 0.0; vec3 dAlb = diffuseColor.rgb;
float dBreak = dMid * 0.65 + dLo * 0.35;
float dPolish = smoothstep(0.15, 0.85, dEdge) * (0.35 + 0.65 * dLo);     // exposed edges are a little burnished, unevenly
float dWorn = smoothstep(0.60, 0.72, dBreak) * smoothstep(0.55, 0.95, dEdge);   // and worn through in a few patches (high-wear parts only)
float dScratch = smoothstep(0.80, 0.94, dScr) * (0.10 + 0.90 * dZone) * smoothstep(0.30, 0.62, dMid * 0.5 + dLo * 0.5) * (1.0 - smoothstep(0.0007, 0.0020, dPx));
#if D_KIND == 0
  float smear = smoothstep(0.52, 0.82, dn3(dQ * vec3(52.0, 30.0, 15.0) + 11.0));      // palm and finger oil on the flats
  dR = (dLo - 0.5) * 0.14 + (dMid - 0.5) * 0.08 + dGr * 0.10 - smear * 0.12;
  dHt = dGr * 0.000012;
  dAlb *= (0.90 + 0.20 * dLo) * (1.0 - 0.10 * smear);
  dAlb = mix(dAlb, dAlb * 1.7 + 0.005, dPolish * 0.55); dR -= dPolish * 0.06;
  dAlb = mix(dAlb, vec3(0.30, 0.31, 0.33), dScratch * 0.55); dR -= dScratch * 0.10; dHt -= dScratch * 0.000012;
  metalnessFactor = mix(metalnessFactor, 1.0, max(dWorn, dScratch * 0.5));
  dAlb = mix(dAlb, vec3(0.50, 0.51, 0.53), dWorn); dR = mix(dR, -0.10 + 0.12 * dMid, dWorn);
#elif D_KIND == 3
  float lay = dn3(vec3(dP.xy * 2600.0, dP.z * 36.0));                                  // surface-ground lay along the bore
  float smear = smoothstep(0.50, 0.80, dn3(dQ * vec3(60.0, 34.0, 20.0) + 11.0));
  dR = (dLo - 0.5) * 0.10 + (lay - 0.5) * 0.14 * dNear + dGr * 0.04 - smear * 0.11;
  dHt = lay * 0.000007 * dNear;
  dAlb *= (0.92 + 0.16 * dLo) * (1.0 - 0.12 * smear);
  dAlb = mix(dAlb, dAlb * 1.9 + 0.006, dPolish * 0.6); dR -= dPolish * 0.06;
  dAlb = mix(dAlb, vec3(0.16, 0.16, 0.17), dScratch * 0.35); dR -= dScratch * 0.06;
  float through = dWorn * 0.8;                                                         // holster wear: grey steel, not silver
  metalnessFactor = mix(metalnessFactor, 1.0, through); dAlb = mix(dAlb, vec3(0.36, 0.36, 0.37), through); dR = mix(dR, -0.06, through);
#elif D_KIND == 1
  float oil = smoothstep(0.30, 0.72, dn3(dQ * vec3(46.0, 46.0, 30.0) + 5.0));
  float lay = dn3(vec3(dP.xy * 1400.0, dP.z * 60.0));
  // phosphate: crystalline, porous, drinks oil
  float cR = (dLo - 0.5) * 0.14 + dGr * 0.14 - oil * 0.20, cH = dGr * 0.000022 + dMid * 0.000004;
  vec3 cA = dAlb * mix(1.22, 0.72, oil) * (0.94 + 0.12 * dMid);
  cA = mix(cA, cA * 1.8 + 0.006, dPolish * 0.6); cR -= dPolish * 0.10;
  float cM = metalnessFactor; float through = max(dWorn, dScratch * 0.6);
  cM = mix(cM, 1.0, through); cA = mix(cA, vec3(0.40, 0.40, 0.41), through); cR = mix(cR, -0.26 + 0.10 * dMid, through);
  // bare: turned or ground steel, faint lay, a little staining
  float bR = -0.30 + (lay - 0.5) * 0.20 + (dLo - 0.5) * 0.14, bH = lay * 0.000008 * dNear;
  vec3 bA = min(dAlb, vec3(0.78)) * (0.86 + 0.20 * dMid); bA = mix(bA, bA * vec3(0.72, 0.62, 0.50), smoothstep(0.62, 0.9, dLo) * 0.35);
  dAlb = mix(cA, bA, dBare); dR = mix(cR, bR, dBare); dHt = mix(cH, bH, dBare); metalnessFactor = mix(cM, 1.0, dBare);
#elif D_KIND == 4
  // rubber and matte liners (the 'plain' group, absolute vertex albedo): fine moulded grain, chalky bloom, shiny where rubbed
  float bloom = smoothstep(0.45, 0.80, dMid * 0.6 + dLo * 0.4);
  dR = (dLo - 0.5) * 0.10 + dGr * 0.08 - dPolish * 0.22; dHt = dGr * 0.000018;
  dAlb = mix(dAlb, dAlb * 1.5 + 0.012, bloom * 0.35) * (1.0 + 0.35 * dPolish);
#else
  float st = dn3(dP * 1500.0) * 0.6 + dh3(floor(dP * 3300.0)) * 0.4;                    // mould texture (VDI-ish spark finish)
  dR = (dLo - 0.5) * 0.14 + (st - 0.5) * 0.12 * dNear - smoothstep(0.55, 0.90, dMid) * 0.035;
  dHt = st * 0.000045 * dNear;
  dAlb *= 0.92 + 0.16 * dLo;
  // studded grip zones: 1.15 mm pyramids on a diagonal grid; past the range where they resolve they fold into roughness
  float zk = smoothstep(0.35, 0.60, dZone); vec2 q = vec2(dUV.x + dUV.y, dUV.x - dUV.y) / 0.00115, qc = abs(fract(q) - 0.5);
  float stud = 1.0 - smoothstep(0.10, 0.46, max(qc.x, qc.y)), studK = 1.0 - smoothstep(0.00024, 0.00056, dPx);   // gone before a stud is under two pixels: no moire
  dHt += zk * stud * 0.00028 * studK; dR += zk * (0.10 - stud * 0.16 * studK);
  dAlb *= 1.0 - zk * 0.14 * (1.0 - stud * studK);
  // moulding parting line on the centre plane, flash trimmed
  float pl = (1.0 - smoothstep(0.00012, 0.00034, abs(dP.x))) * step(dAn.x, 0.55) * dNear; dHt += pl * 0.00005; dR -= pl * 0.10;
  // handling shine on edges, a few pale scuffs (polymer whitens where it is scraped)
  float scuff = smoothstep(0.86, 0.96, dScr) * smoothstep(0.45, 0.70, dLo) * (1.0 - smoothstep(0.0007, 0.0020, dPx));
  dAlb = mix(dAlb, dAlb * 1.5 + 0.006, dPolish * 0.5); dR -= dPolish * 0.12;
  dAlb = mix(dAlb, dAlb * 2.0 + 0.015, scuff * 0.35 + dWorn * 0.25); dR += scuff * 0.06;
#endif
// recesses: darker, rougher, a little pale dust settled in them
float dGrime = dCav * (0.55 + 0.45 * dMid);
dAlb *= 1.0 - 0.50 * dGrime;
dAlb = mix(dAlb, vec3(0.115, 0.100, 0.082), dCav * smoothstep(0.50, 0.85, dLo * 0.5 + dMid * 0.5) * 0.30);
dR += dGrime * 0.22; metalnessFactor *= 1.0 - 0.5 * dGrime;
// rain
float dUpN = vWNrm.y, dUp = smoothstep(0.30, 0.75, dUpN) * uRain, dSide = (1.0 - smoothstep(0.10, 0.60, abs(dUpN))) * uRain;
float dDrop = 0.0, dDropH = 0.0, dRun = 0.0;
if (dUp > 0.002) { vec2 dD1 = dDrops(dUV, 0.0050, 3.0, 0.80), dD2 = dDrops(dUV + 0.31, 0.0024, 9.0, 0.90); dDrop = max(dD1.y, dD2.y) * dUp; dDropH = max(dD1.x, dD2.x) * dUp; }
if (dSide > 0.002) dRun = smoothstep(0.80, 0.90, dn3(vec3(dP.x * 420.0 + dP.z * 610.0, dP.y * 9.0, dP.z * 37.0))) * smoothstep(0.42, 0.62, dLo) * dSide * (1.0 - smoothstep(0.0008, 0.0024, dPx));   // run-off: thin, sparse, broken trickles
float dWet = max(dUp * (0.5 + 0.5 * smoothstep(0.3, 0.7, dLo)), dRun * 0.55);
diffuseColor.rgb = dAlb * (1.0 - 0.20 * dWet);
roughnessFactor = clamp(roughnessFactor + dR, 0.12, 1.0);
roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.52, dWet);
roughnessFactor = mix(roughnessFactor, 0.20, dDrop * 0.8);
float dOcc = 1.0 - 0.80 * dCav;
`,Vz=`
normal = dBump(normal, dHt + dDropH * 0.17);
`,Wz=`
reflectedLight.indirectDiffuse *= dOcc; reflectedLight.indirectSpecular *= dOcc * dOcc;
reflectedLight.directDiffuse *= mix(1.0, dOcc, 0.35); reflectedLight.directSpecular *= mix(1.0, dOcc, 0.6);
`;
function _E(n,e){
  let t=Bz[n.name];
  return t&&(e=t.kind,n.color.setRGB(t.color[0],t.color[1],t.color[2]),n.roughness=t.roughness,n.metalness=t.metalness),n.onBeforeCompile=i=>{
    i.uniforms.uRain=iy,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aSurf; varying vec3 vObjP; varying vec3 vWNrm; varying vec3 vONrm; varying vec4 vSurf;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObjP = position; vONrm = normal; vWNrm = normalize(mat3(modelMatrix) * normal); vSurf = aSurf;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
#define D_KIND `+(e|0)+`
`+Hz).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+Oz).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Vz).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+Wz)
  },n.customProgramCacheKey=()=>"pac-detail-3-"+e,n
}
var u5=(n,e,t)=>{
  let i=Math.min(1,Math.max(0,(t-n)/(e-n)));
  return i*i*(3-2*i)
};
function Gz(n,e){
  let t=n.attributes.position.array,i=t.length/3,s=i/3,o=new Float32Array(s*3),r=new Float32Array(s);
  for(let f=0;
  f<s;
  f++){
    let h=f*9,p=t[h+3]-t[h],d=t[h+4]-t[h+1],m=t[h+5]-t[h+2],x=t[h+6]-t[h],v=t[h+7]-t[h+1],y=t[h+8]-t[h+2],b=d*y-m*v,g=m*x-p*y,E=p*v-d*x,M=Math.hypot(b,g,E)||1;
    o[f*3]=b/M,o[f*3+1]=g/M,o[f*3+2]=E/M,r[f]=M
  }
  let a=Math.cos(e*Math.PI/180),l=new Map,c=5e4;
  for(let f=0;
  f<i;
  f++){
    let h=(Math.round(t[f*3]*c)+65536)*17179869184+(Math.round(t[f*3+1]*c)+65536)*131072+(Math.round(t[f*3+2]*c)+65536),p=l.get(h);
    p?p.push(f):l.set(h,[f])
  }
  let u=new Float32Array(i*3);
  for(let f of l.values())for(let h of f){
    let p=h/3|0,d=o[p*3],m=o[p*3+1],x=o[p*3+2],v=0,y=0,b=0;
    for(let E of f){
      let M=E/3|0;
      if(d*o[M*3]+m*o[M*3+1]+x*o[M*3+2]>=a){
        let _=r[M];
        v+=o[M*3]*_,y+=o[M*3+1]*_,b+=o[M*3+2]*_
      }
    }
    let g=Math.hypot(v,y,b);
    g>1e-20?(u[h*3]=v/g,u[h*3+1]=y/g,u[h*3+2]=b/g):(u[h*3]=d,u[h*3+1]=m,u[h*3+2]=x)
  }
  n.setAttribute("normal",new nt(u,3))
}
function vh(n,e,t={}){
  let i=n.index?n.toNonIndexed():n,s=i.attributes.position.array,o=i.attributes.normal?i.attributes.normal.array:null,r=[],a=[];
  for(let b=0;
  b<s.length;
  b+=9){
    let g=s[b+3]-s[b],E=s[b+4]-s[b+1],M=s[b+5]-s[b+2],_=s[b+6]-s[b],T=s[b+7]-s[b+1],w=s[b+8]-s[b+2];
    if(!(Math.hypot(E*w-M*T,M*_-g*w,g*T-E*_)<1e-11))for(let S=0;
    S<9;
    S++)r.push(s[b+S]),o&&a.push(o[b+S])
  }
  let l=new pt;
  l.setAttribute("position",new nt(new Float32Array(r),3)),t.keepN&&o?l.setAttribute("normal",new nt(new Float32Array(a),3)):Gz(l,t.crease||50);
  let c=r.length/3,u=l.attributes.normal.array,f=new Float32Array(c*3),h=new Float32Array(c*4),p=new Float32Array(c),d=new Float32Array(c),m=t.wear==null?1:t.wear,x=t.bare||0,v=t.zone||0,y=t.ao||0;
  for(let b=0;
  b<c;
  b+=3){
    let g=0,E=0;
    for(let M=0;
    M<3;
    M++){
      let _=b+M,T=b+(M+1)%3,w=r[T*3]-r[_*3],S=r[T*3+1]-r[_*3+1],R=r[T*3+2]-r[_*3+2],z=w*w+S*S+R*R,I=((u[T*3]-u[_*3])*w+(u[T*3+1]-u[_*3+1])*S+(u[T*3+2]-u[_*3+2])*R)/z;
      I>g&&(g=I),I<E&&(E=I)
    }
    p[b]=p[b+1]=p[b+2]=g,d[b]=d[b+1]=d[b+2]=E
  }
  for(let b=0;
  b<c;
  b++)f[b*3]=e[0],f[b*3+1]=e[1],f[b*3+2]=e[2],h[b*4]=Math.min(1,u5(110,520,p[b])*m),h[b*4+1]=Math.min(1,(t.aoFn?Math.max(y,t.aoFn(r[b*3],r[b*3+1],r[b*3+2])):y)+.7*u5(110,520,-d[b])),h[b*4+2]=x,h[b*4+3]=v;
  return l.setAttribute("color",new nt(f,3)),l.setAttribute("aSurf",new nt(h,4)),l
}
var wE=new _0,qz=new Je,Xz=(n,e,t,i,s)=>(s&&(wE.set(s[0],s[1],s[2]),n.applyMatrix4(qz.makeRotationFromEuler(wE))),n.translate(e,t,-i),n);
function Mt(n,e,t,i,s,o,r,a,l={},c=null){
  return Xz(vh(Ei(n,e,t,i),a,{
    keepN:!0,...l
  }),s,o,r,c)
}
function b0(n,e,t=2){
  let i=n.length,s=[];
  for(let o=0;
  o<i;
  o++){
    let r=n[o],a=n[(o+i-1)%i],l=n[(o+1)%i],c=typeof e=="number"?e:e[o]||0,u=a[0]-r[0],f=a[1]-r[1],h=l[0]-r[0],p=l[1]-r[1],d=Math.hypot(u,f),m=Math.hypot(h,p),x=d>1e-9&&m>1e-9?Math.acos(Math.max(-1,Math.min(1,(u*h+f*p)/(d*m)))):Math.PI;
    if(c<=0||x>3.05){
      for(let z=0;
      z<=t;
      z++)s.push([r[0],r[1]]);
      continue
    }
    let v=c/Math.tan(x/2),y=.45*Math.min(d,m);
    v>y&&(v=y,c=v*Math.tan(x/2));
    let b=u/d+h/m,g=f/d+p/m,E=Math.hypot(b,g),M=c/Math.sin(x/2),_=r[0]+b/E*M,T=r[1]+g/E*M,w=Math.atan2(r[1]+f/d*v-T,r[0]+u/d*v-_),R=Math.atan2(r[1]+p/m*v-T,r[0]+h/m*v-_)-w;
    for(;
    R>Math.PI;
    )R-=2*Math.PI;
    for(;
    R<-Math.PI;
    )R+=2*Math.PI;
    for(let z=0;
    z<=t;
    z++){
      let I=w+R*z/t;
      s.push([_+Math.cos(I)*c,T+Math.sin(I)*c])
    }
  }
  return s
}
var EE=n=>n.filter((e,t)=>{
  let i=n[(t+n.length-1)%n.length];
  return Math.hypot(e[0]-i[0],e[1]-i[1])>1e-7
});
function Yz(n,e){
  let t=new Qi;
  if(EE(n).forEach((i,s)=>s?t.lineTo(i[0],i[1]):t.moveTo(i[0],i[1])),t.closePath(),e)for(let i of e)t.holes.push(new xr(EE(i).map(s=>new We(s[0],s[1]))));
  return t
}
function SE(n,e,t,i,s){
  return new vr(Yz(n,i),{
    depth:Math.max(1e-4,e-2*t),bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:s||1,steps:1,curveSegments:6
  })
}
function Q0(n,e,t,i,s,o={}){
  let r=vh(SE(n,t-e,i,o.holes,o.bs),s,o);
  return r.translate(0,0,e+i),r.rotateY(Math.PI/2),r
}
function Nn(n,e,t,i,s,o={}){
  let r=vh(SE(n,t-e,i,o.holes,o.bs),s,o);
  return r.translate(0,0,-t+i),r
}
function h0(n,e,t,i={}){
  let s=[],o=[],r=[],a=[],l=0;
  for(let d=0;
  d<n.length-1;
  d++){
    let m=n[d+1][0]-n[d][0],x=n[d+1][1]-n[d][1],v=Math.hypot(m,x);
    s.push(v<1e-8?null:{
      nr:x/v,nf:-m/v,len:v
    })
  }
  let c=Math.cos((i.crease||50)*Math.PI/180),u=i.ox||0,f=i.oy||0,h=(d,m)=>{
    let x=s[d],v=m>=0&&m<s.length?s[m]:null,y=x.nr*x.len,b=x.nf*x.len;
    v&&x.nr*v.nr+x.nf*v.nf>=c&&(y+=v.nr*v.len,b+=v.nf*v.len);
    let g=Math.hypot(y,b);
    return[y/g,b/g]
  };
  for(let d=0;
  d<s.length;
  d++){
    if(!s[d])continue;
    let m=d-1,x=d+1;
    for(;
    m>=0&&!s[m];
    )m--;
    for(;
    x<s.length&&!s[x];
    )x++;
    let v=h(d,m),y=h(d,x),[b,g]=n[d],[E,M]=n[d+1];
    for(let _=0;
    _<=e;
    _++){
      let T=_/e*Math.PI*2,w=Math.cos(T),S=Math.sin(T);
      o.push(u+b*w,f+b*S,-g,u+E*w,f+E*S,-M),r.push(v[0]*w,v[0]*S,-v[1],y[0]*w,y[0]*S,-y[1])
    }
    for(let _=0;
    _<e;
    _++){
      let T=l+_*2,w=T+2,S=T+1,R=T+3;
      a.push(T,S,w,w,S,R)
    }
    l+=(e+1)*2
  }
  let p=new pt;
  return p.setAttribute("position",new et(o,3)),p.setAttribute("normal",new et(r,3)),p.setIndex(a),vh(p,t,{
    keepN:!0,...i
  })
}
function m0(n,e,t,i,s,o,r=12,a={}){
  let l=Math.min(n*.25,e*.25),c=e/2,u=h0([[0,-c],[n-l,-c],[n,-c+l],[n,c-l],[n-l,c],[0,c]],r,o,a);
  return u.rotateY(Math.PI/2),u.translate(t,i,-s),u
}
function Eu(n,e,t={}){
  let i=n[0].length,s=[],o=n.length,r=t.caps||[!0,!0],a=f=>{
    let h=0,p=0,d=0;
    for(let m of f)h+=m[0],p+=m[1],d+=m[2];
    return[h/i,p/i,d/i]
  },l=0,c=n.map(a);
  for(let f=0;
  f<o-1;
  f++)for(let h=0;
  h<i;
  h++){
    let p=n[f][h],d=n[f][(h+1)%i],m=n[f+1][h],x=d[0]-p[0],v=d[1]-p[1],y=d[2]-p[2],b=m[0]-p[0],g=m[1]-p[1],E=m[2]-p[2];
    l+=(v*E-y*g)*(p[0]-c[f][0])+(y*b-x*E)*(p[1]-c[f][1])+(x*g-v*b)*(p[2]-c[f][2])
  }
  for(let f=0;
  f<o-1;
  f++)for(let h=0;
  h<i;
  h++){
    let p=n[f][h],d=n[f][(h+1)%i],m=n[f+1][(h+1)%i],x=n[f+1][h];
    l>=0?s.push(...p,...d,...m,...p,...m,...x):s.push(...p,...m,...d,...p,...x,...m)
  }
  for(let f of[0,1]){
    if(!r[f])continue;
    let h=n[f?o-1:0],p=c[f?o-1:0],d=c[f?o-2:1],m=[p[0]-d[0],p[1]-d[1],p[2]-d[2]],x=Math.abs(m[0]),v=Math.abs(m[1]),y=Math.abs(m[2]),b=x>v&&x>y?1:0,g=v>x&&v>y||b===1?2:1,E=[],M=[];
    h.forEach((_,T)=>{
      let w=h[(T+i-1)%i];
      Math.hypot(_[0]-w[0],_[1]-w[1],_[2]-w[2])>1e-7&&(E.push(T),M.push(new We(_[b],_[g])))
    });
    for(let _ of As.triangulateShape(M,[])){
      let T=h[E[_[0]]],w=h[E[_[1]]],S=h[E[_[2]]],R=w[0]-T[0],z=w[1]-T[1],I=w[2]-T[2],L=S[0]-T[0],U=S[1]-T[1],k=S[2]-T[2];
      (z*k-I*U)*m[0]+(I*L-R*k)*m[1]+(R*U-z*L)*m[2]>=0?s.push(...T,...w,...S):s.push(...T,...S,...w)
    }
  }
  let u=new pt;
  return u.setAttribute("position",new et(s,3)),vh(u,e,t)
}
function $a(n,e,t,i,s,o=3){
  let r=[],a=(l,c,u,f)=>{
    for(let h=0;
    h<=o;
    h++){
      let p=f+h/o*Math.PI/2;
      r.push([l+Math.cos(p)*u,c+Math.sin(p)*u])
    }
  };
  return a(-n+s,e+s,s,Math.PI),a(n-s,e+s,s,Math.PI*1.5),a(n-i,t-i,i,0),a(-n+i,t-i,i,Math.PI/2),r
}
var kn=(n,e,t={})=>n.map(i=>[i[0]*(t.sx||1)+(t.dx||0),(i[1]-(t.cy||0))*(t.sy||1)+(t.cy||0)+(t.dy||0),-e+(t.rake||0)*i[1]]);
function c5(n,e,t,i,s=4){
  let o=[],r=i/2,a=t/2-r;
  for(let l=0;
  l<=s;
  l++){
    let c=-Math.PI/2+l/s*Math.PI;
    o.push([n+a+Math.cos(c)*r,e+Math.sin(c)*r])
  }
  for(let l=0;
  l<=s;
  l++){
    let c=Math.PI/2+l/s*Math.PI;
    o.push([n-a+Math.cos(c)*r,e+Math.sin(c)*r])
  }
  return o
}
var Su=(n,e,t,i,s,o=2)=>b0([[n,e],[t,e],[t,i],[n,i]],s,o),$z=(n,e,t,i=10)=>{
  let s=[];
  for(let o=0;
  o<i;
  o++){
    let r=o/i*Math.PI*2;
    s.push([n+Math.cos(r)*t,e+Math.sin(r)*t])
  }
  return s
};
function Fs(n){
  let e=n.filter(Boolean);
  if(!e.length)return new pt;
  for(let t of e)for(let i of Object.keys(t.attributes))["position","normal","color","aSurf"].includes(i)||t.deleteAttribute(i);
  return Tr(e,!1)
}
function sy(n,e=null,t=.002){
  let i=[1e9,1e9,1e9],s=[-1e9,-1e9,-1e9],o=[];
  for(let E of n){
    let M=E.g.attributes.position.array,_=E.g.attributes.normal.array,T=new Float32Array(M.length),w=new Float32Array(M.length),S=Math.cos(E.rx||0),R=Math.sin(E.rx||0),z=E.off||[0,0,0];
    for(let I=0;
    I<M.length;
    I+=3){
      T[I]=M[I]+z[0],T[I+1]=M[I+1]*S-M[I+2]*R+z[1],T[I+2]=M[I+1]*R+M[I+2]*S+z[2],w[I]=_[I],w[I+1]=_[I+1]*S-_[I+2]*R,w[I+2]=_[I+1]*R+_[I+2]*S;
      for(let L=0;
      L<3;
      L++)T[I+L]<i[L]&&(i[L]=T[I+L]),T[I+L]>s[L]&&(s[L]=T[I+L])
    }
    o.push({
      w:T,wn:w
    })
  }
  let r=8,a=Math.ceil((s[0]-i[0])/t)+2*r,l=Math.ceil((s[1]-i[1])/t)+2*r,c=Math.ceil((s[2]-i[2])/t)+2*r,u=new Uint8Array(a*l*c),f=i[0]-r*t,h=i[1]-r*t,p=i[2]-r*t,d=1/t,m=t*.9;
  for(let{
    w:E
  }
  of o)for(let M=0;
  M<E.length;
  M+=9){
    let _=E[M],T=E[M+1],w=E[M+2],S=E[M+3]-_,R=E[M+4]-T,z=E[M+5]-w,I=E[M+6]-_,L=E[M+7]-T,U=E[M+8]-w,k=Math.max(1,Math.ceil(Math.hypot(S,R,z)/m)),C=Math.max(1,Math.ceil(Math.hypot(I,L,U)/m));
    for(let A=0;
    A<=k;
    A++){
      let F=A/k,H=Math.max(1,Math.ceil(C*(1-F)));
      for(let N=0;
      N<=H;
      N++){
        let Z=N/H*(1-F);
        u[(((w+z*F+U*Z-p)*d|0)*l+((T+R*F+L*Z-h)*d|0))*a+((_+S*F+I*Z-f)*d|0)]=1
      }
    }
  }
  let x=(E,M,_)=>u[(((_-p)*d|0)*l+((M-h)*d|0))*a+((E-f)*d|0)],v=[.0032,.007],y=[1,.6],b=[1,-.5,-.5],g=[0,.866,-.866];
  n.forEach((E,M)=>{
    let{
      w:_,wn:T
    }=o[M],w=E.g.attributes.aSurf.array;
    for(let S=0;
    S<_.length;
    S+=9){
      let R=Math.max(Math.hypot(_[S+3]-_[S],_[S+4]-_[S+1],_[S+5]-_[S+2]),Math.hypot(_[S+6]-_[S+3],_[S+7]-_[S+4],_[S+8]-_[S+5]),Math.hypot(_[S]-_[S+6],_[S+1]-_[S+7],_[S+2]-_[S+8])),z=1-u5(.012,.045,R);
      for(let I=0;
      I<3;
      I++){
        let L=S+I*3,U=L/3,k=_[L],C=_[L+1],A=_[L+2],F=T[L],H=T[L+1],N=T[L+2];
        if(e){
          let ue=e(k,C,A,E.key);
          ue>w[U*4+3]&&(w[U*4+3]=ue)
        }
        if(z<=0)continue;
        let Z,Q,W;
        Math.abs(F)<.8?(Z=0,Q=-N,W=H):(Z=N,Q=0,W=-F);
        let J=Math.hypot(Z,Q,W)||1;
        Z/=J,Q/=J,W/=J;
        let G=H*W-N*Q,te=N*Z-F*W,oe=F*Q-H*Z,ee=0,le=0,xe=k+F*t*1.3,j=C+H*t*1.3,O=A+N*t*1.3;
        for(let ue=0;
        ue<4;
        ue++){
          let de=F,$=H,se=N;
          if(ue){
            let fe=b[ue-1]*.78,me=g[ue-1]*.78;
            de=F*.62+Z*fe+G*me,$=H*.62+Q*fe+te*me,se=N*.62+W*fe+oe*me
          }
          le+=1.6,x(xe+de*v[0],j+$*v[0],O+se*v[0])?ee+=1.6:x(xe+de*v[1],j+$*v[1],O+se*v[1])&&(ee+=.6)
        }
        let q=Math.min(1,ee/le*1.4)*z;
        q>w[U*4+1]&&(w[U*4+1]=Math.min(1,q+w[U*4+1]*.4))
      }
    }
  })
}
var Zl=(n,e,t,i,s,o,r,a,l,c=.012)=>{
  let u=Math.max(i-n,0,n-s),f=Math.max(o-e,0,e-r),h=Math.max(a+t,0,-t-l);
  return 1-u5(0,c,Math.hypot(u,f,h))
},wn={
  name:"PAC-9 Longshore",muzzle:[0,0,-.531],eject:[.023,.004,-.028],sightY:.069,lensF:.0285,window:[[-.016,.057],[.016,.057],[.016,.0772],[.0122,.081],[-.0122,.081],[-.016,.0772]],magPos:[0,-.02,-.0665],boltTravel:.062,railTop:.0435,grip:[0,-.1,.073],handguard:[0,0,-.255],handguardR:.021,handlePos:[-.026,.007,-.078],squeeze:.86
};
var _TECache=null;