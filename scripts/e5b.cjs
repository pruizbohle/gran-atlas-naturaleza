'use strict';
const nodes=require('../docs/bal01e5b/catalogo.json');
function installB(rows){
 const s=state,used={},has=id=>!!s.purchases[id],use=id=>{
  if(!has(id))return false;
  used[id]=(used[id]||0)+1;return true;
 };
 const original=new Map(RESEARCH_NODES.map(n=>[n.id,n]));
 const catalog=rows.map(r=>{
  const n=original.get(r.id)||{id:r.id,once:true,effect(){}};
  const deps=r.deps.split(' ').filter(Boolean);
  Object.assign(n,{name:r.nombre,desc:r.efecto,reqAll:deps,req:deps[0],e4Stage:r.stage,money:r.money,knowledge:r.knowledge});
  if(r.id==='n_registro')n.effect=()=>{if(use(r.id))s.prestige+=2};
  return n;
 });
 RESEARCH_NODES.splice(0,RESEARCH_NODES.length,...catalog);
 const equip=['field_hat','binoculars','sturdy_pack','scholar_hat'];
 const manual=manualEncounterBonus;
 manualEncounterBonus=()=>manual()*equip.reduce((x,item,i)=>Object.values(s.equipment).includes(item)&&use('n_equip_'+(i+1))?x*(1.06+.02*i):x,1);
 function discount(o,key,id,rate){
  const base=o[key];Object.defineProperty(o,key,{configurable:true,get:()=>has(id)?Math.ceil(base*(1-rate)):base});
 }
 for(const v of VOYAGES){
  if(['north','alps','coast','carpathians','balkans'].includes(v.id))discount(v,'cost','n_logistica_1',.1);
  if(v.id==='nz_survey')discount(v,'cost','n_exp_oc',.2);
  if(['polar_survey','antarctic_survey'].includes(v.id)){
   discount(v,'seconds','n_polo_equip',.15);discount(v,'cost','n_hielo_1',.15);
  }
 }
 for(const r of TRADE_ROUTES)if(r.hours<=8)discount(r,'cost','n_caravana_1',.1);
 function saveOne(recipe,k,id){
  const n=recipe.requires[k];
  Object.defineProperty(recipe.requires,k,{configurable:true,get:()=>n-(has(id)?1:0)});
 }
 for(const r of MUSEUM_FOSSIL_RECIPES){
  if(r.id==='bone_long')saveOne(r,'fossil_fragment','n_paleo_cons');
  else if(r.requires.fossil_fragment>=5)saveOne(r,'fossil_fragment','n_montaje_na');
 }
 for(const r of Object.values(RECIPES)){
  const a=['parchment_scrap','brass_shard','old_ink','carved_wood','river_pebble'].filter(k=>r.requires[k]).sort((a,b)=>r.requires[b]-r.requires[a]);
  if(a.length>=3&&r.requires[a[0]]>1)saveOne(r,a[0],'n_taller_1');
 }
 const rate=museumRate;
 museumRate=()=>rate()+(has('n_museo_1')?Object.keys(s.museum.exhibits).reduce((v,id)=>v+(REGIONS.some(r=>r.species.includes(id)&&r.species.every(k=>s.published[k]))&&use('n_museo_1')?exhibitIncome(id)*.1:0),0):0);
 const reward=resolveVoyageReward;
 resolveVoyageReward=(j,...args)=>{
  const ok=reward(j,...args);
  if(ok){
   const bonus={alps:['n_herbario_1','pressed_flower'],pacific_survey:['n_isla_1','parchment_scrap'],indian_ocean_survey:['n_ocean_1','brass_shard']}[j.type];
   if(bonus&&use(bonus[0]))addInventory(bonus[1],1);
  }
  return ok;
 };
 function study(){
  const start=s.bPublished??={},done=s.bStudies??={};
  for(const id in s.published)if(s.published[id]&&!done[id]){
   start[id]??=sight(id);
   if(sight(id)-start[id]>=(has('n_series_1')?60:100)){
    if(sight(id)-start[id]<100)use('n_series_1');
    done[id]=sight(id);addInventory('parchment_scrap',1);
   }
  }
 }
 window.b={fund:spendMoneyForKnowledge,census:researchCensusCount,targets:researchEncounterTargets,manualNow:()=>manualEncounterBonus(),use,used,study,rate,recipes:MUSEUM_FOSSIL_RECIPES,manual,stageRequirements};
}
function transform(app){
 function sub(a,b){if(!app.includes(a))throw Error(a);app=app.replace(a,()=>b)}
 sub("const {money,knowledge}=experimentalStageCosts(id,nextIndex);", "let {money,knowledge}=experimentalStageCosts(id,nextIndex); if([1,2].includes(nextIndex)&&window.b?.use('n_metodo_1'))money=Math.ceil(money*.85);");
 sub('function spendMoneyForKnowledge(multiplier=1){','function spendMoneyForKnowledge(multiplier=1){if(!state.purchases.fondos_x1&&!(state.upgrades.fundingTier>1))return;');
 sub('if(Math.random()<0.12){state.feedObs','if(Math.random()<(manual&&window.b?.use("n_conducta_1")?0.15:0.12)){state.feedObs');
 sub('chanceBase=Math.min(0.96,chanceBase);','if(manual&&state.time==="noche"&&window.b?.use("n_turnos_1"))chanceBase*=1.15;chanceBase=Math.min(0.96,chanceBase);');
 sub('endAt:now+t.seconds*1000,mec:{surveysLevel','endAt:now+t.seconds*(type!=="regional"&&window.b.use("n_prosp_2")?850:1000),mec:{surveysLevel');
 sub('rolls:t.rolls,chance:t.chance','rolls:t.rolls+Number(window.b.use(type==="especializada"?"n_prosp_3":"n_prosp_1")),chance:t.chance');
 sub('endAt:at+m.seconds*1000','endAt:at+m.seconds*(!abyssalRegionIndex3340.has(state.currentRegion)&&window.b.use("n_dragado_1")?800:1000)');
 sub('const records=Object.fromEntries(deepRegionIndex3330','if(abyssalRegionIndex3340.has(j.region)&&window.b.use("n_hadal_1"))addInventory("parchment_scrap",1);const records=Object.fromEntries(deepRegionIndex3330');
 return app.replace(/\n\}\)\(\);\s*$/,()=> '\n('+installB+')('+JSON.stringify(nodes)+');\n})();');
}
module.exports={transform,nodes};
