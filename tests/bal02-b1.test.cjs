'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs');
const {make}=require('./helpers/mec01-game.cjs');
const T=1790000000000,KEY='gran_atlas_v05';
const source=fs.readFileSync('www/js/app.js','utf8');
const app=source.replace(/\n\}\)\(\);\s*$/,'\nwindow.b1={BAL02,subsidyB1,fieldKnowledge,speciesYield,scienceRate,nextAtlasB1,compileAtlas,animalRateB1,grantQuote};\n})();');
const play=(store={},now=T)=>make({full:true,headless:true,rng:()=>.42,app,store,now});
const clone=x=>JSON.parse(JSON.stringify(x));
const reopen=h=>{assert.ok(h.g.persist({verify:true}));return play({...h.store},h.now);};
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+' != '+y);
test('B1 · S2 marginal, precio y cargo, 899/900 s y recarga',()=>{
 const h=play(),b=h.window.b1,s=h.g.state;
 for(const [x,y] of [[699,699],[700,700],[701,700.5],[2000,1350],[2001,1350.25],[3000,1600]])assert.equal(b.subsidyB1(x),y);
 const ids=Object.keys(h.g.SPECIES);
 for(const id of ids.slice(0,200))s.discovered[id]=true;
 s.upgrades.grantBonus=.25;s.equipment.necklace='amber_charm';
 const gross=Math.round(1035*1.30),paid=700+(gross-700)/2,prior=s.money;
 assert.equal(b.grantQuote(),paid);
 s.societyView='grants';assert.ok(h.g.renderSociety().includes('£'+paid));
 assert.ok(h.g.requestGrant());near(s.money-prior,paid);
 const r=reopen(h);r.now+=899000;assert.ok(!r.g.requestGrant());
 r.now+=1000;assert.ok(r.g.requestGrant());assert.ok(!r.g.requestGrant());
 near(r.g.state.moneyLedger.bySource.subvenciones,paid*2);
});
test('B1 · SCI y modelo C con reparto, redondeo, residuo y recarga',()=>{
 const h=play(),b=h.window.b1,s=h.g.state;
 for(const [n,v] of [[0,.6],[119999,.6],[120000,.45],[239999,.45],[240000,.35]])assert.equal(b.scienceRate(n),v);
 for(const [n,v] of [[0,1],[100,1],[300,.9],[500,.8],[750,.7],[1000,.6],[3000,.5],[5000,.4],[10000,.4]]){
  s.sightings.lobo_gris=n;s.stages.lobo_gris=0;near(b.speciesYield('lobo_gris'),v);
  s.stages.lobo_gris=5;near(b.speciesYield('lobo_gris'),Math.max(.4,v*.97));
 }
 assert.equal(b.fieldKnowledge(true,5,['lobo_gris','zorro_rojo'],T),3);
 assert.equal(s.bal02.microK,500000);
 s.bal02.science=119999;
 assert.equal(b.fieldKnowledge(false,3,['zorro_rojo'],T),2);
 assert.equal(s.bal02.microK,300000);
 const r=reopen(h);
 assert.equal(r.window.b1.fieldKnowledge(false,2,null,T),1);
 assert.equal(r.g.state.bal02.microK,200000);
 assert.equal(r.g.state.bal02.science,120000);
 assert.equal(r.window.b1.fieldKnowledge(true,3,null,T),3);
});
test('B1 · encuentro real, un pago, sin duplicar al reabrir',()=>{
 for(const manual of [true,false]){
  const h=play(),s=h.g.state,k=s.knowledge;
  h.g.encounter(manual?'manual':'auto',T,true);
  assert.equal(s.bal02.science,1);
  assert.equal(s.knowledge-k,manual?5:1);
  assert.equal(s.bal02.microK,manual?0:800000);
  const r=reopen(h);r.g.tick();assert.equal(r.g.state.knowledge,s.knowledge);
 }
});
test('B1 · pagos nuevos una vez, derechos históricos sin P retroactivo',()=>{
 const h=play(),s=h.g.state;
 const old=clone(s);delete old.bal02;
 old.prestige=99;old.sightings.lobo_gris=240000;old.craftedItems.asia_map=true;
 old.regionsVisited['HX-03-13']=true;
 old.society.rank=5;old.upgrades.shipyard=1;old.purchases.astillero=true;
 const r=play({[KEY]:JSON.stringify(old)}),g=r.g,t=g.state;
 assert.equal(t.bal02.science,240000);assert.equal(t.prestige,99);
 assert.equal(t.bal02.paid['map:asia_map'],0);assert.equal(t.bal02.paid['visit:Asia'],0);
 assert.equal(t.society.rank,5);assert.ok(t.purchases.astillero);
 t.craftedItems.africa_map=true;t.regionsVisited['HX-06-09']=true;
 t.museum.relicts.test=true;t.legendaryFound.test=true;
 const [id,c]=[...r.A.catalog.collections][0];
 for(const item of c.ids)g.addInventory(item,1);
 assert.ok(g.persist());assert.equal(t.bal02.paid['collection:'+id],2);
 assert.equal(t.prestige,107);g.persist();assert.equal(t.prestige,107);
 const back=reopen(r);assert.equal(back.g.state.prestige,107);
 back.window.AtlasSaveBridge.restoreGame(clone(t));assert.equal(back.g.state.prestige,107);
});
test('B1 · seis ediciones por orden, doble toque, importación y fallo de disco',()=>{
 const h=play(),g=h.g,s=g.state,b=h.window.b1;
 assert.ok(!b.compileAtlas('atlas-1'));
 for(const id of Object.keys(g.SPECIES).slice(0,300))s.published[id]=true;
 for(const region of g.REGIONS.slice(0,36))s.regionsVisited[region.id]=true;
 for(const r of g.RESEARCH_NODES.slice(0,26))s.purchases[r.id]=true;
 s.knowledge=60000;s.societyView='publications';s.publicationView='atlas';g.persist();
 assert.match(g.renderSociety(),/Primer Atlas regional/);
 const p=s.prestige,write=h.localStorage.setItem;
 h.localStorage.setItem=()=>{throw Error('quota');};
 assert.equal(b.compileAtlas('atlas-1'),false);
 assert.equal(s.knowledge,60000);assert.equal(s.prestige,p);
 h.localStorage.setItem=write;
 assert.ok(!b.compileAtlas('atlas-2'));
 for(let i=1;i<=6;i++){
  const id='atlas-'+i;
  const click=()=>g.handlePanelAction({target:{closest:()=>({dataset:{action:'compile-atlas',id}})}});
  click();click();assert.equal(s.bal02.paid[id],i+1);
 }
 assert.equal(s.prestige,p+27);assert.equal(s.knowledge,10000);
 const r=reopen(h);assert.equal(r.window.b1.nextAtlasB1(),null);
 r.window.AtlasSaveBridge.restoreGame(clone(s));assert.equal(r.g.state.prestige,p+27);
});
test('B1 · precios, acreditaciones sin calendario y monografía irrepetible',()=>{
 const h=play(),g=h.g,s=g.state,id='lobo_gris';
 assert.equal(g.stageRequirements(id,3).money,350);assert.equal(g.stageRequirements(id,4).money,700);
 assert.equal(h.x.AtlasMEC04.RANKS[1].requires.prestige,4);
 assert.equal(g.VOYAGES.find(v=>v.id==='atlantic_survey').required,116);
 for(const [name,points] of [['Asia',10],['África',53],['Norteamérica',125]]){
  assert.equal(Math.min(...g.REGIONS.filter(r=>r.continent===name).map(r=>r.unlock.prestige)),points);
 }
 s.stages[id]=5;s.discovered[id]=true;
 const m=s.money,p=s.prestige;
 g.publishMonograph(id);g.publishMonograph(id);assert.equal(s.prestige,p+1);assert.equal(s.money,m+90);
});
test('B1 · Museo por minuto, al minuto y al tope offline',()=>{
 const h=play(),s=h.g.state;
 const id=Object.keys(h.g.SPECIES).find(id=>h.g.SPECIES[id].rare==='Común');
 s.museum.exhibits[id]=true;s.lastTick=T;
 near(h.window.b1.animalRateB1(),.16);
 h.now+=60000;h.g.tick();near(s.moneyLedger.bySource.museo,.16);
 const r=reopen(h);r.now+=24*3600000;r.g.tick();r.g.tick();
 near(r.g.state.moneyLedger.bySource.museo,.16*481);
});
test('B1 · una cola anterior mantiene el K original y el siguiente tramo usa SCI',()=>{
 const old=clone(play().g.state);delete old.bal02;
 const {currentRegion,season,habitat,time}=old;
 old.autoPending=[{currentRegion,season,habitat,time,at:T,end:T,interval:5000}];
 const h=play({[KEY]:JSON.stringify(old)}),s=h.g.state;
 const k=s.knowledge;
 h.g.tick();
 assert.equal(s.autoPending.length,0);
 assert.equal(s.knowledge-k,s.bal02.science?3:2);
 assert.equal(s.bal02.microK,0);
 const r=reopen(h);r.g.tick();assert.equal(r.g.state.knowledge,s.knowledge);
 assert.equal(r.window.b1.fieldKnowledge(false,2,null,T+5000),1);
 assert.equal(r.g.state.bal02.microK,200000);
});
test('B1 · visita por acreditación y P, sin compuerta temporal',()=>{
 const h=play(),g=h.g,s=g.state;
 const a=g.REGIONS.find(r=>r.continent==='Asia'&&r.unlock.prestige===10);
 s.prestige=9;s.upgrades.asiaUnlocked=1;s.craftedItems.asia_map=true;s.inventory.asia_map=1;
 assert.ok(!g.regionRequirementsMet(a));
 h.now+=365*86400000;assert.ok(!g.regionRequirementsMet(a));
 h.now=T;s.prestige=10;assert.ok(g.regionRequirementsMet(a));
});
test('B1 · una escritura fallida revierte la subvención y su libro',()=>{
 const h=play(),s=h.g.state;
 s.discovered.lobo_gris=true;
 const before=clone(s),set=h.localStorage.setItem;
 h.localStorage.setItem=()=>{throw Error('quota');};
 assert.equal(h.g.requestGrant(),false);
 assert.equal(s.lastGrant,before.lastGrant);assert.equal(s.money,before.money);
 assert.deepEqual(clone(s.moneyLedger),before.moneyLedger);
 h.localStorage.setItem=set;
 assert.ok(h.g.requestGrant());assert.ok(!h.g.requestGrant());
 assert.equal(s.money,before.money+40);
});
