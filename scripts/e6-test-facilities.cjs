'use strict';
const assert=require('node:assert/strict'),base=Date.UTC(2027,2,1);
const h=require('./e6-plan.cjs')('E6-INT',37).game(base),s=h.g.state;
h.window.confirm=()=>true;
s.money=s.knowledge=1e6;s.upgrades.shipyard=true;
s.inventory.parchment_scrap=40;s.inventory.old_ink=10;
s.camp.levels.caravan=3;s.camp.levels.surveys=3;s.camp.levels.excavations=3;
const site=h.g.MUSEUM_DIG_SITES[0];
s.regionUnlocked[site.region]=true;
s.regionsVisited[h.g.REGIONS.find(r=>r.continent==='Norteamérica').id]=true;
for(const [mode,target,opt] of [['comercio','coastal_trade','documentation'],['excavación',site.id],['prospección','regional',s.currentRegion]]){
 const rows=Array.from({length:3},()=>h.e6.reserve(mode,target,opt));
 assert(rows[2].reserved);assert.throws(()=>h.e6.reserve(mode,target,opt),/cola completa/);
 if(mode==='comercio'){
  assert.equal(s.inventory.parchment_scrap,28);
  assert(h.e6.q.cancel(rows[2].id,h.now));assert.equal(s.inventory.parchment_scrap,32);
  h.e6.reserve(mode,target,opt);
 }
}
h.now+=86400000;h.e6.tick();h.e6.tick();
assert.equal(h.e6.summary().completed,9);
assert.equal(s.commerce.tradeReceipts.length,3);
assert.equal(s.museum.excavationsCompleted,3);
assert.equal(s.prospections.history.length,3);
