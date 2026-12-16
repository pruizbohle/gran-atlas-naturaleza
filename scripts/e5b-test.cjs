const {game}=require('./e5-model.cjs'),{transform,nodes}=require('./e5b.cjs'),assert=require('node:assert/strict'),fs=require('fs');
const now=Date.UTC(2027,2,1),open=s=>game('FINAL',29,now,s?{gran_atlas_v05:JSON.stringify(s)}:undefined,transform);
let h=open(),g=h.g,s=g.state,b=h.window.b;
const results=[];
for(const r of nodes){
 const n=g.RESEARCH_NODES.find(x=>x.id===r.id);
 assert.equal(n.e4Stage,r.stage);
 assert.equal(n.reqAll.join(' '),r.deps);
 assert.equal(typeof n.effect,'function');
 assert.equal(n.money,r.money);assert.equal(n.knowledge,r.knowledge);
 if(r.stage)assert(!g.canBuy(n));
 results.push(r.id);
}
assert.equal(new Set(results).size,94);
s.prestige=600;s.money=s.knowledge=1e8;
for(const r of g.REGIONS)s.regionsVisited[r.id]=true;
for(const k of Object.keys(g.RECIPES))s.craftedItems[k]=true;
for(const n of g.RESEARCH_NODES)if(n.reqItem)s.inventory[n.reqItem]=10;
for(let pass=0;pass<15;pass++)for(const n of g.RESEARCH_NODES){
 if(s.purchases[n.id]||!g.canBuy(n))continue;
 const m=s.money,k=s.knowledge;
 g.buyNode(n.id);assert(s.purchases[n.id],n.id);
 assert.equal(m-s.money,n.money);assert.equal(k-s.knowledge,n.knowledge);
}
assert.deepEqual(results.filter(i=>!s.purchases[i]),[]);
assert.equal(b.recipes.find(x=>x.id==='bone_long').requires.fossil_fragment,3);
assert.equal(g.VOYAGES.find(x=>x.id==='north').cost,81);
assert.equal(g.TRADE_ROUTES[0].cost,108);
const region=g.REGIONS[0],id=region.species[0];
s.museum.exhibits[id]=true;
for(const k of region.species)s.published[k]=true;
assert(g.museumRate()>b.rate());
b.study();s.sightings[id]=59;b.study();assert(!s.bStudies[id]);
s.sightings[id]=60;let k=s.knowledge;b.study();b.study();assert.equal(s.bStudies[id],60);assert.equal(k,s.knowledge);
let back=open(s).g.state;
assert.equal(back.bStudies[id],60);
assert.deepEqual(results.filter(i=>!back.purchases[i]),[]);
fs.writeFileSync('docs/bal01e5b/aceptacion.json',JSON.stringify({compras_y_recarga:results,serie:60,hueso:3,north:81,cabotaje:108},null,2)+'\n');
