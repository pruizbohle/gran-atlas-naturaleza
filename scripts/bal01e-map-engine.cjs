'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {make}=require('../tests/helpers/mec01-game.cjs');
const {variant}=require('./bal01e-engine.cjs');
const raw=fs.readFileSync(process.argv[2],'utf8');
const initial=JSON.parse(raw);
assert.equal(initial.society.rank,2);
function run(id){
 const {transform,preludeTransform}=variant(id);
 let rngState=733;
 const rng=()=>{rngState=(Math.imul(rngState,1664525)+1013904223)>>>0;return rngState/2**32;};
 const h=make({app:transform(fs.readFileSync('www/js/app.js','utf8')),preludeTransform,rng,
  store:{gran_atlas_v05:raw},now:initial.lastTick,full:true,headless:true});
 const {g}=h,s=g.state;
 for(const name of ['capacitacion_1','astillero']){
  const node=g.RESEARCH_NODES.find(x=>x.id===name);
  for(let i=0;i<50&&s.knowledge<node.knowledge;i++){h.now+=12000;g.encounter('manual',h.now,false);}
  assert.ok(g.buyNode(name));
 }
 for(let i=0;i<50&&s.knowledge<35;i++){h.now+=12000;g.encounter('manual',h.now,false);}
 const result={id,launches:80,normalPieces:0,additionalRecorded:0,delivered:0,firstPieceAt:null};
 const opening=s.inventory.asia_map_piece||0;
 for(let i=0;i<result.launches;i++){
  const before=s.inventory.asia_map_piece||0;
  assert.ok(g.sail('north'));
  const job=s.voyages[0];
  const marked=job.experimentalMap?.filter(piece=>piece==='asia_map_piece').length||0;
  result.additionalRecorded+=marked;
  h.now=job.endAt;
  g.tick();
  const gained=(s.inventory.asia_map_piece||0)-before;
  assert.ok(gained>=marked);
  assert.equal(s.voyages.length,0);
  result.normalPieces+=gained-marked;
  result.delivered+=gained;
  if(result.firstPieceAt===null&&gained)result.firstPieceAt=i+1;
 }
 assert.equal(result.delivered,(s.inventory.asia_map_piece||0)-opening);
 return result;
}
const control=run('base'), experimental=run('M3');
assert.equal(control.normalPieces,experimental.normalPieces);
assert.ok(experimental.additionalRecorded>0);
const baseSource=fs.readFileSync('www/js/app.js','utf8').replace(/\n\}\)\(\);\s*$/, `
window.eMapStage=job=>experimentalMapAtDeparture(job);
})();
`);
const {transform}=variant('M3');
const sensitivity=make({app:transform(baseSource),now:initial.lastTick,full:true,headless:true});
const s=sensitivity.g.state;
const firstRegion=s.currentRegion;
const asia=sensitivity.g.REGIONS.find(r=>r.continent==='Asia');
const beforeReturn=()=>Array.from({length:150},(_,i)=>sensitivity.window.eMapStage({id:i,startedAt:initial.lastTick+i,type:'carpathians'})).flat();
assert.deepEqual(beforeReturn(),[]);
s.regionsVisited[asia.id]=true;
assert.equal(s.currentRegion,firstRegion);
const pieces=beforeReturn();
assert.ok(pieces.length>0&&pieces.every(id=>id==='africa_map_piece'));
console.log(JSON.stringify({control,experimental,returnSensitivity:{europeRegion:firstRegion,asiaVisited:true,
 pieces,purpose:'synthetic global-stage check'}},null,2));
