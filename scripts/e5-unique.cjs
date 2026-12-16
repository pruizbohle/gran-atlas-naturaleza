'use strict';
const assert=require('assert/strict'),fs=require('fs'),{game,reconcile,configurations}=require('./e5-model.cjs');
const {awards,editions}=require('./e5-prestige.cjs');
const dir='docs/bal01e5/',save=(id,v)=>fs.writeFileSync(dir+id+'.json',JSON.stringify(v,null,2)+'\n');
const now=Date.UTC(2027,2,1),results=[];
for(const [prize,weights] of Object.entries(awards)){
 const id=prize==='E4'?'EDICIONES':prize,h=game(id,29,now),g=h.g,s=g.state,{scan}=h.window.e5;
 const complete=g.AtlasBeta560Actions.catalog.collections.values().next().value;
 const asia=g.REGIONS.find(r=>r.continent==='Asia');
 const fields={map:()=>s.craftedItems.asia_map=true,visit:()=>s.regionsVisited[asia.id]=true,
 collection:()=>{for(const k of complete.ids)s.collectionRegistry.pieces[k]=true},
 mount:()=>s.museum.collections[g.MUSEUM_FOSSIL_RECIPES.find(m=>m.unique).id]=true,
 relict:()=>s.museum.relicts[g.MUSEUM_RELICTS[0].id]=true,legendary:()=>s.legendaryFound[g.LEGENDARY_SPECIMENS[0].id]={}};
 for(const [kind,trigger] of Object.entries(fields)){
  const before=s.prestige;trigger();scan();assert.equal(s.prestige-before,weights[kind]);
  trigger();scan();assert.equal(s.prestige-before,weights[kind]);
  results.push({prize,kind,first:s.prestige-before,repeat:0});
 }
 s.knowledge=1e6;
 for(const r of g.REGIONS.slice(0,36))s.regionsVisited[r.id]=true;
 for(const n of g.RESEARCH_NODES.slice(0,26))s.purchases[n.id]=1;
 for(const ed of editions){
  for(const k of Object.keys(g.SPECIES).slice(0,ed.books-1))s.published[k]=true;
  const before=s.prestige,balance=s.knowledge;
  assert.ok(!h.window.e4.compile());
  s.published[Object.keys(g.SPECIES)[ed.books-1]]=true;
  assert.ok(h.window.e4.compile());assert.ok(!h.window.e4.compile());
  assert.equal(s.prestige-before,ed.points);assert.equal(balance-s.knowledge,ed.cost);
  results.push({prize,kind:ed.id,first:ed.points,repeat:0});
 }
 reconcile(s,h.window.audit);
 const reload=game(id,29,now,{gran_atlas_v05:JSON.stringify(s)});
 reload.window.e5.scan();assert.equal(reload.g.state.prestige,s.prestige);
 assert.ok(!reload.window.e4.compile());
}
const original=game('P2',29,now),a=original.g.state;
a.e4Edition=55;a.prestige=82;a.craftedItems.oceanic_quadrant=true;a.inventory.oceanic_quadrant=1;
a.inventory.fossil_tooth=385;a.inventory.fossil_skull=15;a.inventory.asia_map_piece=7;
a.purchases.metodo_1=1;a.upgrades.autoTier=1;a.camp.levels.shipyard=2;
a.inventory.field_hat=1;a.equipment.hat='field_hat';
a.voyages.push({id:1,type:'coast',startedAt:now,endAt:now+90000});a.voyageSeq=1;
const r=original.g.REGIONS.find(x=>x.continent==='Asia');
a.regionsVisited[r.id]=a.regionUnlocked[r.id]=true;a.craftedItems.asia_map=true;a.inventory.asia_map=1;
const h=game('FINAL',29,now,{gran_atlas_v05:JSON.stringify(a)}),s=h.g.state;
const read=v=>[v.prestige,v.e4Edition,v.money,v.knowledge,v.purchases.metodo_1,v.camp.levels.shipyard,v.inventory.asia_map_piece,v.inventory.asia_map,v.craftedItems.oceanic_quadrant,v.equipment.hat,v.inventory.fossil_tooth,v.inventory.fossil_skull,v.voyages[0]?.endAt,v.regionsVisited[r.id],v.regionUnlocked[r.id]];
assert.deepEqual(read(a),read(s));assert.equal(s.e5Paid['atlas-2'],0);assert.equal(s.e5Paid['visit:Asia'],0);
save('compatibilidad',{before:read(a),after:read(s),paid:s.e5Paid});
save('unicidad',results);save('configuraciones',{configurations,awards,editions});
const tx=game('FINAL',29,now);
tx.g.mec02Action('mec04-ascend','');
tx.g.state.craftedItems.asia_map=true;
tx.window.e5.scan();
assert.equal(tx.g.state.e5Paid['map:asia_map'],2);
