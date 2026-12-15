const sl12Blocks=/*@asset hero/parts.json*/null,sl12Palette=/*@asset hero/palette.json*/null,sl12Metrics=/*@asset hero/registration.json*/null,sl12Meshes=new Map();
const slRoleBlocks=/*@asset roster/blocks.json*/null,slRolePalette=/*@asset roster/palette.json*/null;
const slHeroRoster=/*@asset roster/roles.json*/null;
const slRoleIndex=new Map(slHeroRoster.map(r=>[r.id,r]));
const slRolePref='saltline.hero.role.v1';
let slCurrentRole='06';
try{
 const stored=localStorage.getItem(slRolePref);
 if(slRoleIndex.has(stored))slCurrentRole=stored;
}catch(_){}
function slHeroSelected(){return slCurrentRole}
function slHeroSelect(id){
 if(slRoleIndex.has(id)){
  slCurrentRole=id;
  try{localStorage.setItem(slRolePref,id)}catch(_){}
 }
 return slCurrentRole;
}
