'use strict';
const {migrate,d,ids,motor,quote,upgrade,empty}=require('./e7-levels.cjs');
const models=['M0','M1','M2','M3-15','M3-20'];
function benefit(levels,model='M1'){
 const n=i=>Object.values(levels).filter(x=>x>=i).length;
 const families=d.series.map(r=>Math.min(...r.miembros.map(id=>levels[id+'_mount']||0)));
 const criteria=[n(1)>=1,n(1)>=10,n(1)===30,n(4)>0,n(5)>0,n(3)>=10,n(5)===30];
 const milestones=d.hitos_globales.filter((_,i)=>criteria[i]);
 const points=d.reconstrucciones.reduce((v,r)=>v+[0,1,2,4,7,11][levels[r.id]||0]*d.niveles.pesos[r.dificultad],0);
 const sets=motor.sets.reduce((v,r)=>v+(r.requires.every(k=>levels[k])?r.bonus:0),0);
 const series=i=>families.filter(x=>x>=i).length;
 const recognition=model==='M2'?n(3)+2*n(5)+series(1)+series(3)+series(5):0;
 const raw=points*.00017+.002*series(3);
 const quality=points*.00014+.0005*series(1)+.001*series(3)+.0015*series(5)+.0002*n(3)+.0004*n(5);
 const bonus=model==='M0'?sets:Math.min(({'M3-15':.15,'M3-20':.20})[model]||.1,model==='M2'?quality:raw);
 return {model,bonus,points,families,recognition,milestones,prestige:model==='M0'?0:milestones.reduce((v,r)=>v+r.prestigio,0)};
}
const levels=s=>Object.fromEntries(Object.entries(s.museum.e7.samples).map(([k,r])=>[k,r.level]));
function settle(s,model='M1'){
 const p=migrate(s),b=benefit(levels(s),model);
 if(model!=='M0')for(const r of b.milestones)if(!Object.hasOwn(p.paid,r.id)){
  const old=Object.entries(s.e5Paid||{}).filter(([k,v])=>k.startsWith('mount:')&&v>0).length;
  const covered=({G01:1,G02:10,G03:30})[r.id]<=old;
  p.paid[r.id]=covered?0:r.prestigio;s.prestige+=p.paid[r.id];
 }
 p.benefit=b;return b;
}
function card(s,id,model='M1'){
 const q=quote(s,id),v=levels(s);
 return {...q,current:benefit(v,model).bonus,future:q.next?benefit({...v,[id]:q.next},model).bonus:null};
}
function game(seed,saved,model='M1',transform=x=>x){
 const {attach,patch}=require('./e7-digs.cjs');
 const h=attach(require('./e7-base.cjs').load(seed,saved,15,app=>transform(patch(app)).replace('function museumFossilSetBonus(){','function museumFossilSetBonus(){if(state.museum.e7?.benefit)return state.museum.e7.benefit.bonus;')));
 const s=h.g.state;settle(s,model);
 h.build=id=>{if(!upgrade(s,id))return false;settle(s,model);return true};
 return h;
}
module.exports={game,benefit,settle,card,levels,models};
if(require.main===module){
 const rows=[];
 for(let i=1;i<=5;i++)for(const model of models){
  const b=benefit(Object.fromEntries(ids.map(k=>[k,i])),model);
  rows.push({level:i,...b});
 }
 require('./e7-base.cjs').save('museo',rows);
 const assert=require('assert/strict'),h=game(29),s=h.g.state;
 s.inventory.fossil_fragment=500;s.inventory.fossil_tooth=100;s.inventory.fossil_skull=1;
 const p=s.prestige;assert(h.build(ids[0]));h.window.e5.scan();
 assert.equal(s.prestige,p+1);
 const t=game(29,h.e6.exportData()).g.state;assert.equal(t.prestige,s.prestige);
 assert.deepEqual(t.museum.e7,s.museum.e7);assert.equal(t.inventory.fossil_fragment,410);
 console.table(rows.slice(-5).map(({model,bonus,prestige})=>({model,bonus,prestige})));
}
