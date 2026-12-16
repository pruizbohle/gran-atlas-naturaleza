'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {variant}=require('./bal01e-engine.cjs');
const {make}=require('../tests/helpers/mec01-game.cjs');
const now=Date.UTC(2027,2,1,12);
const source=fs.readFileSync('www/js/app.js','utf8').replace(/\n\}\)\(\);\s*$/, `
window.eTerms={cost:stageRequirements, interval:autoInterval, cap:()=>experimentalAutoValue('caps',100),
 canBuy, canCraft, craft:craftItem, effects:()=>window.bal01eSnapshot(),
 roll:(...args)=>experimentalMapAtDeparture(...args), catalogue:()=>globalThis.AtlasBeta560Actions.catalog};
})();
`);
function game(id,{app=source,...options}={}){
 const {transform,preludeTransform}=variant(id);
 const h=make({app:transform(app),preludeTransform,now,full:true,headless:true,...options});
 h.window.confirm=()=>true;
 return h;
}
const notebook=[];
for(const id of ['base','C1','C2','C3','C4L','C4K','C4']){
 const h=game(id),g=h.g,s=g.state;
 const species=Object.keys(g.SPECIES).slice(0,4);
 const terms=species.map(key=>[0,1,2,3,4].map(i=>h.window.eTerms.cost(key,i)));
 // Synthetic balances and sightings isolate the acquisition and cost rule.
 Object.assign(s,{money:100000,knowledge:100000});
 for(const name of species){
  s.sightings[name]=10;
  g.advanceSpecies(name);
 }
 const later=h.window.eTerms.cost(species[3],0);
 assert.equal(later.money,10);
 const term=terms[0].map(({money,knowledge,needSight})=>({money,knowledge,needSight}));
 notebook.push({id,money:term.reduce((total,t)=>total+t.money,0),knowledge:term.reduce((total,t)=>total+t.knowledge,0),
  fourthSpeciesStage1:later.money,terms:term});
}
const eligibility=[];
for(const id of ['base','R4']){
 const h=game(id),g=h.g;
 g.state.prestige=4;
 for(const species of Object.keys(g.SPECIES).slice(0,10))g.state.discovered[species]=true;
 g.mec02Action('mec04-ascend','');
 assert.equal(h.x.AtlasMEC04.rank(g.state),id==='R4'?2:1);
 eligibility.push({id,rank:h.x.AtlasMEC04.rank(g.state)});
}
const awardCases=[
 ['PMapa','map',2,h=>{h.g.state.craftedItems.asia_map=true;}],
 ['PColeccion','collection',1,h=>{
  const group=h.window.eTerms.catalogue().collections.values().next().value;
  for(const key of group.ids)h.g.state.collectionRegistry.pieces[key]=true;
 }],
 ['PMontaje','mount',1,h=>{const key=h.g.MUSEUM_FOSSIL_RECIPES.find(m=>m.unique).id;h.g.state.museum.collections[key]=true;}],
 ['PRelicto','relict',2,h=>{h.g.state.museum.relicts[h.g.MUSEUM_RELICTS[0].id]=true;}],
 ['PLegendario','legendary',1,h=>{h.g.state.legendaryFound[h.g.LEGENDARY_SPECIMENS[0].id]={};}]
];
const uniqueness=[];
for(const [id,kind,points,reveal] of awardCases){
 const h=game(id), state=h.g.state;
 reveal(h);
 h.g.tick();
 assert.equal(state.prestige,points,kind);
 h.g.tick();
 assert.equal(state.prestige,points);
 const again=game(id,{store:{gran_atlas_v05:h.store.gran_atlas_v05}});
 again.g.tick();
 assert.equal(again.g.state.prestige,points);
 uniqueness.push({id,kind,points,repeatedTicks:2,reloads:1,creditedOnce:true,test:'synthetic ownership'});
}
const automation=[];
for(const id of ['base','A1','A2','A3','A4']){
 const h=game(id),g=h.g,s=g.state;
 for(const stage of ['Islas Británicas','Europa','Asia','África','Norteamérica','Sudamérica']){
  if(stage!=='Islas Británicas'){
   const region=g.REGIONS.find(r=>r.continent===stage&&r.id!==g.REGIONS[0].id);
   s.regionsVisited[region.id]=true;
  }
  // Load the same full upgrade exposure independently of purchase policy.
  s.helpers=0;s.upgrades.autoTier=4;s.upgrades.training=2;
  delete s.purchases.novato;
  let hires=0;
  const novato=g.RESEARCH_NODES.find(n=>n.id==='novato');
  s.money=10000;s.knowledge=10000;
  while(g.canBuy(novato)&&hires<10){g.buyNode(novato.id);hires++;}
  const method=g.RESEARCH_NODES.find(n=>n.id==='metodo_4');
  s.purchases.metodo_3=1;
  automation.push({id,stage,helpersAtCap:s.helpers,intervalSeconds:h.window.eTerms.interval(),
    hourlySpeciesCap:id==='base'?100:h.window.eTerms.cap(),advancedResearchAvailable:g.canBuy(method)});
 }
}
const quadrant=game('Cuadrante'),g=quadrant.g,s=g.state;
for(const [id,n] of Object.entries(g.RECIPES.oceanic_quadrant.requires))s.inventory[id]=n;
s.purchases.africa_1=1;
assert.equal(g.canCraft('oceanic_quadrant'),false);
const african=g.REGIONS.find(r=>r.continent==='África');
s.regionUnlocked[african.id]=true;
assert.equal(g.canCraft('oceanic_quadrant'),false);
s.regionsVisited[african.id]=true;
assert.equal(g.canCraft('oceanic_quadrant'),true);
assert.equal(s.currentRegion,g.REGIONS[0].id);
assert.ok(g.craftItem('oceanic_quadrant'));
console.log(JSON.stringify({notebook,eligibility,uniqueness,automation,quadrant:{
 gate:'first effective visit',isolatedSynthetic:true,requiresQuadrantForEntry:false}},null,2));
