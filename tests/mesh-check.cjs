'use strict';
// Compare the actual in-page decoder with every original Blender export.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {inflateRawSync}=require('node:zlib');
const {loadGame}=require('./smoke.cjs');
const {meshTables,readMesh}=loadGame({checkMeshes:true});
const assets=path.join(__dirname,'..','assets');
let count=0,total=0;
for(const [i,name] of ['gallery/parts','hero/parts','roster/blocks'].entries()){
  const source=JSON.parse(fs.readFileSync(path.join(assets,name+'.json'),'utf8'));
  const table=meshTables[i];
  assert.deepEqual(Object.keys(table),Object.keys(source));
  for(const [key,record] of Object.entries(source)){
    assert.deepEqual(table[key].slice(0,8),record.slice(0,8));
    const expected=inflateRawSync(fs.readFileSync(path.join(assets,record[8].slice(6))));
    const actual=readMesh(table[key]);
    assert.equal(actual.length,expected.length,key);
    assert(expected.equals(actual),name+' '+key+' decoded differently');
    count++;total+=actual.length;
  }
}
console.log('通过  '+count+' 个网格块、'+total+' 字节逐一比对，顶点、索引及材质数据一致');
