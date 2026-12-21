'use strict';
// One workshop decision in paired copies. Keep the same dig, mode and seed.
const fs=require('fs'),z=require('zlib'),assert=require('assert/strict'),{game}=require('./e9-museum.cjs');
const dir='docs/bal01e10/',rows=[],{coat}=require('./e8-gear.cjs');
for(const [seed,day] of [[29,60],[31,60],[29,90]]){
 const data=JSON.parse(z.gunzipSync(fs.readFileSync(dir+'runs/CAND-E9-regular-'+seed+'-'+day+'.gz')));
 for(const prepare of [false,true]){
  const h=game(seed,data.save),s=h.g.state,g=h.g;
  const site=g.MUSEUM_DIG_SITES.filter(r=>g.canStartExcavation(r.id)).sort((a,b)=>b.skull-a.skull)[0];
  assert(site);const prev=s.money;
  const node=g.RESEARCH_NODES.find(r=>r.id==='n_equip_4');
  if(!s.purchases[node.id]&&g.canBuy(node))g.buyNode(node.id);
  const missing={...h.e8.card(coat).missing};
  if(prepare&&!s.inventory.engranaje&&g.canCraft('engranaje'))g.craftItem('engranaje');
  const after={...h.e8.card(coat).missing};
  if(!s.inventory[coat]&&g.canCraft(coat))g.craftItem(coat);
  if(s.inventory[coat])g.equipItem(coat);
  const before=s.money,job=h.dig(site.id,'P3','estandar');
  assert.equal(before-s.money,job.cost.money);
  const reload=game(seed,h.e6.exportData());
  const saved=reload.e6.l.records[job.id];assert.equal(saved.cost.money,job.cost.money);
  assert.equal(reload.g.state.money,s.money);
  rows.push({seed,day,prepare,missing,after,coat:s.equipment.torso===coat,site:site.id,invest:prev-before,cost:job.cost.money,rng:job.seed,seconds:job.duration/1000});
 }
 const [a,b]=rows.slice(-2);
 assert.equal(a.rng,b.rng);assert.equal(a.seconds,b.seconds);
 assert.equal(b.cost,b.coat?Math.ceil(a.cost*.95):a.cost);
}
fs.writeFileSync(dir+'taller.json',JSON.stringify(rows,null,1)+'\n');
console.table(rows);
