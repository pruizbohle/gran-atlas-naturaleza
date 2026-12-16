'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const {make}=require('../tests/helpers/mec01-game.cjs');
const {variant}=require('./bal01e-engine.cjs');
const source=fs.readFileSync('www/js/app.js','utf8');
const {g,window}=make({headless:true,full:true,app:source.replace(/\n\}\)\(\);\s*$/,
 '\nwindow.atlasCalibration=()=>compileAtlas();\n})();\n')});
const {catalog}=g.AtlasBeta560Actions;
const nodes=execFileSync('git',['show','61467868:docs/bal01d/catalogo-investigaciones.csv'],{encoding:'utf8'}).trim().split(/\r?\n/).slice(1);
const counts={species:Object.keys(g.SPECIES).length,regions:g.REGIONS.length,
 collectibles:catalog.pieces.length,collections:catalog.collections.size,
 mounts:g.MUSEUM_FOSSIL_RECIPES.filter(r=>r.unique).length,legendary:g.LEGENDARY_SPECIMENS.length,
 relics:g.MUSEUM_RELICTS.length,research:g.RESEARCH_NODES.length,proposedConceptual:nodes.length};
assert.deepEqual(counts,{species:1000,regions:125,collectibles:431,collections:32,mounts:30,legendary:30,relics:20,research:57,proposedConceptual:104});
// Isolate the repeated command at its documented threshold. This is synthetic state.
for(const id of Object.keys(g.SPECIES).slice(0,20))g.state.published[id]=true;
g.state.knowledge=1500;
const before=g.state.prestige;
for(let i=0;i<4;i++)window.atlasCalibration();
assert.equal(g.state.prestige-before,3);
assert.equal(g.state.knowledge,0);
const tree=execFileSync('git',['rev-parse','HEAD:www'],{encoding:'utf8'}).trim();
assert.equal(tree,execFileSync('git',['rev-parse','f999f694:www'],{encoding:'utf8'}).trim());
console.log(JSON.stringify({tree,counts,atlasRepeat:{synthetic:true,attempts:4,credits:3,knowledgePerCredit:500},
 configurationHashes:Object.fromEntries(Object.keys(require('../docs/bal01e/configuraciones.json').scenarios).map(id=>[id,variant(id).configurationHash]))},null,2));
