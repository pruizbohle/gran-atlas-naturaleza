'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const H=require('./helpers/bal02-research.cjs'),copy=v=>JSON.parse(JSON.stringify(v));
const params=JSON.parse(require('node:child_process').execFileSync('git',['show','bb658853:docs/bal01e10/parametros.json']));
const gear=params.filter(r=>r.bloque===6),torso=gear.filter(r=>r.recomendado.slot==='torso');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' ≠ '+b);
function rich(){
 const h=H.play(),s=h.g.state;
 H.visit(h,7);h.window.confirm=()=>true;
 Object.assign(s,{money:1e7,knowledge:1e7,prestige:500});
 s.upgrades.shipyard=1;
 for(const id of ['shipyard','excavations','workshop'])s.camp.levels[id]=3;
 for(const n of h.g.RESEARCH_NODES)if(!n.pending)s.purchases[n.id]=1;
 for(const r of h.g.REGIONS)s.regionUnlocked[r.id]=true;
 for(const id of Object.keys(h.g.ITEMS))s.inventory[id]=100;
 h.g.persist(); // B8: liquida una vez el reconocimiento de las piezas inyectadas antes de medir saldos.
 return h;
}
test('S5 · 386 parámetros, 16 objetos, 4 ranuras, 97 investigaciones, 16 recetas y derechos territoriales',()=>{
 const h=H.play(),g=h.g;
 assert.equal(params.length,386);assert.equal(gear.length,16);
 assert.equal(g.RESEARCH_NODES.filter(n=>!n.pending).length,97); // B8 activó n_series_1
 assert.deepEqual(Array.from(g.RESEARCH_NODES.filter(n=>n.pending),n=>n.id),[]);
 for(const slot of ['hat','instrument','necklace','torso'])assert.equal(Object.values(g.ITEMS).filter(x=>x.slot===slot).length,4);
 for(const {id,recomendado:r} of gear){
  assert.equal(g.ITEMS[id].slot,r.slot);assert.ok(!g.ITEMS[id].pendingBalance);
  assert.deepEqual(copy(g.RECIPES[id].requires),r.recipe,id);
  assert.equal(g.RECIPES[id].node||null,r.node);
  if(r.node){
   const n=g.RESEARCH_NODES.find(x=>x.id===r.node),d=params.find(x=>x.id===r.node).recomendado;
   assert.deepEqual([n.name,n.money,n.knowledge,n.req,h.b.researchStageB2(n)],[d.nombre,d.GBP,d.K,d.deps[0],d.stage]);
  }
 }
 for(const id of ['polar_coat','oceanic_quadrant','sounding_kit']){
  assert.ok(!g.ITEMS[id].slot);assert.ok(g.RECIPES[id]);
  for(const t of torso)assert.ok(!g.RECIPES[id].requires[t.id]);
 }
});
for(const {id,recomendado:r} of torso)test('Taller y reserva de derechos · '+id,()=>{
 const h=rich(),g=h.g,s=g.state;
 delete s.purchases[r.node];s.camp.levels.workshop=5;
 const stock=copy(s.inventory);assert.ok(!g.craftItem(id));assert.equal(h.x.AtlasCampMEC02Plan(id),null);
 assert.equal(h.x.AtlasCampMEC02Actions.craft(id,2),0);assert.deepEqual(copy(s.inventory),stock);
 s.purchases[r.node]=1;assert.ok(g.craftItem(id));
 for(const [k,n] of Object.entries(r.recipe))assert.equal(s.inventory[k],stock[k]-n);
 assert.equal(s.inventory[id],stock[id]+1);
 g.equipItem(id);const t=H.play({...h.store},h.now).g.state;
 assert.equal(t.equipment.torso,id);assert.equal(t.money,s.money);assert.equal(t.knowledge,s.knowledge);
 assert.equal(t.inventory[id],s.inventory[id]);
});
for(const [a,b] of [['binoculars','field_telescope'],['field_hat','scholar_hat'],['feather_cap','scholar_hat'],['amulet','museum_medallion'],['sturdy_pack','polar_coat']])test('Sin equipo fantasma · '+a+' → '+b,()=>{
 const h=rich(),g=h.g,s=g.state;s.inventory[a]=1;g.equipItem(a);
 assert.ok(g.craftItem(b));assert.equal(s.inventory[a],0);assert.equal(s.equipment[g.ITEMS[a].slot],null);
 g.equipItem(a);assert.equal(s.equipment[g.ITEMS[a].slot],null);
});
test('P7-1 · manual relativo, ayudantes, SCI, alimentación y bandas ambientales',()=>{
 const h=H.play(),g=h.g,s=g.state;
 for(const {id} of gear)s.inventory[id]=1;
 const equip=id=>g.equipItem(id);
 near(h.b.manualSearchChance(),.5);equip('binoculars');near(h.b.manualSearchChance(),.56);
 equip('field_telescope');near(h.b.manualSearchChance(),.62);equip('field_telescope');near(h.b.manualSearchChance(),.50);
 equip('field_hat');near(h.b.knowledgeBonus(),1.1);equip('scholar_hat');near(h.b.knowledgeBonus(),1.2);
 s.helpers=3;near(h.b.automaticSearchChance(),.4142);equip('rain_hood');equip('amulet');near(h.b.automaticSearchChance(),.4636);
 near(h.b.knowledgeBonus(),1);equip('naturalist_vest');
 for(let i=0;i<3;i++){
  near(g.ambientChanceB7(true,.03),.04);near(g.ambientChanceB7(false,.0075),.0075);
  near(g.feedChanceB7(true,9),.14);near(g.feedChanceB7(true,10),.12);near(g.feedChanceB7(false,0),.12);
  equip('naturalist_vest');near(g.feedChanceB7(true,1),.12);equip('naturalist_vest');
 }
 s.purchases.n_conducta_1=1;near(g.feedChanceB7(true,0),.17);near(g.feedChanceB7(true,10),.15);
 for(const [id,n] of [[null,8],['n_auxiliar_1',10],['n_auxiliar_3',12]]){
  if(id)s.purchases[id]=1;assert.equal(h.x.AtlasB4.fieldHours(),n);
 }
});
test('Economía · ámbar anterior a S2, medallón aditivo y colgante alternativo',()=>{
 const h=H.play(),g=h.g,s=g.state;
 const ids=Object.keys(g.SPECIES).slice(0,300);
 for(const id of ids)s.discovered[id]=true;
 s.museum.exhibits[ids[0]]=true;const rate=h.b.animalRateB1();
 s.inventory.amber_charm=s.inventory.museum_medallion=1;
 g.equipItem('amber_charm');near(h.b.grantQuote(),700+(Math.round(1535*1.05)-700)/2);
 g.equipItem('museum_medallion');near(h.b.animalRateB1(),rate*1.1);near(h.b.grantQuote(),700+(1535-700)/2);
});
test('P7-2 · premio, notas y botín de clásicas fijados, relevo Q0 y recarga offline',()=>{
 const h=rich(),g=h.g,s=g.state;
 for(const id of ['brass_compass','feather_cap','shell_necklace'])g.equipItem(id);
 for(let i=0;i<4;i++)assert.ok(g.sail('coast'));
 const q=s.bal02.orders.waiting[0];near(q.gear.loot,.41);assert.equal(q.gear.notes,26);assert.equal(q.gear.prize,68);
 g.equipItem('sturdy_pack');near(g.lootChanceB7(),.44);
 g.equipItem('shell_necklace');g.equipItem('feather_cap');
 const job=s.voyages[0];assert.equal(g.voyageJob3280(job).reward.knowledge,26);
 assert.ok(g.rollLoot(g.VOYAGES[0],()=>.40,job));assert.equal(g.rollLoot(g.VOYAGES[0],()=>.40),null);
 const b=H.play({...h.store},h.now+3600000);b.g.tick();b.g.tick();
 const t=b.g.state;assert.equal(t.voyages.length,0);assert.equal(t.bal02.orders.history.length,4);
 for(const r of t.bal02.orders.history){assert.equal(r.money,68);assert.equal(r.knowledge,26);}
 assert.equal(t.equipment.instrument,'sturdy_pack');
});
test('Una salida sin S5 mantiene el equipo al liquidar',()=>{
 const h=rich(),g=h.g,s=g.state;assert.ok(g.sail('coast'));
 delete s.voyages[0].b4.gear;g.equipItem('brass_compass');g.equipItem('shell_necklace');
 const b=H.play({...h.store},h.now+3600000);b.g.tick();
 const rec=b.g.state.bal02.orders.history.at(-1);assert.equal(rec.knowledge,26);assert.equal(rec.money,68);
});
test('Chaqueta y casaca · 13 objetivos, tarifa base, tope y ámbito científico',()=>{
 const h=rich(),g=h.g,s=g.state,A=h.x.AtlasB4;
 for(const [id,m] of Object.entries(g.TABLE_B4))if(m.obj)for(const target of Object.keys(m.obj)){
  s.equipment.torso=null;const a=A.quote(id,target);g.equipItem('exploration_jacket');
  const b=A.quote(id,target);assert.equal(b.cost.money,a.cost.money-(m.orden>=3?m.costeL/10:0));
  assert.deepEqual(b.cost.items,a.cost.items);assert.equal(b.cost.knowledge,a.cost.knowledge);assert.equal(b.money,a.money);
  if(m.orden===3)assert.deepEqual([a.cost.money,b.cost.money],[450,400]);
  g.equipItem('advanced_expedition_coat');const c=A.quote(id,target);
  near(c.gear.evidenceChance,[2,6].includes(m.orden)?.7:.6);assert.equal(c.cost.money,a.cost.money);
 }
 assert.equal(g.discountedB7(100,.45),70);
});
test('Casaca · tirada adicional descartada, tope 20 y conservación al cambiar',()=>{
 const h=rich(),g=h.g,s=g.state,A=h.x.AtlasB4,book=s.bal02.orders;
 h.dice.v=.65;
 assert.ok(A.reserve('mod_intermedia','flora'));assert.equal(book.active[0].evidence,undefined);
 const id=g.currentRegion().species[0];s.discovered[id]=true;book.evidence[id]=19;
 assert.ok(A.reserve('mod_intermedia','flora'));assert.equal(book.active[1].evidence,undefined);
 g.equipItem('advanced_expedition_coat');assert.ok(A.reserve('mod_intermedia','flora'));
 assert.equal(book.active[2].evidence.n,1);assert.ok(A.reserve('mod_intermedia','flora'));
 g.equipItem('exploration_jacket');const b=H.play({...h.store},h.now+3*3600000);b.g.tick();
 assert.equal(b.g.state.bal02.orders.evidence[id],20);assert.ok(!b.g.state.sightings[id]);
});
test('Chaqueta · reserva reembolsada según pago, sin cobrar ni duplicar materiales',()=>{
 const h=rich(),g=h.g,s=g.state,A=h.x.AtlasB4;
 for(let i=0;i<3;i++)assert.ok(g.sail('coast'));
 g.equipItem('exploration_jacket');const cash=s.money,stock=copy(s.inventory);
 assert.ok(A.reserve('mod_extendida','regional'));assert.equal(s.money,cash-400);
 const q=s.bal02.orders.waiting[0];g.equipItem('waterproof_coat');assert.ok(A.cancel(q.uid));
 assert.ok(!A.cancel(q.uid));assert.equal(s.money,cash);assert.deepEqual(copy(s.inventory),stock);
});
test('CF-03 / CF-06 · 10 × 6 tarifas y P3, solo libras',()=>{
 const h=rich(),g=h.g,s=g.state;
 for(const site of g.MUSEUM_DIG_SITES)for(const o of Object.keys(g.PALEO_ORIENT_B6)){
  s.equipment.torso=null;const a=g.excavationQuoteB6(site.id,o);
  s.equipment.torso='waterproof_coat';const b=g.excavationQuoteB6(site.id,o);
  assert.equal(b.money,Math.ceil(a.money*95/100));
  assert.deepEqual(copy({...b,money:a.money}),copy(a));
  if(o==='estandar')assert.equal(g.museumSite3270(site).money,b.money);
  const {money,knowledge}=s;
  assert.ok(h.x.AtlasCampMEC02Actions.dig(site.id,'normal',o),site.id+' '+o);
  assert.equal(money-s.money,b.money);assert.equal(knowledge-s.knowledge,b.knowledge);
  const job=s.museum.excavations[0];
  assert.equal(job.b4.cost.money,b.money);
  h.now+=(job.endAt-h.now)/2;
  s.equipment.torso=null;
  assert.ok(h.x.AtlasB4.cancel(job.b4.uid,true));
  near(s.money,money-b.money/2);near(s.knowledge,knowledge-b.knowledge/2);
 }
});
test('P7-2 · abrigo, tres excavaciones, cancelación, importación y liquidación reproducible',()=>{
 const h=rich(),g=h.g,s=g.state,A=h.x.AtlasB4,id='canadian_rocks';
 g.equipItem('waterproof_coat');const q=g.excavationQuoteB6(id,'craneal'),m=s.money,k=s.knowledge;
 for(let i=0;i<3;i++)assert.ok(h.x.AtlasCampMEC02Actions.dig(id,'normal','craneal'));
 assert.equal(s.money,m-3*q.money);assert.equal(s.knowledge,k-3*q.knowledge);
 const wait=s.bal02.orders.waiting[0];assert.equal(wait.gear.discount,.05);
 g.equipItem('naturalist_vest');assert.ok(A.cancel(wait.uid));assert.equal(s.money,m-2*q.money);assert.equal(s.knowledge,k-2*q.knowledge);
 const data=h.window.AtlasSaveBridge.getSaveData();
 const settle=change=>{
  const b=H.play();b.window.AtlasSaveBridge.restoreGame(data);
  if(change)b.g.equipItem('waterproof_coat');
  b.now+=86400000;b.g.tick();b.g.tick();
  assert.equal(b.g.state.museum.excavations.length,0);
  return copy(b.g.state.bal02.orders.history);
 };
 const result=settle(false);assert.equal(result.length,2);assert.deepEqual(result,settle(true));
});
test('Migración · prenda antigua sin Sastrería, sin recobro ni cruce GM',()=>{
 const h=H.play(),s=h.g.state;s.inventory.waterproof_coat=1;h.g.equipItem('waterproof_coat');
 const backup=h.window.AtlasSaveBridge.getSaveData();
 const b=H.play();b.window.AtlasSaveBridge.restoreGame(backup);
 assert.throws(()=>b.window.AtlasSaveBridge.restoreGame({...backup,gmTest:true}));
 const r=H.play({...b.store});assert.equal(r.g.state.money,s.money);assert.equal(r.g.state.equipment.torso,'waterproof_coat');
 assert.ok(!r.g.state.purchases.n_equip_4);assert.equal(r.g.state.inventory.waterproof_coat,1);
});
test('Ayudantes · el equipo al acumular intentos se conserva entre fotogramas y tras importar',()=>{
 const h=H.play(),g=h.g,s=g.state;
 s.helpers=1;s.inventory.amulet=1;g.equipItem('amulet');
 const dt=h.b.autoInterval()*1000;
 g.queueAutomaticSearches(h.now-dt,dt);g.equipItem('amulet');
 g.queueAutomaticSearches(h.now,dt);
 assert.equal(s.autoPending.length,2);
 const b=H.play();b.dice.v=.41; // 39,14 % sin colgante y 42,18 % con él.
 b.window.AtlasSaveBridge.restoreGame(h.window.AtlasSaveBridge.getSaveData());
 const t=b.g.state;
 b.g.processAutomaticSearches();
 assert.equal(t.autoPending.length,0);
 assert.equal(Object.values(t.sightings).reduce((n,v)=>n+v,0),1);
});
test('Chaleco · el umbral cambia el hallazgo real solo en Campo manual',()=>{
 const h=H.play(),g=h.g,s=g.state;
 h.dice.v=.038; // Fuera de la banda ambiental ordinaria de la partida inicial.
 assert.equal(g.mec03AmbientFinds(true).length,0);
 s.inventory.naturalist_vest=1;g.equipItem('naturalist_vest');
 assert.equal(g.mec03AmbientFinds(true).length,1);
 assert.equal(g.mec03AmbientFinds(false).length,0);
 h.dice.v=.13;
 g.encounter('manual',h.now,true);
 assert.equal(Object.values(s.feedObs).reduce((n,v)=>n+v,0),1);
 g.equipItem('naturalist_vest');
 g.encounter('manual',h.now,true);
 assert.equal(Object.values(s.feedObs).reduce((n,v)=>n+v,0),1);
});
