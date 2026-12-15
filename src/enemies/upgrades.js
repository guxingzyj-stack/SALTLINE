var slWaspCfg={
  hp:32,speed:11.5,patrolSpeed:4.5,accel:15,armDist:3.5,fuse:.65,explodeRadius:4.8,explodeDamage:46,chainDamage:78
},slWardenCfg={
  hp:420,shotDamage:11,burst:6,burstGap:.09,telegraph:.62,cooldown:[1.5,2.4],runSpeed:3.4,stalkSpeed:1.8,patrolSpeed:1.2,accel:5.5,turnRate:2,rangeMin:9,rangeMax:24,spreadFar:.075,spreadNear:.028,lungeRange:3.8,lungeDamage:34,lungeCooldown:3,lungeSpeed:8,replan:.6,smokeBelow:.45
},slMechCfg={
  hp:240,boltDamage:10,burst:4,burstGap:.12,telegraph:.52,cooldown:[1.6,2.6],runSpeed:3.8,strafeSpeed:2.6,patrolSpeed:1.7,rangeMin:10,rangeMax:24,spreadFar:.065,spreadNear:.022,replan:.6
},Bi={
  gull:Jy,hound:tb,wasp:slWaspCfg,warden:slWardenCfg,mech:slMechCfg,sightRange:45,sightCone:200,loseSight:4,searchTime:8,hearRadius:45,maxTokens:2,maxTokensCrowd:3,tokenGap:1.25,exposureUp:.1,exposureDown:.45,turret:{
    hp:110,shotDamage:8,burst:5,burstGap:.1,telegraph:.55,cooldown:[1.6,2.6],range:36,spreadFar:.055,spreadNear:.018,turnRate:3.2
  },poolGulls:18,poolHounds:14,poolWasps:14,poolWardens:5,poolMechs:10,poolTurrets:6,maxWrecks:9,maxBolts:64,boss:{
    ...slReefTiers().standard.boss
  }
},$D=Math.cos(Bi.sightCone/2*Math.PI/180),JS=new K,kB=new K,nb=new K,QS=new St,eT=new Je,tT=new K(1,1,1),ZD=new K(0,0,1),PB=new K(0,-1,0),nT=new K,iT=new K;// IG series | shared part geometry, animated light sources, wet marine coating.
// Project the closed solids once per shared mesh set. The four values per vertex
// contain the distances to three panel edges and a rest-pose visibility factor.
function slReefBevel(T,root){
 const parts=[],moving=[];
 root.traverse(m=>{
   if(!m.isMesh||!m.geometry.attributes.igBind)return;
   const g=m.geometry;
   if(g.attributes.igProfile)return;
   const coat=new T.BufferAttribute(new Float32Array(g.attributes.position.count*4),4);
   g.setAttribute('igProfile',coat);
   if(g.igDistant)g.igDistant.setAttribute('igProfile',coat);
   const add=g.name.startsWith('RX /')||g.name.startsWith('pulse sleeve')?moving:parts;
   add.push([g.attributes.igBind.array,g.attributes.normal.array,coat.array])
 });
 if(!parts.length)return;
 // Retracted modules must not cast a permanent shadow on the main armour.
 slReefCast(parts,24);
 if(moving.length)slReefCast(moving,10)
}
function slReefCast(parts,steps){
 const count=parts.reduce((n,[pos])=>n+pos.length/3,0),positions=new Float32Array(count*3),normals=new Float32Array(count*3);
 const ids=new Uint32Array(count),posMap=new Map(),r=new Float32Array(count*3);
 let x0=0,y0=0,z0=0,k=0,unique=0;
 for(const [v,n,a] of parts){
   const edges=new Map();
   normals.set(n,k*3);
   for(let i=0;i<v.length;i+=3){
     const x=v[i],y=-v[i+1],z=v[i+2];
     x0+=x;y0+=y;z0+=z;
     const key=Math.round(x*32)*4294967296-Math.round(y*32)*65536+Math.round(z*32);
     let id=posMap.get(key);
     if(id===undefined){
       posMap.set(key,id=unique++);
       positions[id*3]=x;positions[id*3+1]=y;positions[id*3+2]=z
     }
     ids[k+i/3]=id
   }
   for(let i=0,j=0;i<v.length;i+=9,j+=3){
     for(let e=0;e<3;e++){
       const p=j+(e+1)%3,q=j+(e+2)%3,h=ids[k+p],g=ids[k+q];
       const key=Math.min(h,g)*count+Math.max(h,g),last=edges.get(key);
       let u=p*3,w=q*3,s=(j+e)*3;
       let dx=v[u]-v[w],dy=v[u+1]-v[w+1],dz=v[u+2]-v[w+2];
       let rx=v[s]-v[w],ry=v[s+1]-v[w+1],rz=v[s+2]-v[w+2];
       a[4*(j+e)+e]=Math.sqrt(Math.max(0,rx*rx+ry*ry+rz*rz-(rx*dx+ry*dy+rz*dz)**2/(dx*dx+dy*dy+dz*dz+.0000001)));
       if(last===undefined){edges.set(key,j+e);continue}
       const prior=last-last%3,b=prior*3;
       if(n[b]*n[i]+n[b+1]*n[i+1]+n[b+2]*n[i+2]>.942){
         for(let f=0;f<3;f++)a[(j+f)*4+e]=a[(prior+f)*4+last%3]=300
       }
     }
   }
   k+=v.length/3
 }
 x0/=count;y0/=count;z0/=count;
 const S=580,grid=new Float32Array(S*S),light=new Float32Array(count),weight=new Float32Array(count),diff=new Float32Array(unique);
 for(let l=0;l<steps;l++){
   const y=1-(l+.5)*2/steps,s=Math.sqrt(1-y*y),a=2.4*l,u=Math.cos(a),w=Math.sin(a),x=w*s,z=u*s;
   grid.fill(-9999);
   for(let i=0;i<unique*3;i+=3){
      const X=positions[i]-x0,Y=positions[i+1]-y0,Z=positions[i+2]-z0;
      r[i]=(X*u-Z*w)*.51+S*.5;r[i+1]=(-X*w*y+Y*s-Z*u*y)*.51+S*.5;r[i+2]=X*x+Y*y+Z*z;
   }
   for(let t=0;t<count;t+=3){
      const i=3*ids[t],j=3*ids[t+1],k=3*ids[t+2];
      const X=r[i],Y=r[i+1],Z=r[i+2],M=r[j],N=r[j+1],O=r[j+2],K=r[k],L=r[k+1],P=r[k+2];
      let a=M-X,b=N-Y,c=K-X,d=L-Y,det=a*d-b*c;
      if(det<=.025)continue;
      const left=Math.max(0,Math.ceil(Math.min(X,M,K))),right=Math.min(S-1,Math.max(X,M,K)),top=Math.max(0,Math.ceil(Math.min(Y,N,L))),bottom=Math.min(S-1,Math.max(Y,N,L));
      for(let row=top;row<=bottom;row++){
        let t=(left-X)*d-(row-Y)*c,f=(row-Y)*a-(left-X)*b,offset=row*S+left;
        for(let col=left;col<=right;col++,t+=d,f-=b,offset++){
          if(t<0||f<0||t+f>det)continue;
          let val=Z+((O-Z)*t+(P-Z)*f)/det;if(val>grid[offset])grid[offset]=val
        }
      }
   }
   for(let i=0;i<unique;i++){
     const j=i*3;
     diff[i]=grid[Math.round(r[j])+S*Math.round(r[j+1])]-r[j+2]
   }
   for(let i=0,j=0;i<count;i++,j+=3){
      const dot=normals[j]*x+normals[j+1]*y+normals[j+2]*z;
      if(dot<=.02)continue;
      const m=dot*(.76+.42*y-.15*x+.15*z),h=diff[ids[i]];
      weight[i]+=m;
      if(h>1.3+.87/dot)light[i]+=m*(.52+.48*55/(h+55))
   }
 }
 k=0;
 for(const [,,a] of parts)for(let i=3;i<a.length;i+=4,k++)a[i]=Math.max(.05,1-light[k]/(weight[k]+.0001))
}

