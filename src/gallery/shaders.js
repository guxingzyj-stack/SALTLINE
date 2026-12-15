const lineup=[
 ['PAC-9','步枪','夜航','09',model09,1.00],
 ['PAC-4','手枪','短鳍','04',model04,.325],
 ['BR-12','霰弹枪','破门','12',model12,.965],
 ['SR-40','磁轨枪','极光','40',model40,1.31],
 ['MG-86','轻机枪','风暴','86',model86,1.175]
];
const PI=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const vMain=`
attribute vec3 tint;
attribute vec2 deco;
uniform mat4 lightVP;
uniform mat3 lightNV;
varying vec3 lightPos,lightN;
varying vec2 jewel;
attribute vec3 finish;
varying vec3 surface,base,n,l,p,camP;
void main(){
 vec4 c=modelViewMatrix*vec4(position,1.);
 lightPos=(lightVP*modelMatrix*vec4(position,1.)).xyz*.5+.5;
 lightN=lightNV*mat3(modelMatrix)*normal;
 jewel=deco;surface=finish;base=tint;p=position;l=normal;n=normalMatrix*normal;camP=c.xyz;
 gl_Position=projectionMatrix*c;
}`;
const fMain=`
varying vec3 surface,base,n,l,p,camP;
uniform float theme,skin;
uniform bool classicFinish;
float h(vec3 p){
 p=fract(p*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);
}
float noise(vec3 p){
 vec3 a=floor(p);vec3 f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(a),h(a+vec3(1,0,0)),f.x),mix(h(a+vec3(0,1,0)),h(a+vec3(1,1,0)),f.x),f.y),
 mix(mix(h(a+vec3(0,0,1)),h(a+vec3(1,0,1)),f.x),mix(h(a+vec3(0,1,1)),h(a+vec3(1,1,1)),f.x),f.y),f.z);
}
float sat(float x){return clamp(x,0.,1.);}
float softbox(vec3 R,vec3 L, float strength,float cut){
 float v=1.-sat(dot(R,normalize(L)));return strength*exp(-cut*v);
}
uniform float viewScale;
varying vec3 lightPos,lightN;
uniform float softRange;
uniform sampler2D depthKey;
float falloff(){
 if(softRange<=0. || any(lessThan(lightPos.xy,vec2(.01)))||any(greaterThan(lightPos.xy,vec2(.99))))return 1.;
 vec3 L=normalize(lightN);
 if(L.z<.006)return .94;
 float bias=.54*softRange/1536./240.;
 vec2 slope=L.xy/max(L.z,.17)*softRange/240.;
 // The small penumbra scales with projected blocker distance.
 float occ=0.,z0=lightPos.z;
 float a=classicFinish?fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))*6.283:dot(p,vec3(.537,.876,.314));
 vec2 stepper=vec2(cos(a),sin(a));
 float w=.0;
 for(int i=0;i<12;i++){
   float r=(float(i)+.25)/12.;
   vec2 delta=stepper*r*r*(classicFinish?clamp(1.45/softRange,.009,.03):clamp(.94/softRange,.007,.024));
   float z=texture2D(depthKey,lightPos.xy+delta).r;
   float dz=z0-z+dot(slope,delta);
   float b=bias*(.56+.86/max(.1,L.z));
   float threshold=b+length(delta)*softRange*.9/240.;
   float strength=smoothstep(threshold,threshold*1.46+b,dz);
   occ+=strength*(1.-smoothstep(.063,.15,abs(z0-z)))*(1.-.52*r);
   w+=1.-.52*r;
   stepper=mat2(-.73737,.67549,-.67549,-.73737)*stepper;
 }
 return 1.-(classicFinish?.45:.52)*occ/w;
}
varying vec2 jewel;
float pow2(float x){return x*x;}
float band(float x,float w){return exp(-pow2(x/w));}
float bell(float x){return exp(-x*x);}
vec3 studio(vec3 r,vec3 cold,vec3 warm,float rough,float a){
 float d=.026+.42*rough*rough;
 vec3 lobes=vec3(.015,.02,.031);
 lobes+=cold*(.36+.2*a)*band(r.y-.68-.16*r.x,d+.17)*smoothstep(-.84,.22,r.z);
 lobes+=cold*(.52-.09*a)*band(r.y-.72-.16*r.x,d+.015)*smoothstep(-.71,.06,r.z);
 lobes+=cold*band(r.x+.68-.09*r.y,.076+d)*smoothstep(-.66,.14,r.y)*.79;
 lobes+=warm*band(r.x-.86+.11*r.y,.132+d)*smoothstep(-.88,.02,r.y)*.5;
 lobes+=warm*band(r.x-.82+.11*r.y,.018+d)*smoothstep(-.9,.14,r.y)*.5;
 lobes+=cold*band(r.z+.87-.036*r.y,.089+d)*.59;
 lobes+=warm*band(r.y+.68-.08*r.x,.062+d)*.28;
 lobes+=vec3(1.,1.,.99)*softbox(r,vec3(-.23,.45,.89),.47,12.);
 lobes+=cold*softbox(r,vec3(.58,.24,.79),.37,22.);
 lobes+=warm*softbox(r,vec3(.72,.42,-.6),.86,8.);
 lobes+=cold*softbox(r,vec3(-.8,.29,-.5),.6,14.);
 return lobes;
}
void main(){
 vec3 N=normalize(n),V=normalize(vec3(-camP.xy*.0049,1.));
 float rough=surface.x;int style=int(surface.y+.2);float edge=surface.z;
 int dawn=style-100;
 if(dawn>=0){style=dawn==0?7:dawn==11?5:dawn==12?2:dawn==13||dawn==14?3:dawn==15||dawn==16||dawn==20?4:0;edge=0.;}
 int frostFinish=style;
 if(style>=70 && style<=76) style=style==72?2:style>=74?4:0;
 vec3 color=base;
 if(skin>.5&&style!=3&&style!=4&&style!=7){
   float lightness=dot(color,vec3(.28,.55,.17));
   float accent=smoothstep(.21,.55,lightness);
   vec3 tint=skin>2.5?vec3(.96,.50,.28):skin>1.5?vec3(.26,.38,.50):vec3(.55,.62,.43);
   color=mix(color*(.89+.3*tint),tint*(.48+.63*lightness),accent*.94);
 }
 vec3 loc=abs(l);
 vec2 uv=loc.z>max(loc.x,loc.y)?p.xy:(loc.y>loc.x?p.xz:p.zy);
 uv/=viewScale;
 vec2 w=vec2(uv.x+uv.y,uv.y-uv.x);
 float footprint=length(fwidth(uv));
 float zoom=1.-smoothstep(.026,.158,footprint);
 vec3 pos=p/viewScale;
 float grit=h(floor(pos*48.))-.5;
 float fleck=h(floor(pos*17.))-.5;
 float clouds=noise(pos*1.08);
 float bands=noise(vec3(uv.x*.54,uv.y*41.,pos.z*1.41))-.5;
 float brushed=(bands*.11+grit*.108+fleck*.075)*(.23+.59*zoom);
 float grain=(noise(pos*11.5)-.5)*.5+fleck*.25;
 float patternLight=0.;
 float patternBump=0.;
 if(style==2){
   float braid=frostFinish==72?6.2:3.6;
   vec2 a=mat2(.946,-.325,.325,.946)*w*braid;
   vec2 f=fract(a),c=floor(a);
   float phase=mod(c.x-c.y,4.);
   float dir=step(2.,phase);
   float u=mix(f.x,f.y,dir),v=mix(f.y,f.x,dir);
   float crimp=.5*(v+mix(mod(-phase+1.,2.),mod(phase,2.),dir));
   float strand=sin(3.14159*u),bend=max(.0,sin(3.14159*crimp));
   float fade=1.-smoothstep(.24,.99,footprint*braid);
   float fiber=sin(25.1327*u+.26*sin(6.28*v))*(1.-smoothstep(.045,.21,footprint*braid));
   float twill=.56+.33*strand+.13*bend+.088*fiber+.31*(dir-.5);
   color*=mix(1.,twill,fade);
   patternLight=(dir-.36)*.067*fade*(.25+.75*bend);
   patternBump=cos(3.14159*u)*.025*fade;
   rough=.425;
   if(frostFinish==72){patternLight*=.51;patternBump*=.53;color*=1.025;}
 }else if(style==5||style==6){
   vec2 a=style==5?w*3.98:uv*vec2(4.45,5.26);
   a.x+=step(5.5,float(style))*.5*mod(floor(a.y),2.);
   vec2 d=fract(a)-.5;
   float fade=1.-smoothstep(.075,.22,footprint);
   float d0=style==5?max(abs(d.x),abs(d.y)):length(d);
   color*=mix(1.,style==5?1.17-.62*smoothstep(.22,.49,d0):.26+smoothstep(.205,.4,d0),fade);
   patternBump=(d.x+.9*d.y)*.1*fade;
 }else if(style==1){
   color*=1.+grain*.28*zoom;patternBump=grain*.1*zoom;
 }
 float front=sat(dot(N,V)),fres=pow(1.-front,3.);
 vec3 R=reflect(-V,N);
 float wave=sin(pos.x*.126+pos.y*.14);
 R=normalize(R+vec3(.021*wave+patternBump,.02*sin(pos.y*.42+pos.x*.07)-.57*patternBump,.0));
 vec3 cold=vec3(.66,.82,1.),warm=vec3(1.,.8,.59),key=vec3(1.,.995,.958);
 if(theme>.5&&theme<1.5){warm=vec3(1.,1.,.94);cold=vec3(.92,.97,1.);key=vec3(1.);}
 if(theme>1.5){cold=vec3(.39,.73,1.);warm=vec3(1.,.52,.22);key=vec3(1.04,.864,.69);}
 float top=sat(N.y*.58+.56);
 float back=max(.0,dot(N,normalize(vec3(-.5,.5,-.48))));
 float dif=sat(dot(N,normalize(vec3(-.45,.94,.64))));
 float kick=sat(dot(N,normalize(vec3(1.,.43,.24))));
 float bounce=sat(dot(N,normalize(vec3(-.1,-.65,.37))));
 vec3 light=mix(vec3(.23,.225,.226),cold*.46,top)+key*dif*.79+cold*kick*.43+warm*bounce*.17+cold*back*.27;
 float satin=pow(1.-rough,1.93);
 vec3 spec=studio(R,cold,warm,rough,clouds);
 float patina=.933+.067*wave+.08*(clouds-.5)+brushed;
 float polish=mix(.78,1.,smoothstep(.21,.67,clouds));
 vec3 c=color*light*patina+spec*(satin*.375+.25*fres+.018)*(1.+brushed*1.44);
 c+=cold*patternLight;
 c+=mix(cold,warm,step(.06,R.x))*fres*.11;
 c+=edge*(.048+.065*clouds+.05*grain)*polish*(.38+dif+.34*top);
 c+=edge*spec*(classicFinish?.063:.075);
 if(!classicFinish && frostFinish<70 && style!=3 && style!=4){
   float flank=band(R.x+.63-.25*R.y,.08+.18*rough);
   float strip=band(R.y-.36+.18*R.x,.068+.15*rough);
   c+=cold*(.07*flank+.059*strip)*(.17+1.65*satin)*(.64+.36*polish);
   c+=edge*(cold*.045*top+warm*.026*bounce)*(.47+polish*.53);
 }
 c+=vec3(.87,.94,1.)*grain*(style==1?.052:.023)*(.32+.68*zoom);
 float shadow=falloff();
 c*=shadow;
 if(style==3)c=color*(.94+grit*.033)+.084;
 if(frostFinish>=70 && frostFinish<=73){
   float m=frostFinish==70?1.:.32;
   float grainLine=sin(uv.y*277.+clouds*1.93)*(.5+.5*bands);
   float glint=band(R.y-.32+.23*R.x,.085+.14*rough);
   c+=mix(vec3(.123,.103,.086),vec3(.088,.129,.158),.29)*glint*m;
   c+=m*vec3(.87,.82,.76)*(.04*grainLine*zoom+.012*fleck);
   c+=edge*(.067+.067*dif)*m;
   c*=mix(.958,1.032,clouds)*vec3(1.015,1.,.98);
 }
 if(style==4 && frostFinish>=74){
   vec2 t=jewel;
   float rad=length(t),shade=1.-smoothstep(.58,1.14,rad);
   bool ruby=frostFinish==76;
   vec3 coldTint=ruby?vec3(.69,.072,.272):vec3(.021,.521,.524);
   vec3 hotTint=ruby?vec3(.25,.69,.73):vec3(.74,.28,.54);
   vec2 sl=t-vec2(.26,-.077)-R.xy*.353;
   float halo=band(length(sl)-.733,.245),sweep=t.x*.63+t.y*.22-R.y*.6+R.x*.51;
   vec3 baseCoat=vec3(.019,.035,.052)+.095*fres;
   vec3 tint=coldTint*(.28+.53*halo+.27*t.y)+hotTint*(.17*band(sweep+.39,.225));
   tint+=vec3(.204,.245,.244)*band(sweep-.19,.273);
   tint+=vec3(.31,.396,.419)*band(sweep-.31,.016)*.86;
   tint+=hotTint*.37*band(length(t+vec2(.674,-.181))-.958,.083);
   c=baseCoat+shade*(tint*(.76+.19*R.y)+.32*hotTint*band(sweep+.442,.058));
   c+=coldTint*(.38*band(rad-.906,.025)+.098*band(rad-.955,.013));
   if(frostFinish==75){
     vec2 lattice=vec2(1.,1.73205),q=t*4.98;
     vec2 j=mod(q,lattice)-.5*lattice, k=mod(q+.5*lattice,lattice)-.5*lattice;
     vec2 st=abs(dot(j,j)<dot(k,k)?j:k);
     float wall=max(st.x,dot(st,vec2(.5,.866025)));
     float aa=min(.042,max(.009,.46*fwidth(wall)));
     float mask=smoothstep(.449-aa,.449+aa,wall);
     c=mix(mix(c*.41,vec3(.033,.065,.076),.26),vec3(.073,.087,.094)+.136*st.y+.07*shade,mask);
   }
 }else if(style==4){
   vec2 j=jewel;
   float r=length(j),s=R.x*.53+R.y*.57+.29*j.y-.154*j.x;
   vec3 baseGlass=vec3(.017,.045,.077)+vec3(.026,.115,.134)*sat(.8-.6*j.y+.3*R.y);
   vec3 sky=mix(vec3(.037,.153,.24),vec3(.216,.405,.527),sat(R.y*.6+j.y*.43+.45));
   c=mix(baseGlass,sky,.29+.45*fres);
   c+=vec3(.047,.12,.22)*smoothstep(.025,.052,s);
   c+=vec3(.344,.53,.74)*band(s-.204,.119)*.58;
   c+=vec3(.60,.85,.85)*band(s-.309,.015)*.34;
   c+=vec3(.73,.28,.094)*band(s+.47,.088)*.49;
   c+=vec3(.006,.15,.21)*band(s+.28,.015)*.43;
   c+=vec3(.023,.081,.097)*band(r-.86,.07);
   c=(c+.12*fres)*(1.-.53*smoothstep(.68,1.23,r));
 }
 if(style==7)c=color*.92;
 if(style==8)c=color*(.79+.23*dif)*shadow;
 if((dawn==15||dawn==20)&&surface.z<-.5){
   vec2 q=jewel;
   float r=length(q);
   float rim=1.-smoothstep(.76,1.13,r);
   float curve=R.x*.52+R.y*.81-.55*q.y-.27*q.x+.094*q.x*q.x;
   float flash=band(curve-.18,.26)*.38+band(curve-.365,.025)*.74;
   float strip=band(curve+.41,.054)*.31;
   float ring=band(length(q-vec2(R.x*.34,R.y*.27))-.76,.087);
   vec3 baseTint=dawn==20?vec3(.36,.028,.133):vec3(.015,.252,.304);
   vec3 thin=dawn==20?vec3(.056,.27,.29):vec3(.23,.088,.218);
   c=vec3(.009,.025,.035)+(.45+.51*rim)*baseTint*(.78+.49*q.y+.49*R.y);
   c+=rim*(flash*vec3(.46,.63,.76)+.14*spec+strip*thin+ring*thin*.53);
   c+=baseTint*(.57*band(r-.924,.032)+.21*band(r-.793,.011));
   c+=vec3(.094,.16,.204)*fres+.012*grain;
 }else if(dawn>=0){
   float m=surface.z, d=rough*rough;
   float reach=smoothstep(.0,.94,jewel.x);
   vec3 tintW=mix(vec3(1.,.951,.888),warm,.27),tintC=mix(vec3(.84,.927,1.),cold,.32);
   float upper=band(R.y-.717-.128*R.x,.096+1.02*d)*smoothstep(-.7,.24,R.z);
   float cut=band(R.y-.835-.117*R.x,.039+.37*d)*smoothstep(-.88,.08,R.z);
   float west=band(R.x+.63+.107*R.y,.053+.74*d)*smoothstep(-.79,.1,R.y);
   float east=band(R.x-.759-.19*R.y,.091+d)*smoothstep(-.53,.08,R.z);
   float bottomBox=band(R.y+.682-.193*R.x,.054+.52*d);
   vec3 sheen=tintW*(.29*upper+.245*cut+.175*west+softbox(R,vec3(-.24,.38,1.),.053,10.))
             +tintC*(softbox(R,vec3(-.45,.881,-.215),.283,8.)+.238*east+.113*bottomBox);
   vec3 keyLight=mix(vec3(.386,.417,.456),vec3(.53,.563,.61),N.y*.5+.5);
   keyLight+=tintW*dif*.633+tintC*kick*.238+tintC*back*.31;
   c=color*keyLight*(.961+.044*fleck);
   c+=sheen*(.11+.97*m+.48*fres)*pow(1.08-rough,1.61);
   c+=tintC*(.113+.076*m)*fres;
   float bevel=band(R.y-.940+.071*R.x,.047+.068*rough);
   float wash=band(R.y-.478+.15*R.x,.073+.38*d)*smoothstep(-.42,.32,R.z);
   c+=m*tintW*(.133*bevel+.111*wash+softbox(R,vec3(.51,.52,.7),.06,12.));
   c*=.51+.49*reach;
   c=pow(max(c,vec3(.001)),vec3(1.075));
   if(dawn==8||dawn==7)c=c*.887+.034*tintW;
   c+=grain*(.012+.052*zoom)+brushed*m*.23+patternLight*tintC*.73;
   c*=mix(1.,shadow,.58);
   if(dawn==13)c=vec3(.36,.884,1.)+.203*front;
   if(dawn==14)c=color*1.17+sheen*.19;
   if(dawn==15)c=vec3(.025,.147,.171)+vec3(.049,.385,.416)*sat(.45+R.y*.5+.19*R.x)+vec3(.55,.72,.76)*band(R.y-.33+.45*R.x,.095)*.45+sheen*.86+tintC*fres*.25;
   if(dawn==20)c=color*(.35+.51*fres)+vec3(.17,.043,.21)*sat(.52+R.y*.41)+sheen*1.14+vec3(.61,.34,.37)*band(R.y-.32+.3*R.x,.099)*.53;
   if(dawn==16)c=color*.78+vec3(.002,.018,.026)+sheen*.23;
 }

 if(theme>.5&&theme<1.5)c=c*1.044+.022;
 if(theme>1.5)c*=mix(vec3(.63,.83,.93),vec3(1.16,.95,.72),smoothstep(-41.,42.,p.x));
 c=(c-.22)*1.06+.22;c=max(c,vec3(.011));
 c=min(c,vec3(.824))+max(c-.824,0.)/(1.+5.6*max(c-.824,0.));
 gl_FragColor=vec4(c,1.);
}
`;

// Reuse the approved art data for both the display room and the camera layer.
// Shorelight / six graphic studies in brushed silver, graphite and ice.
Object.assign(paintIndex,{
 rAl:[.675,.682,.694,.33,0],rSteel:[.472,.498,.534,.34,0],rPearl:[.79,.80,.813,.26,0],
 rDark:[.198,.213,.236,.30,0],rV:[.044,.048,.056,.69,7],
 rIce:[.222,.704,.756,.28,3],rDim:[.073,.248,.28,.27,0],rGold:[.88,.7,.402,.26,0]
});

