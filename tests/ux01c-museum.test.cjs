'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {once} = require('node:events');

let chromium;
try { ({chromium} = require(process.env.PLAYWRIGHT || 'playwright')); } catch (_) {}
const executablePath = process.env.CHROME || '/usr/bin/chromium';
const browserTest = chromium && fs.existsSync(executablePath) ? test : test.skip;

browserTest('UX-01C · fichas del gabinete, costes y persistencia en móvil', async t => {
 const server = await require('../scripts/mec09c-capture.cjs').serve();
 t.after(() => { server.close(); return once(server,'close'); });
 const browser = await chromium.launch({executablePath,args:['--no-sandbox']});
 t.after(() => browser.close());
 const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 const errors = [];
 page.on('pageerror', error => errors.push(error.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');

 const selectRoom = async id => {
  await page.locator('.mobile-dock [data-tab=museum]').click();
  await page.locator('.m27-rooms [data-id='+id+']').click();
 };
 const read = () => page.evaluate(() => AtlasSaveBridge.getSaveData());
 const set = (state) => page.evaluate(save => AtlasSaveBridge.restoreGame(save),state);
 const panelTop = () => page.locator('#panel').evaluate(node => node.scrollTop);
 const active = locator => locator.evaluate(node => node===document.activeElement);
 const dialog = page.locator('.m27-dialog[open]');
 const action = name => dialog.locator('button[data-action='+name+']');
 const evidence = process.env.ATLAS_UX01C_CAPTURES;
 const capture = async name => {
  if(evidence) await page.screenshot({path:path.join(evidence,name+'.png'),animations:'disabled'});
 };
 const distance = async name => {
  const geometry = await action(name).evaluate(el => {
   const body = el.closest('.m27-dialog-body').getBoundingClientRect();
   const button = el.getBoundingClientRect();
   return {fromBody:Math.round(button.top-body.top),visible:button.bottom<=body.bottom};
  });
  assert.ok(geometry.visible);
  return geometry.fromBody;
 };

 const pl = await page.evaluate(() => {
  const catalog = AtlasBeta560Actions.catalog;
  const name = catalog.items.get('BOT-01').collection;
  return {name, ids:catalog.collections.get(name).ids};
 });
 const original = await read();
 original.museum.wing = 3;
 await set(original);
 await selectRoom('samples');
 const cabinet = page.locator('[data-mec01-cabinet="Botánica"]');
 const expand = () => cabinet.evaluate(el => {
  if (el.open) return;
  return new Promise(resolve => {
   el.addEventListener('toggle', () => resolve(), {once:true});
   el.querySelector(':scope > summary').click();
  });
 });
 const select = cabinet.locator('[data-mec01-cab-col]');
 await expand();
 await select.selectOption(pl.name);
 assert.match(await cabinet.locator('[data-mec01-cab-progress]').innerText(), /^0\//);

 const seed = await read();
 seed.inventory['BOT-01'] = 3;
 seed.inventory.bone_long = 10;
 seed.inventory.bone_short = 25;
 seed.inventory.carnivore_skull = 1;
 seed.inventory.map_fragment = 2;
 seed.inventory.ancient_coin = 1;
 seed.knowledge = 1000;
 await set(seed);
 await selectRoom('samples');
 await expand();
 assert.equal(await select.inputValue(),pl.name);
 assert.equal(await cabinet.locator('[data-mec01-cab-progress]').innerText(),'1/'+pl.ids.length+' piezas descubiertas');
 const card = cabinet.locator('[data-mec01-cab-piece=BOT-01] button');
 await card.scrollIntoViewIfNeeded();
 const top = await panelTop();
 await card.click();
 assert.ok(await dialog.isVisible());
 assert.ok(await active(action('m27-close')));
 assert.ok(Math.abs(await panelTop()-top)<2);
 assert.match(await dialog.innerText(),/En posesión\s*3\s*Disponibles\s*3/);
 await action('mec01-cab-expose').click();
 assert.ok(await dialog.isVisible());
 assert.match(await dialog.innerText(),/En posesión\s*3\s*Disponibles\s*2/);
 await capture('gabinete-duplicado');
 await page.evaluate(() => AtlasI18n.selectLanguage('en'));
 assert.equal(await action('mec01-cab-withdraw').innerText(),'Remove from display');
 await page.evaluate(() => AtlasI18n.selectLanguage('es'));
 assert.equal(await action('mec01-cab-withdraw').innerText(),'Retirar de la vitrina');
 assert.equal((await read()).inventory['BOT-01'],3);
 assert.ok((await read()).museum.cabinets['Botánica'].includes('BOT-01'));
 await page.keyboard.press('Escape');
 assert.equal(await select.inputValue(),pl.name);
 assert.ok(await active(cabinet.locator('[data-mec01-cab-shown=BOT-01] button')));
 assert.ok(Math.abs(await panelTop()-top)<2);

 const more = await read();
 for (const id of pl.ids) more.inventory[id] ||= 1;
 await set(more);
 await selectRoom('samples');
 await expand();
 assert.match(await cabinet.locator('[data-mec01-cab-progress]').innerText(), new RegExp('^'+pl.ids.length+'/'+pl.ids.length));
 await capture('gabinete-completo');
 await select.selectOption('all');
 const last = cabinet.locator('[data-mec01-cab-piece] button').last();
 await last.scrollIntoViewIfNeeded();
 const beforeLast = await panelTop();
 const title = await last.locator('strong').textContent();
 await last.click();
 assert.equal(await dialog.locator('h2').textContent(),title);
 await action('m27-close').click();
 assert.ok(await active(last));
 assert.ok(Math.abs(await panelTop()-beforeLast)<2);

 await selectRoom('fossils');
 const mount = name => page.locator('.m27-mounts article').filter({has:page.getByRole('button',{name:'Consultar '+name,exact:true})});
 await mount('Reconstrucción de Triceratops').locator('.m27-plate').click();
 assert.ok(await action('craft-museum').isDisabled());
 assert.match(await dialog.innerText(),/Faltan materiales/);
 assert.deepEqual(await dialog.locator('.m27-material-icon').first().evaluate(el=>[el.offsetWidth,el.offsetHeight]),[40,40]);
 await capture('costos-pendientes');
 await action('m27-close').click();
 const rex = mount('Reconstrucción de T. rex').locator('.m27-plate');
 await rex.click();
 assert.ok(await action('craft-museum').isEnabled());
 assert.match(await dialog.innerText(),/Montar consume los materiales indicados/);
 const assemblyDistance = await distance('craft-museum');
 await capture('costos-listos');
 await action('craft-museum').click();
 const reconstructed = await read();
 assert.equal(reconstructed.museum.collections.trex_mount,true);
 for (const id of ['bone_long','bone_short','carnivore_skull']) assert.equal(reconstructed.inventory[id],0);
 assert.ok(await action('museum-display').isEnabled());
 assert.match(await dialog.locator('header').innerText(),/En exposición/);
 await action('museum-display').click();
 assert.match(await dialog.locator('header').innerText(),/Reconstruido/);
 await action('museum-display').click();
 assert.match(await dialog.locator('header').innerText(),/En exposición/);
 await action('m27-close').click();
 assert.ok(await active(rex));

 await selectRoom('artifacts');
 const artifact = name => page.getByRole('button',{name:'Consultar '+name,exact:true});
 await artifact('Medallón de expedición').click();
 assert.ok(await action('catalog-museum').isDisabled());
 assert.match(await dialog.innerText(),/Faltan materiales/);
 await capture('artefacto-bloqueado');
 await action('m27-close').click();
 await artifact('Carta cartográfica histórica').click();
 assert.ok(await action('catalog-museum').isEnabled());
 assert.match(await dialog.innerText(),/180 requeridos/);
 const catalogDistance = await distance('catalog-museum');
 assert.ok(await dialog.locator('.m27-dialog-art img').evaluate(image => {
  const box = image.parentElement.getBoundingClientRect();
  const art = image.getBoundingClientRect();
  return art.top >= box.top && art.bottom <= box.bottom;
 }));
 await capture('artefacto-disponible');
 const before = await read();
 await action('catalog-museum').click();
 const after = await read();
 assert.equal(after.knowledge,before.knowledge-180);
 assert.equal(after.inventory.map_fragment,before.inventory.map_fragment-2);
 assert.equal(after.inventory.ancient_coin,before.inventory.ancient_coin-1);
 assert.equal(after.museum.collections.carta_historica,true);
 await action('m27-close').click();

 await page.reload();
 const reloaded = await read();
 assert.deepEqual(reloaded.museum.cabinets['Botánica'],after.museum.cabinets['Botánica']);
 assert.ok(reloaded.museum.collections.trex_mount);
 assert.ok(reloaded.museum.collections.carta_historica);
 assert.deepEqual(errors,[]);
 t.diagnostic(`Distancia desde el cuerpo de la ficha hasta la acción principal, en px. Reconstrucción ${assemblyDistance}, Artefacto ${catalogDistance}.`);
});
