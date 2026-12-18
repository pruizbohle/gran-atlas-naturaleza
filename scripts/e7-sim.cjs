'use strict';
const config=require('../docs/bal01e7/configuracion.json');
const fs=require('fs'),assert=require('assert/strict'),{sites,spec,roll}=require('./e7-digs.cjs');
const {ids,d,quote,upgrade,empty,add,migrate}=require('./e7-levels.cjs'),{benefit,models,levels}=require('./e7-museum.cjs');
const {random}=require('./e6-native.cjs'),{save}=require('./e7-base.cjs');
const materials=['fragment','tooth','skull','claw','track'].map(k=>'fossil_'+k);
const pct=(a,p)=>a.slice().sort((a,b)=>a-b)[Math.ceil(a.length*p)-1];
const plus=(o,incoming)=>{for(const [k,n] of Object.entries(incoming))add(o,k,n)};
function skulls(){
 const out=[];
 for(const site of sites)for(const o of ['estandar','craneal']){
  const c=spec(site,'P3',o),a=[],stock=[];
  for(let i=1;i<=500;i++){
   const rng=random(10007*i),items={};let n=0;
   while(!(items.fossil_skull>=22)){plus(items,roll(c,rng));n++}
   a.push(n);stock.push(items);
  }
  out.push({site:site.id,o,p:c.skull,p10:pct(a,.1),p50:pct(a,.5),p90:pct(a,.9),p95:pct(a,.95),p99:pct(a,.99),over1620:a.filter(x=>x>1620).length,
   medianGBP:c.money*pct(a,.5),hours:c.seconds*pct(a,.5)/3600,
   ...Object.fromEntries(materials.map(k=>[k,pct(stock.map(x=>x[k]||0),.5)]))});
 }
 save('craneos',out);
}
const read=f=>JSON.parse(fs.readFileSync(f)),root='docs/bal01e6/runs/';
const profiles=[],early=[],controls=[],runs=[],pairs=[];
function maximum(inventory,discount){
 const s=empty();s.purchases.n_paleo_cons=discount;
 const costs=ids.map(id=>({id,cost:quote(s,id).missing})).sort((a,b)=>a.cost.fossil_fragment-b.cost.fossil_fragment);
 let best=[];
 function dfs(start,left,chain){
  if(chain.length>best.length)best=chain;
  for(let i=start;i<costs.length;i++){
   const {id,cost}=costs[i];
   if((left.fossil_fragment||0)<cost.fossil_fragment*(best.length+1-chain.length))break;
   if(Object.entries(cost).every(([k,n])=>n<=(left[k]||0))){
    const rest={...left};for(const [k,n] of Object.entries(cost))rest[k]-=n;
    dfs(i+1,rest,[...chain,id]);
   }
  }
 }
 dfs(0,inventory,[]);return best;
}
for(const file of fs.readdirSync(root).filter(f=>/^E6-INT-.*json$/.test(f))){
 const {seed,profile,marks,curve,day,sessions}=read(root+file),v=curve.at(-1);
 const snap=JSON.parse(require('zlib').gunzipSync(fs.readFileSync(root+file+'.gz')));
 const pre={},all={};
 for(const [k,n] of Object.entries(v.fossils)){
  const id=k.split('|')[2];add(all,id,n);if(k.startsWith('antes'))add(pre,id,n);
 }
 for(const j of Object.values(snap.ledger.records))if(j.id.startsWith('e6/')&&j.receipt)plus(all,j.receipt.items);
 for(const k of materials)assert.equal(all[k]||0,snap.game.inventory[k]||0);
 const gate=marks.Norteamérica;
 if(gate){
  assert(sessions.some(x=>x.day<gate&&x.ops.join().includes('n_paleo_cons')));const combo=maximum(pre,true),nom=maximum(pre,false);
  assert.equal(combo.length,maximum({...pre,river_pebble:100},true).length);
  early.push({seed,gate,...pre,nominal:nom.length,discounted:combo.length,combo});
 }
 profiles.push({profile,seed,pre:gate?pre:{},gate,baseMuseum:v.ledger['money|entrada|museo']/day});
 for(const x of curve.filter(x=>[14,30,60,90].includes(x.day)))controls.push({profile,seed,day:x.day,marks:x.marks,GBP:x.money,K:x.knowledge,prestige:x.prestige,museum:x.ledger['money|entrada|museo'],pending:x.pending});
}
save('tempranos',early);save('control',controls);
const variants={
 historica:['P0','progresiva',1],base:['P0'],especializada:['P1'],particular:['P2'],moderada:['P2','moderada'],avanzada:['P2','completismo'],orientada:['P3'],candidata:['P3'],limitada:['P3']};
