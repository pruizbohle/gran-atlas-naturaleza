'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {make}=require('../tests/helpers/mec01-game.cjs');
const {variant}=require('./bal01e-engine.cjs');
const source=fs.readFileSync('www/js/app.js','utf8').replace(/\n\}\)\(\);\s*$/, `
window.eAuto={eligible:()=>automaticEligibleSpecies(state.currentRegion,state.season),
observations:()=>Object.values(state.sightings).reduce((a,b)=>a+b,0),
interval:autoInterval, cap:()=>typeof experimentalAutoValue==='function'?experimentalAutoValue('caps',100):100};
})();
`);
const rows=[];
for(const area of ['Europa','África']){
 for(const id of ['base','A1','A2','A3','A4']){
  const {transform,preludeTransform}=variant(id);
  let seed=29;
  const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
  const h=make({app:transform(source),preludeTransform,now:Date.UTC(2027,2,1,7),full:true,headless:true,rng});
  const g=h.g,s=g.state;
  const region=g.REGIONS.find(r=>r.continent===area);
  s.currentRegion=region.id;
  s.habitat=region.habitats[0];
  s.regionsVisited[region.id]=true;
  s.helpers=1;
  Object.assign(s.upgrades,{autoTier:4,training:2,journal:1});
  h.now+=4*3600000;
  g.tick();
  let batches=0;
  while(s.autoPending.length&&batches<200){
   g.processAutomaticSearches();
   batches++;
  }
  assert.equal(s.autoPending.length,0);
  let hourlyMax=0,saturated=0;
  const cap=h.window.eAuto.cap();
  for(const count of Object.values(s.autoHourly)){
   hourlyMax=Math.max(hourlyMax,count);
   saturated+=Number(count===cap);
  }
  assert.ok(hourlyMax<=cap);
  rows.push({id,area,synthetic:true,helpers:s.helpers,interval:h.window.eAuto.interval(),cap,eligible:h.window.eAuto.eligible().length,
   hours:4,sightings:h.window.eAuto.observations(),knowledge:s.knowledge,hourlyMax,saturatedSpeciesHours:saturated,
   detail:'Misma geografía y mejoras; una cola offline real'});
 }
}
console.log(JSON.stringify(rows,null,2));
