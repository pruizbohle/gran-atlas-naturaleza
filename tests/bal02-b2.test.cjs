'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const H=require('./helpers/bal02-research.cjs');
const catalog=H.play().b.RESEARCH_NODES;
const ids=catalog.map(n=>n.id);
const PENDING=['n_series_1','d4_campanas','d4_largo','d4_gran','n_logistica_1','n_cart_as','n_cart_af','n_cart_sa','n_cart_oc','n_cart_po','n_equip_1','n_equip_2','n_equip_3','n_equip_4'];
const json=x=>JSON.parse(JSON.stringify(x));
const numbers=x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,typeof v==='boolean'?+v:v]));

test('BAL-02 B2: catálogo de 97 identificadores, dependencias existentes y sin ciclos',()=>{
 assert.equal(ids.length,97);assert.equal(new Set(ids).size,97);
 const deps=n=>[...(n.req?[n.req]:[]),...(n.reqAll||[])];
 const byId=new Map(catalog.map(n=>[n.id,n]));
 const walk=(id,path)=>{
  assert.ok(byId.has(id),'dependencia inexistente '+id);assert.ok(!path.includes(id),'ciclo '+path.join('>')+'>'+id);
  for(const d of deps(byId.get(id)))walk(d,[...path,id]);
 };
 ids.forEach(id=>walk(id,[]));
 const h=H.play();
 for(const n of catalog){
  assert.ok(n.name&&n.desc,n.id);assert.ok(n.money>=0&&n.knowledge>=0,n.id);
  // Una dependencia nunca exige una etapa posterior a la del propio proyecto.
  for(const d of deps(n))assert.ok(h.b.researchStageB2(byId.get(d))<=h.b.researchStageB2(n),n.id+' < '+d);
 }
 assert.deepEqual(json(catalog.filter(n=>n.pending).map(n=>n.id)).sort(),[...PENDING].sort());
});

for(const id of ids)test('BAL-02 B2 matriz: '+id,()=>{
 const {h,result}=H.run(id),{b}=h;
 assert.ok(result.rejected,'se aceptó una compra que debía rechazarse');
 if(result.pending){
  assert.equal(b.state.purchases[id],undefined);
  assert.match(b.researchBlockB2(catalog.find(n=>n.id===id)),/En preparación/);return;
 }
 assert.ok(result.bought,'no compró');assert.ok(result.paid,'cargo distinto del publicado');
 assert.notEqual(String(result.after),String(result.before),'sin efecto observable: '+result.effect);
 // Segundo intento: ni cargo ni duplicación.
 const s=b.state,snap=JSON.stringify([s.money,s.knowledge,s.purchases,s.helpers,s.prestige]);
 b.buyNode(id);assert.equal(JSON.stringify([s.money,s.knowledge,s.purchases,s.helpers,s.prestige]),snap);
 // Recarga: compra y efecto persisten, sin cargos retroactivos ni bonos repetidos.
 assert.ok(h.g.persist({verify:true}));
 const again=H.play({...h.store});
 if(again.b.state.purchases[id]){
  assert.equal(again.b.state.money,s.money);assert.equal(again.b.state.knowledge,s.knowledge);
  assert.equal(again.b.state.helpers,s.helpers);assert.equal(again.b.state.prestige,s.prestige);
  // La recarga histórica convierte algunos indicadores 1 en true.
  assert.deepEqual(numbers(again.b.state.upgrades),numbers(s.upgrades));
 }else assert.fail('la compra no persistió');
});

const KEY='gran_atlas_v05';
function legacy(edit){
 const h=H.play();assert.ok(h.g.persist({verify:true}));
 const saved=JSON.parse(h.store[KEY]);delete saved.bal02.applied.b2;delete saved.bal02.interval;delete saved.bal02.equivalent;
 edit(saved);
 return H.play({...h.store,[KEY]:JSON.stringify(saved)});
}

