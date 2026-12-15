'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');
const test = require('node:test');
const childProcess = require('node:child_process');
const {harness} = require('./helpers/live-game.cjs');

const base = 'a91a7379904b85425f3901be2f7870728032871d';
test('PALEO-01 preserva las recetas y seis láminas históricas e incluye 30 láminas offline',()=>{
 const baseline = childProcess.execFileSync('git',['show',base+':www/js/app.js'],{encoding:'utf8',maxBuffer:4e6});
 const current = fs.readFileSync('www/js/app.js','utf8');
 const recipes = (source,name)=>source.split('const '+name+'=[')[1].split('\n];')[0];
 assert.equal(recipes(current,'HISTORICAL_FOSSIL_RECIPES'),recipes(baseline,'MUSEUM_FOSSIL_RECIPES'));
 const previous=fs.readdirSync('www/img/collection-paleontology').filter(file=>file.endsWith('_mount.webp'));
 const integrity=JSON.parse(fs.readFileSync('www/atlas-integrity.json','utf8')).files;
 assert.equal(previous.length,30);
 const hashes=new Set();
 for(const file of previous){
  const route='img/collection-paleontology/'+file;
  const bytes=fs.readFileSync('www/'+route);
  const hash=crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.toString('ascii',8,12),'WEBP');
  assert.deepEqual(integrity[route],[bytes.length,hash]);
  hashes.add(hash);
  if(/^(trex|triceratops|stegosaurus|spinosaurus|ankylosaurus|iguanodon|pachycephalosaurus|carnotaurus)_/.test(file)){
   const historical=childProcess.execFileSync('git',['show',base+':www/'+route]);
   // Las dos excepciones anatómicas están documentadas en la auditoría UX-02F.
   if(['triceratops_mount.webp','spinosaurus_mount.webp'].includes(file)){
    assert.notDeepEqual(bytes,historical);
   }else{
    assert.deepEqual(bytes,historical);
   }
  }
 }
 assert.equal(hashes.size,30);
});

test('PALEO-01 completa los 30 montajes desde una partida ordinaria con una secuencia reproducible',()=>{
 let date = 1700000000000;
 class Clock extends Date { static now() { return date; } }
 let randomState = 0x507001;
 const rng = () => {
   randomState = (Math.imul(randomState,1664525) + 1013904223) >>> 0;
   return randomState / 2 ** 32;
 };

 const gameSource = fs.readFileSync('www/js/app.js', 'utf8');
 const bridge = `
 window.__atlasTest = {
   get state(){return state}, encounter, requestGrant, buyNode, buyTrade3300,
   startExcavation, collectExcavation, craftMuseumFossil, museumFossilSetBonus,
   MUSEUM_FOSSIL_RECIPES
 };
 })();
 `;
 const game = harness({},null,{bridge,gameSource,Date:Clock,rng}).window.__atlasTest;
 const state = game.state;
 const recipes = new Map(game.MUSEUM_FOSSIL_RECIPES.map(r=>[r.id,r]));
 const mounts = [...recipes.values()].filter(r=>r.unique);
 const totals = new Map();
 function expand(id, count){
  const recipe=recipes.get(id);
  if(recipe)for(const [ingredient, needed] of Object.entries(recipe.requires))expand(ingredient, count*needed);
  else totals.set(id, (totals.get(id)||0)+count);
 }
 for(const mount of mounts)expand(mount.id,1);

 function fund(money, knowledge){
  while(state.knowledge<knowledge)game.encounter('manual');
  while(state.money<money){
   const old=state.money;
   date+=60_000;
   game.requestGrant();
   assert.ok(state.money>old);
  }
 }

 if(totals.has('river_pebble')){
  fund(215,145);
  game.buyNode('capacitacion_1');
  game.buyNode('astillero');
  const required=totals.get('river_pebble');
  fund(required*30,0);
  for(let i=0;i<required;i++)assert.ok(game.buyTrade3300('river_pebble'));
  assert.ok(state.inventory.river_pebble>=required);
 }
 function hasSupplies(){
  return [...totals].every(([id,count])=>(state.inventory[id]||0)>=count);
 }

 let digs=0;
 while(!hasSupplies()){
  assert.ok(digs<5_000);
  fund(55,15);
  assert.ok(game.startExcavation('british_cliffs',date));
  const job=state.museum.excavations[0];
  date=job.endAt;
  assert.ok(game.collectExcavation(job.id,date,rng));
  digs++;
 }

 function assemble(id,count){
  const recipe=recipes.get(id);
  if(!recipe)return;
  for(const [ingredient, needed] of Object.entries(recipe.requires)){
   const missing=needed*count-(state.inventory[ingredient]||0);
   if(missing>0)assemble(ingredient,missing);
  }
  for(let remaining=count;remaining>0;remaining-=Math.min(remaining,100))assert.ok(game.craftMuseumFossil(id,Math.min(remaining,100)));
 }
 for(const mount of mounts)assemble(mount.id,1);
 assert.equal(mounts.length,30);
 assert.equal(mounts.filter(m=>state.museum.collections[m.id]).length,30);
 assert.equal(game.museumFossilSetBonus(),0.125);
 if(process.env.ATLAS_PALEO_METRICS==='1'){
  console.log(JSON.stringify({mounts:mounts.length,digs,seed:'0x507001',
   simulatedHours:+((date-1700000000000)/3_600_000).toFixed(2),
   totals:Object.fromEntries(totals),setBonus:game.museumFossilSetBonus()}));
 }
});
