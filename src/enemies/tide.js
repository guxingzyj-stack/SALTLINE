function slTideWorks(T,n){
 const V=T.Vector3, PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,cache=new Map();
 const white=0xeee2cf,iv=0xc6b7a9,grey=0x978e87,night=0x323d4d,slate=0x495062,
       jet=0x151821,black=0x0b0c11,steel=0x736962,metal=0x423e41,silver=0xb3a99d,
       brass=0xb07638,gold=0xe3aa5e,rust=0xb4502b,red=0xe46125,orange=0xfa6917,yellow=0xffaf27,
       amber=[3.,1.02,.09],sun=[4.2,2.4,.51],aqua=[.21,2.5,3.8],alarm=[4,.18,.01];
 const clamp=(a,b,c)=>Math.min(c,Math.max(a,b)),lerp=(a,b,t)=>a+(b-a)*t;
 const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
 function group(on,name,x=0,y=0,z=0){
   const q=new T.Group();q.name=name;q.position.set(x,y,z);if(on)on.add(q);return q
 }
 const shader={
  vertexShader:`varying vec3 swatch,coatNormal,localPoint,toEye,sun,wakeWorld;
uniform vec3 daylight;
void main(){
 vec4 mv=modelViewMatrix*vec4(position,1.);
 coatNormal=normalize(normalMatrix*normal);
 wakeWorld=(modelMatrix*vec4(position,1.)).xyz;localPoint=position;swatch=color.rgb;sun=mat3(viewMatrix)*daylight;
 toEye=isOrthographic?vec3(0.,0.,1.):-mv.xyz;
 gl_Position=projectionMatrix*mv;
}
`,fragmentShader:`varying vec3 swatch,coatNormal,localPoint,toEye,sun,wakeWorld;
uniform vec3 status;
uniform vec4 wakeState,wakePit0,wakePit1,wakePit2;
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
float slSalt(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float slNoise(vec2 p){
 vec2 a=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(slSalt(a),slSalt(a+vec2(1.,0.)),f.x),mix(slSalt(a+vec2(0.,1.)),slSalt(a+1.),f.x),f.y);
}
// Weathering stays on each panel as the joints move. Fade tiny features before they flicker.
vec3 slEnamel(vec3 pigment,vec3 p,float metal,out float rough){
 vec2 q=vec2(p.x+.697*p.z-.21*p.y,p.y+.435*p.z+.16*p.x);
 vec2 fp=fwidth(q);
 float res=.66*min(fp.x,fp.y)+.34*max(fp.x,fp.y);
 float coarse=1.-smoothstep(.013,.032,res),fine=1.-smoothstep(.0026,.0083,res);
 rough=.57;
 if(coarse<=.001)return pigment*.915;
 float grain=slSalt(floor(q*394.));
 float bloom=slNoise(q*11.1+1.21);
 float seams=slNoise(q*vec2(112.,13.2)+3.08);
 float scale=slNoise(q*86.+1.91);
 float chip=smoothstep(.667,.815,.6*scale+.33*grain+.07*bloom);
 float rust=smoothstep(.68,.922,.68*seams+.32*bloom);
 float brightness=smoothstep(.07,.54,pigment.b);
 float textureFade=.43+.57*fine;
 rough=.34+.36*bloom+.13*seams+.14*chip;
 vec3 paint=pigment*(.915+.257*(bloom-.5)+(.266*(scale-.5)+.246*(grain-.5))*textureFade);
 paint=mix(paint,vec3(.20,.078,.023),rust*(.112+.136*brightness)*textureFade);
 paint=mix(paint,mix(vec3(.188,.096,.04),vec3(.074,.046,.029),brightness),chip*(.625-.172*metal)*textureFade);
 float nick=slSalt(floor(q*257.1+1.997));
 float chips=smoothstep(.801,.925,nick*.743+grain*.177+.08*scale)*textureFade;
 paint=mix(paint,mix(vec3(.156,.095,.047),vec3(.055,.035,.024),brightness),chips*(.672-.4*metal));
 float scratch=slSalt(floor(vec2(q.x+.274*q.y,q.y-.274*q.x)*vec2(34.,586.)));
 paint+=vec3(.159,.129,.102)*smoothstep(.90,.999,scratch)*smoothstep(.49,.84,scale)*fine;
 return mix(pigment*.915,paint,coarse);
}
void main(){
 vec3 n=normalize(coatNormal),v=normalize(toEye);
 vec3 key=normalize(mix(sun+vec3(-.25,.25,.25),vec3(-.45,.75,.47),status.z));
 vec3 soft=normalize(vec3(.64,.44,-.45));
 vec3 refl=reflect(-v,n);
 float a=clamp(dot(n,key),0.,1.),b=max(0.,dot(n,soft)),front=max(0.,dot(n,v));
 float rim=pow(1.-clamp(front,.0,1.),3.);
 float glint=pow(max(0.,dot(n,normalize(v+key))),55.);
 float warm=pow(max(0.,dot(n,normalize(v+soft))),35.);
 float streak=pow(max(0.,1.-abs(refl.y-.57)),23.);
 vec3 body=pow(clamp(swatch,.001,1.),vec3(2.03));
 float metal=1.-smoothstep(.2,.8,swatch.b);
 float rough;
 body=slEnamel(body,localPoint,metal,rough);
 float level=max(swatch.r,max(swatch.g,swatch.b));
 bool isLit=level>1.1;
 float lum=dot(swatch,vec3(.21,.68,.11));
 float rubber=1.-smoothstep(.103,.204,lum);
 float satin=(1.-smoothstep(.053,.192,abs(swatch.r-swatch.b)))*smoothstep(.20,.38,lum)*(1.-smoothstep(.65,.787,lum));
 float brass=smoothstep(.184,.351,swatch.r-swatch.b)*(1.-smoothstep(.228,.411,swatch.r-swatch.g));
 float steel=max(satin,brass*.77);
 float pane=pow(clamp(1.-abs(refl.x+.69),0.,1.),10.)*smoothstep(-.24,.18,refl.z);
 float strip=pow(clamp(1.-abs(refl.x-.615),0.,1.),19.)*smoothstep(-.36,.21,refl.z);
 float top=pow(clamp(1.-abs(refl.y-.659),0.,1.),9.)*smoothstep(-.47,.42,refl.z);
 float polish=(1.16-.433*rough)*(1.-.823*rubber);
 vec3 c=body*(vec3(.23,.258,.304)+.134*n.y+vec3(1.034,.927,.816)*a+vec3(.187,.239,.351)*b);
 c*=1.-.288*steel-.232*rubber;
 vec3 chroma=mix(vec3(.78,.874,.98),vec3(1.,.582,.216),brass);
 vec2 p=vec2(localPoint.y*306.,localPoint.x*39.);
 float lathe=.784+.384*slSalt(floor(p));
 c+=chroma*polish*(.073*streak+(.51*steel+.018)*(.76*pane+.69*strip+.355*top)*lathe+(.054+.313*steel)*glint);
 c+=vec3(.804,.877,1.)*((.034+.063*metal)*rim+.224*warm+.019*b*b);
 c+=vec3(.18,.074,.02)*max(0.,-n.x-.35)*max(0.,-n.y);
 c*=.784+.216*status.z;
 c=c/(.912+.37*c);
 if(isLit){
   float flicker=.922+.078*sin(wakeState.w*9.+localPoint.x*11.);
   c=pow(swatch/3.,vec3(1.69))*vec3(1.38,1.463,1.758)*status.x*(1.22+.46*status.z+status.y*.5)+.015;
   if(swatch.r>1.3)c.gb*=1.-vec2(.79,.58)*status.y;
   if(wakeState.x>.49){
      c=mix(c,vec3(1.182,.046,.004)*max(.0,status.x),.74*smoothstep(.485,.797,wakeState.x))*flicker;
   }
 }else{
   c=wakeChar(c,wakeWorld,localPoint);
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}
`
 };
 function build(key,display=false){
   const root=group(null,'Tide / '+key);
   const parts={},feet=[],joints=[],stages=[],zones=[];
   const mat=new T.ShaderMaterial({...shader,name:'Salt-worn ceramic / '+key,vertexColors:true,toneMapped:false,
    uniforms:{...wakeUniforms(T),metalType:{value:0},status:{value:new V(1,0,display?1:0)},daylight:{value:new V(.2,.8,.42)}}});
   const lit=mat.uniforms.status.value;
   function part(anchor,name,fn){
     const id=key+'-'+name;
     if(!cache.has(id)){
      const pp=[],cc=[],coarse=[];let detail=0,transform=null;
      function fine(cb){detail++;cb();detail--}
      function local(origin,rot,cb){
        let prev=transform, m=new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot,'YXZ'));
        m.setPosition(...origin);transform=prev?prev.clone().multiply(m):m;cb();transform=prev
      }
      const A=new V,B=new V,C=new V,D=new V,N=new V;
      const tint=c=>Array.isArray(c)?c:[((c>>>16)&255)/255,((c>>>8)&255)/255,(c&255)/255];
      function tri(a,b,c,co,inside){
        A.fromArray(a);B.fromArray(b);C.fromArray(c);
        N.subVectors(B,A).cross(D.subVectors(C,A));if(N.lengthSq()<1e-18)return;
        if(inside&&N.dot(D.fromArray(inside).sub(A))>0){const t=B.clone();B.copy(C);C.copy(t)}
        let s=pp.length/3;if(!detail||Array.isArray(co))coarse.push(s,s+1,s+2);
        if(transform){A.applyMatrix4(transform);B.applyMatrix4(transform);C.applyMatrix4(transform)}
        pp.push(A.x,A.y,A.z,B.x,B.y,B.z,C.x,C.y,C.z);
        const rgb=tint(co);cc.push(...rgb,...rgb,...rgb)
      }
      const mid=a=>a.reduce((b,c)=>[b[0]+c[0]/a.length,b[1]+c[1]/a.length,b[2]+c[2]/a.length],[0,0,0]);
      function hull(rows,c,ends=true){
        const ins=mid(rows.flat()),len=rows[0].length;
        for(let i=0;i<rows.length;i++){
          let a=rows[i],b=rows[i+1],q=mid(a);
          if(ends&&(!i||!b))for(let k=0;k<len;k++)tri(a[k],a[(k+1)%len],q,c,ins);
          if(!b)break;
          let l=mid([q,mid(b)]);
          for(let k=0;k<len;k++){
           let j=(k+1)%len;
           tri(a[k],b[k],b[j],c,l);tri(a[k],b[j],a[j],c,l)
          }
        }
      }
      function ring8(x,y,z,w,d,b=.17){
        let r=w*.5,h=d*.5,j=Math.min(r,h)*b;
        return [[-r+j,-h],[r-j,-h],[r,-h+j],[r,h-j],[r-j,h],[-r+j,h],[-r,h-j],[-r,-h+j]].map(([u,v])=>[x+u,y,z+v])
      }
      function armor(c,rows){hull(rows.map(q=>ring8(...q)),c)}
      function box(c,x,y,z,w,h,d,v=.16){
        if(Math.max(w,h,d)<.078&&!detail)return fine(()=>box(c,x,y,z,w,h,d,v));
        const u=Math.min(w,h,d)*Math.min(.36,v*.55);
        armor(c,[[x,y-h*.5,z,w-u*2,d-u*2,v],[x,y-h*.5+u,z,w,d,v],[x,y+h*.5-u,z,w,d,v],[x,y+h*.5,z,w-u*2,d-u*2,v]])
      }
      // A plate is a closed two-face extrusion. XY faces along Z, ZY along X, XZ along Y.
      function plate(c,loop,off,d,axis='z',b=.017){
        if(d<.006&&!detail)return fine(()=>plate(c,loop,off,d,axis,b));
        let x=0,y=0;for(let p of loop){x+=p[0]/loop.length;y+=p[1]/loop.length}
        const row=(t,k)=>loop.map(([a,h])=>{
          a=lerp(a,x,k);h=lerp(h,y,k);
          return axis==='z'?[a,h,t]:axis==='x'?[t,h,a]:[a,t,h]
        });
        let bevel=Math.min(.008,d*.32);hull(!b?[row(off-d/2,0),row(off+d/2,0)]:[row(off-d/2,b),row(off-d/2+bevel,0),row(off+d/2-bevel,0),row(off+d/2,b)],c)
      }
      function rod(c,a,b,r,r2=r,s=10,cap=true){
        if(Math.max(r,r2)<.016&&!detail)return fine(()=>rod(c,a,b,r,r2,s,cap));
        const u=new V().fromArray(a),v=new V().fromArray(b);
        const N=v.clone().sub(u).normalize();
        if(N.lengthSq()<.001)return;
        let X=new V().crossVectors(N,Math.abs(N.x)<.8?new V(1,0,0):new V(0,0,1)).normalize(),Y=N.clone().cross(X);
        function row(o,w){let q=[];for(let i=0;i<s;i++){
          let k=TAU*i/s;q.push(o.clone().addScaledVector(X,cos(k)*w).addScaledVector(Y,sin(k)*w).toArray())
        }return q}
        hull([row(u,r),row(v,r2)],c,cap)
      }
      function disk(c,x,y,z,r,d,ax='z',s=12,rr=r){
        if(r<.032&&!detail)return fine(()=>disk(c,x,y,z,r,d,ax,s,rr));
        const i='xyz'.indexOf(ax),a=[x,y,z],b=a.slice();a[i]-=d*.5;b[i]+=d*.5;rod(c,a,b,r,rr,s)
      }
      function hoop(c,x,y,z,r,w,h,axis='z',s=24,start=0,end=TAU){
        function p(a,v,u){let i=cos(a)*v,j=sin(a)*v;
          return axis==='z'?[x+i,y+j,z+u]:axis==='x'?[x+u,y+i,z+j]:[x+i,y+u,z+j]
        }
        let prev;
        for(let i=0;i<=s;i++){
         let a=lerp(start,end,i/s);
         let q=[p(a,r-w*.5,-h*.5),p(a,r+w*.5,-h*.5),p(a,r+w*.5,h*.5),p(a,r-w*.5,h*.5)];
         if(prev)hull([prev,q],c,(i===1||i===s)&&end-start<TAU-.01);prev=q
        }
      }
      function wire(c,knots,r=.012,s=6){
        let a=knots[0];
        let curve=new T.CatmullRomCurve3(knots.map(p=>new V(...p)));
        for(let b of curve.getPoints(knots.length*3).slice(1)){rod(c,a,b.toArray(),r,r,s,false);a=b.toArray()}
      }
      function bolt(x,y,z,r=.012,axis='z',sg=1){
        fine(()=>{
          disk(black,x,y,z,r*1.3,r*.51,axis,8);
          disk(silver,x+(axis==='x'?sg*r*.29:0),y+(axis==='y'?sg*r*.29:0),z+(axis==='z'?sg*r*.29:0),r*.84,r*.6,axis,6)
        })
      }
      function joint(x,y,z,r=.09,axis='x',sg=1){
        for(let [c,off,sz,h]of [[jet,0,1,.69],[steel,.36,.91,.14],[brass,.473,.705,.12],[metal,.53,.58,.17],[black,.62,.34,.02],[silver,.66,.23,.08]]){
          const a=[x,y,z];a['xyz'.indexOf(axis)]+=sg*r*off;disk(c,...a,r*sz,r*h,axis,14)
        }
      }
      function stripes(x,y,z,w,h,axis='z',sg=1,c=orange,count=2){
        for(let i=0;i<count;i++){
          let off=x+(i-(count-1)*.5)*w*1.55;
          const m=sg*h*.56;
          plate(c,[[off-w*.5-m*.5,y-h*.5],[off+w*.5-m*.5,y-h*.5],[off+w*.5+m*.5,y+h*.5],[off-w*.5+m*.5,y+h*.5]],z,.003,axis,0)
        }
      }
      function waves(x,y,z,w,axis='z'){
        for(let i=-1;i<=1;i++)for(let j=0;j<4;j++){
          let a=x+w*(j*.25-.5),h=y+i*w*.183+(j%2?.033:-.033)*w,k=.064*w*(j%2?-1:1);
          plate(white,[[a,h],[a+w*.25,h+k],[a+w*.25,h+k+.061*w],[a,h+.061*w]],z,.002,axis,0)
        }
      }
      function code(t,x,y,z,h,axis='z',sg=1,c=white){
        const f={
            W:'1010110101101011010101010',G:'111100101101111',T:'111010010010010',L:'100100100100111',S:'111100111001111',H:'101101111101101',P:'111101111100100','-':'000000111000000',0:'111101101101111',1:'010110010010111',3:'111001111001111',4:'101101111001001',6:'111100111101111',7:'111001010010010',9:'111101111001111'
          };
        if(!detail)return fine(()=>code(t,x,y,z,h,axis,sg,c));
        let d=h/5,L=[...t].reduce((s,k)=>s+f[k].length/5+1,-1),left=-L*.5;
        for(let k of t){
          const q=f[k],w=q.length/5;
          for(let i=0;i<5;i++)for(let j=0;j<w;j++)if(q[i*w+j]==='1'){
            let start=j;while(j<w-1&&q[i*w+j+1]==='1')j++;
            let x0=x+sg*(left+start)*d,x1=x+sg*(left+j+1)*d,y1=y+(2.5-i)*d;
            let vs=[[x0,y1],[x1,y1],[x1,y1-d],[x0,y1-d]].map(([v,u])=>axis==='z'?[v,u,z]:axis==='x'?[z,u,v]:[v,z,u]);
            const midpt=mid(vs);midpt['xyz'.indexOf(axis)]-=axis==='z'?.02:axis==='x'?-.02*sg:.02;
            tri(vs[0],vs[1],vs[2],c,midpt);tri(vs[0],vs[2],vs[3],c,midpt)
          }
          left+=w+1
        }
      }
      function ribs(c,a,b,r,count=8){
        rod(jet,a,b,r*.9,r*.9,12);
        for(let k=0;k<count;k++)rod(c,mix(a,b,k/count),mix(a,b,(k+.62)/count),r,r,10)
      }
      fn({local,fine,mid,box,plate,rod,armor,hoop,disk,wire,bolt,joint,stripes,waves,code,ribs,hull});
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pp,3));g.setAttribute('color',new T.Float32BufferAttribute(cc,3));
      g.computeVertexNormals();g.computeBoundingSphere();g.name=id;
      let low=g;
      if(coarse.length&&coarse.length<pp.length/3){
        low=new T.BufferGeometry();low.attributes={...g.attributes};low.setIndex(coarse);low.boundingSphere=g.boundingSphere;low.name=g.name+' / distant'
      }
      cache.set(id,[g,low])
     }
     const [a,b]=cache.get(id),mesh=new T.Mesh(a,mat);mesh.name=id;
     mesh.castShadow=!display;mesh.receiveShadow=false;anchor.add(mesh);
     if(a!==b)stages.push([mesh,a,b]);return mesh
   }
   function ball(node,x,y,z,r,weak=false){
     zones.push({node,point:new V(x,y,z),r,weak,v:new V()})
   }
   const tool={group,root,part,ball,feet,parts,lit,display};
   const move=key==='warden'?warden(tool):key==='hound'?hound(tool):key==='turret'?tower(tool):flight(tool,key==='wasp');
   const air=key==='gull'||key==='wasp';
   let distant=false;
   function show(t,amount,hot,actor,dt){
     const live=actor&&typeof actor==='object'?actor:null;
     lit.x=live&&!live.alive?.025:1+.08*sin(t*3.47);
     lit.y=hot;
     if(!display&&n.render?.sunDir)mat.uniforms.daylight.value.copy(n.render.sunDir);
     move(t,amount,hot,live,dt)
   }
   function lod(far){
    if(far===distant)return;distant=far;
    for(let [m,a,b] of stages)m.geometry=far?b:a
   }
   show(0,0,0);
   return {root,parts,feet,show,lod,air,zones,wakeMaterial:mat}
 }
  // Rigid upper/lower links, articulated wrist and independent soles; no stretching of painted armour.
 function linkSet(tool,side,front,a,b,c,pole,make){
  const {root,part,feet,ball}=tool;
  const id=(front?'fore':'hind')+(side>0?'.R':'.L'),u=new V(...a),elbow=new V(...b),goal=new V(...c);
  const L=elbow.distanceTo(u.clone().add(new V(0,tool.rest,0))),M=goal.distanceTo(elbow);
  const shoulder=group(root,id+'.socket'),arm=group(root,id+'.upper'),shin=group(root,id+'.lower'),foot=group(root,id+'.sole');
  const tip=new V(0,-c[1]+.045,front?.05:0);
  feet.push({node:foot,tip});make({id,L,M,shoulder,arm,shin,foot});
  const O=new V(),v=new V(),w=new V(),p=new V(...pole),h=new V(),step=new V(),down=new V(0,-1,0);
  return function solve(torso,phase,stride,press,yaw,actor){
    O.copy(u).applyMatrix4(torso.matrix);
    shoulder.position.copy(O);shoulder.quaternion.copy(torso.quaternion);
    const sn=sin(phase);
    step.copy(goal);
    step.z-=stride*cos(phase);step.z+=front?press*.061:-press*.045;
    step.y+=stride*.64*Math.max(0,sn);step.x+=side*(press*.054+stride*.07*sin(phase));
    if(actor&&actor.alive&&stride>0&&n.physics?.groundHeight){
      const x=step.x*cos(yaw)+step.z*sin(yaw),z=step.z*cos(yaw)-step.x*sin(yaw);
      const dy=n.physics.groundHeight(actor.pos.x+x,actor.pos.z+z,actor.pos.y+.32)-actor.pos.y;
      if(dy<.31&&dy>-.25)step.y+=dy
    }
    if(front&&actor?.type==="warden"&&actor.alive){
      const c=actor.reefCast;
      const lift=c?.wind||0;
      step.y+=lift*(c?.move?.kind==='slam'?.34:.18);step.z+=lift*.108
    }
    v.subVectors(step,O);let d=clamp(v.length(),Math.abs(L-M)+.0001,L+M-.0001);v.normalize();
    let along=(L*L-M*M+d*d)/(2*d),lift=Math.sqrt(Math.max(0,L*L-along*along));
    w.copy(p).addScaledVector(v,-p.dot(v)).normalize();
    h.copy(O).addScaledVector(v,along).addScaledVector(w,lift);
    arm.position.copy(O);arm.quaternion.setFromUnitVectors(down,w.subVectors(h,O).normalize());
    shin.position.copy(h);shin.quaternion.setFromUnitVectors(down,w.subVectors(step,h).normalize());
    foot.position.copy(step);foot.rotation.y=side*(front?.071:.13)
  }
 }
 function gait(tool,heavy,torso,head,limbs,rest){
  const {parts,root}=tool;
  let strideTime=0;
  parts.head=head;parts.body=torso;
  return function step(t,move,hot,a,dt){
    if(a)strideTime+=Math.min(.075,dt||0)*(heavy?3.1:4.7)*Math.abs(a.speed||0);
    const phase=a?strideTime:t*(heavy?4.7:7.8),w=heavy?1:.56;
    const crouch=(a?Math.min(.15,a.crouch||0):.08*hot)*w;
    const fall=a&&!a.alive?Math.min(1,(a.dieT||0)*2):0;
    torso.position.set(.047*w*move*sin(phase),rest+w*(.016*sin(t*2.7)+move*(.036*sin(2*phase)-.04))-crouch-fall*w*.58,.017*move*cos(phase));
    torso.rotation.set(w*(.019*sin(t*2.4)+.034*move*sin(phase*2)-.075*hot)+fall*.19,
      move*.033*sin(phase),move*.048*cos(phase)+fall*.27);
    torso.updateMatrix();
    head.rotation.set(a?clamp(a.hpitch||0,-.18,.24):.055*sin(t*1.72)-.087*hot,
      a?clamp(a.hyaw||0,-.66,.66):(.29-.24*hot)*sin(t*1.42),.016*sin(2.4*t));
    if(parts.tail)parts.tail.rotation.set(.088*move*cos(phase)-.075*hot,.12*sin(2.83*t),0);
    for(let i=0;i<4;i++)limbs[i](torso,phase+((i===0||i===3)?0:PI),move*(heavy?.206:.136),hot,a?.yaw||0,a);
    root.rotation.z=fall*(heavy?.15:.34)*(a?.dieRoll<0?-1:1)
  }
 }

  function warden(tool){
   const {part,root,ball}=tool,torso=group(root,'W-09 / chest'),head=group(torso,'Gate mask',0,.266,.684),limbs=[],cuffs=[];
   const rest=tool.rest=1.54,plates=tool.parts.wakePlates=[],drives=[],crown=group(torso,'W-09 / dorsal clutch');
   const throat=group(head,'W-09 / jaw hinge',0,-.125,.152);
   part(throat,'steel jaw',({plate,disk,fine,box})=>{
     plate(jet,[[-.111,-.069],[-.084,-.108],[.084,-.108],[.111,-.069]],.051,.063);
     for(let k of [-1,1]){
       plate(slate,[[.13,.055],[.153,.024],[.107,-.098],[.06,-.116],[.072,-.083]].map(([x,y])=>[x*k,y]),.067,.065);
       fine(()=>disk(brass,k*.114,-.022,.102,.014,.011,'z',8))
     }
     box(steel,0,-.093,.068,.119,.032,.04)
   });
   part(torso,'vault',({armor,box,plate,rod,hoop,disk,wire,waves,bolt,joint,ribs,stripes,fine})=>{
     armor(jet,[[0,-.53,-.206,.49,.8,.55],[0,-.17,-.094,1.01,1.23,.57],[0,.078,.042,1.413,1.29,.57],[0,.47,.02,1.053,.998,.49],[0,.55,-.03,.82,.86,.54]]);
     for(let i=0;i<4;i++)armor(i===3?iv:metal,[[0,-.565+i*.119,-.415,.54+i*.063,.649,.5],[0,-.506+i*.119,-.436,.708+i*.056,.739,.43],[0,-.442+i*.119,-.45,.698+i*.062,.68,.45]]);
     const apron=[[0,-.463],[.53,-.113],[.641,.107],[.471,.235],[0,.158],[-.471,.235],[-.641,.107],[-.53,-.113]];
     plate(brass,apron,.528,.168,'z',.123);
     plate(night,apron.map(([x,y])=>[x,y+.036]),.608,.14,'z',.065);
     waves(0,-.097,.681,.314);
     for(const j of [-1,1]){
       for(let i=0;i<3;i++)rod(i===1?amber:steel,[j*(.271+.028*i),-.31-.038*i,.511-i*.05],[.574*j,-.129-.038*i,.417-.07*i],i===1?.018:.032);
       box(iv,j*.357,.376,-.196,.13,.524,.964,.38);
       for(let k=0;k<2;k++)wire(k?black:metal,[[j*(.31+k*.12),.12,.5],[j*(.332+k*.155),.618,.143],[j*(.25+k*.18),.622,-.178],[j*(.29+k*.104),.163,-.594]],.058-k*.017,9);
       fine(()=>{for(let p of [[.47,.137],[.51,-.008],[.308,-.144],[.05,-.298]])bolt(p[0]*j,p[1],.681,.013)});
       joint(j*.392,-.246,-.483,.219,'x',j)
     }
     fine(()=>{
       for(let j of [-1,1]){
         let shape=[[.012,-.311],[.458,-.064],[.514,.051],[.423,.083],[.348,-.042],[.01,-.23]].map(([x,y])=>[j*x,y]);
         plate(jet,shape,.686,.029,'z',.118);
         plate(steel,shape.map(([x,y])=>[x*.947,y+.011]),.706,.018,'z',.1);
         for(let k of [0,1,2]){
           const x=.274+k*.047;
           plate(black,[[x,-.05],[x+.021,-.045],[x+.065,.051],[x+.044,.043]].map(([x,y])=>[j*x,y]),.68,.018,'z',.07)
         }
         bolt(.39*j,-.058,.72,.012)
       }
       box(night,0,-.301,.698,.089,.068,.049,.366);bolt(0,-.302,.725,.016)
     });
     // The crown wraps across the back in three nested arcs.
     for(let [r,c,w,d]of [[.612,jet,.191,.56],[.677,steel,.108,.398],[.73,night,.063,.17],[.729,amber,.035,.056]]){
       hoop(c,0,.026,-.058,r,w,d,'x',22,-1.34,1.04)
     }
     for(const j of [-1,1]){
       hoop(brass,.233*j,.026,-.058,.699,.035,.036,'x',19,-1.28,1.02);
       hoop(amber,.228*j,.026,-.058,.722,.018,.02,'x',18,-1.35,1.04)
     }
     armor(iv,[[0,-.32,-.69,.55,.28,.59],[0,-.105,-.747,.742,.33,.32],[0,.153,-.639,.722,.38,.42],[0,.295,-.52,.577,.33,.4]]);
     box(night,0,-.051,-.913,.488,.241,.069,.29);
     for(let i=0;i<4;i++)box(steel,0,-.121+i*.048,-.953,.39,.017,.024);
     for(let j of [-1,1])for(let i=0;i<3;i++)box(amber,.298*j,-.128+i*.062,-.886,.059,.022,.03)
   });
   plates[2]=part(crown,'ribbed dorsal shield',({hoop,box,local,disk,fine})=>{
     hoop(jet,0,.026,-.058,.734,.049,.316,'x',17,-1.05,.855);
     fine(()=>{
       for(let i=-4;i<=3;i++){
         let b=i*.236;
         hoop(i===3?steel:slate,0,.026,-.058,.756,.031,.291,'x',3,b-.101,b+.101);
         local([0,.026+.77*cos(b),-.058+.77*sin(b)],[b,0,0],()=>{
           box(night,0,.002,0,.19,.024,.082);
           for(let k of [-1,1])disk(grey,.124*k,.006,0,.011,.014,'y',6)
         })
       }
     })
   });
   part(head,'three bars',({box,plate,armor,bolt,wire,disk,fine})=>{
     armor(metal,[[0,-.205,0,.244,.268,.45],[0,.012,.021,.469,.403,.48],[0,.232,-.069,.34,.382,.51]]);
     plate(black,[[-.169,.107],[.169,.107],[.115,-.154],[.081,-.195],[-.081,-.195],[-.115,-.154]],.19,.084,'z',.073);
     for(let i=-1;i<=1;i++){
       let x=.076*i;box(brass,x,-.031,.235,.047,.212,.021,.28);
       box(amber,x,-.031,.248,.029,.192,.019,.24);
       box(sun,x,-.031,.259,.009,.176,.007,.176)
     }
     armor(white,[[0,.054,.03,.533,.558,.391],[0,.143,.019,.467,.567,.378],[0,.273,-.062,.282,.346,.43]]);
     fine(()=>{
       plate(jet,[[-.223,.062],[.221,.062],[.175,.139],[-.18,.139]],.298,.034);
       plate(iv,[[-.242,.083],[.243,.083],[.181,.154],[-.185,.154]],.316,.036,'z',.11);
       for(let j of [-1,1]){
         bolt(j*.171,.106,.334,.012);
         plate(night,[[.18,.048],[.144,-.136],[.157,-.145],[.211,.044]].map(([x,y])=>[j*x,y]),.204,.05,'z',.11);
         box(slate,.124*j,.18,.231,.032,.036,.066)
       }
       for(let j of [-1,1])box(black,j*.039,-.034,.248,.009,.218,.02)
     });
     box(night,0,.095,.327,.274,.048,.045,.36);box(amber,0,.095,.351,.135,.014,.006);
     for(let j of [-1,1]){
       disk(steel,j*.206,-.023,0,.119,.099,'x',12);disk(brass,j*.257,-.023,0,.071,.018,'x');
       plate(iv,[[j*.209,.079],[j*.265,.133],[j*.243,-.064],[j*.139,-.159],[j*.17,-.013]],.121,.164);
       bolt(.183*j,.103,.293,.012)
     }
   });
   ball(torso,0,0,.092,.606);ball(torso,0,-.238,-.43,.44);ball(head,0,0,.125,.246,true);ball(torso,0,.491,-.31,.303,true);
   for(let j of [-1,1])for(let fore of [true,false]){
     const a=fore?[j*.684,.218,.204]:[j*.368,-.288,-.54],b=fore?[j*1.015,1.212,.645]:[j*.58,.775,-.421],c=fore?[j*1.036,.255,.929]:[j*.527,.172,-.886];
     limbs.push(linkSet(tool,j,fore,a,b,c,fore?[.9*j,-.12,.148]:[.246*j,0,1],({id,L,M,arm,shin,shoulder,foot})=>{
      // Each knuckle carries a hinged tidal resonator and an independent gated iris.
      if(fore){
        const carrier=group(root,id+' / breaker'),iris=group(carrier,id+' / rotor',0,0,.213);
        const socket=group(carrier,id+' / light',0,0,.284);
        cuffs.push({j,carrier,shin,foot,iris,socket,M});
        part(carrier,id+' / pulse gauntlet',({box,hoop,disk,bolt,fine,rod,wire})=>{
          box(night,-.118*j,0,-.105,.352,.254,.174,.42);
          disk(brass,-.179*j,.018,-.1,.129,.21,'x',16);
          for(const [z,r,h,c]of [[-.04,.242,.19,metal],[.008,.261,.098,night],[.081,.272,.085,iv],[.122,.261,.046,jet],[.153,.258,.023,brass],[.174,.246,.026,metal],[.191,.215,.035,black],[.201,.144,.012,amber],[.221,.114,.038,brass],[.239,.085,.022,jet],[.257,.069,.031,sun]])disk(c,0,0,z,r,h,'z',12);
          hoop(gold,0,0,.201,.233,.014,.023,'z',24);
          for(let k=0;k<6;k++){
            let t=PI/3*k,x=cos(t),y=sin(t);
            box(k%3===0?red:iv,.221*x,.221*y,.12,.071,.069,.143,.24);
            bolt(.217*x,.217*y,.196,.013);
            if(k%3!==0)rod(steel,[.224*x,.224*y,-.108],[.258*x,.258*y,.074],.023,.023,8);
          }
          wire(jet,[[-j*.11,-.101,-.02],[-j*.113,-.225,-.164],[-j*.171,-.198,-.255],[-j*.279,.013,-.18]],.036,8);
          fine(()=>{for(let k=0;k<6;k++)bolt(.251*cos(k*PI/3+.28),.251*sin(k*PI/3+.28),.138,.007)})
        });
        part(iris,id+' / magnetic shutter',({hoop,disk,local,box,fine})=>{
          fine(()=>{
            hoop(steel,0,0,.012,.152,.013,.035,'z',24);
            hoop(jet,0,0,.035,.118,.016,.03,'z',24);
            hoop(gold,0,0,.053,.082,.013,.014,'z',20);
            hoop(brass,0,0,.058,.061,.006,.009,'z',20);
            for(let l=0;l<12;l++)local([0,0,0],[0,0,l*PI/6],()=>{
              box(l%3?metal:iv,0,.114,.047,.03,.031,.019,.24)
            })
          });
          for(let k=0;k<6;k++){
            let a=k*PI/3;
            hoop(k%2===0?amber:sun,0,0,.009,.171,.023,.024,'z',5,a+.09,a+.92);
            disk(steel,.19*cos(a),.19*sin(a),.019,.016,.018,'z',7)
          }
        })
      }

      part(shoulder,id+' cap',({armor,box,plate,stripes,joint,bolt,rod,hoop,wire,fine})=>{
        joint(j*.188,0,0,fore?.268:.162,'x',j);
        if(!fore){box(iv,0,.107,0,.345,.216,.345,.4);return}
        armor(metal,[[j*.062,-.166,.021,.784,.641,.36],[j*.048,.142,.004,.849,.796,.47],[0,.376,0,.618,.678,.48]]);
        armor(white,[[j*.102,-.019,.032,.827,.825,.366],[j*.071,.203,.012,.853,.897,.4],[0,.415,0,.593,.699,.41],[j*.015,.48,-.044,.383,.498,.387]]);
        const skin=[[-.293,.09],[-.253,.269],[.056,.403],[.348,.297],[.462,.161],[.427,-.048],[.176,-.084],[-.013,-.181],[-.155,-.138]].map(([x,y])=>[x*j,y]);
        plate(jet,skin,.351,.14,'z',.055);
        fine(()=>{
          plate(jet,skin.map(([x,y])=>[x*.937,y*.919]),.427,.052,'z',.093);
          plate(metal,[[-.166,-.034],[-.157,.213],[.313,.215],[.321,-.013]].map(([x,y])=>[j*x,y]),.45,.021,'z',.034);
          for(let i=0;i<5;i++){
            let x=j*(-.055+i*.066);
            rod(i===0||i===4?steel:black,[x,-.036,.459],[x,.221,.459],.018,.018,8);
            rod(i===0||i===4?brass:silver,[x,.027,.459],[x,.164,.459],.016,.019,8);
          }
          for(let i of [-1,1]){
            box(jet,j*.079,.099+i*.119,.459,.45,.034,.028);
            bolt(j*-.119,.099+i*.119,.474,.012);
          }
        });
        for(let k=0;k<3;k++)box(steel,.04*j,-.028+k*.058,-.412,.296,.024,.035);
        
        plate(steel,[[-.259,-.053],[-.177,.215],[.148,.22],[.239,.081],[.193,-.103]],j*.429,.116,'x',.16);
        plate(night,[[-.361,.065],[-.051,.34],[.241,.224],[.302,.041],[.021,-.085],[-.264,-.083]],j*.45,.072,'x',.15);
        for(let i=0;i<4;i++)box(jet,j*.485,.058+i*.036,.018,.022,.019,.212);
        // Wraparound armour, flanged shoulder bearing and service cable above the biceps.
        joint(j*.426,.024,-.095,.157,'x',j);
        for(let k=0;k<8;k++)bolt(j*.518,.024+.118*cos(k*PI/4),-.095+.118*sin(k*PI/4),.009,'x',j);
        for(let k of [-1,1])wire(black,[[.089*j,.209,k*.192],[.043*j,.444,k*.221],[-.096*j,.46,k*.161],[-.274*j,.359,k*.098]],.019,7);
        plate(grey,[[-.227,.079],[-.1,.234],[.15,.22],[.331,.071],[.284,-.085],[-.137,-.127]].map(([x,y])=>[x*j,y]),-.356,.094,'z',.08);
        fine(()=>{
          for(let k of [-1,1]){
            box(steel,j*(.09+.116*k),.428,-.09,.045,.077,.31);
            box(night,j*(.09+.116*k),.466,-.066,.03,.017,.154)
          }
          for(let k=0;k<3;k++)box(night,.04*j,.126+k*.036,-.404,.266,.018,.047);
          hoop(brass,.52*j,.024,-.095,.139,.017,.024,'x',18)
        })
      });
      if(fore){
        plates[j<0?0:1]=part(shoulder,id+' shoulder tile',({plate,stripes,bolt,fine,box})=>{
          const shape=[[-.301,.102],[-.233,.253],[.051,.397],[.362,.291],[.459,.169],[.424,-.045],[.177,-.077],[-.003,-.17],[-.145,-.129]].map(([x,y])=>[x*j,y]);
          plate(white,shape,.469,.056,'z',.059);
          stripes(j*.1,.129,.501,.061,.279,'z',j,red);
          fine(()=>{
            for(let [x,y] of [[-.196,.19],[.324,.177],[.359,.018],[-.092,-.053],[.075,.32]])bolt(j*x,y,.499,.015);
            plate(steel,[[.208,-.072],[.425,-.04],[.441,.03],[.279,.011]].map(([x,y])=>[j*x,y]),.487,.031,'z',.115);
            box(night,j*.342,-.014,.505,.1,.024,.015)
          })
        });
        const sock=group(root,id+' ram body'),ram=group(root,id+' slide');
        part(sock,'W09 gland',({rod,box,disk,fine})=>{
          disk(black,0,.147,0,.084,.338,'y',10);
          fine(()=>{
            disk(slate,0,.112,0,.091,.239,'y',12);
            for(let k=0;k<3;k++)disk(metal,0,.081+k*.051,0,.096,.025,'y',12);
            disk(brass,0,.238,0,.096,.031,'y',12);
            disk(steel,0,.29,0,.088,.04,'y',12);
            disk(jet,0,.318,0,.076,.018,'y',12)
          })
        });
        part(ram,'W09 slide',({disk,box,fine})=>{
          disk(silver,0,-.5,0,.053,1,'y',14);
          fine(()=>{
            disk(metal,0,-.123,0,.071,.178,'y');
            disk(brass,0,-.219,0,.079,.052,'y');
            disk(jet,0,-.275,0,.069,.042,'y');
            disk(steel,0,-.049,0,.088,.202,'x',12);
            for(let q of [-1,1])disk(brass,.111*q,-.049,0,.046,.035,'x',8)
          })
        });
        const A=new V(.191*j,-.11,.208),B=new V(.145*j,-.027,.125),Y=new V(0,1,0),v=new V();
        drives.push(()=>{
          sock.position.copy(A).applyQuaternion(shoulder.quaternion).add(shoulder.position);
          ram.position.copy(B).applyQuaternion(shin.quaternion).add(shin.position);
          const len=v.subVectors(ram.position,sock.position).length();
          sock.quaternion.setFromUnitVectors(Y,v.normalize());
          ram.quaternion.copy(sock.quaternion);ram.scale.y=Math.max(.08,len-.215)
        })
      }
      part(arm,id+' upper',({ribs,rod,armor,box,disk,wire,joint,bolt,fine})=>{
        const R=fore?.206:.149;
        ribs(night,[0,.02,0],[0,-L,0],R,8);
        for(let side of [-1,1]){
          rod(steel,[R*.647*side,-.11,R*.58],[R*.647*side,-L+.052,R*.58],R*.29);
          rod(brass,[R*.647*side,-L+.135,R*.58],[R*.647*side,-L+.043,R*.58],R*.326)
        }
        fine(()=>{
          for(let k of [-1,1]){
            rod(steel,[k*R*.67,-.135,.157],[k*R*.67,-L+.061,.151],.029);
            rod(silver,[k*R*.67,-.235,.157],[k*R*.67,-L+.148,.151],.034);
            disk(brass,k*R*.67,-L+.166,.151,.041,.058,'y')
          }
        });
        if(!fore)armor(iv,[[0,-L+.101,0,R*1.76,R*1.94,.37],[0,-L*.42,0,R*2.145,R*2.21,.479],[0,-.059,0,R*1.89,R*1.79,.511]]);
        wire(black,[[0,-.08,-R*.8],[0,-.28,-R*1.29],[0,-L+.056,-R*.9]],R*.198)
      });
      part(shin,id+' cuff',({box,armor,plate,joint,disk,rod,waves,stripes,bolt,code,ribs,wire,hoop,fine})=>{
        joint(0,0,0,fore?.241:.159,'x',j);
        if(!fore){
          rod(jet,[0,0,0],[0,-M,0],.1,.1,10);fine(()=>{for(let i=0;i<7;i++)disk(jet,0,-(i+.31)*M/7,0,.118,.62*M/7,'y',10)});
          armor(iv,[[0,-M+.071,0,.216,.197,.24],[0,-.215,0,.303,.341,.39],[0,-.061,0,.224,.28,.41]]);
          fine(()=>{
            for(let k of [-1,1]){
              box(night,k*.134,-.234,-.02,.051,.257,.139,.4);
              disk(steel,.122*k,-.306,-.048,.064,.075,'x',10);
              bolt(.163*k,-.306,-.048,.018,'x',k);
              disk(brass,.093*k,-M+.11,.069,.044,.059,'y')
            }
            plate(slate,[[-.096,-.202],[.095,-.202],[.071,-.377],[-.07,-.377]],.144,.066,'z',.117)
          });
          for(let k of [-1,1])rod(silver,[.098*k,-.177,.066],[.092*k,-M,.069],.032);
          return
        }
        armor(metal,[[0,-M,0,.372,.38,.548],[0,-M+.29,0,.551,.488,.56],[0,-.374,0,.642,.584,.59],[0,-.061,0,.504,.447,.42]]);
        for(let s of [-1,1]){
          rod(iv,[s*.243,-.187,.088],[s*.213,-.638,.105],.077,.058);
          rod(steel,[s*.19,-.224,-.181],[s*.137,-M+.151,-.178],.039,.021)
        }
        const shape=[[-.266,-.232],[-.161,-.111],[.13,-.086],[.284,-.206],[.263,-.473],[.187,-.685],[-.213,-.701],[-.269,-.565]];
        plate(iv,shape,.22,.115,'z',.08);plate(night,shape.map(([x,y])=>[x*.948,y-.01]),.281,.051,'z',.047);
        code('W-09',0,-.274,.31,.095);
        waves(0,-.413,.31,.211);
        stripes(.035*j,-.583,.312,.062,.141,'z',j,red,2);
        for(let [x,y] of [[-.216,-.255],[.213,-.232],[-.214,-.459],[.226,-.451],[-.16,-.619]])bolt(x,y,.31,.0103);
        for(let k=0;k<3;k++){
          let h=-M+.082+.124*k,r=.253+.023*k;
          disk(jet,0,h,0,r+.01,.106,'y',16);
          disk(brass,0,h,0,r+.017,.071,'y',16);
          disk(gold,0,h+.033,0,r+.019,.009,'y',16);
          for(let i=1;i<=7;i++){const u=i*PI/4;disk(steel,(r+.015)*sin(u),h,(r+.015)*cos(u),.012,.025,'y',6)}
          box(steel,0,h,r+.023,.122,.105,.05);
          for(let p=-1;p<=1;p++)box(amber,.026*p,h,r+.051,.01,.054,.011);
          for(let p of [-1,1])bolt(p*.126,h,r-.005,.009);
        }
        fine(()=>{for(let k=0;k<4;k++)box(steel,.314*j,-.326-k*.058,.028,.021,.02,.25)})
      });
      part(foot,id+' fist',({box,disk,rod,armor,plate,bolt,joint,fine})=>{
        if(!fore){
          box(jet,0,-.063,.012,.314,.202,.391,.321);
          for(let i=-1;i<=1;i++)box(metal,.103*i,-.102,.182,.101,.14,.217,.3);
          joint(.104*j,.054,0,.117,'x',j);return
        }
        box(jet,0,.026,.057,.434,.297,.367,.33);
        for(let k=0;k<4;k++){
          const x=(k-1.5)*.117,z=.219-.027*Math.abs(k-1.5);
          box(black,x,-.151,z,.114,.208,.218,.23);
          box(metal,x,-.032,z-.017,.113,.156,.238,.322);
          disk(steel,x,-.006,z+.102,.018,.021,'z',6);
          disk(steel,x,-.078,z-.039,.058,.119,'x',9);
          box(night,x,-.137,z+.099,.109,.162,.065,.201);
          bolt(x,-.097,z+.132,.009);
          box(steel,x,-.247,z+.026,.106,.016,.176)
        }
        fine(()=>{
          for(let k=0;k<4;k++){
            const x=(k-1.5)*.117,z=.219-.027*Math.abs(k-1.5);
            plate(steel,[[-.05,.021],[.05,.021],[.049,-.042],[.028,-.063],[-.034,-.063]].map(([u,v])=>[x+u,v]),z+.105,.061,'z',.211);
            bolt(x,-.016,z+.136,.011);
            box(steel,x,-.213,z+.115,.107,.039,.047)
          }
          for(let k of [-1,1])disk(metal,k*.2,-.027,-.026,.095,.065,'x',10)
        })
        rod(jet,[-j*.213,.05,-.028],[-j*.277,-.074,.095],.086,.072,9);
        box(metal,-j*.286,-.138,.118,.121,.189,.162,.31)
      });
      ball(shoulder,0,.098,0,fore?.435:.225);
      ball(arm,0,-L*.55,0,fore?.274:.18);ball(shin,0,-M*.27,.03,fore?.343:.2);ball(shin,0,-M*.795,.01,fore?.314:.151);ball(foot,0,-.047,.105,fore?.277:.189)
     }))
   }
   const run=gait(tool,true,torso,head,limbs,rest);
   tool.parts.cuffs=cuffs;
   // Add new hit volumes after the original silhouette so the body and wrists keep their indices.
   for(const p of cuffs)ball(p.carrier,0,0,.044,.257);
   return function(t,m,h,a,dt){
     run(t,m,h,a,dt);
     const cast=a?.reefCast,wind=cast?.wind??(a?0:h*.69);
     for(let fn of drives)fn();
     const live=!a||a.alive;
     const drive=live?wind:0;
     crown.rotation.x=.021*sin(t*2.7)*m+.106*drive;
     throat.rotation.x=.076*sin(2.7*t)*m-.461*drive;
     for(let i=0;i<2;i++){
       const foot=cuffs[i].foot;
       let lift=clamp((foot.position.y-.255)*7.6,0,1);
       let tile=plates[i],load=drive+.28*lift;
       tile.rotation.z=(i===0?-1:1)*(.089*load-.016*m*(1.-lift));
       tile.position.y=.035*load;tile.position.x=.037*load*(i===0?-1:1)
     }
     for(const p of cuffs){
       p.carrier.position.set(.292*p.j,-p.M*.49,.205).applyQuaternion(p.shin.quaternion).add(p.shin.position);
       p.carrier.rotation.set((a&&!a.alive?.41:.05)-wind*.21,-p.j*(.068+wind*.18),.057*p.j);
       p.iris.rotation.z=p.j*(t*1.25+(cast?.spool||h*t*6.2));
       p.iris.position.z=.213+.006*drive
     }
   }


 }

  function hound(tool){
   const {part,root,ball,parts}=tool,torso=group(root,'H-03 / spine'),head=group(torso,'Visor',0,.042,.491),limbs=[];
   const rest=tool.rest=.734,links=[],ears=[],skins=parts.wakePlates=[];
   part(torso,'ribcage',({armor,box,plate,rod,hoop,disk,wire,waves,bolt,joint,ribs,stripes,fine,code})=>{
     ribs(0x24262e,[0,0,-.309],[0,0,.319],.164,13);
     fine(()=>{
       for(let j of [-1,1]){
         const x=j*.148;
         rod(black,[x,.025,-.271],[x,.025,.216],.026,.026,8);
         rod(steel,[x,.037,-.197],[x,.037,.166],.022,.022,10);
         for(let i=0;i<6;i++)disk(i===0?brass:0x847e77,x,.037,-.143+i*.052,.031,.019,'z',10);
         rod(black,[.077*j,.139,-.239],[.077*j,.139,.215],.021);
         for(let i=0;i<7;i++)box(silver,.064*j,.162,-.145+i*.045,.07,.009,.015);
         wire(rust,[[j*.106,-.041,-.36],[j*.16,-.103,-.11],[j*.156,-.107,.12],[j*.102,-.074,.295]],.011,5);
       }
     });
     for(const j of [-1,1]){
       let z=j*.343;
       armor(jet,[[0,-.151,z,.24,.351,.38],[0,-.048,z,.405,.443,.45],[0,.124,z,.384,.393,.48],[0,.207,z,.26,.324,.361]]);
       armor(iv,[[0,.041,z,.387,.298,.42],[0,.164,z,.352,.359,.53],[0,.211,z,.214,.274,.32]]);
       box(night,0,.212,z,.146,.039,.216,.259);
       for(let i=0;i<4;i++)box(steel,0,.238,z+.038*(i-1.5),.118,.014,.022);
       const plateSide=[[-.5,.034],[-.424,.164],[-.148,.157],[-.07,.05],[-.118,-.104],[-.42,-.082]];
       plate(jet,plateSide,j*.179,.069,'x',.07);
       fine(()=>{
         for(let k=0;k<4;k++)plate(steel,[[-.362+.033*k,.1],[-.336+.033*k,.1],[-.298+.033*k,-.057],[-.322+.033*k,-.057]],j*.214,.013,'x',0);
         for(let k=0;k<3;k++)box(k===1?red:steel,.208*j,.033+k*.031,-.385,.025,.015,.041)
       });
       plate(night,[[.181,.065],[.253,.17],[.416,.132],[.52,.027],[.466,-.082],[.224,-.095]],j*.185,.084,'x',.082);
       waves(.342,.03,j*.23,.13,'x');
       for(let i=0;i<2;i++)rod(steel,[j*(.102+i*.03),.109,.258],[j*(.097+i*.02),.137,-.28],.012);
       box(brass,j*.119,-.011,-.557,.104,.128,.073);
       box(amber,j*.119,-.005,-.596,.072,.054,.014);
       fine(()=>wire(black,[[.095*j,-.08,.27],[.138*j,-.159,.012],[.099*j,-.07,-.324]],.013))
     }
     box(metal,0,.122,-.017,.245,.049,.482,.25);
     disk(red,0,.002,.171,.19,.064,'z',16);
     for(let j of [-1,1])disk(steel,.185*j,.025,.173,.06,.026,'x');
     box(metal,0,.107,-.542,.149,.097,.117);disk(brass,0,.165,-.554,.05,.083,'y')
   });
   for(const j of [-1,1])skins.push(part(torso,'haunch guard '+j,({plate,code,bolt,fine,stripes,rod,box})=>{
     let q=[[-.485,.063],[-.421,.158],[-.154,.148],[-.071,.072],[-.124,-.075],[-.261,-.087],[-.327,.003],[-.452,-.006]];
     plate(iv,q,j*.218,.02,'x',.034);
     plate(white,q.map(([a,b])=>[a+.003,.011+.886*b]),j*.23,.018,'x',.052);
     code('H-03',-.231,.085,j*.24,.056,'x',-j,jet);
     let pauldron=[[.188,.09],[.252,.175],[.409,.14],[.502,.039],[.467,.004],[.317,.066],[.235,.014]];
     plate(slate,pauldron,j*.207,.045,'x',.059);
     fine(()=>{
       stripes(.316,.119,j*.231,.013,.061,'x',j,orange,2);
       for(let z of [-.403,-.127,.217,.412])bolt(j*(z<0?.238:.229),.086,z,.0086,'x',j);
       for(let z of [-.158,-.132])plate(metal,[[z,.036],[z+.009,.036],[z-.017,-.025],[z-.026,-.025]],j*.24,.003,'x',0);
     })
   }));
   skins.push(part(torso,'spine cover',({box,plate,bolt,fine,stripes,armor})=>{
      armor(night,[[0,.145,0,.294,.414,.33],[0,.168,0,.269,.435,.29],[0,.186,0,.218,.456,.32]]);
      box(white,0,.193,-.017,.214,.043,.411,.21);
      stripes(-.016,-.031,.215,.025,.161,'y',1,orange,3);
      for(let j of [-1,1])fine(()=>{
        for(let i=0;i<4;i++)box(slate,j*.116,.176,-.097+i*.059,.031,.027,.027);
        for(let z of [-.172,.143])bolt(.078*j,.215,z,.009,'y')
      })
   }));
   const tail=parts.tail=group(torso,'Whip antenna',0,.172,-.547);
   part(tail,'whip',({wire,rod,disk})=>{
     wire(metal,[[0,0,0],[0,.145,-.097],[0,.251,-.274],[0,.26,-.517]],.0095,7);
     rod(steel,[0,0,0],[0,.084,-.044],.021,.014);disk(amber,0,.261,-.521,.012,.046,'z')
   });
   part(head,'tracking mask',({box,plate,armor,bolt,disk,rod,local,fine})=>{
     armor(night,[[0,-.16,.169,.102,.164,.39],[0,-.069,.131,.212,.374,.391],[0,.047,.114,.325,.388,.411],[0,.121,.046,.265,.253,.428]]);
     armor(black,[[0,-.13,.202,.127,.203,.38],[0,-.041,.184,.246,.387,.44],[0,.015,.159,.283,.412,.37]]);
     armor(iv,[[0,-.038,.151,.239,.442,.451],[0,.033,.134,.293,.445,.31],[0,.115,.051,.262,.276,.321]]);
     armor(white,[[0,-.019,.16,.219,.431,.32],[0,.019,.158,.241,.407,.43],[0,.14,.036,.174,.213,.39]]);
     box(0x191d27,0,-.017,.366,.129,.059,.032,.225);
     box(night,0,-.106,.31,.153,.083,.062,.341);
     box(black,0,-.114,.347,.089,.045,.021,.29);
     box(amber,0,-.052,.378,.134,.02,.013,.24);
     for(let j of [-1,1]){
       rod(amber,[j*.058,-.052,.378],[j*.114,-.046,.325],.0105,.011,6);
       rod(amber,[.114*j,-.046,.325],[.141*j,.003,.17],.011,.009,6);
       plate(metal,[[.234,-.043],[.343,-.088],[.306,-.139],[.18,-.14],[.12,-.082]],j*.085,.039,'x',.052);
       plate(iv,[[.012,.082],[.121,.091],[.207,.032],[.16,.011],[.02,-.062]],.136*j,.039,'x',.046);
       disk(jet,.134*j,.086,.003,.048,.048,'x',10);
       fine(()=>{
         disk(steel,.161*j,.086,.003,.034,.011,'x',10);
         bolt(j*.17,.086,.003,.014,'x',j);bolt(j*.155,.049,.078,.009,'x',j);
         for(let i=0;i<3;i++)rod(slate,[j*.11,-.112,.239+i*.024],[j*.11,-.081,.229+i*.024],.0051,.0051,6);
         rod(steel,[j*.079,.104,.125],[j*.07,.03,.347],.007,.005,6)
       })
     }
     fine(()=>{for(let i=-1;i<=1;i++)box(steel,i*.024,-.115,.356,.007,.027,.006)})
   });
   for(let j of [-1,1]){
     const e=group(head,'H-03 / receiver '+j,j*.115,.086,.003);
     ears.push(e);
     part(e,'receiver '+j,({plate,box,fine})=>{
       plate(iv,[[-.024,-.022],[.052,.016],[-.073,.225],[-.126,.218],[-.076,.053]],0,.048,'x',.068);
       plate(night,[[-.032,.026],[.009,.035],[-.079,.18],[-.101,.182]],j*.024,.007,'x',0);
       fine(()=>plate(orange,[[-.106,.167],[-.047,.174],[-.061,.199],[-.114,.192]],0,.049,'x',0))
     })
   }
   ball(torso,0,0,.323,.224);ball(torso,0,.031,-.331,.244);ball(torso,0,.021,-.021,.196);ball(head,0,0,.182,.183,true);
   for(let j of [-1,1])for(let front of [true,false]){
     let z=front?.35:-.362;
     limbs.push(linkSet(tool,j,front,[.204*j,-.026,z],[.269*j,.399,z+(front?-.195:.167)],[.292*j,.073,z+(front?.129:-.122)],[.047*j,0,front?-1:1],({id,L,M,shoulder,arm,shin,foot})=>{
      part(shoulder,id+' hub',({joint,hoop,disk,fine})=>{
        joint(0,0,0,.106,'x',j);hoop(orange,j*.046,0,0,.086,.009,.013,'x',14);
        fine(()=>{
          hoop(silver,j*.055,0,0,.078,.003,.007,'x',14);
          for(let i=0;i<5;i++)disk(steel,j*.063,.051*sin(i*TAU/5),.051*cos(i*TAU/5),.006,.009,'x',6)
        })
      });
      part(arm,id+' thigh',({rod,armor,plate,bolt,box,stripes,joint,fine,disk})=>{
        rod(metal,[0,0,0],[0,-L,0],.075,.053);
        armor(iv,[[0,-L+.054,0,.076,.085,.38],[0,-.18,.012,.126,.184,.314],[0,-.064,0,.097,.136,.4]]);
        plate(white,[[-.053,-.026],[.061,-.053],[.068,-.15],[.022,-L+.05],[-.04,-L+.07],[-.083,-.165]],j*.061,.044,'x',.13);
        stripes(0,-.172,j*.085,.011,.061,'x',j,red,2);
        bolt(j*.086,-.072,.002,.008,'x',j);
        fine(()=>{
          rod(black,[.044*j,-.09,-.06],[.032*j,-L,-.054],.015,.012,6);
          disk(metal,.074*j,-L+.086,0,.027,.028,'x',10);
          disk(brass,.094*j,-L+.086,0,.013,.016,'x',8)
        })
      });
      part(shin,id+' tibia',({armor,rod,box,joint,bolt,ribs})=>{
        joint(0,0,0,.069,'x',j);
        ribs(steel,[0,0,0],[0,-.139,0],.047,5);
        rod(silver,[0,-.12,0],[0,-M,0],.033,.025);
        rod(metal,[0,-.05,-.038],[0,-M+.01,-.046],.02,.024);
        armor(front?white:grey,[[0,-M*.64,.007,.063,.078,.297],[0,-.128,.021,.108,.103,.31],[0,-.065,.024,.081,.099,.321]]);
        rod(night,[0,-M+.136,0],[0,-M+.015,.004],.043,.038);
        bolt(.038*j,-.118,.033,.007,'x',j);
        joint(0,-M+.027,0,.048,'x',j)
      });
      part(foot,id+' paw',({box,armor,plate,bolt,fine})=>{
        armor(night,[[0,-.056,.011,.128,.15,.36],[0,-.002,.006,.141,.138,.45],[0,.043,-.01,.078,.071,.28]]);
        box(black,0,-.06,.011,.127,.026,.17,.24);
        fine(()=>{for(let i of [-1,0,1]){
          box(jet,i*.045,-.044,.064,.043,.058,.106,.31);
          fine(()=>{
            box(steel,i*.045,-.022,.081,.038,.044,.063,.29);
            box(night,i*.045,-.038,.111,.037,.034,.017,.16)
          })
        }})
        fine(()=>bolt(.066*j,-.012,-.023,.012,'x',j))
      });
      const rail=group(root,id+'.damper'),pin=group(rail,'Chrome');
      part(rail,id+' jacket',({rod,disk,fine})=>{
        rod(jet,[0,0,0],[0,0,.104],.021,.019,8);
        fine(()=>{for(let i=0;i<4;i++)disk(i===3?brass:metal,0,0,.043+i*.018,.023,.008,'z',8)})
      });
      part(pin,id+' ram',({rod,disk,fine})=>{
        rod(silver,[0,0,-.15],[0,0,0],.011,.011,9);
        disk(steel,0,0,0,.024,.035,'x',9);
        fine(()=>disk(black,.018*j,0,0,.012,.013,'x',6))
      });
      const v=new V(),axis=new V(0,0,1);
      links.push(phase=>{
        rail.position.set(.088*j,-L+.086,0).applyQuaternion(arm.quaternion).add(arm.position);
        v.set(.059*j,-.171,0).applyQuaternion(shin.quaternion).add(shin.position).sub(rail.position);
        pin.position.z=v.length();
        rail.quaternion.setFromUnitVectors(axis,v.normalize());
        foot.rotation.x=.2*Math.max(0,sin(phase))*cos(phase)
      });
      ball(arm,0,-.139,0,.116);ball(shin,0,-.015,0,.096)
     }))
   }
   let clock=0;
   parts.head=head;parts.body=torso;
   return (t,m,hot,a,dt)=>{
     if(a)clock+=Math.min(.075,dt||0)*4.7*Math.abs(a.speed||0);
     const p=a?clock:7.8*t,w=m*sin(p),fall=a&&!a.alive?Math.min(1,(a.dieT||0)*2):0;
     const contact=Math.pow(Math.abs(cos(p)),8)*m;
     const drop=a?Math.min(.089,(a.crouch||0)*.56):.042*hot;
     torso.position.set(.026*w,rest+.007*sin(2.3*t)-.019*m-.018*contact+.009*w*w-drop-.326*fall,.021*m*cos(p)+.018*hot);
     torso.rotation.set(.009*sin(2.6*t)+m*.033*sin(2*p-.3)+.065*hot+.19*fall,.037*w,.042*m*cos(p)+.27*fall);
     torso.updateMatrix();
     head.rotation.set((a?clamp(a.hpitch||0,-.18,.24):.041*sin(t*1.72)-.083*hot)-.64*torso.rotation.x,
       (a?clamp(a.hyaw||0,-.66,.66):(.29-.24*hot)*sin(t*1.42))-.71*torso.rotation.y,-.69*torso.rotation.z+.013*sin(2.4*t));
     for(let i=0;i<2;i++)ears[i].rotation.set(-.177*hot-.135*m+.047*sin(2.31*t+i*2)+.055*m*cos(2*p+i),0,(i?-1:1)*(.07+.114*hot));
     tail.rotation.set(.1*m*cos(p-.51)-.12*hot,.111*sin(t*2.83)+.13*w,0);
     for(let i=0;i<4;i++){
       let u=p+((i===0||i===3)?0:PI);
       limbs[i](torso,u+.089*sin(2*u),.136*m,hot,a?.yaw||0,a);
       links[i](u)
     }
     root.rotation.z=.34*fall*(a?.dieRoll<0?-1:1)
   }
 }

  function flight(tool,wasp){
  let {part,root,parts,ball,display}=tool;
  const body=parts.body=group(root,'Flight deck'),vanes=[],pods=[],eye=group(body,'Lens',0,wasp?-.054:-.111,wasp?.282:.342);
  const c=wasp?night:iv,trim=wasp?orange:grey,skins=parts.wakePlates=[],fins=[];
  part(body,'airframe',({plate,box,armor,disk,hoop,rod,joint,wire,local,waves,code,stripes,ribs,bolt,fine})=>{
    if(!wasp){
      armor(jet,[[0,-.116,0,.148,.768,.384],[0,-.037,-.008,.323,.87,.52],[0,.076,-.023,.318,.811,.442]]);
      armor(slate,[[0,-.062,.014,.243,.789,.35],[0,.044,-.017,.314,.801,.39],[0,.092,-.018,.216,.741,.42]]);
      box(metal,0,.101,-.092,.153,.035,.469);
      box(night,0,.013,.407,.188,.133,.129,.27);
      box(iv,0,.033,.435,.189,.114,.095,.26);
      code('GL-04',0,.033,.484,.038,'z',1,jet);
      fine(()=>{
        for(let i=0;i<11;i++)box(i===5?brass:steel,0,.118,.125-i*.037,.121,.012,.019);
        for(let j of [-1,1]){
          bolt(j*.071,.07,.482,.007);
          rod(steel,[j*.083,.113,-.318],[j*.083,.113,.192],.009,.009,6);
          wire(red,[[j*.095,-.041,-.183],[j*.15,-.038,.121],[j*.11,.044,.29]],.007,5)
        }
      });
      for(let j of [-1,1]){
        plate(night,[[.274,-.015],[.225,.056],[.006,.082],[-.166,.021],[-.104,-.055],[.198,-.066]],.153*j,.03,'x',.06);
        fine(()=>{for(let k=0;k<5;k++)box(k===2?rust:grey,.166*j,.014,-.056+k*.036,.022,.086,.016)});
        rod(jet,[j*.094,-.034,.201],[j*.094,-.163,.098],.013);
        rod(jet,[j*.095,-.162,.109],[j*.095,-.162,-.193],.013);
        rod(jet,[j*.096,-.162,-.19],[j*.123,-.02,-.209],.013);
        rod(black,[j*.057,.007,.32],[j*.057,-.095,.44],.034,.031);
        disk(amber,j*.091,-.08,.44,.012,.014);
        box(black,.065*j,-.006,-.436,.106,.094,.048,.327);box(amber,.065*j,-.006,-.464,.071,.029,.012);
        fine(()=>{
          for(let k=0;k<4;k++)box(jet,(.036+k*.02)*j,-.006,-.469,.004,.042,.007);
          for(let h of [-1,1]){
            disk(metal,j*.095,-.16,h*.116-.028,.022,.037,'z',9);
            disk(orange,j*.095,-.16,h*.116-.028,.023,.012,'z',9)
          }
        })
      }
      rod(jet,[0,.126,-.326],[0,.33,-.378],.008,.003);disk(brass,0,.147,-.328,.017,.041,'y')
    }else{
      ribs(metal,[0,0,.063],[0,0,-.253],.091,9);
      armor(jet,[[0,-.107,.194,.082,.372,.43],[0,-.027,.157,.218,.476,.54],[0,.066,.147,.219,.432,.51]]);
      const dart=[[-.113,-.041],[-.106,.151],[-.053,.312],[0,.447],[.053,.312],[.106,.151],[.113,-.041],[.064,-.09],[-.064,-.09]];
      plate(0x3c4045,dart,.057,.026,'y',.047);
      fine(()=>{
        for(let j of [-1,1]){
          for(let k=0;k<9;k++)box(k===3?rust:steel,.042*j,.072,.019+k*.025,.053,.008,.014);
          rod(black,[.031*j,.069,.322],[.068*j,.069,.012],.008,.008,6)
        }
      });
      for(let j of [-1,1]){
        plate(metal,[[j*.081,.004],[j*.163,-.031],[j*.197,.021],[j*.143,.102],[j*.119,.154],[j*.087,.128]],.018,.051,'y',.084);
        fine(()=>{for(let k=0;k<3;k++)rod(steel,[j*.093,.046,k*.03],[j*.158,.045,k*.018],.007,.007,6)});
        rod(amber,[.005*j,.052,.452],[.074*j,.056,.283],.007,.006,6);
        for(let i=0;i<4;i++)box(jet,j*.113,.009,.124+i*.021,.023,.057,.012);
        box(amber,j*.088,.003,.257,.012,.017,.046);
        fine(()=>{
          for(let k=0;k<3;k++)plate(jet,[[.026+k*.037,-.021],[.047+k*.037,-.021],[.065+k*.037,.032],[.043+k*.037,.032]],.106*j,.015,'x',0);
          rod(steel,[.096*j,-.028,.126],[.041*j,-.071,.321],.01,.007,6)
        })
      }
      for(let i=0;i<4;i++){
        const z=-.162-i*.062;
        disk(jet,0,0,z,.089,.068,'z',10);
        disk(i%2?0xe19c33:night,0,0,z,.109,.057,'z',10,.103);
        fine(()=>{
          hoop(metal,0,0,z-.025,.104,.009,.008,'z',10);
          for(let j of [-1,1])plate(i%2?night:yellow,[[z-.024,.033],[z-.008,.033],[z+.023,-.033],[z+.008,-.033]],.103*j,.009,'x',0)
        })
      }
      box(jet,0,0,-.409,.157,.118,.124,.31);
      box(orange,0,0,-.461,.129,.085,.025);
      box(black,0,0,-.474,.11,.07,.011);
      for(let i=-1;i<=1;i++)box(i?amber:sun,0,.018*i,-.482,.074,.009,.01);
      box(night,0,.093,-.342,.094,.036,.091)
    }
  });
  for(let j of [-1,1]){
   const ear=group(body,'Rudder '+j,(wasp?.081:.115)*j,wasp?.004:.089,wasp?-.387:-.326);
   fins.push(ear);
   part(ear,'tail vane '+j,({plate,disk,box,fine})=>{
     disk(jet,0,0,0,.028,.051,'x',8);
     if(wasp){
       plate(red,[[-.041,-.023],[.093,.008],[-.032,.142],[-.091,.148]],0,.023,'x',.098);
       fine(()=>{
         plate(0xb63616,[[.023,.027],[.053,.025],[-.041,.122],[-.068,.122]],j*.012,.005,'x',0);
         plate(yellow,[[-.087,.12],[-.013,.117],[-.029,.133],[-.09,.133]],0,.024,'x',0)
       })
     }else{
       plate(iv,[[-.077,-.016],[.072,.004],[-.067,.185],[-.126,.182]],0,.036,'x',.094);
       plate(red,[[-.053,.161],[-.034,.133],[-.111,.133],[-.119,.161]],0,.037,'x',0);
       fine(()=>plate(night,[[-.061,.014],[.039,.016],[-.032,.094],[-.094,.094]],.018*j,.004,'x',0))
     }
     fine(()=>disk(steel,.025*j,0,0,.016,.007,'x',7))
   });
   skins.push(part(body,'wing panel '+j,({plate,bolt,box,stripes,waves,fine})=>{
     if(wasp){
       let q=[[j*.085,.001],[j*.193,-.048],[j*.231,.015],[j*.173,.088],[j*.124,.229],[j*.089,.156]];
       plate(rust,q,.042,.027,'y',.084);
       plate(orange,q.map(([x,z])=>[x*.937,z-.003]),.059,.021,'y',.103);
       fine(()=>{
         bolt(j*.142,.07,.029,.01,'y');
         for(let k of [0,1])plate(jet,[[j*.171,-.018+k*.025],[j*.205,-.014+k*.025],[j*.201,-.004+k*.025],[j*.168,-.011+k*.025]],.07,.003,'y',0)
       })
     }else{
       let q=[[-.171,.023],[-.082,.078],[.202,.064],[.272,.013],[.22,-.044],[-.124,-.048]];
       plate(iv,q,.171*j,.025,'x',.072);
       fine(()=>{
         plate(night,[[-.069,.046],[.092,.042],[.097,-.027],[-.076,-.03]],.184*j,.004,'x',0);
         waves(.015,.006,.187*j,.103,'x');
         stripes(.163,.009,.184*j,.021,.069,'x',j,orange,2);
         for(let z of [-.109,.225])bolt(.182*j,.015,z,.008,'x',j)
       })
     }
   }))
  }
  skins.push(part(body,'flight cover',({box,armor,plate,waves,code,bolt,stripes,fine,disk,local})=>{
    if(wasp){
      const cap=[[-.108,-.047],[-.102,.151],[-.049,.312],[0,.447],[.049,.312],[.102,.151],[.108,-.047],[.055,-.083],[-.055,-.083]];
      plate(night,cap,.08,.022,'y',.057);
      local([0,.092,.12],[-PI*.5,0,0],()=>code('WSP-07',0,0,0,.031,'z',1,white));
      waves(0,.011,.092,.081,'y');
      for(let j of [-1,1]){
        plate(red,[[.052*j,.255],[.007*j,.332],[.003*j,.312],[.048*j,.247]],.092,.003,'y',0);
        fine(()=>{
          bolt(j*.082,.091,.015,.007,'y');
          plate(0x222830,[[j*.071,.163],[j*.091,.144],[j*.037,.313],[j*.024,.323]],.092,.003,'y',0)
        })
      }
    }else{
      armor(white,[[0,.054,-.017,.327,.767,.397],[0,.112,-.018,.226,.758,.49],[0,.124,-.014,.186,.696,.41]]);
      box(steel,0,.124,-.073,.18,.022,.506);box(iv,0,.133,-.083,.155,.014,.479);
      box(jet,0,.146,-.095,.146,.031,.088);box(amber,0,.15,-.049,.108,.012,.009);
      for(let j of [-1,1]){
        plate(red,[[j*.076,.043],[j*.076,.091],[0,.156],[0,.106]],.141,.003,'y',0);
        fine(()=>{
          for(let k=0;k<6;k++)box(night,.042*j,.14,-.291+k*.02,.051,.007,.009);
          for(let z of [-.272,-.031,.166])bolt(.102*j,.109,z,.01,'y')
        })
      }
    }
  }));
  part(eye,'optics',({disk,box,hoop,joint,plate,rod,fine})=>{
    if(!wasp){
      for(let [r,c,z,h]of [[.107,jet,.016,.196],[.112,metal,.064,.03],[.095,brass,.108,.028],[.085,jet,.134,.038],[.068,steel,.155,.014],[.057,night,.162,.015],[.038,aqua,.174,.011],[.023,[.10,1.21,2.24],.181,.009],[.011,[2.27,4.,4.],.189,.01]])disk(c,0,0,z,r,h,'z',16);
      fine(()=>{
        hoop(night,0,0,.168,.047,.013,.017,'z',20);
        hoop([.03,.83,1.34],0,0,.177,.042,.0027,.004,'z',20);
        hoop(black,0,0,.18,.022,.007,.007,'z',16);
        disk([.06,.53,1.53],0,0,.19,.017,.003,'z',14);disk([1.86,3.4,4.],.006,.007,.192,.005,.002,'z',10);
        for(let j of [-1,1]){
           disk(metal,.102*j,.004,.008,.043,.028,'x',12);
           disk(brass,.117*j,.004,.008,.026,.008,'x',10);
           disk(jet,.123*j,.004,.008,.014,.006,'x',8)
        }
      });
      for(let i=0;i<12;i++){
        let a=i*PI/6;disk(grey,.078*cos(a),.078*sin(a),.155,.005,.01,'z',6)
      }
    }else{
      plate(jet,[[-.083,.112],[.083,.112],[.044,-.061],[0,-.099],[-.044,-.061]],.092,.057);
      for(let i=0;i<6;i++)for(let j=-2;j<=2;j++){
        const u=(j+(i%2)*.5)*.0197;
        if(Math.abs(u)>.055-i*.0089)continue;
        disk(i>=2&&i<=3&&Math.abs(u)<.017?sun:i===0?[2.71,.67,.013]:amber,u,.03-i*.0173,.124,.0096,.014,'z',6)
      }
      for(let j of [-1,1]){
        rod(night,[.069*j,.069,.129],[.018*j,-.095,.126],.012,.012,8);
        rod(steel,[.067*j,.068,.139],[.018*j,-.092,.136],.006,.004,6);
        fine(()=>{
          plate(red,[[.069*j,.03],[.092*j,.05],[.047*j,-.06],[.027*j,-.086]],.111,.018,'z',.08);
          for(let k=0;k<3;k++)disk(brass,j*(.066-.011*k),.04-k*.04,.143,.005,.003,'z',6)
        })
      }
    }
  });
  ball(eye,0,0,.087,wasp?.089:.111,true);
  ball(body,0,0,wasp?.136:.123,wasp?.141:.179);
  ball(body,0,0,-.201,wasp?.136:.186);
  ball(body,0,0,-.34,.101);
  for(let j of [-1,1])for(let front of [true,false]){
    const id=(front?'ahead':'aft')+j,x=j*(wasp?(front?.285:.247):.372),z=wasp?(front?.159:-.236):(front?.204:-.219);
    const r=wasp?(front?.17:.135):.19,width=wasp?.024:.035,d=wasp?.05:.086;
    const axle=group(body,id,x,0,z),rotor=group(axle,'Rotor');
    part(axle,id+' nacelle',({box,hoop,disk,rod,plate,bolt,fine,local})=>{
      rod(black,[-x*.98,-.024,-z*.47],[-x*.34,-.024,0],.041,.039);
      rod(trim,[-x*.78,.011,-z*.39],[-x*.47,.011,-z*.123],.024,.018);
      hoop(wasp?jet:iv,0,0,0,r,width,d,'y',28);
      hoop(steel,0,-d*.43,0,r+.001,width+.002,.011,'y',28);
      hoop(jet,0,d*.23,0,r-width*.46,.007,d*.63,'y',28);
      hoop(wasp?night:orange,0,d*.53,0,r,width*.59,.009,'y',28);
      for(let i=0;i<4;i++){
        let a=i*PI/2;
        hoop(wasp?orange:night,0,d*.549,0,r,width*.64,.012,'y',4,a-.49,a-.098);
        if(!wasp){
         hoop(night,0,0,0,r+width*.5,.006,d*.814,'y',5,a-.49,a-.098);
         hoop(amber,0,.007,0,r+width*.59,.007,.015,'y',3,a-.381,a-.203)
        }
        rod(jet,[0,-d*.33,0],[r*cos(a),-d*.33,r*sin(a)],.009,.007,6);
        fine(()=>{for(let h=0;h<4;h++)bolt(r*cos(a+h*.37),d*.633,r*sin(a+h*.37),.0042,'y')})
      }
      fine(()=>{
        for(let k=0;k<4;k++){
          let a=k*PI*.5;
          hoop(wasp?0x414454:0x77736e,0,-d*.29,0,r+width*.49,.004,.007,'y',5,a-.034,a+.944);
          hoop(wasp?orange:grey,0,0,0,r+width*.47,.007,d*.77,'y',2,a+.21,a+.28);
          if(wasp)hoop(orange,0,-.002,0,r+width*.52,.004,.018,'y',3,a-.431,a-.157);
          else for(let k=0;k<3;k++)hoop(jet,0,0,0,r+width*.51,.004,.039,'y',1,a+.5+k*.078,a+.542+k*.078)
        }
        disk(jet,0,-d*.46,0,.038,.018,'y',10);
        disk(brass,0,-d*.46-.01,0,.023,.007,'y',10)
      });
      disk(metal,0,0,0,.032,d*.98,'y')
    });
    part(rotor,id+' blades',({local,disk,plate,box,hoop,fine})=>{
      disk(jet,0,.014,0,.042,.033,'y',12,.037);disk(steel,0,.034,0,.028,.012,'y',12);
      disk(brass,0,.041,0,.012,.007,'y',8);
      fine(()=>{
        hoop(wasp?red:steel,0,.029,0,.041,.005,.008,'y',12);
        disk(black,0,.046,0,.007,.004,'y',6)
      });
      let count=wasp?3:5;
      for(let i=0;i<count;i++)local([0,.007,0],[.205,i*TAU/count,0],()=>{
        plate(night,[[.02,-.014],[r*.67,-.025],[r-width*.69,-.016],[r-width*.68,.001],[.064,.014],[.025,.016]],0,.007,'y',0);
        box(wasp?orange:slate,r*.81,.005,-.011,.005,.002,.023)
      })
    });
    ball(axle,0,0,0,(wasp?r:.211)*.91);vanes.push(rotor);pods.push(axle)
  }
  let spin=0;
  return (t,move,hot,a,dt)=>{
     root.position.y=display?(wasp?.317:.39)+.016*sin(t*2.35)+.021*move*cos(t*4):0;
     body.rotation.set(display?.027*sin(1.63*t)+move*.19+hot*(wasp?.25:.05):0,display?.091*sin(1.7*t)+move*.19*sin(2*t):0,display?.035*cos(1.8*t)+move*.153*cos(2*t):0);
     eye.rotation.x=wasp?0:(a?clamp(a.rig.bones.ball.rotation.x,-.54,.56):.087+.103*cos(t*1.41)-.112*hot);
     eye.rotation.y=wasp?0:(a?clamp(a.rig.bones.gimbalYaw.rotation.y,-.517,.517):(.39-.31*hot)*sin(t*1.47));
     if(a)spin+=(dt||0)*(a.alive?1+.22*move+.27*hot:.31);
     else spin=t;
     let bank=sin(t*(wasp?4.72:1.73))*.053;
     for(let i=0;i<2;i++){
        let j=i?1:-1;
        fins[i].rotation.set((wasp?-.15:-.05)*hot+.027*cos(t*3.1),.047*sin(2.1*t)+bank*move,j*(wasp?-.157-.208*hot:-.027-.053*move)+bank);
     }
     for(let [j,v]of vanes.entries()){
       let pitch=wasp?.119*move+.146*hot:.036*move-.048*hot;
       pods[j].rotation.set((j%2?-.42:1)*pitch+.019*sin(3.14*t+j),0,(j<2?-1:1)*(wasp?.091:.044)+bank*move);
       v.rotation.y=(j===0||j===3?1:-1)*spin*(wasp?25.3:14.5)*(1+.015*j);
       v.visible=!a||a.alive||j!==a.lostRotor
     }
  }
 }

  function tower(tool){
  const {root,part,ball,parts}=tool;
  const plates=parts.wakePlates=[],spindle=group(root,'T-06 / traverse ring',0,.512,0);
  part(spindle,'traverse collar',({disk,hoop,local,plate,fine,bolt})=>{
    disk(black,0,.022,0,.231,.128,'y',16);
    fine(()=>{
      hoop(steel,0,-.037,0,.246,.04,.026,'y',24);
      hoop(brass,0,.074,0,.233,.021,.027,'y',24);
      for(let i=0;i<12;i++)local([0,0,0],[0,i*PI/6,0],()=>{
        plate(night,[[-.044,-.026],[-.044,.05],[-.03,.066],[.032,.066],[.044,.05],[.044,-.026]],.224,.053,'z',0);
        disk(i%3===0?gold:metal,0,.032,.25,.019,.012,'z',6);
        bolt(0,-.004,.255,.01)
      })
    })
  });
  const tr=parts.head=group(root,'T-06 / bearing',0,.929,0);
  const tilt=group(tr,'Eye housing',0,.013,.028),radar=group(tr,'Search array',0,.402,-.013),sleeves=[];
  part(root,'column',({armor,box,plate,rod,disk,hoop,bolt,local,joint,stripes,fine})=>{
    for(let [r,h,d,c]of [[.247,.097,.14,night],[.31,.155,.091,jet],[.346,.222,.122,steel],[.309,.292,.061,jet],[.274,.352,.075,metal],[.269,.403,.023,amber],[.286,.445,.062,jet],[.225,.545,.155,steel],[.236,.604,.044,brass],[.224,.647,.055,jet],[.26,.714,.085,metal]]){
      disk(c,0,h,0,r,d,'y',18)
    }
    for(let i=0;i<12;i++)local([0,0,0],[0,i*PI/6,0],()=>{
      fine(()=>{
        plate(steel,[[-.057,.195],[-.057,.27],[-.044,.281],[.044,.281],[.057,.268],[.057,.195]],.331,.039,'z',0);
        disk(jet,0,.238,.35,.019,.009,'z',8);
        disk(grey,0,.238,.357,.014,.012,'z',6)
      });
      box(steel,0,.356,.282,.112,.103,.057,.14);bolt(0,.35,.313,.008)
    });
    for(let j=0;j<3;j++)local([0,0,0],[0,PI*(2*j+1)/3,0],()=>{
      plate(night,[[.169,.341],[.326,.371],[.771,.196],[.815,.076],[.658,.05],[.201,.139]],0,.269,'x',.064);
      fine(()=>{
        plate(black,[[.232,.32],[.36,.353],[.763,.201],[.744,.158],[.311,.231]],0,.26,'x',.066);
        for(let sign of [-1,1]){
          rod(steel,[.127*sign,.297,.316],[.127*sign,.165,.691],.018,.018,8);
          rod(jet,[.127*sign,.32,.259],[.127*sign,.268,.444],.022,.031,8);
          rod(brass,[.127*sign,.267,.432],[.127*sign,.252,.468],.029,.029);
          disk(steel,.121*sign,.118,.702,.059,.046,'x',10);
          bolt(.143*sign,.118,.702,.019,'x',sign)
        }
        for(let i of [-1,1]){
          box(metal,i*.098,.037,.911,.11,.054,.071,.294);
          box(steel,i*.098,.051,.937,.093,.017,.041,.37)
        }
      });
      plate(iv,[[.281,.343],[.292,.398],[.376,.397],[.764,.228],[.735,.164]],0,.215,'x',.065);
      for(let d of [-1,1]){
        for(let l=0;l<3;l++){
          const z=.342+l*.081;
          plate(yellow,[[z,.143],[z+.044,.134],[z+.13,.285-l*.034],[z+.084,.299-l*.034]],.136*d,.006,'x',0)
        }
        bolt(d*.141,.243,.317,.011,'x',d)
      }
      armor(jet,[[0,.003,.757,.394,.387,.301],[0,.058,.757,.413,.391,.34],[0,.104,.757,.369,.329,.451]]);
      armor(red,[[0,.091,.758,.333,.274,.24],[0,.187,.736,.274,.204,.3],[0,.232,.73,.208,.148,.41]]);
      box(steel,0,.236,.725,.174,.017,.106);
      for(let j of [-1,1]){
        rod(brass,[.052*j,.245,.713],[.052*j,.285,.713],.014);bolt(.09*j,.168,.855,.011)
      }
      rod(brass,[-.052,.285,.713],[.052,.285,.713],.015)
    })
  });
  part(tr,'console',({box,armor,plate,rod,disk,wire,bolt,waves,code,stripes,fine,joint})=>{
    armor(night,[[0,-.254,0,.627,.526,.32],[0,-.163,0,.807,.711,.336],[0,.129,-.034,.837,.714,.265],[0,.232,-.036,.679,.653,.27]]);
    armor(iv,[[0,.149,-.036,.811,.696,.24],[0,.191,-.028,.815,.698,.25],[0,.249,-.023,.668,.611,.36]]);
    box(brass,0,.257,-.192,.348,.039,.127);box(night,0,.28,-.182,.343,.048,.132);
    for(let j of [-1,1]){
      const flank=[[-.444,-.117],[-.445,.143],[-.327,.219],[.171,.228],[.348,.109],[.358,-.094],[.162,-.202],[-.344,-.197]];
      plate(iv,flank,.37*j,.151,'x',.04);
      plate(jet,[[-.392,-.116],[-.395,.144],[-.264,.188],[.083,.182],[.158,-.001],[.073,-.181],[-.321,-.174]],.449*j,.028,'x',.089);
      fine(()=>{
        for(let i=0;i<4;i++)box(metal,.464*j,-.089+.055*i,-.066,.024,.029,.186);
        for(let k of [-1,1])disk(brass,.467*j,.12*k,-.075,.023,.013,'x',6)
      });
      plate(steel,[[-.469,-.101],[-.475,.098],[-.392,.185],[-.255,.165],[-.216,.08],[-.237,-.129],[-.361,-.17]],j*.46,.083,'x',.09);
      box(black,.504*j,.009,-.349,.028,.252,.161,.23);
      for(let i=0;i<5;i++)box(steel,.519*j,-.116+i*.058,-.35,.034,.017,.189);
      stripes(.228,.064,.449*j,.04,.177,'x',1,red);
      box(black,j*.175,.008,-.397,.278,.301,.104,.281);
      for(let k=0;k<6;k++)box(steel,j*.175,-.086+k*.038,-.452,.227,.016,.018);
      box(amber,j*.176,-.116,-.459,.159,.017,.019);
      wire(black,[[.145*j,-.186,-.38],[.166*j,-.319,-.355],[.144*j,-.381,-.135]],.023);
      rod(brass,[.263*j,.197,.028],[.263*j,.294,.028],.023);
      rod(brass,[.263*j,.294,.028],[.263*j,.294,.14],.023);
      rod(brass,[.263*j,.294,.14],[.263*j,.199,.14],.023)
    }
    fine(()=>{
      disk(steel,0,.314,-.011,.101,.079,'y',18);
      disk(brass,0,.34,-.011,.104,.022,'y',18);
      box(black,.019,.26,-.024,.29,.031,.23,.267);
      for(let j of [-1,1]){
        box(night,j*.162,.216,-.328,.211,.112,.079,.41);
        for(let k=0;k<3;k++)box(steel,j*(.103+k*.058),.227,-.356,.029,.071,.039);
        box(black,j*.31,.109,.343,.064,.09,.075,.25);
        bolt(j*.325,.109,.386,.016)
      }
      disk(silver,-.269,.336,-.233,.033,.029,'y',12);
      disk(black,.257,.321,-.214,.056,.017,'y',12)
    });
    disk(night,0,.309,-.011,.088,.124,'y',12);
    disk(brass,0,.363,-.011,.068,.071,'y',12);
    disk(jet,.257,.281,-.214,.062,.083,'y',12);
    disk(amber,.257,.345,-.214,.045,.089,'y',12,.039);
    disk(brass,.257,.397,-.214,.041,.018,'y',12);
    disk(black,-.269,.292,-.233,.027,.116,'y');
    rod(metal,[-.269,.29,-.233],[-.269,.526,-.24],.008,.004);
    disk(amber,-.269,.531,-.24,.006,.02,'y')
  });
  for(let j of [-1,1]){
    plates.push(part(tr,(j<0?'L':'R')+' / panel',({plate,box,local,bolt,waves,code,fine})=>{
      let shell=[[-.284,-.126],[-.281,.121],[-.198,.207],[.089,.197],[.168,.076],[.139,-.114],[.025,-.196],[-.216,-.19]];
      plate(steel,shell,.474*j,.037,'x',.097);
      plate(night,shell.map(([z,y])=>[z*.941,y*.916]),.491*j,.029,'x',.07);
      waves(-.064,.083,.5065*j,.164,'x');
      code('T-06',-.068,-.052,.507*j,.071,'x',-j);
      fine(()=>{
        for(let [z,y] of [[.103,.059],[.069,-.103],[-.193,.111],[-.19,-.116]])bolt(j*.507,y,z,.012,'x',j);
        box(slate,j*.503,-.143,-.053,.019,.019,.18)
      })
    }))
  }
  plates.push(part(tilt,'armoured brow',({box,bolt,plate,local,rod,fine})=>{
    plate(white,[[-.264,.227],[-.209,.292],[.206,.291],[.264,.227],[.202,.164],[-.201,.164]],.404,.227,'z',.072);
    plate(night,[[-.166,.225],[-.121,.266],[.123,.266],[.166,.225],[.114,.189],[-.117,.189]],.518,.027,'z',.11);
    fine(()=>{
      for(let j of [-1,1]){
        bolt(.193*j,.229,.519,.014);
        for(let k=0;k<3;k++)box(steel,.054*j,.287,.348+k*.041,.096,.026,.019)
      }
      box(brass,0,.224,.535,.156,.027,.012);
      box(amber,0,.225,.542,.118,.012,.006)
    })
  }));
  const focus=group(tilt,'T-06 / focus ring',0,.066,.536);
  part(focus,'focus iris',({hoop,box,disk,local,fine})=>{
    hoop(black,0,0,.008,.127,.035,.042,'z',16);
    fine(()=>{
      hoop(steel,0,0,.029,.118,.018,.023,'z',24);
      hoop(gold,0,0,.031,.083,.007,.02,'z',24);
      for(let i=0;i<8;i++)local([0,0,0],[0,0,i*PI/4],()=>{
        box(i%2?grey:slate,0,.131,.028,.059,.039,.051,.278);
        disk(black,0,.129,.053,.011,.01,'z',6);
        disk(brass,0,.128,.058,.007,.007,'z',6)
      })
    })
  });
  part(tilt,'eye',({box,disk,plate,bolt,hoop,armor,local,stripes,fine})=>{
    armor(iv,[[0,-.233,.271,.537,.277,.36],[0,-.122,.288,.71,.362,.297],[0,.096,.274,.737,.311,.316],[0,.202,.26,.591,.309,.356]]);
    box(night,0,-.089,.432,.471,.222,.138,.35);
    box(jet,0,.076,.409,.375,.235,.133,.317);
    box(steel,0,.203,.368,.376,.047,.215,.316);
    fine(()=>{
      box(jet,0,.184,.445,.28,.041,.164,.341);
      for(let j of [-1,1]){
        plate(night,[[.18,.17],[.301,.139],[.355,.024],[.31,-.114],[.223,-.156],[.174,-.07]].map(([x,y])=>[x*j,y]),.397,.119,'z',.139);
        box(jet,j*.251,-.113,.447,.102,.055,.046);
        box(steel,j*.245,.098,.457,.142,.044,.063);
        for(let k=0;k<2;k++)bolt(j*(.212+.067*k),.099,.493,.009);
        disk(jet,j*.261,-.17,.409,.041,.067,'z',8);
        bolt(j*.261,-.17,.444,.018)
      }
    })
    for(let j of [-1,1]){
     box(iv,j*.259,.006,.44,.144,.158,.057,.29);
     stripes(j*.259,.002,.471,.021,.095,'z',1,orange);
     bolt(j*.203,.164,.428,.01);bolt(j*.191,-.142,.504,.011);
     box(amber,j*.246,-.111,.47,.07,.019,.016)
    }
    for(let [z,r,d,c]of [[.454,.139,.11,black],[.513,.121,.037,steel],[.539,.101,.032,brass],[.558,.085,.014,jet],[.567,.07,.016,[1.6,.59,.071]],[.58,.054,.017,amber],[.59,.033,.015,sun]])disk(c,0,.066,z,r,d,'z',18);
    hoop(amber,0,.066,.561,.097,.008,.015,'z',22);
    fine(()=>{
      hoop(jet,0,.066,.583,.049,.009,.012,'z',22);
      hoop(gold,0,.066,.597,.026,.008,.008,'z',22);
      for(let j of [-1,1])box(night,j*.302,.018,.472,.014,.117,.022)
    })
  });
  for(let j of [-1,1]){
    let sleeve=group(tilt,'Emitter cap',j*.135,-.108,.479);sleeves.push(sleeve);
    part(sleeve,'tube',({disk,box})=>{
      for(let [z,r,d,c]of [[.048,.079,.124,metal],[.136,.069,.086,jet],[.177,.066,.037,steel],[.209,.057,.055,jet],[.24,.058,.016,brass],[.252,.054,.014,night],[.262,.038,.009,black]])disk(c,0,0,z,r,d,'z',12);
      for(let i of [-1,1])box(amber,i*.069,0,.123,.007,.012,.07)
    })
  }
  part(radar,'sweep',({box,bolt,disk,fine,plate})=>{
    fine(()=>{
      for(let j of [-1,1]){
        box(steel,.206*j,.014,0,.052,.088,.108,.283);
        box(jet,.1*j,.019,.05,.104,.031,.019);
        plate(slate,[[.047,-.035],[.085,.084],[.127,.084],[.174,-.023]].map(([x,y])=>[x*j,y]),-.016,.091,'z',.167)
      }
      disk(jet,0,.013,0,.078,.088,'y',12);
      disk(grey,0,.058,0,.059,.038,'y',12);
      disk(night,0,.086,0,.043,.026,'y',8)
    })
    box(night,0,.025,0,.683,.084,.093,.233);
    for(let j of [-1,1]){
      box(orange,j*.337,.026,0,.027,.072,.089);box(amber,j*.352,.026,0,.009,.041,.055);
      for(let k=0;k<4;k++)bolt(j*(.091+.069*k),.029,.05,.006)
    }
  });
  ball(root,0,.276,0,.337);ball(root,0,.555,0,.262);
  ball(tr,0,.025,0,.399);ball(tilt,0,.062,.546,.143,true);
  for(let j of [-1,1]){ball(tr,j*.301,0,-.146,.244);ball(tilt,j*.16,-.074,.34,.16)}
  return (t,move,hot,a)=>{
    tr.rotation.y=a?a.yaw:(.14+move*1.061)*sin(t*1.09)*(1-hot)+hot*.216*sin(t*2.15);
    tr.rotation.z=a&&!a.alive?Math.min(.33,a.dieT*.38):0;
    tilt.rotation.x=a?a.pitch:-.014+.039*sin(1.7*t)-move*.108*sin(2.31*t)-hot*.087;
    const live=!a||a.alive;
    if(live){
      const charge=.5-.5*cos(4.8*t);
      radar.rotation.y=t*1.3+move*1.11*sin(t)+.247*sin(t*2.6);
      spindle.rotation.y=-tr.rotation.y*.53;
      focus.rotation.z=.31*sin(1.82*t)+hot*.71*(charge-.5);
      focus.position.z=.529+.012*hot*charge;
      radar.rotation.x=.029*sin(2.35*t)
    }
    for(let j=0;j<2;j++)sleeves[j].position.z=.479-(a?(j?a.recR:a.recL)*.057:hot*.061*Math.pow(Math.max(0,cos(14*t+j*PI)),4))
  }
 }

  function install(actor){
   const key=actor.type,model=build(key),host=actor.rig.group;
   // Old skeletons keep their AI state and contact probes, only the new chassis enters the draw list.
   const source=host.children.slice();
   host.add(model.root);actor.rig.visual=model;
   model.root.scale.setScalar(1/host.scale.x);
   const awake=actor._activate,update=actor._update;
   let signal=0;
   function pose(k){
     for(const q of source)q.visible=false;
     const hot=actor.arming||actor.atk==='tele'||actor.atk==='burst'||actor.es==='tele'||actor.es==='burst'||actor.mode==='engage'&&actor.los;
     signal+=Math.min(1,k*9)*((hot&&actor.alive?1:0)-signal);
     const speed=actor.alive?Math.min(1,Math.abs(actor.speed||0)/(key==='warden'?1.72:2.9)):0;
     model.show(n.time.t+(actor.id||0)*.62,speed,signal,actor,k);
     if(key==='warden'&&actor.alive){
        model.parts.head.getWorldPosition(actor.headPos)
     }
     if(n.camera)model.lod(actor.pos.distanceToSquared(n.camera.position)>(n.quality?.name==='low'?144:400))
   }
   actor._activate=function(pos,opts){awake.call(actor,pos,opts);signal=0;pose(.001)};
   actor._update=function(k){update.call(actor,k);if(actor.active)pose(k)};
   actor._raycast=function(ro,dir,far,result){
     if(!actor.alive)return false;
     host.updateWorldMatrix(true,true);
     let hit=false;
     for(const q of model.zones){
       q.v.copy(q.point).applyMatrix4(q.node.matrixWorld);
       if(KS(ro,dir,q.v,q.r,far,result)){hit=true;result.enemy=actor;result.part=q.weak?'weak':'body'}
     }
     return hit
   };
 }

 return {build,install}
}

// One set of values drives the live actors, wave director, player recovery and menu.
