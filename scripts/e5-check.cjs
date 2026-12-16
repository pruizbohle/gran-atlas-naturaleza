'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),{info}=require('./e5-policy.cjs');
const dir='docs/bal01e5/';
const save=(f,x)=>fs.writeFileSync(dir+f+'.json',JSON.stringify(x,null,2)+'\n');
const summary=[];
for(const id of ['P1','P2','P3','DOS']){
 const name=id+'-regular-29.json';
 const x=JSON.parse(fs.readFileSync(dir+'pilotos/'+name));
 assert.equal(x.day,10);
 const rows=Object.values(x.exposure);
 for(const key of info)assert.ok(!x.exposure[key].buy);
 for(const s of x.sessions)assert.ok(s.limit>=s.chosen);
 for(const r of rows.filter(r=>r.buy&&r.reason!=='inicial'))assert.ok(r.possible<=r.buy&&r.consult<=r.buy);
 const v=x.curve.at(-1);
 summary.push({id,available:rows.filter(r=>r.available).length,possible:rows.filter(r=>r.possible).length,consult:rows.filter(r=>r.consult).length,decisions:x.sessions.reduce((n,s)=>n+s.chosen,0),...v});
}
assert.ok(summary.some(v=>v.levels.shipyard>1&&v.exhibits&&v.research>11));
save('politicas',summary);
