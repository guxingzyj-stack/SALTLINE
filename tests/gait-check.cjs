#!/usr/bin/env node
'use strict';

// node tests/gait-check.cjs [游戏 HTML 路径]
// 直接测发布页中关节与靴底的实际变换。速度匹配仅检查承重中段。
const assert = require('node:assert/strict');
const { T, slHeroRoster, slHeroModel } = require('./smoke.cjs').loadGame();
const pi = Math.PI, unitsPerMetre = 820 / 1.86;
const profiles = [
  { run:0, crouch:0, distance:.96, label:'行走' },
  { run:1, crouch:0, distance:1.34, label:'冲刺' },
  { run:0, crouch:1, distance:.72, label:'蹲行' }
];
let frames = 0, largestGap = 0, largestSlip = 0, largestTurn = 0;

// The lowest point can change when rolling over the toe. Checking a fixed
// ankle or a single reference point would miss the sole clipping the floor.
function soleHeight(boot) {
  const p = boot.geometry.attributes.position.array, m = boot.matrixWorld.elements;
  let low = Infinity;
  for (let i = 0; i < p.length; i += 3) {
    low = Math.min(low, m[1]*p[i] + m[5]*p[i+1] + m[9]*p[i+2]);
  }
  return low + m[13];
}

function check(field) {
  const hero = slHeroModel(T,field), parts = hero.parts;
  const point = (name,x,y,z=0) => new T.Vector3(x,y,z).applyMatrix4(parts[name].matrixWorld);
  const sample = (pose,phase) => {
    hero.pose({ combat:1, walk:1, ...pose, phase });
    hero.root.updateMatrixWorld(true);
  };
  const boots = ['bootL','bootR'];
  const ankle = s => point(s>0?'bootL':'bootR',s*82,82);
  function cycle(state,tag) {
    const prior = {};
    for (let j=0; j<=48; j++) {
      sample(state, j*pi/24);
      frames++;
      const ground = Math.min(...boots.map(name => soleHeight(parts[name])));
      assert(Math.abs(ground)<.01,tag+' 靴底穿地或双脚悬空');
      assert(ankle(1).x-ankle(-1).x>92,tag+' 双脚交叉');
      for (const s of [-1,1]) {
        const side = s>0?'L':'R', thigh = 'thigh'+side, shin = 'shin'+side;
        const knee = point(thigh,68*s,251,3);
        const gap = Math.max(knee.distanceTo(point(shin,68*s,251,3)),
          point(shin,82*s,82).distanceTo(ankle(s)));
        assert(gap<.01,tag+' 膝或踝脱节');
        largestGap = Math.max(largestGap,gap);
        for (const key of [thigh,shin,'boot'+side]) {
          const q = parts[key].quaternion;
          if (prior[key]) {
            const angle = q.angleTo(prior[key]);
            assert(angle<.23,tag+' 关节突变 '+key);
            largestTurn = Math.max(largestTurn,angle);
          }
          prior[key] = q.clone();
        }
      }
    }
  }
  function loadedFoot(pose,tag) {
    const {strideX:x,strideZ:z,distance} = pose;
    const travel = distance*(1-.15*Math.abs(x)-.1*Math.max(0,-z))*unitsPerMetre;
    // The lateral step has less available travel before the boots meet.
    const half = Math.abs(x)<1e-5 ? .13 : .02;
    for (const sign of [-1,1]) {
      const position = t => {
        sample(pose,pi*((sign>0?1:0)+t));
        return ankle(sign).add(new T.Vector3(x*t*travel,0,z*t*travel));
      };
      const start = position(-half);
      let slip = 0;
      for (let j=1; j<=4; j++) slip = Math.max(slip,start.distanceTo(position(half*(j/2-1))));
      assert(slip<.01,tag+' 承重中段支撑脚速度与移动速度不符');
      largestSlip = Math.max(largestSlip,slip);
    }
  }
  function transitions(id) {
    const tilt = phase => {
      sample({},phase);
      return point('bootL',82,0,70).y-point('bootL',82,0,-50).y;
    };
    assert(tilt(-.2*pi)<-20 && tilt(.3*pi)>12,id+' 缺少蹬地或脚跟落地过渡');
    const torso = phase => {
      sample({},phase);
      const yaw = part => new T.Vector3(1,0,0).applyQuaternion(parts[part].quaternion).z;
      return { hip:yaw('waist'), shoulder:yaw('chest'), y:point('waist',0,403).y };
    };
    const a = torso(.5*pi), b = torso(-.5*pi), mid = torso(0);
    assert((a.hip-b.hip)*(a.shoulder-b.shoulder)<-.01,id+' 肩髋没有反向摆动');
    assert(mid.y-a.y>10,id+' 承重阶段缺少屈膝缓冲');
    sample({walk:0,turn:1},0);
    assert(ankle(1).y>95 && Math.abs(ankle(-1).y-82)<.01,id+' 原地转身未交替挪步');
    sample({air:1},0);
    const airborne = ankle(1);
    sample({air:1},pi);
    assert(ankle(1).distanceTo(airborne)<.01,id+' 腾空仍在踏步');
  }
  try {
    for (const {id} of slHeroRoster) {
      hero.setRole(id);
      transitions(id);
      for (const profile of profiles) for (let i=0; i<8; i++) {
        const tag = [id,field?'实战':'试装',profile.label,i].join(' ');
        const state = {...profile, strideX:Math.sin(i*pi/4),strideZ:Math.cos(i*pi/4)};
        cycle(state,tag);
        loadedFoot(state,tag);
      }
    }
  } finally {
    hero.dispose();
  }
}

check(true);
check(false);
console.log('通过   实战和试装共 '+slHeroRoster.length+' 名角色，八向步态 '+frames+' 帧，靴底、肩髋联动与转身');
console.log('通过   最大关节间隙 '+largestGap.toFixed(4)+'，承重中段最大滑移 '+largestSlip.toFixed(4)+' 个模型单位，每周期 48 等分最大腿部关节变化 '+(largestTurn*180/pi).toFixed(2)+'°');
