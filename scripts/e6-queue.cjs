'use strict';
const L=require('./e6-ledger.cjs'),{hash}=require('./e6-native.cjs');
function capacity(level,bonus=0){
 if(![0,1,2].includes(bonus)||![1,2,3,4,5].includes(level))throw Error('capacidad inválida');
 const progressionQueueBonus=Math.max(0,level-2);
 return {baseQueueCapacity:0,progressionQueueBonus,entitlementQueueBonus:bonus,maxQueueCapacity:5,total:progressionQueueBonus+bonus};
}
const hours=s=>s.purchases.n_auxiliar_3?12:s.purchases.n_auxiliar_1?10:8;
function offline(app,enabled){
 const cap=enabled?'(state.purchases.n_auxiliar_3?12:state.purchases.n_auxiliar_1?10:8)*3600000':'MAX_OFFLINE_MS';
 return app.replace('queueAutomaticSearches(now,elapsed);',`queueAutomaticSearches(now,Math.min(${cap},Math.max(0,now-previous)));`)
 .replace('job.end-job.at>MAX_OFFLINE_MS','job.end-job.at>43200000')
 .replace('500,1000,2000,3000,5000','500,750,1000,1500,2000,2500,3000,5000')
 .replace('sight(id)-start[id]>=','sight(id)-start[id]+(s.e6Evidence?.[id]||0)>=');
}
function queue(l,s,{seed,slots,limit,credit}){
 const row=id=>l.records[id],list=(ids,f)=>ids.map(row).filter(j=>j.facility===f);
 const active=f=>list(l.running,f),waiting=f=>list(l.pending,f);
 function transfer(cost,factor){
  s.money+=cost.money*factor;s.knowledge+=cost.knowledge*factor;
  for(const [k,n] of Object.entries(cost.items))s.inventory[k]=(s.inventory[k]||0)+Math.floor(n*factor);
 }
 function plan(spec,at,prepaid=false){
  const {facility:f,cost:c,duration}=spec;
  if(!Number.isSafeInteger(at)||at<l.clock||!Number.isSafeInteger(duration)||duration<=0)throw Error('fecha inválida');
  if(!Number.isInteger(slots(f))||slots(f)<1)throw Error('instalación cerrada');
  if(![c.money,c.knowledge,...Object.values(c.items)].every(n=>Number.isSafeInteger(n)&&n>=0))throw Error('coste inválido');
  if(!prepaid&&(s.money<c.money||s.knowledge<c.knowledge||Object.entries(c.items).some(([id,n])=>(s.inventory[id]||0)<n)))throw Error('recursos insuficientes');
  const delayed=active(f).length>=slots(f);
  if(delayed&&waiting(f).length>=limit(f))throw Error('cola completa');
  if(spec.target==='cartografico'&&[...active(f),...waiting(f)].some(j=>j.target===spec.target&&j.config.map===spec.config.map))throw Error('proyecto duplicado');
  const j=L.record(l,{...spec,at,seed:hash(seed+'|'+(l.seq+1)+'|'+spec.target),reserved:delayed});
  if(!prepaid)transfer(c,-1);
  l.clock=at;
  if(delayed)l.pending.push(j.id);else L.start(l,j,at);
  return j;
 }
 function dispatch(f,t,busy=0){
  while(waiting(f).length&&active(f).length+busy<slots(f)){
   const next=waiting(f)[0];
   l.pending.splice(l.pending.indexOf(next.id),1);L.start(l,next,Math.max(t,next.at));
  }
 }
 function tick(now,released=[]){
  if(!L.clock(l,now))return false;
  // The engine has already resolved native jobs. Replay their slot releases in order.
  const due=released.slice();
  while(true){
   const events=due.concat(l.running.map(row).filter(j=>j.id.startsWith('e6/')&&j.end<=now));
   if(!events.length)break;
   const first=events.sort((a,b)=>a.end-b.end||a.id.localeCompare(b.id))[0];
   if(due.includes(first))due.splice(due.indexOf(first),1);
   else L.finish(l,first,now,credit);
   dispatch(first.facility,first.end,due.filter(r=>r.facility===first.facility).length);
  }
  return true;
 }
 function cancel(id,t,confirmed=false){
  const j=row(id);
  if(!j||!id.startsWith('e6/')||!L.clock(l,t))return false;
  if(j.phase==='ejecución'&&(!confirmed||t>=j.end))return false;
  if(!['ejecución','programada'].includes(j.phase))return false;
  const ratio=j.reserved?1:(j.end-t)/j.duration;
  transfer(j.cost,ratio);j.refund=ratio;j.reserved=false;
  L.move(j,'cancelada',t);l.running=l.running.filter(k=>k!==id);l.pending=l.pending.filter(k=>k!==id);
  dispatch(j.facility,t);return true;
 }
 function reorder(f,ids){
  const old=waiting(f).map(j=>j.id);
  if(old.length!==ids.length||new Set(ids).size!==ids.length||ids.some(id=>!old.includes(id)))throw Error('orden inválido');
  let i=0;l.pending=l.pending.map(id=>row(id).facility===f?ids[i++]:id);
 }
 return {plan,tick,cancel,reorder,active,waiting};
}
module.exports={hours,queue,capacity,offline};
