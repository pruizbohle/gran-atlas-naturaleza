'use strict';
// Sensitivity on a copy. No new elapsed time, activities, grants, or decisions.
const fs=require('node:fs'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const dir=process.argv[2]||'docs/bal01e6/runs',out=[];
for(const file of fs.readdirSync(dir).filter(x=>/^E6-INT-(casual|intensivo)-.*json.gz$/.test(x)).sort()){
 const saved=JSON.parse(zlib.gunzipSync(fs.readFileSync(dir+'/'+file)));
 const seed=+file.split('-')[3].split('.')[0];
 const h=require('./e6-plan.cjs')('E6-INT',seed).game(Date.UTC(2027,2,1),saved);
 const s=h.g.state;
 const before={segments:s.autoPending.length,K:s.knowledge,money:s.money};
 let passes=0;
 while(s.autoPending.length&&passes++<5000)h.e6.tick();
 assert.equal(s.autoPending.length,0);assert.equal(h.now,saved.time);
 out.push({file,segments:before.segments,passes,beforeK:before.K,additionalK:s.knowledge-before.K,additionalMoney:s.money-before.money,elapsed:0});
}
console.log(out);
if(!process.argv[2])fs.writeFileSync('docs/bal01e6/pendientes.json',JSON.stringify(out,null,1)+'\n');
