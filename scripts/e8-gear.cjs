'use strict';
const fs=require('fs'),assert=require('assert/strict'),d=require('../docs/bal01e8/d6.json');
const historical=require('../docs/bal01e8/objetos.json');
const save=(name,data)=>fs.writeFileSync('docs/bal01e8/'+name+'.json',JSON.stringify(data,null,1)+'\n');
const slots=['hat','torso','instrument','necklace'];
const gear=d.equipment.filter(x=>slots.includes(x.ranura));
const tops=gear.filter(x=>x.ranura==='torso');
const nodes=Object.fromEntries(d.unlockConditions.map(x=>[x.prenda,x.nodo]));
const [vest,jacket,science,coat]=tops.map(x=>x.id);
const original={
 sturdy_pack:'+3 pp de botín clásico',feather_cap:'+6 pp de botín clásico',
 brass_compass:'+4 % de notas clásicas, redondeado',shell_necklace:'+5 % al premio clásico y retorno de modalidades E.6',
 amber_charm:'+5 % sobre subvención base antes de S2',rain_hood:'+0,05 al factor automático con ayudantes',
 amulet:'+0,08 al factor automático con ayudantes',field_hat:'+0,10 al factor de conocimiento de campo',
 scholar_hat:'+0,20 al factor de conocimiento de campo'
};
function bonus(id,variant){
 if(id===coat&&variant==='coste')return '−5 % de libras de excavación';
 if(id===coat&&variant==='fragmentos')return '+1 fragmento en el 20 % de excavaciones';
 return original[id]||historical[id]?.bonus||d.effects.filter(x=>x.pieza===id).map(x=>x.efecto).join(' · ');
}
function patch(app,variant){
 const active=!['S1','S2'].includes(variant);
 const sub=(a,b)=>{assert(app.includes(a),a);app=app.replace(a,()=>b)};
 app=app.replace(/manualEncounterBonus=\(\)=>manual\(\)\*equip.reduce[^;]+;/, '');assert(!app.includes('equip.reduce'));
 sub('function canCraft(id){','function canCraft(id){if(RECIPES[id]?.e8Node&&!state.purchases[RECIPES[id].e8Node])return false;');
 const definitions=active?tops.map(r=>({id:r.id,name:r.nombre,node:nodes[r.id],requires:r.receta,bonus:bonus(r.id,variant)})):[];
 const init=`
 for(const x of ${JSON.stringify(definitions)}){
  ITEMS[x.id]={name:x.name,kind:'equip',slot:'torso',bonus:x.bonus};
  RECIPES[x.id]={requires:x.requires,e8Node:x.node};
  const n=RESEARCH_NODES.find(r=>r.id===x.node);
  n.name='Sastrería · '+x.name;n.desc='Desbloquea '+x.name+' · '+x.bonus;
 }
 if(!${active})for(const n of RESEARCH_NODES)if(/^n_equip_/.test(n.id))n.e4Stage=99;
 window.e8Native={manualEncounterBonus,knowledgeBonus,helperBonus,automaticSearchChance,voyageMoneyReward,voyageKnowledgeReward,rollLoot};
 `;
 return app.replace(/\n\}\)\(\);\s*$/,()=>init+'\n})();');
}
function game(seed,saved,variant='coste',hooks={}){
 const h=require('./e7-museum.cjs').game(seed,saved,'M1',app=> (hooks.patch||String)(patch(app,variant)));
 const {g}=h,s=g.state;
 for(const k of slots){
  const id=s.equipment[k];
  if(g.ITEMS[id]?.slot!==k||!(s.inventory[id]>0))s.equipment[k]=null;
 }
 for(const r of gear)if(g.ITEMS[r.id]&&variant!=='S1')g.ITEMS[r.id].bonus=bonus(r.id,variant);
 function card(id){
  const item=g.ITEMS[id],recipe=g.RECIPES[id];
  if(!item?.slot||!recipe)throw Error('No equipable');
  const missing={};
  for(const [k,n] of Object.entries(recipe.requires))if((s.inventory[k]||0)<n)missing[k]=n-(s.inventory[k]||0);
  const current=s.equipment[item.slot];
  return {id,name:item.name,slot:item.slot,bonus:item.bonus,missing,current,previous:g.ITEMS[current]?.bonus,unlocked:!nodes[id]||!!s.purchases[nodes[id]]};
 }
 h.e8={variant,card,list:slot=>gear.filter(x=>x.ranura===slot&&s.inventory[x.id]>0&&g.ITEMS[x.id]).map(x=>card(x.id))};
 hooks.attach?.(h);return h;
}
module.exports={d,gear,tops,slots,save,game,nodes,vest,jacket,science,coat,bonus};
if(require.main===module){
 const h=game(29),{g}=h,s=g.state;
 h.window.confirm=()=>true;
 for(const name of ['Europa','Asia','África','Norteamérica'])s.regionsVisited[g.REGIONS.find(r=>h.window.e4.continent(r)===name&&r.id!==s.currentRegion).id]=true;
 const plain=x=>JSON.parse(JSON.stringify(x));
 for(const slot of slots)assert.equal(gear.filter(x=>x.ranura===slot).length,4);
 function expand(req,path=[]){
  const out={};
  for(const [id,n] of Object.entries(req)){
   assert(g.ITEMS[id]&&!path.includes(id)&&n>0);
   const parts=g.RECIPES[id]?expand(g.RECIPES[id].requires,path.concat(id)):{[id]:1};
   for(const [k,v] of Object.entries(parts))out[k]=(out[k]||0)+v*n;
  }
  return out;
 }
 const rows=[];
 for(const r of d.recipes){
  assert.deepEqual(plain(g.RECIPES[r.id].requires),r.receta);
  assert.deepEqual(expand(r.receta),r.expandido);
  if(r.id==='polar_coat'){assert(!g.ITEMS[r.id].slot);continue}
  const x=gear.find(t=>t.id===r.id),n=g.RESEARCH_NODES.find(t=>t.id===nodes[r.id]);
  rows.push({id:r.id,nombre:x.nombre,ranura:x.ranura,original:historical[r.id]?.bonus||'Marcador',propuesta:bonus(r.id,'coste'),receta:r.receta,expandido:r.expandido,etapa:n?.e4Stage,nodo:n?.id,libras:n?.money,K:n?.knowledge,dependencias:n?.reqAll,limitante:x.material_limitante,tiradasD6:x.tiradas_limitantes,arte:x.ilustracion});
  if(!n)continue;
  assert(fs.existsSync('www/img/equipo-ux01f/'+r.id+'.webp'));
  g.equipItem(r.id);assert.notEqual(s.equipment.torso,r.id);
  Object.assign(s.inventory,r.receta);assert(!g.canCraft(r.id));s.purchases[n.id]=true;
  assert(g.craftItem(r.id));assert(!g.craftItem(r.id));g.equipItem(r.id);
  assert.equal(s.equipment.torso,r.id);for(const k in r.receta)assert.equal(s.inventory[k],0);
 }
 const restored=game(29,h.e6.exportData()).g.state;
 assert.equal(restored.equipment.torso,coat);assert.equal(restored.money,s.money);
 for(const id in nodes)assert(restored.purchases[nodes[id]]&&restored.inventory[id]===1);
 save('catalogo',rows);
}
