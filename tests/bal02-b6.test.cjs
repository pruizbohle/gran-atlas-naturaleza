'use strict';
// BAL-02 B6 · integración paleontológica.
const test=require('node:test'),assert=require('node:assert/strict');
const {make}=require('./helpers/mec01-game.cjs');
const visitAll=require('./helpers/bal02-visit.cjs');
const clone=x=>JSON.parse(JSON.stringify(x));
const NOW=Date.parse('2027-03-01T12:00:00Z');
function game(opts={}){
 const h=make({full:true,headless:true,rng:()=>0.999,now:NOW,...opts});
 return {h,g:h.g,window:h.window,store:h.store,x:h.window.__mec01,s:h.g.state};
}
function ready(skip){
 const h=game();visitAll(h,skip);const s=h.s;
 s.money=s.knowledge=1e7;for(const site of h.x.MUSEUM_DIG_SITES){s.regionUnlocked[site.region]=true;if(site.reqResearch)s.purchases[site.reqResearch]=true;}
 h.x.syncPrestigeB1();
 return h;
}
const mounts=h=>Object.keys(h.x.PALEO_DEV_B6.levels);
const stock=(h,n=100000)=>{for(const k of h.x.PALEO_DEV_B6.keys)h.s.inventory[k]=n;h.s.inventory.fossil_track=n;h.s.inventory.fossil_claw=n;};

