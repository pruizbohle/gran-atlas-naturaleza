'use strict';
// Extend the E.5 session controller in memory, preserving its action costs and priorities.
const fs=require('fs'),assert=require('assert/strict'),z=require('zlib'),cfg=require('../docs/bal01e10/config.json');
const [id,num,horizon,profile,dir,resume]=process.argv.slice(2),seed=+num;
const ctrl=id===cfg.variants[0],paleo=id===cfg.variants[1];
assert(cfg.variants.includes(id)&&cfg.profiles[profile].includes(seed));
for(const [file,hash] of Object.entries(cfg.inputs))assert.equal(require('crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex'),hash);
const start=Date.now(),name=dir+'/'+[id,profile,seed].join('-');
const prev=resume?JSON.parse(z.gunzipSync(fs.readFileSync(resume))):null;
if(prev)assert((prev.id===id||id===cfg.variants[2]&&prev.id===cfg.variants[1]&&!prev.marks.Norteamérica)&&prev.seed===seed&&prev.profile===profile&&prev.day<+horizon);
const n=o=>Object.values(o||{}).filter(Boolean).length;
const stats=prev?.stats||{hours:{},visits:{},orders:{},blocks:{},streak:{},maxK:{},absences:{},gear:0,actions:0,manual:0,negative:0,paid:0,decisions:0};
const write=(path,bytes)=>{fs.writeFileSync(path+'.partial',bytes);fs.renameSync(path+'.partial',path)};
function init(base){
 let h;
 if(ctrl){
  let rng=prev?.save.rng??seed;
  const app=fs.readFileSync('www/js/app.js','utf8').replace(/\n\}\)\(\);\s*$/,()=> '\nwindow.audit=('+require('./e5-model.cjs').ledger+')(state);window.cont=cartographicContinent3400;\n})();');
  const cache=require('./e4-cache.cjs')('BASE');
  const preludeTransform=(name,s)=>cache.preludeTransform(name,s).replace('function occurrencesAround(now){','const years=new Map();function occurrencesAround(now){const y=new Date(now).getFullYear();if(!years.has(y))years.set(y,annual(now));return years.get(y).slice()}function annual(now){');
  h=require('../tests/helpers/mec01-game.cjs').make({full:true,headless:true,app:cache.transform(app),preludeTransform,now:prev?.save.time??base,rng:()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296),store:prev?{gran_atlas_v05:JSON.stringify(prev.save.game)}:undefined});
  h.getSeed=()=>rng;
  const g=h.g,continent=h.window.cont,geo=require('./e4-map.cjs')(g.state,g.CARTOGRAPHY3400,g.REGIONS.map(r=>({id:r.id,continent:continent(r)})),require('../docs/bal01e4/etapas.json'));
  h.window.e4={geo,continent};h.window.e4Stage=geo.stage;
 }else{
  h=require('./e9-museum.cjs').game(seed,prev?.save);
  // Reconcile the cabinet registry once per tick, not after every grant in the same batch.
  const sync=h.e9.sync,tick=h.e6.tick;let batch=false;
  h.e9.sync=()=>{if(!batch)sync()};
  h.e6.tick=()=>{batch=true;try{tick()}finally{batch=false}sync()};
 }
 if(prev){const a=h.window.audit;Object.assign(a.totals,prev.ledger);Object.assign(a.opening,prev.opening);for(const k of ['money','knowledge','prestige'])assert.equal(h.g.state[k],prev.save.game[k],k)}
 return h;
}
function sessionEnd(h,day,marks,ops){
 const {g,x}=h,s=g.state,m=s.museum;
 assert(Object.values(s.inventory).every(x=>x>=0)&&s.money>=-1e-6&&s.knowledge>=0,'saldo');
 for(const [key,ok] of Object.entries({book:n(s.published),rank:x.AtlasMEC04.rank(s)>1,exit:n(s.regionsVisited)>1,gear:n(s.equipment),four:n(s.equipment)>=4,firstV:h.e9&&Object.values(h.e9.levels()).includes(5),allV:h.e9&&Object.values(h.e9.levels()).filter(x=>x===5).length===30}))if(ok)marks[key]??=day;
 for(const k of ops){stats.orders[k.split(':')[0]]=(stats.orders[k.split(':')[0]]||0)+1}
 stats.actions+=ops.filter(x=>x!=='consulta').length;
 stats.gear+=ops.filter(x=>x.startsWith('equipar:')).length;
 const b={};
 for(const r of g.RESEARCH_NODES){
  if(s.purchases[r.id])continue;
  const reason=g.canBuy(r)?'disponible':!ctrl&&(h.window.e4Stage()<r.e4Stage||r.reqAll.some(k=>!s.purchases[k]))?'etapa/dependencia':s.money<r.money?'£':s.knowledge<r.knowledge?'K':'rango/material/otro';
  b[reason]=(b[reason]||0)+1;
  if(reason==='K'&&(!r.reqItem||s.inventory[r.reqItem]>=(r.reqItemQty||1))){stats.streak[r.id]??=day;stats.maxK[r.id]=Math.max(stats.maxK[r.id]||0,day-stats.streak[r.id]+1)}else delete stats.streak[r.id];
 }
 stats.blocks=b;
}
function cut(h,v,ctx){
 const s=h.g.state,m=s.museum,l=h.e6?.l;
 const save=h.e6?h.e6.exportData():{game:s,time:h.now,rng:h.getSeed()};
 const jobs={},hours={},queued={},returns={};
 for(const j of Object.values(l?.records||{})){
  const f=j.facility;
  assert(j.transitions.filter(x=>x[0]==='liquidada').length<=1);
  if(j.start)hours[f]=(hours[f]||0)+(Math.min(h.now,j.end)-j.start)/36e5;
  if(j.start>j.at||j.reserved)queued[f]=(queued[f]||0)+1;
  if(j.receipt){jobs[j.mode]=(jobs[j.mode]||0)+1;const r=returns[j.mode]??={money:0,K:0};r.money+=j.receipt.money||0;r.K+=j.receipt.knowledge||0}
 }
 const pieces=require('../docs/bal01e9/piezas.json'),owned=pieces.map(x=>s.inventory[x.id]||0),lv=Object.values(h.e9?.levels()||{});
 const snapshot={...v,id,profile,seed,elapsed:(Date.now()-start)/1000,session:ctx.session,stats,jobs,hours,queued,returns,stock:s.inventory,parts:h.e9?.parts(),I:lv.length,III:lv.filter(x=>x>=3).length,V:lv.filter(x=>x===5).length,replicas:Object.values(m.e9?.replicas||{}).reduce((a,b)=>a+b,0),paleoBooks:n(m.e9?.books),pieces:pieces.filter(r=>h.x.AtlasMEC01.discovered(s,r.id)).length,owned:owned.filter(Boolean).length,shown:Object.values(m.cabinets).flat().length,duplicates:owned.reduce((a,b)=>a+Math.max(0,b-1),0),seals:Object.keys(m.e9?.paid||{}).filter(k=>k.startsWith('sello/')).length,legendary:n(s.legendaryFound),relics:n(m.relicts),leads:Object.values(m.relictLeads).reduce((a,b)=>a+b,0),purchases:Object.keys(s.purchases),exposure:ctx.exposure};
 const path=name+'-'+v.day;
 const bytes=z.gzipSync(JSON.stringify({id,seed,profile,day:v.day,stats,save,ledger:v.ledger,opening:h.window.audit.opening,...ctx}),{level:3});
 assert.equal(JSON.parse(z.gunzipSync(bytes)).save.rng,save.rng);
 write(path+'.gz',bytes);write(path+'.json',JSON.stringify(snapshot)+'\n');
}
let src=fs.readFileSync('scripts/e5-run.cjs','utf8');
const replace=(a,b)=>{assert(src.includes(a),String(a));src=src.replace(a,()=>b)};
replace('const clock=random(seed^0x97ed011)','let phase=prev?.phase??(seed^0x97ed011);const clock=()=>((phase=(Math.imul(phase,1664525)+1013904223)>>>0)/4294967296)');
replace('()=>variant?variant.game(base):game(id,seed,base)','()=>init(base)');
replace('const {options,exposure}=policy(h,mode);','const {options,exposure}=policy(h,mode);if(prev)Object.assign(exposure,prev.exposure)');
replace('marks={...variant?.marks}','marks={...prev?.marks}');
replace('let day=0,session=0','let day=0,session=prev?.session||0');
replace('function advance(at){',`function advance(at){
 if(h.e6)for(const [f,on] of Object.entries({Astillero:s.upgrades.shipyard,Caravana:e.geo.stage()>=2,Prospecciones:e.geo.stage()>=3,Excavaciones:e.geo.stage()>=4}))if(on)stats.hours[f]=(stats.hours[f]||0)+h.e6.slots(f)*(at-h.now)/36e5;
 if(at-h.now>3600000){const cap=ctrl?8:require('./e6-queue.cjs').hours(s);stats.absences[cap]=(stats.absences[cap]||0)+Math.min(cap,(at-h.now)/36e5)}
 `);
