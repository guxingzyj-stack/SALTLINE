const rc6LegacyPose={
 rifle:{scale:.008775,ty:-.082681,tz:-.09175,glass:[0,.069,-.0285,.01595,.01175,.25,0,.1065],dx:.023,dy:.012,dz:-.022},
 pistol:{scale:.002165,ty:-.06129,tz:.000747,glass:[1,.0299,.074,.0121,.0096,.27,0,.181],dx:.003,dy:.007,dz:-.003},
 shotgun:{scale:.00935,ty:-.021876,tz:-.1335,glass:[2,.0737,.052,.019,.012,.43,0,.16],dx:.018,dy:.014,dz:-.038},
 railgun:{scale:.0122,ty:.005801,tz:-.2338,glass:[5,.09,.056,.020,.020,0,0,.052],dx:.034,dy:.022,dz:-.063}
};
const rc6LegacyCache=new Map();
function rc6LegacyGeo(id,rc8Bare=false){
 const archiveTag=rc8Bare?id+"/bare":id;
 if(rc6LegacyCache.has(archiveTag))return rc6LegacyCache.get(archiveTag);
 const opt=rc6LegacyPose[id],ptst=id==='pistol';
 const frame=new T.Group(),carried=new T.Group(),base=ptst?G0:wn;
 carried.position.fromArray(base.magPos);
 if(ptst)carried.rotation.x=-G0.rake;
 carried.userData.rc6Carried=true;
 function add(root,g,mat){
   const obj=new T.Mesh(g,mat);root.add(obj);
   return obj;
 }
 function mkPbr(name,col,rough,metal,kind){
   const mat=new L0({color:new T.Color(...col),roughness:rough,metalness:metal});
   mat.name=name;mat.userData.type=kind===2?1:0;
   return mat;
 }
 function makeSmartLens(r){const mat=new An();mat.userData.type=4;return new ht(new Bc(r,36),mat)}
 if(id==='rifle'||ptst){
   frame.add(carried);
   const src=ptst?CS(rc8Bare):TE(rc8Bare),p=key=>{
     let t=Bz[key];return mkPbr(key,t.color,t.roughness,t.metalness,t.kind)
   };
   const a=p('pac9_anodised'),s=p('pac9_phosphate'),r=p('pac9_polymer'),j=p('pac9_matte'),br=mkPbr('gold',[.52,.36,.10],.28,.8,0);
   if(ptst){
     add(frame,src.frame,r);add(frame,src.steel,s);add(frame,src.plain,j);
     add(frame,src.slide,p('pac4_nitride'));add(frame,src.barrel,s);
     add(frame,src.stop,s).position.fromArray(G0.stopPivot);
     if(!rc8Bare)add(frame,src.dots,new An({color:new Qe(.31,.87,.37)}));add(carried,src.mag,s);
   }else{
     add(frame,src.ano,a);add(frame,src.gun,s);add(frame,src.poly,r);add(frame,src.plain,j);add(frame,src.bolt,s);
     add(carried,src.mag,p('pac9_polymer_tan'));
     if(!rc8Bare){const panel=new T.Shape();
     for(let j=0;j<wn.window.length;j++)panel[j?'lineTo':'moveTo'](...wn.window[j]);
     panel.closePath();const m=new An({side:T.DoubleSide});m.userData.type=4;
     add(frame,new T.ShapeGeometry(panel),m).position.z=-wn.lensF;
}
   }
   add(carried,src.round,br);
 }else{
   const w={root:frame};
   for(let i=0;i<5;i++)frame.add(new T.Group());
   carried.add(new T.Group(),new T.Group());frame.add(carried,new T.Group(),new T.Group());
   if(id==='shotgun'){
    let sgAno=mkPbr("br12_ano",[.020,.023,.028],.40,.58,0);
let sgSteel=mkPbr("br12_steel",[.014,.016,.019],.46,.68,1);
let sgChrome=mkPbr("br12_chrome",[.32,.34,.38],.20,.92,1);
let sgOrange=mkPbr("br12_orange",[.54,.11,.035],.36,.32,0);
let sgPoly=mkPbr("br12_poly",[.012,.013,.015],.65,.06,2);
let sgRubber=mkPbr("br12_rubber",[.008,.009,.010],.86,.02,2);
let sgShell=mkPbr("br12_shell",[.62,.055,.045],.32,.08,0);
let sgBrass=mkPbr("br12_brass",[.52,.36,.12],.26,.90,1);
let fiberGlow=new An({color:new Qe(7.5,1.25,.18)});
let tritGlow=new An({color:new Qe(.45,3.8,.65)});
let pbrSet=new Set([sgAno,sgSteel,sgChrome,sgOrange,sgPoly,sgRubber,sgShell,sgBrass]);
let buckets=new Map;for(let mt of pbrSet)buckets.set(mt,[]);
let _eu=new _0,_m4=new Je;
let prepG=(geo,mat,x,y,z,rx=0,ry=0,rz=0,opts=null)=>{
if(rx||ry||rz){_eu.set(rx,ry,rz);geo.applyMatrix4(_m4.makeRotationFromEuler(_eu));}
if(x||y||z)geo.translate(x,y,z);
let isM=(mat===sgChrome||mat===sgBrass),isP=(mat===sgPoly||mat===sgRubber);
let vo=Object.assign({wear:isP?.45:isM?1.05:.92,bare:isM?.55:isP?0:.18,ao:isP?.18:.12,crease:48},opts||{});
return vh(geo,[1,1,1],vo);
};
let sg=new At;sg.name="br12-chassis";w.root.add(sg);
let addS=(geo,mat,x,y,z,rx=0,ry=0,rz=0,parent=sg,opts=null)=>{
if(parent===sg&&buckets.has(mat)){buckets.get(mat).push(prepG(geo,mat,x,y,z,rx,ry,rz,opts));return null;}
let g0=pbrSet.has(mat)?prepG(geo,mat,0,0,0,0,0,0,opts):geo;
let m=new ht(g0,mat);m.position.set(x,y,z);if(rx||ry||rz)m.rotation.set(rx,ry,rz);
m.castShadow=!1;m.receiveShadow=!0;m.frustumCulled=!1;parent.add(m);return m;
};
let extS=(pts,depth,bev,holes,mat,ox=0,oy=0,oz=0,opts=null,rad=0)=>{
let cl=rad?EE(b0(pts,rad,2)):EE(pts),sh=new Qi();
sh.moveTo(cl[0][0],cl[0][1]);for(let i=1;i<cl.length;i++)sh.lineTo(cl[i][0],cl[i][1]);sh.closePath();
if(holes)for(let hp0 of holes){let hp=EE(hp0),p=new xr();p.moveTo(hp[0][0],hp[0][1]);for(let i=1;i<hp.length;i++)p.lineTo(hp[i][0],hp[i][1]);p.closePath();sh.holes.push(p);}
let geo=new vr(sh,{depth,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev*.82,bevelSegments:2,curveSegments:5});
geo.translate(0,0,-depth/2);geo.rotateY(-Math.PI/2);
return addS(geo,mat,ox,oy,oz,0,0,0,sg,opts);
};
for(let ci=0;ci<w.root.children.length;ci++){
let ch=w.root.children[ci];
if(ci===4){
ch.geometry=new pt();ch.visible=!0;
let bm=new ht(Fs([
prepG(Ei(.024,.018,.082,.002),sgChrome,0,.008,-.038,0,0,0,{wear:.9,bare:.75}),
prepG(new io(.0045,.004,.016,10),sgSteel,.018,.008,-.052,0,0,Math.PI/2,{wear:1.2})
]),sgChrome);
bm.castShadow=!1;bm.receiveShadow=!0;bm.frustumCulled=!1;ch.add(bm);
}else if(ci===5&&ch.children&&ch.children.length>=2){
ch.children[0].geometry=new pt();ch.children[0].visible=!1;
ch.children[1].geometry=new pt();ch.children[1].visible=!1;
let sm=new ht(Fs([prepG(Ei(.024,.068,.048,.0025),sgOrange,0,-.044,0,0,0,0,{wear:.9})]),sgOrange);
let sb=new ht(Fs([prepG(Ei(.026,.014,.052,.002),sgPoly,0,-.080,0,0,0,0,{zone:1})]),sgPoly);
sm.castShadow=sb.castShadow=!1;sm.receiveShadow=sb.receiveShadow=!0;sm.frustumCulled=sb.frustumCulled=!1;
ch.add(sm,sb);
}else if(ci<8){
ch.visible=!1;
}
}
let recPts=[[-.145,.034],[.078,.034],[.102,.020],[.102,-.030],[.054,-.034],[-.118,-.034],[-.145,-.022]];
extS(recPts,.038,.0034,null,sgAno,0,0,0,{wear:1.0,bare:.2},.0025);
addS(new R0(.008,.018,.076),sgSteel,.018,.010,-.036,0,0,0,sg,{ao:.85});
addS(Ei(.005,.022,.16,.0012),sgSteel,-.020,.008,-.032,0,0,0,sg,{ao:.35});
for(let pz of[-.088,.024])addS(new io(.0035,.0035,.043,10),sgChrome,0,-.015,pz,0,0,Math.PI/2,sg,{bare:.65});
let tgPts=[[-.016,-.032],[-.012,-.052],[.046,-.052],[.054,-.032],[.044,-.032],[.039,-.046],[-.006,-.046],[-.009,-.032]];
extS(tgPts,.014,.0015,null,sgSteel,0,0,0,{wear:1.05},.0015);
addS(Ei(.0045,.020,.006,.001),sgChrome,0,-.038,.018,.25,0,0,sg,{bare:.7});
let gripPts=[[.040,-.026],[.078,-.024],[.114,-.098],[.080,-.106],[.052,-.042]];
extS(gripPts,.034,.0038,null,sgPoly,0,0,0,{wear:.45},.003);
let stkPts=[[.096,.024],[.305,.022],[.315,-.068],[.272,-.068],[.195,-.034],[.096,-.024]];
let stkHole=[[.142,.004],[.270,.004],[.275,-.036],[.185,-.024]];
extS(stkPts,.032,.0034,[b0(stkHole,.004,2)],sgPoly,0,0,0,{wear:.5},.003);
addS(Ei(.036,.094,.016,.003),sgRubber,0,-.022,.322,0,0,0,sg);
for(let ri=0;ri<6;ri++)addS(new R0(.038,.004,.006),sgPoly,0,.016-ri*.014,.331,0,0,0,sg);
addS(new io(.0145,.0145,.43,16),sgAno,0,.016,-.345,Math.PI/2,0,0,sg,{wear:1.05});
addS(new io(.0165,.0165,.395,16),sgSteel,0,-.020,-.332,Math.PI/2,0,0,sg,{wear:1.1});
addS(new io(.0185,.0175,.034,14),sgAno,0,-.020,-.538,Math.PI/2,0,0,sg,{wear:1.2});
for(let ki=0;ki<6;ki++)addS(new jn(.0188,.0012,5,14),sgSteel,0,-.020,-.524-ki*.0048,0,0,0,sg,{wear:1.3});
addS(new jn(.009,.0022,6,12),sgChrome,0,-.038,-.518,0,Math.PI/2,0,sg,{bare:.65});
addS(Ei(.034,.058,.026,.0025),sgSteel,0,-.002,-.472,0,0,0,sg,{wear:1.15});
for(let sd of[-1,1])addS(new io(.0032,.0032,.038,8),sgChrome,0,-.002,-.472,0,0,Math.PI/2,sg,{bare:.6});
addS(new io(.0188,.0188,.29,16,1,!0),sgSteel,0,.017,-.295,Math.PI/2,0,0,sg,{wear:1.1});
for(let hi=0;hi<7;hi++){
addS(new jn(.0194,.0018,6,16),sgAno,0,.017,-.168-hi*.042,0,0,0,sg,{wear:1.2});
}
addS(new io(.0215,.0188,.058,12),sgSteel,0,.016,-.552,Math.PI/2,0,0,sg,{wear:1.3,bare:.32});
for(let ti=0;ti<4;ti++){
let ang=ti*Math.PI/2+.785;
addS(Ei(.0075,.0075,.026,.0012),sgAno,Math.cos(ang)*.0165,.016+Math.sin(ang)*.0165,-.588,0,0,ang,sg,{wear:1.35,bare:.4});
}
addS(Ei(.021,.005,.21,.001),sgSteel,0,.0365,-.038,0,0,0,sg,{ao:.35});
for(let rz=-.135;rz<=.058;rz+=.0135)addS(Ei(.022,.0048,.007,.0008),sgAno,0,.0405,rz,0,0,0,sg,{wear:1.15});
if(!rc8Bare){addS(Ei(.024,.012,.024,.0015),sgSteel,0,.044,.048,0,0,0,sg,{wear:1.1});
addS(new jn(.0088,.0022,8,18),sgAno,0,.054,.048,0,0,0,sg,{wear:1.25});
for(let sd of[-1,1]){
addS(Ei(.004,.018,.014,.001),sgSteel,sd*.012,.052,.048,0,0,0,sg,{wear:1.2});
addS(new Gi(.0016,8,6),tritGlow,sd*.0088,.054,.055,0,0,0,sg);
}
}
addS(Ei(.015,.016,.026,.0015),sgSteel,0,.034,-.505,0,0,0,sg,{wear:1.15});
for(let sd of[-1,1])addS(Ei(.0035,.016,.016,.001),sgAno,sd*.008,.045,-.505,0,0,0,sg,{wear:1.25});
addS(new io(.0024,.0024,.018,10),fiberGlow,0,.046,-.505,Math.PI/2,0,0,sg);
addS(Ei(.009,.042,.118,.0018),sgSteel,-.023,.005,-.042,0,0,0,sg,{wear:1.1});
for(let si=0;si<4;si++){
let sz=-.084+si*.028;
addS(new io(.0084,.0084,.044,12),sgShell,-.031,.003,sz,0,0,0,sg,{wear:.5});
addS(new io(.0089,.0089,.014,12),sgBrass,-.031,.026,sz,0,0,0,sg,{wear:.9,bare:.6});
addS(new io(.0032,.0032,.002,8),sgChrome,-.031,.0335,sz,0,0,0,sg,{bare:.8});
addS(Ei(.009,.008,.019,.001),sgAno,-.029,-.002,sz,0,0,0,sg,{wear:1.2});
}
let merged=[];
for(let[mt,arr]of buckets.entries())if(arr.length)merged.push({key:mt===sgPoly?"poly":mt.name,mat:mt,g:Fs(arr)});
sy(merged.map(e=>({key:e.key,g:e.g})),(x,y,z,k)=>k==="poly"&&z>.04&&z<.115&&y<-.03&&Math.abs(x)>.011?1:0,.0024);
let totalTris=0;
for(let e of merged){
e.g.computeBoundingSphere();totalTris+=Tu(e.g);
let m=new ht(e.g,e.mat);m.castShadow=!1;m.receiveShadow=!0;m.frustumCulled=!1;sg.add(m);
}
let pump=new At;pump.position.set(0,-.016,-.265);sg.add(pump);
let pOrg=[],pPol=[],pStl=[];
pOrg.push(prepG(Ei(.046,.042,.198,.0035),sgOrange,0,0,0,0,0,0,{wear:.95}));
for(let ri=-4;ri<=4;ri++)pPol.push(prepG(Ei(.051,.046,.011,.0018),sgPoly,0,0,ri*.021,0,0,0,{zone:1,wear:.5}));
for(let sd of[-1,1])pStl.push(prepG(Ei(.004,.008,.18,.001),sgChrome,sd*.019,.010,.14,0,0,0,{bare:.7}));
for(let[arr,mt]of[[pOrg,sgOrange],[pPol,sgPoly],[pStl,sgChrome]]){
let g1=Fs(arr);g1.computeBoundingSphere();totalTris+=Tu(g1);
let pm=new ht(g1,mt);pm.castShadow=!1;pm.receiveShadow=!0;pm.frustumCulled=!1;pump.add(pm);
}
   }else{
    let gunmetal=mkPbr("sr40_gunmetal",[.036,.043,.054],.37,.68,0);
let gunmetalMid=mkPbr("sr40_gunmetal_mid",[.021,.026,.033],.43,.62,0);
let gunmetalDark=mkPbr("sr40_gunmetal_dark",[.011,.013,.017],.48,.58,1);
let brushedSteel=mkPbr("sr40_brushed_steel",[.25,.28,.32],.23,.90,1);
let mattePoly=mkPbr("sr40_polymer",[.011,.012,.014],.66,.06,2);
let rubberPad=mkPbr("sr40_rubber",[.007,.008,.009],.86,.02,2);
let copperCoil=mkPbr("sr40_copper",[.44,.16,.048],.26,.90,1);
let copperDark=mkPbr("sr40_copper_dark",[.19,.068,.024],.39,.84,1);
let ceramicIns=mkPbr("sr40_ceramic",[.24,.25,.26],.34,.08,0);
let brassAcc=mkPbr("sr40_brass",[.48,.34,.11],.28,.88,1);
let opticShell=mkPbr("sr40_optic_shell",[.025,.031,.040],.35,.66,0);
let opticDark=mkPbr("sr40_optic_dark",[.013,.016,.021],.45,.56,1);
let railGlow=new An({color:new Qe(.18,3.2,5.8)});
let coreGlow=new An({color:new Qe(.16,2.6,5.2)});
let ventGlow=new An({color:new Qe(.06,.65,1.35)});
let rubyLaser=new An({color:new Qe(3.8,.22,.35)});
let vialMat=new An({color:new Qe(.35,3.4,.55),transparent:!0,opacity:.88});
w._cells=[];
for(let ci=0;ci<6;ci++)w._cells.push(new An({color:new Qe(.18,3.4,6.2)}));
let pbrSet=new Set([gunmetal,gunmetalMid,gunmetalDark,brushedSteel,mattePoly,rubberPad,copperCoil,copperDark,ceramicIns,brassAcc,opticShell,opticDark]);
let buckets=new Map;
for(let mt of pbrSet)buckets.set(mt,[]);
let _eu=new _0,_m4=new Je;
let prepGeo=(geo,mat,x,y,z,rx=0,ry=0,rz=0,opts=null)=>{
if(rx||ry||rz){_eu.set(rx,ry,rz);geo.applyMatrix4(_m4.makeRotationFromEuler(_eu));}
if(x||y||z)geo.translate(x,y,z);
if(!pbrSet.has(mat))return geo;
let isSteel=(mat===brushedSteel||mat===copperCoil||mat===brassAcc);
let isPoly=(mat===mattePoly||mat===rubberPad);
let vo=Object.assign({wear:isPoly?.45:isSteel?1.08:.88,bare:isSteel?.38:isPoly?0:.14,ao:isPoly?.18:.1,crease:48},opts||{});
let tint=(opts&&opts.tint)||[1,1,1];
return vh(geo,tint,vo);
};
let sr=new At;sr.name="sr40-chassis";w.root.add(sr);
let addM=(geo,mat,x,y,z,rx=0,ry=0,rz=0,parent=sr,opts=null)=>{
if(parent===sr&&buckets.has(mat)){
buckets.get(mat).push(prepGeo(geo,mat,x,y,z,rx,ry,rz,opts));
return null;
}
let g0=pbrSet.has(mat)?prepGeo(geo,mat,0,0,0,0,0,0,opts):geo;
let mesh=new ht(g0,mat);
mesh.position.set(x,y,z);
if(rx||ry||rz)mesh.rotation.set(rx,ry,rz);
mesh.castShadow=!1;mesh.receiveShadow=!0;mesh.frustumCulled=!1;
parent.add(mesh);return mesh;
};
let extSide=(pts,depth,bev,holes,mat,parent=sr,ox=0,oy=0,oz=0,opts=null,radii=0)=>{
let clean=radii?EE(b0(pts,radii,2)):EE(pts);
let sh=new Qi();
sh.moveTo(clean[0][0],clean[0][1]);
for(let i=1;i<clean.length;i++)sh.lineTo(clean[i][0],clean[i][1]);
sh.closePath();
if(holes){
for(let hp0 of holes){
let hp=EE(hp0);
let p=new xr();
p.moveTo(hp[0][0],hp[0][1]);
for(let i=1;i<hp.length;i++)p.lineTo(hp[i][0],hp[i][1]);
p.closePath();
sh.holes.push(p);
}
}
let geo=new vr(sh,{depth:depth,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev*.82,bevelSegments:2,curveSegments:5});
geo.translate(0,0,-depth/2);
geo.rotateY(-Math.PI/2);
return addM(geo,mat,ox,oy,oz,0,0,0,parent,opts);
};
let addHexBolt=(x,y,z,r=.0026,h=.0018,side=1)=>{
addM(new io(r,r,h,10),brushedSteel,x,y,z,0,0,Math.PI/2,sr,{wear:1.2,bare:.5});
addM(new io(r*.52,r*.52,h*.45,6),gunmetalDark,x+side*h*.38,y,z,0,0,Math.PI/2,sr,{ao:.85,wear:.2});
};
let magCellMat=new An({color:new Qe(.16,2.8,5.4)});
for(let ci=0;ci<w.root.children.length;ci++){
let ch=w.root.children[ci];
if(ci===4){
ch.geometry=new pt();ch.visible=!0;
let bSteel=[],bDark=[];
let pushB=(arr,geo,mat,x,y,z,rx=0,ry=0,rz=0,opts=null)=>arr.push(prepGeo(geo,mat,x,y,z,rx,ry,rz,opts));
pushB(bSteel,Ei(.024,.019,.104,.0022),brushedSteel,0,.008,-.056,0,0,0,{wear:1.15,bare:.6});
for(let fi=0;fi<5;fi++){
let fz=-.092+fi*.017;
pushB(bDark,Ei(.0255,.0032,.010,.0006),gunmetalDark,0,.011,fz,.22,0,0,{ao:.75});
pushB(bDark,Ei(.0255,.0032,.010,.0006),gunmetalDark,0,.004,fz,.22,0,0,{ao:.75});
}
pushB(bDark,Ei(.020,.0068,.014,.0014),gunmetalDark,-.020,.007,-.078,0,0,0,{wear:1.2});
pushB(bDark,new io(.0058,.0052,.022,14),gunmetalDark,-.034,.007,-.078,0,0,Math.PI/2,{wear:1.35,zone:1});
for(let ki=0;ki<4;ki++)pushB(bSteel,new jn(.0059,.0007,6,14),brushedSteel,-.027-ki*.0046,.007,-.078,0,Math.PI/2,0,{wear:1.4,bare:.55});
pushB(bSteel,new io(.0038,.0038,.002,12),brushedSteel,-.0455,.007,-.078,0,0,Math.PI/2,{wear:1.2,bare:.6});
let mBS=new ht(Fs(bSteel),brushedSteel),mBD=new ht(Fs(bDark),gunmetalDark);
mBS.castShadow=mBD.castShadow=!1;mBS.receiveShadow=mBD.receiveShadow=!0;mBS.frustumCulled=mBD.frustumCulled=!1;
let bPip=new ht(new R0(.0025,.0024,.008),railGlow);bPip.position.set(-.025,.0112,-.078);bPip.frustumCulled=!1;
ch.add(mBS,mBD,bPip);
}else if(ci===5&&ch.children&&ch.children.length>=2){
let origMag=ch.children[0],origRound=ch.children[1];
origMag.geometry=new pt();origMag.visible=!1;
origRound.geometry=new pt();origRound.visible=!0;
let mMid=[],mDark=[],mPoly=[],mCop=[];
let pushM=(arr,geo,mat,x,y,z,rx=0,ry=0,rz=0,opts=null)=>arr.push(prepGeo(geo,mat,x,y,z,rx,ry,rz,opts));
pushM(mMid,Ei(.027,.098,.076,.0026),gunmetalMid,0,-.055,-.004,.04,0,0,{wear:.95});
pushM(mDark,Ei(.029,.022,.079,.0018),gunmetalDark,0,-.016,-.003,.04,0,0,{wear:1.05});
pushM(mPoly,Ei(.0315,.014,.084,.0025),mattePoly,0,-.106,-.006,.04,0,0,{wear:.7,zone:1});
pushM(mDark,Ei(.014,.004,.022,.001),gunmetalDark,0,-.113,-.006,.04,0,0,{wear:1.2});
pushM(mCop,Ei(.024,.008,.020,.0012),copperCoil,0,-.004,.022,0,0,0,{wear:1.1,bare:.45});
for(let sd of[-1,1]){
pushM(mDark,Ei(.0042,.010,.056,.001),gunmetalDark,sd*.0105,-.002,-.005,0,0,0,{wear:1.25});
for(let ri=0;ri<4;ri++)pushM(mDark,Ei(.0042,.011,.052,.001),gunmetalDark,sd*.0142,-.034-ri*.016,-.004,.04,0,0,{ao:.45});
pushM(mPoly,Ei(.0048,.066,.014,.0012),mattePoly,sd*.0144,-.060,.024,.04,0,0,{zone:1});
}
for(let[arr,mt]of[[mMid,gunmetalMid],[mDark,gunmetalDark],[mPoly,mattePoly],[mCop,copperCoil]]){
let mm=new ht(Fs(arr),mt);mm.castShadow=!1;mm.receiveShadow=!0;mm.frustumCulled=!1;ch.add(mm);
}
for(let sd of[-1,1]){
for(let pi=0;pi<5;pi++){
let pip=new ht(new R0(.0022,.0055,.008),magCellMat);
pip.position.set(sd*.0146,-.030-pi*.0135,-.030+pi*.0005);
pip.frustumCulled=!1;ch.add(pip);
}
}
let rSteel=[],rCop=[],rSabot=[];
for(let si=0;si<2;si++){
let sx=(si===0?-.0036:.0036),sy=.0025-si*.0055;
rSteel.push(prepGeo(new io(.0006,.0028,.026,12),brushedSteel,sx,sy,-.020,-Math.PI/2,0,0,{wear:.4,bare:.85}));
rSteel.push(prepGeo(new io(.0028,.0028,.034,12),brushedSteel,sx,sy,.010,-Math.PI/2,0,0,{wear:.5,bare:.75}));
rCop.push(prepGeo(new io(.0038,.0038,.018,12),copperCoil,sx,sy,.018,-Math.PI/2,0,0,{wear:.6,bare:.5}));
rSabot.push(prepGeo(new io(.0041,.0034,.022,8),gunmetalDark,sx,sy,-.002,-Math.PI/2,0,0,{wear:.8}));
}
for(let[arr,mt]of[[rSteel,brushedSteel],[rCop,copperCoil],[rSabot,gunmetalDark]]){
let rm=new ht(Fs(arr),mt);rm.castShadow=!1;rm.receiveShadow=!0;rm.frustumCulled=!1;origRound.add(rm);
}
}else if(ci<8){
ch.visible=!1;
}
}
let monoPts=[
[-.165, .036], [-.145, .043], [.058, .043], [.082, .032],
[.134,  .031], [.162,  .021], [.286, .021], [.306, .031],
[.344,  .031], [.348, -.074], [.298,-.074], [.274,-.058],
[.218, -.058], [.128, -.096], [.098,-.098], [.084,-.062],
[.068, -.036], [.022, -.038], [-.012,-.038],[-.022,-.048],
[-.098,-.048], [-.112,-.028], [-.165,-.024]
];
let thumbHole=[[.092,-.008],[.162,-.008],[.192,-.042],[.126,-.078],[.102,-.042]];
let rearHole=[[.188,-.008],[.314,-.008],[.314,-.054],[.282,-.054],[.216,-.044]];
extSide(monoPts,.034,.0034,[b0(thumbHole,.004,2),b0(rearHole,.0035,2)],gunmetal,sr,0,0,0,{wear:.95,bare:.15},.0025);
let upperCheek=[[-.162,.034],[.052,.034],[.082,.020],[.082,.002],[-.162,.002]];
extSide(upperCheek,.043,.0028,null,gunmetalMid,sr,0,0,0,{wear:1.05,bare:.18},.002);
addM(new R0(.018,.014,.078),gunmetalDark,0,.008,-.052,0,0,0,sr,{ao:.9});
addM(new R0(.020,.0045,.064),coreGlow,0,.008,-.050,0,0,0,sr);
addM(Ei(.005,.013,.011,.0012),brassAcc,.0225,.009,-.010,0,.28,0,sr,{wear:1.2,bare:.55});
for(let sd of[-1,1]){
addM(new R0(.005,.0085,.22),gunmetalDark,sd*.0216,.006,-.042,0,0,0,sr,{ao:.65});
addM(Ei(.010,.012,.018,.0018),gunmetalDark,sd*.0235,.024,-.148,0,0,0,sr,{wear:1.15});
addM(Ei(.0055,.032,.090,.0016),gunmetalMid,sd*.0208,-.026,-.062,0,0,0,sr);
addM(Ei(.0065,.0085,.094,.0015),gunmetal,sd*.0216,-.045,-.062,0,0,0,sr,{wear:1.1});
addM(Ei(.005,.018,.011,.001),gunmetalDark,sd*.023,-.014,-.054,0,0,0,sr);
addM(Ei(.0055,.009,.015,.001),brushedSteel,sd*.0235,-.026,-.036,0,0,0,sr,{wear:1.25});
for(let pi=0;pi<3;pi++){
addM(Ei(.0035,.0095,.018,.0008),gunmetalDark,sd*.0208,-.025,-.086+pi*.024,0,0,0,sr,{ao:.6});
}
addM(Ei(.006,.0075,.024,.0012),gunmetalDark,sd*.0218,-.021,.048,0,0,0,sr);
addM(new R0(.004,.094,.006),gunmetalDark,sd*.0185,-.022,.332,0,0,0,sr,{ao:.45});
addM(Ei(.0045,.012,.068,.001),gunmetalDark,sd*.0185,.014,.245,0,0,0,sr,{ao:.38});
addM(new io(.0058,.0058,.003,14),brushedSteel,sd*.0182,-.028,.312,0,0,Math.PI/2,sr,{wear:1.2,bare:.5});
addM(new io(.0036,.0036,.0034,12),gunmetalDark,sd*.0184,-.028,.312,0,0,Math.PI/2,sr,{ao:.9});
for(let[bz,by]of[[-.148,.024],[-.118,-.018],[-.022,-.018],[.064,.014],[.152,.012],[.296,.014]]){
addHexBolt(sd*.0218,by,bz,.0024,.0018,sd);
}
}
addM(new io(.0042,.0042,.046,12),brushedSteel,0,-.016,.042,0,0,Math.PI/2,sr,{wear:1.15,bare:.5});
addM(new io(.0038,.0038,.046,12),brushedSteel,0,-.016,-.088,0,0,Math.PI/2,sr,{wear:1.15,bare:.5});
for(let sd of[-1,1]){
addM(new io(.0052,.0052,.0028,14),gunmetalDark,sd*.0205,-.015,.026,0,0,Math.PI/2,sr,{wear:1.2});
addM(Ei(.0038,.0052,.019,.001),brushedSteel,sd*.0224,-.013,.019,-.35,0,0,sr,{wear:1.3,bare:.55});
}
let gripPts=[
[.036,-.026],[.076,-.024],[.088,-.044],[.102,-.068],
[.116,-.098],[.082,-.106],[.068,-.084],[.072,-.070],
[.058,-.058],[.062,-.046],[.044,-.036]
];
extSide(gripPts,.0355,.0038,null,mattePoly,sr,0,0,0,{wear:.5},.003);
addM(Ei(.037,.007,.038,.002),gunmetalDark,0,-.104,.098,-.22,0,0,sr,{wear:1.1});
let tgPts=[[-.016,-.036],[-.012,-.054],[.046,-.054],[.054,-.036],[.044,-.036],[.039,-.048],[-.006,-.048],[-.009,-.036]];
extSide(tgPts,.014,.0015,null,gunmetalDark,sr,0,0,0,{wear:1.05},.0015);
addM(Ei(.0048,.021,.0062,.001),brushedSteel,0,-.038,.018,.24,0,0,sr,{wear:1.2,bare:.6});
addM(Ei(.0052,.0035,.004,.0008),brassAcc,0,-.047,.0155,.24,0,0,sr,{wear:1.1,bare:.5});
let cheekPts=[[.134,.031],[.146,.039],[.172,.044],[.274,.044],[.298,.039],[.308,.031],[.288,.021],[.160,.021]];
extSide(cheekPts,.043,.005,null,mattePoly,sr,0,0,0,{wear:.42},.0035);
for(let cz of[.186,.258]){
addM(new io(.0032,.0032,.018,10),brushedSteel,0,.024,cz,0,0,0,sr,{bare:.7});
addM(new io(.0062,.0062,.0035,14),brassAcc,-.0205,.020,cz,0,0,Math.PI/2,sr,{wear:1.2,bare:.55});
}
addM(new io(.0055,.0055,.088,10),gunmetalDark,0,-.062,.256,Math.PI/2,0,0,sr,{wear:1.1});
addM(new io(.0072,.0072,.014,12),mattePoly,0,-.062,.212,Math.PI/2,0,0,sr,{zone:1});
addM(Ei(.038,.105,.004,.001),brushedSteel,0,-.021,.347,0,0,0,sr,{wear:1.15});
let padPts=[[.346,.032],[.370,.030],[.374,-.074],[.350,-.075]];
extSide(padPts,.039,.003,null,rubberPad,sr,0,0,0,null,.002);
for(let ri=0;ri<7;ri++)addM(new R0(.041,.0045,.0065),mattePoly,0,.020-ri*.014,.373,0,0,0,sr);
for(let sd of[-1,1]){
addM(new R0(.004,.0078,.078),mattePoly,sd*.0195,.003,.244,0,0,0,sr,{ao:.55});
addM(new R0(.0044,.0038,.070),w._cells[0],sd*.0208,.003,.244,0,0,0,sr);
addM(new R0(.004,.0088,.192),mattePoly,sd*.0235,.025,-.044,0,0,0,sr,{ao:.55});
addM(new R0(.0044,.0042,.184),w._cells[1],sd*.0248,.025,-.044,0,0,0,sr);
for(let di=0;di<5;di++){
addM(new R0(.005,.0092,.003),gunmetalDark,sd*.0246,.025,-.118+di*.037,0,0,0,sr,{wear:1.1});
}
}
let oledGrp=new At;
oledGrp.position.set(-.0275,.049,-.022);
oledGrp.rotation.set(0,-.18,.42);
sr.add(oledGrp);
addM(Ei(.009,.025,.046,.0018),opticDark,0,0,0,0,0,0,oledGrp,{wear:1.15});
addM(Ei(.011,.0035,.048,.001),opticShell,-.001,.012,0,0,0,0,oledGrp,{wear:1.2});
addM(Ei(.003,.005,.005,.0006),brassAcc,-.0045,-.008,.017,0,0,0,oledGrp);
addM(Ei(.003,.005,.005,.0006),mattePoly,-.0045,-.008,.009,0,0,0,oledGrp);
let oledMat=new An({color:new Qe(.1,.5,.72)});
let oledScreen=new ht(new R0(.0015,.018,.038),oledMat);
oledScreen.position.set(-.0044,0,0);
oledScreen.rotation.y=-Math.PI/2;
{
let gS=new Bc(.5,4);gS.dispose();
let pl=new pt();
pl.setAttribute("position",new et([0,-.009,.019, 0,-.009,-.019, 0,.009,.019, 0,-.009,-.019, 0,.009,-.019, 0,.009,.019],3));
pl.setAttribute("normal",new et([-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0],3));
pl.setAttribute("uv",new et([0,0, 1,0, 0,1, 1,0, 1,1, 0,1],2));
oledScreen.geometry=pl;oledScreen.rotation.set(0,0,0);oledScreen.position.set(-.0047,-.0005,0);
}
oledScreen.frustumCulled=!1;oledGrp.add(oledScreen);
addM(Ei(.012,.0075,.014,.0012),gunmetalDark,-.0185,.048,.026,0,0,0,sr,{wear:1.1});
addM(new io(.0024,.0024,.010,12),vialMat,-.0195,.0522,.026,0,0,Math.PI/2,sr);
addM(new io(.0026,.0026,.0022,10),gunmetalDark,-.0195,.0522,.026,0,0,Math.PI/2,sr);
let hgPts=[
[-.455,.037],[-.162,.037],[-.162,-.025],[-.455,-.025],
[-.455,-.014],[-.348,-.014],[-.348,.026],[-.455,.026]
];
extSide(hgPts,.044,.0038,null,mattePoly,sr,0,0,0,{wear:.52},.0022);
for(let sd of[-1,1]){
for(let vi=0;vi<5;vi++){
let vz=-.186-vi*.016;
addM(new R0(.005,.011,.008),gunmetalDark,sd*.0252,.019,vz,.34,0,0,sr,{ao:.6});
addM(new R0(.005,.010,.008),gunmetalDark,sd*.0252,-.013,vz,-.34,0,0,sr,{ao:.6});
addM(new R0(.0025,.006,.004),ventGlow,sd*.0238,.019,vz,.34,0,0,sr);
}
addM(Ei(.008,.020,.108,.0018),gunmetalDark,sd*.0262,.004,-.258,0,0,0,sr);
for(let ri=0;ri<9;ri++)addM(new R0(.010,.018,.0055),mattePoly,sd*.0274,.004,-.212-ri*.0115,0,0,0,sr,{zone:1});
addM(Ei(.006,.009,.108,.0012),gunmetalDark,sd*.024,.031,-.40,0,0,0,sr);
addM(Ei(.006,.009,.108,.0012),gunmetalDark,sd*.024,-.019,-.40,0,0,0,sr);
let hvCable=bn([
[sd*.0215,-.012,-.152],
[sd*.0285,-.006,-.182],
[sd*.0305,.008,-.255],
[sd*.0295,.014,-.335],
[sd*.0225,.012,-.388],
[sd*.0185,.010,-.525]
],.0028,8);
addM(hvCable,copperDark,0,0,0,0,0,0,sr,{keepN:!0,wear:1.15,bare:.45});
for(let clz of[-.184,-.332,-.472]){
addM(Ei(.007,.009,.009,.0012),gunmetal,sd*(clz<-.4?.020:.0295),clz<-.4?.011:(clz<-.25?.013:-.005),clz,0,0,0,sr,{wear:1.25});
}
}
addM(Ei(.018,.022,.074,.0022),opticShell,.031,.014,-.348,0,0,0,sr,{wear:1.05});
addM(Ei(.008,.014,.048,.0015),gunmetalDark,.022,.014,-.348,0,0,0,sr,{ao:.5});
addM(new io(.0052,.0052,.008,14),opticDark,.033,.017,-.386,Math.PI/2,0,0,sr,{wear:1.2});
addM(new Bc(.0042,14),rubyLaser,.033,.017,-.3905,0,Math.PI,0,sr);
addM(new io(.0032,.0032,.006,12),brassAcc,.033,.009,-.386,Math.PI/2,0,0,sr,{wear:1.2,bare:.6});
addHexBolt(.0405,.014,-.332,.0022,.0016,1);
addHexBolt(.0405,.014,-.364,.0022,.0016,1);
addM(Ei(.022,.0055,.512,.001),gunmetalDark,0,.0425,-.198,0,0,0,sr,{ao:.35});
for(let rz=-.448;rz<=.052;rz+=.0135){
addM(Ei(.0232,.0052,.0074,.0008),gunmetalMid,0,.0466,rz,0,0,0,sr,{wear:1.2});
}
addM(Ei(.024,.0145,.355,.0025),brushedSteel,0,.025,-.616,0,0,0,sr,{wear:1.15,bare:.45});
addM(Ei(.024,.0145,.355,.0025),brushedSteel,0,-.005,-.616,0,0,0,sr,{wear:1.15,bare:.45});
addM(Ei(.018,.010,.108,.0015),brushedSteel,0,.025,-.398,0,0,0,sr,{wear:1.05,bare:.38});
addM(Ei(.018,.010,.108,.0015),brushedSteel,0,-.005,-.398,0,0,0,sr,{wear:1.05,bare:.38});
addM(new R0(.014,.0045,.475),copperCoil,0,.0172,-.548,0,0,0,sr,{ao:.45,bare:.5});
addM(new R0(.014,.0045,.475),copperCoil,0,.0028,-.548,0,0,0,sr,{ao:.45,bare:.5});
addM(new R0(.0152,.0018,.468),w._cells[4],0,.0145,-.548,0,0,0,sr);
addM(new R0(.0152,.0018,.468),w._cells[4],0,.0055,-.548,0,0,0,sr);
for(let iz of[-.478,-.625,-.762]){
addM(Ei(.027,.036,.014,.0018),gunmetalDark,0,.010,iz,0,0,0,sr,{wear:1.2});
addM(Ei(.021,.012,.018,.0012),ceramicIns,0,.010,iz,0,0,0,sr,{wear:.5});
for(let sd of[-1,1]){
addHexBolt(sd*.014,.025,iz,.002,.0016,sd);
addHexBolt(sd*.014,-.005,iz,.002,.0016,sd);
}
}
addM(Ei(.018,.009,.122,.0015),gunmetalDark,0,.010,-.398,0,0,0,sr,{ao:.45});
for(let sd of[-1,1]){
addM(new R0(.0042,.0044,.112),w._cells[3],sd*.0105,.010,-.398,0,0,0,sr);
}
for(let my of[.023,-.003]){
addM(new io(.0108,.0108,.084,14),copperCoil,0,my,-.398,Math.PI/2,0,0,sr);
for(let wi=0;wi<8;wi++){
addM(new jn(.0113,.0018,6,14),wi%2?copperCoil:copperDark,0,my,-.433+wi*.010,0,0,0,sr);
}
for(let end of[-1,1])addM(Ei(.024,.014,.008,.001),gunmetalDark,0,my,-.398+end*.044,0,0,0,sr);
}
for(let[ci,cz]of[[0,-.552],[1,-.702]]){
let len=.074;
addM(new io(.0118,.0118,len,14),copperCoil,0,.010,cz,Math.PI/2,0,0,sr);
for(let wi=0;wi<9;wi++){
let wz=cz-len*.44+wi*(len*.88/8);
addM(new jn(.0123,.0018,6,14),wi%2?copperCoil:copperDark,0,.010,wz,0,0,0,sr);
}
for(let fi=0;fi<4;fi++){
addM(Ei(.029,.020,.0032,.0006),gunmetalMid,0,.010,cz-.018+fi*.012,0,0,0,sr,{wear:1.15});
}
for(let end of[-1,1]){
addM(Ei(.0265,.0245,.010,.0015),gunmetalDark,0,.010,cz+end*(len*.5+.005),0,0,0,sr);
}
addM(new jn(.0132,.0015,6,16),w._cells[3+ci],0,.010,cz,0,0,0,sr);
}
let mbPts=[[-.842,.031],[-.780,.033],[-.780,-.013],[-.842,-.011],[-.842,.003],[-.794,.003],[-.794,.017],[-.842,.017]];
extSide(mbPts,.031,.0022,null,gunmetalDark,sr,0,0,0,{wear:1.3,bare:.28},.0018);
for(let bi=0;bi<3;bi++){
let bz=-.792-bi*.0155;
addM(Ei(.033,.038,.0065,.0012),gunmetal,0,.010,bz,0,0,0,sr,{wear:1.35,bare:.32});
for(let sd of[-1,1])addM(Ei(.005,.016,.007,.0008),copperCoil,sd*.0155,.010,bz,0,.22*sd,0,sr,{bare:.5});
}
for(let my of[.024,-.004]){
addM(new io(.0075,.0062,.024,12),brushedSteel,0,my,-.832,Math.PI/2,0,0,sr,{wear:1.3,bare:.55});
addM(new jn(.0082,.0018,8,16),w._cells[5],0,my,-.818,0,0,0,sr);
}
addM(new jn(.0115,.0022,8,20),railGlow,0,.010,-.836,0,0,0,sr);
addM(Ei(.034,.024,.058,.0025),gunmetalDark,0,-.034,-.405,0,0,0,sr);
addM(new io(.0075,.0075,.042,10),gunmetalMid,0,-.042,-.405,0,0,Math.PI/2,sr);
addM(new io(.008,.0065,.018,10),brassAcc,0,-.054,-.405,0,0,0,sr,{wear:1.2,bare:.5});
for(let sd of[-1,1]){
addM(new io(.0072,.0072,.175,10),gunmetalDark,sd*.018,-.044,-.495,Math.PI/2,0,0,sr);
addM(new io(.0055,.0055,.068,10),brushedSteel,sd*.018,-.044,-.576,Math.PI/2,0,0,sr,{bare:.6});
for(let ni=0;ni<4;ni++)addM(new jn(.0058,.0008,5,10),gunmetalDark,sd*.018,-.044,-.552-ni*.012,0,0,0,sr);
addM(new io(.0036,.0036,.095,8),brushedSteel,sd*.018,-.033,-.475,Math.PI/2,0,0,sr);
for(let si=0;si<10;si++)addM(new jn(.0042,.001,5,10),gunmetalMid,sd*.018,-.033,-.435-si*.0085,0,0,0,sr);
addM(new Gi(.0115,10,8),rubberPad,sd*.018,-.044,-.612,0,0,0,sr);
addM(new io(.0105,.0105,.016,10),mattePoly,sd*.018,-.044,-.598,Math.PI/2,0,0,sr,{zone:1});
}
if(!rc8Bare){let SX=0,SY=.085,SZ=-.088;
let sc=new At;sc.position.set(SX,SY,SZ);sr.add(sc);
let addSc=(geo,mat,x,y,z,rx=0,ry=0,rz=0,opts=null)=>addM(geo,mat,SX+x,SY+y,SZ+z,rx,ry,rz,sr,opts);
let extSc=(pts,depth,bev,holes,mat,ox=0,oy=0,oz=0,opts=null,radii=0)=>extSide(pts,depth,bev,holes,mat,sr,SX+ox,SY+oy,SZ+oz,opts,radii);
let mntPts=[[-.058,-.040],[-.042,-.020],[.058,-.020],[.048,-.040]];
extSc(mntPts,.025,.0022,null,gunmetalDark,0,0,0,{wear:1.1},.0018);
addSc(new R0(.028,.007,.044),mattePoly,0,-.029,.004,0,0,0,{ao:.55});
for(let bz of[-.036,.034]){
addSc(new io(.0046,.0046,.032,10),brushedSteel,0,-.034,bz,0,0,Math.PI/2,{bare:.55});
addSc(Ei(.005,.009,.011,.0012),brassAcc,-.0165,-.034,bz,0,0,0,{wear:1.25,bare:.5});
}
let optPts=[
[-.184,.031],[-.032,.031],[-.004,.039],[.062,.039],
[.082,.028],[.098,.024],[.098,-.018],[.068,-.024],
[-.028,-.024],[-.056,-.018],[-.154,-.018],[-.168,-.008]
];
extSc(optPts,.046,.004,null,opticShell,0,0,0,{wear:.95,bare:.14},.0025);
let hoodPts=[[-.182,.031],[-.032,.031],[-.004,.039],[.060,.039],[.072,.028],[.072,.018],[-.176,.018]];
extSc(hoodPts,.050,.0024,null,opticDark,0,0,0,{wear:1.12},.002);
addSc(new io(.0145,.0155,.008,20),opticDark,0,.042,.018,0,0,0,{wear:1.1});
addSc(new io(.0132,.0132,.014,20),opticShell,0,.052,.018,0,0,0,{wear:1.25});
addSc(new io(.0138,.0138,.003,20),brushedSteel,0,.0465,.018,0,0,0,{bare:.7});
for(let ki=0;ki<12;ki++){
let ang=ki/12*Math.PI*2;
addSc(new R0(.0018,.012,.0022),gunmetalDark,Math.cos(ang)*.0133,.052,.018+Math.sin(ang)*.0133,0,-ang,0,{wear:1.3});
}
addSc(new io(.0022,.0022,.004,10),brassAcc,0,.060,.027,0,0,0,{bare:.65});
for(let sd of[-1,1]){
addSc(new io(.0115,.0125,.006,18),opticDark,sd*.026,.006,-.008,0,0,Math.PI/2,{wear:1.1});
addSc(new io(.0105,.0105,.010,18),sd<0?opticShell:opticDark,sd*.033,.006,-.008,0,0,Math.PI/2,{wear:1.3});
for(let ki=0;ki<10;ki++){
let ang=ki/10*Math.PI*2;
addSc(new R0(.0085,.0016,.0018),gunmetalDark,sd*.0335,.006+Math.cos(ang)*.0106,-.008+Math.sin(ang)*.0106,ang,0,0,{wear:1.35});
}
addSc(new io(.0028,.0028,.002,10),brassAcc,sd*.0385,.006,-.008,0,0,Math.PI/2,{bare:.6});
addSc(Ei(.008,.024,.092,.002),opticDark,sd*.0245,.006,-.095);
addSc(Ei(.013,.028,.076,.0028),opticDark,sd*.0265,.004,.044,0,0,0,{wear:1.05});
addSc(Ei(.005,.011,.014,.0012),mattePoly,sd*.0335,.005,.058,0,0,0,{zone:1});
addSc(Ei(.005,.011,.014,.0012),mattePoly,sd*.0335,.005,.034,0,0,0,{zone:1});
addM(new R0(.004,.0034,.082),w._cells[2],sd*.0258,.027,-.082,0,0,0,sc);
addM(new R0(.004,.0034,.044),w._cells[2],sd*.026,-.010,-.074,0,0,0,sc);
addM(new R0(.0035,.003,.036),w._cells[2],sd*.0265,.012,-.014,-.48,0,0,sc);
}
addSc(new io(.022,.020,.020,24,1,!0),rubberPad,0,.006,-.156,Math.PI/2+.14,0,0,{ao:.75});
addSc(new io(.020,.020,.002,24),rubberPad,0,.006,-.150,Math.PI/2+.14,0,0,{ao:.95});
addSc(new jn(.0225,.0028,8,24),opticDark,0,.006,-.166,.14,0,0,{wear:1.15});
addSc(Ei(.014,.007,.012,.0012),opticDark,0,.029,-.164,.14,0,0,{wear:1.2});
let frontLens=makeSmartLens(.0212,!1);
frontLens.position.set(0,.006,-.162);
frontLens.rotation.set(.14,Math.PI,0);
sc.add(frontLens);
addSc(new io(.0235,.0235,.046,28,1,!0),opticDark,0,.005,.118,Math.PI/2,0,0,{wear:1.05});
addSc(new io(.0265,.0265,.012,28,1,!0),opticShell,0,.005,.122,Math.PI/2,0,0,{wear:1.15});
for(let ki=0;ki<16;ki++){
let ang=ki/16*Math.PI*2;
addSc(new R0(.0018,.0018,.011),gunmetalDark,Math.cos(ang)*.0268,.005+Math.sin(ang)*.0268,.122,0,0,ang,{wear:1.3});
}
addSc(Ei(.0055,.016,.009,.0014),brushedSteel,-.024,.023,.122,0,0,.68,{wear:1.3,bare:.5});
addSc(new io(.0255,.0255,.006,28,1,!0),gunmetal,0,.005,.134,Math.PI/2,0,0,{wear:1.15});
addSc(new io(.0245,.0228,.018,28,1,!0),rubberPad,0,.005,.146,Math.PI/2,0,0);
addSc(new jn(.0226,.0022,10,28),rubberPad,0,.005,.154,0,0,0);
addSc(new io(.0205,.0175,.036,24,1,!0),rubberPad,0,.005,.126,Math.PI/2,0,0,{ao:.95});
addM(new Bc(.0175,24),new An({color:new Qe(.004,.012,.022)}),0,.005,.108,0,0,0,sc);
let rearLens=makeSmartLens(.0212,!0);
rearLens.position.set(0,.005,.144);
sc.add(rearLens);
}
let mergedEntries=[];
for(let[mt,arr]of buckets.entries()){
if(!arr.length)continue;
mergedEntries.push({key:mt===mattePoly?"poly":mt.name,mat:mt,g:Fs(arr)});
}
let srZone=(x,y,z,key)=>{
if(key!=="poly")return 0;
let ax=Math.abs(x);
if(z>.038&&z<.116&&y<-.030&&ax>.011)return 1;
if(z>.142&&z<.302&&y>.022&&ax>.014)return .85;
if(z>-.328&&z<-.195&&y>-.015&&y<.022&&ax>.020)return .95;
return 0;
};
sy(mergedEntries.map(e=>({key:e.key,g:e.g})),srZone,.0025);
let totalTris=0;
for(let e of mergedEntries){
e.g.computeBoundingSphere();
totalTris+=Tu(e.g);
let m=new ht(e.g,e.mat);
m.castShadow=!1;m.receiveShadow=!0;m.frustumCulled=!1;
sr.add(m);
}
   }
 }
 frame.updateMatrixWorld(true);
 let count=0,indexN=0;
 const batches=[];
 frame.traverseVisible(o=>{
   const g=o.geometry,attr=g?.attributes;
   if(!o.isMesh||!attr?.position?.count)return;
   if(!attr.normal)g.computeVertexNormals();
   const baseN=attr.position.count;
   let p=o;while(p&&p!==carried)p=p.parent;
   batches.push({obj:o,moving:p===carried});
   count+=baseN;indexN+=g.index?.count??baseN;
 });
 const g=new T.BufferGeometry();
 const attr=(key,size,bytes=false)=>{const a=bytes?new Uint8Array(size*count):new Float32Array(size*count);g.setAttribute(key,new T.BufferAttribute(a,size));return a};
 const P=attr('position',3),N=attr('normal',3),C=attr('tint',3),A=attr('finish',3),D=attr('deco',2),B=attr('btPanel',1,true);
 const I=count>65535?new Uint32Array(indexN):new Uint16Array(indexN);
 const v=new T.Vector3(),normalMat=new T.Matrix3();
 let k=0,idx=0;
 for(const {obj,moving} of batches){
    const source=obj.geometry,m=obj.material,attrs=source.attributes;
    const {position,normal,color,aSurf,uv}=attrs,matrix=obj.matrixWorld;
    const emissive=m.isMeshBasicMaterial,style=m.userData.type??(emissive?3:0),col=m.color;
    const rough=Math.min(.84,(m.roughness??.42)*.91);
    const colorScale=style===3?1/Math.max(1,col.r,col.g,col.b):1;
    const tri=source.index;
    if(tri){for(let i=0;i<tri.count;i++)I[idx++]=k+tri.array[i]}
    else{for(let i=0;i<position.count;i++)I[idx++]=k+i}
    normalMat.getNormalMatrix(matrix);
    for(let i=0;i<position.count;i++,k++){
      const off=k*3;
      v.fromBufferAttribute(position,i).applyMatrix4(matrix);
      P[off]=(opt.tz-v.z)/opt.scale;P[off+1]=(v.y-opt.ty)/opt.scale;P[off+2]=v.x/opt.scale;
      if(style===4&&uv){
         D[k*2]=ptst?0:id==='rifle'?v.x/.016:uv.getX(i)*2-1;
         D[k*2+1]=id==='rifle'?(v.y-.069)/.012:uv.getY(i)*2-1;
      }
      v.fromBufferAttribute(normal,i).applyNormalMatrix(normalMat);
      N[off]=-v.z;N[off+1]=v.y;N[off+2]=v.x;B[k]=moving?1:0;
      const wear=aSurf?aSurf.getX(i):0,occl=aSurf?aSurf.getY(i):0,bare=aSurf?aSurf.getZ(i):0;
      for(let j=0;j<3;j++){
        const raw=(j===0?col.r:j===1?col.g:col.b)*(color?color.array[i*3+j]:1);
        C[off+j]=emissive?raw*colorScale:Math.min(1,Math.sqrt(Math.max(0,raw))*(1.17-occl*.41)+.016+bare*.071);
      }
      A[off]=rough;A[off+1]=style;A[off+2]=wear*(.48+bare*.30);
    }
 }
 g.setIndex(new T.BufferAttribute(I,1));g.computeBoundingBox();g.computeBoundingSphere();
 g.name='SALTLINE Legacy / '+id;
 rc6LegacyCache.set(archiveTag,g);return g;
}

