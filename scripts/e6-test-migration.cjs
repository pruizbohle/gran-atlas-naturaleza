'use strict';
const assert=require('node:assert/strict'),L=require('./e6-ledger.cjs'),base=Date.UTC(2027,2,1);
const plan=require('./e6-plan.cjs')('E6-INT',41);
function equip(h){
 const s=h.g.state;h.window.confirm=()=>true;
 s.money=100000;s.knowledge=100000;s.upgrades.shipyard=true;
 s.regionsVisited[h.g.REGIONS.find((r,i)=>i&&r.continent==='Europa').id]=true;
 s.camp.levels.surveys=3;
 return s;
}
// AT-47 same seed, native departure and outcome without a new modality.
const control=require('./e5b-plan.cjs')('B-INT',41).game(base),live=plan.game(base);
const a=equip(control),b=equip(live);
for(const h of [control,live]){
 h.g.sail('coast');assert.equal(h.g.state.voyages.length,1);
 h.now+=180000;if(h.e6)h.e6.tick();else h.g.tick();
}
const fields=s=>L.copy([s.inventory,s.knowledge,s.money,s.museum.voyagesCompleted,s.voyageSettled]);
assert.deepEqual(fields(a),fields(b));
// A saved start with native cartography and a collection survey before migration.
const h=plan.game(base),s=equip(h);
s.regionsVisited[h.g.REGIONS.find(r=>r.continent==='África').id]=true;
s.prestige=80;h.g.sail('north');
assert(h.x.AtlasMEC03Actions.startProspection('regional',s.currentRegion,base));
const job=s.voyages[0],pros=s.prospections.jobs[0];
delete job.e4Parts;job.cartography={version:1,parts:{oceania_map_piece:1}};
const snap=L.copy({game:s,time:base,rng:h.getSeed()});
const imported=plan.game(base,snap);
assert.deepEqual(imported.e6.l.records['breve/'+job.id].config.cartography,L.copy(job.cartography));
assert.equal(imported.e6.l.records['prospección/'+pros.id].end,pros.endAt);
assert.equal(imported.g.state.money,s.money);
const halfway=imported.e6.exportData();
const second=plan.game(base,halfway);
for(const t of [imported,second]){
 t.now+=3600000;t.e6.tick();t.e6.tick();
 assert.equal(t.g.state.prospections.history.length,1);
 assert.equal(t.e6.summary().completed,2);
 assert.equal(t.g.state.inventory.oceania_map_piece,1);
}
assert.deepEqual(L.report(imported.e6.l),L.report(second.e6.l));
assert.deepEqual(fields(imported.g.state),fields(second.g.state));
