const r10Hot=new Map();
// Mirrored by tools/meshpack.py. References point to byte sequences shared
// across meshes. Only the dictionary and the selected mesh are inflated.
const slMeshData=/*@asset mesh-dictionary*/null;
let slSharedBytes;
function slInflate64(text){
 const src=atob(text),input=new Uint8Array(src.length);
 for(let i=0;i<src.length;i++)input[i]=src.charCodeAt(i);
 return r10Inflate(input)
}
function slReadMesh(block){
 const [nv,ni]=block,raw=slInflate64(block[8]);
 const shared=slSharedBytes??=slInflate64(slMeshData);
 let at=4,lit=4+new DataView(raw.buffer,raw.byteOffset,4).getUint32(0,true);
 const end=lit,first=11*nv,output=new Uint8Array(first+ni*4);
 const stream=new Uint8Array(output.length+ni);
 function next(){
   let v=0;
   for(let shift=0;shift<=28&&at<end;shift+=7){
     const b=raw[at++];v|=(b&127)<<shift;
     if(b<128)return v>>>0
   }
   throw Error('Invalid mesh reference')
 }
 let w=0,base=0;
 while(at<end){
   const count=next(),size=next();
   stream.set(raw.subarray(lit,lit+count),w);lit+=count;w+=count;
   if(!size)break;
   const v=next(),start=base+((v>>>1)^-(v&1));
   base=start+size;
   if(start<0||base>shared.length)throw Error('Invalid mesh offset');
   stream.set(shared.subarray(start,base),w);w+=size
 }
 if(at!==end||lit!==raw.length||w<first+ni)throw Error('Truncated mesh');
 output.set(stream.subarray(0,first));
 let p=first;
 for(let i=first;i<first+ni;i++){
   let x=stream[p++];
   if(x>=128){
     let part,shift=7;x&=127;
     do{part=stream[p++];x|=(part&127)<<shift;shift+=7}while(part>=128&&shift<=28);
   }
   const v=(x>>>1)^-(x&1);
   output[i]=v;output[i+ni]=v>>>8;output[i+ni*2]=v>>>16;output[i+ni*3]=v>>>24
 }
 if(p!==w)throw Error('Bad mesh indices');
 return output
}
function r10Bytes(id){
 let bytes=r10Hot.get(id);
 if(bytes){r10Hot.delete(id);r10Hot.set(id,bytes);return bytes}
 const block=r10Parts[id];
 bytes=slReadMesh(block);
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