function run({profile,seed,pre,gate,baseMuseum},variant){
 const [P,curve='progresiva',max=5]=variants[variant],rng=random(seed),s=empty(),funded=variant==='limitada';
 const daily=config.excavacionesDia[profile],income={},got={},spent={},times={},use={};
 let money=0,k=0,seconds=0,n=0,blocked=0,skullOnly=0;
 migrate(s);s.inventory={...pre,river_pebble:212};s.purchases.n_paleo_cons=true;
 const adaptive=['candidata','limitada'].includes(variant);
 let stats={},b={};
 function build(day){
  for(;;){
   const list=ids.filter(id=>(s.museum.e7.samples[id]?.level||0)<max).map(id=>[id,quote(s,id,curve)]);
   const ok=list.filter(([,q])=>!Object.keys(q.missing).length).sort(([,a],[,b])=>a.level-b.level||(a.actual.fossil_fragment||0)-(b.actual.fossil_fragment||0));
   if(!ok.length){
    if(list.some(([,q])=>q.missing.fossil_skull&&Object.keys(q.missing).length===1))skullOnly++;
    break;
   }
   const [id,q]=ok[0];assert(upgrade(s,id,curve));plus(spent,q.actual);
   const v=Object.values(levels(s));stats={I:v.length,III:v.filter(x=>x>=3).length,V:v.filter(x=>x===5).length};
   for(const [key,count] of Object.entries({first:stats.I,third:stats.III,fifth:stats.V,ten:stats.I>=10,thirty:stats.I===30,all:stats.V===30}))if(count)times[key]??=day;
  }
  const lv=levels(s);b=Object.fromEntries(models.map(m=>[m,benefit(lv,m)]));
 }
 build(0);
 for(let day=1;day<=540;day++){
  for(const m of models)add(income,m,baseMuseum*b[m].bonus);
  if(stats.V!==30&&!(max===1&&stats.I===30)){
   for(let i=0;i<daily;i++){
    let site=sites[[0,1,2,3,4][n%5]],o='estandar';
    const skull=(got.fossil_skull||0)+(pre.fossil_skull||0);
    if(P==='P3'&&day>=31&&skull<22){
     if(adaptive)site=sites[3];
     if(!adaptive||!(s.inventory.fossil_skull>0))o='craneal';
    }
    if(adaptive&&skull>=22)site=(s.inventory.fossil_tooth||0)<5?sites[2]:sites[0];
    if(adaptive&&day>=31)s.purchases.n_montaje_na=true;
    const c=spec(site,P,o,'normal',{specimenPrep:true,excavationTier:true});
    if(funded&&(money+c.money>day*config.sensibilidad.librasDia||k+c.knowledge>day*config.sensibilidad.conocimientoDia)){blocked++;break}
    plus(use,{[site.id+' '+o]:1});n++;money+=c.money;k+=c.knowledge;seconds+=c.seconds;
    const items=roll(c,rng);plus(got,items);plus(s.inventory,items);
   }
   build(day);
  }
  if(config.horizontes.includes(day)){
   runs.push(JSON.parse(JSON.stringify({variant,profile,seed,gate,day,I:0,III:0,V:0,...stats,...times,n,money,k,occupation:seconds/(day*86400*2),blocked,skullOnly,got,spent,left:s.inventory,use,prestige:max===1?stats.I*2:b.M1.prestige,baseMuseum:baseMuseum*day,...income,net:income[max===1?'M0':'M1']-money})));
  }
 }
}
for(const v in variants)for(const p of profiles)run(p,v);
save('trayectorias',runs);skulls();
for(const {seed,profile} of profiles)for(const id of ['E7-C','E7-INT']){
 const v=read('../work/e7pilot/'+[id,profile,seed].join('-')+'.json').curve.at(-1);
 pairs.push({id,profile,seed,day:v.day,marks:v.marks,samples:v.samples||{},bonus:v.bonus||0,GBP:v.money,K:v.knowledge,prestige:v.prestige,books:v.books,grants:v.grants?.paid,museum:v.ledger['money|entrada|museo'],pending:v.pending});
}
save('pares',pairs);
