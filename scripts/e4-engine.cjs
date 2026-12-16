'use strict';
const tree=require('../docs/bal01e4/arbol.json'), stages=require('../docs/bal01e4/etapas.json');
const geography=require('./e4-map.cjs');
const {variant}=require('./bal01e-engine.cjs');
const floors={shipyard:[0,1,2,3,4],caravan:[1,2,2,3,6],workshop:[1,1,2,4,5],surveys:[3,3,4,5,6],excavations:[4,4,5,6,7]};
const cart={rate:.35,ahead:.002}, notebook={lateMoney:[350,700]};
const integral={cart,auto:true,notebook,rank2:4,prestige:{map:2},atlas:'edition'};
const configs={BASE:{},'GEO-CORE':{geo:true},'GEO-CART':{cart},'GEO-AUTO':{auto:true},'GEO-CUAD':{notebook},'GEO-INTEGRAL':integral,
 R5:{...integral,rank2:5},P0:{...integral,prestige:null},FIRST:{...integral,atlas:'first'},
 ALL:{...integral,prestige:{map:2,mount:1,legendary:1,relict:1,collection:1}}};
for(const rate of [.25,.30,.40])configs['M'+rate*100]={...integral,cart:{...cart,rate}};
function setup(spec,tree,stages,geography){
 const geo=geography(state,CARTOGRAPHY3400,REGIONS.map(r=>({id:r.id,continent:cartographicContinent3400(r)})),stages);
 const active=i=>geo.stage()>=i;
 window.e4Stage=geo.stage;
 window.e4={geo,weight:researchRarityWeight,continent:cartographicContinent3400,compile:()=>compileAtlas(),interval:()=>autoInterval(),loot:roll=>rollLoot('carpathians',roll)};
 if(spec.cart){
  geo.migrate();
  for(const v of VOYAGES)if(CARTOGRAPHY3400.some(d=>d.piece===v.sample))delete v.sample;
  for(const d of CARTOGRAPHY3400){
   d.quantity=RECIPES[d.map].requires[d.piece]=10;
   ITEMS[d.piece].kind='key';
  }
  const ordinary=rollLoot,category=inventoryCategory3400;
  inventoryCategory3400=id=>CARTOGRAPHY3400.some(d=>d.piece===id)?'key':category(id);
  rollLoot=(...args)=>{
   const id=ordinary(...args);
   return CARTOGRAPHY3400.some(d=>d.piece===id)?null:id;
  };
  window.e4.draw=job=>geo.draw(job,spec.cart,cartographyRoll3400);
 }
 const craft=canCraft,buy=canBuy;
 canCraft=id=>active(({oceanic_quadrant:3,polar_coat:6,sounding_kit:8})[id]||1)&&craft(id);
 for(const row of tree){
  let node=RESEARCH_NODES.find(n=>n.id===row.id);
  if(!node){
   if(!spec.auto&&/^(metodo_|n_auxiliar)/.test(row.id))continue;
   node={...row,once:true,desc:row.effect,effect(s){(s.e4Capabilities??={})[row.id]=true;}};
   RESEARCH_NODES.push(node);
  }
  node.req=row.req[0];node.reqAll=row.req;
  node.e4Stage=row.stage;
 }
 canBuy=n=>active(n.e4Stage||0)&&buy(n);
 if(spec.auto){
  const caps=canBuy;
  canBuy=n=>caps(n)&&(n.id!=='novato'||state.helpers<2+2*[0,1,2,3].filter(i=>state.purchases['n_auxiliar_'+i]).length);
  const legacy=state.e4Interval??=(state.upgrades.autoTier?[5,3,2,1,.5][state.upgrades.autoTier]:5);
  autoInterval=()=>Math.min(legacy,...[5,3,2.5,1.5,1,.75,.5].filter((_,i)=>!i||state.purchases['metodo_'+i]));
 }
 const dig=canStartExcavation,mount=craftMuseumFossil,survey=canStartRelictSurvey,trade=tradeCanStart3300;
 canStartExcavation=(...args)=>active(4)&&dig(...args);
 craftMuseumFossil=(...args)=>active(4)&&mount(...args);
 canStartRelictSurvey=(...args)=>active(3)&&survey(...args);
 tradeCanStart3300=(...args)=>active(1)&&trade(...args);
 if(spec.atlas){
  const compile=compileAtlas;
  compileAtlas=()=>{
   const n=Object.keys(state.published).length;
   if(state.e4Edition&&(spec.atlas==='first'||n<state.e4Edition+5))return;
   const p=state.prestige;
   compile();
   if(state.prestige>p)state.e4Edition=n;
  };
 }
}
function engine(id){
 const spec=configs[id];
 if(!spec)throw Error(id);
 if(id==='BASE')return variant('base');
 require('../docs/bal01e/configuraciones.json').scenarios.e4=spec;
 const old=variant('e4');
 return {spec,preludeTransform(name,s){
  if(name==='mec02-camp')s=s.replace('const next=f.levels[lv],reasons=[];', '$&\nif(typeof window.e4Stage==="function"&&window.e4Stage()<('+JSON.stringify(floors)+')[id][lv])reasons.push("Falta visita");');
  return old.preludeTransform(name,s);
 },transform(s){
  s=old.transform(s).replace('const canProspect=(type,regionId)=>{','$&if(window.e4Stage&&window.e4Stage()<3)return false;');
  if(spec.cart)s=s.replace("if(typeof prepareCartography3400==='function')newJob.cartography=prepareCartography3400(newJob);",'newJob.e4Parts=window.e4.draw(newJob);')
   .replace('if(job.cartography?.version===1)','for(const part of job.e4Parts||[])window.e4.geo.award(part); if(!job.e4Parts&&job.cartography?.version===1)');
  if(spec.cart)s=s.replace("addInventory(id,1);pushLog('Documento cartográfico:", "window.e4.geo.award(id);pushLog('Documento cartográfico:");
  return s.replace(/\n\}\)\(\);\s*$/,()=> '\n('+setup+')('+[spec,tree,stages].map(x=>JSON.stringify(x)).join(',')+','+geography+');\n})();\n');
 }};
}
module.exports={engine,configs,floors};
