'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {make} = require('./helpers/mec01-game.cjs');
const visitAll=require('./helpers/bal02-visit.cjs'); // BAL-02 B3: etapas visitadas.

const KEY = 'gran_atlas_v05';
const START = Date.UTC(2027, 11, 31, 23, 59);
const HOUR = 3600000;
const copy = value => JSON.parse(JSON.stringify(value));

function game({now = START, store, rng = () => 0} = {}) {
 const h = make({full: true, headless: true, now, store, rng});
 h.window.confirm = () => true;
 if (!store) visitAll(h);
 return {h, g: h.g, s: h.g.state};
}

test('MEC-09D §33 A · un material de un encuentro real se consume al fabricar y equipar', () => {
 const {h, g, s} = game();
 s.upgrades.specimenDrops = 1; // Preparación sintética aislada: gabinete ya investigado.
 const region = g.REGIONS.find(r => r.id === s.currentRegion);
 let witness;
 for (const habitat of region.habitats) for (const time of ['amanecer', 'dia', 'atardecer', 'noche']) {
  const species = g.eligibleSpecies(region.id, habitat, time, s.season)[0];
  const material = g.SPECIES_DROPS[species];
  const recipe = Object.keys(g.RECIPES).find(id => g.ITEMS[id].slot && g.RECIPES[id].requires[material]);
  if (material && recipe) witness = {habitat, time, species, material, recipe};
 }
 assert.ok(witness, 'hay una receta de equipo con material de la región inicial');
 const {habitat, time, species, material, recipe} = witness;
 Object.assign(s, {habitat, time});
 const ingredients = g.RECIPES[recipe].requires;
 for (const [id, qty] of Object.entries(ingredients)) s.inventory[id] = id === material ? 0 : qty;
 for (let i = 0; i < ingredients[material]; i++) {
  h.now += 4000;
  g.encounter('manual', h.now);
  assert.equal(s.inventory[material], i + 1);
 }
 assert.ok(s.sightings[species] > 0);
 assert.equal(g.craftItem(recipe), true);
 assert.equal(g.craftItem(recipe), false);
 assert.ok(Object.keys(ingredients).every(id => s.inventory[id] === 0));
 g.equipItem(recipe);
 assert.equal(s.equipment[g.ITEMS[recipe].slot], recipe);
 assert.equal(game({now: h.now, store: {...h.store}}).s.equipment[g.ITEMS[recipe].slot], recipe);
});

