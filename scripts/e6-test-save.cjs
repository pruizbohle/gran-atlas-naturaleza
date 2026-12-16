'use strict';
const assert=require('node:assert/strict'),plan=require('./e6-plan.cjs')('E6-INT',41),L=require('./e6-ledger.cjs');
const base=Date.UTC(2027,2,1),hour=3600000;
function setup(){
 const h=plan.game(base),s=h.g.state;
 s.upgrades.shipyard=true;s.money=s.knowledge=20000;s.camp.levels.shipyard=3;
 s.purchases.d4_campanas=1;s.purchases.n_auxiliar_1=1;s.inventory.parchment_scrap=30;
 return h;
}
const h=setup(),a=h.e6,s=h.g.state;
for(let i=0;i<a.slots('Astillero')+1;i++)a.begin('mod_intermedia','flora');
assert.equal(a.l.pending.length,1);
assert.throws(()=>a.begin('mod_intermedia','flora'),/cola completa/);
h.now+=600000;a.tick();const mid=a.exportData();
const x=plan.game(base,mid);
for(const p of [h,x]){
 p.now=base+168*hour;p.e6.tick();p.e6.tick();
 assert.equal(p.e6.l.running.length,0);assert.equal(p.e6.l.pending.length,0);
}
assert.deepEqual(L.report(h.e6.l),L.report(x.e6.l));
assert.equal(s.money,x.g.state.money);
assert.deepEqual(L.copy(s.inventory),L.copy(x.g.state.inventory));
const z=plan.game(base,x.e6.exportData());z.e6.tick();
assert.equal(z.g.state.money,s.money);assert.deepEqual(L.report(z.e6.l),L.report(x.e6.l));
for(const cap of [8,10,12]){
 const f=setup(),t=f.g.state;
 t.helpers=1;t.purchases.n_auxiliar_1=cap>=10?1:0;t.purchases.n_auxiliar_3=cap===12?1:0;
 t.museum.exhibits[f.g.REGIONS[0].species[0]]=true;
 f.now+=24*hour;f.e6.tick();
 const expected=f.g.museumRate()*480;
 assert(Math.abs(f.window.audit.totals['money|entrada|museo']-expected)<1e-5);
 const segment=t.autoPending[0];assert(segment);
 assert.equal(segment.end,f.now);assert.equal(segment.at,f.now-cap*hour+501*segment.interval);
 assert.equal(f.e6.summary().passive,cap);
}
