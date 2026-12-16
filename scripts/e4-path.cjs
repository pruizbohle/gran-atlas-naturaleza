'use strict';
// Recorrido de estrés. Usa la compilación repetible del control GEO-CART.
const fs=require('fs'),{transform,preludeTransform}=require('./e4-cache.cjs')('GEO-CART');
let seed=29;
const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const original=process.argv.includes('--primero');
const h=require('../tests/helpers/mec01-game.cjs').make({full:true,headless:true,now:Date.UTC(2027,2,1),rng,preludeTransform,app:transform(fs.readFileSync('www/js/app.js','utf8'))});
h.window.confirm=()=>true;
const g=h.g,s=g.state,e=h.window.e4,events=[];
const count=()=>Object.keys(s.published).length;
const log=event=>{
 const row={event,at:h.now,prestige:s.prestige,money:s.money,knowledge:s.knowledge,books:count(),stage:e.geo.stage(),voyages:s.museum.voyagesCompleted};
 events.push(row);console.log(row.event,row.stage,row.prestige,row.books,row.voyages);
 fs.writeFileSync('docs/bal01e4/'+(original?'recorrido':'itinerario')+'.json',JSON.stringify(events,null,2)+'\n');
};
const buy=id=>{if(!s.purchases[id]&&g.canBuy(g.RESEARCH_NODES.find(n=>n.id===id))){g.buyNode(id);log(id)}};
const craft=id=>{
 if((!s.craftedItems[id]||(!original&&id==='sturdy_pack'&&s.craftedItems.polar_coat&&!s.inventory[id]&&!s.craftedItems.sounding_kit))&&g.canCraft(id)){g.craftItem(id);log(id)}
};
const gates=['asia_1','africa_1','nuevo_mundo_1','norteamerica_1','sudamerica_1','oceania_1','polos_1','mares_superficiales_1','exploracion_profunda_1','exploracion_abisal_1'];
log('inicio');
for(let turn=0;turn<2400;turn++){
 h.now+=900000;g.tick();
 if(turn<10)for(let j=0;j<10;j++)g.encounter('manual',h.now,false);
 g.requestGrant();
 for(const k of ['novato','capacitacion_1','astillero','metodo_1','cuaderno_1','sociedad_1','gabinete_1','rutas_1','rutas_2'])buy(k);
 for(const k of ['brass_compass','oceanic_quadrant','binoculars','field_telescope','field_hat','feather_cap','scholar_hat','rain_hood','sturdy_pack','polar_coat','sounding_kit',...g.CARTOGRAPHY3400.map(d=>d.map),'world_map'])craft(k);
 for(const k of gates)buy(k);
 const st=e.geo.stage();
 const route=['coast','north','carpathians','atlantic_survey','atlantic_survey','alps','alps'][st];
 for(let i=0;i<2;i++){
  const v=g.VOYAGES.find(v=>v.id===route&&g.voyageRoute3280(v).ready);
  if(v&&s.money>v.cost+150)g.sail(v.id);
 }
 if(count()<20)for(const id of Object.keys(s.discovered)){
  if(s.published[id])continue;
  let n=s.stages[id]||0;
  if(n<5&&g.stageRequirements(id,n).allOk&&s.money>g.stageRequirements(id,n).money+350)g.advanceSpecies(id);
  if(s.stages[id]===5)g.publishMonograph(id);
 }
 if(count()>=20&&s.prestige<480&&s.knowledge>1500)e.compile();
 const available=g.REGIONS.filter(r=>g.regionRequirementsMet(r));
 const next=available.find(r=>!s.regionsVisited[r.id]&&e.continent(r)!=='Europa'&&!g.REGIONS.some(q=>s.regionsVisited[q.id]&&e.continent(q)===e.continent(r)));
 const missing=!s.inventory.beaver_tail_scale&&(!original&&s.craftedItems.polar_coat?!s.inventory.sturdy_pack&&!s.craftedItems.sounding_kit:!s.craftedItems.sturdy_pack)?'castor_europeo':(s.inventory.owl_feather||0)<2&&!s.craftedItems.feather_cap?'buho_real':null;
 const target=next||(turn%12===0&&(available.find(r=>!s.regionsVisited[r.id]&&e.continent(r)==='Europa')||available.find(r=>missing&&r.species.includes(missing))||available[turn/12%available.length]));
 if(target){
  if(!s.regionUnlocked[target.id])g.unlockRegion(target.id);
  g.setRegion(target.id);
  if(e.geo.stage()>st)log('visita '+e.continent(target));
 }
 if(e.geo.stage()>=4&&!s.purchases.excavaciones_1){
  buy('paleontologia_1');buy('excavaciones_1');
  if(g.canStartExcavation('british_cliffs')){g.startExcavation('british_cliffs',h.now);log('excavación británica')}
 }
 if(e.geo.stage()===10)break;
 if(turn%200===199)log('control '+turn);
}
log('cierre');