// Smooth the turned metal on cylinders. Keep each armour crease, gasket and paint boundary sharp.
function bwTurned(root){
 root.traverse(o=>{
   if(!o.isMesh||!o.geometry.attributes.igBind)return;
   const a=o.geometry.attributes,n=a.normal.array,p=a.igBind.array,ink=a.igFinish.array;
   const src=n.slice(),last=new Map(),chain=new Int32Array(n.length/3);
   for(let j=0,k=0;j<p.length;j+=3,k++){
     const key=Math.round(p[j]*32)*4294967296+Math.round(p[j+1]*32)*65536+Math.round(p[j+2]*32);
     chain[k]=last.get(key)||0;last.set(key,k+1);
   }
   for(let start of last.values()){
     for(let l=start;l;l=chain[l-1]){
       let i=(l-1)*3,a=(l-1)*4;
       const m=ink[a+3];
       if(m>=2&&m<=8)continue;
       let cutoff=m===11?.70:m===12||m===13||m===15?.733:ink[a]<.59?.805:.935;
       let x=src[i],y=src[i+1],z=src[i+2],weight=1;
       for(let b=start;b;b=chain[b-1]){
        if(l===b||ink[(b-1)*4+3]!==m||ink[(b-1)*4]!==ink[a])continue;
        const f=(b-1)*3,s=src[i]*src[f]+src[i+1]*src[f+1]+src[i+2]*src[f+2];
        if(s<cutoff||s>.999999)continue;
        x+=src[f];y+=src[f+1];z+=src[f+2];weight++
       }
       if(weight>1){
        const v=(m>=11||ink[a]<.59)?.93:.49;
        const f=v/Math.sqrt(x*x+y*y+z*z);
        n[i]=src[i]*(1-v)+x*f;n[i+1]=src[i+1]*(1-v)+y*f;n[i+2]=src[i+2]*(1-v)+z*f
       }
     }
   }
 })
}

// A small, shared plume mesh. Each actor only allocates a material after armour opens.
