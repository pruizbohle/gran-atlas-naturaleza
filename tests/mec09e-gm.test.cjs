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
  await page.goto(gmUrl);
  const banner=await page.locator('#gm-toolbar').boundingBox();
  const header=await page.locator('#app .topbar').boundingBox();
  const launcher=await page.locator('#gm-open').boundingBox();
  assert.ok(banner&&header&&launcher&&banner.y+banner.height<=header.y);
  assert.ok(launcher.height>=44&&launcher.x>=0&&launcher.x+launcher.width<=width);
  assert.equal(await page.locator('#mec09dPreviewBadge').isVisible(),false);
  const open=()=>page.locator('#gm-open').click();
  const read=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  const diagnostics=async()=>JSON.parse(await page.locator('#gm-diagnostics').innerText());
  const action=async(name,{target='',status='Operación completada.'}={})=>{
   await page.locator('[data-gm="'+name+'"]'+target).click();
   await page.waitForFunction(status=>document.querySelector('#gm-status').textContent.includes(status),status,{timeout:60000});
  };
  await page.evaluate(()=>localStorage.setItem('gran_atlas_v05','sentinela ordinaria'));
  await open();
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
  // La partida de referencia incluye una excavación pendiente que se liquida con la vía real.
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
