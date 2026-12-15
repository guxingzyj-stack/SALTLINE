// Horizontal root travel in metres for one step (half a full gait cycle).
// Keep this scale common to the camera's distance clock and the leg solver.
function slHeroStepDistance(run=0,crouch=0,strideX=0,strideZ=1){
 return (.96+.38*run-.24*crouch)*(1-.15*Math.abs(strideX)-.10*Math.max(0,-strideZ));
}

// In the loaded part of stance the foot moves against the root at the same
// speed. A Hermite transition unloads the leg towards each end, with zero
// velocity at the limit. The shorter lateral excursion avoids crossed feet.
function slHeroPlant(t,reach,travel){
 const edge=Math.abs(t-.5),ratio=reach/travel;
 const flat=Math.min(.21,ratio*Math.min(.62,2.03*ratio));
 if(edge<=flat)return (.5-t)*travel;
 const width=Math.min(.5-flat,2.78*(ratio-flat));
 const a=Math.min(1,(edge-flat)/width);
 return Math.sign(.5-t)*(flat*travel+(reach-flat*travel)*a*a*(3-2*a)
                         +travel*width*a*(1-a)*(1-a));
}

function slHeroToe(t,run,crouch){
 // Toe down after push-off, then heel first on the approach to contact.
 if(t<.61)return (.35+.23*run-.12*crouch)*Math.sin(Math.PI*t/.61)**2;
 return -(.19+.045*run-.07*crouch)*Math.sin(Math.PI*(t-.61)/.39)**2;
}

function slHeroFootCycle(phase,side,run,crouch,strideX,strideZ,travel){
 const beat=phase/Math.PI+(side>0?.5:1.5);
 const tick=beat-2*Math.floor(beat*.5),passing=tick<1,t=passing?tick:tick-1;
 const arc=passing?Math.sin(Math.PI*t)**2:0;
 // Delay the passing foot just behind the hip at mid-swing, then extend
 // the knee. Both ends of the swing join the support curve at rest.
 const f=t-(.055+.032*run)*arc,sweep=2*f*f*(3-2*f)-1;
 const trace=(reach,d=travel)=>passing?reach*sweep:slHeroPlant(t,reach,d);
 const backward=Math.max(0,-strideZ),sideways=Math.abs(strideX);
 const toe=passing?slHeroToe(t,run,crouch):0;
 const heel=passing?slHeroToe(1-t,run,crouch):0;
 return {
  arc,
  roll:Math.max(0,strideZ)*toe+backward*heel+sideways*.38*(toe+heel),
  sideStep:trace(54-9*crouch+4*run),
  reach:trace((132+31*run-35*crouch)*(1-.11*backward)),
  pivot:trace(33,74)
 };
}
