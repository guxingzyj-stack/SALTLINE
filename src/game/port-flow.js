// Mission and holdout share the same authored locations, but have different
// pacing. Active units are budgeted for the device, independent of map size.
function slPortLimit(n,limit){
  if(!n.display?.phone)return limit;
  const ceiling={low:8,medium:10,high:11,ultra:11};
  return Math.min(limit,ceiling[n.quality?.name]||9);
}

function slPortPatrol(level,counts,density,capacity){
  // One pass per archetype before taking extras, even on dense maps.
  const types=["gull","hound","mech","wasp"],members=[];
  const qty=types.map(t=>counts[t]?Math.max(1,Math.round(counts[t]*density)):0);
  for(let round=0;round<Math.max(...qty);round++){
    types.forEach((type,j)=>{if(qty[j]>round)members.push(type)});
  }
  const circuit=[...new Set(level.objectives.map(item=>item.zone).concat(["yard","shed","quay"]))];
  return members.slice(0,Math.max(0,capacity)).map((type,j)=>({type,zone:circuit[j%circuit.length]}));
}

function slPortEntry(n,run,type,zone){
  const level=n.level,player=n.player,air=type==="gull"||type==="wasp";
  const list=level.enemySpawns||[],outer=level.outerSpawns||[];
  const active=n.enemies?.list||[];
  const here=player.pos;
  const anchor=zone&&level.objectives.find(o=>o.zone===zone)?.pos;
  const current=level.zones?.find(z=>here.x>=z.min[0]&&here.x<z.max[0]&&here.z>=z.min[1]&&here.z<z.max[1]);
  let choice=null,best=-Infinity;
  for(const pool of [outer,list])for(const site of pool){
    if(site.type!==(air?"air":"ground"))continue;
    const pos=site.pos,dx=pos.x-here.x,dz=pos.z-here.z;
    const dist=Math.hypot(dx,dz);
    if(dist<(zone?22:14))continue;
    if(level.coldPort){
      if(dist>48||n.squad.members.some(m=>m.alive&&!m.retired&&m.pos.distanceToSquared(pos)<13**2))continue;
      if(air&&n.physics.spatial.near(pos.x,pos.z,1).some(b=>b.min.x<pos.x+1&&b.max.x>pos.x-1&&
        b.min.z<pos.z+1&&b.max.z>pos.z-1&&b.min.y<pos.y+1&&b.max.y>pos.y-1))continue
    }
    if(!air&&!n.physics.nav.isWalkable(pos.x,pos.z))continue;
    if(active.some(a=>a.alive&&a.pos.distanceToSquared(pos)<9))continue;
    const idle=run.time-(run.used.get(site)??-100);
    // Only the opening roster has named districts. A queued member picks
    // a local position when it actually enters, even after a long crossing.
    let score=n.rng()*1.8;
    if(zone){
      score+=(site.zone===zone?120:0)-Math.abs(dist-38)*.055;
      // Large districts can extend over 100 m. Keep the opening patrol
      // within one short walk of its relay instead of at the far boundary.
      if(anchor){
        const gap=Math.hypot(pos.x-anchor.x,pos.z-anchor.z);
        // Loading a different title map changes the random sequence. Prefer
        // a point in this relay's district before randomizing within it.
        if(site.zone===zone&&gap<23)score+=20;
        score-=Math.abs(gap-13)*.24
      }
    }else{
      score-=Math.abs(dist-25)*.16;
      if(dist>42)score-=(dist-42)*.5;
      if(current&&site.zone===current.name)score+=1.6;
      if(level.coldPort){
        const goal=n.squad.target();
        const ax=goal.x-here.x,az=goal.z-here.z;
        if(ax*ax+az*az>24**2)score+=2.6*(dx*ax+dz*az)/(dist*Math.hypot(ax,az));
        if(n.camera){
          const clip=pos.clone().project(n.camera);
          if(clip.z>=-1&&clip.z<=1&&Math.abs(clip.x)<1.06&&Math.abs(clip.y)<1.06)score-=4
        }
      }else if(player.forward&&(dx*player.forward.x+dz*player.forward.z)>.65*dist)score-=3;
    }
    if(idle<8)score-=12-idle;
    if(score>best){choice=site;best=score}
  }
  if(!choice)return null;
  run.used.set(choice,run.time);
  return choice.pos.clone();
}

// Nearby uncompleted terminals take precedence, regardless of letter order.
function slPortFocus(run,pos){
  let target=null,near=12*12;
  for(const relay of run.relays){
    if(relay.cut)continue;
    if(!target)target=relay;
    const d=relay.o.pos.distanceToSquared(pos);
    if(d<near){near=d;target=relay}
  }
  return target;
}
