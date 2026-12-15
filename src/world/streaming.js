// Static scenery keeps one mesh per material. An 8 m cell owns index spans,
// not scene nodes. Switching cells never recreates a material or vertex buffer.
function slSceneStream(){
  const T=ut, cells=new Map(), batches=[];
  const stats={cells:0,visibleCells:0,batches:0,visibleBatches:0,tris:0,visibleTris:0,shadowTris:0,uploadedBytes:0,indexCopyBytes:0};
  const limits={low:[16,37,40],medium:[23,47,55],high:[32,62,76],ultra:[48,80,104]};
  const view=new T.Frustum(), matrix=new T.Matrix4(), eye=new T.Vector3(), mirrored=new T.Box3(), shadow=new T.Box3();
  const center=new T.Vector3(), extent=new T.Vector3();

  function locate(g){
    if(!g.boundingBox)g.computeBoundingBox();
    const bounds=g.boundingBox;
    bounds.getCenter(center);
    // Only small fittings have a detail cutoff. Buildings, walkable decks and
    // other large silhouettes are never clipped by a centre-distance test.
    const size=bounds.getSize(extent).length();
    const band=size<.36?0:size<1?1:size<12?2:3;
    const key=Math.floor(center.x/8)+','+Math.floor(center.z/8)+','+band;
    let cell=cells.get(key);
    if(!cell){
      cell={box:new T.Box3(),band,mask:3};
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
  function merge(geos,material,cast){
    const spans=[];
    let total=0;
    for(const g of geos){
      const cell=locate(g), count=(g.index||g.attributes.position).count;
      const last=spans[spans.length-1];
      if(last?.cell===cell)last.count+=count;
      else spans.push({cell,offset:total,count,mask:-1});
      total+=count;
    }
    // Do not expand every indexed primitive when one source has no index.
    if(geos.some(g=>g.index))for(const g of geos)if(!g.index)identity(g);
    const g=Jr(geos), mesh=new T.Mesh(g,material);
    compact(g);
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
    const batch={mesh,spans,cast,start:0,visible:total,shadows:cast?total:0};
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
  function visibility(cell,range,reflect){
    const {box,band,mask}=cell, distance=box.distanceToPoint(eye);
    if(band<2&&distance>range[band]+(mask?3:0))return 0;
    const visible=inView(box,reflect);
    // A hidden building can still shade the visible ground. Project the full
    // box to sea level along the current sun, including after a weather change.
    const sun=Z0.dir, depth=Math.max(0,box.max.y-Kn.seaY)/Math.max(.01,sun.y);
    const dx=-sun.x*depth, dz=-sun.z*depth;
    shadow.copy(box);
    shadow.min.x+=Math.min(0,dx);shadow.max.x+=Math.max(0,dx);
    shadow.min.z+=Math.min(0,dz);shadow.max.z+=Math.max(0,dz);
    shadow.min.y=Math.min(shadow.min.y,Kn.seaY);
    const casts=(visible||inView(shadow,reflect))&&shadow.distanceToPoint(eye)<=range[2]+(mask&2?4:0);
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
    if(visible)stats.visibleBatches++;
    stats.visibleTris+=visible/3;
    stats.shadowTris+=shadows/3;
    if(!changed)return;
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
    firstFrame=false;
    stats.visibleTris=stats.shadowTris=stats.visibleBatches=0;
    for(const batch of batches)refresh(batch);
  }
  // A cube probe sees six directions, including geometry outside the previous
  // player view. Restore every span until the next normal camera update.
  function fullView(){
    stats.visibleCells=cells.size;
    stats.uploadedBytes=0;
    for(const cell of cells.values())cell.mask=3;
    flush();
  }
  function update(camera,tier){
    const range=limits[tier]||limits.medium;
    view.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    eye.setFromMatrixPosition(camera.matrixWorld);
    let dirty=firstFrame;
    stats.visibleCells=stats.uploadedBytes=0;
    for(const cell of cells.values()){
      const next=visibility(cell,range,tier!=="low");
      if(next&1)stats.visibleCells++;
      if(cell.mask!==next){cell.mask=next;dirty=true}
    }
    if(dirty)flush();
  }
  return {merge,update,fullView,stats};
}
