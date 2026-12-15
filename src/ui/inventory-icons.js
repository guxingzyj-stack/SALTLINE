const rc6BakedHud=/*@asset hud/icons.json*/null;
const rc8Decoded={};
function rc6Icon(key,optic){
 const e=rc6ByKey.get(key);
 if(!e)return "";
 const id=key+"_"+(optic??e.base.optic);
 if(rc8Decoded[id])return rc8Decoded[id];
 const data=rc6BakedHud[id];
 if(!data)return slItemArt[e.type]||"";
 const s=atob(data);let i=0;
 function read(){let n=0,b,l=0;do{b=s.charCodeAt(i++);n|=(b&127)<<l;l+=7}while(b&128);return n}
 function d(){const v=read();return (v>>>1)^-(v&1)}
 const w=read(),h=read();let loop="";
 while(i<s.length){
   let count=read(),x=0,y=0;loop+="M";
   for(let j=0;j<count;j++){x+=d();y+=d();loop+=(j?" ":"")+x+" "+y}
   loop+="Z"
 }
 const source="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 "+w+" "+h+"'><path fill='#f5faf9' stroke='#f5faf9' stroke-width='2' stroke-linejoin='round' fill-rule='evenodd' d='"+loop+"'/></svg>";
 return rc8Decoded[id]="data:image/svg+xml,"+source.replace(/[%#<>"]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase())
}

