'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');

test('MEC-09E release · identidad 5.7.0 Beta, catálogo visual y canal ordinario sin GM',()=>{
 const version='5.7.0';
 const pkg=require('../package.json'),lock=require('../package-lock.json'),release=require('../www/atlas-release.json');
 for(const actual of [pkg.version,lock.version,lock.packages[''].version,release.version])assert.equal(actual,version);
 assert.equal(release.build,'MEC-09E');
 assert.equal(release.channel,'beta');
 assert.equal(release.v570.apk,false);
 assert.deepEqual(release.v570.languages,['es','en']);
 assert.deepEqual(release.int01,{collectibles:431,campStages:30,campWebP:60,campBackdrop:'img/campamento-art-camp-03.webp'});
 const index=fs.readFileSync('www/index.html','utf8');
 assert.match(index,/name="atlas-version" content="5\.7\.0"/);
 assert.match(index,/src="js\/mec09e-i18n\.js"/);
 assert.doesNotMatch(index,/gm-private|gm-open/);
 assert.match(fs.readFileSync('www/js/save-manager.js','utf8'),/gameVersion: '5\.7\.0'/);
 const manifest=require('../www/atlas-integrity.json');
 assert.equal(manifest.version,version);
 assert.ok(manifest.files['js/mec09e-i18n.js']);
 assert.ok(!manifest.files['gm-private.css']);
});
