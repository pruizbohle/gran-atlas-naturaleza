'use strict';
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const {make} = require('../tests/helpers/mec01-game.cjs');
const profiles = require('../docs/bal01b/perfiles.json');
const dayMs = 86400000;
const base = Date.UTC(2027,2,1);
const random = seed => () => {
 seed = (Math.imul(seed,1664525)+1013904223)>>>0;
 return seed / 2**32;
};
const total = obj => Object.values(obj||{}).reduce((sum,value)=>sum+Number(value||0),0);
const count = obj => Object.values(obj||{}).filter(Boolean).length;
const times = {claim:12, launch:18, consult:45, decision:48, search:12, close:25, exchange:8};

function run(name,seed,days,onHorizon=()=>{}, {policy='original',audit=false,initialSave=null,transform,preludeTransform}={}) {
 assert.ok(['original','equilibrada','geografica','objetivos','objetivos_prioridad'].includes(policy));
 const profile=profiles[name];
 assert.ok(profile);
 const clock=random((seed ^ 0x97ed011)>>>0);
 const pick=(lo,hi)=>lo+Math.floor(clock()*(hi-lo+1));
 const objectives=['objetivos','objetivos_prioridad'].includes(policy);
 const startClock=initialSave?JSON.parse(initialSave).lastTick:base;
 const firstDay=initialSave?Math.ceil(startClock/dayMs)*dayMs:base;
 const probe=audit?require('./bal01-geo-probe.cjs').makeProbe(transform):null;
 const h=make({now:startClock,headless:true,full:true,preludeTransform,rng:random(seed),...(initialSave?{store:{gran_atlas_v05:initialSave}}:{}),...(probe?{app:probe.app,prepareWindow:probe.attach}:{})});
 h.window.confirm=()=>true;
 const g=h.g, s=g.state, camp=h.x.AtlasCampMEC02, society=h.x.AtlasMEC04;
 const cap=g.MAX_OFFLINE_MS;
 const snapshots={}, sessions=[], actions={}, expenses={}, trace=[];
 const province=()=>g.REGIONS.find(r=>r.id===s.currentRegion);
 const balances=()=>({money:s.money,knowledge:s.knowledge,prestige:s.prestige});
 const land=()=>[...new Set(g.REGIONS.filter(r=>s.regionUnlocked[r.id]).map(r=>r.continent))];
 const maps=()=>Object.fromEntries(g.CARTOGRAPHY3400.flatMap(row=>[[row.piece,s.inventory[row.piece]||0],[row.map,s.inventory[row.map]||0]]));
 let active=0, offline=0, lost=0, first=null, session=null, idleDig=0, blockedDig=0;
 const snapshot=()=>({
  activeSeconds:active, offlineEligibleSeconds:offline, offlineDiscardedSeconds:lost,
  idleDigSlotSeconds:idleDig, readyButUnclaimedDigSlotSeconds:blockedDig,
  discovered:count(s.discovered),identified:Object.values(s.stages||{}).filter(n=>n>=1).length,
  sightings:total(s.sightings),monographs:count(s.published), regions:count(s.regionUnlocked),
  visited:count(s.regionsVisited), research:g.RESEARCH_NODES.filter(n=>s.purchases[n.id]).length,
  rank:society.rank(s), prestige:s.prestige,money:s.money,knowledge:s.knowledge,
  pieces:count(s.collectionRegistry?.pieces), mounts:g.MUSEUM_FOSSIL_RECIPES.filter(m=>m.unique&&s.museum.collections[m.id]).length,
  legendary:count(s.legendaryFound),relicts:count(s.museum.relicts),income:{...s.moneyLedger?.bySource},
  ...(probe?{searches:probe.read(),continents:land(),maps:maps(),availableResearch:g.RESEARCH_NODES.filter(g.canBuy).length}:{}),
  camp:{...s.camp?.levels}, digs:s.museum.excavations.length, voyages:s.voyages.length
 });
 function advance(at) {
  assert.ok(at>=h.now);
  const cutoff=first===null?null:first+300000;
  if(!snapshots['5min']&&session?.start===first&&h.now<cutoff&&at>=cutoff){
   h.now=cutoff;
   g.tick();
   snapshots['5min']={at:cutoff,...snapshot(),activeSeconds:(cutoff-first)/1000};
  }
  h.now=at;
  g.tick();
 }
 function spend(kind,operation,key=kind) {
  const seconds=times[kind];
  if(h.now+seconds*1000>session.end-times.close*1000)return false;
  const beforeMoney=s.money,beforeKnowledge=s.knowledge;
  const before=audit?balances():null;
  const result=operation();
  if(audit&&key!=='search')trace.push({key,at:h.now,session:sessions.length+1,region:s.currentRegion,continent:province()?.continent,success:result!==false,before,after:balances()});
  if(result===false)return false;
  const expense=expenses[key]??={money:0,knowledge:0};
  expense.money+=Math.max(0,beforeMoney-s.money);
  expense.knowledge+=Math.max(0,beforeKnowledge-s.knowledge);
  active+=seconds;
  actions[key]=(actions[key]||0)+1;
  session.actions++;
  advance(h.now+seconds*1000);
  return true;
 }
 const regions=id=>g.REGIONS.find(r=>r.id===id);
 const readyCraft=()=>{
  const choices=Object.keys(g.RECIPES).filter(id=>!s.craftedItems?.[id]&&g.canCraft(id));
  return policy==='geografica'?(choices.find(id=>/_map$|quadrant|_compass|_coat|_kit/.test(id))||choices[0]):choices[0];
 };
 const install=()=>['shipyard','workshop','excavations','caravan','surveys']
  .find(id=>camp.check(s,id).ok);
 function decide() {
  const research=()=> {
   let nodes=g.RESEARCH_NODES.filter(n=>g.canBuy(n)&&(!s.purchases[n.id]||n.repeat));
   if(name==='fauna')nodes=nodes.filter(n=>/manual|explor|prism|avist|natural|campo/i.test(n.id+' '+n.name));
   if(name==='museo')nodes=nodes.filter(n=>/paleo|muse|excav|capacitacion|astillero/i.test(n.id+' '+n.name));
   if(policy==='geografica')nodes.sort((a,b)=>Number(!!g.CONTINENT_RESEARCH3300[b.id])-Number(!!g.CONTINENT_RESEARCH3300[a.id]));
   if(name==='intensivo')nodes.sort((a,b)=>(a.money+a.knowledge)-(b.money+b.knowledge));
   return nodes.length&&spend('decision',()=>{const n=nodes[0], before=s.purchases[n.id];g.buyNode(n.id);return s.purchases[n.id]!==before;},'research');
  };
  const availableNotes=()=>Object.keys(s.discovered).filter(id=>s.discovered[id]&&!s.published[id])
   .sort((a,b)=>((s.stages[b]||0)-(s.stages[a]||0))||((s.sightings[b]||0)-(s.sightings[a]||0)));
  const notebook=()=>{
   const options=availableNotes();
   if(objectives){
    const focus=options.find(id=>{
     const stage=s.stages[id]||0, req=stage<5&&g.stageRequirements(id,stage);
     return stage>=5||(req.sightOk&&req.extraOk&&req.knowledgeOk);
    });
    if(focus&&(s.stages[focus]||0)<5){
     const req=g.stageRequirements(focus,s.stages[focus]||0);
     for(let i=0;i<8&&s.money<req.money&&s.knowledge>=req.knowledge+40;i++){
      if(!spend('exchange',()=>{const old=s.money;g.exchangeNotes();return s.money>old;},'exchange_notes'))break;
     }
     if(!g.stageRequirements(focus,s.stages[focus]||0).allOk)return false;
    }
   }
   const id=options.find(id=>policy==='original'||(s.stages[id]||0)>=5||g.stageRequirements(id,s.stages[id]||0).allOk);
   if(!id)return false;
   return spend('decision',()=>{
    const before=s.stages[id]||0;
    if(before>=5)g.publishMonograph(id);else g.advanceSpecies(id);
    return !!s.published[id]||(s.stages[id]||0)>before;
   },'notebook');
  };
  const craft=()=>{const id=readyCraft();return id&&spend('decision',()=>!!g.craftItem(id),'craft');};
  const mount=()=>g.MUSEUM_FOSSIL_RECIPES.filter(r=>r.unique&&!s.museum.collections[r.id])
   .some(r=>spend('decision',()=>!!g.craftMuseumFossil(r.id,1),'mount'));
  const rank=()=>spend('decision',()=>{const old=society.rank(s);g.mec02Action('mec04-ascend','');return society.rank(s)>old;},'rank');
  const upgrade=()=>{const id=install();return id&&spend('decision',()=>{const old=camp.level(s,id);g.mec02Action('mec02-upgrade',id);return camp.level(s,id)>old;},'camp');};
  const explore=()=>{
   const available=g.REGIONS.filter(r=>!s.regionUnlocked[r.id]&&g.regionRequirementsMet(r));
   const reached=land();
   const target=policy==='objetivos_prioridad'?(available.find(r=>!reached.includes(r.continent))||available[0]):available[0];
   return target&&spend('decision',()=>{g.unlockRegion(target.id);return !!s.regionUnlocked[target.id];},'unlock');
  };
  const plans={
   casual:[research,notebook,rank],
   regular:[rank,explore,research,upgrade,notebook,craft],
   intensivo:[rank,explore,research,upgrade,craft,notebook],
   completista:[rank,explore,notebook,mount,craft,research],
   fauna:[notebook,explore,research,rank],
   museo:[mount,upgrade,craft,research,rank]
  };
  const basic=plans[name];
  if(objectives){
   const priority=['capacitacion_1','astillero','novato','rutas_1','rutas_2','asia_1','africa_1','nuevo_mundo_1','norteamerica_1'];
   const isTerritorial=node=>['asia_1','africa_1','nuevo_mundo_1','norteamerica_1'].includes(node.id);
   const territorial=policy==='objetivos_prioridad'&&g.RESEARCH_NODES.find(node=>isTerritorial(node)&&
    !s.purchases[node.id]&&g.canBuy(node)&&s.money-node.money>=100);
   const buyGate=()=>{
    const id=priority.find(key=>!s.purchases[key]);
    const node=territorial&&!s.purchases[territorial.id]?territorial:g.RESEARCH_NODES.find(n=>n.id===id);
    if(!node||!g.canBuy(node)||s.money-node.money<100)return false;
    return spend('decision',()=>!!g.buyNode(node.id),'research:'+node.id);
   };
   const chart=()=>{
    const id=['asia_map','africa_map','oceanic_quadrant','north_america_map'].find(key=>!s.craftedItems?.[key]&&g.canCraft(key));
    return !!id&&spend('decision',()=>!!g.craftItem(id),'craft:'+id);
   };
   const order=territorial?[buyGate,rank,explore,chart,notebook]:[rank,explore,chart,notebook,buyGate];
   const chosen=order.some(operation=>operation());
   if(!chosen&&audit){
    const gate=g.RESEARCH_NODES.find(node=>priority.includes(node.id)&&!s.purchases[node.id]);
    trace.push({key:'objective_blocked',at:h.now,session:sessions.length+1,region:s.currentRegion,
     reason:'sin acción prioritaria elegible',nextResearch:gate?.id,
     blocker:gate?{requirements:[gate.req,...gate.reqAll||[]].filter(id=>id&&!s.purchases[id]),
      item:gate.reqItem||null,itemCount:gate.reqItem?s.inventory[gate.reqItem]||0:null,
      moneyRequired:gate.money+100,knowledgeRequired:gate.knowledge}:null,balance:balances()});
   }
   return chosen;
  }
  const alternate=policy==='geografica'?[rank,explore,craft,research,notebook,upgrade]:[rank,explore,notebook,upgrade,research,craft];
  if(policy==='original')return basic.some(operation=>operation());
  const rotation=session.actions%2===0;
  const order=rotation?[...alternate]:[rank,explore,notebook,research,craft,upgrade];
  return [...new Set([...order,...basic])].some(operation=>operation());
 }
 for(let day=0;day<days;day++){
  const n=pick(...profile.sessions);
  let hours=profile.hours ? profile.hours.map((minute,i)=>minute+pick(-profile.jitter[i],profile.jitter[i]))
   : Array.from({length:n},(_,i)=>450+Math.round(i*870/(n-1))+pick(-25,25));
  while(hours.length>n)hours.splice(pick(0,hours.length-1),1);
  for(const minute of hours){
   const start=firstDay+day*dayMs+minute*60000, duration=pick(...profile.minutes)*60000;
   if(first===null)first=start;
   const gap=start-h.now;
   assert.ok(gap>=0);
   if(sessions.length){
    offline+=Math.min(gap,cap)/1000;
    lost+=Math.max(0,gap-cap)/1000;
    const jobs=s.museum.excavations;
    const occupied=jobs.reduce((sum,job)=>sum+Math.max(0,Math.min(start,job.endAt)-h.now),0);
    idleDig+=Math.max(0,g.maxExcavations()*gap-occupied)/1000;
    blockedDig+=jobs.reduce((sum,job)=>sum+Math.max(0,start-Math.max(h.now,job.endAt)),0)/1000;
   }
   probe?.addSession(start,start+duration);
   probe?.setPhase('offline');
  advance(start);
  probe?.setPhase('active');
   session={day:day+1,start,end:start+duration,actions:0,gapSeconds:sessions.length?gap/1000:0};
   for(const job of [...s.museum.excavations])if(job.endAt<=h.now)
    spend('claim',()=>g.collectExcavation(job.id,h.now),'collect_dig');
   for(const job of [...s.museum.relictSurveys])if(job.endAt<=h.now)
    spend('claim',()=>g.collectRelictSurvey(job.id,h.now),'collect_relict');
   const launchLimit=name==='intensivo'?4:name==='casual'?1:2;
   for(let i=0;i<launchLimit;i++){
    const site=g.MUSEUM_DIG_SITES.find(d=>g.canStartExcavation(d.id));
    const ready=name==='fauna'?[]:g.VOYAGES.filter(v=>g.voyageRoute3280(v).ready);
    const route=(policy==='geografica'||objectives)?(ready.find(v=>v.id==='north')||ready.find(v=>v.id==='alps')||ready[0]):ready[0];
    if((policy==='geografica'||objectives)&&route&&spend('launch',()=>!!g.sail(route.id),'voyage'))continue;
    if(name!=='fauna'&&(!objectives||s.money-site?.money>=300)&&site&&spend('launch',()=>g.startExcavation(site.id,h.now),'dig'))continue;
    if(route&&spend('launch',()=>!!g.sail(route.id),'voyage'))continue;
    const trade=name==='fauna'?null:g.TRADE_ROUTES.find(r=>g.tradeCanStart3300(r.id));
    if(trade&&spend('launch',()=>!!g.startTrade3300(trade.id),'trade'))continue;
    break;
   }
   spend('consult',()=>true);
   spend('claim',()=>{const m=s.money;g.requestGrant();return s.money>m;},'grant');
   for(let i=0;i<profile.decisions;i++)if(!decide())break;
   if(objectives||policy==='geografica'||['fauna','completista'].includes(name)){
    const known=regions(s.currentRegion);
    const available=g.REGIONS.filter(r=>r.id!==known?.id&&g.regionAccessible(r)&&r.species.some(id=>!s.discovered[id]));
    const target=policy==='objetivos_prioridad'?(available.find(r=>r.continent!==known?.continent&&!s.regionsVisited?.[r.id])||available[0]):available[0];
    if(target)spend('decision',()=>{g.setRegion(target.id);return s.currentRegion===target.id;},'travel');
   }
   const fieldLimit=h.now+duration*profile.fieldShare;
   while(h.now+times.search*1000<=fieldLimit && spend('search',()=>{g.encounter('manual',h.now,false);},'search')){}
   active+=(session.end-h.now)/1000;
   advance(session.end);
   sessions.push(session);
   if(sessions.length===1)snapshots.firstSession={at:h.now,...snapshot()};
  }
  if([1,3,7,14,30,60,90,180,365,540].includes(day+1)){
   snapshots['day'+(day+1)]={at:h.now,...snapshot()};
   onHorizon({profile:name,seed,days:day+1,sessions,actions,expenses,snapshots,final:snapshots['day'+(day+1)]});
  }
 }
 assert.equal(s.lastTick,h.now);
 const saved=JSON.parse(h.store.gran_atlas_v05);
 assert.equal(saved.lastTick,h.now);
 assert.equal(saved.money,s.money);
 assert.equal(saved.knowledge,s.knowledge);
 return {profile:name,seed,days,sessions,actions,expenses,snapshots,final:snapshot(),...(audit?{policy,trace}:{})};
}

