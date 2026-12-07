'use strict';

const {test} = require('node:test');
const assert = require('node:assert/strict');
const {once} = require('node:events');
const {chromium} = require(process.env.PLAYWRIGHT || 'playwright');
const {serve} = require('../scripts/mec09c-capture.cjs');

test('UX-01G · los 30 espacios del Museo revelan solo registros descubiertos y restauran foco', async t => {
 const server = await serve();
 t.after(() => { server.close(); return once(server, 'close'); });
 const browser = await chromium.launch({
  executablePath: process.env.CHROME || '/usr/bin/chromium',
  args: ['--no-sandbox']
 });
 t.after(() => browser.close());
 const page = await browser.newPage({
  viewport: {width:320,height:568},isMobile:true,hasTouch:true,serviceWorkers:'block'
 });
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.locator('.mobile-dock [data-tab=museum]').click();
 const museumTab = id => page.locator('.m27-rooms [data-id='+id+']');
 await museumTab('legendaries').click();
 assert.ok(await museumTab('legendaries').locator('img').evaluate(async img=>{await img.decode();return img.naturalWidth>0;}));
 const room = page.locator('#m27-room');
 const grid = room.locator('.m27-legendaries');
 assert.match(await room.locator('h2').innerText(),/0\/30/);
 assert.equal(await grid.locator('article').count(),30);
 assert.equal(await grid.locator('button, img, [data-m27-card], [title]').count(),0);
 assert.equal(await grid.locator('article').first().evaluate(el=>el.outerHTML),
  await grid.locator('article').last().evaluate(el=>el.outerHTML));
 assert.equal(await grid.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),2);
 assert.equal(await page.locator('[data-m27-fold=legendary]').count(),0);
 await page.evaluate(()=>{
  const save=AtlasSaveBridge.getSaveData();
  save.legendaryFound={filigrana:{id:'filigrana',speciesId:'na_esp_ambystoma_mexicanum'}};
  AtlasSaveBridge.restoreGame(save);
 });
 await page.reload();
 await page.locator('.mobile-dock [data-tab=museum]').click();
 await museumTab('legendaries').click();
 assert.match(await room.locator('h2').innerText(),/1\/30/);
 assert.equal(await grid.locator('.m27-legendary-unknown').count(),29);
 const nacar=grid.getByRole('button',{name:'Consultar Nácar'});
 assert.equal(await nacar.locator('img').count(),1);
 assert.equal(await grid.locator('article').first().getByRole('button',{name:'Consultar Nácar'}).count(),1);
 assert.match(await nacar.locator('img').getAttribute('src'),/na_esp_ambystoma_mexicanum--filigrana\.webp$/);
 await nacar.click();
 const dialog=page.locator('.m27-dialog[open]');
 assert.match(await dialog.innerText(),/Nácar/);
 assert.match(await dialog.innerText(),/Especie.*ajolote/i);
 assert.match(await dialog.innerText(),/branquias ramificadas/);
 assert.doesNotMatch(await dialog.innerText(),/Fecha de registro|Región registrada/);
 await page.keyboard.press('Escape');
 assert.equal(await dialog.count(),0);
 assert.ok(await nacar.evaluate(el=>document.activeElement===el));
 await museumTab('relicts').click();
 assert.equal(await grid.count(),0);
});
