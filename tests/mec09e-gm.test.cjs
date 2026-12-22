'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {transformApp,transformSaveManager}=require('../scripts/mec09e/build-gm.cjs');

const source=fs.readFileSync('www/js/app.js','utf8');
const saveSource=fs.readFileSync('www/js/save-manager.js','utf8');
const key='gran_atlas_v05_gm_mec09e';
let playwright;
try{playwright=require(process.env.PLAYWRIGHT||'/opt/npm-tools/node_modules/playwright');}catch(_){}
const chrome=process.env.CHROME||'/usr/bin/google-chrome';
const browserTest=playwright&&fs.existsSync(chrome)?test:test.skip;

test('MEC-09E GM · el motor ordinario rechaza una partida marcada y no incluye el panel',()=>{
 assert.ok(!source.includes('gmActions')&&!source.includes('gmShortcut')&&!source.includes('gm-open'));
 assert.ok(!fs.existsSync('www/gm-private.css'));
 assert.match(saveSource,/FORMAT = 'el-gran-atlas-save'/);
 assert.match(transformSaveManager(saveSource),/FORMAT = 'el-gran-atlas-gm-save'/);
 assert.match(transformApp(source),/gmActions/);
 const {make}=require('./helpers/mec01-game.cjs');
 const h=make({headless:true,full:true});
 const original=h.window.AtlasSaveBridge.getSaveData();
 assert.throws(()=>h.window.AtlasSaveBridge.restoreGame({...original,gmTest:{schema:1}}),/otro canal/);
 assert.deepEqual(h.window.AtlasSaveBridge.getSaveData(),original);
});

