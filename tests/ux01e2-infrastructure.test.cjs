// MEC-09D · B10. Justificación individual en docs/bal02/B10-deuda.json.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const {once} = require('node:events');

let chromium;
try { ({chromium} = require(process.env.PLAYWRIGHT || 'playwright')); } catch (_) {}
const executablePath = process.env.CHROME || '/usr/bin/chromium';
const browserTest = chromium && fs.existsSync(executablePath) ? test : test.skip;

async function open(t) {
 const server = await require('../scripts/mec09c-capture.cjs').serve();
 t.after(() => {server.close();return once(server,'close');});
 const browser = await chromium.launch({executablePath,args:['--no-sandbox']});
 t.after(() => browser.close());
 const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.clock.setFixedTime(new Date('2027-10-30T15:00:00Z'));
 return page;
}
const fixture = require('../docs/mec09c/saves/C-avanzada.json');
const ids = ['shipyard','caravan','workshop','excavations','surveys'];
const read = page => page.evaluate(() => AtlasSaveBridge.getSaveData());
const go = (page, tab) => page.locator('.mobile-dock [data-tab="'+tab+'"]').tap();
const action = (page, name, id) => page.locator('[data-action="'+name+'"]'+(id?'[data-id="'+id+'"]':''));

async function load(page, changes = {}) {
 await page.evaluate(({fixture,changes,ids}) => {
  const {level=1,rank=20,unlock=true,money=1000000,knowledge=1000000,active=false} = changes;
  const save = structuredClone(fixture);
  Object.assign(save,{money,knowledge,prestige:30,lastTick:Date.now()});
  save.upgrades.shipyard = unlock;
  save.camp = {schema:1,levels:Object.fromEntries(ids.map(id=>[id,level])),history:[]};
  save.society = {...save.society,rank,history:[]};
  if(active){
   const now=Date.now();
   save.voyages=[{id:(save.voyageSeq||0)+1,type:'coast',startedAt:now,endAt:now+90000}];
   save.commerce.jobs=[{id:save.commerce.seq+1,route:'coastal_trade',startedAt:now,endAt:now+14400000}];
   save.museum.excavations=[{id:save.museum.excavationSeq+1,site:'british_cliffs',endAt:now+180000}];
   save.prospections.jobs=[{id:save.prospections.seq+1,type:'regional',region:save.currentRegion,startedAt:now,endAt:now+1200000}];
  }
  save.regionsVisited.polar_hielo_artico_occidental=true;AtlasSaveBridge.restoreGame(save);
  // B8/MG-04: la primera carga reconoce una vez las colecciones ya descubiertas; fija los saldos después.
  AtlasSaveBridge.restoreGame(Object.assign(AtlasSaveBridge.getSaveData(),{money,knowledge}));
 },{fixture,changes,ids});
}
async function choose(page,id) {
 await go(page,'research');
 await action(page,'mec02-infra-tab').tap();
 await action(page,'mec02-infra-select',id).tap();
}

browserTest('UX-01E2 · las veinte mejoras ejecutan exactamente MEC-02 y se guardan',async t=>{
 const page = await open(t);
 const errors = [];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('dialog',dialog=>dialog.accept());
 for(const id of ids){
  await load(page,{active:true});
  await choose(page,id);
  for(let level=1;level<5;level++){
   const target=level+1;
   const expected=await page.evaluate(id=>{
    const copy=AtlasSaveBridge.getSaveData();
    const capacity=AtlasCampMEC02Actions.capacity(id);
    const previous=AtlasCampMEC02.effects(copy,id);
    const jobs=()=>[copy.voyages,copy.commerce.jobs,copy.museum.excavations,copy.museum.relictSurveys,copy.prospections.jobs];
    const before=jobs(),upgrade=AtlasCampMEC02.upgrade(copy,id);
    const effects=AtlasCampMEC02.effects(copy,id);
    if(capacity)capacity.total+=id==='caravan'
     ?effects.routeCapacity-previous.routeCapacity
     :effects.capacityBonus-previous.capacityBonus;
    return {ok:upgrade.ok,money:copy.money,knowledge:copy.knowledge,camp:copy.camp,inventory:copy.inventory,effects,capacity,jobs:before};
   },id);
   assert.ok(expected.ok,id+' '+target);
   assert.deepEqual(expected.jobs.map(jobs=>jobs.length),[1,1,1,0,1]);
   const button=action(page,'mec02-infra-upgrade',id+'|'+target);
   assert.ok(await button.isEnabled());
   await button.tap();
   const actual = await page.evaluate(id=>{
    const s=AtlasSaveBridge.getSaveData();
    return {money:s.money,knowledge:s.knowledge,camp:s.camp,inventory:s.inventory,effects:AtlasCampMEC02.effects(s,id),capacity:AtlasCampMEC02Actions.capacity(id),jobs:[s.voyages,s.commerce.jobs,s.museum.excavations,s.museum.relictSurveys,s.prospections.jobs]};
   },id);
   const {ok,...contract}=expected;
   assert.deepEqual(actual,contract,id+' '+target);
   const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('gran_atlas_v05')).camp);
   assert.deepEqual(stored,actual.camp);
  }
  assert.match(await page.locator('.infra-project').innerText(),/Nivel máximo/);
  assert.equal(await action(page,'mec02-infra-upgrade').count(),0);
  await action(page,'mec02-infra-return',id).tap();
  assert.equal(await page.locator('[data-camp-portrait="'+id+'-5"]').count(),1);
  assert.equal(await page.locator('.mec02-next,[data-action=mec02-upgrade]').count(),0);
  await page.locator('[data-cp-infra-link]').tap();
  assert.equal(await action(page,'mec02-infra-select',id).getAttribute('aria-pressed'),'true');
  await action(page,'mec02-infra-return',id).tap();
  assert.ok(await page.locator('[data-cp-infra-link]').evaluate(el=>document.activeElement===el));
 }
 const saved=await read(page);
 await page.reload();
 assert.deepEqual((await read(page)).camp,saved.camp);
 assert.deepEqual(errors,[]);
});

