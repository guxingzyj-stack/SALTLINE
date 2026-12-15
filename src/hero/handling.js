// RC16. A clip is sampled from the game's clock by both the field and the
// fitting room. Coordinates are in the suit's 820-unit bind space. The moving
// panel is the tagged portion of the selected game mesh, not a second copy.
function slHandlingProfile(entry){
 const category=entry.type==='rifle'?
  ({1:'compact',2:'carbine',5:'under'}[entry.group]||'rifle'):
  (entry.type==='railgun'&&entry.group===4?'marksman':entry.type);
 return slHandlingStyles[category]||slHandlingStyles.rifle;
}
const slHandlingStyles={
 // Rest offsets, raised pose (pitch/yaw/roll), free-hand turn, transfer path,
 // and palm rotation all describe the original SALTLINE game characters.
 compact:{hold:[5,-3,15],raise:[.14,-.08,.89],shift:[-17,-17,8],hand:-1.14,hip:[145,451,67],sweep:[38,25],bias:.06,brace:.08},
 carbine:{hold:[0,1,5],raise:[.28,.09,.63],shift:[-15,-9,21],hand:-1.06,hip:[169,440,73],sweep:[46,27],bias:.00,brace:.12},
 rifle:{hold:[0,0,0],raise:[.37,-.09,.55],shift:[-16,-12,19],hand:-1.22,hip:[158,429,61],sweep:[39,39],bias:-.04,brace:.13},
 under:{hold:[-4,-8,-4],raise:[.53,-.18,.40],shift:[-22,-22,31],hand:-1.04,hip:[173,446,75],sweep:[53,43],bias:-.07,brace:.18},
 marksman:{hold:[-1,3,-5],raise:[.44,.18,.39],shift:[-8,-23,28],hand:-1.32,hip:[150,430,80],sweep:[44,24],bias:-.08,brace:.19},
 pistol:{hold:[22,-6,65],raise:[.13,.27,1.06],shift:[-8,10,-18],hand:-.65,hip:[137,465,77],sweep:[27,19],bias:.09,brace:.05},
 shotgun:{hold:[-3,-7,3],raise:[.85,-.17,.23],shift:[-18,-25,23],hand:-.42,hip:[164,453,64],sweep:[48,19],bias:.07,brace:.14},
 railgun:{hold:[-4,1,-7],raise:[.72,.24,.34],shift:[-6,-19,33],hand:-.92,hip:[133,459,88],sweep:[49,15],bias:-.09,brace:.17},
 lmg:{hold:[-6,-13,-9],raise:[.31,-.34,.42],shift:[-18,-26,25],hand:-.48,hip:[177,444,83],sweep:[55,54],bias:-.10,brace:.25}
};
const slHandlingMetrics=new WeakMap();
function slArtBindings(T,geo,origin,scale,support,short){
 let cached=slHandlingMetrics.get(geo);
 if(cached)return cached;
 const V=T.Vector3, p=geo.attributes.position,tag=geo.attributes.btPanel;
 const bounds=new T.Box3(),point=new V();
 let underside=Infinity;
 for(let i=0;i<p.count;i++){
  point.fromBufferAttribute(p,i).sub(origin).multiplyScalar(scale);
  if(tag.getX(i)>.5)bounds.expandByPoint(point);
  else if(Math.abs(point.x-support.x)<10&&Math.abs(point.z)<16&&point.y>support.y-23)
   underside=Math.min(underside,point.y);
 }
 if(bounds.isEmpty())throw Error('Missing animated region on '+geo.name);
 const size=bounds.getSize(new V()),centre=bounds.getCenter(new V());
 // Sample the contour at the palm. Curved designs have a noticeably different
 // centre here than at the midpoint of the entire bounding box.
 const y=bounds.min.y+Math.min(22,size.y*.39);
 let low=Infinity,high=-Infinity;
 for(let i=0;i<p.count;i++)if(tag.getX(i)>.5){
  point.fromBufferAttribute(p,i).sub(origin).multiplyScalar(scale);
  if(Math.abs(point.y-y)<Math.max(4,.11*size.y)){low=Math.min(low,point.x);high=Math.max(high,point.x)}
 }
 if(low<=high)centre.x=.38*centre.x+.31*(low+high);
 centre.y=y;centre.z-=Math.max(0,size.z*.5-11);
 const palm=short?new V(9,-10,-12):support.clone();
 if(!short&&isFinite(underside))palm.y+=Math.max(-11,Math.min(4,underside+6-palm.y));
 cached={palm,centre,size,pivot:centre.clone().multiplyScalar(1/scale).add(origin)};
 slHandlingMetrics.set(geo,cached);
 return cached;
}