async function serve(directory){
 const http=require('node:http');
 const server=http.createServer((request,response)=>{
  const route=new URL(request.url,'http://localhost').pathname;
  const file=path.join(directory,route.endsWith('/')?route+'index.html':route);
  if(!file.startsWith(directory+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){
   response.writeHead(404);response.end();return;
  }
  const types={'.html':'text/html','.webp':'image/webp','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml'};
  response.setHeader('content-type',types[path.extname(file)]||'application/octet-stream');
  fs.createReadStream(file).pipe(response);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 return server;
}

async function verifyMobileFrame(page){
 const dock=page.locator('.mobile-dock');
 const panel=page.locator('#panel');
 const header=page.locator('.topbar');
 const frame=async()=>[(await header.boundingBox()).y,(await dock.boundingBox()).y];
 const initial=await frame();
 await dock.locator('[data-tab=expeditions]').tap();
 await page.locator('.cp3430-plan [data-cp-open=workshop]').tap();
 await page.locator('.cp3430-section h1').waitFor();
 assert.deepEqual(await frame(),initial,'El Taller conserva la posición del marco');
 await panel.evaluate(el=>{el.scrollTop=360;});
 await page.locator('.cp3430-section [data-cp-open=shipyard]').tap();
 await page.waitForFunction(()=>document.querySelector('#panel').scrollTop===0);
 assert.deepEqual(await frame(),initial);
 await dock.locator('[data-tab=society]').tap();
 await page.locator('.society-tabs [data-id=achievements]').tap();
 const scroll=await panel.evaluate(el=>{
  const card=el.querySelector('.society-v3360');
  el.scrollTop=el.scrollHeight;
  return {top:el.scrollTop,max:el.scrollHeight-el.clientHeight,
   cardBottom:card.getBoundingClientRect().bottom,panelBottom:el.getBoundingClientRect().bottom};
 });
 assert.ok(scroll.top>0,'Sociedad permite desplazarse');
 assert.equal(scroll.top,scroll.max);
 assert.ok(scroll.cardBottom<=scroll.panelBottom,'Se alcanza el final de la tarjeta de Sociedad');
 assert.deepEqual(await frame(),initial);
 await dock.locator('[data-tab=field]').tap();
 await dock.locator('[data-tab=society]').tap();
 await page.waitForFunction(top=>document.querySelector('#panel').scrollTop===top,scroll.top);
}

browserTest('MEC-09E GM · búsqueda real, cancelación, perfiles, reloj, cobro, restauración y fallo de escritura',async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-gm-check-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const proc=spawnSync(process.execPath,['scripts/mec09e/build-gm.cjs',dir],{cwd:process.cwd(),encoding:'utf8'});
 assert.equal(proc.status,0,proc.stderr);
 const server=await serve(dir);
 const normal=await serve(path.resolve('www'));
 const browser=await playwright.chromium.launch({executablePath:chrome,args:['--no-sandbox','--no-proxy-server']});
 t.after(async()=>{await browser.close();server.close();normal.close();});
 const gmUrl='http://127.0.0.1:'+server.address().port+'/index.html';
 const ordinary='http://127.0.0.1:'+normal.address().port+'/index.html?gm=1&debug=1';
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:width===390?844:800},isMobile:width===390,hasTouch:width===390});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('dialog',dialog=>dialog.accept());
  await page.goto(ordinary);
  assert.equal(await page.locator('#gm-open').count(),0);
  assert.equal(await page.evaluate(()=>typeof window.gmActions),'undefined');
  if(width===390)await verifyMobileFrame(page);
  await page.goto(gmUrl);
  const header=await page.locator('#app .topbar').boundingBox();
  const launcher=await page.locator('#gm-open').boundingBox();
  const profile=await page.locator('#saveManagerOpen').boundingBox();
  assert.equal(await page.locator('#gm-toolbar').count(),0);
  assert.equal(await page.locator('.topbar #gm-open + #saveManagerOpen').count(),1);
  assert.ok(header&&launcher&&profile);
  assert.ok(launcher.height>=44&&launcher.width>=44);
  assert.ok(launcher.y>=header.y&&launcher.y+launcher.height<=header.y+header.height);
  assert.ok(launcher.x>=header.x&&launcher.x+launcher.width<=profile.x);
  if(width===390)assert.equal(header.height,52);
  assert.equal(await page.locator('#mec09dPreviewBadge').isVisible(),false);
  if(width===390)await verifyMobileFrame(page);
  const open=()=>page.locator('#gm-open').click();
  const read=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  const diagnostics=async()=>JSON.parse(await page.locator('#gm-diagnostics').innerText());
  const action=async(name,{target='',status='Operación completada.'}={})=>{
   await page.locator('[data-gm="'+name+'"]'+target).click();
   await page.waitForFunction(status=>document.querySelector('#gm-status').textContent.includes(status),status,{timeout:60000});
  };
  await page.evaluate(()=>localStorage.setItem('gran_atlas_v05','sentinela ordinaria'));
  await open();
  assert.match(await page.locator('#gm-build-label').innerText(),/Partida GM · V5\.7\.0 Beta/);
  await action('synthetic');
  let save=await read();
  assert.equal(save.gmTest.synthetic,500);
  assert.deepEqual(save.sightings,{});
  assert.equal(await page.evaluate(()=>localStorage.getItem('gran_atlas_v05')),'sentinela ordinaria');
  if(width===390){
   await action('search');
   const result=JSON.parse(await page.locator('#gm-result').innerText());
   assert.equal(result.count,500);
   assert.ok(result.sightings>0);
   await page.locator('[data-gm="search"]').click();
   await page.locator('[data-gm="cancel"]').click();
   await page.waitForFunction(()=>document.querySelector('#gm-status').textContent.includes('detenidas'));
   const stopped=JSON.parse(await page.locator('#gm-result').innerText());
   assert.ok(stopped.count<500);
  }
  await page.locator('#gm-scenario').selectOption('casi');
  await action('scenario');
  assert.equal((await diagnostics()).collections.pieces,430);
  await action('checkpoint');
  // La excavación de referencia ya venció. Esperar su abono e iniciar otra para probar GM-04.
  await page.waitForFunction(()=>AtlasSaveBridge.getSaveData().museum.excavations.length===0);
  await page.locator('#gm-unlock-kind').selectOption('dig');
  await page.locator('#gm-unlock-id').selectOption('british_cliffs');
  await action('unlock');
  const pending=await page.locator('#gm-job option[value^="dig|"]').first().getAttribute('value');
  const before=await read();
  assert.ok(pending);
  await page.locator('#gm-job').selectOption(pending);
  await action('settle');
  const settled=await read();
  assert.equal(settled.museum.excavations.length,before.museum.excavations.length-1);
  assert.equal(settled.museum.excavationsCompleted,before.museum.excavationsCompleted+1);
  await page.reload();
  await open();
  assert.equal((await read()).museum.excavationsCompleted,settled.museum.excavationsCompleted);
  await action('restore');
  await action('jump',{target:'[data-hours="8"]'});
  await action('jump',{target:'[data-hours="72"]'});
  const elapsed=(await read()).gmTest.offset;
  assert.equal(elapsed,80*3600000);
  await page.reload();
  await open();
  assert.equal((await diagnostics()).virtualHours,80);
  const diagBefore=await diagnostics();
  await page.evaluate(key=>{
   const write=Storage.prototype.setItem;
   Storage.prototype.setItem=function(name,value){
    if(name===key)throw new DOMException('Simulated full storage','QuotaExceededError');
    return write.call(this,name,value);
   };
  },key);
  await action('synthetic',{status:'guardado fallido'});
  assert.equal((await read()).gmTest.synthetic,diagBefore.synthetic);
  assert.equal((await diagnostics()).synthetic,diagBefore.synthetic);
  assert.deepEqual(errors,[]);
  await context.close();
 }
});

