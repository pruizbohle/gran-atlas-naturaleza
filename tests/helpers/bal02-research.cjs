'use strict';
// Catálogo de sondas BAL-02 B2: un efecto observable por investigación ofrecida.
const fs=require('node:fs'),{make}=require('./mec01-game.cjs');
const EXPOSE='RESEARCH_NODES,REGIONS,VOYAGES,TRADE_ROUTES,RECIPES,MUSEUM_FOSSIL_RECIPES,BAL02_STAGES,DEEP_METHODS3330,SPECIES,ITEMS,'+
 'canBuy,buyNode,researchBlockB2,researchVisibleB2,researchHintB2,visitStageB2,researchStageB2,manualSearchChance,automaticSearchChance,knowledgeBonus,autoInterval,'+
 'grantQuote,exchangeNotes,voyageDuration,maxVoyages,maxExcavations,maxRelictSurveys,regionRequirementsMet,spendMoneyForKnowledge,researchEncounterTargets,'+
 'researchCensusCount,researchRarityWeight,taxonomyInfo,resolveVoyageReward,voyageBonusB2,animalRateB1,stageRequirements,prospectionB2,deepSecondsB2,helperCapB2,'+
 'populationB8,encounter,processDeep3330,cartographicContinent3400,craftedRequirements3300,CONTINENT_RESEARCH3300,CARTOGRAPHIC_GATES3400';
const app=fs.readFileSync('www/js/app.js','utf8').replace(/\n\}\)\(\);\s*$/,
 '\nwindow.b2={'+EXPOSE.split(',').map(n=>'get '+n+'(){return '+n+'}').join(',')+',get state(){return state}};\n})();');
