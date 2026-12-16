// Static scenery keeps small materials together. An 8 m cell owns index spans,
// not scene nodes. Switching cells never recreates a material or vertex buffer.
function slSceneStream(){
  const T=ut, cells=new Map(), batches=[], dirty=[];
  const stats={cells:0,visibleCells:0,batches:0,visibleBatches:0,tris:0,visibleTris:0,shadowTris:0,uploadedBytes:0,indexCopyBytes:0};
  const limits={low:[16,37,40],medium:[23,47,55],high:[32,62,76],ultra:[48,80,104]};
  const view=new T.Frustum(), matrix=new T.Matrix4(), eye=new T.Vector3(), mirrored=new T.Box3();
  const center=new T.Vector3(), extent=new T.Vector3(), lastSun=new T.Vector3(Infinity,0,0);

  function locate(g){
    if(!g.boundingBox)g.computeBoundingBox();
    const bounds=g.boundingBox;
    bounds.getCenter(center);
    // Only small fittings have a detail cutoff. Buildings, walkable decks and
    // other large silhouettes are never clipped by a centre-distance test.
    const size=bounds.getSize(extent).length();
    const band=size<.36?0:size<1||g.userData.slTrim?1:size<12?2:3;
    const key=Math.floor(center.x/8)+','+Math.floor(center.z/8)+','+band;
    let cell=cells.get(key);
    if(!cell){
      cell={box:new T.Box3(),shade:new T.Box3(),band,mask:3,batches:[]};
      cells.set(key,cell);
    }
    cell.box.union(bounds);
    return cell;
  }
  function identity(g){
    const count=g.attributes.position.count;
    const values=count>65535?new Uint32Array(count):new Uint16Array(count);
    for(let i=0;i<count;i++)values[i]=i;
    g.setIndex(new T.BufferAttribute(values,1));
  }
  function compact(g){
    // Keep position and UV precision. Normalized short normals need half the
    // space. Only compress colours in [0,1], never clamp overbright paints.
    const {normal,color}=g.attributes;
    if(normal?.array instanceof Float32Array){
      const a=normal.array, v=new Int16Array(a.length);
      for(let i=0;i<a.length;i++)v[i]=Math.round(Math.max(-1,Math.min(1,a[i]))*32767);
      g.setAttribute("normal",new T.BufferAttribute(v,normal.itemSize,true));
    }
    if(color?.array instanceof Float32Array){
      const a=color.array;
      for(let i=0;i<a.length;i++)if(a[i]<0||a[i]>1)return;
      const v=new Uint16Array(a.length);
      for(let i=0;i<a.length;i++)v[i]=Math.round(a[i]*65535);
      g.setAttribute("color",new T.BufferAttribute(v,color.itemSize,true));
    }
  }
  // Split only oversized opaque sets. Keeping neighbours in the same page
  // localises re-packing on turns and keeps most element buffers 16-bit.
  // Transparent draws retain their original ordering.
  function pages(geos,material,cast){
    if(material.transparent||geos.reduce((n,g)=>n+g.attributes.position.count,0)<=65535)
      return [merge(geos,material,cast)];
    const buckets=new Map();
    for(const g of geos){
      if(!g.boundingBox)g.computeBoundingBox();
      g.boundingBox.getCenter(center);
      const x=Math.floor(center.x/16),z=Math.floor(center.z/16);
      // Sweep adjacent columns in opposite directions, without gaps at the ends.
      const key=x*65536+(x&1?-z:z);
      let bucket=buckets.get(key);
      if(!bucket)buckets.set(key,bucket=[]);
      bucket.push(g);
    }
    let count=0,page=[];
    const result=[];
    for(const key of [...buckets.keys()].sort((a,b)=>a-b))for(const g of buckets.get(key)){
      const size=g.attributes.position.count;
      if(count&&count+size>65535){
        result.push(merge(page,material,cast));
        count=0;page=[];
      }
      page.push(g);count+=size;
    }
    if(page.length)result.push(merge(page,material,cast));
    return result;
  }
  function merge(geos,material,cast){
    // Opaque decorations in one cell move in and out together. Keep their
    // indices contiguous so a turn copies one range, not hundreds of fittings.
    // Large, persistent pieces come first; small LOD changes affect the tail.
    const spans=[],groups=new Map();
    for(const g of geos){
      const cell=locate(g);
      let group=groups.get(cell);
      if(!group)groups.set(cell,group={cell,parts:[],size:0});
      group.parts.push(g);group.size+=(g.index||g.attributes.position).count
    }
    let total=0;
    function span(cell,g){
      const count=(g.index||g.attributes.position).count;
      const last=spans[spans.length-1];
      if(last?.cell===cell)last.count+=count;
      else spans.push({cell,offset:total,count,mask:-1});
      total+=count;
    }
    if(material.transparent){
      for(const g of geos)span(locate(g),g)
    }else{
      const merged=[];
      for(const {cell,parts} of Array.from(groups.values()).sort((a,b)=>b.cell.band-a.cell.band||b.size-a.size))
        for(const g of parts){span(cell,g);merged.push(g)}
      geos=merged
    }
    // Do not expand every indexed primitive when one source has no index.
    if(geos.some(g=>g.index))for(const g of geos)if(!g.index)identity(g);
    const g=Jr(geos), mesh=new T.Mesh(g,material);
    compact(g);
    // Pay for the first frustum test on load, not on entering a new district.
    g.computeBoundingSphere();
    if(spans.length>1){
      if(!g.index)identity(g);
      const original=g.index.array.slice();
      stats.indexCopyBytes+=original.byteLength;
      g.index.setUsage(T.DynamicDrawUsage);
      for(const s of spans){
        s.data=original.subarray(s.offset,s.offset+s.count);
        s.target=s.offset;
      }
    }
    const batch={mesh,spans,cast,start:0,visible:0,shadows:0,dirty:false};
    for(const cell of groups.keys())cell.batches.push(batch);
    if(cast){
      // [visible only | visible + shadow | shadow only]. The two passes
      // overlap and read one index buffer, including during planar reflection.
      mesh.onBeforeShadow=()=>g.setDrawRange(batch.start,batch.shadows);
      mesh.onAfterShadow=()=>g.setDrawRange(0,batch.visible);
    }
    batches.push(batch);
    stats.cells=cells.size;
    stats.batches=batches.length;
    stats.tris+=total/3;
    return mesh;
  }
  function inView(box,reflect){
    if(view.intersectsBox(box))return true;
    if(!reflect)return false;
    // The wet apron mirrors the camera about y=0.
    mirrored.copy(box);
    mirrored.min.y=-box.max.y;
    mirrored.max.y=-box.min.y;
    return view.intersectsBox(mirrored);
  }
  function projectShade(cell){
    const {box,shade:shadow}=cell;
    // A hidden building can still shade the visible ground. Project the full
    // box to sea level along the current sun, including after a weather change.
    const sun=Z0.dir, depth=Math.max(0,box.max.y-Kn.seaY)/Math.max(.01,sun.y);
    const dx=-sun.x*depth, dz=-sun.z*depth;
    shadow.copy(box);
    shadow.min.x+=Math.min(0,dx);shadow.max.x+=Math.max(0,dx);
    shadow.min.z+=Math.min(0,dz);shadow.max.z+=Math.max(0,dz);
    shadow.min.y=Math.min(shadow.min.y,Kn.seaY);
  }
  function visibility(cell,range,reflect){
    const {box,band,mask,shade}=cell;
    if(band<2&&box.distanceToPoint(eye)>range[band]+(mask?3:0))return 0;
    const visible=inView(box,reflect);
    const casts=(visible||inView(shade,reflect))&&shade.distanceToPoint(eye)<=range[2]+(mask&2?4:0);
    return (visible?1:0)|(casts?2:0);
  }
  function refresh(batch){
    const {mesh,spans,cast}=batch, g=mesh.geometry;
    let changed=false, first=0, visible=0, shadows=0;
    for(const s of spans){
      const next=s.cell.mask&(cast?3:1);
      if(next!==s.mask){s.mask=next;changed=true}
      if(next===1)first+=s.count;
      if(next&1)visible+=s.count;
      if(next&2)shadows+=s.count;
    }
    if(!changed)return;
    stats.visibleBatches+=Number(!!visible)-Number(!!batch.visible);
    stats.visibleTris+=(visible-batch.visible)/3;
    stats.shadowTris+=(shadows-batch.shadows)/3;
    mesh.visible=!!(visible||shadows);
    mesh.castShadow=!!shadows;
    batch.start=first;
    batch.visible=visible;
    batch.shadows=shadows;
    g.setDrawRange(0,visible);
    if(!mesh.visible||spans.length===1)return;
    let end=0,lo=Infinity,hi=0;
    for(const s of spans)if(!s.mask)s.target=-1;
    for(const mask of [1,3,2])for(const s of spans)if(s.mask===mask){
      if(s.target!==end){
        g.index.array.set(s.data,end);
        s.target=end;
        lo=Math.min(lo,end);
        hi=end+s.count;
      }
      end+=s.count;
    }
    if(hi===0)return;
    // A culled material may not have consumed the last update yet.
    for(const pending of g.index.updateRanges){
      lo=Math.min(lo,pending.start);hi=Math.max(hi,pending.start+pending.count);
    }
    g.index.clearUpdateRanges();
    g.index.addUpdateRange(lo,hi-lo);
    g.index.needsUpdate=true;
    stats.uploadedBytes+=(hi-lo)*g.index.array.BYTES_PER_ELEMENT;
  }
  let firstFrame=true;
  function flush(){
    for(const batch of firstFrame?batches:dirty){
      batch.dirty=false;refresh(batch)
    }
    firstFrame=false;dirty.length=0;
  }
  // A cube probe sees six directions, including geometry outside the previous
  // player view. Restore every span until the next normal camera update.
  function fullView(){
    stats.visibleCells=cells.size;
    stats.uploadedBytes=0;
    for(const cell of cells.values())cell.mask=3;
    firstFrame=true;flush();
  }
  function update(camera,tier){
    const range=limits[tier]||limits.medium;
    view.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    eye.setFromMatrixPosition(camera.matrixWorld);
    const movedSun=!lastSun.equals(Z0.dir);
    if(movedSun)lastSun.copy(Z0.dir);
    stats.visibleCells=stats.uploadedBytes=0;
    for(const cell of cells.values()){
      if(movedSun)projectShade(cell);
      const next=visibility(cell,range,tier!=="low");
      if(next&1)stats.visibleCells++;
      if(cell.mask!==next){
        cell.mask=next;
        if(!firstFrame)for(const batch of cell.batches)if(!batch.dirty){batch.dirty=true;dirty.push(batch)}
      }
    }
    if(firstFrame||dirty.length)flush();
  }
  return {pages,update,fullView,stats};
}