test('MEC-09D §33 B–C · expedición, compra, intercambio, gabinete y registro en la misma partida', () => {
 const source = fs.readFileSync('docs/mec09c/saves/D-final-mec09b.json', 'utf8');
 const {h, g, s} = game({store: {[KEY]: source}});
 const market = h.x.AtlasMEC03Actions;
 const catalog = h.x.AtlasMEC03Catalog;
 assert.ok(g.sail('coast'));
 const job = s.voyages.at(-1);
 h.now = job.endAt + 1;
 assert.ok(g.processVoyages(h.now) > 0);
 assert.ok(s.collectibleFinds.some(find => find.source === 'expediciones' && find.activityId === job.id));
 assert.equal(g.processVoyages(h.now), 0);

 let order, barter;
 for (let period = 0; period < 30 && !order; period++) {
  const offers = market.market().offers;
  barter = offers.find(offer => offer.kind === 'intercambio' && !offer.done);
  if (barter) order = offers.find(offer => offer.kind === 'compra' && !offer.done && !h.M.discovered(s, offer.piece));
  if (!order) h.now += 72 * HOUR;
 }
 assert.ok(order && barter);
 const piece = catalog.pieces[order.piece];
 const collection = h.A.catalog.collections.get(piece.collection);
 assert.ok(collection.ids.includes(order.piece));
 // Condición de borde sintética: dejar solo la pieza que ofrece la Caravana.
 for (const id of collection.ids) if (id !== order.piece && !h.M.discovered(s, id)) g.addInventory(id, 1);
 assert.equal(collection.ids.filter(id => h.M.discovered(s, id)).length, collection.ids.length - 1);
 const beforePurchase = {money: s.money, stock: s.inventory[order.piece] || 0};
 assert.ok(market.executeOffer(order.id));
 assert.equal(s.money, beforePurchase.money - order.price);
 assert.equal(s.inventory[order.piece], beforePurchase.stock + 1);
 assert.ok(collection.ids.every(id => h.M.discovered(s, id)));
 assert.equal(market.executeOffer(order.id), false);

 const candidates = Object.values(catalog.pieces).filter(item =>
  (!barter.give.cabinet || item.cabinet === barter.give.cabinet) &&
  (!barter.give.collection || item.collection === barter.give.collection) &&
  item.id !== barter.piece && item.rarity >= barter.give.minRarity);
 assert.ok(candidates.length);
 g.addInventory(candidates[0].id, barter.give.count + 2);
 const plan = market.offerPlan(barter);
 assert.ok(plan);
 const beforeBarter = copy(s.inventory);
 assert.ok(market.executeOffer(barter.id));
 for (const [id, amount] of Object.entries(plan.give)) {
  assert.equal(s.inventory[id], beforeBarter[id] - amount);
  assert.ok(h.M.discovered(s, id));
 }
 assert.equal(market.executeOffer(barter.id), false);

 const shown = market.stock(order.piece).exhibited;
 if (!shown) {
  const rows = s.museum.cabinets[piece.cabinet] || [];
  if (rows.length >= h.A.cabinetSlots()) h.A.mec01('mec01-cab-withdraw', rows[0]);
  h.A.mec01('mec01-cab-expose', order.piece);
  assert.equal(market.stock(order.piece).exhibited, 1);
 }
 assert.equal(market.stock(order.piece).available, s.inventory[order.piece] - 1);
 const rank = h.x.AtlasMEC04.rank(s);
 const prestige = s.prestige;
 g.achievementFlush3360();
 assert.equal(s.prestige, prestige);
 const again = game({now: h.now, store: {...h.store}});
 assert.equal(again.h.x.AtlasMEC04.rank(again.s), rank);
 assert.ok(collection.ids.every(id => again.h.M.discovered(again.s, id)));
 assert.equal(again.h.x.AtlasMEC03Actions.stock(order.piece).exhibited, 1);
});

test('MEC-09D §33 D · el indicio de una prospección habilita la misma tirada de Campo', () => {
 const {h, g, s} = game();
 const relic = g.MUSEUM_RELICTS[0];
 Object.assign(s, {money: 1e6, knowledge: 1e6}); // Financiación de arnés.
 s.regionUnlocked[relic.region] = true;
 const spot = {currentRegion: relic.region, habitat: relic.habitats[0], time: relic.times[0]};
 const [initial, withLead] = g.RELICT_DISCOVERY_RATES;
 const roll = () => (initial + withLead) / 2;
 assert.equal(g.searchRelictInField('manual', START, spot, roll), null);
 assert.ok(g.startRelictSurvey(relic.id, START));
 const job = s.museum.relictSurveys.at(-1);
 h.now = job.endAt + 1;
 assert.ok(g.collectRelictSurvey(job.id, h.now, () => 0));
 assert.equal(g.museumRelictOwned(relic.id), false);
 assert.equal(g.relictLeadCount(relic.id), 1);
 assert.equal(g.searchRelictInField('manual', h.now, spot, roll)?.id, relic.id);
 assert.equal(g.searchRelictInField('manual', h.now + 1, spot, () => 0), null);
});