browserTest('UX-01B · fabricación visible y prospecciones en curso y listas sin desplazar el marco',async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-ux01b-check-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const build=spawnSync(process.execPath,['scripts/mec09e/build-gm.cjs',dir],{cwd:process.cwd(),encoding:'utf8'});
 assert.equal(build.status,0,build.stderr);
 const server=await serve(dir);
 const browser=await playwright.chromium.launch({executablePath:chrome,args:['--no-sandbox']});
 t.after(async()=>{await browser.close();server.close();});
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('dialog',dialog=>dialog.accept());
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const openGM=()=>page.locator('#gm-open').tap();
 const closeGM=()=>page.locator('[data-gm=close]').tap();
 const dock=page.locator('.mobile-dock');
 const go=id=>dock.locator('[data-tab="'+id+'"]').tap();
 const visit=async id=>{await go('expeditions');await page.locator('.cp3430-plan [data-cp-open='+id+']').tap();};
 const read=()=>page.evaluate(()=>window.AtlasSaveBridge.getSaveData());
 const fits=async locator=>{
  const rectangle=await locator.boundingBox();
  return rectangle&&rectangle.y>=0&&rectangle.y+rectangle.height<=(await dock.boundingBox()).y+1;
 };
 await page.evaluate(()=>{
  const save=AtlasSaveBridge.getSaveData();
  save.inventory={animal_trace:3,river_pebble:2};
  AtlasSaveBridge.restoreGame(save);
 });
 await go('expeditions');
 const workshop=page.locator('.cp-e1-plan [data-cp-open=workshop]');
 assert.equal(await workshop.locator('.cp-e1-status').innerText(),'Disponible');
 await workshop.tap();
 await page.locator('[data-action=inv-f-workshop][data-id=studies]').tap();
 const archive=page.locator('.inv340-studies details').filter({hasText:'Archivo de rastros'});
 assert.ok(await archive.locator('[data-action=process-materials][data-id="tracking:1"]').isEnabled());

 await openGM();
 await page.locator('#gm-scenario').selectOption('avanzada');
 await page.locator('[data-gm=scenario]').tap();
 await page.waitForFunction(()=>document.querySelector('#gm-status').textContent.includes('Operación completada.'));
 await closeGM();

 await visit('workshop');
 await page.locator('[data-action=inv-f-workshop][data-id=studies]').tap();
 assert.equal(await page.locator('.workshop-f .mec06-studies').count(),1);
 await page.locator('[data-action=inv-f-workshop][data-id=fabrication]').tap();
 await page.locator('.ux01b-workshop [data-action=inv-f-recipe]').filter({hasText:'Fabricable'}).first().tap();
 const craft=page.locator('[data-ux02-dialog="craft-recipe"][open] [data-action=inv-craft]:enabled');
 assert.ok(await fits(craft));
 const recipe=(await craft.getAttribute('data-id')).split('|')[0];
 const quantity=(await read()).inventory[recipe]||0;
 await craft.tap();
 assert.equal((await read()).inventory[recipe],quantity+1);
 assert.equal(await page.locator('.topbar').evaluate(el=>el.getBoundingClientRect().top),0);

 await visit('shipyard');
 const chooseVoyage=()=>page.locator('.ux02-voyages .ux02-library-card').filter({hasText:'Ruta disponible'}).first().tap();
 const sail=page.locator('[data-ux02-dialog^="voyage-"][open] [data-action=sail]:enabled');
 await chooseVoyage();
 assert.ok(await fits(sail));
 await sail.tap();
 await chooseVoyage();
 await sail.tap();
 const fleet=page.locator('.er28-jobs .er28-job');
 assert.equal(await fleet.count(),2);
 const lastShip=await fleet.last().boundingBox();
 assert.ok(lastShip.y<(await page.locator('.ux02-voyages .ux02-library').boundingBox()).y);

 await visit('surveys');
 await page.locator('[data-action=mec03-prospect][data-id=especializada]').tap();
 await page.locator('[data-action=mec03-prospect][data-id=regional]').tap();
 const jobs=page.locator('[data-prospect-end]');
 assert.equal(await jobs.count(),2);
 assert.equal(await jobs.locator('[data-action=mec03-prospect-collect]:enabled').count(),0);
 await openGM();
 await page.locator('[data-gm=jump][data-hours="1"]').tap();
 await page.waitForFunction(()=>window.AtlasSaveBridge.getSaveData().gmTest.offset===3600000);
 await closeGM();
 const ready=jobs.filter({has:page.locator('[data-action=mec03-prospect-collect]:enabled')});
 assert.equal(await ready.count(),0);
 assert.equal(await jobs.count(),1);
 const paid=(await read()).prospections.history.at(-1);
 assert.equal(paid.type,'regional');
 await page.locator('[data-cp-back]').tap();
 const surveys=page.locator('.cp-e1-plan [data-cp-open=surveys]');
 assert.equal(await surveys.locator('.cp-e1-status').innerText(),'1 en curso');
 assert.match(await surveys.getAttribute('aria-label'),/1 en curso/);
 assert.equal(await page.locator('.cp3430-summary').innerText(),'1 en curso');
 assert.ok(await surveys.evaluate(el=>el===document.activeElement));
 await surveys.tap();
 const receipt=page.locator('.b4-orders summary').filter({hasText:'Informes'});
 await receipt.scrollIntoViewIfNeeded();
 assert.ok(await fits(receipt));
 await receipt.tap();
 assert.equal((await read()).prospections.history.filter(j=>j.jobId===paid.jobId).length,1);
 const active=await jobs.last().boundingBox();
 const selection=await page.locator('[data-mec03-region]').boundingBox();
 assert.ok(active.y<selection.y);
 assert.equal(await jobs.count(),1);
 await go('society');
 await page.locator('.society-tabs [data-id=achievements]').tap();
 assert.ok(await page.locator('#panel').evaluate(el=>{el.scrollTop=el.scrollHeight;return el.scrollTop>0;}));
 assert.equal(await page.locator('.topbar').evaluate(el=>el.getBoundingClientRect().top),0);
 assert.deepEqual(errors,[]);
});
