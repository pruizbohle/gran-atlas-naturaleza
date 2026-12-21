'use strict';
// Audit the immutable input, non-code assets and the complete release inventory.
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const digest=data=>require('node:crypto').createHash('sha256').update(data).digest('hex');
const base='6af842b49f48068e3062a571d40c354d87a2e24f';
const show=path=>execFileSync('git',['show',path],{maxBuffer:8e6});
const raw=show('bb658853dfb63d80d11b9b597e56e91deeeb4db1:docs/bal01e10/parametros.json');
assert.equal(digest(raw),'ebf92ddb9ef3035f100cd1ee2552f53baddf326b50570e141a7a9dc2bd4513a3');
const config=JSON.parse(raw);
assert.equal(config.length,386);
const reference=JSON.parse(show(base+':www/atlas-integrity.json'));
const current=JSON.parse(fs.readFileSync('www/atlas-integrity.json'));
for(const group of ['files','onDemand']){
 for(const [file,prior] of Object.entries(reference[group])){
  const data=fs.readFileSync('www/'+file);
  assert.deepEqual(current[group][file],[data.length,digest(data)],file);
  if(!/\.(js|html)$/.test(file))assert.deepEqual(current[group][file],prior,file);
 }
}
console.log('386 parámetros verificados. Recursos comprobados:',Object.keys(reference.files).length,Object.keys(reference.onDemand).length);
