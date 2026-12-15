'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {make}=require('../tests/helpers/mec01-game.cjs');
const tree=execFileSync('git',['rev-parse','HEAD:www'],{encoding:'utf8'}).trim();
assert.equal(tree,execFileSync('git',['rev-parse','f999f694:www'],{encoding:'utf8'}).trim());
assert.equal(execFileSync('git',['status','--porcelain','--','www'],{encoding:'utf8'}).trim(),'');
const app=fs.readFileSync('www/js/app.js','utf8').replace(/\n\}\)\(\);\s*$/, `
window.geo={craft:id=>recipePlan3400(id), maps:CARTOGRAPHY3400, sources:id=>inventorySources3400(id),
effects:()=>({knowledge:knowledgeBonus(),autoInterval:autoInterval(),manualChance:manualSearchChance(),
 autoChance:automaticSearchChance(),manualCensus:researchCensusCount('manual'),autoCensus:researchCensusCount('auto'),
 helpers:state.helpers,offlineMs:MAX_OFFLINE_MS,autoSpeciesHourlyCap:MAX_AUTOMATIC_SIGHTINGS_PER_SPECIES_PER_HOUR,
 voyages:maxVoyages(),excavations:maxExcavations(),relictSurveys:maxRelictSurveys(),museumCapacity:museumCapacity()}),
 knowledgeStages:()=>THRESHOLDS.map((sightings,index)=>({stage:index+1,sightings,libras:SPECIES_MONEY_COSTS[index],
  knowledge:SPECIES_KNOWLEDGE_COSTS[index],label:STAGE_LABELS[index]})),
gates:CONTINENT_RULES3300};
})();
`);
const {g,window}=make({app,full:true,headless:true,now:Date.UTC(2027,2,1)});
const {maps,effects,gates,sources,knowledgeStages}=window.geo;
const samples=[{fixture:'original',...effects()}];
for(const name of ['B-intermedia','C-avanzada','D-final-mec09b']){
 const saved=JSON.parse(fs.readFileSync('docs/mec09c/saves/'+name+'.json','utf8'));
 const state=make({app,full:true,headless:true,now:saved.lastTick,store:{gran_atlas_v05:JSON.stringify(saved)}});
 samples.push({fixture:name,...state.window.geo.effects()});
}
const probability=(id,pool)=>pool.filter(([item])=>item===id).reduce((n,[,w])=>n+w,0)/pool.reduce((n,[,w])=>n+w,0);
const mapSources=maps.flatMap(map=>g.VOYAGES.flatMap(voyage=>{
 const pool=[...g.V316_LOOT_BASE,...g.V316_LOOT_BY_ROUTE[voyage.id]||[]];
 const p=probability(map.piece,pool);
 const rows=[];
 if(p)rows.push({map:map.map,fragment:map.piece,destination:map.continent,route:voyage.id,channel:'rollLoot',
  probabilityBase:0.35*p,probabilityFeatherCap:0.41*p,probabilitySturdyPack:0.38*p,probabilityBoth:0.44*p,
  research:voyage.reqResearch||null,routeTier:voyage.routeReq||null,routeMap:voyage.mapItem||null,quantity:map.quantity});
 if(map.routes?.includes(voyage.id))rows.push({map:map.map,fragment:map.piece,destination:map.continent,route:voyage.id,
  channel:'prepareCartography3400',probabilityBase:.5,research:map.sourceResearch,quantity:map.quantity});
 return rows;
}));
const objects=['oceanic_quadrant','polar_coat','sounding_kit','world_map',...maps.map(m=>m.map)]
 .map(id=>({id,recipe:g.RECIPES[id]||null,sources:sources(id)}));
const research=g.RESEARCH_NODES.map(n=>({id:n.id,name:n.name,branch:n.branch||null,
 requirements:[...new Set([n.req,...n.reqAll||[]].filter(Boolean))],item:n.reqItem||null,
 money:n.money,knowledge:n.knowledge,gateway:g.CONTINENT_RESEARCH3300[n.id]||null}));
const stages=['Europa','Asia','África','Norteamérica','Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales'];
const byId=new Map(research.map(n=>[n.id,n]));
function floor(node,seen=new Set()){
 assert.ok(!seen.has(node.id),'Dependencia circular: '+node.id);
 const trail=new Set([...seen,node.id]);
 const self=node.gateway?stages.indexOf(node.gateway):0;
 return Math.max(0,self,...node.requirements.filter(key=>byId.has(key)).map(key=>floor(byId.get(key),trail)));
}
const researchFloors=research.map(node=>{
 const earliest=floor(node);
 return {id:node.id,latestChainAccreditation:stages[earliest],...Object.fromEntries(stages.map((stage,i)=>[stage,
  i<earliest?'acreditación posterior en cadena':'sin acreditación posterior en cadena']))};
});
const d={reference:'f999f6940f81a8542f16db43f3864d4bf54d383e',tree,tables:{mapSources,objects,research,
 geographicGates:Object.entries(gates).map(([continent,requirements])=>({continent,...requirements})),
 effectiveInitial:[effects()],effectiveFixtures:samples,researchFloors,knowledgeStages:knowledgeStages(),cartography:maps}};
fs.writeFileSync('docs/bal01geo/motor.json',JSON.stringify(d,null,2)+'\n');
for(const [name,rows] of Object.entries(d.tables)){
 const keys=[...new Set(rows.flatMap(Object.keys))];
 const escape=value=>'"'+String(value&&typeof value==='object'?JSON.stringify(value):value??'').replaceAll('"','""')+'"';
 fs.writeFileSync('docs/bal01geo/'+name+'.csv',[keys.join(','),...rows.map(row=>keys.map(k=>escape(row[k])).join(','))].join('\n')+'\n');
}
