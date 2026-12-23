'use strict';
const fs=require('node:fs'),{run}=require('./mec09b-progression.cjs');
const [profile='regular',policy='B']=process.argv.slice(2);
const [maxSteps,stepMinutes]=({serie:[660,30],casual:[60,1440],regular:[240,360],intensivo:[480,180]})[profile];
const config={profile,policy,maxSteps,stepMinutes,seed:31,searches:12,m3:true,reservePublication:policy!=='A',visitNew:policy==='C',informed:policy==='C'};
const out='docs/bal02/B5-'+profile+'-'+policy;
const expenses={equipo:0},obtained={},used={},checkpoints=[],peaks={},offline={};
let prev;
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
function observe(phase,step,s,g,x){
 const now={cash:s.money,K:s.knowledge,gross:sum(s.moneyLedger.bySource),stock:{...s.inventory}};
 if(prev){
  expenses[phase]=(expenses[phase]||0)+now.gross-prev.gross-(now.cash-prev.cash);
  for(const id of new Set([...Object.keys(now.stock),...Object.keys(prev.stock)])){
   const d=(now.stock[id]||0)-(prev.stock[id]||0),flow=d>0?obtained:used;
   if(d)flow[id]=(flow[id]||0)+Math.abs(d);
  }
 }
 if(['otros','ausencia'].includes(phase)){
  const q=s.bal02.orders,active=x.runningB4(),orders=q.waiting.concat(active.map(a=>a.meta).filter(Boolean));
  const sizes={waiting:q.waiting.length,active:active.length,caravan:s.commerce.jobs.length,queuedTrade:q.waiting.filter(j=>j.kind==='trade').length};
  const peak=peaks[phase]??={};
  for(const [k,v] of Object.entries(sizes))peak[k]=Math.max(peak[k]||0,v);
  if(phase==='ausencia'){
   offline.income=(offline.income||0)+now.gross-prev.gross;
   offline.K=(offline.K||0)+now.K-prev.K;
  }
  if(step%Math.ceil(1440/stepMinutes)===0||step===maxSteps){
   const committed={money:0,K:0,items:{}};
   for(const {cost:c} of orders){
    committed.money+=c.money;committed.K+=c.knowledge;
    for(const [id,n] of Object.entries(c.items))committed.items[id]=(committed.items[id]||0)+n;
   }
   checkpoints.push({step,phase,...sizes,cash:now.cash,K:now.K,gross:now.gross,committed});
  }
 }
 prev=now;
}
const {log,h}=run({...config,observe,onStep(step,s,g,x,ms){
 for(const r of g.REGIONS)if(s.regionsVisited[r.id])ms('visita-'+r.continent);
 if(step%25===0)console.error(profile,policy,step,s.prestige);
}});
const gross=sum(log.final.earned),spent=sum(expenses),net=gross-spent;
if(Math.abs(log.initial.money+net-prev.cash)>.01)throw Error('Libro sin conciliar');
const report={config,initial:log.initial,final:log.final,gross,spent,net,expenses,peaks,offline,obtained,used,actions:log.actions,
 milestones:log.milestones.map(({id,step,day,detail})=>({id,step,day,detail})),checkpoints};
fs.writeFileSync(out+'.json',JSON.stringify(report,null,1)+'\n');
// Estado sintético para repetir operaciones o ramificar el ensayo con run({resume}).
// La rama de continuación de MEC09B inicia otra secuencia aleatoria.
if(profile==='regular'&&policy==='C'||process.env.B5_SAVE){
 const save={config,at:h.now,start:Date.UTC(2027,2,1,12),log,raw:JSON.stringify(h.g.state)};
 fs.writeFileSync(out+'.checkpoint.json.gz',require('node:zlib').gzipSync(JSON.stringify(save)));
}
