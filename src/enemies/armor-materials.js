const slDockSteel=`uniform vec4 wakeState,wakePit0,wakePit1,wakePit2;
float wakeRand(vec2 p){
 vec3 k=fract(p.xyx*vec3(.1973,.113,.783));
 k+=dot(k,k.zyx+31.17);
 return fract((k.x+k.y)*k.z);
}
float wakeFb(vec2 p){
 vec2 a=floor(p),r=fract(p);r=r*r*(3.-2.*r);
 return mix(mix(wakeRand(a),wakeRand(a+vec2(1.,0.)),r.x),mix(wakeRand(a+vec2(0.,1.)),wakeRand(a+1.),r.x),r.y);
}
float wakeDist(vec3 x,vec4 y){vec3 d=(x-y.xyz)*y.w;return y.w<=0.?99.:dot(d,d);}
vec3 wakeChar(vec3 inputC,vec3 wp,vec3 p){
 float d=wakeState.x;
 if(d<=.0001)return inputC;
 float a=wakeDist(wp,wakePit0);
 float r=min(a,min(wakeDist(wp,wakePit1),wakeDist(wp,wakePit2)));
 vec3 c=inputC*(1.-.125*d);
 if(r>2.34)return c;
 vec2 uv=vec2(p.x+.633*p.z,p.y-.54*p.z+.061*p.x);
 float blot=wakeFb(uv*14.63),ash=wakeFb(uv*49.6);
 float k=sqrt(r)+.284*(blot-.5)+.183*(ash-.5);
 float burn=1.-smoothstep(.08,1.154,k);
 float flake=1.-smoothstep(.308,.446,k+ash*.139);
 float rim=smoothstep(.292,.449,k)*(1.-smoothstep(.438,.536,k+.061*ash));
 float sparkle=smoothstep(.363,.71,ash);
 c*=1.-burn*.559;
 c=mix(c,vec3(.017,.014,.014)*(.41+1.116*ash),flake*.529);
 c+=vec3(.304,.229,.162)*rim*sparkle*.537;
 float line=1.-smoothstep(.005,.039,abs(blot*.734+ash*.266-.581));
 float ember=burn*line*line*smoothstep(.38,.68,ash);
 c+=vec3(.864,.121,.008)*(ember+.024*flake);
 c+=vec3(2.17,.812,.112)*max(0.,1.-sqrt(a)*.986)*wakeState.y;
 return c;
}

uniform vec4 uAction;
uniform vec3 uGlow;
uniform float uWet,uInspect,uCoarse;
uniform vec3 uSun,uSunTint;
varying vec3 bindPoint,restN,sceneN,sceneView;
varying vec4 pigment,faceMap,flankMap;
float sat(float v){return clamp(v,0.,1.);}
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float slGrain2(vec2 p){
 vec2 f=fract(p);p=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),mix(hash(p+vec2(0,1)),hash(p+1.),f.x),f.y);
}
float box(vec2 p,vec2 b,float r){
 vec2 d=abs(p)-b+r;return min(max(d.x,d.y),0.)+length(max(vec2(0.),d))-r;
}
float cut(float d){return 1.-smoothstep(-.37,.37,d);}
float bar(vec2 p, vec2 a, vec2 b,float r){
 vec2 q=p-a,w=b-a;return length(q-w*sat(dot(w,q)/dot(w,w)))-r;
}
float zero(vec2 p,float width,float height,float stroke){
 vec2 b=vec2(width,height)*.5;
 return max(box(p,b,width*.25),-box(p,b-stroke,width*.085));
}
float seven(vec2 p,float t){
 return min(box(p-vec2(0.,-4.),vec2(3.1,1.02),.24),max(bar(p,vec2(2.15,-3.36),vec2(-1.15,5.1),t),p.y-5.));
}
float ig(vec2 p,bool guard){
 // DIN-inspired stamped lettering in mechanical units
 float d=box(p+vec2(15.35,0),vec2(.95,5),.12);
 vec2 q=p+vec2(9.17,0);
 d=min(d,max(zero(q,7.05,10.,1.91),-box(q-vec2(3.15,-1.76),vec2(1.71,1.35),.1)));
 d=min(d,box(q-vec2(1.5,.52),vec2(1.93,.83),.1));
 d=min(d,box(p+vec2(2.49,.22),vec2(1.97,.93),.08));d=min(d,zero(p-vec2(4.,0.),6.98,10.,1.91));
 q=p-vec2(12.63,0);return cut(min(d,guard?seven(q,1.):zero(q,6.98,10.,1.91)));
}
float sea(vec2 p,float width,float gap,float stroke){
 float f=p.y-1.47*sin(p.x*18.85/width+.7);
 return cut(max(abs(p.x)-width*.5,min(abs(abs(f)-gap),abs(f))-stroke*.5));
}
float pair(float d,float a,float b,float radius){return cut(min(abs(d-a),abs(d-b))-radius);}
vec2 honey(vec2 q){
 vec2 s=vec2(1.7320508,1.);
 vec2 a=mod(q,s)-s*.5,b=mod(q+s*.5,s)-s*.5,c=dot(a,a)<dot(b,b)?a:b;
 vec2 k=abs(c);
 return vec2(max(dot(k,vec2(.866025,.5)),k.y),hash(q-c));
}
float rustTrail(vec2 p,vec2 source,float dx,float h){
   vec2 t=p-source;
   return (1.-smoothstep(.0,2.5,abs(t.x-dx*t.y)))*smoothstep(-2.,1.,t.y)*(1.-smoothstep(0.,h,t.y));
}
varying vec3 localSight;
varying vec3 hullNormal;
float band(float c,float h,float b){return 1.-smoothstep(h,h+b,abs(c));}
float circleRing(float x,float a,float w){return 1.-smoothstep(0.,w,abs(x-a));}

// Reflections from a high roof, windows on the pier, and narrow strips on the opposite wall.
vec3 bwSky(vec3 r,float blur){
 float y=r.y,x=r.x,z=r.z;
 float upper=smoothstep(.02,.84,y),lower=smoothstep(.08,.68,-y);
 vec3 sky=mix(vec3(.015,.019,.028),vec3(.26,.325,.417),upper);
 sky+=vec3(.113,.092,.08)*lower;
 float lid=band(y-.74,.107,blur+.045)*band(x+.26,.36,blur+.015)*smoothstep(-.41,.43,z);
 float west=band(x+.783,.075,blur)*band(y-.27,.49,blur)*smoothstep(-.34,.4,z);
 float east=band(x-.67,.052,blur)*band(y-.23,.48,blur)*smoothstep(-.39,.31,z);
 float rail=band(y-.295,.014,.025+blur*.58)*smoothstep(.08,.51,z);
 float lintel=band(y-.498,.042,.04+blur)*smoothstep(.08,.69,-z);
 float port=band(y+.359,.077,.06+blur)*smoothstep(.31,.76,x);
 sky+=vec3(1.,.849,.696)*(lid*2.06+port*.916);
 sky+=vec3(.776,.873,1.)*(west*1.737+east*1.41+lintel*2.62+rail*.64);
 return sky;
}
float boltHalo,boltSeat,splitLine,scar;
vec3 dock(vec3 sw,float seam,float stud,float trail){
 boltHalo=1.-smoothstep(1.45,4.8,stud);
 boltSeat=1.-smoothstep(1.34,2.09,stud);
 splitLine=1.-smoothstep(-.12,1.23,seam);
 scar=sat(.6*trail+.263*boltHalo+.095*splitLine);
 sw=mix(sw,vec3(.287,.156,.081),scar*.69);
 sw=mix(sw,vec3(.073,.078,.088),.56*splitLine);
 sw=mix(sw,vec3(.15,.125,.119),boltSeat);
 sw=mix(sw,vec3(.526,.469,.387),cut(stud-1.16));
 return mix(sw,vec3(.119,.104,.094),cut(stud-.447));
}
vec3 bwFinish(vec3 sw,vec2 uv,float stamp,float stripe,float serial,float kind,vec3 n,vec3 v,vec3 micro,float footprint){
 float ao=clamp(flankMap.w,.01,1.);
 float edge=min(flankMap.x,min(flankMap.y,flankMap.z));
 bool plate=kind<2.||kind==9.||kind==10.;
 float metal=1.-smoothstep(.433,.699,sw.r);
 float rubber=kind==12.?1.:0.;
 float polish=kind==11.?1.:0.;
 float brass=0.;
 if(kind==11.){sw=vec3(.435,.449,.463);metal=1.;}
 if(kind==12.){sw=vec3(.118,.124,.132);metal=.019;}
 if(kind==13.){sw=vec3(.211,.217,.235);metal=.928;}
 if(kind==14.){sw=vec3(.845,.811,.747);metal=.017;}
 if(kind==15.){sw=vec3(.73,.465,.175);metal=.91;brass=1.;}
 if(kind==16.){sw=vec3(.953,.351,.061);metal=.04;}
 if(kind==17.){sw=vec3(.151,.185,.239);metal=.084;}
 if(plate){
   bool blue=sw.b>sw.r+.021&&sw.r>.161;
   if(blue){sw=mix(sw,vec3(.163,.219,.278),.77);metal=.105;}
   if(sw.r>.59&&sw.b>.452){sw=mix(sw,sw*vec3(1.047,1.05,1.079),.83);metal=.034;}
   if(sw.r>.58&&sw.g<.317){metal=.057;sw*=vec3(.974,.863,.802);}
   if(sw.r>.477&&sw.b<.32&&sw.g>.31){metal=.79;brass=.92;}
   if(sw.r<.13)sw*=.665;
 }
 if(uCoarse>.5){
   sw=mix(sw,vec3(.926,.849,.777),stamp);
   sw=mix(sw,vec3(.96,.361,.049),stripe);
   sw=mix(sw,vec3(.092,.114,.152),serial);
   float k=max(0.,dot(n,vec3(-.495,.714,.492)));
   return sw*sw*(.454+.781*k+.145*n.y)*(.107+.893*ao)+vec3(.061,.078,.103)*pow(1.-sat(dot(n,v)),3.)*ao;
 }
 float broad=slGrain2(uv*.037+14.7);
 float corrosion=slGrain2(uv*.355+27.6);
 float grain=slGrain2(uv*1.62+9.);
 float nick=hash(floor(uv*2.265));
 float scale=1.-smoothstep(.57,3.81,footprint);
 float splinter=slGrain2(uv*vec2(.77,.052)+2.81);
 float abrasion=kind==11.?.014:kind==15.?.16:kind==12.?.011:kind==13.?.263:.93;
 float exposure=(1.-smoothstep(.31,3.21,edge))*abrasion;
 float well=1.-smoothstep(.03,.88,ao);
 float abraded=sat(.8*exposure+.43*boltHalo+.3*splitLine);
 float hit=smoothstep(.604,.839,.45*corrosion+.35*broad+.20*grain+.176*abraded);
 float knocked=smoothstep(.675,.89,.396*grain+.388*corrosion+.216*nick+.181*abraded);
 float chip=sat(hit*.56+knocked*.81)*sat(.021+1.89*abraded+.214*well)*min(1.,1.9*abrasion);
 float rake=slGrain2(uv*vec2(.84,.099)+vec2(.04,-.141)*uv.x+61.);
 float dent=smoothstep(.73,.89,rake*.68+grain*.32+abraded*.197)*scale*abrasion;
 chip=sat(chip+.36*dent);
 float stroke=smoothstep(.79,.92,splinter*.77+grain*.23)*scale;
 float print=sat(max(stamp,max(stripe,serial)));
 float lettering=1.-.38*smoothstep(.724,.872,corrosion*.57+grain*.43);
 sw=mix(sw,vec3(.941,.869,.782),stamp*lettering);
 sw=mix(sw,vec3(.96,.35,.057),stripe*lettering);
 sw=mix(sw,vec3(.092,.114,.152),serial*lettering);
 metal=mix(metal,.067,print);
 float oxide=chip*(1.-rubber)*(.87-.28*metal);
 float luster=(.58*exposure+.42*chip)*smoothstep(.56,.795,.59*corrosion+.41*grain+.14*exposure);
 sw*=1.+(.082*(broad-.5)+.057*(corrosion-.5)+.085*scale*(grain-.5)+.039*scale*(nick-.5))*(1.-.65*rubber);
 sw=mix(sw,vec3(.314,.172,.088),min(.893,oxide+.088*well*splinter+.123*stroke*abrasion));
 sw=mix(sw,vec3(.639,.56,.473),luster*(.624-.50*rubber));
 sw=mix(sw,vec3(.346,.255,.192),.21*well*well);
 metal=sat(metal+.62*luster+.24*chip);
 float edgeLight=(1.-smoothstep(.075,.94,edge))*abrasion;
 
 float brush=slGrain2(vec2(uv.x*.05,uv.y*2.4));
 sw*=1.+polish*.292*(brush-.5)*scale;
 float rough=mix(.362,.265,metal)+.41*rubber-.143*polish+.063*(corrosion-.5)+.127*chip-.082*edgeLight;
 rough=clamp(rough-uWet*(1.-uInspect)*.109,.098,.893);
 vec3 nn=normalize(mix(n,micro,edgeLight*(.64-.28*rubber)));
 vec3 r=reflect(-v,nn);
 float facing=clamp(dot(nn,v),0.,1.);
 float fres=pow(1.-facing,4.5);
 vec3 key=normalize(vec3(-.51,.726,.534)),fill=normalize(vec3(.653,.39,.476));
 float l=dot(nn,key),a=sat(l),b=sat(dot(nn,fill));
 float spec=pow(sat(dot(nn,normalize(key+v))),mix(191.,16.,rough));
 float warm=pow(sat(dot(nn,normalize(vec3(.45,.75,-.62)+v))),mix(122.,26.,rough));
 vec3 color=pow(max(sw,vec3(.001)),vec3(2.22));
 vec3 diffuse=vec3(.239,.256,.279)+.155*nn.y+vec3(.944,.897,.853)*a+vec3(.221,.248,.296)*b;
 vec3 rimTint=vec3(.82,.908,1.);
 vec3 env=bwSky(r,.013+rough*rough*.58);
 vec3 F=mix(vec3(.031),color*.721+vec3(.034),metal);
 F=mix(F,vec3(.624),fres*.49);
 float finish=sat(1.-rough*.914);
 vec3 c=color*diffuse*(1.-.423*metal);
 c+=F*env*finish*(.73+metal*.525+polish*.41);
 c+=(.029+.39*metal+.143*polish)*spec*vec3(1.,.873,.794)*(.73+.54*grain);
 c+=rimTint*(.041+.144*metal)*warm;
 c+=rimTint*fres*(.069+.087*metal)*(.42+.58*max(0.,n.y+.21));
 c+=vec3(.083,.05,.02)*max(0.,-nn.y)*max(0.,nn.x+.28)*(.45+.55*metal);
 c+=vec3(.138,.115,.084)*edgeLight*(.17+.83*a)*(.41+.58*corrosion)*(1.-rubber*.74);
 c*=.043+.957*pow(ao,2.16);
 float strip=band(r.x+.546,.056,.07)*smoothstep(.25,.83,r.z)*smoothstep(-.57,-.34,r.y);
 float strip2=band(r.x-.485,.032,.135)*smoothstep(.28,.81,r.z);
 c+=vec3(.81,.89,1.)*ao*(.588*polish+.143*brass+.053*metal)*(.91*strip+.64*strip2)*(.75+.49*brush);
 c+=vec3(.148,.156,.164)*pow(1.-facing,3.)*ao*smoothstep(-.54,.82,nn.y);
 if(plate&&boltSeat>.0)c+=vec3(.037,.031,.028)*boltSeat;
 return max(c,vec3(0.))/(vec3(.83)+max(c,vec3(0.))*.328);
}

vec3 bwOptic(vec2 d,float r,vec3 n,vec3 v,float burst){
 float rr=length(d)/r,theta=atan(d.y,d.x+.00001);
 float focus=exp(-rr*6.);
 float lattice=pow(.5+.5*cos(theta*24.+.36*sin(rr*10.)+rr*2.8),22.);
 float shutters=.5+.5*cos(theta*22.+rr*2.8);
 float crossline=smoothstep(.74,.919,rr);
 float disk=1.-smoothstep(.61,.686,rr);
 float rings=circleRing(rr,.18,.019)+circleRing(rr,.366,.012)+circleRing(rr,.558,.014)+circleRing(rr,.673,.025);
 float filaments=pow(.5+.5*cos(theta*56.),8.)*smoothstep(.05,.138,rr);
 float iris=.054+.31*pow(1.-sat(rr),1.5)+.274*lattice+.052*filaments;
 vec3 lens=vec3(1.,.004,.00051)*(.012+disk*iris+disk*1.07*rings+.048*shutters);
 lens+=vec3(1.032,.012,.001)*(.369*circleRing(rr,.782,.029)+.25*circleRing(rr,.945,.019));
 lens*=.69+.31*step(.065,fract(theta*4.46+.48))*smoothstep(.605,.728,rr)+.29*disk;
 lens+=vec3(1.,.025,.001)*focus*1.97;
 lens+=vec3(1.,.17,.008)*exp(-rr*19.)*1.46+vec3(1.,.54,.132)*circleRing(rr,.0,.049);
 lens+=vec3(.121,.002,.0003)*shutters*crossline;
 float blade=smoothstep(.041,.13,fract(theta*3.501409+.048*rr));
 lens*=mix(1.,(.18+.731*shutters)*blade,smoothstep(.65,.697,rr));
 lens+=vec3(.103,.013,.009)*blade*circleRing(rr,.834,.103);
 lens+=vec3(.81,.014,.0003)*circleRing(rr,.697,.013);
 lens+=vec3(1.,.072,.001)*circleRing(rr,.085,.023);
 lens*=1.-.77*circleRing(rr,.262,.061);
 lens*=1.-.51*circleRing(rr,.594,.046);
 vec3 coat=normalize(n+vec3(d.x,-d.y,0.)*.0097);
 vec3 sheen=bwSky(reflect(-v,coat),.026);
 lens+=sheen*(.011+.019*rr)*vec3(1.,.213,.144);
 return lens*(1.+.22*burst);
}
vec3 bwAmber(vec3 p,vec3 v,float t){
 // A refracted inner shell and a polished outer cap, with the rods and gaskets drawn by geometry.
 vec3 o=(p-vec3(0.,141.,-10.))/vec3(99.,88.,99.);
 vec3 local=normalize(localSight)*vec3(1.,-1.,1.);
 vec3 shell=normalize(o),world=normalize(hullNormal);
 vec3 refr=refract(-local,shell,.67);
 vec3 inner=normalize(o+refr*.115);
 float latitude=asin(clamp(-inner.y,-.999,.999)),theta=atan(inner.x,inner.z+.000001);
 vec2 q=vec2(99.*theta,latitude*91.);
 float side=clamp(dot(world,v),0.,1.);
 float fres=pow(1.-side,3.);
 vec2 h=honey(q/10.03);
 float wire=smoothstep(.423,.491,h.x);
 float tile=h.y;
 float m=.64+.21*sin(theta*7.6+.036*q.y)+.09*sin(t*2.4);
 float plum=slGrain2(q*.048+.035*t);
 float core=exp(-.000255*dot(vec2(sin(theta)*89.,q.y-22.),vec2(sin(theta)*89.,q.y-22.)));
 float edge=exp(-.18*abs(p.y-135.));
 float shade=1.-.52*smoothstep(.82,.997,abs(sin(4.*atan(p.x,p.z+10.0001))));
 float veins=slGrain2(q*.112-.057*t);
 float caustics=slGrain2(q*.26+7.);
 float temp=-.276+.343*tile+.387*plum+.578*core+.313*edge+.25*wire+.276*veins+.114*caustics;
 temp*=shade*(.72+.28*m);
 vec3 c=vec3(.085,.022,.00071)+vec3(1.38,.344,.001)*max(.0,temp)*max(.0,temp)*2.16;
 c+=vec3(.872,.351,.012)*smoothstep(.664,1.232,temp)+vec3(1.,.428,.004)*wire*(temp*.441+.061);
 c*=1.-.36*circleRing(h.x,.398,.071);
 c*=1.-.48*smoothstep(40.,81.,q.y);
 c*=.538+.462*side;
 vec3 ray=reflect(-v,world);
 vec3 roof=bwSky(ray,.055);
 float wash=pow(sat(dot(ray,normalize(vec3(-.552,.656,.62)))),49.);
 c=mix(c,vec3(.123,.046,.017),.52*fres);
 c+=roof*(.029+.259*fres)*vec3(1.,.853,.363);
 float window=band(ray.x-.584,.107,.026)*band(ray.y-.453,.076,.034)*smoothstep(.01,.34,ray.z);
 float window2=band(ray.x+.74,.036,.056)*band(ray.y-.22,.316,.044)*smoothstep(.065,.29,ray.z);
 c+=vec3(1.,.812,.536)*(.246*window+.246*window2);
 c+=vec3(.728,.43,.13)*pow(sat(dot(ray,normalize(vec3(.43,.28,.58)))),144.);
 c+=vec3(.655,.526,.469)*wash;
 float gallery=smoothstep(.52,.69,ray.y)*(1.-smoothstep(.953,.996,ray.y));
 float rightBay=band(ray.x-.194,.17,.092)*band(ray.y-.86,.074,.036);
 float leftBay=band(ray.x+.863,.063,.086)*band(ray.y-.414,.302,.146);
 float patches=pow(sat(dot(ray,normalize(vec3(-.917,.256,.24)))),53.);
 float clearcoat=smoothstep(.55,.86,ray.y)*band(ray.x+.18,.21,.02);
 c+=vec3(.964,.841,.683)*(rightBay*.486+leftBay*.36+patches*.537+.227*clearcoat)*(.4+.6*smoothstep(-.51,.16,ray.z));
 c+=vec3(.95,.77,.581)*(.19*gallery*band(ray.z+.418,.032,.03)+.062*circleRing(ray.y,.153,.035));
 return c*(.974+.048*slGrain2(q*.441));
}

// In the field use daylight and rain from this level. In the hangar preserve the reference finish.
vec3 slFieldSurface(vec3 c,vec3 n,vec3 v,float live){
  if(uInspect>.5)return c;
  float wet=clamp(uWet,0.,1.);
  float sun=max(dot(n,uSun),0.);
  float sky=clamp(.55+.43*dot(uSunTint,vec3(.37,.49,.14)),.41,1.);
  vec3 tint=(vec3(.745,.819,.939)+n.y*.128)*sky+sun*uSunTint*.68;
  float edge=pow(1.-clamp(dot(n,v),0.,1.),4.);
  float s=pow(max(0.,dot(n,normalize(v+uSun))),59.);
  vec3 hi=vec3(.56,.67,.79)*(.012+.047*wet)*edge+uSunTint*s*(.033+.228*wet);
  return c*tint+hi*live;
}
void main(){
 vec3 p=bindPoint,n=normalize(sceneN),v=normalize(sceneView),rn=normalize(restN),sw=pigment.rgb;
 float x=p.x,y=p.y,z=p.z,ax=abs(x),kind=floor(pigment.w+.5);
 vec2 uv=abs(rn.z)>.59?p.xy:(abs(rn.y)>.67?p.xz:p.zy);
 float stamp=0.,stripe=0.,serial=0.;
 float edge=min(flankMap.x,min(flankMap.y,flankMap.z));
 vec2 d=vec2(dFdx(edge),dFdy(edge));
 vec3 dx=dFdx(sceneView),dy=dFdy(sceneView);
 vec3 dd=dx*d.x+dy*d.y;
 vec3 facet=normalize(n+dd*inversesqrt(max(.000000000001,dot(dd,dd)))*.599);
 vec3 extent=fwidth(p);
 float fp=max(extent.x,max(extent.y,extent.z));
 vec3 outC;
 boltHalo=0.;boltSeat=0.;splitLine=0.;scar=0.;
`;
