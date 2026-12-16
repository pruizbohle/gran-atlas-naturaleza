'use strict';
const fs=require('fs'),assert=require('node:assert/strict'),{nodes,patch,rate}=require('./e6-economy.cjs');
const dir='docs/bal01e6/',save=(n,r)=>fs.writeFileSync(dir+n+'.json',JSON.stringify(r,null,1)+'\n');
const base=Date.UTC(2027,2,1),prior=require('./e5b-plan.cjs')('B-INT',29);
const h=require('./e5-model.cjs').game('INT',29,base,undefined,app=>patch(prior.extend(app),'SCI',base,true));
const {g}=h,s=g.state;
assert.equal(g.RESEARCH_NODES.length,97);
for(const n of nodes){
 const row=g.RESEARCH_NODES.find(r=>r.id===n.id);
 assert.equal(row.money,n.money);assert.equal(row.knowledge,n.knowledge);
 for(const dep of row.reqAll)assert(nodes.find(x=>x.id===dep).stage<=n.stage);
}
s.money=s.knowledge=10000;s.purchases.astillero=1;
const visit=c=>{const r=g.REGIONS.find((r,i)=>i&&h.window.e4.continent(r)===c);s.regionsVisited[r.id]=true};
visit('Europa');visit('Asia');
g.buyNode('n_logistica_1');assert(!s.purchases.n_logistica_1);
g.buyNode('d4_campanas');g.buyNode('d4_campanas');assert.equal(s.money,9655);assert.equal(s.knowledge,9740);
g.buyNode('n_logistica_1');assert(s.purchases.n_logistica_1);
save('catalogo',nodes.map(({id,nombre,stage,deps,money,knowledge,efecto})=>({id,nombre,stage,deps,money,knowledge,efecto})));
const grants=[],museum=[];
for(const count of [1,80,500]){
 s.discovered=Object.fromEntries(Object.keys(g.SPECIES).slice(0,count).map(i=>[i,true]));
 for(const profile of ['regular','intensivo'])for(const interval of [1,5,15,60]){
  const before=s.money;
  let requests=0;
  for(let session=0;session<(profile==='regular'?4:10);session++){
   h.now+=75*60000;
   for(let m=0;m<(profile==='regular'?10:15);m++){
    if(h.now-s.lastGrant>=interval*60000){g.requestGrant();requests++}
    h.now+=60000;
   }
  }
  grants.push({count,profile,interval,requests,paid:s.money-before});
 }
}
for(const slots of [3,7,12,18,25]){
 s.museum.exhibits=Object.fromEntries(Object.keys(g.SPECIES).sort((a,b)=>g.exhibitIncome(b)-g.exhibitIncome(a)).slice(0,slots).map(k=>[k,true]));
 for(const bonus of [false,true]){
  s.purchases.n_museo_1=bonus;s.upgrades.museumIncomeTier=+bonus;s.equipment.necklace=bonus?'museum_medallion':null;
  s.published=bonus?Object.fromEntries(Object.keys(g.SPECIES).map(k=>[k,true])):{};
  const perMinute=g.museumRate();museum.push({slots,bonus,perMinute,absence8:480*perMinute,fullDay:1440*perMinute});
 }
}
assert.deepEqual([0,120000,240000].map(n=>rate('SCI',0,n)),[.6,.45,.35]);
save('subvenciones',grants);save('galeria',museum);
