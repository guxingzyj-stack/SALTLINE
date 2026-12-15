// Pick the current roof for shelter and exposure. Volumetric light can
// sample only one volume, so look for the nearest building outdoors.
function slInteriorAt(level,p,nearest=false){
  const list=level?.interiorBoxes;
  if(!list)return null;
  let best=null,dist=Infinity;
  for(const b of list){
    const {min,max}=b;
    if(p.x>min.x&&p.x<max.x&&p.z>min.z&&p.z<max.z&&p.y>min.y-.5&&p.y<max.y)return b;
    if(!nearest)continue;
    const x=Math.max(min.x-p.x,p.x-max.x,0),z=Math.max(min.z-p.z,p.z-max.z,0);
    if(x*x+z*z<dist){dist=x*x+z*z;best=b}
  }
  return best;
}

// Static broad phase shared by terrain queries, movement and camera traces.
// Keep narrow phase order identical to the flat list, even across cell seams.
function slSpatialIndex(boxes,enabled=true){
  const size=8,pad=2;
  const left=Kn.min.x-size,top=Kn.min.z-size;
  const cols=Math.ceil((Kn.max.x-left)/size)+1, rows=Math.ceil((Kn.max.z-top)/size)+1;
  const width=cols*size,height=rows*size;
  const cells=Array.from({length:cols*rows},()=>[]),result=[];
  let dirty=true,bits,mask,words;
  const col=x=>Math.max(0,Math.min(cols-1,Math.floor((x-left)/size)));
  const row=z=>Math.max(0,Math.min(rows-1,Math.floor((z-top)/size)));
  function rebuild(){
    for(const cell of cells)cell.length=0;
    words=Math.ceil(boxes.length/32);
    if(!mask||mask.length!==words){
      mask=new Uint32Array(words);
      bits=new Uint32Array(words*cells.length);
    }else bits.fill(0);
    boxes.forEach((b,i)=>{
      // Moving remnants can change bounds without calling addBox again.
      const dynamic=b.wreck!=null||b.tag.startsWith("salvage/");
      const x0=dynamic?0:col(b.min.x-pad), x1=dynamic?cols-1:col(b.max.x+pad);
      const z0=dynamic?0:row(b.min.z-pad), z1=dynamic?rows-1:row(b.max.z+pad);
      for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
        const index=z*cols+x;
        cells[index].push(b);
        bits[index*words+(i>>>5)]|=1<<(i&31);
      }
    });
    dirty=false;
  }
  function near(x,z,radius=0){
    if(!enabled||radius>pad)return boxes;
    if(dirty)rebuild();
    return cells[row(z)*cols+col(x)];
  }
  function segment(x,z,dx,dz,length){
    if(!enabled||!(length>=0)||!Number.isFinite(length))return boxes;
    const ex=x+dx*length,ez=z+dz*length;
    if(Math.max(Math.abs(ex-x),Math.abs(ez-z))<=2*pad)return near((x+ex)*.5,(z+ez)*.5);
    // Long or off-map traces stay on the reference path. No clipping of
    // offshore/background geometry or of arbitrary developer camera rays.
    if(Math.min(x,ex)<left||Math.max(x,ex)>=left+width||
       Math.min(z,ez)<top||Math.max(z,ez)>=top+height)return boxes;
    if(dirty)rebuild();
    const z0=row(Math.min(z,ez)),z1=row(Math.max(z,ez));
    const lo=Math.min(x,ex),hi=Math.max(x,ex);
    if(z0===z1&&col(lo)===col(hi))return cells[z0*cols+col(lo)];
    mask.fill(0);
    // Sweep the segment through rows. OR the touched bitsets, so a long
    // wall appears once, and the query has no per-frame Set allocations.
    for(let j=z0;j<=z1;j++){
      const p=top+j*size;
      const a=dz===0?lo:x+(p-z)*dx/dz,b=dz===0?hi:x+(p+size-z)*dx/dz;
      const x0=col(Math.max(lo,Math.min(a,b))),x1=col(Math.min(hi,Math.max(a,b)));
      for(let k=x0;k<=x1;k++){
        const offset=(j*cols+k)*words;
        for(let w=0;w<words;w++)mask[w]|=bits[offset+w];
      }
    }
    result.length=0;
    for(let w=0;w<words;w++){
      let m=mask[w];
      while(m){
        result.push(boxes[w*32+31-Math.clz32(m&-m)]);
        m&=m-1;
      }
    }
    return result;
  }
  return {near,segment,invalidate(){dirty=true}};
}
