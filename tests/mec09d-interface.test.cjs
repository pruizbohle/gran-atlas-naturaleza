'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

let playwright;
try { playwright = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright'); } catch (_) {}
const chrome = process.env.CHROME || '/usr/bin/google-chrome';
const browserTest = playwright && fs.existsSync(chrome) ? test : test.skip;
const fixture = fs.readFileSync(path.join(__dirname, '../docs/mec09c/saves/D-final-mec09b.json'), 'utf8');
let server, browser;

test.after(async () => {
 if (browser) await browser.close();
 if (server) await new Promise(resolve => server.close(resolve));
});

async function open(t) {
 if (!browser) {
  server = await require('../scripts/mec09c-capture.cjs').serve();
  browser = await playwright.chromium.launch({executablePath: chrome, args: ['--no-sandbox', '--no-proxy-server']});
 }
 const context = await browser.newContext({viewport: {width: 320, height: 568}, isMobile: true, hasTouch: true, serviceWorkers: 'block'});
 t.after(() => context.close());
 await context.addInitScript(raw => {
  localStorage.setItem('gran_atlas_v05', raw);
  const Clock = Date;
  window.Date = class extends Clock { static now() { return 1824908400000; } };
 }, fixture);
 const page = await context.newPage();
 await page.goto('http://127.0.0.1:' + server.address().port + '/index.html');
 return page;
}

async function tab(page, name) {
 await page.locator('.mobile-dock [data-tab="' + name + '"]').click();
}
async function records(page) {
 await tab(page, 'journal');
 const details = page.locator('.mec07-records');
 if (!await details.evaluate(el => el.open)) await details.locator(':scope > summary').click();
 return details;
}
async function piece(page) {
 await tab(page, 'objects');
 await page.locator('[data-action="inventory-tab"][data-id="coleccionables"]').click();
 const first = page.locator('[data-mec01-group]').first();
 if (!await first.evaluate(el => el.open)) await first.locator(':scope > summary').click();
 await first.locator('.mec01-card:not(.mec01-unknown)').first().click();
 return page.locator('#mec01-dialog');
}

browserTest('MEC-09D.6 INT-01 · elegir una tarjeta de Inventario conserva búsqueda, pestaña y foco', async t => {
 const page = await open(t);
 await tab(page, 'objects');
 const animals = page.locator('[data-action="inventory-tab"][data-id="animales"]');
 await animals.click();
 const query = page.locator('[data-inv-filter="query"]');
 await query.fill('pluma');
 const card = page.locator('.inv340-card').first();
 const id = await card.getAttribute('data-id');
 await card.click();
 assert.equal(await query.inputValue(), 'pluma');
 assert.equal(await animals.getAttribute('aria-selected'), 'true');
 const selected = page.locator('.inv340-card[aria-pressed="true"]');
 assert.equal(await selected.getAttribute('data-id'), id);
 assert.ok(await selected.evaluate(el => el === document.activeElement));
});

browserTest('MEC-09D.6 INT-02 · una pieza abre su colección en el gabinete correcto y permite volver', async t => {
 const page = await open(t);
 const dialog = await piece(page);
 await dialog.getByRole('button', {name: 'Ver Herbario del mundo en el Museo'}).click();
 assert.equal(await dialog.isVisible(), false);
 const cabinet = page.locator('[data-mec01-cabinet="Botánica"]');
 assert.ok(await cabinet.evaluate(el => el.open && el.querySelector('summary') === document.activeElement));
 assert.equal(await cabinet.locator('[data-mec01-cab-col]').inputValue(), 'Herbario del mundo');
 await page.locator('[data-action="ux-back"]').click();
 assert.equal(await page.locator('[data-action="inventory-tab"][data-id="coleccionables"]').getAttribute('aria-selected'), 'true');
 assert.ok(await page.locator('[data-mec01-group="Herbario del mundo"]').evaluate(el => el.open));
});

browserTest('MEC-09D.6 INT-03 · los récords abren la ficha del Bestiario y la devuelven al Cuaderno', async t => {
 const page = await open(t);
 const section = await records(page);
 const link = section.locator('[data-action="b26-record"]').first();
 const species = await link.innerText();
 await link.click();
 const title = page.locator('#b26-dialog-title');
 assert.ok((await title.innerText()).includes(species));
 await page.keyboard.press('Escape');
 assert.equal(await title.isVisible(), false);
 assert.ok(await link.evaluate(el => el === document.activeElement));
});

browserTest('MEC-09D.6 INT-04 · desde la evidencia pendiente se consulta la receta del instrumento', async t => {
 const page = await open(t);
 const section = await records(page);
 const evidence = section.locator('.mec07-evidence').first();
 const link = evidence.getByRole('button', {name: /^Consultar /});
 const instrument = (await link.innerText()).replace(/^Consultar /, '');
 const blocked = section.locator('.mec07-evidence').filter({has: page.locator('button:disabled')}).first();
 assert.match(await blocked.locator('.mec07-evidence-requirement').innerText(), /instalado en el Taller/);
 const before = await evidence.innerText();
 await link.click();
 const dialog = page.locator('#mec01-dialog');
 assert.equal(await dialog.locator('h3').innerText(), instrument);
 assert.ok(await dialog.locator('dt').getByText('Receta', {exact: true}).isVisible());
 await page.keyboard.press('Escape');
 assert.equal(await evidence.innerText(), before);
});

browserTest('MEC-09D.6 INT-05 · Tab y Mayús+Tab permanecen en la ficha y Escape devuelve el foco', async t => {
 const page = await open(t);
 const dialog = await piece(page);
 const wrap = dialog.getByRole('button', {name: /^Ver .* en el Museo$/});
 const close = dialog.getByRole('button', {name: 'Cerrar'});
 await close.focus();
 await page.keyboard.press('Tab');
 assert.ok(await wrap.evaluate(el => el === document.activeElement));
 await page.keyboard.press('Shift+Tab');
 assert.ok(await close.evaluate(el => el === document.activeElement));
 await page.keyboard.press('Escape');
 assert.equal(await dialog.isVisible(), false);
 assert.ok(await page.locator('.mec01-card:not(.mec01-unknown)').first().evaluate(el => el === document.activeElement));
});

browserTest('MEC-09D.6 INT-06 · la nota de Gabinetes coincide con los efectos activos', async t => {
 const page = await open(t);
 await tab(page, 'museum');
 await page.locator('[data-action="museum-tab"][data-id="samples"]').click();
 assert.ok(await page.getByText('Las piezas expuestas aportan los efectos indicados en Gabinetes de coleccionables.', {exact: false}).isVisible());
 assert.ok(await page.locator('#mec05-gabinetes').isVisible());
 assert.equal(await page.getByText('Por ahora las vitrinas no dan ingresos ni bonificaciones.', {exact: false}).count(), 0);
});

browserTest('INT-01 · la ficha abre sobre la lámina y mantiene el foco dentro del diálogo', async t => {
 const page = await open(t);
 const dialog = await piece(page);
 const title = dialog.locator('#mec01-dialog-title');
 const illustration = dialog.locator('.mec01-dialog-art img');
 const visibleAtTop = await illustration.evaluate(image => {
  const card = image.closest('.mec01-dialog-card');
  const imageBox = image.getBoundingClientRect();
  const cardBox = card.getBoundingClientRect();
  return card.scrollTop === 0 && imageBox.top >= cardBox.top && imageBox.bottom <= cardBox.bottom;
 });
 assert.ok(visibleAtTop, 'apertura con lámina visible');
 assert.ok(await title.evaluate(el => el === document.activeElement));
 await page.keyboard.press('Shift+Tab');
 const close = dialog.getByRole('button', {name:'Cerrar'});
 assert.ok(await close.evaluate(el => el === document.activeElement));
 await page.keyboard.press('Escape');
 assert.equal(await dialog.isVisible(), false);
 assert.ok(await page.locator('.mec01-card:focus').count());
});
