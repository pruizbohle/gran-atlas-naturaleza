'use strict';
// Compare the shipping engine with the ten B1 rows of the pinned E.10 data.
// Only JSON crosses the branch boundary.
const {execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const {make}=require('../tests/helpers/mec01-game.cjs');
const raw=execFileSync('git',['show','bb658853dfb63d80d11b9b597e56e91deeeb4db1:docs/bal01e10/parametros.json']);
const rows=JSON.parse(raw).filter(r=>r.bloque===1);
assert.equal(rows.length,10);
const [late,rank,gate,editions,points,seconds,grant,scale,model,unit]=rows.map(r=>r.recomendado);
const app=require('node:fs').readFileSync('www/js/app.js','utf8').replace(/\n\}\)\(\);\s*$/,
 '\nwindow.engine={BAL02,scienceRate,subsidyB1,speciesYield};\n})();');
const h=make({app,full:true,headless:true,now:1790000000000,rng:()=>.37}),g=h.g;
const {BAL02:c,scienceRate,subsidyB1,speciesYield}=h.window.engine;
const copy=x=>JSON.parse(JSON.stringify(x));
assert.deepEqual([3,4].map(i=>g.stageRequirements('lobo_gris',i).money),late);
assert.equal(h.x.AtlasMEC04.RANKS[1].requires.prestige,rank);
const entry=name=>Math.min(...g.REGIONS.filter(r=>r.continent===name).map(r=>r.unlock.prestige));
assert.deepEqual([entry('Asia'),entry('África'),g.VOYAGES.find(x=>x.id==='atlantic_survey').required,entry('Norteamérica')],gate);
assert.deepEqual(copy(c.editions),editions);
assert.deepEqual(copy(c.points),points);
assert.equal(c.grantMs,1000*seconds);
assert.equal(c.animalMs,unit);
for(let gross=0;gross<=7000;gross++){
 const expected=Math.min(gross,700)*grant.hasta700+Math.min(1300,Math.max(0,gross-700))*grant.hasta2000+Math.max(0,gross-2000)*grant.resto;
 assert.equal(subsidyB1(gross),expected);
}
for(const n of [0,119999,120000,239999,240000,250000]){
 assert.equal(scienceRate(n),n<=119999?scale.hasta119999:n<=239999?scale.hasta239999:scale.resto);
}
for(let n=0;n<=5200;n++)for(const stage of [0,5]){
 g.state.sightings.lobo_gris=n;g.state.stages.lobo_gris=stage;
 const ix=model.tramos.findIndex(([limit])=>limit>=n);
 let v=ix===-1?model.minimo:model.tramos[ix][1];
 if(ix>0){
  const [lo,a]=model.tramos[ix-1],[hi,b]=model.tramos[ix];
  v=a+(b-a)*(n-lo)/(hi-lo);
 }
 const expected=Math.max(model.minimo,v*(stage===5?model.publicada:1));
 assert.ok(Math.abs(expected-speciesYield('lobo_gris'))<1e-12);
}
console.log('E.10 · 10/10 registros B1, 7001 importes S2, 10402 factores C y 6 puntos SCI');