test('10 yacimientos y 6 orientaciones: un único cálculo de precio, duración y probabilidades',()=>{
 const h=ready(),{x}=h;
 assert.equal(x.MUSEUM_DIG_SITES.length,10);assert.equal(Object.keys(x.PALEO_SITES_B6).length,10);
 assert.equal(Object.keys(x.PALEO_ORIENT_B6).length,6);
 const q=x.excavationQuoteB6('british_cliffs','denticion');
 assert.equal(q.money,72);assert.equal(q.knowledge,20);assert.equal(q.seconds,234);
 assert.equal(q.odds.frag,.6);assert.equal(q.odds.tooth,.2554);assert.equal(q.odds.part,.015);assert.equal(q.odds.item,'fossil_bony_fin');
 assert.equal(x.excavationQuoteB6('canadian_rocks','craneal').odds.skull,.07);
 assert.equal(x.excavationQuoteB6('british_cliffs','componentes').odds.part.toFixed(3),'0.045');
 assert.equal(x.excavationQuoteB6('x'),null);assert.equal(x.excavationQuoteB6('british_cliffs','x'),null);
});
test('excavar exige Norteamérica y la investigación de cada orientación',()=>{
 const h=ready(['Norteamérica','Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales']),{x}=h;
 assert(x.excavationMissingB6('british_cliffs').includes('Visitar Norteamérica'));
 assert.equal(h.g.startExcavation('british_cliffs',NOW),false);
 visitAll(h);
 for(const [id,o] of Object.entries(x.PALEO_ORIENT_B6)){
  if(!o.req.length)continue;
  for(const r of o.req)delete h.s.purchases[r];
  assert.equal(x.canStartExcavation('british_cliffs',{orientation:id}),false,id);
  for(const r of o.req)h.s.purchases[r]=true;
  assert.equal(x.canStartExcavation('british_cliffs',{orientation:id}),true,id);
 }
});
test('precio mostrado = cobrado = devuelto; instantánea persistida y liquidación única',()=>{
 const h=ready(),{x,s}=h;s.purchases.paleontologia_2=true;
 const q=x.excavationQuoteB6('british_cliffs','denticion'),money=s.money,k=s.knowledge;
 assert(h.g.startExcavation('british_cliffs',NOW,{orientation:'denticion'}));
 assert.equal(money-s.money,q.money);assert.equal(k-s.knowledge,q.knowledge);
 const job=s.museum.excavations[0];
 assert.equal(job.b6.orientation,'denticion');assert.deepEqual(clone(job.b6.odds),clone(q.odds));
 assert.equal(job.endAt-NOW,q.seconds*1000);assert.deepEqual(clone(job.b4.cost.money),q.money);
 // Comprar mejoras después de reservar no altera la instantánea.
 s.upgrades.specimenPrep=1;assert.equal(job.b6.odds.track,q.odds.track);
 h.g.persist({verify:true});
 const results=[0,1].map(()=>{
  const r=game({store:{...h.store},now:NOW+q.seconds*1000+1000});
  r.x.drainB4(NOW+q.seconds*1000+1000);
  assert.equal(r.s.museum.excavations.length,0);
  const again=clone(r.s.inventory);r.x.drainB4(NOW+q.seconds*1000+2000);assert.deepEqual(clone(r.s.inventory),again);
  return clone(r.s.museum.excavationHistory.at(-1));
 });
 assert.deepEqual(results[0].rewards,results[1].rewards);assert.equal(results[0].orientation,'denticion');
});
test('excavación anterior a B6 conserva su perfil histórico',()=>{
 const h=ready(),{x,s}=h;
 s.museum.excavations.push({id:++s.museum.excavationSeq,site:'british_cliffs',endAt:NOW});
 assert(x.collectExcavation(s.museum.excavationSeq,NOW+1,()=>0.02));
 const r=clone(s.museum.excavationHistory.at(-1).rewards);
 assert.equal(r.fossil_bony_fin,undefined);assert.equal(r.fossil_tooth,1);
});
test('hallazgos ocasionales previos a Norteamérica usan las tasas E.10',()=>{
 let u=.999;const h=game({rng:()=>u});
 const seen=v=>{u=v;const before=h.s.inventory.fossil_fragment||0;h.x.maybeMuseumFieldDiscovery('manual');return (h.s.inventory.fossil_fragment||0)-before;};
 assert.equal(seen(.0005),0,'sobre 0,032 %');assert.equal(seen(.0002),1);
 visitAll(h);assert.equal(seen(.0005),1,'tras Norteamérica, tasa del motor 0,8 %');
});
test('componentes: toda pieza de receta tiene fuente y el nivel I coincide con el montaje histórico',()=>{
 const h=game(),{x}=h,recipes=new Map(h.g.MUSEUM_FOSSIL_RECIPES.map(r=>[r.id,r]));
 assert.equal(mounts(h).length,30);
 for(const id of mounts(h))assert.deepEqual(clone(x.sampleTargetB6(id,1)),clone(recipes.get(id).requires),id);
 const raw=new Set(['fossil_fragment','fossil_tooth','fossil_track','fossil_claw','fossil_skull','river_pebble']);
 for(const k of x.PALEO_DEV_B6.keys)assert(raw.has(k)||recipes.has(k),k);
 for(const k of x.PALEO_DEV_B6.keys)if(recipes.has(k))for(const m of Object.keys(recipes.get(k).requires))assert(raw.has(m),k+':'+m);
});
test('30 reconstrucciones × 5 niveles: acumulado, sin negativos, sin saltos ni nivel VI',()=>{
 const h=ready(),{x,s}=h;stock(h);let states=0;
 for(const id of mounts(h)){
  assert.equal(x.upgradeSampleB6(id,2),false);
  assert(x.craftMuseumFossil(id));assert.equal(x.sampleLevelB6(id),1);states++;
  for(let level=2;level<=5;level++){
   const q=x.sampleQuoteB6(id),before={...s.inventory};
   assert.equal(x.upgradeSampleB6(id,level+1),false);
   assert(x.upgradeSampleB6(id,level),id+level);
   assert.equal(x.upgradeSampleB6(id,level),false,'doble pulsación');
   for(const k of x.PALEO_DEV_B6.keys){
    const spent=before[k]-s.inventory[k];
    assert.equal(spent,(x.sampleTargetB6(id,level)[k]||0)-(x.sampleTargetB6(id,level-1)[k]||0),id+level+k);
    assert(spent>=0&&spent===(q.need[k]||0));
   }
   states++;
  }
  assert.equal(x.sampleQuoteB6(id).next,null);assert.equal(x.upgradeSampleB6(id,6),false);
 }
 assert.equal(states,150);
});
test('Velociraptor I→II y las ocho mejoras AT26 sin doble aplicación',()=>{
 const h=ready(),{x,s}=h;
 s.museum.collections.velociraptor_mount=true;
 assert.deepEqual(clone(x.sampleQuoteB6('velociraptor_mount').need),{bone_short:3,fossil_feather_impression:1,fossil_hollow_bone:2});
 const at26={oviraptor:[2,4],pteranodon:[2,3,4,5],quetzalcoatlus:[2,4]};
 for(const [genus,levels] of Object.entries(at26))for(const level of levels){
  const t=x.sampleTargetB6(genus+'_mount',level),base=x.sampleTargetB6(genus+'_mount',1);
  assert.equal(t.fossil_cranial_crest,base.fossil_cranial_crest,genus+level);
  assert(t.fossil_hollow_bone>(x.sampleTargetB6(genus+'_mount',level-1).fossil_hollow_bone||0));
 }
});
test('60 réplicas: requisitos, coste exacto, máximo dos y sin especies ni prestigio',()=>{
 const h=ready(['Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales']),{x,s}=h;stock(h,1000);let made=0;
 assert.deepEqual(clone(x.PALEO_DEV_B6.replicas.velociraptor_mount),[[3,1,150],[5,1,220]]);
 for(const id of mounts(h)){
  s.museum.collections[id]=true;
  assert.equal(x.makeReplicaB6(id,1),false,'exige III');
  s.bal02.paleo.nivel[id]=3;x.settlePaleoB6();
  const q=x.replicaQuoteB6(id),m=s.money,t=s.inventory.fossil_track,c=s.inventory.fossil_claw,skull=s.inventory.carnivore_skull,p=s.prestige;
  assert(x.makeReplicaB6(id,1));made++;
  assert.equal(m-s.money,q.money);assert.equal(t-s.inventory.fossil_track,q.tracks);assert.equal(c-s.inventory.fossil_claw,q.claws);
  assert.equal(s.inventory.carnivore_skull,skull);assert.equal(s.prestige,p);
  assert.equal(x.makeReplicaB6(id,1),false);
  s.bal02.paleo.nivel[id]=5;
  assert.equal(x.makeReplicaB6(id,2),false,'exige Sudamérica');
 }
 visitAll(h);x.syncPrestigeB1();
 for(const id of mounts(h)){assert(x.makeReplicaB6(id,2));made++;assert.equal(x.makeReplicaB6(id,3),false);}
 assert.equal(made,60);
 assert.equal(Object.keys(s.museum.collections).filter(k=>k.endsWith('_mount')).length,30);
});
test('G01–G07: una vez cada uno; recargar no vuelve a pagar',()=>{
 const h=ready(),{x,s}=h,ids=mounts(h);const paid=()=>Object.entries(s.bal02.paid).filter(([k])=>k.startsWith('paleo:'));
 const set=(n,level)=>{for(const id of ids.slice(0,n)){s.museum.collections[id]=true;s.bal02.paleo.nivel[id]=level;}x.settlePaleoB6();};
 const p0=s.prestige;
 set(1,1);assert.equal(s.prestige-p0,1);set(10,1);assert.equal(s.prestige-p0,2);set(30,1);assert.equal(s.prestige-p0,3);
 set(1,4);assert.equal(s.prestige-p0,3);set(1,5);assert.equal(s.prestige-p0,4);set(10,3);assert.equal(s.prestige-p0,5);set(30,5);assert.equal(s.prestige-p0,7);
 assert.equal(paid().length,7);x.settlePaleoB6();x.syncPrestigeB1();assert.equal(s.prestige-p0,7);
 h.g.persist({verify:true});assert.equal(game({store:{...h.store}}).s.prestige,s.prestige);
});
test('MG-02/MG-03: reconstrucciones antiguas quedan en I sin cobrar ni perder; migración idempotente',()=>{
 const h=ready(),{s}=h;
 s.museum.collections.trex_mount=true;s.museum.collections.velociraptor_mount=true;s.museum.displays={'collection:trex_mount':false};
 s.inventory.bone_long=7;s.inventory.fossil_claw=2;
 s.museum.excavations.push({id:++s.museum.excavationSeq,site:'british_cliffs',endAt:NOW+1e9});
 delete s.bal02.paleo;delete s.bal02.applied.b6;h.g.persist({verify:true});
 const a=game({store:{...h.store}});
 assert.deepEqual(clone(a.s.bal02.paleo),{schema:1,nivel:{trex_mount:1,velociraptor_mount:1},replicas:{}});
 assert.equal(a.s.inventory.bone_long,7);assert.equal(a.s.inventory.fossil_claw,2);assert.equal(a.s.money,s.money);
 assert.equal(a.s.museum.displays['collection:trex_mount'],false);assert.equal(a.s.museum.excavations.length,1);
 a.g.persist({verify:true});
 const b=game({store:{...a.store}});
 assert.deepEqual(clone(b.s.bal02.paleo),clone(a.s.bal02.paleo));assert.equal(b.s.prestige,a.s.prestige);
});
test('las probabilidades P3 de los 10 yacimientos coinciden fila por fila con E.10',()=>{
 const {x}=game(),expected={
  british_cliffs:[.1277,.2128,.0346,.004],alpine_basin:[.1517,.4552,.0569,.009],namib_rocks:[.3635,.2805,.1454,.025],
  canadian_rocks:[.4178,.4018,.1446,.035],anatolia_strata:[.2181,.4749,.0775,.02],andes_strata:[.2414,.2704,.1622,.02],
  australia_strata:[.3355,.3355,.1198,.025],siwalik_beds:[.198,.3427,.1333,.02],punta_alta:[.3261,.3432,.0963,.02],moa_deposits:[.0993,.3312,.1674,.02]};
 for(const [id,row] of Object.entries(expected)){const p=x.PALEO_SITES_B6[id];assert.deepEqual([p.tooth,p.track,p.claw,p.skull,p.part],[...row,.015],id);}
});
test('cola Q0: la reserva en espera conserva orientación, se cancela con devolución íntegra y sobrevive a recargar',()=>{
 const h=ready(),{x,s}=h;s.purchases.paleontologia_2=true;s.camp.levels.excavations=3;
 const c=h.window.__mec01.canStartExcavation,opts={orientation:'denticion'};
 const now=Date.now();let started=0;
 while(started<10&&c('british_cliffs',opts)&&h.g.startExcavation('british_cliffs',now,opts))started++;
 const waiting=s.bal02.orders.waiting.filter(j=>j.kind==='dig');
 assert.equal(waiting.length,1);assert.equal(started,s.museum.excavations.length+1);
 assert.equal(waiting[0].payload.b6.orientation,'denticion');
 assert.equal(c('british_cliffs',opts),false,'sin plaza ni cola');
 const q=x.excavationQuoteB6('british_cliffs','denticion'),money=s.money,k=s.knowledge,running=s.museum.excavations.length;
 assert.equal(waiting[0].cost.money,q.money);
 assert(x.cancelB4(waiting[0].uid));
 assert.equal(s.money-money,q.money);assert.equal(s.knowledge-k,q.knowledge);
 assert.equal(s.museum.excavations.length,running);assert.equal(x.cancelB4(waiting[0].uid),false);
 const again=game({store:{...h.store}});
 assert.deepEqual(clone(again.s.museum.excavations),clone(s.museum.excavations));
 assert.equal(again.s.bal02.orders.waiting.length,0);
});
test('exportar e importar conserva niveles, réplicas, hitos y excavaciones sin volver a pagar',()=>{
 const h=ready(),{x,s,window}=h;stock(h);s.museum.collections.velociraptor_mount=true;
 assert(x.upgradeSampleB6('velociraptor_mount',2));assert(x.upgradeSampleB6('velociraptor_mount',3));
 assert(x.makeReplicaB6('velociraptor_mount',1));assert(h.g.startExcavation('british_cliffs',Date.now()));
 const data=window.AtlasSaveBridge.getSaveData(),other=ready();
 other.window.AtlasSaveBridge.restoreGame(clone(data));
 const t=other.window.__mec01,o=other.window.AtlasSaveBridge.getSaveData();
 assert.equal(t.sampleLevelB6('velociraptor_mount'),3);assert.equal(t.replicaCountB6('velociraptor_mount'),1);
 assert.deepEqual(o.bal02.paleo,data.bal02.paleo);assert.deepEqual(o.bal02.paid,data.bal02.paid);
 assert.deepEqual(o.museum.excavations,data.museum.excavations);assert.equal(o.prestige,data.prestige);
});
