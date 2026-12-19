'use strict';
const fs=require('fs'),assert=require('node:assert/strict');
const {make}=require('../tests/helpers/mec01-game.cjs');
const configurations={P1:{},P2:{},P3:{},DOS:{},COSTE:{economy:true}};
const {install,awards,editions}=require('./e5-prestige.cjs');
for(const prize of Object.keys(awards))configurations[prize]={prize,editions:true};
configurations.DIVERSO={prize:'P-DIVERSIFICADO'};
configurations.EDICIONES={prize:'E4',editions:true};
configurations.FINAL={prize:'P-DIVERSIFICADO',editions:true,economy:true};
const {rates,fossilAudit}=require('./e5-fossils.cjs');
configurations.FINAL.fossils='diferenciada';
function ledger(s){
 const opening={},totals={},records=[];
 const log={session:0,action:'inicio',opening,totals,records,source:null};
 for(const key of ['money','knowledge','prestige']){
  let balance=opening[key]=s[key];
  Object.defineProperty(s,key,{configurable:true,enumerable:true,get(){return balance},set(next){
   const diff=next-balance;
   balance=next;
   if(!diff)return;
   const source=log.source||log.action.split(':')[0];
   const k=key+'|'+(diff>0?'entrada':'salida')+'|'+source;
   totals[k]=(totals[k]||0)+Math.abs(diff);
   const last=records.at(-1);
   if(last&&last[0]===log.session&&last[1]===log.action&&last[2]===k&&last[3]===diff)last[4]++;
   else records.push([log.session,log.action,k,diff,1]);
  }});
 }
 return log;
}
function game(id,seed,base,store,extension){
 const cfg=configurations[id];assert.ok(cfg,id);
 const model=require('./e4-cache.cjs')(cfg.prize?'P0':'GEO-INTEGRAL');
 const preludeTransform=(name,source)=>model.preludeTransform(name,source).replace('function occurrencesAround(now){','const byYear=new Map();function occurrencesAround(now){const y=new Date(now).getFullYear();if(!byYear.has(y))byYear.set(y,calculate(now));return byYear.get(y).slice()} function calculate(now){');
 let app=model.transform(fs.readFileSync('www/js/app.js','utf8'));
 function replace(from,to){assert.equal(app.split(from).length,2,from);app=app.replace(from,()=>to)}
 replace('function tradeTransaction3300(change){',`function tradeTransaction3300(change){
  const a=window.audit,checkpoint=a&&[a.records.length,a.records.at(-1)?.[4],{...a.totals}];`);
 replace('for(const key of Object.keys(state))delete state[key];Object.assign(state,before);',`for(const key of Object.keys(state))if(!a||!(key in a.opening))delete state[key];Object.assign(state,before);
 if(a){a.records.length=checkpoint[0];if(a.records.length)a.records.at(-1)[4]=checkpoint[1];for(const k in a.totals)delete a.totals[k];Object.assign(a.totals,checkpoint[2]);}`);
 replace('state.money+=n;globalThis.AtlasMEC01','if(window.audit)window.audit.source=source;state.money+=n;if(window.audit)window.audit.source=null;globalThis.AtlasMEC01');
 for(const [instruction,source] of [
  ['state.knowledge+=notes;','expediciones'],['state.knowledge+=extraK;','expediciones extra'],
  ['state.knowledge+=reward.knowledge;','ascenso'],['state.knowledge+=rw.knowledge||0;','registros'],
  ['state.prestige+=rw.prestige;','registros'],['state.prestige+=paid[key];','mapa'],
  ['state.knowledge+=m.knowledge;}','comercio']
 ]){
  if(!app.includes(instruction))continue;
  const tail=instruction.endsWith('}')?'}':'';
  replace(instruction,"{if(window.audit)window.audit.source='"+source+"';"+instruction.slice(0,instruction.length-tail.length)+"if(window.audit)window.audit.source=null;}"+tail);
 }
 if(cfg.economy){
  replace("earnMoney(museumRate()*(elapsed/1000),'museo')","earnMoney(museumRate()*(elapsed/60000),'museo')");
 }
 const extra=cfg.economy?`for(const [id,money,knowledge] of [['flota_1',500,900],['metodo_3',650,2400],['economia_museo_1',420,1200]]){
  Object.assign(RESEARCH_NODES.find(n=>n.id===id),{money,knowledge});
 }`:'';
 const fossilPlugin=cfg.fossils?'('+fossilAudit+')('+[rates,cfg.fossils,seed].map(x=>JSON.stringify(x)).join(',')+');':'';
 const plugin=cfg.prize?'('+install+')('+[cfg,awards,editions].map(x=>JSON.stringify(x)).join(',')+');':'';
 app=app.replace(/\n\}\)\(\);\s*$/,()=> '\n'+extra+'\nwindow.audit=('+ledger+')(state);'+plugin+fossilPlugin+'\n})();');
 if(extension)app=extension(app);
 const instance=make({full:true,headless:true,now:base,rng:()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),preludeTransform,app,store});
 instance.getSeed=()=>seed;instance.setSeed=n=>{seed=n};return instance;
}
function reconcile(s,log){
 for(const [k,n] of Object.entries(log.opening)){
  let expected=n;
  for(const [key,sum] of Object.entries(log.totals))if(key.startsWith(k+'|'))expected+=key.includes('|entrada|')?sum:-sum;
  assert.ok(Math.abs(expected-s[k])<.0001,k+' '+expected+' '+s[k]);
 }
}
module.exports={game,reconcile,configurations,ledger};