module.exports={run,times};
if(require.main===module){
 const [out,daysText='1',seedText='29',name]=process.argv.slice(2);
 const days=Number(daysText),seed=Number(seedText);
 assert.ok(out&&Number.isInteger(days)&&days>=1&&days<=540&&Number.isInteger(seed)&&seed>=0&&seed<=0xffffffff);
 const tree=execFileSync('git',['rev-parse','HEAD:www'],{encoding:'utf8'}).trim();
 assert.equal(tree,execFileSync('git',['rev-parse','f999f694:www'],{encoding:'utf8'}).trim());
 assert.equal(execFileSync('git',['status','--porcelain','--','www'],{encoding:'utf8'}).trim(),'');
 const data=runs=>({baseline:'f999f6940f81a8542f16db43f3864d4bf54d383e',tree,times,runs});
 const encode=payload=>JSON.stringify(payload,null,2)+'\n';
 const runs=(name?[name]:Object.keys(profiles)).map(profile=>run(profile,seed,days,checkpoint=>{
  if(days<=1||!name)return;
  const file=out+'.checkpoint-'+checkpoint.days+'.json';
  fs.writeFileSync(file+'.tmp',encode({...data([checkpoint]),checkpoint:true}));
  fs.renameSync(file+'.tmp',file);
 }));
 fs.writeFileSync(out,encode(data(runs)));
}
