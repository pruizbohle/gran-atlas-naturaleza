'use strict';
const {prepare,credit,modes,rewards,variants}=require('./e6-rewards.cjs'),assert=require('node:assert/strict'),fs=require('fs');
const h=require('./e5b-plan.cjs')('B-INT',29).game(1e12),{g}=h,s=g.state;
s.upgrades.shipyard=true;const region=s.currentRegion;
assert.throws(()=>prepare(h,'mod_intermedia','flora',region),/investigación/);
for(const m of Object.values(modes))s.purchases[m.inv]=1;
assert.throws(()=>prepare(h,'mod_extendida','regional',g.REGIONS[2].id),/visitada/);
s.purchases.n_exp_oc=1;s.equipment.necklace='shell_necklace';
const na=g.REGIONS.find(r=>r.continent==='Norteamérica');s.regionsVisited[na.id]=true;
s.discovered[g.REGIONS[0].species[0]]=true;
let rows=[];
for(const [mode,m] of Object.entries(modes))for(const target of Object.keys(m.obj||{}))for(const variant of Object.keys(variants)){
 const job=prepare(h,mode,target,region,variant),c=job.config;
 assert.equal(c.money,Math.round(m.ret*1.05));assert.equal(job.cost.money,Math.ceil(m.costeL*(m.orden<4?.9:.8)));
 const iterations=2000;let items=0,collect=0,ev=0,rare=0;
 for(let seed=0;seed<iterations;seed++){
  const r=rewards({...job,seed:Math.imul(seed,2654435761)});
  for(const [id,n] of Object.entries(r.items)){assert(g.ITEMS[id]);items+=n}
  for(const id in r.collectibles){assert(g.ITEMS[id]?.beta);collect++}
  ev+=Object.values(r.evidence).reduce((a,b)=>a+b,0);rare+=r.special.length;
 }
 rows.push({mode,target,variant,seconds:job.duration/1000,L:job.cost.money,K:job.cost.knowledge,netL:c.money-job.cost.money,netK:c.knowledge-job.cost.knowledge,
  materials:items/iterations,pool:c.pool.length,collect:collect/iterations,evidence:ev/iterations,rare:rare/iterations,cart:c.cart,expected:c.cart*c.rate,perHour:c.cart*c.rate*3600000/job.duration});
}
const job=prepare(h,'mod_gran','cartografico',region);
job.config.rate=1;job.seed=1;
const id=job.config.map;
s.inventory[id]=9;assert.equal(credit(h,job).maps[id],1);
assert.equal(credit(h,job).attempts,0);
s.inventory[id]=0;assert.equal(credit(h,job).maps[id],3);assert.equal(credit(h,job).maps[id],3);
assert.equal(s.inventory[id],6);
fs.writeFileSync('docs/bal01e6/recompensas.json',JSON.stringify(rows,null,1)+'\n');
