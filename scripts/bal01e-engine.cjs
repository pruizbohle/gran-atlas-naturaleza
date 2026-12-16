'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const values=require('../docs/bal01e/configuraciones.json');
function replace(source,anchor,text){
 assert.equal(source.split(anchor).length,2,'Ancla experimental '+anchor);
 return source.replace(anchor,()=>text);
}
const hash=value=>createHash('sha256').update(value).digest('hex');
function variant(id){
 assert.ok(Object.hasOwn(values.scenarios,id),'Configuración desconocida');
 const spec=values.scenarios[id];
 const setup=JSON.stringify(spec);
 function transform(source){
  if(!Object.keys(spec).length)return source;
  if(spec.notebook){
   source=replace(source,'const money=SPECIES_MONEY_COSTS[nextIndex];\n  const knowledge=SPECIES_KNOWLEDGE_COSTS[nextIndex];',
    'const {money,knowledge}=experimentalStageCosts(id,nextIndex);');
   source=replace(source,'state.stages[id]=current+1;','experimentalReserveDiscount(id);\n  state.stages[id]=current+1;');
  }
  if(spec.automation){
   source=replace(source,'function autoInterval(){return [5,3,2,1,0.5][state.upgrades.autoTier]}',
    'function autoInterval(){return Math.max([5,3,2,1,0.5][state.upgrades.autoTier],experimentalAutoValue("intervals",0));}');
   const cut=source.indexOf('function encounter(');
   source=source.slice(0,cut)+source.slice(cut).replaceAll('MAX_AUTOMATIC_SIGHTINGS_PER_SPECIES_PER_HOUR','experimentalAutoValue("caps",100)');
  }
  if(spec.map){
   source=replace(source,'if(typeof prepareCartography3400===\'function\')newJob.cartography=prepareCartography3400(newJob);',
    "newJob.cartography=prepareCartography3400(newJob);\n  newJob.experimentalMap=experimentalMapAtDeparture(newJob);");
   source=replace(source,'state.museum.voyagesCompleted=(state.museum.voyagesCompleted||0)+1;',
    'for(const id of job.experimentalMap||[])addInventory(id,1);\n  state.museum.voyagesCompleted=(state.museum.voyagesCompleted||0)+1;');
  }
  source=replace(source,'(function(){\nconst STORAGE_KEY',`(function(){
const experimentalSpec=${setup};
const experimentalStages=['Islas Británicas','Europa','Asia','África','Norteamérica','Sudamérica','Oceanía','Polos'];
const STORAGE_KEY`);
  return replace(source,'\n})();',`
function experimentalVisited(continent){return REGIONS.some(r=>r.continent===continent&&state.regionsVisited?.[r.id]);}
function experimentalStage(){
 let level=REGIONS.some(r=>r.continent==='Europa'&&r.id!==REGIONS[0].id&&state.regionsVisited?.[r.id])?1:0;
 for(let i=2;i<experimentalStages.length;i++)if(experimentalVisited(experimentalStages[i]))level=i;
 return level;
}
function experimentalAutoValue(name,fallback){
 const array=experimentalSpec.automation?.[name];
 return array?array[Math.min(array.length-1,experimentalStage())]:fallback;
}
function experimentalDiscount(id){
 const slots=state.experimentalDiscount||[];
 return slots.includes(id)||slots.length<3;
}
function experimentalReserveDiscount(id){
 if(experimentalSpec.notebook?.firstFactor&&experimentalDiscount(id)){
  const slots=state.experimentalDiscount??=[];
  if(!slots.includes(id))slots.push(id);
 }
}
function experimentalStageCosts(id,index){
 const options=experimentalSpec.notebook;
 const factor=options.firstFactor&&experimentalDiscount(id)?options.firstFactor:1;
 return {money:Math.round((options.lateMoney?.[index-3]??SPECIES_MONEY_COSTS[index])*factor),
  knowledge:Math.round((options.lateKnowledge?.[index-3]??SPECIES_KNOWLEDGE_COSTS[index])*factor)};
}
function experimentalMapAtDeparture(job){
 const options=experimentalSpec.map;
 const next=CARTOGRAPHY3400.findIndex(d=>!experimentalVisited(d.continent));
 const target=CARTOGRAPHY3400[next];
 if(!target||state.craftedItems[target.map]||next>1)return [];
 const relevant=next===0?['north','alps']:['carpathians','balkans'];
 if(options.routes==='dedicated'&&job.type!==relevant[0]||options.routes==='relevant'&&!relevant.includes(job.type))return [];
 const streak=state.experimentalMapMisses??={};
 const bonus=options.protection?Math.min(.20,Math.max(0,(streak[target.piece]||0)-25)*.02):0;
 const at=[state.collectionId,job.id,job.startedAt,job.type,target.piece].join('|');
 const found=cartographyRoll3400(at+'|dirigido')<options.rate+bonus;
 streak[target.piece]=found?0:(streak[target.piece]||0)+1;
 const result=found?[target.piece]:[];
 const ahead=CARTOGRAPHY3400[next+2];
 if(ahead&&options.ahead&&cartographyRoll3400(at+'|adelantado')<options.ahead)result.push(ahead.piece);
 return result;
}
if(experimentalSpec.map?.quantity){
 for(const d of CARTOGRAPHY3400.slice(0,2)){
  d.quantity=experimentalSpec.map.quantity;
  RECIPES[d.map].requires[d.piece]=d.quantity;
 }
}
if(experimentalSpec.automation){
 const experimentalCanBuy=canBuy;
 canBuy=function(node){
  if(node?.id==='novato'&&state.helpers>=experimentalAutoValue('helperCaps',10))return false;
  if((experimentalSpec.automation.gateResearch?.[node?.id]||0)>experimentalStage())return false;
  return experimentalCanBuy(node);
 };
}
if(experimentalSpec.quadrant){
 const experimentalCanCraft=canCraft;
 canCraft=function(id){return (id!=='oceanic_quadrant'||experimentalVisited('África'))&&experimentalCanCraft(id);};
}
if(experimentalSpec.prestige){
 const experimentalTick=tick;
 const collectionIds=()=>[...(globalThis.AtlasBeta560Actions?.catalog?.collections??[])].filter(([,c])=>
  c.ids.every(id=>globalThis.AtlasMEC01.discovered(state,id))).map(([id])=>id);
 const seen={
  map:new Set(CARTOGRAPHY3400.filter(d=>state.craftedItems?.[d.map]).map(d=>d.map)),
  mount:new Set(Object.keys(state.museum.collections||{})),
  relict:new Set(Object.keys(state.museum.relicts||{})),
  legendary:new Set(Object.keys(state.legendaryFound||{})),
  collection:new Set(collectionIds())
 };
 tick=function(){
  const testing=experimentalTick();
  const pay=(kind,ids)=>{
   if(!experimentalSpec.prestige[kind])return;
   const paid=state.experimentalPrestige??={};
   for(const id of ids){
    const key=kind+':'+id;
    if(seen[kind].has(id)||paid[key])continue;
    paid[key]=experimentalSpec.prestige[kind];
    state.prestige+=paid[key];
   }
  };
  pay('map',CARTOGRAPHY3400.filter(d=>state.craftedItems?.[d.map]).map(d=>d.map));
  pay('mount',MUSEUM_FOSSIL_RECIPES.filter(d=>d.unique&&state.museum.collections[d.id]).map(d=>d.id));
  pay('relict',Object.keys(state.museum.relicts||{}));
  pay('legendary',Object.keys(state.legendaryFound||{}));
  if(experimentalSpec.prestige.collection)pay('collection',collectionIds());
  if(state.experimentalPrestige)persist({skipUnchanged:true});
  return testing;
 };
}
window.bal01eSnapshot=()=>({stage:experimentalStage(),interval:autoInterval(),
 autoChance:automaticSearchChance(),cap:experimentalAutoValue('caps',100),helpers:state.helpers,
 rank:globalThis.AtlasMEC04.rank(state),prestige:state.prestige,bonusRewards:state.experimentalPrestige||{}});
})();
`);
 }
 function preludeTransform(name,source){
  if(!spec.rank2||name!=='mec04-society')return source;
  return replace(source,'{prestige:5,species:10}','{prestige:'+spec.rank2+',species:10}');
 }
 return {spec,transform,preludeTransform,configurationHash:hash(JSON.stringify([values.version,id,spec])),
  adapterHash:hash(require('node:fs').readFileSync(__filename))};
}
module.exports={variant,hash};
