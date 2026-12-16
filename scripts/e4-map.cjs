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
   if(done(d)){
    s.craftedItems[d.map]=true;
    // Copia documental única de una acreditación antigua que consumió su mapa.
    if(!s.inventory[d.map]&&(s.purchases[d.research]||visited(d.continent)))s.inventory[d.map]=1;
   }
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
  const rate=options.rate*(job.type===routes[i][0]?1:i===5 ? .6 : 1.15)+(s.purchases['n_cart_'+bonuses[i]] ? .02 : 0);
  const out=[];
  if(eligible(maps[i])&&roll(key+'|principal')<rate)out.push(maps[i].piece);
  if(eligible(maps[i+1])&&roll(key+'|extra')<options.ahead)out.push(maps[i+1].piece);
  return out;
 }
 function visibility(){
  const n=stage();
  return stages.map(t=>t.stage>n+1?'oculto':t.stage===n+1?'anticipado':t.stage===n?'disponible con mejoras pendientes':'disponible');
 }
 function progress(){
  return maps.map(d=>({id:d.piece,kind:'key',stock:s.inventory[d.piece]||0,
   progress:(done(d)?10:s.inventory[d.piece]||0)+'/10',complete:done(d)}));
 }
 const hints=['','La Sociedad espera noticias del continente europeo.','Llegan noticias de viajeros de Asia.','Se solicitan informes de las rutas africanas.','Hay noticias de fósiles al otro lado del Atlántico.','Llegan nuevas muestras del sur.','Los navegantes preparan el Pacífico.','Hace falta abrigo para la próxima travesía.','Se abre una campaña marina.','Se necesitan instrumentos de sondeo.','Quedan fondos sin explorar.'];
 const hint=()=>hints[stage()+1]||null;
 return {migrate,stage,draw,award,done,routes,visibility,progress,hint};
}
module.exports=geography;
