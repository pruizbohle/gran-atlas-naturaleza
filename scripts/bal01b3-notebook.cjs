'use strict';
const assert=require('node:assert/strict');
const {make}=require('../tests/helpers/mec01-game.cjs');
const targetPrestige=Number(process.argv[3]||5);
assert.ok(Number.isInteger(targetPrestige)&&targetPrestige>=5);
const start=Date.UTC(2027,2,1,7);
let seed=29;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
const h=make({headless:true,full:true,now:start,rng:random});
const g=h.g,s=g.state,society=h.x.AtlasMEC04;
const milestones=[], publications=[];
const holdings=()=>({money:s.money,knowledge:s.knowledge,prestige:s.prestige,rank:society.rank(s)});
let searches=0, ascended=false;
function record(action,extra={}){milestones.push({action,searches,minutes:(h.now-start)/60000,...holdings(),...extra});}
g.batch(true);
for(;searches<60000;){
 h.now+=12000;
 searches++;
 g.encounter('manual',h.now,false);
 if(searches%40!==0)continue;
 g.requestGrant();
 const ids=Object.keys(s.discovered);
 for(const selected of ids.filter(id=>!s.published[id]&&g.stageRequirements(id,4).allOk&&g.stageRequirements(id,3).allOk)){
  while((s.stages[selected]||0)<5&&g.stageRequirements(selected,s.stages[selected]||0).allOk){
   const stage=s.stages[selected]||0, req=g.stageRequirements(selected,stage),before=holdings();
   g.advanceSpecies(selected);
   assert.equal(s.stages[selected],stage+1);
   assert.equal(before.money-s.money,req.money);
   assert.equal(before.knowledge-s.knowledge,req.knowledge);
   record('stage',{species:selected,stage:stage+1,cost:{money:req.money,knowledge:req.knowledge}});
  }
  if(s.stages[selected]===5&&!s.published[selected]){
   const before=holdings();
   g.publishMonograph(selected);
   assert.equal(s.prestige,before.prestige+1);
   assert.equal(s.money,before.money+90);
   publications.push(selected);
   record('publication',{species:selected,before});
  }
 }
 if(!ascended&&ids.length>=10&&s.prestige>=5){
  const before=holdings();
  g.mec02Action('mec04-ascend','');
  ascended=society.rank(s)>=2;
  if(ascended)record('ascension',{discovered:ids.length,before});
 }
 if(ascended&&publications.length&&s.prestige>=targetPrestige)break;
}
g.batch(false);
g.tick();
for(const region of g.REGIONS.filter(r=>r.continent==='Europa'&&!s.regionUnlocked[r.id])){
 if(!g.regionRequirementsMet(region))continue;
 g.unlockRegion(region.id);
 if(!s.regionUnlocked[region.id])continue;
 g.setRegion(region.id);
 record('europe',{region:region.id,arrived:s.currentRegion===region.id});
 break;
}
const witnesses=[];
for(const [type,entries] of Object.entries(s.naturalRecords||{})){
 if(type!=='records'&&type!=='behaviors')continue;
 for(const [id,row] of Object.entries(entries||{}))
  for(const [source,payment] of Object.entries(row.rewards||{}))if(payment.prestige)witnesses.push({id,source,...payment});
}
if(process.argv[2]){g.tick();require('node:fs').writeFileSync(process.argv[2],h.store.gran_atlas_v05);}
const result={seed:29,searches,minutes:(h.now-start)/60000,publications,ascended,final:holdings(),
 discovered:Object.keys(s.discovered).length,region:s.currentRegion,witnesses,milestones};
console.log(JSON.stringify(result,null,2));
assert.ok(ascended&&publications.length&&s.prestige>=targetPrestige,'Trayectoria dirigida incompleta');
