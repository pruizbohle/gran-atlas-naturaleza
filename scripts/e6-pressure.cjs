'use strict';
// Isolate queue demand from the ordinary buying policy. One week per fixed facility.
const {queue,capacity}=require('./e6-queue.cjs'),L=require('./e6-ledger.cjs'),R=require('./e6-rewards.cjs'),{random}=require('./e6-native.cjs');
const assert=require('node:assert/strict'),fs=require('fs');
const h=require('./e6-plan.cjs')('E6-INT',29).game(Date.UTC(2027,2,1)),s=h.g.state;
s.purchases.n_logistica_1=s.purchases.d4_campanas=1;s.upgrades.shipyard=true;
s.regionsVisited[h.g.REGIONS.find((r,i)=>i&&r.continent==='Europa').id]=true;
s.regionsVisited[h.g.REGIONS.find(r=>r.continent==='Asia').id]=true;
const spec=R.prepare(h,'mod_extendida','regional',s.currentRegion);
assert.equal(spec.config.map,'africa_map_piece');
const rows=[],H=3600000;
for(const level of [3,5])for(const seed of [29,31,37,41,43,47,53])for(const [profile,visits] of Object.entries({casual:[0],regular:[0,5,10,15],intensivo:[0,2,4,6,8,10,12,14]}))for(const extra of [0,1,2]){
 const ledger=L.ledger(),state={money:1e6,knowledge:1e6,inventory:{river_pebble:10000,parchment_scrap:10000}};
 let fragments=0,first=null,materials=0,pieces=0,completed=0,returns=0,queued=0;
 const slots=level===3?3:4,limit=capacity(level,extra).total;
 const q=queue(ledger,state,{seed,slots:()=>slots,limit:()=>limit,credit:j=>{
  const r=R.rewards(j),roll=random(j.seed^0xbf3124da);completed++;
  state.money+=r.money;state.knowledge+=r.knowledge;
  materials+=Object.values(r.items).reduce((a,b)=>a+b,0);pieces+=Object.keys(r.collectibles).length;
  for(let k=0;k<j.config.cart&&fragments<10;k++)if(roll()<j.config.rate){
   fragments++;if(fragments===10)first=j.end/H;
  }
  return r;
 }});
 for(let day=0;day<7;day++)for(const visit of visits){
  const now=(day*24+visit)*H;q.tick(now);
  if(now+spec.duration>168*H)continue;
  let orders=0;
  while(q.active('Astillero').length+q.waiting('Astillero').length<slots+limit){
   const tasks=q.active('Astillero').map(j=>j.end);
   if(tasks.length===slots){
    for(const j of q.waiting('Astillero')){
     tasks.sort((a,b)=>a-b);tasks[0]+=j.duration;
    }
    if(Math.min(...tasks)+spec.duration>168*H)break;
   }
   const job=q.plan(spec,now);orders++;
   if(job.reserved)queued++;
  }
  if(orders)returns++;
 }
 q.tick(168*H);assert.equal(ledger.running.length+ledger.pending.length,0);
 assert.equal(state.money-1e6,completed*(spec.config.money-spec.cost.money));
 rows.push({level,seed,profile,extra,slots,limit,completed,queued,returns,interactions:completed,
  idleHours:168*slots-3*completed,occupied:3*completed/(168*slots),netMoney:state.money-1e6,netK:state.knowledge-1e6,
  materials,consumed:completed*5,pieces,fragments,mapReadyHour:first,
  batchesAvoidable:Math.max(0,Math.ceil(completed/slots)-returns)});
}
fs.writeFileSync('docs/bal01e6/presion.json',JSON.stringify(rows,null,1)+'\n');
