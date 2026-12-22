'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {make} = require('./helpers/mec01-game.cjs');
const visitAll=require('./helpers/bal02-visit.cjs'); // BAL-02 B3: etapas visitadas.

const PLATE = 'placa_daguerrotipo';
const CAMERA = 'camara_daguerrotipos';
const STUDY = 'revelado-placas';
const KEY = 'gran_atlas_v05';
const START = Date.UTC(2027, 2, 1, 12);
const json = value => JSON.parse(JSON.stringify(value));

function open({now = START, store, roll = 0.99} = {}) {
 const h = make({full: true, headless: true, now, store, rng: () => roll});
 h.window.confirm = () => true;
 return {h, g: h.g, s: h.g.state, workshop: h.x.AtlasMEC06Actions, plates: h.x.AtlasPlatesMEC09B, catalog: h.x.AtlasMEC03Catalog};
}

function ready() {
 const game = open();
 const {h, s} = game;
 Object.assign(s, {money: 1e7, knowledge: 1e7, prestige: 600});
 s.upgrades.shipyard = 1;
 s.society.rank = 20;
 visitAll(h, ['Asia']); // Asia sigue sin visitar: la usa la prueba de placas.
 const camp = h.x.AtlasCampMEC02;
 while (camp.level(s, 'workshop') < 4) assert.ok(camp.upgrade(s, 'workshop').ok);
 for (const item of ['polished_lens', 'carved_wood', 'brass_shard', 'parchment_scrap', 'old_ink']) s.inventory[item] = 20;
 return game;
}

test('MEC-09D §21 · la fabricación registra su fuente y la conserva al cargar la partida', () => {
 const {h, g, s, plates} = ready();
 assert.ok(g.craftItem(PLATE));
 assert.equal(plates.available(), s.inventory[PLATE]);
 const lot = json(plates.lots().find(l => l.kind === 'virgen'));
 assert.equal(lot.origin, 'fabricación');
 assert.equal(lot.activity, 'fabricación');
 assert.equal(lot.at, START);
 assert.deepEqual(json(open({store: {...h.store}}).plates.lots()), [lot]);
});

test('MEC-09D §21 · catalogar la cámara consume el lote FIFO antes de guardar y revierte si falla el guardado', () => {
 const {h, g, s, workshop, plates} = ready();
 assert.ok(g.craftItem(PLATE));
 assert.ok(g.craftItem(PLATE));
 const [first, second] = json(plates.lots());
 const before = h.store[KEY];
 // El arnés expone el almacenamiento real de prueba a través de su ventana.
 const storage = h.localStorage;
 const write = storage.setItem;
 storage.setItem = () => { throw new Error('Fallo de almacenamiento'); };
 try {
  assert.equal(workshop.buildArtifact(CAMERA), false);
 } finally {
  storage.setItem = write;
 }
 assert.equal(h.store[KEY], before);
 assert.deepEqual(json(plates.lots()), [first, second]);
 assert.equal(s.inventory[PLATE], 2);
 assert.ok(workshop.buildArtifact(CAMERA));
 assert.equal(s.inventory[PLATE], 1);
 assert.equal(plates.available(), 1);
 assert.deepEqual(json(plates.lots()), [second]);
 assert.deepEqual(JSON.parse(h.store[KEY]).mec06.plates.lots, [second]);
});