for (const hours of [8, 72]) {
 test('MEC-09D §33 E · ' + hours + ' h cruzando el año, fallo al liquidar y reinicio con tres actividades', () => {
  const {h, g, s} = game();
  Object.assign(s, {money: 1e6, knowledge: 1e6, prestige: 100});
  s.upgrades.shipyard = 1;
  assert.ok(g.sail('coast'));
  assert.ok(g.startTrade3300('coastal_trade'));
  assert.ok(g.startExcavation('british_cliffs', START));
  const [voyage] = s.voyages;
  const [trade] = s.commerce.jobs;
  const [excavation] = s.museum.excavations;
  const now = START + hours * HOUR;
  assert.ok([voyage, trade, excavation].every(job => job.endAt <= now));
  const durable = {...h.store};

  const failed = game({now, store: {...durable}});
  // La carga inicial puede normalizar accesos previamente ganados por prestigio.
  const beforeFailedWrites = failed.h.store[KEY];
  failed.h.localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
  failed.h.tick();
  assert.equal(failed.s.voyages[0].id, voyage.id);
  assert.equal(failed.s.commerce.jobs[0].id, trade.id);
  assert.equal(failed.g.collectExcavation(excavation.id, now, () => 0), false);
  assert.equal(failed.h.store[KEY], beforeFailedWrites);

  const recovered = game({now, store: {...failed.h.store}});
  recovered.h.tick();
  assert.equal(recovered.s.voyages.length, 0);
  assert.equal(recovered.s.commerce.jobs.length, 0);
  assert.equal(recovered.s.museum.voyagesCompleted, 1);
  assert.equal(recovered.s.commerce.history.filter(row => row.id === trade.id).length, 1);
  assert.equal(recovered.s.museum.excavationHistory.filter(row => row.jobId === excavation.id).length, 1);
  assert.equal(recovered.g.collectExcavation(excavation.id, now, () => 0), false);
  const paid = copy(recovered.s.inventory);
  const restart = game({now, store: {...recovered.h.store}});
  restart.h.now = START - HOUR;
  restart.h.tick();
  restart.h.now = now + 1000;
  restart.h.tick();
  assert.equal(restart.g.collectExcavation(excavation.id, restart.h.now, () => 0), false);
  assert.equal(restart.s.museum.voyagesCompleted, 1);
  assert.equal(restart.s.commerce.history.filter(row => row.id === trade.id).length, 1);
  assert.deepEqual(copy(restart.s.inventory), paid);
 });
}

test('MEC-09D §33 estrés · 1.000 especies, 431 piezas en grandes cantidades y 32 colecciones tras recargar', () => {
 const source = fs.readFileSync('docs/mec09c/saves/D-final-mec09b.json', 'utf8');
 const {h, g, s} = game({store: {[KEY]: source}});
 const catalog = h.A.catalog;
 const quantity = 1_000_000;
 // Inventario sintético dentro del arnés. El progreso zoológico es el del controlador MEC-09B.
 for (const id of catalog.pieces) g.addInventory(id, quantity);
 assert.equal(Object.values(s.discovered).filter(Boolean).length, 1000);
 assert.equal(catalog.collections.size, 32);
 assert.equal(catalog.pieces.length, 431);
 g.achievementMark3360('collections');
 assert.ok(g.persist());
 assert.ok(s.achievements.unlocked.pieces_431);
 const again = game({store: {...h.store}});
 assert.ok(again.s.achievements.unlocked.pieces_431);
 assert.ok([...catalog.collections.values()].every(c => c.ids.every(id => again.h.M.discovered(again.s, id))));
 assert.deepEqual(copy(again.s.inventory), copy(s.inventory));
 assert.deepEqual(copy(again.s.museum.cabinets), copy(s.museum.cabinets));
});