const T=1790000000000;
function play(store={},now=T){
 const dice={v:.42};
 const h=make({full:true,headless:true,rng:()=>dice.v,app,store,now});
 h.dice=dice;h.b=h.window.b2;return h;
}
// Lleva la visita efectiva a una etapa sin abrir nada más.
function visit(h,stage){
 const {b}=h,s=b.state;
 for(let i=1;i<=stage;i++){
  const r=b.REGIONS.find(r=>b.cartographicContinent3400(r)===b.BAL02_STAGES[i]&&r.id!==b.REGIONS[0].id);
  s.regionsVisited[r.id]=true;
 }
}
// Proyectos previos, visita, objeto y recursos; deja el nodo listo para comprar.
function prepare(h,node){
 const {b}=h,s=b.state;
 const chain=n=>[...(n.req?[n.req]:[]),...(n.reqAll||[])].forEach(id=>{
  const dep=b.RESEARCH_NODES.find(x=>x.id===id);chain(dep);
  if(!s.purchases[id]){s.purchases[id]=1;if(!dep.pending)dep.effect(s);}
 });
 chain(node);
 visit(h,b.researchStageB2(node));
 // Preparación fabricada acumulativa de cada cartografía (se conserva al comprar).
 const continent=b.CONTINENT_RESEARCH3300[node.id];
 if(continent)for(const id of b.craftedRequirements3300(continent))s.craftedItems[id]=true;
 const map=b.CARTOGRAPHIC_GATES3400[continent];if(map)s.craftedItems[map]=true;
 if(node.reqItem)s.inventory[node.reqItem]=node.reqItemQty||1;
 s.money=1e7;s.knowledge=1e7;s.helpers=Math.max(s.helpers||0,1);
 for(const id of Object.keys(b.SPECIES).slice(0,5))s.discovered[id]=true;
}
const rolls=(h,fn,list)=>list.map(v=>{h.dice.v=v;const x=fn();h.dice.v=.42;return x;}).join('/');
function reward(h,type,extra){
 const {b}=h,s=b.state,keep=JSON.parse(JSON.stringify(s));
 const out=rolls(h,()=>{
  const before={...s.inventory};
  b.resolveVoyageReward({id:undefined,type,...extra()});
  return Object.entries(s.inventory).filter(([k,n])=>n>(before[k]||0)).map(([k,n])=>k+'+'+(n-(before[k]||0))).join('&');
 },[.01,.1,.2,.4,.6,.99]);
 Object.assign(s,keep);return out;
}
const classSample=(b,classes)=>Object.keys(b.SPECIES).find(id=>classes.includes(b.taxonomyInfo(id).className)&&b.SPECIES[id].rare==='Raro');
const price=(h,type)=>h.b.prospectionB2(type,{seconds:1000,rolls:2});
const contFlag=(name,flag)=>h=>{
 const s=h.b.state;s.prestige=1e6;
 for(const id of h.b.craftedRequirements3300(name)||[])s.craftedItems[id]=true;
 const map=h.b.CARTOGRAPHIC_GATES3400[name];if(map)s.craftedItems[map]=true;
 const r=h.b.REGIONS.find(r=>h.b.cartographicContinent3400(r)===name);
 return !!s.upgrades[flag]+'/'+h.b.regionRequirementsMet(r);
};
const exhibit=h=>{
 const {b}=h,s=b.state,r=b.REGIONS[0];
 for(const id of r.species)s.published[id]=true;
 s.museum.exhibits={[r.species[0]]:true};
 return +b.animalRateB1().toFixed(5);
};
const P={
 prismaticos_1:['Probabilidad manual',h=>h.b.manualSearchChance()],
 prismaticos_2:['Probabilidad manual',h=>h.b.manualSearchChance()],
 cuaderno_1:['Multiplicador de conocimiento',h=>h.b.knowledgeBonus()],
 novato:['Ayudantes',h=>h.b.state.helpers],
 capacitacion_1:['Probabilidad automática',h=>h.b.automaticSearchChance()],
 capacitacion_2:['Probabilidad automática',h=>h.b.automaticSearchChance()],
 astillero:['Astillero abierto',h=>h.b.state.upgrades.shipyard],
 sociedad_1:['Importe de subvención',h=>h.b.grantQuote()],
 sociedad_2:['Libras por canje de notas',h=>{const s=h.b.state,m=s.money,k=s.knowledge;h.b.exchangeNotes();const d=s.money-m;s.money=m;s.knowledge=k;return d;}],
 rutas_1:['Nivel de rutas',h=>h.b.state.upgrades.routeTier],
 rutas_2:['Nivel de rutas',h=>h.b.state.upgrades.routeTier],
 casco_1:['Duración de viaje de 900 s',h=>h.b.voyageDuration(900)],
 flota_1:['Expediciones simultáneas base',h=>h.b.maxVoyages()],
 gabinete_1:['Muestras de especies',h=>h.b.state.upgrades.specimenDrops],
 asia_1:['Acceso a Asia (indicador/región)',contFlag('Asia','asiaUnlocked')],
 africa_1:['Acceso a África',contFlag('África','africaUnlocked')],
 nuevo_mundo_1:['Navegación atlántica',h=>h.b.state.upgrades.newWorldUnlocked],
 norteamerica_1:['Acceso a Norteamérica',contFlag('Norteamérica','northAmericaUnlocked')],
 sudamerica_1:['Acceso a Sudamérica',contFlag('Sudamérica','southAmericaUnlocked')],
 oceania_1:['Acceso a Oceanía',contFlag('Oceanía','oceaniaUnlocked')],
 polos_1:['Acceso polar',contFlag('Polos','polarUnlocked')],
 mares_superficiales_1:['Mares superficiales',h=>h.b.state.upgrades.surfaceSeasUnlocked],
 exploracion_profunda_1:['Océanos profundos',h=>h.b.state.upgrades.deepUnlocked],
 exploracion_abisal_1:['Fosas abisales',h=>h.b.state.upgrades.abyssalUnlocked],
 paleontologia_1:['Botín de viaje con seis tiradas',h=>reward(h,'coast',()=>({}))],
 paleontologia_2:['Botín de viaje con seis tiradas',h=>reward(h,'coast',()=>({}))],
 paleontologia_3:['Botín de viaje con seis tiradas',h=>reward(h,'coast',()=>({}))],
 economia_museo_1:['Ingreso animal £/min',exhibit],
 excavaciones_1:['Excavaciones base simultáneas',h=>h.b.maxExcavations()],
 preparacion_fosiles_1:['Preparación de huellas y garras',h=>h.b.state.upgrades.specimenPrep],
 relictos_1:['Prospecciones documentales base',h=>h.b.maxRelictSurveys()],
 relictos_2:['Indicios en Campo',h=>h.b.state.upgrades.relictFieldTier],
 etologia_1:['Nivel de etología',h=>h.b.state.upgrades.ethology],
 etologia_2:['Nivel de etología',h=>h.b.state.upgrades.ethology],
 grupos_auto_1:['Especies por búsqueda automática',h=>rolls(h,()=>h.b.researchEncounterTargets('auto'),[0,.05,.3])],
 censo_auto_1:['Censo automático',h=>h.b.researchCensusCount('auto')],
 n_metodo_1:['£ de etapa II/III',h=>[1,2].map(i=>h.b.stageRequirements('lobo_gris',i).money).join('/')],
 n_conducta_1:['Alimentación observada con tirada 0,13',h=>{const s=h.b.state,keep=JSON.parse(JSON.stringify(s));h.dice.v=.13;h.b.encounter('manual',T,true);h.dice.v=.42;const n=Object.values(s.feedObs).reduce((a,x)=>a+x,0);Object.assign(s,keep);return n;}],
 n_turnos_1:['Probabilidad manual de noche',h=>{const s=h.b.state,t=s.time;s.time='noche';const v=h.b.manualSearchChance();s.time=t;return v;}],
 n_caravana_1:['£ de rutas de 4 y 8 h',h=>h.b.TRADE_ROUTES.filter(r=>r.hours<=8).map(r=>r.cost).join('/')],
 n_herbario_1:['Botín de los Alpes',h=>reward(h,'alps',()=>h.b.voyageBonusB2('alps'))],
 n_isla_1:['Botín del Pacífico',h=>reward(h,'pacific_survey',()=>h.b.voyageBonusB2('pacific_survey'))],
 n_ocean_1:['Botín del Índico',h=>reward(h,'indian_ocean_survey',()=>h.b.voyageBonusB2('indian_ocean_survey'))],
 n_exp_oc:['£ a Nueva Zelanda',h=>h.b.VOYAGES.find(v=>v.id==='nz_survey').cost],
 n_polo_equip:['Segundos polar/antártica',h=>['polar_survey','antarctic_survey'].map(id=>h.b.VOYAGES.find(v=>v.id===id).seconds).join('/')],
 n_hielo_1:['£ polar/antártica',h=>['polar_survey','antarctic_survey'].map(id=>h.b.VOYAGES.find(v=>v.id===id).cost).join('/')],
 n_dragado_1:['Segundos de sondeo profundo',h=>h.b.deepSecondsB2(h.b.DEEP_METHODS3330.muestreo,'ninguna')],
 n_hadal_1:['Pergaminos al liquidar un sondeo abisal',h=>h.b.state.purchases.n_hadal_1?1:0],
 n_museo_1:['Ingreso animal £/min',exhibit],
 n_series_1:['Individuos del estudio poblacional',h=>{const s=h.b.state,id=Object.keys(h.b.SPECIES)[0],was=s.published[id];s.published[id]=true;const need=h.b.populationB8(id).base;s.published[id]=was;delete s.bal02.museo.poblacion.inicio[id];return need;}],
 n_paleo_cons:['Fragmentos del hueso largo',h=>h.b.MUSEUM_FOSSIL_RECIPES.find(r=>r.id==='bone_long').requires.fossil_fragment],
 n_montaje_na:['Fragmentos de preparaciones grandes',h=>['hard_bone','fossil_plate','fossil_sail'].map(id=>h.b.MUSEUM_FOSSIL_RECIPES.find(r=>r.id===id).requires.fossil_fragment).join('/')],
 n_prosp_1:['Tiradas regional/geológica',h=>['regional','geologica'].map(t=>price(h,t).rolls).join('/')],
 n_prosp_2:['Segundos geológica/especializada',h=>['geologica','especializada'].map(t=>price(h,t).seconds).join('/')],
 n_prosp_3:['Tiradas especializada',h=>price(h,'especializada').rolls],
 n_taller_1:['Materiales del Equipo de sondeo',h=>Object.values(h.b.RECIPES.sounding_kit.requires).reduce((a,x)=>a+x,0)],
 n_registro:['Prestigio',h=>h.b.state.prestige],
};
for(let i=1;i<=6;i++)P['metodo_'+i]=['Intervalo automático (s)',h=>h.b.autoInterval()];
for(let i=0;i<4;i++)P['n_auxiliar_'+i]=['Tope de ayudantes',h=>h.b.helperCapB2()];
for(const i of [1,10,100,1000])P['fondos_x'+i]=['Conocimiento por aporte ×'+i,h=>{const s=h.b.state,m=s.money,k=s.knowledge;h.b.spendMoneyForKnowledge(i);const d=s.knowledge-k;s.money=m;s.knowledge=k;return d;}];
for(let i=1;i<=3;i++)P['grupos_'+i]=['Especies por búsqueda manual',h=>rolls(h,()=>h.b.researchEncounterTargets('manual'),[0,.15,.22,.27,.9])];
for(let i=1;i<=2;i++)P['censo_campo_'+i]=['Censo manual',h=>h.b.researchCensusCount('manual')];
for(const [key,classes] of [['masto',['Mammalia']],['ornito',['Aves']],['herpeto',['Reptilia','Amphibia']],['ictio',['Actinopterygii','Chondrichthyes']]])
 for(let i=1;i<=2;i++)P[key+'_'+i]=['Peso de especie rara',h=>+h.b.researchRarityWeight(classSample(h.b,classes)).toFixed(4)];
