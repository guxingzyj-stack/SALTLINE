function slThumbLayout(W,H,safe={},cfg={},custom=null){
 const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
 const L=safe.left||0,T=safe.top||0,uw=Math.max(1,W-L-(safe.right||0)),uh=Math.max(1,H-T-(safe.bottom||0));
 const u=Math.min(1.5,uw/732,uh/374),w=uw/u,h=uh/u,mirror=!!cfg.lefty,claw=cfg.grip==="claw";
 const mult=cfg.size==="lg"?1.135:cfg.size==="sm"?.88:1;
 const minTap=Math.min(44,57*u),baseX=tx=>L+(mirror?uw-tx*u:tx*u),baseY=ty=>T+ty*u;
 let keys={},box=(x,y,width,height)=>({x:baseX(x),y:baseY(y),w:width*u,h:height*u});
 function key(id,x,y,size,scale=1){
   let d=Math.max(minTap,size*u*(1+(mult-1)*scale)),p=custom&&custom[id];
   let cx=baseX(x),cy=baseY(y);
   if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y)){cx=p.x*W;cy=p.y*H}
   let b={x:clamp(cx,L+4+d/2,L+uw-4-d/2),y:clamp(cy,T+4+d/2,T+uh-4-d/2),w:d,h:d};
   keys[id]=b;return b
 }
 const bh=Math.max(44,minTap/u),belt=box(w/2,h-16-bh/2,Math.min(342,w*.415),bh);
 const side=Math.min(1.19,Math.max(1,w/855)),rise=Math.min(1.26,Math.max(1,h/416));
 const joy=key("stick",116*side,h-96*rise,116);
 const run={x:clamp(joy.x,L+55*u,L+uw-55*u),y:Math.max(T+19*u,joy.y-joy.h/2-27*u),w:106*u,h:36*u};
 // Two thumb lanes. Leave the centre free for tracking while firing.
 const aim=w-126*side,outer=w-44*side;
 key("fireL",claw?69:116*side,claw?65:h-250*rise-Math.max(0,mult-1)*59,claw?80:64);
 key("fire",aim,h-134*rise,82);
 key("ads",aim,h-220*rise,60);
 key("jump",outer,h-142*rise,54);
 key("crouch",outer,h-55*rise,55);
 key("reload",w-143*side,h-47*rise,52);
 key("interact",w-220*side,h-129*rise,66);
 key("toss",w-49*side,h-229*rise,62,.7);
 key("kits",w-202*side,h-228*rise,53,.65);
 key("phase",w-272*side,h-228*rise,58,.65);
 key("pause",w-126,35,45,.55);
 key("gyro",w-191,35,44,.55);
 const camera=box(w-159.5,85,115,42);
 // Existing custom layouts keep their coordinates. Find room for the two new keys locally.
 if(custom){
   const reserved=[run,box(w-52,56,84,94),camera,belt,box(w/2,34,Math.min(302,w-467),51),box(w/2,h/2,86,75)];
   for(const id of ["toss","kits","phase"]){
     if(custom[id])continue;
     const b=keys[id],rad=b.w*.5;
     function free(x,y){
       if(x<L+rad+4||y<T+rad+4||x>L+uw-rad-4||y>T+uh-rad-4)return false;
       for(const k in keys)if(k!==id&&Math.hypot(x-keys[k].x,y-keys[k].y)<rad+keys[k].w*.5+2.5)return false;
       return !reserved.some(a=>Math.hypot(Math.max(0,Math.abs(x-a.x)-a.w/2),Math.max(0,Math.abs(y-a.y)-a.h/2))<rad+2)
     }
     if(free(b.x,b.y))continue;
     search:for(let i=1;i<30;i++)for(let j=0;j<32;j++){
        const x=b.x+Math.cos(j*Math.PI/16)*i*9*u,y=b.y+Math.sin(j*Math.PI/16)*i*9*u;
        if(free(x,y)){b.x=x;b.y=y;break search}
     }
   }
 }
 // The board action replaces the interaction disk. Honour a saved anchor
 // and fit a compact card locally without writing back to the layout.
 const radar=box(w-52,51,84,84),anchor=keys.interact;
 const card=box(w-Math.min(252*side,w/2-125),h-108*rise,116*Math.sqrt(mult),50*Math.sqrt(mult));
 if(custom?.interact){card.x=anchor.x;card.y=anchor.y}
 card.h=Math.max(minTap,card.h);
 const fixed=[run,belt,camera,radar,box(w/2,h/2,84,66)];
 function fits(b){
   if(b.x-b.w/2<L+3||b.y-b.h/2<T+3||b.x+b.w/2>L+uw-3||b.y+b.h/2>T+uh-3)return false;
   if(fixed.some(a=>Math.abs(a.x-b.x)<(a.w+b.w)/2+2&&Math.abs(a.y-b.y)<(a.h+b.h)/2+2))return false;
   for(const k in keys){
     let a=keys[k];
     if(k!=="interact"&&Math.hypot(Math.max(0,Math.abs(a.x-b.x)-b.w/2),Math.max(0,Math.abs(a.y-b.y)-b.h/2))<a.w/2+3)return false
   }
   return true
 }
 let board=card;
 if(!fits(card)){
   const compact={...card,w:Math.max(62,76*u)};
   board=anchor;
   search:for(let i=0;i<=16;i++)for(const b of [card,compact])for(let j=0;j<(i?16:1);j++){
     const next={...b,x:b.x+Math.cos(j*Math.PI/8)*i*8*u,y:b.y+Math.sin(j*Math.PI/8)*i*8*u};
     if(fits(next)){board=next;break search}
   }
 }
 // A short, off-screen objective label sits between the two action rows.
 // Pick a clear slot once per layout change, never query the DOM per frame.
 const clear=(a,b)=>Math.abs(a.x-b.x)>(a.w+b.w)/2+2||Math.abs(a.y-b.y)>(a.h+b.h)/2+2;
 function routeSlot(aimSide){
   for(const [x,y] of (aimSide?[[46,98],[218,181],[218,179],[265,182]]:[[218,180],[242,206],[228,145]])){
     const b=box(aimSide?w-x*side:x*side,h-y*rise,Math.max(80,82*u)/u,Math.max(17,20*u)/u);
     if(fits(b)&&clear(b,board)&&clear(b,anchor))return b
   }
   return null
 }
 const route=[routeSlot(false),routeSlot(true)];
 if(mirror)route.reverse();
 return {keys,u,run,mirror,claw,camera,radar,belt,board,route,
  obj:box(claw?122:14,15,Math.min(claw?186:242,w*.5-(claw?244:150)),60),
  safe:{L,T,uw,uh},mid:L+uw/2,joyDist:joy.w*.374,
  edit:box(w/2,34,Math.min(302,w-467),51),side:mirror?-1:1};
}
function slPadIcon(id){
 const paths={
  phase:'M12 2l7 5v9l-7 6-7-6V7l7-5zM5 9l7 5 7-5M12 14v8M9 8l3-2 3 2-3 2-3-2z',
  kits:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  toss:'M12 2l2.55 6.8L22 12l-7.45 3.2L12 22l-2.55-6.8L2 12l7.45-3.2zM12 10.2v3.6M10.2 12h3.6',
  frost:'M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10.6l4-1.1-1-4.1M17 18.6l-1-4.1 4-1.1M7 18.6l1-4.1-4-1.1M20 10.6l-4-1.1 1-4.1',
  smoke:'M3 15h13a4 4 0 1 0-3.8-5.2M2 11h4a4 4 0 1 0-4-4M5 19h7a3 3 0 0 1 2.8 2M18 3a6.6 6.6 0 0 1 4.4 4',
  arc:'M14 2L4 14h7l-1 8 10-12h-7l1-8z',
  mend:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  stop:'M5 5l14 14M19 5L5 19',

  fire:'M12 2v4m0 12v4M2 12h4m12 0h4M7 4.6a9 9 0 0 0-2.4 2.4M17 4.6a9 9 0 0 1 2.4 2.4M4.6 17a9 9 0 0 0 2.4 2.4M19.4 17a9 9 0 0 1-2.4 2.4M14 7l-5.4 6h3.6l-2.2 4 5.4-6h-3.6z',
  ads:'M19.7 12a7.7 7.7 0 1 1-15.4 0 7.7 7.7 0 1 1 15.4 0M12 1.5v6m0 9v6M1.5 12h6m9 0h6M11.7 12h.6',
  jump:'M12 5.1a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 1 1 0 3.6M5 8l5-.9 4.8.6L20 3M11.5 7.3l.7 6.1-4.6 3-4.1-.4m8.7-2.6 5.1-.7 2.8 4.4M5 22h14M12 20v-3',
  crouch:'M15 6.6a2 2 0 1 1 0-4 2 2 0 1 1 0 4M11.5 8 6 14l8 1.2-2.4 5.3H16M11.5 8l3.6 4.4 5-1.3M6 14l-2 4.1 5 2.4H3',
  reload:'M5.5 9A7.5 7.5 0 0 1 18 7l1.2 2.1m.5-5.1-.5 5.1-5-.4m4.3 6.3A7.5 7.5 0 0 1 6 17l-1.2-2.1m-.5 5.1.5-5.1 5 .4',
  gyro:'M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M22 12c0 5.6-20 5.6-20 0s20-5.6 20 0M12 2c5.6 0 5.6 20 0 20S6.4 2 12 2',
  pause:'M7.2 5h2.4v14H7.2zM14.4 5h2.4v14h-2.4z',
  interact:'M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4m4-4 3 3 5-6',
  run:'M5 12l7-6 7 6M5 19l7-6 7 6',
  stick:'M8 5l4-3 4 3m3 3 3 4-3 4m-3 3-4 3-4-3M5 16l-3-4 3-4'
 };
 return paths[id==="fireL"?"fire":id]||""
}
function slPadSvg(id){
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(id==="stick"?'.45':'1.85')+'" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+slPadIcon(id)+'"/></svg>'
}