for (const [roll, destination] of [[0.99, 'taller'], [0, 'campamento']]) {
 test('MEC-09D §21 · regreso sin conexión y una sola imagen por placa en ' + destination, () => {
  const {h, g, s, workshop, plates, catalog} = ready();
  assert.ok(workshop.buildArtifact(CAMERA));
  assert.ok(workshop.setLocation(CAMERA, 'campamento'));
  assert.ok(workshop.buildArtifact('camara_oscura'));
  assert.ok(workshop.setLocation('camara_oscura', 'taller'));
  s.mec06.camera = 'siempre';
  assert.ok(g.craftItem(PLATE));
  assert.ok(g.sail('coast'));
  const job = s.voyages.at(-1);
  assert.equal(plates.available(), 0);
  assert.equal(plates.exposed(), 0);
  assert.equal(workshop.studyCheck(STUDY).ok, false);

  // B4 conserva el sorteo al reservar. Semillas de prueba para ambos resultados.
  job.b4.seed=(destination==='taller'?8:7)/4294967296;
  assert.ok(g.persist());
  const returned = open({now: job.endAt + 12 * 3600e3, store: {...h.store}, roll});
  returned.h.tick();
  assert.equal(returned.s.voyages.length, 0);
  const receipt = returned.s.voyageHistory.find(v => v.jobId === job.id || v.id === job.id);
  assert.ok(receipt?.photography);
  if (destination === 'taller') {
   assert.equal(receipt.photography.result, null);
   assert.equal(returned.plates.exposed(), 1);
   assert.equal(returned.workshop.studyCheck(STUDY).consume[PLATE], undefined);
   let confirmation;
   returned.h.window.confirm = message => { confirmation = message; return true; };
   assert.ok(returned.workshop.runStudy(STUDY, returned.h.now, () => 0));
   assert.match(confirmation, /del destino de la placa expuesta/);
   assert.equal(returned.workshop.runStudy(STUDY, returned.h.now, () => 0), false);
  } else {
   assert.ok(receipt.photography.result);
   assert.equal(returned.workshop.studyCheck(STUDY).ok, false);
  }
  const lots = json(returned.plates.lots().filter(l => l.jobId === job.id));
  assert.equal(lots.length, 1);
  const [lot] = lots;
  assert.equal(lot.kind, 'revelada');
  assert.equal(lot.developedIn, destination);
  assert.deepEqual(lot.continents, json(catalog.voyageDestinations.coast.continents));
  assert.ok(catalog.pieces[lot.result].findIn.some(continent => lot.continents.includes(continent)));
  const reloaded = open({now: returned.h.now, store: {...returned.h.store}, roll});
  reloaded.h.tick();
  assert.deepEqual(json(reloaded.plates.lots().filter(l => l.jobId === job.id)), lots);
  assert.equal(reloaded.plates.exposed(), 0);
  assert.equal(reloaded.s.voyageHistory.filter(v => v.jobId === job.id || v.id === job.id).length, 1);
 });
}

test('MEC-09D §21 · los destinos fotográficos y las 20 imágenes resuelven sus referencias en el catálogo vigente', () => {
 const {g, workshop, catalog} = open();
 const collection = 'Imágenes daguerrotipadas';
 const images = Object.values(catalog.pieces).filter(piece => piece.collection === collection);
 const continents = new Set(g.REGIONS.map(region => region.continent));
 assert.equal(images.length, 20);
 const covered = new Set();
 for (const voyage of g.VOYAGES) {
  const destination = catalog.voyageDestinations[voyage.id];
  assert.ok(destination, voyage.id);
  assert.ok(destination.continents.every(continent => continents.has(continent)), voyage.id);
  for (const id of workshop.destinationPool(voyage.id)) {
   const piece = catalog.pieces[id];
   assert.ok(piece.findIn.some(continent => destination.continents.includes(continent)), id);
   assert.ok(piece.sources.expediciones, id);
   covered.add(id);
  }
 }
 for (const piece of images) {
  assert.ok(g.ITEMS[piece.id] && piece.place && piece.findIn.every(continent => continents.has(continent)), piece.id);
  assert.ok(covered.has(piece.id), piece.id);
 }
});

test('MEC-09D §21 · una placa virgen puede revelar una imagen de un continente desbloqueado sin visita', () => {
 const {h, g, s, workshop, plates, catalog} = ready();
 const destination = 'Asia';
 const photo = 'DAG-12';
 const regions = g.REGIONS.filter(region => region.continent === destination);
 assert.ok(regions.length && regions.every(region => !s.regionUnlocked[region.id]));
 assert.ok(regions.every(region => !s.regionsVisited?.[region.id]));
 assert.ok(catalog.pieces[photo].findIn.includes(destination));
 assert.ok(!workshop.photoPool().includes(photo));

 // Estado preparado exclusivamente en el arnés. Desbloquear una región no simula haber viajado.
 s.regionUnlocked[regions[0].id] = true;
 assert.ok(regions.every(region => !s.regionsVisited?.[region.id]));
 assert.ok(workshop.buildArtifact('camara_oscura'));
 assert.ok(workshop.setLocation('camara_oscura', 'taller'));
 assert.ok(g.craftItem(PLATE));
 assert.equal(plates.exposed(), 0);
 assert.equal(workshop.studyCheck(STUDY).consume[PLATE], 1);

 const pool = workshop.photoPool();
 const index = pool.indexOf(photo);
 assert.ok(index >= 0, 'el continente entra al conjunto al desbloquear una región');
 const rolls = [0, (index + 0.5) / pool.length];
 assert.ok(workshop.runStudy(STUDY, h.now, () => rolls.shift()));
 const receipt = s.mec06.history.at(-1);
 assert.equal(receipt.photo.id, photo);
 assert.equal(receipt.photo.origin, destination);
 assert.equal(plates.available(), 0);
 assert.ok(regions.every(region => !s.regionsVisited?.[region.id]));
});
