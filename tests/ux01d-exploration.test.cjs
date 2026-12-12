'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {once} = require('node:events');

let chromium;
try { ({chromium} = require(process.env.PLAYWRIGHT || 'playwright')); } catch (_) {}
const executablePath = process.env.CHROME || '/usr/bin/chromium';
const browserTest = chromium && fs.existsSync(executablePath) ? test : test.skip;

async function open(t, width, height) {
 const server = await require('../scripts/mec09c-capture.cjs').serve();
 t.after(() => { server.close(); return once(server, 'close'); });
 const browser = await chromium.launch({executablePath, args:['--no-sandbox']});
 t.after(() => browser.close());
 const page = await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await page.clock.install();
 await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');
 return page;
}

function tab(page, id) {
 return page.locator('.mobile-dock [data-tab='+id+']').click();
}

browserTest('UX-01D · el Atlas conserva la cámara al consultar, viajar y cambiar de continente', async t => {
 const page = await open(t, 390, 844);
 await tab(page, 'atlas');
 const map = page.locator('.atlas-game');
 const viewport = map.locator('.atlas-map-viewport');
 const continent = map.locator('[data-atlas-continent]');
 const zoom = mode => map.locator('[data-action=atlas-zoom][data-id='+mode+']');
 const view = () => map.evaluate(el=>AtlasMap.capture(el));

 await continent.selectOption('Norteamérica');
 assert.equal(await map.getAttribute('data-camera'), 'auto');
 assert.ok(await map.locator('.atlas-tile .atlas-territory').first().evaluate(el=>el.getBoundingClientRect().width)>=64);
 assert.ok(await map.locator('.atlas-tile-name tspan').count()>18);
 assert.ok(await map.locator('.atlas-bloqueada').count()>0);
 await zoom('in').click();
 await zoom('in').click();
 await viewport.evaluate(el=>{
  el.scrollLeft = (el.scrollWidth-el.clientWidth)/2;
  el.scrollTop = (el.scrollHeight-el.clientHeight)/2;
 });
 const tile = map.locator('.atlas-tile').filter({has:page.locator('polygon.atlas-territory')});
 const index = await tile.evaluateAll(tiles=>{
  const vp=tiles[0].closest('.atlas-map-viewport').getBoundingClientRect();
  return tiles.findIndex(el=>{
   const r=el.getBoundingClientRect();
   return r.left>=vp.left&&r.top>=vp.top&&r.right<=vp.right&&r.bottom<=vp.bottom;
  });
 });
 assert.ok(index>=0);
 const selectedTile = tile.nth(index);
 const north = await view();
 await selectedTile.click();
 await map.locator('.atlas-sheet-close').click();
 assert.deepEqual(await view(),north);
 assert.ok(await selectedTile.evaluate(el=>el===document.activeElement));
 await continent.selectOption('Europa');

 const unlocked = await map.locator('.atlas-tile:not(.atlas-actual)').first().getAttribute('data-id');
 await page.evaluate(id=>{
  const save=AtlasSaveBridge.getSaveData();
  save.regionUnlocked[id]=true;
  AtlasSaveBridge.restoreGame(save);
 },unlocked);
 if (!await map.count()) await tab(page, 'atlas');
 await continent.selectOption('Europa');
 await zoom('in').click();
 await map.locator('.atlas-tile[data-id="'+unlocked+'"]').click();
 const europe = await view();
 await map.locator('[data-action=travel-region]').click();
 assert.equal(await page.evaluate(()=>AtlasSaveBridge.getSaveData().currentRegion),unlocked);
 await tab(page, 'atlas');
 assert.deepEqual(await view(),europe);
 await continent.selectOption('Norteamérica');
 assert.deepEqual(await view(),north);

 await page.setViewportSize({width:412,height:915});
 await page.waitForFunction(()=>document.querySelector('.atlas-map-viewport').clientWidth>380);
 assert.equal((await view()).zoom,north.zoom);
 await zoom('fit').click();
 assert.equal((await view()).mode,'auto');
 assert.ok(Math.abs((await view()).zoom-await map.evaluate(el=>AtlasMap.automaticScale(el)))<.001);
 while (await zoom('out').isEnabled()) await zoom('out').click();
 assert.equal((await view()).mode,'overview');
 assert.ok(await viewport.evaluate(el=>el.scrollLeft===0&&el.scrollTop===0));
 assert.equal(await page.locator('#panel').evaluate(el=>el.scrollHeight-el.clientHeight),0);
});

