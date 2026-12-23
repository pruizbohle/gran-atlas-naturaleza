'use strict';
// BAL-02 B6 · Contrasta el bloque 5 de E.10 (120 registros) con el motor y escribe las matrices del informe.
// Las referencias se leen del commit bb658853 (docs/bal01e10 y bal01e9) y de bal01e8 (AT26).
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const {make}=require('../tests/helpers/mec01-game.cjs');
const ref=p=>JSON.parse(execFileSync('git',['show','bb658853:'+p],{maxBuffer:64e6}));
const h=make({full:true,headless:true}),x=h.window.__mec01,plain=o=>JSON.parse(JSON.stringify(o));
const rows=ref('docs/bal01e10/parametros.json').filter(r=>r.bloque===5);
const same=(a,b,id)=>assert.deepEqual(plain(a),plain(b),id);
const csv=(name,data)=>fs.writeFileSync('docs/bal02/'+name,data.map(r=>r.map(v=>{const s=typeof v==='object'?JSON.stringify(v):String(v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}).join(',')).join('\n')+'\n');
const key={diente:'tooth',huella:'track',garra:'claw','cráneo':'skull','hallazgo particular':'part'};
const out=[['id','anterior','recomendado','comprobacion']];
for(const r of rows){
 const [a,b,c]=r.id.split('/');let how='revisado en código (app.js: hallazgos previos a Norteamérica)';
 if(x.PALEO_SITES_B6[a]){
  const site=x.MUSEUM_DIG_SITES.find(d=>d.id===a);
  same(b==='fragmento'?site.fragments:x.PALEO_SITES_B6[a][key[b]],r.recomendado,r.id);how='igual en el motor (script)';
 }else if(a==='orientación'){
  const o=x.PALEO_ORIENT_B6[b],e=r.recomendado;
  same([o.cost,o.dur,o.frag,o.tooth,o.track,o.claw,o.skull,o.part],[e.coste,e.dur,e.frag,e.diente,e.huella,e.garra,e.craneo,e.part],r.id);
  same(o.req.join(' + ')||'—',e.inv,r.id);how='igual en el motor (script)';
 }else if(/_mount$/.test(r.id)){
  r.recomendado.forEach((need,i)=>same(x.sampleTargetB6(r.id,i+1),Object.fromEntries(Object.entries(need).filter(([,n])=>n>0)),r.id+' '+(i+1)));how='cinco niveles iguales en el motor (script)';
 }else if(r.id==='Hitos globales'){how='G01–G07 cubiertos por tests/bal02-b6.test.cjs';}
 else assert.equal(a,'previo',r.id);
 out.push([r.id,r.anterior,r.recomendado,how]);
}
assert.equal(out.length,121);csv('B6-parametros.csv',out);
const sites=[['yacimiento','nombre','continente','periodo','especialidad','orientacion','investigacion','libras','conocimiento','segundos','frag_min','frag_max','factor_frag','diente','huella','garra','craneo','pieza','prob_pieza']];
for(const d of x.MUSEUM_DIG_SITES)for(const o of Object.values(x.PALEO_ORIENT_B6)){
 const q=x.excavationQuoteB6(d.id,o.id),p=x.PALEO_SITES_B6[d.id],n=v=>Number(v.toFixed(4));
 sites.push([d.id,d.name,d.continent,p.period,p.speciality,o.name,o.req.join(' + '),q.money,q.knowledge,q.seconds,...d.fragments,q.odds.frag,n(q.odds.tooth),n(q.odds.track),n(q.odds.claw),n(q.odds.skull),q.odds.item,n(q.odds.part)]);
}
csv('B6-yacimientos-orientaciones.csv',sites);
const mounts=Object.keys(x.PALEO_DEV_B6.levels),keys=x.PALEO_DEV_B6.keys;
csv('B6-recetas-niveles.csv',[['montaje','nivel',...keys],...mounts.flatMap(id=>[1,2,3,4,5].map(l=>[id,l,...keys.map(k=>x.sampleTargetB6(id,l)[k]||0)]))]);
const reps=ref('docs/bal01e9/replicas.json'),replicas=[['montaje','replica','nivel','etapa','huellas','garras','libras']];
for(const r of reps){
 const row=x.PALEO_DEV_B6.replicas[r.id][r.n-1];
 same(row,[r.tracks,r.claws,r.money],r.id+' '+r.n);assert.deepEqual([r.level,r.stage,r.teeth],[r.n===1?3:5,r.n===1?4:5,0]);
 replicas.push([r.id,r.n,r.level,r.stage,...row]);
}
assert.equal(replicas.length,61);csv('B6-replicas.csv',replicas);
const at26=ref('docs/bal01e8/AT26.json').filter(r=>r.curve==='progresiva');assert.equal(at26.length,8);
csv('B6-AT26.csv',[['montaje','nivel','cresta_retirada','huesos_huecos','fragmentos','dientes','en_tabla_E10_cresta','en_tabla_E10_hueco'],...at26.map(r=>{const t=x.sampleTargetB6(r.id,r.level);return [r.id,r.level,r.removed,r.hollow,r.fragmentDelta,r.toothDelta,t.fossil_cranial_crest,t.fossil_hollow_bone];})]);
console.log('Matrices B6 correctas: 120 parámetros, 60 combinaciones de excavación, 150 estados, 60 réplicas, 8 AT26.');
