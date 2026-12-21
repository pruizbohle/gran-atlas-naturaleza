'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '../..');
const keys = ['gran_atlas_v05','gran_atlas_backup_pre_bal02_v1', 'gran_atlas_backup_before_update', 'gran_atlas_backup_pre_import_v301',
 'gran_atlas_restore_receipt_v34', 'gran_atlas_v07_backup_before_v08','gran_atlas_language_v570'];

function replaceOnce(source, original, replacement) {
 assert.equal(source.split(original).length, 2, 'Ancla GM ausente o repetida: '+original);
 return source.replace(original, () => replacement);
}

function transformApp(source) {
 const guard = "const acceptsSaveChannel=save=>!Object.hasOwn(save,'gmTest');";
 source = replaceOnce(source, guard, fs.readFileSync(path.join(__dirname,'gm-clock.js'),'utf8'));
 source = replaceOnce(source, '    money:420, knowledge:0, prestige:0, helpers:0, books:0,',
  '    gmTest: gmFresh(),\n    money:420, knowledge:0, prestige:0, helpers:0, books:0,');
 source = replaceOnce(source, 'function totalSightings(){return Object.values(state.sightings).reduce((a,b)=>a+b,0)}',
  'function totalSightings(){return gmRealSightings()+state.gmTest.synthetic;}');
 const end = '\nrender();\n})();';
 return replaceOnce(source, end, '\n'+fs.readFileSync(path.join(__dirname,'gm-panel.js'),'utf8')+end);
}

function transformSaveManager(source) {
 source = replaceOnce(source, "const FORMAT = 'el-gran-atlas-save';","const FORMAT = 'el-gran-atlas-gm-save';");
 source = replaceOnce(source, "const acceptsSaveChannel=data=>!Object.hasOwn(data,'gmTest');",
  'const acceptsSaveChannel=data=>data.gmTest?.schema===1;');
 source = replaceOnce(source, '    safeKeys(parsed);', "    safeKeys(parsed);\n    if(parsed?.format!==FORMAT)throw new Error('Solo se admiten respaldos de Game Master.');");
 return source.replace('el-gran-atlas-partida-', 'el-gran-atlas-partida-gm-');
}

function build(out) {
 execFileSync(process.execPath,[path.join(root,'scripts/build-preview-mec09d.cjs'),out,'--label','MEC-09E · Preview GM'],{cwd:root,stdio:'inherit'});
 const index = path.join(out,'index.html');
 let app = path.join(out,'js/app.js');
 fs.writeFileSync(app,transformApp(fs.readFileSync(app,'utf8')));
 const manager=path.join(out,'js/save-manager.js');
 fs.writeFileSync(manager,transformSaveManager(fs.readFileSync(manager,'utf8')));
 // Sustituye los literales ya aislados por el canal GM exclusivo. La preview ordinaria permanece separada.
 for(const entry of fs.readdirSync(out,{recursive:true})) {
  if(!/\.(js|html)$/.test(entry))continue;
  const file=path.join(out,entry);
  const previous=fs.readFileSync(file,'utf8');
  let updated=previous;
  for(const key of keys)updated=updated.replaceAll(key+'_preview_mec09d',key+'_gm_mec09e');
  if(updated!==previous)fs.writeFileSync(file,updated);
 }
 const copy = fs.readFileSync(index,'utf8');
 fs.writeFileSync(index,copy.replace('</head>','<link rel="stylesheet" href="gm-private.css">\n</head>'));
 fs.copyFileSync(path.join(__dirname,'gm-private.css'),path.join(out,'gm-private.css'));
 for(const [label,name] of Object.entries({intermedia:'B-intermedia',avanzada:'C-avanzada',final:'D-final-mec09b'})){
  const scenario=JSON.parse(fs.readFileSync(path.join(root,'docs/mec09c/saves',name+'.json'),'utf8'));
  delete scenario.naturalistProfile3430;
  for(const id of ['naturalist_vest','exploration_jacket','waterproof_coat','advanced_expedition_coat'])scenario.inventory[id]=1;
  fs.writeFileSync(path.join(out,'gm-'+label+'.json'),JSON.stringify(scenario));
 }
 const manifest=path.join(out,'preview-mec09d.json');
 const metadata=JSON.parse(fs.readFileSync(manifest,'utf8'));
 Object.assign(metadata,{
  mode:'gm', files:metadata.files+4,
  storageKeys:keys.map(k=>k+'_gm_mec09e'),
  note:'Variante de pruebas GM. Usa un formato de respaldo exclusivo y bloquea instalación PWA.'
 });
 fs.writeFileSync(manifest,JSON.stringify(metadata,null,2)+'\n');
}

if(require.main===module){
 if(!process.argv[2])throw new Error('Indica el directorio de salida externo.');
 build(path.resolve(process.argv[2]));
}
module.exports={transformApp,transformSaveManager,build};
