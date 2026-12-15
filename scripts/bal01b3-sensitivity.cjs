'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {make}=require('../tests/helpers/mec01-game.cjs');
const tree=rev('HEAD:www');
assert.equal(tree,rev('f999f694:www'));
assert.equal(execFileSync('git',['status','--porcelain','--','www'],{encoding:'utf8'}).trim(),'');
function rev(id){return execFileSync('git',['rev-parse',id],{encoding:'utf8'}).trim();}
const app=fs.readFileSync('www/js/app.js','utf8').replace(/\n\}\)\(\);\s*$/, `
window.auditAutomation=()=>({region:currentRegion().id,continent:currentRegion().continent,
 helpers:state.helpers,training:state.upgrades.training,autoTier:state.upgrades.autoTier,journal:state.upgrades.journal,
 intervalSeconds:autoInterval(),manualChance:manualSearchChance(),autoChance:automaticSearchChance(),
 bonus:knowledgeBonus(),relictResearch:relictResearchBonus(),relictAchievement:relictAchievementBonus(),
 manualCensus:researchCensusCount('manual'),autoCensus:researchCensusCount('auto'),
 autoEligible:automaticEligibleSpecies(state.currentRegion,state.season).length,
 manualEligible:eligibleSpecies(state.currentRegion,state.habitat,state.time,state.season).length,
 maxPerSpeciesHour:MAX_AUTOMATIC_SIGHTINGS_PER_SPECIES_PER_HOUR,offlineHours:MAX_OFFLINE_MS/3600000});
})();
`);
function build(save){
 const data=save?JSON.parse(save):null;
 return make({app,full:true,headless:true,now:data?.lastTick||Date.UTC(2027,2,1),
  ...(save?{store:{gran_atlas_v05:save}}:{})});
}
function summarize(h,kind,name){
 const a=h.window.auditAutomation();
 const attempts=a.helpers?3600/a.intervalSeconds:0;
 const hit=Math.round(3*a.bonus), miss=Math.round(1.5*a.bonus);
 return {kind,name,...a,autoAttemptLimitHour:attempts,
  autoBaseKnowledgePerHourBeforeSaturation:a.autoEligible?attempts*(hit*a.autoChance+miss*(1-a.autoChance)):0,
  autoBaseKnowledgeHit:Math.round(3*a.bonus),autoBaseKnowledgeMiss:Math.round(1.5*a.bonus),
  manualBaseKnowledgeHit:Math.round(5*a.bonus),manualBaseKnowledgeMiss:Math.round(3*a.bonus)};
}
const rows=[summarize(build(),'partida nueva','base')];
for(const name of ['B-intermedia','C-avanzada','D-final-mec09b'])
 rows.push(summarize(build(fs.readFileSync('docs/mec09c/saves/'+name+'.json','utf8')),'partida archivada',name));
if(process.argv[2])rows.push(summarize(build(fs.readFileSync(process.argv[2],'utf8')),'partida ordinaria dirigida','Corresponsal Europa'));
const advanced=fs.readFileSync('docs/mec09c/saves/D-final-mec09b.json','utf8');
for(const continent of ['Asia','África','Norteamérica','Sudamérica','Oceanía','Océanos']){
 const h=build(advanced);
 const region=h.g.REGIONS.find(r=>r.continent===continent);
 assert.ok(region,continent);
 h.g.state.currentRegion=region.id;
 h.g.state.habitat=region.habitats[0];
 rows.push(summarize(h,'localización sintética con equipo final',continent));
}
for(const [name,options] of Object.entries({
 ayudante:{helpers:1},
 formacion:{helpers:1,training:2},
 varios:{helpers:10,training:2},
 intervalo:{helpers:1,autoTier:4},
 cuaderno:{journal:1},
 sombrero:{hat:'scholar_hat'},
 combinado:{helpers:10,training:2,autoTier:4,journal:1,hat:'scholar_hat',instrument:'field_telescope',necklace:'amulet'},
 censo:{helpers:1,censusTier:2,autoCensus:true}
})){
 const h=build();
 const {helpers,hat,instrument,necklace,...upgrades}=options;
 const state=h.g.state;
 if(helpers)state.helpers=helpers;
 Object.assign(state.upgrades,upgrades);
 for(const [slot,id] of Object.entries({hat,instrument,necklace}))if(id)state.equipment[slot]=id;
 rows.push(summarize(h,'sensibilidad sintética',name));
}
console.log(JSON.stringify({tree,rows},null,2));
