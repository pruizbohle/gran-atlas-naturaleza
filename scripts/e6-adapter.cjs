'use strict';
const L=require('./e6-ledger.cjs'),N=require('./e6-native.cjs'),Q=require('./e6-queue.cjs'),R=require('./e6-rewards.cjs');
const facility='Astillero';
function adapter(h,seed,options={},saved){
 const {g}=h,s=g.state,l=saved||L.ledger(),native=N.attach(h,l,seed);
 const names={Astillero:'shipyard',Caravana:'caravan',Prospecciones:'surveys',Excavaciones:'excavations'};
 const level=f=>s.camp.levels[names[f]]||1;
 const slots=f=>f===facility?g.maxVoyages():({Caravana:[1,2,2,3,4],Prospecciones:[1,2,2,2,3],Excavaciones:[1,2,2,3,3]})[f]?.[level(f)-1]||0;
 const limit=f=>options.queues?Q.capacity(level(f),options.extra||0).total:0;
 const other=require("./e6-facilities.cjs")(h);
 const q=Q.queue(l,s,{seed,slots,limit,credit:j=>j.config.native?other.credit(j):R.credit(h,j)});
 const original=g.tick;
 const tick=()=>{
  if(h.now<l.clock){l.anomalies++;return}
  native.sync();
  const finished=l.running.map(id=>l.records[id]).filter(j=>!j.id.startsWith('e6/')&&j.end<=h.now);
  original();native.afterTick();
  q.tick(h.now,finished.filter(j=>j.phase==='liquidada'));
 };
 function begin(mode,target,region=s.currentRegion){
  native.sync();
  return q.plan(R.prepare(h,mode,target,region,options.reward),h.now);
 }
 function reserve(mode,target,option){
  if(h.now<l.clock)throw Error("reloj anterior");
  native.sync();
  return other.begin(q,f=>slots(f)+limit(f)-q.active(f).length-q.waiting(f).length,mode,target,option);
 }
 function free(){native.sync();return slots(facility)-q.active(facility).length}
 function summary(){
  const rows=Object.values(l.records),completed=rows.filter(j=>j.receipt),long=completed.filter(j=>j.id.startsWith('e6/'));
  const sum=(a,f)=>a.reduce((n,r)=>n+f(r),0),units=o=>Object.values(o||{}).reduce((a,b)=>a+b,0);
  return {completed:completed.length,long:long.length,queued:rows.filter(j=>j.start>j.at||j.reserved).length,
   longSeconds:sum(rows.filter(j=>j.id.startsWith('e6/')&&j.start),j=>(Math.min(h.now,j.end)-j.start)/1000),
   material:sum(long,j=>units(j.receipt.items)),pieces:sum(long,j=>units(j.receipt.collectibles)),
   evidence:sum(long,j=>units(j.receipt.evidence)),map:sum(long,j=>units(j.receipt.maps)),
   longMoney:sum(long,j=>j.receipt.money-j.cost.money),longK:sum(long,j=>j.receipt.knowledge-j.cost.knowledge),
   active:l.running.length,pending:l.pending.length,passive:options.offline?Q.hours(s):8,
   modes:completed.reduce((a,j)=>{a[j.mode]=(a[j.mode]||0)+1;return a},{})};
 }
 function exportData(){native.sync();return L.copy({game:s,ledger:l,rng:h.getSeed?.(),time:h.now})}
 return {tick,begin,reserve,free,l,q,summary,exportData,slots,limit};
}
module.exports=adapter;