browserTest('UX-01E2 · requisitos consultables, destino exacto y transacción reversible',async t=>{
 const page=await open(t);
 let confirmations=0;
 page.on('dialog',dialog=>{confirmations++;return dialog.accept();});
 await load(page,{money:0,knowledge:0,unlock:false});
 await choose(page,'shipyard');
 assert.match(await page.locator('[data-infra-requirement="money"]').innerText(),/Insuficiente/);
 assert.match(await page.locator('[data-infra-requirement="knowledge"]').innerText(),/Insuficiente/);
 assert.ok(await action(page,'mec02-infra-upgrade').isDisabled());
 assert.ok(await action(page,'mec02-infra-stage','3').isDisabled());
 await action(page,'ux-open','research|astillero').tap();
 assert.equal(await page.locator('[data-er28-project=astillero]').count(),1);
 await action(page,'ux-back').tap();
 assert.equal(await action(page,'mec02-infra-select','shipyard').getAttribute('aria-pressed'),'true');

 await load(page,{level:3,rank:1});
 await choose(page,'workshop');
 assert.match(await page.locator('[data-infra-requirement="rank"]').innerText(),/Pendiente/);
 assert.ok(await action(page,'mec02-infra-upgrade').isDisabled());
 await action(page,'ux-open','society|rank').tap();
 assert.equal(await page.locator('body').getAttribute('data-ux-module'),'society');
 await action(page,'ux-back').tap();
 assert.equal(await action(page,'mec02-infra-select','workshop').getAttribute('aria-pressed'),'true');

 await load(page);
 // B10 · la excavación 1557 de la fixture C ya venció. Aislar la transacción
 // después del abono de Q0, sin retirar el trabajo ni ignorar su inventario.
 const due=fixture.museum.excavations[0];
 await page.waitForFunction(id=>{
  const museum=AtlasSaveBridge.getSaveData().museum;
  return !museum.excavations.some(job=>job.id===id)&&museum.excavationSettled[id];
 },due.id);
 await choose(page,'workshop');
 const button=action(page,'mec02-infra-upgrade');
 await button.evaluate(el=>{el.dataset.id='workshop|3';el.click();el.dataset.id='workshop|2';});
 assert.equal(confirmations,0);
 const before=await read(page);
 await page.evaluate(()=>{
  const write=Storage.prototype.setItem;
  Storage.prototype.setItem=function(key,value){
   if(key==='gran_atlas_v05'&&JSON.parse(value).camp.levels.workshop===2)throw new Error('Fallo de escritura de prueba');
   return write.call(this,key,value);
  };
  window.restoreTestStorage=()=>{Storage.prototype.setItem=write;};
 });
 await button.tap();
 const rolledBack=await read(page);
 for(const key of ['money','knowledge','camp','inventory'])assert.deepEqual(rolledBack[key],before[key]);
 await page.evaluate(()=>window.restoreTestStorage());
 await button.evaluate(el=>{el.click();el.click();});
 const once=await read(page);
 assert.equal(once.camp.levels.workshop,2);
 assert.equal(once.camp.history.length,1);
 assert.equal(confirmations,2);
});

browserTest('UX-01E2 · los recursos de un regreso actualizan la mejora abierta',async t=>{
 const page=await open(t);
 await load(page,{money:499,active:true});
 await choose(page,'workshop');
 const button=action(page,'mec02-infra-upgrade','workshop|2');
 assert.ok(await button.isDisabled());
 const original=await button.elementHandle();
 const now=await page.evaluate(()=>Date.now());
 await page.clock.setFixedTime(new Date(now+92000));
 await page.waitForFunction(()=>!document.querySelector('[data-action="mec02-infra-upgrade"]')?.disabled);
 assert.ok(await original.evaluate(el=>el.isConnected&&!el.disabled));
 assert.match(await page.locator('[data-infra-requirement=money]').innerText(),/Cumplido/);
});
