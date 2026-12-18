'use strict';
const base=Date.UTC(2027,2,1),fs=require('fs'),assert=require('assert/strict');
function load(seed,saved,minutes=15,patch=x=>x){
 const h=require('./e6-plan.cjs')('E6-INT',seed,app=>patch(app.replace('now-state.lastGrant < 60000','state.lastGrant && now-state.lastGrant < '+minutes*60000))).game(base,saved);
 const s=h.g.state;
 s.e6Science??=Object.values(s.sightings).reduce((a,b)=>a+(Number.isSafeInteger(b)&&b>0?b:0),0);
 return h;
}
function* drain(h){
 const time=h.now;
 do{
  if(time!==h.now)throw Error('reloj en movimiento');
  h.e6.tick();
  yield h.g.state.autoPending.length;
 }while(h.g.state.autoPending.length);
}
const save=(name,data)=>fs.writeFileSync('docs/bal01e7/'+name+'.json',JSON.stringify(data,null,1)+'\n');
module.exports={load,drain,save,base};
if(require.main===module){
 const rows=[];
 function run(cap,helpers,resume){
  let h=load(29),s=h.g.state;
  s.helpers=helpers;
  if(cap>=10)s.purchases.n_auxiliar_1=true;
  if(cap===12)s.purchases.n_auxiliar_3=true;
  h.now+=43200000;
  if(resume){h.e6.tick();assert(s.autoPending.length);h=load(29,h.e6.exportData());s=h.g.state}
  const batches=[...drain(h)].length+Number(resume);
  return {cap,helpers,batches,science:s.e6Science,k:s.knowledge,fraction:s.bFraction,rng:h.getSeed(),stock:JSON.stringify(s.inventory)};
 }
 for(const cap of [8,10,12])for(const n of [3,6]){
  const r=run(cap,n,false);
  if(cap===12&&n===6)assert.deepEqual(run(cap,n,true),r);
  delete r.stock;rows.push(r);
 }
 const grants=[];
 for(const minutes of [1,15])for(const step of [1,360]){
  let h=load(29,null,minutes);h.g.state.discovered.ciervo_rojo=true;
  const paid=[];
  for(let i=0;i<=(step===1?30:3);i++){
   h.now=base+i*step*60000;
   h.g.requestGrant();if(h.g.state.lastGrant===h.now)paid.push(i*step);
   if(!i)h=load(29,h.e6.exportData(),minutes);
  }
  assert.equal(paid.length,step===360?4:minutes===1?31:3);
  grants.push({minutes,step,paid});
 }
 save('procesamiento',{rows,grants});
 const g=load(29).g;save('motor',{recipes:g.MUSEUM_FOSSIL_RECIPES,sites:g.MUSEUM_DIG_SITES,sets:g.MUSEUM_FOSSIL_SETS});
}
