'use strict';
// Validate the embedded RECON-4X4 using exactly the byte stream shipped in the HTML.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {inflateRawSync}=require('node:zlib');
const assets=path.resolve(__dirname,'../assets');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html'),'utf8');
const spec=JSON.parse(fs.readFileSync(path.join(assets,'transport/rover.json'),'utf8'));
const {parts,palette,anchors}=spec;
assert.deepEqual(Object.keys(parts).sort(),['Body','Crown','CrownLight','Light','Steering','Wheel_FR']);
let count=0,depth=0;
for(const [name,[vertices,triangles,file]] of Object.entries(parts)){
  const encoded=fs.readFileSync(path.join(assets,file.slice(6)));
  assert(html.includes(encoded.toString('base64')),name+' not in offline game');
  const bytes=inflateRawSync(encoded);
  assert.equal(bytes.length,6*vertices+7*triangles);
  let radius=0;
  for(let i=0;i<vertices;i++){
    const x=bytes.readInt16LE(i*6)/10000,y=bytes.readInt16LE(i*6+2)/10000,z=bytes.readInt16LE(i*6+4)/10000;
    if(name==='Wheel_FR'){
      radius=Math.max(radius,Math.hypot(y,z));
      assert(Math.abs(x)+anchors.Wheel_FR[0]<1.079);
    }else if(name==='Crown'||name==='CrownLight'){
      // Swept bounds of the complete rotating graphic, including the cargo.
      const [rx,ry,rz]=anchors.Crown,r=Math.hypot(x,z);
      assert(Math.abs(rx)+r<1.079&&Math.abs(rz)+r<2.042&&y+ry<=2.2);
      assert(y+ry>1.797);
      const [,cy,cz]=anchors.CargoSocket;
      if(r+rz>=cz-.38)assert(y+ry>cy+.742,'rotating detail intersects cargo');
    }else if(name==='Body'||name==='Light'){
      assert(Math.abs(x)<1.079 && Math.abs(z)<2.042 && y>=0 && y<=2.2,name+' outside vehicle envelope');
      const [cx,cy,cz]=anchors.CargoSocket;
      if(Math.abs(x-cx)<.498 && Math.abs(z-cz)<.378)assert(y<=cy+.001,'cargo obstruction');
    }
  }
  if(name==='Wheel_FR')assert(Math.abs(radius-anchors.Wheel_FR[1])<.001);
  for(let i=0;i<3*triangles;i++)assert(bytes.readUInt16LE(6*vertices+2*i)<vertices);
  for(let i=0;i<triangles;i++)assert(bytes[6*vertices+6*triangles+i]<palette.length);
  const copies=name==='Wheel_FR'?4:1;
  count+=triangles*copies;
  if(!name.endsWith('Light')){
    const shadow=name==='Steering'?triangles:spec.shadow[name];
    assert(shadow>0&&shadow<=triangles);
    depth+=shadow*copies;
  }
}
assert.equal(anchors.Wheel_FL[0],-anchors.Wheel_FR[0]);
assert.equal(anchors.Wheel_RL[2],-anchors.Wheel_FL[2]);
assert(anchors.CargoSocket[1]+.742<2.2);
assert(depth<count*.60,'vehicle shadow budget');
console.log('通过   车身、旋转车顶与货位净空、车轮、离线嵌入，主画面 '+count+'，投影 '+depth+' 三角面');