const slItemArt={
  "rifle":"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 368 142'%3E%3Cpath fill='%23f5faf9' stroke='%23f5faf9' stroke-width='2' stroke-linejoin='round' fill-rule='evenodd' d='M127 4 144 6 144 16 151 21 157 22 163 27 162 30 209 30 209 32 210 30 213 30 213 32 214 30 217 30 217 32 218 30 221 30 221 32 222 30 225 30 225 32 226 30 229 30 229 32 230 30 233 30 233 32 234 30 237 30 237 32 241 30 242 32 242 30 248 30 252 26 279 26 285 30 282 32 294 32 284 33 292 37 364 38 364 54 327 54 323 57 311 58 266 58 267 62 263 65 259 62 234 63 228 72 223 71 224 65 222 62 191 63 189 61 183 66 183 73 192 96 205 110 217 114 196 138 188 138 185 132 165 113 155 95 151 78 136 80 119 77 110 95 111 104 108 106 82 104 79 99 71 98 52 89 35 75 21 75 18 80 5 81 4 36 7 34 21 33 31 29 76 29 84 34 88 34 92 30 109 31 112 24 108 22 115 20 118 6ZM44 51 43 64 46 71 58 83 74 90 93 89 105 64 104 58 88 55 87 51ZM233 59 227 60 228 64 235 60ZM131 65 129 68 122 70 121 73 128 75 148 74 148 68 143 66 140 70 135 70 136 65Z'/%3E%3C/svg%3E","pistol":"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 368 285'%3E%3Cpath fill='%23f5faf9' stroke='%23f5faf9' stroke-width='2' stroke-linejoin='round' fill-rule='evenodd' d='M56 4 73 4 73 6 77 6 91 16 110 19 226 17 241 18 241 20 247 22 313 21 319 23 321 17 334 16 338 18 344 28 345 36 362 50 364 83 361 99 347 111 343 111 342 116 321 134 308 134 295 139 264 139 250 135 237 156 220 169 140 169 130 173 118 195 100 254 108 261 108 272 106 274 101 276 100 279 96 279 96 281 12 281 14 279 10 279 10 276 4 273 4 261 7 259 13 219 28 166 45 134 45 129 38 119 11 113 5 100 5 73 11 65 11 54 28 39 27 37 32 35 30 33 39 17ZM156 122 143 145 146 149 202 149 210 143 219 128 219 125 214 122Z'/%3E%3C/svg%3E","shotgun":"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 368 107'%3E%3Cpath fill='%23f5faf9' stroke='%23f5faf9' stroke-width='2' stroke-linejoin='round' fill-rule='evenodd' d='M152 4 172 5 181 10 194 10 200 16 210 17 213 15 291 15 299 19 312 19 317 14 330 14 336 21 363 20 364 45 360 46 359 56 335 55 327 61 222 61 220 63 210 63 205 75 201 76 177 76 172 71 168 75 129 75 121 94 124 101 119 103 95 103 89 100 106 61 106 53 50 75 18 75 16 78 8 78 4 74 4 25 9 20 16 20 20 17 64 17 77 18 81 22 97 22 101 18 108 18 101 17 103 14 108 14 108 16 110 14 115 14 115 16 116 14 122 14 123 16 123 14 128 14 130 11 141 11 145 5ZM43 37 38 41 38 64 46 64 95 44 95 39 92 37ZM168 55 165 59 138 58 134 69 164 69 169 62Z'/%3E%3C/svg%3E","railgun":"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 368 88'%3E%3Cpath fill='%23f5faf9' stroke='%23f5faf9' stroke-width='2' stroke-linejoin='round' fill-rule='evenodd' d='M146 4 171 5 169 20 152 20 156 23 154 25 343 26 363 30 364 42 361 45 341 46 241 46 200 47 184 50 159 49 147 55 147 76 123 77 121 76 121 64 99 64 93 76 94 84 71 84 83 55 85 55 77 48 71 49 43 66 4 66 4 31 8 27 27 27 29 24 62 24 81 27 79 26 80 23 88 23 94 18 71 20 69 6 114 7 116 5 137 6ZM107 20 104 22 141 22 138 20ZM216 34 215 38 349 37 349 34ZM41 37 39 38 39 58 41 60 47 60 72 45 70 44 70 37ZM105 52 102 60 120 60 118 52Z'/%3E%3C/svg%3E","lmg":"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 368 121'%3E%3Cpath fill='%23f5faf9' stroke='%23f5faf9' stroke-width='2' stroke-linejoin='round' fill-rule='evenodd' d='M135 4 185 4 208 25 260 24 272 28 272 30 274 28 288 28 288 30 290 28 294 28 294 30 299 28 299 30 319 35 363 35 364 54 363 56 316 57 316 59 309 59 309 61 284 64 271 69 231 69 226 66 218 66 217 100 205 116 199 117 154 116 140 103 140 83 112 83 104 104 106 107 104 112 74 105 74 100 76 100 90 70 90 67 85 65 85 58 66 73 43 75 35 80 5 80 5 31 16 26 60 26 62 28 81 29 81 27 89 27 88 14 115 15 115 24 118 24ZM141 16 135 23 189 24 182 16ZM40 43 35 47 35 65 44 69 61 67 80 52 80 46 76 43ZM118 69 114 78 137 78 140 75 140 69Z'/%3E%3C/svg%3E"
};

