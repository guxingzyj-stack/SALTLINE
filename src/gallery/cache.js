const data={
 rifle:  [model09,'PAC-9 夜航',.00822,-.058,-.118,.034,.019,-.030,.127,.36],
 pistol: [model04,'PAC-4 短鳍',.00208,-.039,-.008,.006,.012,-.008,.066,.47],
 shotgun:[model12,'BR-12 破门',.00895,-.043,-.142,.023,.015,-.042,.111,.39],
 railgun:[model40,'SR-40 极光',.01148,-.011,-.246,.036,.024,-.066,.143,.43],
 lmg:    [model86,'MG-86 风暴',.00997,-.041,-.154,.043,.025,-.051,.151,.43]
};
const cache=new Map();
function getGeo(id){
 if(!cache.has(id)){
  const g=forge(data[id][0]);g.name='Black Tide V3 / '+id;
  cache.set(id,g);
 }
 return cache.get(id);
}
// Recompose the archive artwork in the same centered coordinates as its stock variant.
function rc8Back(e,optic){
 const id=e.type,classic=e.line===2,small=id==='pistol';
 const [draw,,bs,by,bz]=data[id];
 const P=classic?rc6LegacyPose[id]:{scale:bs,ty:by,tz:bz};
 const {scale}=P;
 const origin=classic?null:getGeo(id).userData.rc6Centre;
 const ox=classic?P.tz:P.tz+scale*origin.x,oy=classic?P.ty:P.ty-scale*origin.y;
 const k=small?[0,2.27,1.98,2.05,1.66,2.09,1.93][optic]:.00857/scale;
 const [tx,ty]=classic?
   ({rifle:[.053,.0436],pistol:[-.031,.0114],shotgun:[.037,.0428],railgun:[.092,.0455]})[id]:
   ({rifle:[37.38,4.13],pistol:[optic===4?37:31,15.72],shotgun:[42,6.09],railgun:[31.75,4.05],lmg:[37.68,6.21]})[id];
 const X=classic?(tx+ox)/scale:tx, Y=classic?(ty-oy)/scale:ty;
 let face;
 const crown=forge(g=>{face=rc7Optic(g,optic,X/k,Y/k)});
 const {cy,cx,rx,ry,chamfer,slope,kind,back}=face;
 const source=classic?rc6LegacyGeo(id,true):forge(g=>draw(g,true));
 const geo=new T.BufferGeometry(),shift=crown.userData.rc6Centre.clone().multiplyScalar(k);
 const dt=classic?new T.Vector3():source.userData.rc6Centre;
 const a=source.attributes.position.count,b=crown.attributes.position.count;
 for(const [key,attr] of Object.entries(source.attributes)){
    const buf=new attr.array.constructor((a+b)*attr.itemSize);
    buf.set(attr.array);buf.set(crown.attributes[key].array,attr.array.length);
    if(key==='position'){
      for(let i=0;i<a*3;i+=3){buf[i]+=dt.x;buf[i+1]+=dt.y;buf[i+2]+=dt.z}
      for(let i=a*3;i<buf.length;i+=3){buf[i]=buf[i]*k+shift.x;buf[i+1]=buf[i+1]*k+shift.y;buf[i+2]=buf[i+2]*k+shift.z}
    }
    geo.setAttribute(key,new T.BufferAttribute(buf,attr.itemSize))
 }
 const indices=new (a+b>65535?Uint32Array:Uint16Array)(source.index.count+crown.index.count);
 indices.set(source.index.array);
 for(let i=0;i<crown.index.count;i++)indices[source.index.count+i]=a+crown.index.array[i];
 geo.setIndex(new T.BufferAttribute(indices,1));geo.computeBoundingBox();
 const center=geo.userData.rc6Centre=geo.boundingBox.getCenter(new T.Vector3());
 // Preserve the old reference plane so the animated panels stay registered.
 center.z=0;
 geo.translate(-center.x,-center.y,0);
 geo.computeBoundingSphere();geo.name="SALTLINE Archive / "+e.key+"/"+optic;
 const u=scale*k;
 const fit={...P,ty:oy+scale*center.y,tz:ox-scale*center.x,
   glass:[kind,oy+cy*u,ox-cx*u,rx*u,ry*u,chamfer,slope,back*u/.00857]};
 return {geo,fit};
}

