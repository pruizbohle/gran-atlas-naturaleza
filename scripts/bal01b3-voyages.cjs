'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {make}=require('../tests/helpers/mec01-game.cjs');
const input=fs.readFileSync(process.argv[2],'utf8');
const saved=JSON.parse(input);
let seed=31;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
const h=make({now:saved.lastTick,store:{gran_atlas_v05:input},headless:true,full:true,rng});
const g=h.g,s=g.state;
let searches=0, activeSeconds=0;
const events=[];
function studyUntil(required){
 while(s.knowledge<required&&searches<2000){
  searches++;activeSeconds+=12;h.now+=12000;g.encounter('manual',h.now,false);
 }
}
function buy(id){
 const node=g.RESEARCH_NODES.find(n=>n.id===id);
 studyUntil(node.knowledge);
 assert.ok(g.canBuy(node),id);
 g.buyNode(id);
 assert.ok(s.purchases[id],id);
 activeSeconds+=48;
 events.push({event:'research',id,seconds:(h.now-saved.lastTick)/1000});
}
const recordedParts=['asia_map_piece','africa_map_piece','north_america_map_piece'];
function gather(route,fragment,amount){
 const record={event:'gather',route,fragment,amount,launches:0,slotSeconds:0,moneySpent:0,knowledgeSpent:0,
  returnedMoney:0,returnedKnowledge:0,fragments:{},firstTargetAt:null};
 while((s.inventory[fragment]||0)<amount&&record.launches<2000){
  studyUntil(g.VOYAGES.find(v=>v.id===route).knowledge);
  const before=Object.fromEntries(recordedParts.map(id=>[id,s.inventory[id]||0]));
  const {money,knowledge}=s;
  assert.ok(g.sail(route),route);
  const job=s.voyages.at(-1);
  record.moneySpent+=money-s.money;
  record.knowledgeSpent+=knowledge-s.knowledge;
  record.launches++;
  const afterLaunch={money:s.money,knowledge:s.knowledge};
  activeSeconds+=18;
  record.slotSeconds+=(job.endAt-h.now)/1000;
  h.now=job.endAt;
  g.tick();
  assert.equal(s.voyages.length,0);
  record.returnedMoney+=s.money-afterLaunch.money;
  record.returnedKnowledge+=s.knowledge-afterLaunch.knowledge;
  for(const id of recordedParts)record.fragments[id]=(record.fragments[id]||0)+(s.inventory[id]||0)-before[id];
  if(before[fragment]===0&&(s.inventory[fragment]||0)>0)record.firstTargetAt=record.launches;
 }
 assert.ok((s.inventory[fragment]||0)>=amount,fragment);
 events.push(record);
}
function craft(id){
 assert.ok(g.canCraft(id),id);
 assert.ok(g.craftItem(id),id);
 activeSeconds+=48;
 events.push({event:'craft',id,seconds:(h.now-saved.lastTick)/1000});
}
for(const id of ['capacitacion_1','astillero','rutas_1','rutas_2'])buy(id);
gather('north','asia_map_piece',10);
craft('asia_map');
if(process.argv[4]){g.tick();fs.writeFileSync(process.argv[4],h.store.gran_atlas_v05);}
buy('asia_1');
const asia=g.REGIONS.find(r=>r.continent==='Asia'&&g.regionRequirementsMet(r));
if(asia){
 g.unlockRegion(asia.id);
 g.setRegion(asia.id);
 assert.equal(s.currentRegion,asia.id);
 events.push({event:'travel',continent:'Asia',region:asia.id,prestige:s.prestige});
}
gather('carpathians','africa_map_piece',10);
craft('africa_map');
craft('brass_compass');
buy('africa_1');
if(g.canCraft('oceanic_quadrant')){
 craft('oceanic_quadrant');
 buy('nuevo_mundo_1');
}
const regionActions=['Europa','Asia','África','Norteamérica'].map(continent=>{
 const regions=g.REGIONS.filter(r=>r.continent===continent).sort((a,b)=>a.unlock.prestige-b.unlock.prestige);
 return {continent,minPrestige:regions[0]?.unlock.prestige,currentlyEligible:regions.filter(g.regionRequirementsMet).length,
   unlocked:regions.filter(r=>s.regionUnlocked[r.id]).length};
});
if(process.argv[3]){g.tick();fs.writeFileSync(process.argv[3],h.store.gran_atlas_v05);}
console.log(JSON.stringify({seed:31,sourceSeed:29,elapsedSeconds:(h.now-saved.lastTick)/1000,activeSeconds,searches,
 prestige:s.prestige,events,regionActions,atlantic:g.voyageRoute3280(g.VOYAGES.find(v=>v.id==='atlantic_survey'))},null,2));
