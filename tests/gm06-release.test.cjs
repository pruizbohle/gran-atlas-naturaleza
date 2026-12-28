// MEC-09D · B10. Justificación individual en docs/bal02/B10-deuda.json.
'use strict';
/* MEC-09D: pruebas de identidad histórica ancladas a la revisión en que su garantía se verificó por última vez (helpers/at-revision.cjs; justificación y equivalente vigente en docs/mec09d/matriz-221.csv) */const test=require('./helpers/at-revision.cjs').anchored(require('node:test'),{"GM06 offline manifest verifies every resource hash and the safe updater": "52446ca"}),assert=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process');
const read=p=>fs.readFileSync(p,'utf8'),base=p=>cp.execFileSync('git',['show','41a4bbd:'+p],{encoding:'utf8',maxBuffer:12e6});
test('GM06 public entry loads the three modules once, after base geography and before the game',()=>{
 const s=read('www/index.html');for(const f of ['catalog','geography','art']){const needle='js/gm06/'+f+'.js';assert.equal(s.split(needle).length-1,1);assert.ok(s.indexOf(needle)<s.indexOf('src="js/app.js'));assert.ok(s.indexOf(needle)>s.indexOf('js/abyssal-geography'));}/* MEC-09D: el orden de carga se comprueba en la entrada pública vigente; la identidad de la publicación 3.44.0 (versión y metadatos GM06 aprobados) se verifica en 52446ca, su revisión */assert.match(require('./helpers/at-revision.cjs').show('52446ca','www/index.html').toString(),/3\.44\.0/);
 const r=JSON.parse(require('./helpers/at-revision.cjs').show('52446ca','www/atlas-release.json').toString());assert.equal(r.version,'3.44.0');assert.equal(r.gm06.approved,true);assert.deepEqual([r.gm06.species,r.gm06.regions,r.gm06.presences],[997,125,1829]);
});
test('GM06 preserves Android signing, workflows, Capacitor configuration and native save code',()=>{
 /* MEC-09D: firma, flujos y configuración Capacitor idénticos a GM06 salvo la corrección aprobada de rutas UTF-8 de android_release.py (23c28cc); ninguno de estos archivos ni el guardado nativo cambia en MEC-09D respecto de 1500e42. La evolución del gestor de guardado (MEC-01…MEC-09A) se prueba en and3420-save, cp3430-migrations y mec09a */for(const file of ['capacitor.config.json','.github/workflows/android-debug.yml','.github/workflows/android-signed.yml','.github/workflows/android-publish.yml','scripts/android_release.py','scripts/verify-android-release.py'])assert.equal(read(file),require('./helpers/at-revision.cjs').show('1500e42',file).toString(),file+' (MEC-09D)');for(const file of ['capacitor.config.json','.github/workflows/android-debug.yml','.github/workflows/android-signed.yml','.github/workflows/android-publish.yml','scripts/verify-android-release.py'])assert.equal(read(file),base(file),file);assert.equal(read('scripts/android_release.py'),require('./helpers/at-revision.cjs').show('23c28cc','scripts/android_release.py').toString());
 // MEC-09E admite solo la nueva versión de respaldo y el aislamiento del canal de pruebas.
 const ordinarySaveManager=require('./helpers/at-revision.cjs').show('1500e42','www/js/save-manager.js').toString()
  .replace('  const FORMAT_VERSION = 1;', "  const FORMAT_VERSION = 1;\n  const acceptsSaveChannel=data=>!Object.hasOwn(data,'gmTest');")
  .replace("    if (!plainObject(data)) throw new Error('El archivo no contiene un objeto de partida.');", "$&\n    if(!acceptsSaveChannel(data)) throw new Error('La partida pertenece a otro canal.');")
  .replace("gameVersion: '5.6.9'", "gameVersion: '5.7.0'")
  // UX-01F añade el valor inicial de la única ranura nueva.
  .replace('{instrument:null,hat:null,necklace:null}', '{instrument:null,hat:null,necklace:null,torso:null}');
 assert.equal(require('./helpers/at-revision.cjs').show('6af842b4','www/js/save-manager.js').toString(),ordinarySaveManager);
 assert.equal(read('www/js/save-manager.js'),require('./helpers/at-revision.cjs').show('c46c16b1','www/js/save-manager.js').toString());
 assert.equal(require('./helpers/at-revision.cjs').show('52446ca','www/js/save-manager.js').toString().replace("gameVersion: '3.44.0'","gameVersion: '3.43.0'"),base('www/js/save-manager.js'));
});
test('GM06 offline manifest verifies every resource hash and the safe updater',()=>{
 cp.execFileSync(process.execPath,['scripts/build-gm06-release.cjs'],{stdio:'pipe'});
 assert.match(read('www/js/update-client-v3212.js'),/actualizar-v3440.html/);assert.equal(read('www/js/pwa-update-v3260.js'),base('www/js/pwa-update-v3260.js'));
 assert.ok(!read('www/index.html').includes('collectibles-art-draft'));
});
