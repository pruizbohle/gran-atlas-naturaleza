'use strict';
// Preserve the original start validator, payload, manifest and receipt routine.
// A queued payload stays outside the engine's due list until its own end.
const L=require('./e6-ledger.cjs'),{random}=require('./e6-native.cjs');
function facilities(h){
 const {g}=h,s=g.state,a=h.x.AtlasMEC03Actions,n=h.window.e6Native;
 const routes={
  comercio:{facility:'Caravana',list:()=>s.commerce.jobs,start:(id,manifest)=>g.startTrade3300(id,manifest),finish:(_,t)=>g.settleTrade3300(t)},
  prospección:{facility:'Prospecciones',list:()=>a.prospections().jobs,start:(id,region)=>a.startProspection(id,region||s.currentRegion,h.now),finish:a.collectProspection},
  excavación:{facility:'Excavaciones',list:()=>s.museum.excavations,start:id=>g.startExcavation(id,h.now),finish:n.collectExcavation},
  documental:{facility:'Prospecciones',list:()=>s.museum.relictSurveys,start:id=>g.startRelictSurvey(id,h.now),finish:n.collectRelictSurvey}
 };
 function begin(q,free,mode,target,option){
  const route=routes[mode];if(!route)throw Error('instalación desconocida');
  const f=route.facility;
  if(free(f)<=0)throw Error('cola completa');
  const before=L.snapshot(s);
  // Only pending native payloads are supported here; never bypass a native constraint.
  const prior=route.list().length;
  if(!route.start(target,option)||route.list().length!==prior+1)throw Error('orden nativa no admisible');
  const native=route.list().pop();
  const cost={money:before.money-s.money,knowledge:before.knowledge-s.knowledge,items:{}};
  for(const [key,n] of Object.entries(before.inventory))if(s.inventory[key]<n)cost.items[key]=n-s.inventory[key];
  return q.plan({mode,target,facility:f,duration:native.endAt-h.now,cost,config:{native}},h.now,true);
 }
 function credit(j){
  const route=routes[j.mode],payload={...j.config.native,startedAt:j.start,endAt:j.end};
  const before=L.snapshot(s),rng=random(j.seed),saved=n.random.random;
  if(j.end>h.now)throw Error('orden futura');
  route.list().push(payload);
  let success;
  try{n.random.random=rng;success=route.finish(payload.id,j.end,rng)}finally{n.random.random=saved}
  if(!success)throw Error('No se pudo acreditar '+j.id);
  return L.delta(s,before);
 }
 return {begin,credit};
}
module.exports=facilities;
