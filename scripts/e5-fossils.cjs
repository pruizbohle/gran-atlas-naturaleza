'use strict';
const rates={
 historica:{other:1},moderada:{other:.5},considerable:{other:.1},
 diferenciada:{other:.1,fossil_skull:.2,fossil_tooth:.035,fossil_fragment:.04,fossil_amber:.5}
};
function fossilAudit(rates,selected,seed){
 const results={},original=addInventory;
 let channel='otros',index=0;
 function scoped(source,fn){
  return function(...args){
   const before=channel;channel=source;
   try{return fn(...args)}finally{channel=before}
  };
 }
 resolveVoyageReward=scoped('expedición',resolveVoyageReward);
 settleTrade3300=scoped('comercio',settleTrade3300);
 collectExcavation=scoped('excavación',collectExcavation);
 addInventory=function(id,n=1,...args){
  if(!/^(fossil_|bone_)|_skull$/.test(id))return original(id,n,...args);
  const early=window.e4Stage()<4;
  const src=channel==='otros'?window.audit.action.split(':')[0]:channel;
  const key=(early?'antes':'después')+'|'+src+'|'+id;
  const row=results[key]??={historica:0,moderada:0,considerable:0,diferenciada:0,paid:0};
  const u=cartographyRoll3400(seed+'|fósiles|'+(++index)+'|'+id);
  for(const [name,rate] of Object.entries(rates))if(!early||u<(rate[id]??rate.other))row[name]+=n;
  if(!early||u<(rates[selected][id]??rates[selected].other)){row.paid+=n;return original(id,n,...args)}
 };
 window.e5Fossils=results;
}
module.exports={rates,fossilAudit};
