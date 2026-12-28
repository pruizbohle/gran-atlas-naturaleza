'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const {make} = require('./helpers/mec01-game.cjs');
const earlier = require('./fixtures/stability-saves-v3240.json');
const beta = require('./fixtures/mec09a-saves.json');
const {version} = require('../package.json');

const KEY = 'gran_atlas_v05';
const EMERGENCY = 'gran_atlas_backup_pre_import_v301';
const copy = value => JSON.parse(JSON.stringify(value));
const sha = raw => createHash('sha256').update(raw).digest('hex');
const current = ['B-intermedia', 'C-avanzada', 'D-final-mec09b'].map(label => ({
 label, raw: fs.readFileSync('docs/mec09c/saves/' + label + '.json', 'utf8')
}));
const durableFields = [
 'money', 'knowledge', 'prestige', 'discovered', 'sightings', 'stages', 'purchases', 'published',
 'inventory', 'equipment', 'regionUnlocked', 'regionsVisited', 'collectionRegistry', 'museum',
 'society', 'camp', 'achievements', 'commissions', 'mec08', 'moneyLedger', 'mec06',
 'voyages', 'voyageHistory', 'commerce', 'prospections', 'deepSurvey', 'lastTick', 'autoPending'
];
const durable = s => Object.fromEntries(durableFields.filter(key => s[key] !== undefined).map(key => [key, copy(s[key])]));

function makeCurrent(now, store) {
 return make({full: true, headless: true, now, store, rng: () => 0.5});
}

async function restore(h, raw) {
 h.window.Capacitor.Plugins.AtlasImport.openFile = async () => ({content: raw, name: 'archivo-historico.json'});
 await h.import();
 h.finishTimers();
}

async function exportSave(h) {
 let text;
 h.window.Capacitor.Plugins.AtlasExport.saveFile = async ({content}) => {
  text = content;
  return {uri: 'content://harness-export'};
 };
 await h.elements.saveDownloadBtn.fire('click');
 assert.ok(text);
 const backup = JSON.parse(text);
 assert.equal(backup.format, 'el-gran-atlas-save');
 assert.equal(backup.formatVersion, 1);
 assert.equal(backup.gameVersion, version);
 return {text, backup};
}

for (const [group, cases] of [
 ['3.19.9–3.23.1 archivadas', earlier.map(row => ({...row, label: row.version + ' ' + row.scenario}))],
 ['5.4.0–5.6.0 previas a MEC-01', beta.slice(0, 4)],
 ['V5 beta MEC-01–MEC-08', beta.slice(4)],
 ['referencias de la beta actual', current]
]) {
 test('MEC-09D §34 · importación y segunda exportación de partidas ' + group, async () => {
  for (const sample of cases) {
   const {label, raw, rawSha256} = sample;
   const original = JSON.parse(raw);
   if (rawSha256) assert.equal(sha(raw), rawSha256, label + ' huella archivada');
   const now = original.lastTick;
   assert.ok(Number.isFinite(now), label);
   const h = makeCurrent(now);
   await restore(h, raw);
   assert.match(h.elements.saveManagerStatus.textContent, /Restauración confirmada/, label);
   const live = h.g.state;
   // B8/MG-04: único ingreso permitido, el reconocimiento único de colecciones ya descubiertas.
   const retro = original.bal02?.applied?.b8 ? 0 : live.bal02?.retro?.museo?.K || 0;
   for (const key of ['money', 'knowledge', 'prestige']) assert.equal(live[key], original[key] + (key === 'knowledge' ? retro : 0), label + ' ' + key);
   for (const key of ['discovered', 'sightings', 'purchases', 'published', 'equipment']) {
    for (const [id, value] of Object.entries(original[key] || {})) assert.deepEqual(live[key][id], value, label + ' ' + key + ' ' + id);
   }
   for (const [id, count] of Object.entries(original.inventory || {})) assert.ok((live.inventory[id] || 0) >= count, label + ' inventario ' + id);
   for (const job of original.voyages || []) assert.ok(live.voyages.some(row => row.id === job.id), label + ' viaje ' + job.id);
   for (const job of original.commerce?.jobs || []) assert.ok(live.commerce.jobs.some(row => row.id === job.id), label + ' ruta ' + job.id);
   for (const contract of original.mec08?.contracts || []) assert.ok(live.mec08.contracts.some(row => row.id === contract.id), label + ' encargo');
   const expected = durable(live);
   const {text, backup} = await exportSave(h);
   assert.deepEqual(durable(backup.game), expected, label + ' exportación');
   const restored = makeCurrent(now, {...h.store});
   const reopened = durable(restored.g.state);
   // Los módulos históricos pueden añadir datos derivados al arrancar. Deben quedar idempotentes.
   const second = makeCurrent(now, {...restored.store});
   assert.deepEqual(durable(second.g.state), reopened, label + ' reapertura');
   for (const key of ['money', 'knowledge', 'prestige', 'sightings', 'inventory', 'purchases']) {
    assert.deepEqual(reopened[key], expected[key], label + ' continuidad de ' + key);
   }
   await restore(restored, text);
   assert.match(restored.elements.saveManagerStatus.textContent, /Restauración confirmada/, label);
   assert.deepEqual(durable(restored.g.state), expected, label + ' reimportación del respaldo actual');
  }
 });
}

test('MEC-09D §34 · una importación fallida conserva la partida y permite reintentar desde el archivo', async () => {
 const original = current[0].raw;
 const replacement = current[2].raw;
 const h = makeCurrent(JSON.parse(original).lastTick, {[KEY]: original});
 assert.ok(h.g.persist());
 const before = h.store[KEY];
 const expected = durable(h.g.state);
 const write = h.localStorage.setItem;
 h.localStorage.setItem = function(key, value) {
  if (key === KEY) throw new Error('QuotaExceededError');
  return write.call(this, key, value);
 };
 try { await restore(h, replacement); } finally { h.localStorage.setItem = write; }
 assert.match(h.elements.saveManagerStatus.textContent, /Fallo al aplicar/);
 assert.equal(h.store[EMERGENCY], before);
 assert.equal(h.store[KEY], before);
 assert.deepEqual(durable(h.g.state), expected);
 await restore(h, replacement);
 assert.match(h.elements.saveManagerStatus.textContent, /Restauración confirmada/);
 assert.equal(Object.values(h.g.state.discovered).filter(Boolean).length, 1000);
 assert.equal(h.store[EMERGENCY], before);
});
