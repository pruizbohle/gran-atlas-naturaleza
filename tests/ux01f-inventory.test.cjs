'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const test=require('node:test');
const {once}=require('node:events');
let chromium;
try{({chromium}=require(process.env.PLAYWRIGHT||'playwright'));}catch(_){}
const executablePath=process.env.CHROME||'/usr/bin/chromium';
const browserTest=chromium&&fs.existsSync(executablePath)?test:test.skip;
const fixture=require('../docs/mec09c/saves/C-avanzada.json');

async function open(t,gm=false){
 let dir;
 if(gm){
  dir=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-ux01f-gm-'));
  require('../scripts/mec09e/build-gm.cjs').build(dir);
 }
 const previous=process.env.MEC09C_WWW;
 if(dir)process.env.MEC09C_WWW=dir;
 const modulePath=require.resolve('../scripts/mec09c-capture.cjs');
 delete require.cache[modulePath];
 const server=await require(modulePath).serve();
 if(previous===undefined)delete process.env.MEC09C_WWW;else process.env.MEC09C_WWW=previous;
 delete require.cache[modulePath];
 const browser=await chromium.launch({executablePath,args:['--no-sandbox']});
 t.after(async()=>{
  await browser.close();server.close();await once(server,'close');
  if(dir)fs.rmSync(dir,{recursive:true,force:true});
 });
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.clock.setFixedTime(new Date('2027-10-30T15:00:00Z'));
 return page;
}
const go=(page,id)=>page.locator('.mobile-dock [data-tab='+id+']').tap();
const action=(page,action,id)=>page.locator('[data-action="'+action+'"]'+(id?'[data-id="'+id+'"]':''));
const read=page=>page.evaluate(()=>AtlasSaveBridge.getSaveData());
const close=page=>page.locator('.bag-close').tap();
const filterDialog=page=>page.locator('[data-ux02-dialog="filters"]');
const openFilters=page=>page.locator('.ux02-filter-tool').tap();
const closeFilters=page=>filterDialog(page).locator('[data-ux02-close]').tap();
const select=async(page,category)=>{
 await openFilters(page);
 await filterDialog(page).locator('[data-bag-filter=fCategory]').selectOption(category);
 await closeFilters(page);
};

browserTest('UX-01F · Bolsa mantiene posesión, reserva, rareza, contexto y carga progresiva',async t=>{
 const page=await open(t);
 const issues=[];page.on('pageerror',error=>issues.push(error.message));
 await go(page,'objects');
 assert.equal(await page.locator('.bag-tile').count(),0);
 await page.evaluate(fixture=>{
  const save={...fixture,lastTick:Date.now(),inventoryView:'bolsa'};
  for(const id of Object.keys(AtlasMEC03Catalog.pieces))save.inventory[id]=2;
  Object.assign(save.inventory,{'BOT-01':15,'BOT-02':0,animal_trace:123456,field_hat:1,polar_coat:1});
  save.museum.cabinets={...save.museum.cabinets,'Botánica':['BOT-01']};
  for(const id of ['camara_daguerrotipos','microscopio_compuesto','telescopio_astronomico','planetario_orrery'])save.museum.collections[id]=true;
  save.museum.displays={...save.museum.displays,'collection:planetario_orrery':true};
  delete save.museum.displays['collection:telescopio_astronomico'];
  save.mec06={...save.mec06,installed:{camara_daguerrotipos:'campamento',microscopio_compuesto:'taller'}};
  AtlasSaveBridge.restoreGame(save);
 },fixture);
 await go(page,'objects');
 const tiles=page.locator('.bag-tile');
 assert.ok(await tiles.count()<=48);
 assert.equal(await page.locator('.bag-tile[data-id=field_hat]').count(),0);
 const first=await tiles.first().elementHandle();
 for(let i=0;i<22&&await action(page,'inv-f-more').isVisible();i++)await action(page,'inv-f-more').evaluate(el=>el.click());
 assert.ok(await tiles.count()>400);
 assert.equal(await tiles.count(),await tiles.evaluateAll(els=>new Set(els.map(el=>el.dataset.id)).size));
 assert.ok(await first.evaluate(el=>el.isConnected));
 await select(page,'animals');
 assert.match(await action(page,'inv-f-item','animal_trace').innerText(),/123.456/);
 await select(page,'collectibles');
 await openFilters(page);
 await page.locator('[data-bag-filter=fQuery]').fill('rosa silvestre');
 await closeFilters(page);
 await action(page,'inv-f-item','BOT-01').tap();
 const facts=page.locator('.bag-facts');
 // B5 separa la copia sin exponer que se conserva y las copias negociables.
 const cantidades=await facts.innerText();
 for(const [etiqueta,n] of [['Posesión total',15],['Expuestas',1],['Sin exponer',14],['Protegidas para colección',1],['Para intercambio',13]]){
  assert.match(cantidades,new RegExp(etiqueta+'\\s+'+n+'\\b'));
 }
 assert.match(await page.locator('.bag-dialog').innerText(),/Común/);
 assert.equal(await page.locator('.bag-dialog [data-action="mec01-cab-expose"]').count(),0);
 await close(page);
 await openFilters(page);
 assert.equal(await page.locator('[data-bag-filter=fQuery]').inputValue(),'rosa silvestre');
 await page.locator('[data-bag-filter=fQuery]').fill('');
 await closeFilters(page);
 await select(page,'keys');
 const query=page.locator('[data-bag-filter=fQuery]');
 await openFilters(page);
 await query.fill('abrigo de expedicion polar');
 await closeFilters(page);
 await action(page,'inv-f-item','polar_coat').waitFor({timeout:4000});
 await openFilters(page);
 await query.fill('');
 await closeFilters(page);
 await select(page,'artifacts');
 for(const [id,location] of [
  ['camara_daguerrotipos',/Campamento/i],['microscopio_compuesto',/Taller/i],
  ['telescopio_astronomico',/Almacén/i],['planetario_orrery',/Museo/i]
 ]){
  await action(page,'inv-f-item',id).tap();
  assert.match(await facts.innerText(),location);
  await close(page);
 }
 assert.deepEqual(issues,[]);
});

