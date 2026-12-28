'use strict';
// Partida avanzada sintética con los hitos territoriales ya reconocidos.
module.exports=g=>{
 const s=g.state;
 s.bal02.paid['visit:Fosas abisales']=0;
 for(const r of g.REGIONS){
  if(r.id==='abisal_fosa_oceanica_occidental')s.regionsVisited[r.id]=true;
  if(r.continent==='Europa')continue;
  s.bal02.paid['visit:'+r.continent]=0;
 }
 for(const id of Object.keys(s.craftedItems))if(s.craftedItems[id]&&id.endsWith('_map'))s.bal02.paid['map:'+id]=0;
};