test('BAL-02 B2: una partida antigua conserva ritmo, ayudantes y compras sin cargos, y migra una sola vez',()=>{
 const h=legacy(s=>{
  s.upgrades.autoTier=4;s.helpers=8;s.money=1234;s.knowledge=567;s.discovered={lobo_gris:true};
  for(const id of ['metodo_1','metodo_2','metodo_3','metodo_4','asia_1','n_cart_as'])s.purchases[id]=1;
 });
 const s=h.b.state;
 assert.equal(h.b.autoInterval(),.5,'conserva el intervalo de 0,5 s que ya tenía');
 assert.equal(s.money,1234);assert.equal(s.knowledge,567);assert.equal(s.helpers,8);
 for(const id of ['metodo_4','asia_1','n_cart_as','metodo_5','metodo_6','fondos_x1','n_auxiliar_0','n_auxiliar_1','n_auxiliar_2'])assert.equal(s.purchases[id],1,id);
 assert.equal(s.purchases.n_auxiliar_3,undefined);
 assert.ok(h.g.persist({verify:true}));
 const again=H.play({...h.store});
 assert.deepEqual(json(again.b.state.purchases),json(s.purchases));
 assert.deepEqual(json(again.b.state.bal02.equivalent),json(s.bal02.equivalent));
 assert.equal(again.b.state.money,1234);assert.equal(again.b.autoInterval(),.5);
});

test('BAL-02 B2: partida nueva sin equivalencias; topes y requisitos visibles',()=>{
 const h=H.play(),{b}=h,s=b.state;
 assert.deepEqual(json(s.bal02.equivalent||[]),[]);
 assert.equal(b.autoInterval(),5);assert.equal(b.helperCapB2(),2);
 const node=id=>catalog.find(n=>n.id===id);
 assert.match(b.researchBlockB2(b.RESEARCH_NODES.find(n=>n.id==='africa_1')),/Requiere visitar Asia/);
 assert.ok(b.researchVisibleB2(b.RESEARCH_NODES.find(n=>n.id==='asia_1')));
 assert.ok(!b.researchVisibleB2(b.RESEARCH_NODES.find(n=>n.id==='exploracion_abisal_1')));
 assert.ok(b.researchHintB2().length>0);
 assert.ok(node('africa_1'));
});

test('BAL-02 B2: los materiales añadidos sobreviven a guardar y recargar un viaje pendiente',()=>{
 const h=H.play(),{b}=h,s=b.state;
 s.purchases.n_herbario_1=1;
 const extra=b.voyageBonusB2('alps');assert.ok(extra.b2);
 s.voyageSeq=1;s.voyages=[{id:1,type:'alps',endAt:H.T+3600000,...extra}];
 assert.ok(h.g.persist({verify:true}));
 assert.deepEqual(json(H.play({...h.store}).b.state.voyages[0].b2),json(extra.b2));
});

test('BAL-02 B2: un sondeo pendiente conserva duración reducida y hallazgo al recargar',()=>{
 for(const [node,abyss] of [['n_dragado_1',false],['n_hadal_1',true]]){
  const h=H.run(node).h,{b}=h,s=b.state;
  for(const id of ['exploracion_profunda_1','exploracion_abisal_1'])s.purchases[id]=1;
  s.upgrades.deepUnlocked=s.upgrades.abyssalUnlocked=1;
  const method=abyss?'extraordinario':'muestreo',full=b.DEEP_METHODS3330[method].seconds;
  const region=b.REGIONS.find(r=>abyss?/abisal|hadal|fosa/i.test(r.id):/mesopel|batial|profund/i.test(r.id)&&!/abisal|hadal|fosa/i.test(r.id));
  const seconds=abyss?full:Math.round(full*.8);
  s.deepSurvey.seq=1;
  s.deepSurvey.jobs=[{id:1,method,region:region.id,habitat:region.habitats[0],time:'dia',season:'verano',startedAt:H.T-seconds*1000-1000,endAt:H.T-1000,seed:7,...(abyss?{b2:'parchment_scrap'}:{})}];
  const before=s.inventory.parchment_scrap||0;
  assert.ok(h.g.persist({verify:true}));
  const again=H.play({...h.store},H.T),t=again.b.state;
  if(t.deepSurvey.jobs.length)again.b.processDeep3330(H.T);
  assert.ok(t.deepSurvey.settled[1],node+': el sondeo se perdió');
  if(abyss)assert.equal(t.inventory.parchment_scrap,before+1);
 }
});
