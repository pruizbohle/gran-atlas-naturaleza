'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const { createHash } = require('node:crypto');
const { harness } = require('./helpers/live-game.cjs');

const readSource = name => fs.readFileSync('www/js/' + name + '.js', 'utf8');
const fields = ['scientificName', 'group', 'period', 'diet', 'dimensions', 'distribution', 'description', 'anatomy'];
const settings = {
 museum3270: true,
 gameSource: readSource('paleo-science-ux02f') + '\n' + readSource('iconography-v530') + '\n' + readSource('app'),
 bridge: '\nwindow.__atlasTest={science:globalThis.AtlasPaleoScienceUX02F,museum:globalThis.AtlasMuseumUI,PALEO01_CATALOG, MUSEUM_FOSSIL_RECIPES, museumModalModel3270, museumToken3270, renderMuseum, renderItemArt, get state(){return state;}};\n})();'
};

test('UX-02F presenta las 30 fichas científicas plegadas dentro de los diálogos del Museo', () => {
 const {window} = harness({}, null, settings);
 const game = window.__atlasTest;
 const {science:data, museum} = game;
 assert.deepEqual(Object.keys(data), Array.from(game.PALEO01_CATALOG.keys()));
 for(const [id, facts] of Object.entries(data)){
  for(const field of fields)assert.ok(facts[field]?.trim(), id + ' ' + field);
  assert.equal(facts.scientificName, game.PALEO01_CATALOG.get(id).genus);
  assert.ok(facts.sources.length >= 2, id);
  for(const source of facts.sources)assert.equal(new URL(source.url).protocol, 'https:');
  const token = game.museumToken3270('recipe', id);
  const model = game.museumModalModel3270(token);
  assert.equal(model.science, facts);
  assert.match(museum.modal(model), /<details class="m27-modal-materials m27-scientific">/);
  assert.match(museum.modal(model), /Distribución fósil/);
 }
 game.state.museumView = 'fossils';
 assert.doesNotMatch(game.renderMuseum(), /Ficha científica/);
});

test('UX-02F enlaza cinco ilustraciones distintas desde el motor de objetos y la precarga', () => {
 const {window} = harness({}, null, settings);
 const game = window.__atlasTest;
 const integrity = JSON.parse(fs.readFileSync('www/atlas-integrity.json')).files;
 const ids = ['fossil_vertebra','fossil_hollow_bone','fossil_bony_fin','fossil_feather_impression','fossil_cranial_crest'];
 const hashes = new Set();
 for(const id of ids){
  const url = 'iconoteca/arte/' + id + '.webp';
  const bytes = fs.readFileSync('www/' + url);
  const digest = createHash('sha256').update(bytes).digest('hex');
  hashes.add(digest);
  assert.deepEqual(integrity[url], [bytes.length, digest]);
  assert.ok(game.renderItemArt(id).includes(url), id);
  const token = game.museumToken3270('recipe', id);
  assert.ok(game.museumModalModel3270(token).art.includes(url), id);
 }
 assert.equal(hashes.size, ids.length);
 assert.ok(integrity['js/paleo-science-ux02f.js']);
});
