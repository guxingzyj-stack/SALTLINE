var H9=`
// SALTLINE_SKY
precision highp float;
varying vec3 vDir;
uniform float uTime, uEnv, uFlash;
uniform vec3 uFlashDir;
${tv}
${nv}


// x = detail tier, y = rainfall, z = sea mist
uniform vec3 slWeather;
void main(){
  float tier=slWeather.x, rain=slWeather.y, mist=slWeather.z;
  vec3 d=normalize(vDir);
  float h=max(d.y,0.0), mu=dot(d,uSunDir), s=max(mu,0.0), ts=skyToSun(d);
  float day=smoothstep(0.5,0.82,uSunDir.y);
  float night=1.0-smoothstep(0.33,0.86,uSunCol.r);
  float sunset=1.0-night-day;
  float air=1.0-0.43*rain;
  vec3 hc=mix(uHorAway,uHor,pow(ts,3.3)*0.85);
  hc+=uHor*pow(ts,11.0)*(0.55+0.3*air);
  hc=mix(hc, horizonColor(d), sunset*(0.49+air*0.36));
  hc=mix(hc,uHorAway*0.92+uZen*0.25,0.63*mist);
  vec3 mid=mix(uZen*0.50+uHorAway*0.72,vec3(0.138,0.208,0.30),sunset);
  mid=mix(mid,vec3(0.75,0.405,0.245),sunset*pow(ts,3.0)*air);
  vec3 clearC=mix(hc,mid,smoothstep(0.0,0.23,h));
  clearC=mix(clearC,uZen+vec3(0.024,0.062,0.075)*sunset,smoothstep(0.1,0.72,h));
  vec3 glare=mix(uSunCol,vec3(0.18,0.32,0.62),night);
  clearC+=glare*(1.0-0.83*mist)*(0.6+0.4*air)*(pow(s,8.0)*0.20+pow(s,56.0)*0.59+pow(s,530.0)*2.12+pow(s,6000.0)*12.0);
  vec2 cuv=d.xz*vec2(0.68,1.04)/(h+0.108);
  vec2 wind=vec2(-0.011,0.004)*uTime*(0.52+0.67*rain);
  vec2 q=cuv+wind;
  vec2 sd=normalize(uSunDir.xz);
  float big=n2(q*0.19+3.7);
  float warp=tier<0.5?big:fbm3(q*0.45+7.1);
  vec2 qq=q+(warp-0.5)*1.3;
  float dens=tier<0.5?fbm3(qq)+0.025:fbm5(qq);
  float relief=0.44, detail=0.0;
  float closeUp=smoothstep(0.035,0.23,h);
  if(tier>0.5){
    float ridg=1.0-abs(2.0*fbm3(qq*3.1+5.0)-1.0);
    relief=clamp((dens-fbm3(qq+sd*0.22)-0.035)*3.3+0.46,0.0,1.0);
    dens+=(ridg-0.72)*0.13*closeUp;
  }
  if(tier>1.5){
    // Sun-facing edges at two distances, softened where the bank meets the sea.
    vec2 p=qq*5.8+vec2(11.0,6.5)+0.46*wind;
    float eddy=fbm5(p);
    float lip=clamp((eddy-fbm3(p+sd*0.26)-0.035)*3.5,-0.4,0.4);
    detail=(eddy-0.49)*closeUp;
    dens+=detail*0.21;
    relief=clamp(relief*0.82+closeUp*lip*0.56+0.11,0.0,1.0);
  }
  float body=dens*0.74+big*0.36+rain*0.067+mist*0.088;
  float cov=smoothstep(0.44+0.14*(1.0-rain),0.64+0.12*(1.0-rain),body);
  float edge=mix(0.027,0.245,pow(ts,1.7))*sunset;
  float rag=(n2(q*0.9+11.0)-0.5)*0.18+(dens-0.5)*0.12;
  float deck=smoothstep(edge-0.045,edge+0.123,h+rag*(0.42+ts));
  float hole=smoothstep(0.972,0.9985,mu+(dens-0.5)*0.012);
  cov*=deck*(1.0-(0.93-0.38*rain)*hole);
  float thick=smoothstep(0.46,0.83,body);
  vec3 silver=mix(vec3(0.215,0.285,0.38),vec3(0.72,0.81,0.96),day);
  vec3 slate=mix(vec3(0.027,0.041,0.071),vec3(0.12,0.19,0.28),day);
  vec3 cool=mix(silver,slate,thick)*(0.45+0.90*relief*relief+0.28*detail);
  cool*=mix(1.0,0.205,night)*(1.0-0.24*rain);
  float nearSun=pow(ts,5.0)*exp(-max(h-edge,0.0)*4.5)*sunset+pow(s,7.0);
  vec3 warm=uHor*nearSun*(0.08+2.1*pow(relief,3.0))*mix(0.5,1.0,sunset);
  float rim=cov*(1.0-cov)*4.0*(1.0-0.85*hole);
  warm+=glare*rim*(0.38*pow(ts,4.0)*sunset+1.3*pow(s,8.0));
  if(tier>1.5){
    // Forward scattering along the exposed underside.
    float exposed=1.0-smoothstep(0.42,0.77,fbm3(qq+sd*0.47)+0.22*big);
    warm+=rim*(0.32+0.68*exposed)*mix(silver*0.24,glare*0.70,pow(ts,2.5))*(1.0-0.77*night);
  }
  vec3 cloudC=cool+warm*(1.0-0.64*mist);
  float fair=day*(1.0-rain)*(1.0-mist);
  cloudC=mix(cloudC,vec3(.52,.63,.80)+silver*(.09+.56*relief)+warm*.54,fair*.91);
  clearC=mix(clearC,clearC*vec3(.79,.94,1.13),fair);
  float fl=uFlash*pow(max(dot(d,uFlashDir),0.0),5.0);
  cloudC+=vec3(0.55,0.68,1.0)*fl*(0.4+2.2*dens*dens);
  cloudC=mix(cloudC,hc,0.56*exp(-h*11.0));
  vec3 col=mix(clearC,cloudC,cov*0.985);
  float scud=0.0;
  if(tier>0.5){
    scud=smoothstep(0.49,0.85,fbm3(q*vec2(0.55,1.9)+31.0))*(1.0-deck)*smoothstep(0.02,0.10,h)*0.61*(1.0-0.8*hole);
    col=mix(col,mix(slate*1.43,uHor*1.5,pow(ts,3.0))+glare*pow(s,24.0)*2.0,scud);
  }
  if(tier>2.5){
    // A second, faster stratum of torn low cloud and distant rain curtains.
    vec2 p=cuv*vec2(1.18,1.85)+wind*2.65+vec2(41.6,13.3);
    p+=vec2(warp,dens)*0.61;
    float lobes=fbm5(p);
    float strands=fbm5(p*vec2(4.6,1.85)+sd*lobes);
    float wake=fbm3(p*8.45+strands*1.3);
    float bank=lobes+0.38*(strands-0.46)+0.18*closeUp*(wake-0.44);
    float veil=smoothstep(0.458,0.70,bank)*smoothstep(0.03,0.18,h)*(0.085+0.81*rain);
    float scatter=clamp(0.34+3.7*(lobes-fbm3(p+sd*0.17)-0.036)+1.25*(strands-0.5),0.0,1.0);
    vec3 storm=slate*(0.46+1.96*scatter+0.43*wake)*(1.0-0.72*night)+uHor*(0.076+0.47*scatter*scatter)*nearSun;
    vec3 fringe=mix(vec3(0.15,0.20,0.27),glare*0.52,pow(ts,2.2));
    storm+=fringe*(1.0-veil)*scatter*(1.0-0.80*night);
    col=mix(col,storm+0.35*fl*vec3(0.58,0.73,1.0),veil);
    float shafts=smoothstep(0.46,0.85,fbm3(d.xz*9.5+wind*0.45+36.0)+detail*0.085);
    col=mix(col,hc,shafts*rain*0.34*exp(-h*5.4));
    scud+=veil*(1.0-scud);
  }
  float disk=smoothstep(0.999905,0.999955,mu);
  col+=mix(vec3(1.0,0.80,0.52),vec3(0.35,0.56,0.96),night)*disk*(104.0-98.0*night)*(1.0-cov*0.92)*(1.0-scud*0.7)*(1.0-uEnv);
  col=mix(col,hc,0.77*mist*exp(-1.48*h));
  col=mix(col,max(col,clearC*.54+vec3(.18,.20,.24)),fair*scud*.96);
  if(d.y<0.0){
    vec3 under=mix(uHorAway*0.42,vec3(0.060,0.064,0.070),uEnv)+uHor*0.55*pow(ts,6.0)*exp(d.y*7.0);
    col=mix(col,under,smoothstep(0.0,1.0,-d.y*5.0));
  }
  gl_FragColor=vec4(max(mix(col,min(col,vec3(6.0)),uEnv),vec3(0.0)),1.0);
}`,O9=`
varying vec3 vDir;
// Unproject a far-depth screen quad. A world cube had vertices at w=0
// along diagonal views, clipping whole triangles across the foreground.
void main(){
  vec2 q=position.xy;
  vec3 rd=vec3((q.x+projectionMatrix[2][0])/projectionMatrix[0][0],
               (q.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.);
  vDir=rd*mat3(viewMatrix);
  gl_Position=vec4(q,1.,1.);
}`;
function V9(n){
  return{
    tNoise:{
      value:n
    },uTime:{
      value:0
    },uEnv:{
      value:0
    },uFlash:{
      value:0
    },uFlashDir:{
      value:new K(-.5,.5,-.7).normalize()
    },uSunDir:{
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
  }
}
function XM(n,game){
  let e=new vn({
    name:"saltline-sky",depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!1,uniforms:V9(n),vertexShader:O9,fragmentShader:H9
  }),t=new w0(2,2),i=new ht(t,e);
  let U=e.uniforms;
  U.slWeather={value:new ut.Vector3()};
  i.onBeforeRender=()=>slWeatherState(game,U.slWeather.value);
  i.onBeforeRender();
  return i.name="sky" ,i.frustumCulled=!1,i.renderOrder=1e3,i.castShadow=!1,i.receiveShadow=!1,i.matrixAutoUpdate=!1,{
    mesh:i,material:e,geometry:t
  }
}
function YM(n,e){
  let t=new Pa(n),i=e.material.clone();
  i.uniforms.tNoise.value=e.material.uniforms.tNoise.value,i.uniforms.uEnv.value=1;
  let s=new mr,o=new ht(e.geometry,i);
  o.frustumCulled=!1,s.add(o);
  let r=t.fromScene(s,0,.1,100);
  return i.dispose(),t.dispose(),r
}
var $M="// SALTLINE_SHADOW",e1=null;
// A local shadow footprint preserves texel density as the port grows. Snap the
// light-space origin to texels so slow camera movement does not crawl.
function slShadowWindow(sun){
  const fit=ZM(sun,new K(-37,-2,-37),new K(37,27,37),new K(-62,-6,-62),new K(62,38,62));
  const right=new K(Z0.dir.z,0,-Z0.dir.x).normalize();
  const up=new K().crossVectors(Z0.dir,right).normalize();
  sun.userData.slWindow={right,up,center:new K(),fit};
  return fit
}
function slTrackShadow(sun,eye){
  const {right,up,center,fit}=sun.userData.slWindow;
  center.set(eye.x,12.5,eye.z);
  const dx=fit.width/sun.shadow.mapSize.x,dy=fit.height/sun.shadow.mapSize.y;
  const x=center.dot(right),y=center.dot(up);
  center.addScaledVector(right,Math.round(x/dx)*dx-x);
  center.addScaledVector(up,Math.round(y/dy)*dy-y);
  sun.target.position.copy(center);
  sun.position.copy(center).addScaledVector(Z0.dir,200);
}
function ZM(n,e,t,i,s){
  let o=Z0.dir.clone().normalize(),r=e.clone().add(t).multiplyScalar(.5);
  n.target.position.copy(r),n.position.copy(r).addScaledVector(o,200),n.updateMatrixWorld(!0),n.target.updateMatrixWorld(!0);
  let a=new Je().lookAt(n.position,r,new K(0,1,0));
  a.setPosition(n.position),a.invert();
  let l=new K,c=1/0,u=-1/0,f=1/0,h=-1/0,p=1/0,d=-1/0,m=(y,b,g)=>{
    for(let E=0;
    E<8;
    E++)l.set(E&1?b.x:y.x,E&2?b.y:y.y,E&4?b.z:y.z).applyMatrix4(a),g(l)
  };
  m(e,t,y=>{
    c=Math.min(c,y.x),u=Math.max(u,y.x),f=Math.min(f,y.y),h=Math.max(h,y.y),p=Math.min(p,-y.z),d=Math.max(d,-y.z)
  }),m(i,s,y=>{
    p=Math.min(p,-y.z)
  });
  let x=n.shadow.camera,v=1;
  return x.left=c-v,x.right=u+v,x.bottom=f-v,x.top=h+v,x.near=Math.max(1,p-4),x.far=d+4,x.updateProjectionMatrix(),{
    width:x.right-x.left,height:x.top-x.bottom,depth:x.far-x.near
  }
}
function jM(n,{
  taps:e=16,searchTaps:t=8
}={}){
  let i=Yt.shadowmap_pars_fragment;
  e1===null&&(e1=i);
  let s=e1,o=s.indexOf("float getShadow("),r=s.indexOf("vec2 cubeToUV"),a=s.lastIndexOf("// cubeToUV()",r);
  if(a<o&&(a=r),o<0||r<0||r<o)return console.warn("[render] soft shadows: unexpected Three shader chunk layout, keeping stock PCF"),!1;
  let l=`
	${$M}
	const vec2 SL_FRUSTUM = vec2( ${n.width.toFixed(3)}, ${n.height.toFixed(3)} );   // metres across the shadow map
	const float SL_DEPTH = ${n.depth.toFixed(3)};                                       // metres across the depth range
	float slIGN( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
	vec2 slVogel( int i, int n, float phi ) {
		float r = sqrt( ( float( i ) + 0.5 ) / float( n ) );
		float th = float( i ) * 2.39996323 + phi;
		return r * vec2( cos( th ), sin( th ) );
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		shadowCoord.xyz /= shadowCoord.w;
		vec3 sc = shadowCoord.xyz;
		vec3 dx = dFdx( sc ), dy = dFdy( sc );
		bool inFrustum = sc.x >= 0.0 && sc.x <= 1.0 && sc.y >= 0.0 && sc.y <= 1.0;
		if ( ! ( inFrustum && sc.z <= 1.0 ) ) return 1.0;
		// receiver plane depth bias: depth gradient of the receiver in shadow-map uv space
		float det = dx.x * dy.y - dx.y * dy.x;
		vec2 dz = vec2( 0.0 );
		if ( abs( det ) > 1e-12 ) dz = vec2( dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z ) / det;
		vec2 texel = 1.0 / shadowMapSize;
		float maxSlope = 0.0030 / max( texel.x, texel.y );      // never bias more than ~0.6 m per kernel
		dz = clamp( dz, vec2( - maxSlope ), vec2( maxSlope ) );
		float zr = sc.z + shadowBias - ( abs( dz.x ) * texel.x + abs( dz.y ) * texel.y ) * 0.35;
		float phi = slIGN( gl_FragCoord.xy ) * 6.2831853;
		// --- blocker search ---
		vec2 searchR = ( 0.55 * shadowRadius ) / SL_FRUSTUM;     // metres -> uv
		float blk = 0.0, nb = 0.0;
		for ( int i = 0; i < ${t}; i ++ ) {
			vec2 o = slVogel( i, ${t}, phi ) * searchR;
			float d = unpackRGBAToDepth( texture2D( shadowMap, sc.xy + o ) );
			float z = zr + dot( o, dz );
			if ( d < z ) { blk += d; nb += 1.0; }
		}
		if ( nb < 0.5 ) return 1.0;
		float avg = blk / nb;
		// --- penumbra: grows with blocker distance (sun half-angle scaled up for look) ---
		float distM = max( zr - avg, 0.0 ) * SL_DEPTH;
		float penM = clamp( distM * 0.022 * shadowRadius, 0.012 * shadowRadius, 0.60 * shadowRadius );
		vec2 filtR = max( vec2( penM ) / SL_FRUSTUM, texel * 1.25 );
		float lit = 0.0;
        int slNTaps = shadowMapSize.x > 3584.0 ? ${e} : shadowMapSize.x > 2560.0 ? 14 : shadowMapSize.x > 1536.0 ? 10 : 6;
        for ( int i = 0; i < ${e}; i ++ ) {
            if(i >= slNTaps) break;
			vec2 o = slVogel( i, slNTaps, phi + 1.7 ) * filtR;
			float d = unpackRGBAToDepth( texture2D( shadowMap, sc.xy + o ) );
			lit += step( zr + dot( o, dz ), d );
		}
		lit /= float( slNTaps );
		// fade to lit at the very edge of the map so the frustum border never shows
		vec2 e = min( sc.xy, 1.0 - sc.xy );
		lit = mix( 1.0, lit, smoothstep( 0.0, 0.02, min( e.x, e.y ) ) );
		return mix( 1.0, lit, shadowIntensity );
	}

	`;return Yt.shadowmap_pars_fragment=s.slice(0,o)+l+s.slice(a),!0}function KM(){e1!==null&&(Yt.shadowmap_pars_fragment=e1)}var JM=$M;