browserTest('UX-01D · observar mantiene el escenario y la barra refleja las etapas reales', async t => {
 const page = await open(t, 320, 568);
 const stage = page.locator('#fieldScene');
 const action = page.locator('[data-action=search-manual]');
 const progress = page.locator('.field-progress-track');
 const place = async el => {
  const {x,y,width,height}=await el.boundingBox();
  return [x,y,width,height];
 };
 await tab(page,'field');
 const scene = await place(stage);
 const button = await place(action);
 const scroll = () => page.locator('#panel').evaluate(el=>el.scrollHeight-el.clientHeight);
 assert.equal(await scroll(),0);

 await page.evaluate(()=>{
  const random=Math.random;
  try {
   Math.random=()=>.999999;
   document.querySelector('[data-action=search-manual]').click();
  } finally { Math.random=random; }
 });
 assert.match(await page.locator('#fieldResult').innerText(),/Sin avistamiento/);
 assert.deepEqual(await place(stage),scene);
 assert.deepEqual(await place(action),button);

 const sceneState = async ({group=false,level=0,relict=false}={}) => {
  await page.evaluate(({group,level,relict})=>{
   const s=AtlasSaveBridge.getSaveData();
   s.lastEncounter={species:'zorro_rojo',title:'Observación registrada',subtitle:'+5 conocimiento',sequence:10,
    entries:[{id:'zorro_rojo',amount:2},...(group?[{id:'ciervo_rojo',amount:1,variant:'Albino'},{id:'af_abejaruco_carmin',amount:1,variant:'Melánico'}]:[])]};
   s.discovered.zorro_rojo=true;
   s.sightings.zorro_rojo=100;
   s.stages.zorro_rojo=level;
   s.fieldFiltersOpen=false;
   if(relict){
    const id='coelacanth_indic';
    s.museum.relicts[id]=true;
    (s.museum.relictDiscoveries??={})[id]={at:Date.now(),region:'HX-10-12',habitat:'costa',time:'noche',source:'manual',notice:true};
   }
   AtlasSaveBridge.restoreGame(s);
  },{group,level,relict});
  await tab(page,'field');
 };

 await sceneState();
 assert.match(await page.locator('.field-progress-heading').innerText(),/0\/5 etapas/);
 assert.equal(await progress.getAttribute('aria-valuenow'),'0');
 assert.equal(await progress.locator('span').evaluate(el=>el.style.width),'0%');
 assert.deepEqual(await place(stage),scene);
 assert.deepEqual(await place(action),button);
 await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 200));
 await sceneState({group:true,level:2,relict:true});
 assert.equal(await page.locator('.field-animal').count(),3);
 assert.match(await page.locator('#fieldResult').innerText(),/Albino/);
 assert.match(await page.locator('#fieldResult').innerText(),/Melánico/);
 assert.equal(await progress.getAttribute('aria-valuenow'),'40');
 assert.deepEqual(await place(stage),scene);
 assert.deepEqual(await place(action),button);
 assert.equal(await scroll(),0);
 await page.locator('#fieldRelictNotice summary').click();
 const dismiss = page.locator('[data-action=dismiss-relict-notice]');
 const originalDismiss = await dismiss.elementHandle();
 await page.clock.runFor(1100);
 assert.ok(await originalDismiss.evaluate(button => button.isConnected && button.closest('details').open),
  'El primer pulso conserva el aviso abierto y su botón');
 await page.clock.resume();
 await dismiss.scrollIntoViewIfNeeded();
 await dismiss.click();
 assert.equal(await page.locator('#fieldRelictNotice details').count(),0);
 assert.deepEqual(await place(stage),scene);

 await page.locator('[data-ux02-open=field-log]').click();
 assert.ok(await page.locator('#fieldProgressGoal').isVisible());
 await page.locator('[data-ux02-dialog=field-log] [data-ux02-close]').click();
 await page.locator('[data-ux02-open=field-bonuses]').click();
 assert.ok(await page.locator('.field-auto').isVisible());
});
