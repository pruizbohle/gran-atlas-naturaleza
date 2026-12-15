'use strict';
const assert=require('node:assert/strict');
const {make}=require('../tests/helpers/mec01-game.cjs');
const now=Date.UTC(2027,2,1,12);
const options={now,full:true,headless:true,rng:()=>0.1};
const first=make(options);
for(let i=0;i<20&&first.g.state.knowledge<15;i++){
 first.now+=12000;
 first.g.encounter('manual',first.now,false);
}
assert.ok(first.g.startExcavation('british_cliffs',first.now));
first.g.tick();
const saved=first.store.gran_atlas_v05;
const job=JSON.parse(saved).museum.excavations[0];
const second=make({...options,now:first.now,store:{gran_atlas_v05:saved}});
assert.equal(second.g.state.museum.excavations[0].id,job.id);
second.now+=24*3600000;
second.g.tick();
assert.ok(second.now>job.endAt);
assert.equal(second.g.state.museum.excavations[0].id,job.id);
assert.equal(second.g.state.museum.excavationsCompleted,0);
assert.ok(second.g.collectExcavation(job.id,second.now));
assert.equal(second.g.collectExcavation(job.id,second.now),false);
const third=make({...options,now:second.now,store:{gran_atlas_v05:second.store.gran_atlas_v05}});
assert.equal(third.g.state.museum.excavationsCompleted,1);
assert.equal(third.g.collectExcavation(job.id,third.now),false);
console.log(JSON.stringify({absenceHours:24,capHours:8,reloads:2,completed:1,duplicateClaim:false}));
