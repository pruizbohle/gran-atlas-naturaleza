const fs=require('fs');
const {make}=require('/home/claude/gran-atlas-naturaleza/tests/helpers/mec01-game.cjs');
const h=make({now:Date.UTC(2027,2,1),headless:true,full:true}),{g}=h;
const out={};
for(const [id,it] of Object.entries(g.ITEMS)){ if(it.slot||/equip|artifact/.test(it.kind||'')||g.RECIPES[id]&&!/fossil/.test(it.kind||'')) out[id]={name:it.name,slot:it.slot,kind:it.kind,bonus:it.bonus,rarity:it.rarity,recipe:g.RECIPES[id]&&g.RECIPES[id].requires,extra:Object.keys(g.RECIPES[id]||{}).filter(k=>k!=='requires')}; }
fs.mkdirSync('docs/bal01d6/datos-motor',{recursive:true});
fs.writeFileSync('docs/bal01d6/datos-motor/objetos.json',JSON.stringify(out,null,1));
for(const [k,v] of Object.entries(out)) console.log(k,'|',v.name,'|',v.slot,'|',v.kind,'|',JSON.stringify(v.recipe),'|',v.bonus);
