'use strict';
// Función autocontenida para inyectar en la copia en memoria.
function geography(s,maps,regions,stages){
 const routes=[['north','alps'],['carpathians','balkans'],['atlantic_survey'],['atlantic_survey'],['atlantic_survey','alps'],['alps','north']];
 const bonuses=['as','af',null,'sa','oc','po'];
 const visited=name=>regions.some(r=>r.continent===name&&s.regionsVisited[r.id]);
 function stage(){
  let level=0;
  for(const r of regions)if(s.regionsVisited[r.id]&&r.id!==regions[0].id)
   level=Math.max(level,stages.findIndex(t=>t.name===r.continent));
  return level;
 }
 const done=d=>!!(s.craftedItems[d.map]||s.inventory[d.map]||s.purchases[d.research]||visited(d.continent)||s.craftedItems.world_map||s.inventory.world_map);
 function migrate(){
  for(const d of maps){
   const n=s.inventory[d.piece]||0;
   if(n>10){
    const ledger=s.e4Legacy??={};
    ledger[d.piece]=(ledger[d.piece]||0)+n-10;
    s.inventory[d.piece]=10;
   }
   if(done(d))s.craftedItems[d.map]=true;
  }
 }
 function eligible(d){return d&&!done(d)&&(s.inventory[d.piece]||0)<10}
 function award(id){
  if(eligible(maps.find(d=>d.piece===id)))s.inventory[id]=(s.inventory[id]||0)+1;
 }
 function draw(job,options,roll){
  const i=maps.findIndex(d=>!visited(d.continent));
  if(i<0||stage()<1||!routes[i].includes(job.type))return [];
  const key=[s.collectionId,job.id,job.startedAt,job.type,i].join('|');
  const rate=options.rate*(job.type===routes[i][0]?1:i===5?.6:1.15)+(s.purchases['n_cart_'+bonuses[i]]?.valueOf()?0.02:0);
  const out=[];
  if(eligible(maps[i])&&roll(key+'|principal')<rate)out.push(maps[i].piece);
  if(eligible(maps[i+1])&&roll(key+'|extra')<options.ahead)out.push(maps[i+1].piece);
  return out;
 }
 function visibility(){
  const n=stage();
  return stages.map(t=>t.stage>n+1?'oculto':t.stage===n+1?'anticipado':t.stage===n?'disponible con mejoras pendientes':'disponible');
 }
 return {migrate,stage,draw,award,done,routes,visibility};
}
module.exports=geography;
