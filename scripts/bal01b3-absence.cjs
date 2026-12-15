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
 for(const job of jobs)rows.push({hours,system:job.system,productionHoursCap:Math.min(8,hours),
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
