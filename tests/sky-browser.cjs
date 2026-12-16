'use strict';
// node tests/sky-browser.cjs [path-to-release.html]
// On a level diagonal, the old sky box could put a corner exactly on w=0.
// Compare the actual composited frame with both neighbouring directions.
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

function sample(tiers){
  const {game,renderer,camera,ground,render}=__G,menus=game.menus;
  const gl=renderer.getContext(),width=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
  Object.assign(menus.settings,{tod:'noon',weather:'clear'});
  menus.applySettings('weather');
  render.autoExposure=false;
  render.post.fade=0;
  camera.fov=49;
  camera.updateProjectionMatrix();
  function capture(x,y,z,dx,dy,dz){
    camera.position.set(x,y,z);
    camera.lookAt(x+dx,y+dy,z+dz);
    camera.updateMatrixWorld(true);
    ground.update(.05);
    render.frame(.05);
    if(!render.advanced || renderer.getRenderTarget()!==null ||
       gl.drawingBufferWidth!==width || gl.drawingBufferHeight!==height)
      throw Error('主画面渲染状态异常');
    const pixels=new Uint8Array(width*height*4);
    gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    if(gl.getError()!==gl.NO_ERROR)throw Error('天空渲染或帧读取失败');
    return pixels;
  }
  function difference(a,b){
    let sum=0;
    for(let i=0;i<a.length;i+=4){
      sum+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);
    }
    return sum/(3*width*height);
  }
  const rows=[];
  for(const tier of tiers){
    if(__G.quality.name!==tier){
      menus.settings.quality=tier;
      menus.applySettings('quality');
    }
    if(__G.quality.name!==tier)throw Error('画质切换失败 '+tier);
    // Also verify that the sky is drawn, so hiding it cannot pass the test.
    const sky=capture(29,1.7,-58,-7,30,7);
    let bright=0;
    for(let j=0;j<sky.length;j+=4)if(sky[j+2]>45)bright++;
    const jumps=[];
    for(const [x,z,dx,dz] of [[29,-58,-7,7],[-35,5,7,-7]]){
      const left=capture(x,1.7,z,dx,0,dz-.001);
      const center=capture(x,1.7,z,dx,0,dz);
      const right=capture(x,1.7,z,dx,0,dz+.001);
      jumps.push(difference(center,left),difference(center,right));
    }
    rows.push({tier,sky:bright/(width*height),jump:Math.max(...jumps)});
  }
  return {rows,phone:__G.display.phone,errors:window.__errors};
}

async function check(browser,phone){
  const page=await browser.newPage({
    offline:true,isMobile:phone,hasTouch:phone,deviceScaleFactor:1,viewport:{width:448,height:252},
    ...(phone?{userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/129.0 Mobile Safari/537.36'}:{})
  });
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  page.on('console',m=>{
    if(m.type()==='error'||/WebGL: INVALID|GL_INVALID|FRAMEBUFFER_INCOMPLETE/.test(m.text()))
      errors.push(m.text().slice(0,240));
  });
  const url=pathToFileURL(process.argv[2]||path.join(__dirname,'../dist/SALTLINE-Armory-RC25.html'));
  const tiers=phone?['low','high']:['high'];
  url.search='?step=1&dt=0.05&noaudio=1&mb=0&bloom=0&q='+tiers[0];
  try{
    await page.addInitScript(()=>localStorage.setItem('saltline.settings.v1',JSON.stringify({mode:'mission',scenario:'expanded'})));
    await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:120000});
    await page.waitForFunction(()=>window.__ready&&__step===0,null,{timeout:120000});
    const result=await page.evaluate(sample,tiers);
    assert.equal(result.phone,phone);
    assert.deepEqual(result.errors,[]);
    assert.deepEqual(errors,[]);
    for(const row of result.rows){
      const tag=(phone?'手机模拟 ':'电脑 ')+row.tier;
      assert(row.sky>.75,tag+' 天空未正常显示 '+row.sky);
      // A 1 mm target shift at 10 m moves this frame by less than one pixel.
      // Allow ordinary edge antialiasing and grain but reject a field-wide veil.
      assert(row.jump<12,tag+' 水平对角视角突变 '+row.jump.toFixed(2)+'/255');
      console.log('通过   '+tag+' 两处水平对角视角，相邻帧最大 RGB 平均绝对差 '+row.jump.toFixed(2)+'/255');
    }
  }finally{await page.close()}
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    await check(browser,true);
    await check(browser,false);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