test('MEC-09D §33 F · la edición civil distingue visita completada, abandono y vencimiento', () => {
 for (const outcome of ['cobrado', 'abandonado', 'caducado']) {
  const {h, g, s} = game();
  const calendar = h.x.AtlasMEC08;
  const rules = h.x.AtlasMEC08Actions;
  const edition = calendar.occurrence(calendar.EVENTS_BY_ID['ano-nuevo'], 2028);
  const contract = 'ev-' + edition.id;
  const region = g.REGIONS.find(r => r.continent === 'Europa' && r.id !== s.currentRegion && !s.regionsVisited[r.id]);
  s.regionUnlocked[region.id] = true;
  assert.ok(!s.regionsVisited[region.id]);
  h.now = edition.start - 1;
  assert.equal(rules.acceptEvent(edition.id, h.now), false);
  h.now++;
  assert.ok(rules.acceptEvent(edition.id, h.now));
  const accepted = s.mec08.contracts.find(row => row.id === contract);
  assert.equal(accepted.objectives[0].metric, 'visitedAll');
  if (outcome === 'abandonado') assert.ok(rules.abandon(contract, h.now));
  if (outcome === 'cobrado') {
   h.now = edition.end - 1;
   g.setRegion(region.id);
   assert.ok(s.regionsVisited[region.id]);
   rules.syncContracts(h.now);
   assert.equal(s.mec08.contracts.find(row => row.id === contract).status, 'completado');
  }
  h.now = edition.end + 1;
  h.tick(); // Punto normal de actualización y persistencia del calendario.
  const before = {money: s.money, knowledge: s.knowledge};
  assert.equal(rules.claim(contract, h.now), outcome === 'cobrado');
  assert.equal(rules.claim(contract, h.now), false);
  assert.equal(s.money, before.money + (outcome === 'cobrado' ? accepted.reward.money : 0));
  assert.equal(s.knowledge, before.knowledge + (outcome === 'cobrado' ? accepted.reward.knowledge : 0));
  const restored = game({now: h.now, store: {...h.store}});
  assert.equal(restored.s.mec08.editions[edition.id].status, outcome);
  assert.equal(restored.h.x.AtlasMEC08Actions.claim(contract, h.now), false);
 }
});

test('MEC-09D §33 H · investigación, mapa fabricado y acceso a Asia por las compuertas vigentes', () => {
 const {h, g, s} = game();
 // BAL-02 B3: aún sin Asia entre las etapas visitadas.
 s.regionsVisited = {}; visitAll(h, ['Asia', 'África', 'Norteamérica', 'Sudamérica', 'Oceanía', 'Polos', 'Océanos', 'Océanos profundos', 'Fosas abisales']);
 Object.assign(s, {money: 1e6, knowledge: 1e6, prestige: 1000});
 const target = g.REGIONS.find(region => region.continent === 'Asia');
 const research = g.RESEARCH_NODES.find(node => node.id === 'asia_1');
 const startRegion = s.currentRegion;
 assert.ok(target && research);
 assert.equal(g.buyNode(research.id), false);
 g.unlockRegion(target.id);
 g.setRegion(target.id);
 assert.equal(s.currentRegion, startRegion);
 assert.ok(!s.regionUnlocked[target.id]);

 function purchasePrerequisites(id) {
  const node = g.RESEARCH_NODES.find(row => row.id === id);
  assert.ok(node);
  if (node.req) purchasePrerequisites(node.req);
  assert.ok(g.buyNode(id), id);
 }
 purchasePrerequisites(research.req);
 assert.equal(g.buyNode(research.id), false, 'la cadena científica no sustituye el mapa');
 const pieces = g.RECIPES.asia_map.requires.asia_map_piece;
 g.addInventory('asia_map_piece', pieces - 1);
 assert.equal(g.craftItem('asia_map'), false);
 g.addInventory('asia_map_piece', 1); // Fragmentos preparados en el arnés.
 assert.ok(g.craftItem('asia_map'));
 assert.ok(g.buyNode(research.id));
 assert.equal(s.inventory.asia_map, 1);
 assert.equal(s.inventory.asia_map_piece, 0);
 assert.ok(!s.regionsVisited[target.id]);
 g.unlockRegion(target.id);
 assert.ok(s.regionUnlocked[target.id]);
 assert.ok(!s.regionsVisited[target.id]);
 g.setRegion(target.id);
 assert.ok(s.regionsVisited[target.id]);
 const restored = game({now: h.now, store: {...h.store}});
 assert.equal(restored.s.currentRegion, target.id);
 assert.ok(restored.s.purchases[research.id]);
 assert.equal(restored.s.inventory.asia_map, 1);
});