browserTest('UX-01F · dieciséis piezas de equipo, cuatro ranuras y persistencia GM',async t=>{
 const page=await open(t,true);
 const ids=['field_hat','feather_cap','rain_hood','scholar_hat','binoculars','brass_compass','sturdy_pack','field_telescope','amulet','amber_charm','shell_necklace','museum_medallion'];
 await page.evaluate(({ids,fixture})=>{
  const save={...fixture,lastTick:Date.now(),inventoryView:'bolsa',gmTest:AtlasSaveBridge.getSaveData().gmTest};
  Object.assign(save.inventory,Object.fromEntries([...ids,...Object.keys(AtlasInventoryF.garments)].map(id=>[id,1])),{polar_coat:1});
  save.equipment={instrument:null,hat:null,necklace:null};
  AtlasSaveBridge.restoreGame(save);
 },{ids,fixture});
 assert.equal((await read(page)).equipment.torso,null);
 await go(page,'objects');
 await action(page,'inv-f-view','equipo').tap();
 for(const slot of ['hat','instrument','necklace','torso']){
  await action(page,'inv-f-slot',slot).tap();
  const choices=page.locator('.bag-dialog [data-action="inv-f-piece"]');
  const owned=await choices.evaluateAll(els=>els.map(el=>el.dataset.id));
  assert.equal(owned.length,4);
  assert.ok(!owned.includes('polar_coat'));
  await close(page);
  const openPiece=id=>page.locator('.ux02-kit-library [data-action="inv-f-piece"][data-id="'+id+'"]').tap();
  for(const id of owned){
   const before=(await read(page)).equipment;
   await openPiece(id);
   await action(page,'inv-f-equip',id).tap();
   assert.deepEqual((await read(page)).equipment,{...before,[slot]:id});
   await action(page,'inv-f-equip',id).tap();
   assert.deepEqual((await read(page)).equipment,{...before,[slot]:null});
   await close(page);
  }
  await openPiece(owned[0]);
  await action(page,'inv-f-equip',owned[0]).tap();
  if(slot==='torso'){
   const dialog=await page.locator('.bag-dialog').innerText();
   assert.doesNotMatch(dialog,/pendientes de BAL-01/);
   assert.match(dialog,/Hallazgo ambiental manual \+1 pp/);
  }
  await close(page);
 }
 const active=(await read(page)).equipment;
 assert.equal(Object.values(active).filter(Boolean).length,4);
 await page.reload();
 assert.deepEqual((await read(page)).equipment,active);
 assert.equal(await page.evaluate(()=>localStorage.getItem('gran_atlas_v05')),null);
});

browserTest('UX-01F · Taller conserva fabricación, operaciones y regreso desde Infraestructura',async t=>{
 const page=await open(t);
 page.on('dialog',dialog=>dialog.accept());
 await page.evaluate(fixture=>{
  const save={...fixture,lastTick:Date.now(),inventoryView:'bolsa'};
  Object.assign(save.inventory,{polished_lens:10,map_fragment:20,pressed_flower:12,parchment_scrap:10,animal_trace:6,river_pebble:6});
  AtlasSaveBridge.restoreGame(save);
 },fixture);
 await go(page,'expeditions');
 await page.locator('.cp-e1-plan [data-cp-open=workshop]').tap();
 assert.equal(await page.locator('.bag-root').count(),0);
 assert.equal(await page.locator('[data-cp-infra-link]').count(),1);
 await action(page,'inv-f-recipe','binoculars').tap();
 await page.locator('.inv340-materials [data-id=polished_lens]').tap();
 assert.match(await page.locator('#bag-dialog-title').innerText(),/Lente pulida/);
 await close(page);
 const before=(await read(page)).inventory;
 await action(page,'inv-craft').tap();
 const after=(await read(page)).inventory;
 assert.equal(after.binoculars,(before.binoculars||0)+1);
 assert.equal(after.polished_lens,before.polished_lens-2);
 assert.equal(after.map_fragment,before.map_fragment-1);
 await action(page,'inv-f-workshop','instruments').tap();
 assert.ok(await page.locator('.mec06-instruments').isVisible());
 assert.equal(await action(page,'mec06-demo').count(),0);
 await action(page,'inv-f-workshop','studies').tap();
 const archive=page.locator('.inv340-studies details').filter({hasText:'Archivo de rastros'});
 assert.ok(await archive.locator('[data-action=process-materials][data-id="tracking:1"]').isEnabled());
 assert.ok(await page.locator('.mec06-studies').isVisible());
 await action(page,'inv-f-workshop','preparations').tap();
 assert.ok(await action(page,'mec03-prepare','herbario').isEnabled());
 await page.locator('[data-cp-infra-link]').tap();
 assert.equal(await action(page,'mec02-infra-select','workshop').getAttribute('aria-pressed'),'true');
 await action(page,'mec02-infra-return','workshop').tap();
 assert.equal(await action(page,'inv-f-workshop','preparations').getAttribute('aria-selected'),'true');
});
