'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT || 'playwright');
const {measure, serve, TABS} = require('./mec09c-capture.cjs');

const output = path.join(__dirname, '../docs/mec09d/capturas-cierre');
const fixture = fs.readFileSync(path.join(__dirname, '../docs/mec09c/saves/C-avanzada.json'), 'utf8');
const now = Date.UTC(2027, 9, 30, 15);
const key = 'gran_atlas_v05';

async function capture() {
 const server = await serve();
 let browser;
 try {
  browser = await chromium.launch({executablePath: process.env.CHROME, args: ['--no-sandbox', '--no-proxy-server']});
  const records = [];
  fs.mkdirSync(output, {recursive: true});
  for (const [profile, raw] of [['nueva', null], ['avanzada', fixture]]) {
   for (const [width, height] of [[390, 844], [1280, 800]]) {
    const mobile = width < 500;
    const context = await browser.newContext({
     viewport: {width, height}, isMobile: mobile, hasTouch: mobile, serviceWorkers: 'block', timezoneId: 'UTC'
    });
    await context.addInitScript(({raw, now, key}) => {
     if (raw && !localStorage.getItem(key)) {
      const data = JSON.parse(raw);
      data.lastTick = now;
      localStorage.setItem(key, JSON.stringify(data));
     }
     const OriginalDate = Date;
     const start = OriginalDate.now();
     window.Date = class extends OriginalDate {
      constructor(...args) { super(...(args.length ? args : [Date.now()])); }
      static now() { return now + OriginalDate.now() - start; }
     };
    }, {raw, now, key});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
     if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
    });
    await page.goto('http://127.0.0.1:' + server.address().port + '/index.html', {waitUntil: 'load'});
    await page.waitForFunction(() => document.querySelector('main#panel')?.children.length > 0);
    const nav = mobile ? '.mobile-dock' : 'nav.tabs';
    for (const [tab, title] of TABS) {
     await page.locator(nav + ' [data-tab="' + tab + '"]').click();
     await page.waitForFunction(tab => document.body.dataset.uxModule === tab, tab);
     await record(tab === 'expeditions' ? 'campamento' : tab, title);
     if (tab === 'expeditions') {
      await page.locator('.cp3430-plan [data-cp-open="shipyard"]').click();
      await page.getByRole('heading', {name: 'Astillero', exact: true}).waitFor();
      await record('expeditions', 'Expediciones (Astillero)');
      await page.locator('[data-cp-back]').click();
      await page.getByRole('heading', {name: 'Campamento', exact: true}).waitFor();
     }
    }
    if (mobile) {
     const opener = page.locator('[data-pop="libras"]:visible').first();
     await opener.click();
     const pop = page.locator('#framePop');
     assert.ok(await pop.isVisible());
     const rect = await pop.boundingBox();
     assert.ok(rect.x >= 0 && rect.y >= 0 && rect.x + rect.width <= width && rect.y + rect.height <= height);
     await record('ventana', 'Ventana de recursos');
     await page.locator('[data-pop-close]:visible').click();
     assert.ok(await pop.isHidden());
     assert.ok(await opener.evaluate(element => element === document.activeElement));
    }
    assert.deepEqual(errors, [], profile + ' ' + width);
    await context.close();

    async function record(view, title) {
     await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
     const {overflowX, clipped, actionsVisible, controlsVisible} = await page.evaluate(measure);
     const shot = profile + '-' + width + 'x' + height + '-' + view + '.jpg';
     await page.screenshot({path: path.join(output, shot), type: 'jpeg', quality: 84, animations: 'disabled'});
     records.push({profile, width, height, view, title, shot, overflowX, clipped, actionsVisible, controlsVisible});
    }
   }
  }
  fs.writeFileSync(path.join(output, 'mediciones.json'), JSON.stringify(records, null, 2) + '\n');
  console.log(records.length + ' capturas y mediciones');
 } finally {
  await browser?.close();
  server.close();
 }
}

capture().catch(error => {
 console.error(error);
 process.exitCode = 1;
});
