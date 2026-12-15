const r10Hot=new Map();
function r10Bytes(id){
 let bytes=r10Hot.get(id);
 if(bytes){r10Hot.delete(id);r10Hot.set(id,bytes);return bytes}
 const block=r10Parts[id],src=atob(block[8]),input=new Uint8Array(src.length);
 for(let i=0;i<src.length;i++)input[i]=src.charCodeAt(i);
 bytes=r10Inflate(input);
 if(bytes.length!==block[0]*11+block[1]*4)throw Error('Invalid display block '+id);
 if(r10Hot.size>=7)r10Hot.delete(r10Hot.keys().next().value);
 r10Hot.set(id,bytes);return bytes
}
function r10Append(geo,blocks){
 if(!blocks.length)return;
 let n=geo.attributes.position.count,q=geo.index.count;
 for(const [id]of blocks){
   const item=r10Parts[id];
   if(!item)throw Error("Missing exhibit "+id);
   n+=item[0];q+=item[1];
 }
 const data={};let v=geo.attributes.position.count,offset=geo.index.count;
 for(const [key,a] of Object.entries(geo.attributes)){
   let B=data[key]=new a.array.constructor(n*a.itemSize);
   B.set(a.array);
   geo.setAttribute(key,new T.BufferAttribute(B,a.itemSize));
 }
 const I=new (n>65535?Uint32Array:Uint16Array)(q);
 I.set(geo.index.array);
 const {position:P,normal:N,tint:C,finish:F,btPanel:M,deco:D}=data;
 for(const [id,tx=0,ty=0,tz=0]of blocks){
   const [count,k,ox,oy,oz,qx,qy,qz]=r10Parts[id],raw=r10Bytes(id);
   const panes=r11Panes[id];let x=0,y=0,z=0,nn=count;
   for(let j=0;j<count;j++){
     x=(x+raw[j]+(raw[j+nn]<<8))&65535;
     y=(y+raw[j+nn*2]+(raw[j+nn*3]<<8))&65535;
     z=(z+raw[j+nn*4]+(raw[j+nn*5]<<8))&65535;
     const h=(j+v)*3,flag=raw[j+nn*9],mat=flag&31,m=r10Finishes[mat];
     P[h]=ox+tx+x*qx;P[h+1]=oy+ty+y*qy;P[h+2]=oz+tz+z*qz;
     N[h]=(raw[j+nn*6]<<24>>24)/127;N[h+1]=(raw[j+nn*7]<<24>>24)/127;N[h+2]=(raw[j+nn*8]<<24>>24)/127;if(N[h]===0&&N[h+1]===0&&N[h+2]===0)N[h+2]=1;
     C[h]=m[0];C[h+1]=m[1];C[h+2]=m[2];
     F[h]=m[3];F[h+1]=100+mat;F[h+2]=m[4];
     M[j+v]=flag>>5;D[2*(j+v)]=raw[j+nn*10]/31;
     if(panes&&(mat===15||mat===20)){
       const px=ox+x*qx,py=oy+y*qy,pz=oz+z*qz;
       for(let a=0;a<panes.length;a++){
         const e=panes[a];
         if(e[0]===mat&&px>e[1]-.001&&px<e[4]+.001&&py>e[2]-.001&&py<e[5]+.001&&pz>e[3]-.001&&pz<e[6]+.001){
           D[2*(j+v)]=(2*pz-e[3]-e[6])/(e[6]-e[3]);
           D[2*(j+v)+1]=(2*py-e[2]-e[5])/(e[5]-e[2]);
           F[h+2]=-1;break
         }
       }
     }
   }
   for(let j=0,i=nn*11,u=v;j<k;j++,i++){
     u+=raw[i]|(raw[i+k]<<8)|(raw[i+2*k]<<16)|(raw[i+3*k]<<24);
     I[offset++]=u;
   }
   v+=nn
 }
 geo.setIndex(new T.BufferAttribute(I,1));
 geo.boundingBox=geo.boundingSphere=null;
}
function r10Art(g,key){for(const part of r10Bodies[key])g.studioPart(part)}
function r10Compact(geo){
 // Preserve precise positions, surface flags, and masks. Pack shading and colour data for mobile GPUs.
 if(!geo||geo.userData.compact10)return geo;
 for(const [name,Kind,scale]of [['normal',Int8Array,127],['tint',Uint8Array,255]]){
  const a=geo.attributes[name],src=a.array;
  if(a.normalized)continue;
  const dst=new Kind(src.length);
  for(let i=0;i<src.length;i++)dst[i]=Math.round(Math.min(1,Math.max(-1,src[i]))*scale);
  geo.setAttribute(name,new T.BufferAttribute(dst,3,true))
 }
 geo.userData.compact10=true;
 return geo;
}

