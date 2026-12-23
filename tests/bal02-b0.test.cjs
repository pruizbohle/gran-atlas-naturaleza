'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {make}=require('./helpers/mec01-game.cjs');
const key='gran_atlas_v05',backup='gran_atlas_backup_pre_bal02_v1';
const play=(store={})=>make({store,now:1790000000000,full:true,headless:true,rng:()=>0.4});
const copy=x=>JSON.parse(JSON.stringify(x));
test('B0 · partida nueva sin copia ficticia y catálogos completos',()=>{
 const h=play();
 assert.equal(h.g.state.bal02.schema,1);
 assert.equal(h.store[backup],undefined);
 assert.equal(Object.keys(h.g.SPECIES).length,1000);
 assert.equal(h.g.REGIONS.length,125);
 assert.equal(h.g.MAX_OFFLINE_MS,28800000);
});
for(const [name,n] of [['5.5.1',0],['5.7 casual',1],['regular',80],['intensiva',320]]){
 test('B0 · migración, recarga y restauración '+name,()=>{
  const fixture=copy(play().g.state);
  delete fixture.bal02;
  if(!n){delete fixture.mec08;delete fixture.camp;}
  Object.assign(fixture,{money:875.25,knowledge:2000+n,prestige:n});
  fixture.purchases.sociedad_1=true;
  fixture.inventory.old_ink=7;
  fixture.museum.collections.trex_mount=true;
  const raw=JSON.stringify(fixture,null,1),h=play({[key]:raw});
  assert.equal(h.store[backup],raw);
  assert.ok(h.g.persist({verify:true}));
  const a=h.window.AtlasSaveBridge.getSaveData();
  for(const k of ['money','knowledge'])assert.equal(a[k],fixture[k]);
  // BAL-02 B6: el montaje heredado acredita una sola vez el hito G01 (+1), sin cobro previo posible.
  assert.equal(a.prestige,fixture.prestige+1);
  assert.ok(a.purchases.sociedad_1&&a.museum.collections.trex_mount);
  assert.equal(a.inventory.old_ink,7);
  const r=play({...h.store}),bridge=r.window.AtlasSaveBridge;
  assert.deepEqual(copy(r.g.state.bal02),{...copy(a.bal02),prestigioPiso:n+1});
  bridge.restoreGame(a);
  assert.deepEqual(copy(r.g.state.bal02),{...copy(a.bal02),prestigioPiso:n+1});
  assert.ok(bridge.verifySavedGame());
  bridge.restoreGame(JSON.parse(r.store[backup]));
  assert.equal(r.store[backup],raw);
  assert.equal(r.g.state.prestige,n+1);
 });
}
test('B0 · rechazo GM y esquema futuro, sin sobrescritura',()=>{
 const original=play().window.AtlasSaveBridge.getSaveData();
 for(const change of [{gmTest:false},{bal02:{schema:999}}]){
  const data={...original,...change},raw=JSON.stringify(data);
  const h=play({[key]:raw});
  assert.equal(h.g.persist(),false);
  assert.equal(h.store[key],raw);
  const live=play();
  assert.throws(()=>live.window.AtlasSaveBridge.restoreGame(data));
  assert.equal(live.g.state.bal02.schema,1);
 }
});
test('B0 · selección de copia anterior no sustituye el progreso sin confirmar',async()=>{
 const legacy=copy(play().g.state);delete legacy.bal02;
 const raw=JSON.stringify(legacy),h=play({[key]:raw});
 h.g.state.money+=100;
 h.g.persist();
 await h.elements.saveBal02Btn.fire('click');
 assert.equal(h.elements.saveImportBtn.disabled,false);
 assert.equal(h.g.state.money,legacy.money+100);
 await h.elements.saveImportBtn.fire('click');
 assert.equal(h.g.state.money,legacy.money);
 assert.equal(h.store[backup],raw);
});
test('B0 · sin sitio para la copia se conserva intacto el original',()=>{
 const legacy=copy(play().g.state);delete legacy.bal02;
 const raw=JSON.stringify(legacy);
 const store=new Proxy({[key]:raw},{set(obj,k,v){if(k===backup)throw Error('quota');obj[k]=v;return true;}});
 const h=play(store);
 assert.equal(h.g.persist(),false);
 assert.equal(store[key],raw);
});