// Slot IDs remain input targets. A different art entry may occupy any target.
function rc6HudTitle(slot){
 return slot.name||slot.short||({rifle:"步枪",pistol:"手枪",shotgun:"霰弹枪",railgun:"磁轨枪",lmg:"轻机枪"})[slot.type||slot.id]||"武器";
}
function rc6HudIcon(slot){
 const svg=slot.art&&typeof rc6Icon==="function"&&rc6Icon(slot.art,slot.optic);
 return svg||slItemArt[slot.type]||slItemArt[slot.id]||slItemArt.rifle;
}
function rc6HudMarkup(s){
 return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}
function rc6HudDesktop(panel,slots,selected){
 if(!slots||slots.length<2){
   if(panel.rc6Rows){panel.innerHTML="";panel.rc6Rows=null}
   return
 }
 let refs=panel.rc6Rows,layout=!refs||refs.length!==slots.length;
 if(!layout)for(let i=0;i<slots.length;i++){
   const s=slots[i],q=refs[i];
   if(s.id!==q.id||s.art!==q.art||s.optic!==q.optic||s.type!==q.type||s.short!==q.short||s.name!==q.name){layout=true;break}
 }
 if(layout){
   refs=panel.rc6Rows=slots.map((s,i)=>{
     const code=({rifle:"1",pistol:"2",shotgun:"3",railgun:"4",lmg:"0"})[s.id]||String(i+1);
     return {id:s.id,type:s.type,art:s.art,optic:s.optic,short:s.short,name:s.name,code,
       title:rc6HudMarkup(rc6HudTitle(s)),label:rc6HudMarkup(s.short||rc6HudTitle(s)),icon:rc6HudMarkup(rc6HudIcon(s))};
   });
 }
 let changed=layout;
 for(let i=0;i<slots.length;i++){
   const s=slots[i],q=refs[i],on=s.id===selected,am=Math.max(0,s.ammo|0),rs=s.reserve===Infinity?"∞":Math.max(0,s.reserve|0);
   if(on===q.on&&am===q.am&&rs===q.rs)continue;
   q.on=on;q.am=am;q.rs=rs;
   if(q.node&&q.node.lastChild?.nodeType===3){
     q.node.classList.toggle("on",on);
     q.node.lastChild.nodeValue=" "+am+"/"+rs;
   }else changed=true;
 }
 if(changed){
   panel.innerHTML='<div class="h-slots">'+refs.map(q=>`<span class="h-slot${q.on?" on":""
    }" data-pick="${rc6HudMarkup(q.id)
    }" title="点选${q.title
    } · ${q.code
    }"><kbd>${q.code
    }</kbd><img class="sl-icon" alt="" draggable="false" src="${q.icon
    }"><span class="sl-compact-label">${q.label
    }</span> ${q.am
    }/${q.rs
    }</span>`).join("")+"</div>";
   const elements=panel.firstElementChild?.children;
   if(elements)for(let i=0;i<refs.length;i++)refs[i].node=elements[i];
 }
}

