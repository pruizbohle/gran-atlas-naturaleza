'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),L=require('./e6-ledger.cjs'),{hours,queue,capacity}=require('./e6-queue.cjs');
const hour=3600000,rows=[];
function fixture(bonus=0){
 const s={money:1000,knowledge:1000,inventory:{ink:100},purchases:{}},l=L.ledger();
 const q=queue(l,s,{seed:29,slots:f=>1,limit:f=>capacity(5,bonus).total,credit:j=>{s.money+=5;return {money:5}}});
 const plan=t=>q.plan({duration:t*hour,facility:'Astillero',mode:'ensayo',target:'serie',cost:{money:100,knowledge:60,items:{ink:3}}},0);
 return {s,l,q,plan};
}
for(const cap of [8,10,12])for(const a of [8,10,12,24,48,72,168]){
 const {s,q,l,plan}=fixture();
 if(cap>8)s.purchases.n_auxiliar_1=1;
 if(cap>10)s.purchases.n_auxiliar_3=1;
 assert.equal(hours(L.copy(s)),cap);
 const jobs=[8,12,24,12].map(plan);
 q.tick(a*hour);
 const count=[8,20,44,56].filter(x=>x<=a).length;
 assert.equal(s.money,600+count*5);assert.equal(jobs[1].start,8*hour);
 assert.equal(q.tick(a*hour-1),false);q.tick(a*hour);assert.equal(s.money,600+count*5);
 rows.push({cap,absence:a,passive:Math.min(hours(s),a),museum:Math.min(8,a),completed:count,running:l.running.length,waiting:l.pending.length});
}
const {q,l,s,plan}=fixture();
let [a,b,c,d]=[8,12,24,8].map(plan);
assert.throws(()=>plan(1),/cola/);q.reorder('Astillero',[d.id,b.id,c.id]);
assert(q.cancel(b.id,0));assert.equal(s.money,700);assert.equal(s.inventory.ink,91);
assert(!q.cancel(a.id,hour));assert(q.cancel(a.id,2*hour,true));assert.equal(s.money,775);assert.equal(s.inventory.ink,93);assert.equal(d.start,2*hour);
q.tick(40*hour);assert(!q.cancel(d.id,40*hour,true));assert.equal(s.money,785);
const exact=fixture();exact.s.money=100;exact.plan(1);assert.throws(()=>exact.plan(1),/recursos/);
const day=fixture();const big=day.plan(24);day.q.tick(24*hour);assert.equal(big.phase,'liquidada');
for(const t of [8,12,24]){
 const f=fixture();const j=f.plan(t);f.plan(t);f.plan(t);
 for(let m=1;m<=72*60;m++)f.q.tick(m*60000);
 assert.equal(f.s.money,715);assert.equal(j.end,t*hour);
}
fs.writeFileSync('docs/bal01e6/ausencias.json',JSON.stringify(rows,null,1)+'\n');