replace('}else g.tick();','}else {do{g.tick()}while(s.autoPending.length)}');
replace("if(h.build&&e.geo.stage()>=4)require('./e7-plan.cjs').session(h,act,marks,day);","if(!ctrl&&e.geo.stage()>=4)require('./e10-session.cjs')(h,act,marks,day,session,paleo);");
replace(" const ok=key==='campo'", " const ok=(key.startsWith('muestra:')||key.startsWith('vitrina:')||/^X[1-8]$/.test(key)?!!outcome||key.startsWith('vitrina:')&&h.e9.status(key.slice(8)).exhibited:false)||key==='campo'");
replace('audit.action=key;fn();','audit.action=key;const outcome=fn();');
replace('else if(e.geo.stage()>=4)','else if(ctrl&&e.geo.stage()>=4)');
replace("if(stage>=4&&session%4===0)","if(paleo&&stage>=4&&session%4===0)");
replace('for(day=(variant?.day||0)+1','for(day=(prev?.day||0)+1');
replace('if(variant)(h.window.b.windows','if(!ctrl)(h.window.b.windows');
replace('sessions.push({day,session,limit,chosen,ops});',`sessionEnd(h,day,marks,ops);stats.decisions+=chosen;sessions.push({day,session,limit,chosen,ops});`);
replace('const ok=(', 'if(key==="campo")stats.manual++;const ok=(');
replace('if(h.e6&&day===days)fs.writeFileSync', 'cut(h,v,{session,phase,marks,exposure,sessions});sessions.length=0;continue; if(h.e6&&day===days)fs.writeFileSync');
replace('[1,3,7,10,14,21,30,40,45,60,90]','[...cfg.cuts,45]');
const pol=fs.readFileSync('scripts/e5-policy.cjs','utf8').replace('stage>=n.e4Stage&&n.reqAll.every','stage>=(n.e4Stage||0)&&(n.reqAll||[]).every').replace('"n_equip_1"','"n_equip_1","n_equip_2","n_equip_3","n_equip_4","n_montaje_na","paleontologia_3"').replace("const desired=[","const desired=[...require('./e8-gear.cjs').tops.map(x=>x.id),");
const P={};new Function('require','module',pol)(require,P);
const custom=k=>k==='./e5-policy.cjs'?P.exports:require(k);
new Function('require','init','prev','stats','paleo','ctrl','cut','cfg','sessionEnd',src)(custom,init,prev,stats,paleo,ctrl,cut,cfg,sessionEnd);
