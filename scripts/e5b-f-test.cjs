const h=require('./e5b-plan.cjs')('B-INT',41).game(Date.UTC(2027,2,1)),assert=require('node:assert/strict'),fs=require('fs');
const {g}=h,b=h.window.b,s=g.state,site=g.MUSEUM_DIG_SITES[0];
assert.equal(g.MUSEUM_DIG_SITES.length,10);
assert.equal(g.MUSEUM_FOSSIL_RECIPES.filter(p=>p.unique).length,30);
s.inventory.fossil_skull=15;s.inventory.fossil_tooth=385;
s.money=s.knowledge=5000;s.regionUnlocked[site.region]=true;
const na=g.REGIONS.find(r=>r.continent==='Norteamérica');
s.regionUnlocked[na.id]=true;
assert.equal(g.canStartExcavation(site.id),false);
const messages=[];
function field(){
 const before=s.inventory.fossil_fragment||0;
 const random=b.math.random;
 let q=[.0005,1,1,1];
 b.math.random=()=>q.shift();
 try{messages.push([...b.find('auto')])}finally{b.math.random=random}
 return (s.inventory.fossil_fragment||0)-before;
}
assert.equal(field(),0);assert.equal(messages[0].length,0);
const rng=b.math.random;let rolls=[1,1,0.0000002,1];b.math.random=()=>rolls.shift();
const skull=[...b.find("auto")];b.math.random=rng;
assert.equal(s.inventory.fossil_skull,16);assert.equal(skull.length,1);
g.setRegion(na.id);g.setRegion(site.region);
assert(!b.fieldEarly());assert(g.canStartExcavation(site.id));
assert.equal(field(),1);assert.equal(messages[1].length,1);
assert.equal(s.inventory.fossil_skull,16);assert.equal(s.inventory.fossil_tooth,385);
fs.writeFileSync('docs/bal01e5b/entregas.json',JSON.stringify({skull,mismaTirada:.0005,messages,sites:10,mounts:30})+'\n');
