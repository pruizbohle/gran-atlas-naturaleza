'use strict';
const fs=require('fs'),assert=require('assert/strict'),{policy}=require('./e5-policy.cjs');
const [id,seedStr,daysStr,profile='regular',dir='../work/e5']=process.argv.slice(2);
const seed=+seedStr,days=+daysStr;
const random=z=>()=>((z=(Math.imul(z,1664525)+1013904223)>>>0)/4294967296);
const clock=random(seed^0x97ed011),pick=(a,b)=>a+Math.floor(clock()*(b-a+1));
const p=require('../docs/bal01b/perfiles.json')[profile],base=Date.UTC(2027,2,1);
const {game,reconcile}=require('./e5-model.cjs');
const variant=id.startsWith('E7-')?require('./e7-plan.cjs')(id,seed,profile):id.startsWith('E6-')?require('./e6-plan.cjs')(id,seed):id.startsWith('B-')?require('./e5b-plan.cjs')(id,seed):null;
const h=require('./e5-fast.cjs')(()=>variant?variant.game(base):game(id,seed,base)),audit=h.window.audit;
h.window.confirm=()=>true;
const {g,x}=h,s=g.state,e=h.window.e4,mode=id==='P1'||id==='P3'?id:'P2';
const {options,exposure}=policy(h,mode);
assert.equal(require('child_process').execSync('git rev-parse HEAD:www').toString().trim(),'bb48083b9eab24f946936ee74f481cff6979b026');
const transitions=[],marks={...variant?.marks},sessions=[],curve=[],file=dir+'/'+[id,profile,seed].join('-')+'.json';
fs.mkdirSync(dir,{recursive:true});
let day=0,session=0,end=0,ops,spent,chosen,reserve=0,idle=0,capacity=0;
const count=o=>Object.keys(o).length;
function track(){
 for(const d of g.CARTOGRAPHY3400){
  for(const [key,test] of [[d.piece,s.inventory[d.piece]>=10],[d.map,s.craftedItems[d.map]],[d.research,s.purchases[d.research]],[d.continent,g.REGIONS.some(r=>r.continent===d.continent&&s.regionsVisited[r.id])]])if(test)marks[key]??=day;
 }
 if(s.craftedItems.oceanic_quadrant)marks.quadrant??=day;
 for(const n of [10,53,116,125])if(s.prestige>=n)marks['P'+n]??=day;
}
function advance(at){
 if(s.upgrades.shipyard){
  const slots=(at-h.now)*g.maxVoyages()/1000;
  capacity+=slots;idle+=slots-s.voyages.reduce((n,j)=>n+Math.max(0,Math.min(j.endAt,at)-h.now)/1000,0);
 }
 for(const item of Object.values(s.equipment))if(item&&exposure[item])exposure[item].seconds=(exposure[item].seconds||0)+(at-h.now)/1000;
 h.now=at;audit.action='automático';if(h.e6){
  if(h.build){for(const pending of require('./e7-base.cjs').drain(h)){} }else h.e6.tick();
  if(id==='E6-DRAIN'){
   let batches=0;
   while(s.autoPending.length){assert(++batches<=5000);h.e6.tick()}
  }
 }else g.tick();
}
function act(key,seconds,fn){
 if(h.now+seconds*1000>end-25000)return false;
 const before=[s.money,s.knowledge,s.prestige,x.AtlasMEC04.rank(s),s.currentRegion,count(s.regionUnlocked),JSON.stringify(s.equipment),count(s.published),key.startsWith('fabricar:')?s.inventory[key.slice(9)]:0].join();
 audit.action=key;fn();
 const ok=key==='campo'||key==='consulta'||before!==[s.money,s.knowledge,s.prestige,x.AtlasMEC04.rank(s),s.currentRegion,count(s.regionUnlocked),JSON.stringify(s.equipment),count(s.published),key.startsWith('fabricar:')?s.inventory[key.slice(9)]:0].join();
 if(!ok)return false;
 if(key!=='campo'){ops.push(key);if(key.startsWith('fabricar:'))h.window.e5?.scan()}
 advance(h.now+seconds*1000);return true;
}
function launch(){
 const a=x.AtlasMEC03Actions;
 for(const j of [...s.museum.excavations])if(j.endAt<=h.now)act('cobrar excavación',12,()=>g.collectExcavation(j.id,h.now));
 for(const j of [...a.prospections().jobs])if(j.endAt<=h.now)act('cobrar prospección',12,()=>a.collectProspection(j.id,h.now));
 if(h.build&&e.geo.stage()>=4)require('./e7-plan.cjs').session(h,act,marks,day);
 else if(e.geo.stage()>=4){
  const site=g.MUSEUM_DIG_SITES.find(d=>g.canStartExcavation(d.id));
  if(site&&act('excavación',24,()=>g.startExcavation(site.id,h.now)))marks.dig??=day;
 }
 if(e.geo.stage()>=3&&session%3===0&&a.canProspect('regional',s.currentRegion))act('prospección',24,()=>a.startProspection('regional',s.currentRegion,h.now));
 if(session%3===0&&s.money>reserve+300){
  const t=g.TRADE_ROUTES.find(r=>g.tradeCanStart3300(r));
  if(t)act('comercio:'+t.id,22,()=>g.startTrade3300(t.id));
 }
 if(h.e6&&s.purchases.d4_campanas&&s.money>reserve+600){
  const stage=e.geo.stage(),proposals=[];
  if(stage>=5&&session%5===0)proposals.push(['gran',session%2?'cartografico':'cientifico']);
  if(stage>=4&&session%4===0)proposals.push(['largo',session%8?'oceano':'paleo']);
  if(stage>=3&&session%3===0)proposals.push(['nocturna',session%2?'censo':'conducta']);
  if(stage>=2)proposals.push(['extendida',session%2?'regional':'geologica']);
  proposals.push(['intermedia',['flora','fauna','levantamiento'][session%3]]);
  for(const [mode,target] of proposals){
   if(act('programar:'+target,18,()=>{
    try{h.e6.begin('mod_'+mode,target)}catch(err){
     if(!/pendiente|insuficientes|cola completa|sin litoral|duplicado|visitada/.test(err.message))throw err;
    }
   }))break;
  }
 }
 const target=e.geo.stage()<2?'north':e.geo.stage()===2?'carpathians':'atlantic_survey';
 for(let i=0;i<Math.min(g.maxVoyages(),profile==='casual'?1:3);i++){
  if(h.e6&&h.e6.free()<=0)break;
  const ready=g.VOYAGES.filter(v=>s.money>=v.cost+100&&g.voyageRoute3280(v).ready);
  const v=ready.find(v=>v.id===target)||ready.find(v=>v.id==='north')||ready[0];
  if(!v||!act('viaje:'+v.id,18,()=>g.sail(v.id)))break;
 }
}
function decisions(duration){
 const limit=id==='DOS'?2:profile==='casual'?2:profile==='intensivo'?6:duration>=600000?4:3;
 const stop=end-Math.round(duration*.35)-25000;
 let invested=false;
 for(let j=0;j<limit&&h.now<stop;j++){
  const o=options(day,session);reserve=o.reserve;
  const prefer=mode!=='P1'&&!invested&&(j===1||mode==='P3'&&session%2===0);
  const score=c=>c.score+(prefer&&c.invest?47:0);
  const list=o.list.sort((a,b)=>score(b)-score(a));
  let success=false;
  for(const c of list){
   if(h.now+c.seconds*1000>stop)continue;
   const row=exposure[c.i];if(row)row.consult??=day;
   if(!act(c.key,c.seconds,c.run))continue;
   if(row){row.buy??=day;row.reason='adquirido';row.alternative=list.find(a=>a!==c&&a.key!=='ascenso')?.key}
   chosen++;invested||=c.invest;success=true;break;
  }
  if(!success)break;
 }
 const seen=new Set(g.REGIONS.filter(r=>s.regionsVisited[r.id]).map(e.continent));
 const destinations=g.REGIONS.filter(r=>r.id!==s.currentRegion&&g.regionAccessible(r));
 const next=destinations.find(r=>!seen.has(e.continent(r)))||destinations.find(r=>!s.regionsVisited[r.id])||destinations.find(r=>r.species.some(k=>!s.discovered[k]));
 if(next){
  const first=!seen.has(e.continent(next)),before=s.prestige;
  if(act('campo:'+next.id,22,()=>g.setRegion(next.id))){
   h.window.e5?.scan();
   if(first)transitions.push({day,destination:e.continent(next),before,after:s.prestige});
  }
 }
 return limit;
}
for(day=(variant?.day||0)+1;day<=days;day++){
 const n=pick(...p.sessions);
 const hours=p.hours?p.hours.map((m,i)=>m+pick(-p.jitter[i],p.jitter[i])):Array.from({length:n},(_,i)=>450+Math.round(i*870/(n-1))+pick(-25,25));
 while(hours.length>n)hours.splice(pick(0,hours.length-1),1);
 for(const minute of hours){
  const start=base+(day-1)*86400000+minute*60000,duration=pick(...p.minutes)*60000;
  if(variant)(h.window.b.windows??=[]).push([start,start+duration]);end=start+duration;ops=[];chosen=0;session++;audit.session=session;
  advance(start);act('consulta',35,()=>{});act('subvención',12,()=>g.requestGrant());
  if(h.e6)for(const r of Object.values(h.e6.l.records))if(r.report==="pendiente")r.report="leído";
  launch();h.window.e5?.scan();track();
  const limit=decisions(duration);
  const field=Math.min(end-25000,h.now+duration*.4);
  while(h.now+12000<=field)act('campo',12,()=>g.encounter('manual',h.now,false));
  advance(end);h.window.b?.study();h.window.e5?.scan();track();
  sessions.push({day,session,limit,chosen,ops});
 }
 if([1,3,7,10,14,21,30,40,45,60,90].includes(day)||day===days){
  reconcile(s,audit);
  const v={fossils:JSON.parse(JSON.stringify(h.window.e5Fossils||{})),voyages:s.museum.voyagesCompleted,identified:Object.values(s.stages).filter(n=>n>=1).length,regions:count(s.regionsVisited),paid:{...s.e5Paid},ledger:{...audit.totals},day,money:s.money,knowledge:s.knowledge,prestige:s.prestige,rank:x.AtlasMEC04.rank(s),books:count(s.published),species:count(s.discovered),research:count(s.purchases),helpers:s.helpers,levels:{...s.camp.levels},gear:{...s.equipment},exhibits:count(s.museum.exhibits),reserve,idle,capacity,marks:{...marks},pending:s.autoPending.length};
  if(variant)variant.snapshot(h,v);curve.push(v);console.log(id,seed,day,v.prestige,v.research,v.exhibits,v.pending,marks.Asia,marks['África'],marks.Norteamérica);
  if(h.e6&&day===days)fs.writeFileSync(file+".gz",require("zlib").gzipSync(JSON.stringify(h.e6.exportData())));
  if(!variant&&day===days)fs.writeFileSync(file+'.gz',require('zlib').gzipSync(JSON.stringify(audit.records)));
  fs.writeFileSync(file,JSON.stringify({id,profile,seed,day,marks,curve,sessions,transitions,exposure})+'\n');
 }
}