// Move only the art layer marked by the original artists. Fragment UVs and
// finishes stay in bind space, including the first frame after an interruption.
function slPanelShader(source){
 return source.replace('void main(){',`
 attribute float btPanel;
 uniform mat4 slCarry;
 void main(){
  vec3 moving=btPanel>.5?(slCarry*vec4(position,1.)).xyz:position;
  vec3 movedN=btPanel>.5?mat3(slCarry)*normal:normal;
 `).replace('modelViewMatrix*vec4(position,1.)','modelViewMatrix*vec4(moving,1.)')
   .replace('normalMatrix*normal','normalMatrix*movedN');
}
function slPanelRig(T,anchor,item,hand){
 const matrix=new T.Matrix4(),toCentre=new T.Matrix4(),local=new T.Matrix4();
 const p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3(),zero=new T.Quaternion();
 function update(art,grab,amount,weight){
  anchor.visible=!!art&&amount>0&&weight>0;
  if(!anchor.visible){matrix.identity();return}
  // This child is a transform socket. Its mesh is rendered in the item's
  // single draw call, with this matrix converting wrist space to model space.
  anchor.quaternion.copy(grab).invert();
  anchor.scale.copy(item.scale);
  hand.updateMatrix();anchor.updateMatrix();item.updateMatrix();
  local.multiplyMatrices(hand.matrix,anchor.matrix);
  matrix.copy(item.matrix).invert().multiply(local);
  if(weight<1){
   matrix.decompose(p,q,s);
   p.lerpVectors(art.pivot,p,weight);
   q.slerp(zero,1-weight);
   matrix.compose(p,q,s);
  }
  toCentre.makeTranslation(-art.pivot.x,-art.pivot.y,-art.pivot.z);
  matrix.multiply(toCentre);
 }
 return {matrix,update};
}

// A keyed grip, twist and release for the left glove. Its finger pads and
// knuckle plates are contiguous vertex islands of the original indexed mesh.
// Only that glove receives this vertex program. The common geometry is read-only.
function slGloveMaterial(T,source,flex){
 const shader=source.vertexShader.replace(/\bposition\b/g,'gloveP').replace(/\bnormal\b/g,'gloveN')
 .replace('void main(){',`
 uniform vec2 slFlex;
 void main(){
  vec3 gloveP=position,gloveN=normal;
  int idx=gl_VertexID;
  if(idx>=240){
   bool thumb=idx>=2560;
   int part=(idx-240)%580;
   float digit=float((idx-240)/580);
   float openAmount=slFlex.x*(.94+.036*digit);
   float angle=thumb?-.49*slFlex.x-.21*slFlex.y:.47*openAmount+.19*slFlex.y;
   // Rotate each distal joint about its own hinge before the common
   // knuckle turn. Plates stay attached to the middle segment.
   if(!thumb&&part>=140){
    float outer=part>=280&&part<420?.47:0.;
    float bend=(.23+outer)*openAmount;
    vec2 at=vec2(-10.,19.);
    mat2 hinge=mat2(cos(bend),sin(bend),-sin(bend),cos(bend));
    gloveP.yz=at+hinge*(gloveP.yz-at);
    gloveN.yz=hinge*gloveN.yz;
   }
   vec2 pivot=thumb?vec2(-14.,-11.):vec2(-14.,13.);
   mat2 m=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   gloveP.yz=pivot+m*(gloveP.yz-pivot);
   gloveN.yz=m*gloveN.yz;
   if(!thumb){
    gloveP.x+=openAmount*(digit-1.5)*2.05;
    gloveP.z+=slFlex.y*3.;
   }else gloveP.z-=slFlex.y*4.;
  }
 `);
 return new T.ShaderMaterial({uniforms:{...source.uniforms,slFlex:{value:flex}},
   vertexShader:shader,fragmentShader:source.fragmentShader});
}

function slHandlingSample(style,table,progress,empty,weight,ease){
 const end=empty?table.empty:table.tac,t=progress*end;
 const out=table.magout,exchange=table.swap,seat=table.magin;
 // Keep the game timestamps exact. Change the acceleration and pause of
 // the wrist between them so the smaller props move in a quicker arc.
 const bias=style.bias,linger=.011+.21*style.brace;
 const travel=ease(t,out,exchange-linger*.5),returning=ease(t,exchange+linger,seat);
 const toPocket=travel+3*bias*travel*(1-travel);
 const back=returning+5*bias*returning*(1-returning);
 const free=toPocket*(1-back),lift=4*free*(1-free);
 const ready=ease(t,0,out+.035),finish=ease(t,seat+.05+style.brace*.42,end-.02);
 const contact=ease(t,.008,out-.012)*(1-ease(t,seat+.016,seat+(end-seat)*.66));
 const impact=ease(t,seat-.11,seat)*(1-ease(t,seat,seat+.11));
 const gather=ease(t,exchange,seat-.07)*(1-ease(t,seat+.04,seat+(end-seat)*.57));
 const settle=ease(t,seat+.08,seat+(end-seat)*.66)*(1-ease(t,seat+(end-seat)*.66,end));
 const glance=ease(t,0,exchange*.83)*(1-ease(t,seat-.13,seat+(end-seat)*.49));
 const action=weight*ready*(1-finish);
 const follow=empty?weight*ease(t,seat+.02,seat+.32)*(1-ease(t,end-.39,end-.08)):0;
 return {raise:action,reachOut:weight*free,gather:gather*weight,
   pulse:impact*weight,glance:weight*glance,settle:weight*settle,follow,
   move:contact*weight,carrying:t>out&&t<seat,free,lift,back,
   fingers:weight*(Math.sin(Math.PI*contact)**2+.36*ease(t,exchange-.1,exchange)*(1-ease(t,exchange,exchange+.09))),
   sweep:weight*lift*(1+style.bias*(1-2*back))};
}
