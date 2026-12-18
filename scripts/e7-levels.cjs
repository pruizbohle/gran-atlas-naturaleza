'use strict';
const d=require('../docs/bal01e7/d5.json'),motor=require('../docs/bal01e7/motor.json'),N=d.niveles;
const recipes=Object.fromEntries(motor.recipes.map(x=>[x.id,x.requires])),ids=d.reconstrucciones.map(x=>x.id);
const add=(o,k,n)=>o[k]=(o[k]||0)+n;
const targets={};
for(const [curve,mults] of Object.entries(N.curvas)){
 const table=targets[curve]={};
 for(const r of d.reconstrucciones){
  table[r.id]=d.hitos_150.filter(x=>x.reconstruccion===r.id).map((x,i)=>{
   const target={...x.requisitos_acumulados};
   const factor=(mults[i]-1)*(curve==='progresiva'?N.modulacion[r.dificultad]:1);
   for(const [k,n] of Object.entries(recipes[r.id])){
    const scale=N.cráneos_fijos.includes(k)?0:N.raros.includes(k)?.5:1;
    target[k]=Math.ceil(n*(1+scale*factor)-1e-9);
   }
   if(curve==='progresiva')require('assert/strict').deepEqual(target,x.requisitos_acumulados);
   return target;
  });
 }
}
function migrate(s){
 const p=s.museum.e7??={samples:{},paid:{}};
 for(const id of ids)if(s.museum.collections[id]&&!p.samples[id]){
  p.samples[id]={level:1,installed:{...recipes[id]},payments:[{legacy:true,actual:null}]};
 }
 return p;
}
function quote(s,id,curve='progresiva',table=targets){
 if(!ids.includes(id)||!Object.hasOwn(table,curve))throw Error('referencia');
 const sample=s.museum.e7?.samples[id],level=sample?.level||0;
 if(level>=5)return {level,next:null};
 const installed={...sample?.installed},nominal={},actual={},missing={},discount={};
 function take(k,n){
  const qty=Math.min(n,(s.inventory[k]||0)-(actual[k]||0));
  if(qty>0)add(actual,k,qty);
  n-=qty;
  if(!n)return;
  if(!recipes[k]){add(missing,k,n);return}
  for(const [item,count] of Object.entries(recipes[k])){
   const save=item==='fossil_fragment'&&(k==='bone_long'?s.purchases.n_paleo_cons:count>=5&&s.purchases.n_montaje_na);
   if(save)add(discount,item,n);
   take(item,n*(count-(save?1:0)));
  }
 }
 for(const [key,n] of Object.entries(table[curve][id][level])){
  const diff=n-(installed[key]||0);
  if(diff>0){nominal[key]=diff;installed[key]=n;take(key,diff)}
 }
 return {level,next:level+1,installed,nominal,actual,discount,missing,curve};
}
function upgrade(s,id,curve,table){
 const p=migrate(s),q=quote(s,id,curve,table);
 if(!q.next||Object.keys(q.missing).length)return false;
 for(const [k,n] of Object.entries(q.actual))s.inventory[k]-=n;
 const payments=p.samples[id]?.payments||[];
 payments.push(q);p.samples[id]={...p.samples[id],level:q.next,installed:q.installed,payments};
 s.museum.collections[id]=true;
 (s.e5Paid??={})['mount:'+id]??=0;
 return true;
}
const empty=()=>({museum:{collections:{},exhibits:{}},purchases:{},inventory:{},prestige:0});
module.exports={targets,d,motor,ids,recipes,migrate,quote,upgrade,empty,add};
if(require.main===module){
 const assert=require('assert/strict'),s=empty(),id=ids[0];
 s.museum.collections[id]=true;s.museum.exhibits[id]=true;
 migrate(s);const copy=JSON.stringify(s);migrate(s);
 assert(!upgrade(s,id));assert.equal(JSON.stringify(s),copy);
 Object.assign(s.inventory,{fossil_fragment:5000,fossil_tooth:100,fossil_skull:5,fossil_claw:5,bone_long:1});
 s.purchases.n_paleo_cons=true;
 const q=quote(s,id);assert.equal(q.discount.fossil_fragment,q.nominal.bone_long-1);
 for(const curve of ['progresiva','completismo','moderada','progresiva'])assert(upgrade(s,id,curve));
 assert(!upgrade(s,id));assert(s.museum.exhibits[id]);assert.equal(s.inventory.fossil_skull,5);
 const t=JSON.parse(JSON.stringify(s));migrate(t);assert.deepEqual(t,s);
 const totals=[];
 for(const [curve,table] of Object.entries(targets))for(let i=0;i<5;i++){
  const pool={};
  for(const id of ids)for(const [k,n] of Object.entries(table[id][i])){
   assert(n>=(table[id][i-1]?.[k]||0));
   for(const [b,v] of Object.entries(recipes[k]||{[k]:1}))add(pool,b,n*v);
  }
  totals.push({curve,level:i+1,...pool});
 }
 require('./e7-base.cjs').save('curvas',totals);console.table(totals.filter(x=>x.level===5));
}
