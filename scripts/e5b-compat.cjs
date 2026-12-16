const fs=require('fs'),assert=require('node:assert/strict'),{game,configurations}=require('./e5-model.cjs');
const now=Date.UTC(2027,2,1),plan=require('./e5b-plan.cjs')('B-INT',29);
const old=game('FINAL',29,now),a=old.g.state;
const r=old.g.REGIONS.find(x=>x.continent==='Asia');
a.regionsVisited[r.id]=a.regionUnlocked[r.id]=true;
a.craftedItems.asia_map=true;a.inventory.asia_map=1;a.inventory.asia_map_piece=7;
a.inventory.field_hat=1;a.equipment.hat='field_hat';a.inventory.fossil_tooth=385;a.inventory.fossil_skull=15;
a.purchases.metodo_1=1;a.purchases.n_conserv_1=1;a.purchases.n_museo_1=1;
a.upgrades.autoTier=1;a.upgrades.grantBonus=.25;a.camp.levels.shipyard=2;
a.voyages.push({id:1,type:'coast',startedAt:now,endAt:now+90000});a.voyageSeq=1;
a.knowledge=10047186;a.money=789634.875;a.e4Edition=55;
old.window.e5.scan();a.e5Paid['atlas-2']=3;a.prestige=215;
function snapshot(s){
 return [s.purchases,s.upgrades.grantBonus,s.money,s.knowledge,s.prestige,s.e4Edition,s.e5Paid,s.inventory,s.craftedItems,s.camp.levels,s.equipment,s.voyages.map(j=>[j.id,j.type,j.startedAt,j.endAt]),s.regionsVisited,s.regionUnlocked].map(x=>JSON.parse(JSON.stringify(x)));
}
function reload(s){return game('INT',29,now,{gran_atlas_v05:JSON.stringify(s)},plan.extend)}
const canonical=game('FINAL',29,now,{gran_atlas_v05:JSON.stringify(a)}).g.state;
const before=snapshot(canonical),x=reload(a);
x.window.e5.scan();
assert.deepEqual(snapshot(x.g.state),before);
const s=x.g.state;
s.bFraction=888888;s.bPublished={test:23};s.bStudies={test:83};
const after=reload(s).g.state;
assert.deepEqual(snapshot(after),before);
assert.equal(after.bFraction,888888);assert.equal(after.bStudies.test,83);assert.equal(after.bPublished.test,23);
const p=plan.game(now),state=p.g.state;
p.window.b.math.random=()=>.13;
const fed=[];
for(const source of ['manual','auto','manual']){
 p.g.encounter(source,now,true);fed.push(Object.values(state.feedObs).reduce((a,b)=>a+b,0));
 state.purchases.n_conducta_1=1;
}
assert.deepEqual(fed,[0,0,1]);
fs.writeFileSync('docs/bal01e5b/compatibilidad.json',JSON.stringify({before,after:snapshot(after),fed,fraction:after.bFraction},null,2)+'\n');
