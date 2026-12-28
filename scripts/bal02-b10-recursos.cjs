'use strict';
const fs=require('node:fs'),{execFileSync}=require('node:child_process'),assert=require('node:assert/strict');
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32e6});
const files=ref=>git('ls-tree','-rlz',ref).split('\0').filter(Boolean).map(row=>{
 const [,sha,size,path]=row.match(/^\d+ blob (\w+)\s+(\d+)\t([\s\S]+)$/);
 return {sha,size:+size,path};
});
const graphics=p=>/\.(png|jpe?g|svg|webp|gif|avif|ico)$/i.test(p);
function measure(ref){
 const tree=files(ref),web=tree.filter(f=>f.path.startsWith('www/'));
 const manifest=JSON.parse(git('show',ref+':www/atlas-integrity.json'));
 function total(rows){return {archivos:rows.length,bytes:rows.reduce((n,f)=>n+f.size,0)};}
 const map=new Map();
 for(const f of web){if(!map.has(f.sha))map.set(f.sha,[]);map.get(f.sha).push(f);}
 const duplicated=[...map.values()].filter(a=>a.length>1);
 const result={version:git('rev-parse',ref).trim(),arbol:total(tree),www:total(web),graficos:total(web.filter(f=>graphics(f.path))),
  scripts:total(tree.filter(f=>f.path.startsWith('scripts/'))),documentacion:total(tree.filter(f=>f.path.startsWith('docs/'))),
  capturas:total(tree.filter(f=>f.path.startsWith('docs/')&&graphics(f.path))),pruebas:total(tree.filter(f=>f.path.startsWith('tests/'))),
  temporales:tree.filter(f=>/\.(tmp|log|bak|swp)$/.test(f.path)).map(f=>f.path),
  duplicadosWWW:{grupos:duplicated.length,...total(duplicated.flatMap(a=>a.slice(1)))},
  fueraDelManifiesto:web.filter(f=>!Object.hasOwn(manifest.files,f.path.slice(4))&&!Object.hasOwn(manifest.onDemand,f.path.slice(4))).map(f=>f.path)};
 const outside=result.fueraDelManifiesto;
 result.revisionGrafica=outside.filter(p=>p.startsWith('www/naturalist-art/review/')).length;
 result.fueraDelManifiesto=outside.filter(p=>!p.startsWith('www/naturalist-art/review/'));
 result.duplicadosWWW.rutas=duplicated.map(group=>group.map(f=>f.path));
 for(const k of ['files','onDemand'])result[k]=total(Object.values(manifest[k]).map(([size])=>({size})));
 return result;
}
const before='bal02-cp9',after=process.argv[2]||'HEAD';
const delta=git('diff','--name-only',before,after,'--','www').trim().split('\n');
assert.ok(!delta.some(graphics));
assert.equal(git('diff','--name-only',before,after,'--','package*.json','android','.github'),'');
const report={criterio:'Bytes de blobs versionados por ruta. Duplicados por identidad de contenido en www, descontada la primera copia. No se infiere desuso por falta de referencia literal.',antes:measure(before),despues:measure(after),cambiosWWW:delta};
fs.writeFileSync('docs/bal02/B10-recursos.json',JSON.stringify(report,null,1)+'\n');
console.log(report.despues);
