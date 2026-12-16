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
// Contrastes de operaciones, no simples indicadores de compra.
assert.equal(h.window.e4.interval(),.5);
assert.equal(b.census('manual'),3);assert.equal(b.census('auto'),2);
assert.equal(s.prestige,602);
assert.equal(back.prestige,602);
for(const [slot,item,gain] of [['hat','field_hat',1.06],['instrument','binoculars',1.08],['instrument','sturdy_pack',1.10],['hat','scholar_hat',1.12]]){
 s.equipment[slot]=item;assert(Math.abs(b.manualNow()/b.manual()-gain)<1e-10);s.equipment[slot]=null;
}
for(const [i,v,field,rate] of [['n_polo_equip','polar_survey','seconds',.85],['n_hielo_1','antarctic_survey','cost',.85],['n_exp_oc','nz_survey','cost',.8]]){
 const route=g.VOYAGES.find(x=>x.id===v),price=route[field];delete s.purchases[i];
 assert.equal(price,Math.ceil(route[field]*rate));s.purchases[i]=1;
}
const kit=g.RECIPES.sounding_kit.requires;
let price=kit.brass_shard;delete s.purchases.n_taller_1;assert.equal(kit.brass_shard,price+1);
for(const index of [0,1,2,3,4]){
 s.purchases.n_metodo_1=1;
 const reduced=b.stageRequirements(id,index).money;
 delete s.purchases.n_metodo_1;
 const raw=b.stageRequirements(id,index).money;
 assert.equal(reduced,Math.ceil(raw*([1,2].includes(index)?.85:1)));
}
const fresh=open(),a=fresh.g.state;
a.money=1000;fresh.window.b.fund(1);assert.equal(a.money,1000);
fresh.g.buyNode('fondos_x1');fresh.window.b.fund(1);assert.equal(a.money,900);
const gate=open(),z=gate.g.state,graph=gate.g.RESEARCH_NODES;
z.knowledge=z.money=1e7;z.prestige=600;
for(const n of graph){z.purchases[n.id]=1;if(n.reqItem)z.inventory[n.reqItem]=10}
for(const k of Object.keys(g.RECIPES))z.craftedItems[k]=true;
const visits={...z.regionsVisited},all=Object.fromEntries(g.REGIONS.map(r=>[r.id,true]));
let edges=0;
for(const n of graph){
 delete z.purchases[n.id];
 z.regionsVisited=visits;
 if(n.e4Stage)assert(!gate.g.canBuy(n),n.id);
 z.regionsVisited=all;
 assert(gate.g.canBuy(n),n.id);
 for(const dep of n.reqAll){
  delete z.purchases[dep];assert(!gate.g.canBuy(n),n.id+' sin '+dep);z.purchases[dep]=1;edges++;
 }
 z.purchases[n.id]=1;
 if(n.once)assert(!gate.g.canBuy(n),n.id);
}
console.log('Dependencias comprobadas',edges);