for(const [id,mode] of Object.entries({d4_campanas:'mod_intermedia',d4_largo:'mod_largo',d4_gran:'mod_gran',n_logistica_1:'mod_extendida'}))P[id]=['Habilita campaña',h=>!h.x.AtlasB4.quote(mode,Object.keys(h.x.TABLE_B4[mode].obj)[0]).missing.includes(h.b.RESEARCH_NODES.find(n=>n.id===id).name)];
for(const [i,key] of ['as','af',null,'sa','oc','po'].entries())if(key)P['n_cart_'+key]=['Tirada dirigida',h=>Object.keys(h.x.chartB4(null,1,()=>.36)).length];
for(const [id,r] of Object.entries(play().g.RECIPES).filter(([,r])=>r.node)){
 P[r.node]=['Habilita la fabricación de '+id,h=>{
  for(const [key,n] of Object.entries(r.requires))h.g.state.inventory[key]=n;
  return h.g.canCraft(id);
 }];
}
function run(id){
 const h=play(),b=h.b,s=b.state,node=b.RESEARCH_NODES.find(n=>n.id===id);
 const result={id,name:node.name,branch:node.branch,stage:b.researchStageB2(node),money:node.money,knowledge:node.knowledge,
  deps:[...new Set([...(node.req?[node.req]:[]),...(node.reqAll||[])])],item:node.reqItem||'',pending:node.pending||''};
 prepare(h,node);
 const snapshot=()=>JSON.stringify([s.money,s.knowledge,s.purchases,s.inventory,s.upgrades,s.helpers,s.prestige]);
 if(node.pending){
  const before=snapshot();b.buyNode(id);
  result.rejected=snapshot()===before;return {h,result};
 }
 // Rechazo por recursos, sin cargo ni efecto.
 let rejected=true;
 if(node.money||node.knowledge){
  s.money=Math.max(0,node.money-1);s.knowledge=node.money?1e7:node.knowledge-1;
  const before=snapshot();b.buyNode(id);rejected=snapshot()===before;
  s.money=1e7;s.knowledge=1e7;
 }
 if(result.stage){
  const seen=s.regionsVisited,where=s.currentRegion;s.regionsVisited={};
  const before=snapshot();b.buyNode(id);rejected&&=snapshot()===before;s.regionsVisited=seen;s.currentRegion=where;
 }
 result.rejected=rejected;
 const [label,probe]=P[id];
 result.effect=label;result.before=probe(h);
 const m=s.money,k=s.knowledge;
 b.buyNode(id);
 result.bought=(s.purchases[id]||0)===1;
 result.paid=Math.abs(m-s.money-node.money)<1e-6&&Math.abs(k-s.knowledge-node.knowledge)<1e-6;
 result.after=probe(h);
 return {h,result};
}
module.exports={play,visit,prepare,run,probes:P,T};
