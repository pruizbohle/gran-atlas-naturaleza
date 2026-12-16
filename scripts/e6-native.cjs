'use strict';
const L=require('./e6-ledger.cjs');
function expose(app){
 return app.replace("addInventory(id,1);pushLog('Documento cartográfico: ","if(window.e4.geo.done(CARTOGRAPHY3400.find(d=>d.piece===id))||(state.inventory[id]||0)>=10)continue;window.e4.geo.award(id);pushLog('Documento cartográfico: ").replace(/\n\}\)\(\);\s*$/,()=>`
 window.e6Native={collectExcavation,collectRelictSurvey,processDeep3330,random:Math,
  setObserve(fn){
   const voyage=resolveVoyageReward,trade=settleTrade3300;
   resolveVoyageReward=(j,...args)=>fn('breve',j,()=>voyage(j,...args));
   settleTrade3300=(t)=>{
    const job=state.commerce.jobs.find(j=>j.endAt<=t);
    return job?fn('comercio',job,()=>trade(t)):trade(t);
   };
  }};
})();`);
}
function attach(h,l,seed){
 const s=h.g.state,api=h.window.e6Native,a=h.x.AtlasMEC03Actions;
 const kinds=()=>[
  ['breve','Astillero',s.voyages,id=>s.voyageSettled?.[id]],
  ['comercio','Caravana',s.commerce.jobs,id=>[...s.commerce.history,...(s.commerce.tradeReceipts||[])].some(x=>x.id===id)],
  ['excavación','Excavaciones',s.museum.excavations,id=>s.museum.excavationSettled?.[id],api.collectExcavation],
  ['documental','Prospecciones',s.museum.relictSurveys,id=>s.museum.relictSurveySettled?.[id],api.collectRelictSurvey],
  ['prospección','Prospecciones',a.prospections().jobs,id=>a.prospections().settled[id],a.collectProspection],
  ['sondeo','Sondeo',s.deepSurvey?.jobs||[],id=>s.deepSurvey.settled?.[id],null]
 ];
 function observe(kind,j,fn){
  const row=l.records[kind+'/'+j.id];
  if(!row)return fn();
  if(row.phase!=='ejecución')return false;
  const before=L.snapshot(s);
  let result;
  const rng=api.random.random;
  // For legacy work derive a private stream if no saved global RNG exists.
  if(row.migrated)api.random.random=random(row.seed);
  try{result=fn()}finally{api.random.random=rng}
  if(result)L.finish(l,row,h.now,()=>L.delta(s,before));
  return result;
 }
 api.setObserve(observe);
 function sync(migrated=false){
  for(const [kind,facility,jobs,settled] of kinds()){
   for(const j of [...jobs]){
    const id=kind+'/'+j.id;
    if(settled(j.id)||l.records[id]?.phase==='liquidada'){jobs.splice(jobs.indexOf(j),1);continue}
    if(l.records[id])continue;
    if(!Number.isSafeInteger(j.endAt))throw Error('Fin inválido');
    const at=Math.min(j.startedAt??h.now,j.endAt-1);
    const row=L.record(l,{id,at,facility,mode:kind,target:j.type||j.route||j.site||j.relict||j.method,
      cost:{prepaid:true},duration:j.endAt-at,config:j,seed:hash(seed+'|'+id+'|'+j.endAt),migrated,unknownStart:!j.startedAt&&migrated});
    L.start(l,row,at);
   }
  }
 }
 function collect(){
  for(const [kind,,jobs,,fn] of kinds()){
   if(!fn)continue;
   for(const j of [...jobs])if(j.endAt<=h.now){
    const row=l.records[kind+'/'+j.id];
    observe(kind,j,()=>fn(j.id,h.now,random(row.seed)));
   }
  }
 }
 function afterTick(){
  for(const id of [...l.running])if(id.startsWith('sondeo/')&&s.deepSurvey.settled?.[id.split('/')[1]])
   L.finish(l,l.records[id],h.now,()=>({evidence:s.deepSurvey.history.find(r=>String(r.id)===id.split('/')[1])?.records||{}}));
  collect();
 }
 sync(true);
 return {sync,afterTick};
}
function hash(str){let n=2166136261;for(const c of str)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0}
function random(n){return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
module.exports={attach,expose,hash,random};
