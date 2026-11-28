'use strict';

const fs = require('node:fs');
const {performance} = require('node:perf_hooks');

const KEY = 'gran_atlas_v05';
const NOW = Date.UTC(2027, 9, 30, 15);
const HOUR = 3600000;
const fixture = fs.readFileSync('docs/mec09c/saves/D-final-mec09b.json', 'utf8');
const tabs = ['field', 'atlas', 'journal', 'bestiary', 'objects', 'research', 'museum', 'expeditions', 'society'];
const distribution = values => {
 const sorted = [...values].sort((a, b) => a - b);
 return {samples: sorted.length, medianMs: sorted[Math.floor(sorted.length / 2)], p95Ms: sorted[Math.ceil(sorted.length * .95) - 1]};
};
const sum = values => Object.values(values || {}).reduce((a, b) => a + b, 0);
const seed = () => {
 let state = 31;
 return () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
};

function engine() {
 const {make} = require('../tests/helpers/mec01-game.cjs');
 return [0, 8, 72].map(hours => {
  const data = JSON.parse(fixture);
  data.lastTick = NOW;
  let t = performance.now();
  const h = make({full: true, headless: true, now: NOW, store: {[KEY]: JSON.stringify(data)}, rng: seed()});
  const initialMs = performance.now() - t;
  const s = h.g.state;
  const before = {sightings: sum(s.sightings), knowledge: s.knowledge};
  const destinations = h.g.REGIONS.filter(r => r.continent === 'Europa' && h.g.regionAccessible(r)).slice(0, 2);
  const moves = [];
  const writes = [];
  const actualWrite = h.localStorage.setItem;
  h.localStorage.setItem = function(key, value) {
   if (key === KEY) writes.push(Buffer.byteLength(value));
   return actualWrite.call(this, key, value);
  };
  h.now += hours * HOUR;
  const ticks = [];
  for (let i = 0; hours === 0 ? i < 3600 : i === 0 || s.autoPending.length; i++) {
   if (hours && i === 125) throw new Error('La cola offline no se vació en el margen de la prueba histórica G2');
   if (!hours && i % 300 === 0 && destinations.length === 2) {
    const id = destinations[i / 300 % 2].id;
    const startedAt = performance.now();
    h.g.setRegion(id);
    if (s.currentRegion !== id) throw new Error('El motor rechazó una región de la muestra');
    moves.push(performance.now() - startedAt);
   }
   h.now += 1000;
   t = performance.now();
   h.tick();
   ticks.push(performance.now() - t);
  }
  return {
   hours, initialMs, ticks: distribution(ticks), moves: moves.length ? distribution(moves) : null,
   writes: writes.length, maxBytes: Math.max(0, ...writes),
   sightings: sum(s.sightings) - before.sightings, knowledge: s.knowledge - before.knowledge,
   pending: s.autoPending.length
  };
 });
}

