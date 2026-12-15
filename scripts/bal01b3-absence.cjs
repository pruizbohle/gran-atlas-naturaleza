'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {make}=require('../tests/helpers/mec01-game.cjs');
const input=fs.readFileSync(process.argv[2],'utf8');
const now=JSON.parse(input).lastTick;
const build=(save,at=now)=>{
 const h=make({now:at,store:{gran_atlas_v05:save},headless:true,full:true,rng:()=>0.1});
 h.window.confirm=()=>true;
 return h;
};
const setup=build(input),g=setup.g;
assert.ok(g.sail('north'));
assert.ok(g.startExcavation('british_cliffs',now));
assert.ok(g.startTrade3300('coastal_trade'));
g.mec02Action('mec03-prospect','regional');
const initial=g.state;
assert.equal(initial.prospections.jobs.length,1);
const jobs=[
 {system:'expedicion',endAt:initial.voyages[0].endAt,manual:false},
 {system:'caravana',endAt:initial.commerce.jobs[0].endAt,manual:false},
 {system:'excavacion',endAt:initial.museum.excavations[0].endAt,manual:true},
 {system:'prospeccion',endAt:initial.prospections.jobs[0].endAt,manual:true}
];
g.tick();
const checkpoint=setup.store.gran_atlas_v05;
const rows=[];
for(const hours of [4,6,8,10,12,24,72]){
 const h=build(checkpoint);
 h.now=now+hours*3600000;
 h.g.tick();
 const state=h.g.state;
 assert.equal(state.voyages.length,0);
 assert.equal(state.commerce.jobs.length,0);
 assert.equal(state.museum.excavations.length,1);
 assert.equal(state.prospections.jobs.length,1);
 const voyage=h.g.voyageRoute3280(h.g.VOYAGES.find(v=>v.id==='north'));
 const caravan=h.x.AtlasCampMEC02.effects(state,'caravan').routeCapacity||1;
 const trade=h.g.TRADE_ROUTES.find(r=>r.id==='coastal_trade');
 const capacities={
  expedicion:{total:voyage.capacity+state.voyages.length,free:voyage.capacity,canStart:voyage.ready,
   lackOfResources:!voyage.moneyMet||!voyage.knowledgeMet,blockedByRequirements:voyage.conditions.some(c=>!c.met)},
  caravana:{total:caravan,free:caravan-state.commerce.jobs.length,canStart:h.g.tradeCanStart3300(trade),
   lackOfResources:state.money<trade.cost||state.knowledge<trade.knowledge,
   blockedByRequirements:!state.upgrades.shipyard||state.prestige<trade.prestige},
  excavacion:{total:h.g.maxExcavations(),free:h.g.maxExcavations()-state.museum.excavations.length,
   canStart:h.g.canStartExcavation('british_cliffs'),lackOfResources:state.money<55||state.knowledge<15,
   blockedByRequirements:!state.regionUnlocked['HX-01-09']},
  prospeccion:{total:h.g.maxRelictSurveys(),free:h.g.maxRelictSurveys()-state.prospections.jobs.length-state.museum.relictSurveys.length,
   canStart:false,lackOfResources:state.money<60||state.knowledge<40}
 };
 for(const job of jobs)rows.push({hours,system:job.system,productionHoursCap:Math.min(8,hours),
   capacity:capacities[job.system].total,freeAtReturn:capacities[job.system].free,
   canStartAnotherAtReturn:capacities[job.system].canStart,lackOfResources:capacities[job.system].lackOfResources,
   blockedByRequirements:capacities[job.system].blockedByRequirements??null,
   slotOccupiedSeconds:(job.endAt-now)/1000,slotIdleSeconds:hours*3600-(job.endAt-now)/1000,
   endedUnclaimedSeconds:job.manual?hours*3600-(job.endAt-now)/1000:0,
   returnStatus:job.manual?'reclamable':'liquidado por el motor'});
 const dig=state.museum.excavations[0].id, prospect=state.prospections.jobs[0].id;
 assert.ok(h.g.collectExcavation(dig,h.now));
 h.g.mec02Action('mec03-prospect-collect',String(prospect));
 h.g.tick();
 const reopened=build(h.store.gran_atlas_v05,h.now);
 assert.equal(reopened.g.collectExcavation(dig,h.now),false);
 const after=reopened.g.state.prospections.history.length;
 assert.equal(reopened.g.state.prospections.jobs.length,0);
 reopened.g.mec02Action('mec03-prospect-collect',String(prospect));
 assert.equal(reopened.g.state.prospections.history.length,after);
}
console.log(JSON.stringify(rows,null,2));
