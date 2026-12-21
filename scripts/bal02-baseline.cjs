'use strict';
// Compare a B0 build against UX-02 with identical simulated time and draws.
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {make}=require('../tests/helpers/mec01-game.cjs');
const read=ref=>execFileSync('git',['show',ref+':www/js/app.js'],{encoding:'utf8',maxBuffer:8e6});
function run(app){
 let seed=29;
 const h=make({app,full:true,now:1790000000000,headless:true,
  rng:()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)});
 const g=h.g,s=g.state;
 for(let n=0;n<35;n++)g.encounter('manual',h.now+=61000,false);
 g.requestGrant();
 s.helpers=1;
 s.lastTick=h.now;
 h.now+=3600000;
 g.tick();
 const snap=JSON.parse(JSON.stringify(s));
 return Object.fromEntries(['money','prestige','knowledge','moneyLedger','sightings','inventory','discovered','purchases','upgrades','published','voyages','lastGrant'].map(k=>[k,snap[k]]));
}
assert.deepEqual(run(process.argv[2]?read(process.argv[2]):undefined),run(read('6af842b49f48068e3062a571d40c354d87a2e24f')));
console.log('UX-02 = B0 · 35 manuales, subvención y una hora automática');
