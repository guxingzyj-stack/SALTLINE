// The north-up pause chart is drawn only on entry. Its footprints come from
// this session's collision geometry, including the shared inner harbour.
function slDrawChart(el,n){
  const {level,physics,player}=n;
  if(!level?.districts||!physics||!player?.pos){el.hidden=true;return}
  el.hidden=false;
  const side=360,{min,max,quayX}=Kn,scale=side/(max.z-min.z);
  const X=x=>Math.round((x-min.x)*scale),Z=z=>Math.round((z-min.z)*scale);
  const px=X(player.pos.x),pz=Z(player.pos.z),coast=X(quayX);
  const area=slPortArea(level,player.pos);
  let grid="",foot="",lanes="",markers="",titles="";
  for(let k=0;k<=side;k+=10*scale)grid+="M"+k+" 0v360M0 "+k+"h360";
  for(const b of physics.boxes){
    if(b.noNav||b.bulletOnly||b.playerOnly||b.wreck||b.tag==="backdrop"||b.min.y>1.5||b.max.y<.47)continue;
    const x=X(b.min.x),z=Z(b.min.z),w=Math.max(1,X(b.max.x)-x),h=Math.max(1,Z(b.max.z)-z);
    foot+=`M${x} ${z}h${w}v${h}h-${w}Z`;
  }
  for(const z of [-33,31])lanes+=`M${X(-73)} ${Z(z)}H${coast-5}`;
  lanes+=`M${X(-43)} ${Z(-58)}V${Z(58)}`;
  if(level.coldPort)for(const [x,z,length,vertical] of slColdRoads){
    lanes+=`M${X(x)} ${Z(z)}${vertical?"V"+Z(z+length):"H"+X(x+length)}`;
  }
  for(const s of level.supplies){
    const x=X(s.pos.x),y=Z(s.pos.z);
    markers+=`<g transform="translate(${x} ${y})"><circle r="8" fill="#062931"/><path d="M-5 0H5M0 -5V5" stroke="#8ff5dc" stroke-width="3"/></g>`;
  }
  const run=n.game?.run,focus=run?.focus;
  const blocked=[[px,pz,17],...level.supplies.map(s=>[X(s.pos.x),Z(s.pos.z),8])];
  for(const relay of run?.relays||[]){
    if(relay.cut)continue;
    const x=X(relay.o.pos.x),y=Z(relay.o.pos.z),lead=relay===focus;
    blocked.push([x,y,13]);
    markers+=`<g class="sl-port-relay" transform="translate(${x} ${y})">
      <title>${relay.o.label}</title>
      <rect x="-12" y="-12" width="24" height="24" rx="2" fill="${lead?"#ffc36a":"#0b2637"}" stroke="${lead?"#ffe1ae":"#64d2ff"}" stroke-width="2"/>
      <text text-anchor="middle" y="7" font-size="20" font-weight="700" fill="${lead?"#142331":"#b2e9ff"}">${relay.short}</text></g>`;
  }
  if(n.squad?.enabled){
    function point(pos,text,color){
      const x=X(pos.x),y=Z(pos.z);
      blocked.push([x,y,11]);
      markers+='<g transform="translate('+x+' '+y+')"><circle r="11" fill="#0b2637" stroke="'+color+'" stroke-width="2"/><text text-anchor="middle" y="5" font-size="13" font-weight="bold" fill="'+color+'">'+text+'</text></g>'
    }
    const squad=n.squad;
    for(const m of squad.members){
      if(m!==squad.active&&!m.retired&&m.seat<0)point(m.pos,m.alive?m.id+1:"+",m.alive?"#8ff4e7":"#ffa16d")
    }
    if(squad.car?.ready&&!squad.seated)point(squad.car.pos,"车","#d7eaf4");
    if(squad.target())point(squad.target(),"◆","#ffc36a")
  }
  const anchors={west:[-57,12],north:[-12,-54],south:[-9,52],freezer:[-100,-96],intermodal:[-102,95],exchange:[-114,-16]};
  for(const site of level.districts){
    const {id,label}=site;
    const [x,z]=anchors[id]||[site.x,site.z],cx=X(x),az=Z(z);
    // Slide names along the district first. Keep the marker and its label
    // readable even when the player is standing right beside a terminal.
    const offsets=id==="west"?[[0,0],[0,34],[0,-34],[0,-68],[0,-102],[0,52]]:
      [[0,0],[64,0],[-64,0],[-120,0],[0,az<180?30:-30]];
    const [ax,y]=offsets.map(([dx,dy])=>[cx+dx,az+dy]).find(([u,v])=>
      u>=47&&u<=coast-47&&v>=14&&v<=346&&
      blocked.every(([bx,bz,r])=>Math.abs(u-bx)>48+r||Math.abs(v-bz)>14+r))||[cx,az];
    titles+=`<g transform="translate(${ax} ${y})"><rect x="-46" y="-13" width="92" height="26" rx="2" fill="#091b26" fill-opacity=".87"/>
      <text text-anchor="middle" y="6" fill="${label===area?"#ffc36a":"#e3f1f4"}" font-size="18" font-weight="600" letter-spacing="1">${label}</text></g>`;
  }
  const angle=Math.round(-player.yaw*180/Math.PI);
  el.innerHTML=`<svg viewBox="0 0 360 360" role="img" aria-label="港区地图，北方朝上，当前位置${area}">
    <rect width="360" height="360" fill="#183743"/>
    <path d="M${coast} 0H360V360H${coast}Z" fill="#0c2538"/>
    <path d="${grid}" fill="none" stroke="#85afbd" stroke-opacity=".15"/>
    <path d="${lanes}" stroke="#577984" stroke-width="8" fill="none" opacity=".5"/>
    <path d="${lanes}" stroke="#bdd0cc" stroke-width="1.1" stroke-dasharray="5 4" fill="none"/>
    <path d="${foot}" fill="#567885" stroke="#87afba" stroke-width=".65"/>
    <path d="M${coast} 0V360" stroke="#6aacc3" stroke-width="2"/>
    <path d="M337 9l-8 20 8-5 8 5Z" fill="#def5f7"/>
    <text x="337" y="47" text-anchor="middle" font-size="17" font-weight="700" fill="#def5f7">N</text>
    ${titles}${markers}
    <g transform="translate(${px} ${pz}) rotate(${angle})">
      <circle r="17" fill="#ffb349" fill-opacity=".2" stroke="#ffca6b"/>
      <path d="M0 -13L10 10 0 5 -10 10Z" fill="#ffbf59" stroke="#172432" stroke-width="2"/>
    </g>
  </svg><figcaption><b>${area}</b>${focus?`<em>${area===focus.o.site?"中继 "+focus.short:focus.short+" · "+focus.o.site}</em>`:""}<span>补给点</span></figcaption>`;
}