async function browserRun() {
 const {chromium} = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright');
 const {serve} = require('./mec09c-capture.cjs');
 const server = await serve();
 const browser = await chromium.launch({executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--no-proxy-server']});
 try {
  const results = [];
  for (const [profile, raw] of [['nueva', null], ['final', fixture]]) {
   const context = await browser.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, serviceWorkers: 'block'});
   await context.addInitScript(({raw, key, now}) => {
    if (!localStorage.getItem(key) && raw) {
     const data = JSON.parse(raw);
     data.lastTick = now;
     localStorage.setItem(key, JSON.stringify(data));
    }
    const DateActual = Date;
    let elapsed = 0;
    const start = DateActual.now();
    window.Date = class extends DateActual {
     constructor(...args) { super(...(args.length ? args : [Date.now()])); }
     static now() { return now + DateActual.now() - start + elapsed; }
    };
    const stats = {writes: 0, bytes: 0, timerMs: 0, callbacks: 0};
    let randomState = 31;
    Math.random = () => ((randomState = (Math.imul(randomState, 1664525) + 1013904223) >>> 0) / 4294967296);
    const active = new Set();
    const nativeInterval = setInterval, nativeClear = clearInterval, nativeWrite = Storage.prototype.setItem;
    window.setInterval = (fn, ms, ...args) => {
     const id = nativeInterval(function(...values) {
      const t = performance.now();
      try { return fn.apply(this, values); }
      finally { stats.timerMs += performance.now() - t; stats.callbacks++; }
     }, ms, ...args);
     active.add(id);
     return id;
    };
    window.clearInterval = id => { active.delete(id); return nativeClear(id); };
    Storage.prototype.setItem = function(k, value) {
     if (this === localStorage && k === key) {
      stats.writes++;
      stats.bytes = new TextEncoder().encode(value).length;
     }
     return nativeWrite.call(this, k, value);
    };
    window.atlasAudit = {read: () => ({...stats, intervals: active.size}), advance: ms => { elapsed += ms; }};
   }, {raw, key: KEY, now: NOW});
   const page = await context.newPage();
   const errors = [];
   page.on('pageerror', e => errors.push(e.message));
   const url = 'http://127.0.0.1:' + server.address().port + '/index.html';
   const start = performance.now();
   await page.goto(url);
   const startupMs = Math.round(performance.now() - start);
   const cdp = await context.newCDPSession(page);
   await cdp.send('Performance.enable');
   const mark = async () => {
    await cdp.send('HeapProfiler.collectGarbage');
    const {metrics} = await cdp.send('Performance.getMetrics');
    const values = Object.fromEntries(metrics.map(({name, value}) => [name, value]));
    return {...await page.evaluate(() => window.atlasAudit.read()), heapBytes: values.JSHeapUsedSize, listeners: values.JSEventListeners, nodes: values.Nodes};
   };
   const navigate = tab => page.evaluate(tab => new Promise(resolve => {
    const start = performance.now();
    document.querySelector('.mobile-dock [data-tab="' + tab + '"]').click();
    requestAnimationFrame(() => requestAnimationFrame(() => resolve(performance.now() - start)));
   }), tab);
   await navigate('field');
   const before = await mark();
   await page.waitForTimeout(5000);
   const idle = await mark();
   const switches = Object.fromEntries(tabs.map(tab => [tab, []]));
   const manual = [];
   let dom = 0;
   let midpoint;
   for (let round = 0; round < 12; round++) {
    for (const tab of tabs) {
     switches[tab].push(await navigate(tab));
     dom = Math.max(dom, await page.evaluate(() => document.getElementsByTagName('*').length));
     if (tab === 'atlas') {
      const selector = page.locator('[data-atlas-continent]');
      await selector.selectOption({index: round % 2});
      const current = page.locator('[data-action="atlas-center"]');
      if (await current.count()) await current.evaluate(btn => btn.click());
     }
     if (tab === 'objects') await page.locator('[data-action="inventory-tab"][data-id="coleccionables"]').evaluate(btn => btn.click());
     if (tab === 'research') await page.locator('[data-action="research-branch"]').last().evaluate(btn => btn.click());
     if (tab === 'museum') await page.locator('[data-action="museum-tab"][data-id="samples"]').evaluate(btn => btn.click());
    }
    await navigate('field');
    manual.push(...await page.evaluate(() => {
     const times = [];
     for (let i = 0; i < 20; i++) {
      window.atlasAudit.advance(4000);
      const start = performance.now();
      document.querySelector('[data-action="search-manual"]').click();
      times.push(performance.now() - start);
     }
     return times;
    }));
    if (round === 5) midpoint = await mark();
   }
   const after = await mark();
   await page.waitForTimeout(2100);
   const savedBefore = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY);
   await page.close();
   const reopened = await context.newPage();
   reopened.on('pageerror', e => errors.push(e.message));
   await reopened.goto(url);
   const savedAfter = await reopened.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY);
   results.push({
    profile, startupMs, before, idle, midpoint, after, dom, tabs: Object.fromEntries(tabs.map(tab => [tab, distribution(switches[tab])])),
    manual: distribution(manual), reopenSightings: [sum(savedBefore.sightings), sum(savedAfter.sightings)], errors
   });
   await context.close();
  }
  return results;
 } finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
 }
}

async function main() {
 const mode = process.argv[2];
 if (mode !== 'engine' && mode !== 'browser') throw new Error('Uso: node scripts/mec09d-endurance.cjs engine|browser');
 const results = mode === 'engine' ? engine() : await browserRun();
 console.log(JSON.stringify({mode, node: process.version, results}, null, 2));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
