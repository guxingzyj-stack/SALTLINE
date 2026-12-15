const BTGame=(()=>{
'use strict';
const T=ut;
const paints={
black:[0x272d34,.36,0],body:[0x373e46,.32,0],slate:[0x505962,.35,0],rail:[0x20262b,.29,0],rubber:[0x181b20,.71,1],void:[0x090b0e,.83,7],silver:[0x999fa4,.26,0],white:[0xe2e4df,.335,0],carbon:[0x303540,.38,2],bronze:[0x9e7750,.28,0],edge:[0x68707a,.32,0],ink:[0xb8bcb8,.56,8],ice:[0x6de4ed,.23,3],amber:[0xff9a39,.24,3],lens:[0x09263c,.11,4],red:[0xb44727,.37,0],knurl:[0x24282d,.55,5],vent:[0x1b2027,.6,6]
};
const paintIndex=Object.fromEntries(Object.entries(paints).map(([k,[c,r,t]])=>[k,[(c>>16)/255,((c>>8)&255)/255,(c&255)/255,r,t]]));
