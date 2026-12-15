'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {make}=require('../tests/helpers/mec01-game.cjs');
const baseline='f999f6940f81a8542f16db43f3864d4bf54d383e';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
assert.equal(git('status','--porcelain','--','www'),'');
const tree=git('rev-parse','HEAD:www');
assert.equal(tree,git('rev-parse',baseline+':www'));
const h=make({now:Date.UTC(2027,2,1),headless:true,full:true}), {g,x}=h;
const camp=x.AtlasCampMEC02, society=x.AtlasMEC04, state=g.state;
const asRows=map=>Object.entries(map).map(([id,data])=>({id,...data}));
const archaeology=g.MUSEUM_DIG_SITES.map(site=>({
 ...site, clawCost:site.money/site.claw, skullCost:site.money/site.skull,
 preparedClaw:Math.min(1,site.claw+.05), preparedTrack:Math.min(1,site.track+.10),
 meanFragments:(site.fragments[0]+site.fragments[1])/2
}));
const tables={
 research:g.RESEARCH_NODES.map(({effect,...node})=>node),
 installations:camp.FACILITIES.flatMap(f=>f.levels.map(level=>({facility:f.id,unlock:f.unlock,...level}))),
 ranks:society.RANKS,
 regions:g.REGIONS.map(({species,...region})=>({...region,speciesCount:species.length})),
 continentRequirements:asRows(g.CONTINENT_RULES3300),
 items:asRows(g.ITEMS),
 recipes:asRows(g.RECIPES),
 fossils:g.MUSEUM_FOSSIL_RECIPES,
 fossilSets:g.MUSEUM_FOSSIL_SETS,
 siteEconomics:archaeology,
 expeditions:g.VOYAGES,
 expeditionLoot:asRows(g.V316_LOOT_BY_ROUTE),
 voyageModes:asRows(camp.VOYAGE_MODALITIES),
 excavationModes:asRows(camp.DIG_MODES),
 surveyModes:asRows(camp.SURVEY_TYPES),
 trade:g.TRADE_ROUTES,
 market:Object.entries(g.TRADE_MARKET).map(([id,cost])=>({id,cost})),
 barter:g.TRADE_BARTERS,
 relics:g.MUSEUM_RELICTS,
 legendary:g.LEGENDARY_SPECIMENS,
 fieldMaterialSources:Object.entries(g.SPECIES_DROPS).map(([species,material])=>({species,material})),
 researchGraph:g.RESEARCH_NODES.flatMap(node=>[...new Set([node.req,...node.reqAll||[]].filter(Boolean))].map(requirement=>({from:requirement,to:node.id}))),
 effectiveInitial:[
  {id:'maxExcavations',value:g.maxExcavations()},
  {id:'maxRelictSurveys',value:g.maxRelictSurveys()},
  {id:'museumCapacity',value:g.museumCapacity()},
  {id:'maxOfflineSeconds',value:g.MAX_OFFLINE_MS/1000},
  {id:'rank',value:society.rank(state)}
 ]
};
assert.equal(tables.siteEconomics.length,10);
assert.equal(tables.research.length,57);
assert.equal(tables.researchGraph.length,55);
assert.equal(tables.installations.length,25);
assert.equal(tables.market.find(item=>item.id==='river_pebble').cost,30);
const out=process.argv[2];
assert.ok(out,'Indica el archivo JSON de salida');
fs.writeFileSync(out,JSON.stringify({baseline,tree,tables},null,2)+'\n');

const columns=['yacimiento','region','investigacion','escenario','material','unidades_esperadas',
 'libras','conocimiento','segundos','libras_por_unidad','conocimiento_por_unidad','segundos_por_unidad'];
const costs=archaeology.flatMap(site=>[
 ['fragmento',site.meanFragments,site.meanFragments],
 ['diente',site.tooth,site.tooth],
 ['huella',site.track,site.preparedTrack],
 ['garra',site.claw,site.preparedClaw],
 ['craneo',site.skull,site.skull]
].flatMap(([material,base,prepared])=>[['base',base],['preparacion_especimenes',prepared]]
 .map(([scenario,expected])=>[site.id,site.region,site.reqResearch||'',scenario,material,expected,
  site.money,site.knowledge,site.seconds,
  ...[site.money,site.knowledge,site.seconds].map(cost=>Number((cost/expected).toFixed(4)))
 ])));
fs.writeFileSync(path.join(path.dirname(out),'yacimientos.csv'),[columns,...costs].map(row=>row.join(',')).join('\n')+'\n');
