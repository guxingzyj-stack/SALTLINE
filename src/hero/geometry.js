function sl12Skin(T,key){
 if(sl12Meshes.has(key))return sl12Meshes.get(key);
 const palette=slRoleBlocks[key]?slRolePalette:sl12Palette;
 const [nv,ni,x0,y0,z0,sx,sy,sz,buf]=sl12Blocks[key]||slRoleBlocks[key],src=atob(buf),inbuf=new Uint8Array(src.length);
 for(let i=0;i<src.length;i++)inbuf[i]=src.charCodeAt(i);
 const b=BTGame.inflate12(inbuf);
 if(b.length!==nv*11+ni*4)throw Error("Truncated suit mesh "+key);
 const g=new T.BufferGeometry(),pos=new Float32Array(nv*3),nn=new Int8Array(nv*3),col=new Uint8Array(nv*3),finish=new Uint8Array(nv*4),indices=new(nv>65535?Uint32Array:Uint16Array)(ni);
 for(let i=0,x=0,y=0,z=0;i<nv;i++){
   x=(x+b[i]+(b[i+nv]<<8))&65535;y=(y+b[i+nv*2]+(b[i+nv*3]<<8))&65535;z=(z+b[i+nv*4]+(b[i+nv*5]<<8))&65535;
   const p=3*i,k=4*i,m=palette[b[i+nv*9]];
   pos[p]=x0+x*sx;pos[p+1]=y0+y*sy;pos[p+2]=z0+z*sz;
   for(let j=0;j<3;j++){nn[p+j]=b[i+nv*(6+j)];col[p+j]=m[j]}
   finish[k]=m[3];finish[k+1]=m[4];finish[k+2]=Math.round(b[i+nv*10]*255/31);finish[k+3]=m[5];
 }
 for(let i=0,h=nv*11,u=0;i<ni;i++,h++){u+=b[h]|b[h+ni]<<8|b[h+2*ni]<<16|b[h+3*ni]<<24;indices[i]=u}
 for(const [name,a,size]of [['position',pos,3],['normal',nn,3],['tint',col,3],['coat',finish,4]])g.setAttribute(name,new T.BufferAttribute(a,size,name!=='position'));
 g.setIndex(new T.BufferAttribute(indices,1));g.computeBoundingSphere();sl12Meshes.set(key,g);return g
}

// The stage and field can be alive at the same time. Only keep an optional
// mesh while a visible or parked actor uses it. Baseline meshes stay shared.
const slRoleRefs=new Map();
function slRolePart(T,key,spec){
 if(!spec)return sl12Skin(T,key);
 const token=Array.isArray(spec)?key+':'+spec.join(','):spec;
 let g=sl12Meshes.get(token);
 if(!g&&Array.isArray(spec)){
  const [x,y,z,tx,ty,tz]=spec;
  g=sl12Skin(T,key).clone();
  g.applyMatrix4(new T.Matrix4().makeScale(x,y,z).setPosition(tx,ty,tz));
  sl12Meshes.set(token,g);
 }
 if(!g)g=sl12Skin(T,token);
 g.userData.roleToken=token;
 slRoleRefs.set(g,(slRoleRefs.get(g)||0)+1);
 return g;
}
function slReleasePart(g){
 const refs=slRoleRefs.get(g);
 if(!refs)return;
 if(refs>1){slRoleRefs.set(g,refs-1);return}
 slRoleRefs.delete(g);
 sl12Meshes.delete(g.userData.roleToken);
 g.dispose();
}
