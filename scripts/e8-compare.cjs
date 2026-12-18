'use strict';
const assert=require('assert/strict'),{game,adjust}=require('./e8-effects.cjs');
const {gear,slots,save,vest,coat,science,jacket}=require('./e8-gear.cjs');
const {sites,spec,roll}=require('./e7-digs.cjs'),{random}=require('./e6-native.cjs'),R=require('./e6-rewards.cjs');
const h=game(29),{g}=h,s=g.state,a=h.window.e8Native;
s.helpers=3;s.upgrades.shipyard=true;
const first=g.REGIONS[0].species[0];s.discovered[first]=true;s.museum.exhibits[first]=true;
for(const m of Object.values(R.modes))s.purchases[m.inv]=1;
const perSlot=slots.map(k=>gear.filter(x=>x.ranura===k).map(x=>x.id));
const loads=perSlot.reduce((rows,ids)=>rows.flatMap(row=>ids.map(id=>row.concat(id))),[[]]);
const probes=Object.entries(R.modes).filter(([,m])=>m.obj).map(([mode,m])=>[mode,Object.keys(m.obj)[0]]);
function measure(ids){
 for(const k of slots)s.equipment[k]=null;
 for(const id of ids)s.equipment[g.ITEMS[id].slot]=id;
 const manual=Math.min(.96,.5*a.manualEncounterBonus()),auto=a.automaticSearchChance(),k=a.knowledgeBonus();
 const money=s.money;s.lastGrant=0;g.requestGrant();const grant=s.money-money;s.money=money;
 const v=g.VOYAGES[0],dig=spec(sites[3]);h.e8.excavation(dig,sites[3]);
 const jobs=probes.map(([m,t])=>R.prepare(h,m,t,s.currentRegion));
 const local=jobs.find(j=>j.mode==='mod_intermedia');
 let hits=0;
 for(let i=0;i<100;i++){
  let draws=0;a.rollLoot('coast',()=>++draws===1?(i+.5)/100:0);
  if(draws>1)hits++;
 }
 return {...s.equipment,manual,auto,Kmanual:manual*Math.round(5*k)+(1-manual)*Math.round(3*k),
  Kauto:auto*Math.round(3*k)+(1-auto)*Math.round(1.5*k),ambient:h.window.e8Ambient(true,.03),feed:h.window.e8Feed(true,0,.12),
  loot:hits,classicK:a.voyageKnowledgeReward(v),classicGBP:a.voyageMoneyReward(v),grant,museum:g.museumRate(),
  localEvidence:local.config.evidenceChance??.6,returnGBP:jobs.reduce((x,j)=>x+j.config.money,0),
  costGBP:jobs.reduce((x,j)=>x+j.cost.money,0),digGBP:dig.money};
}
const baseline=measure([]),fields=Object.keys(baseline).slice(4);
const single=gear.map(({id})=>{
 const row=measure([id]),delta=Object.fromEntries(fields.filter(k=>Math.abs(row[k]-baseline[k])>1e-10).map(k=>[k,+((row[k]-baseline[k]).toFixed(6))]));
 assert(Object.keys(delta).length,id);
 return {id,...delta};
});
save('individual',single);save('base',[baseline]);
const groups=loads.map(measure);
const best=Object.fromEntries(fields.map(k=>[k,Math[k.endsWith('costGBP')||k==='digGBP'?'min':'max'](...groups.map(x=>x[k]))]));
for(const r of groups)r.maxima=fields.filter(k=>r[k]===best[k]).length;
assert(groups.length===256&&groups.every(r=>r.maxima<fields.length));
save('combinaciones',groups);
const digs=[];
for(const site of sites)for(const orientation of ['estandar','craneal','huellas','garras']){
 const up={specimenPrep:true,excavationTier:true};
 for(const variant of ['E7','D6','fragmentos','coste']){
  const c=adjust(spec(site,'P3',orientation,'normal',up),site,variant,up);
  const sum={};
  for(let i=1;i<=10000;i++){
   const seed=Math.imul(i,2654435761),items=roll(c,random(seed));
   if(c.extraChance&&random(seed^0x8e9ae12f)()<c.extraChance)items.fossil_fragment++;
   for(const [id,n] of Object.entries(items))sum[id]=(sum[id]||0)+n;
  }
  digs.push({site:site.id,orientation,variant,seconds:c.seconds,money:c.money,track:c.track,claw:c.claw,skull:c.skull,...sum});
 }
 const set=digs.slice(-4);
 assert(set[2].fossil_fragment-set[0].fossil_fragment>1800&&set[2].fossil_fragment-set[0].fossil_fragment<2200);
 assert(set.every(x=>x.fossil_skull===set[0].fossil_skull&&x.fossil_tooth===set[0].fossil_tooth));
}
save('abrigo',digs);
const expeditions=[];
for(const [mode,target] of probes){
 for(const research of (mode==='mod_extendida'?[true]:[false,true])){
  s.purchases.n_exp_oc=research;s.purchases.n_logistica_1=research||mode==='mod_extendida';
  for(const torso of [null,jacket,science]){
   s.equipment.torso=torso;
   const j=R.prepare(h,mode,target,s.currentRegion);
   let n=0,offers=0;
   for(let i=1;i<=10000;i++){
    const v=R.rewards({...j,seed:Math.imul(i,2654435761)}).evidence[first]||0;
    n+=Number(v>0);offers+=v;
   }
   expeditions.push({mode,target,research:mode==='mod_extendida'?'Logística obligatoria':research,torso:torso||'vacío',cost:j.cost.money,knowledge:j.cost.knowledge,return:j.config.money,n,offers});
  }
 }
}
save('viajes',expeditions);
const field=[];
s.equipment.torso=vest;
for(const seed of [29,31,37,41,43,47,53]){
 const rng=random(seed);let extra=0,food=0,observations=0;
 for(let i=0;i<1000;i++){
  const u=rng(),seen=rng()<.5,v=rng();
  if(u>=.03&&u<h.window.e8Ambient(true,.03))extra++;
  if(seen){observations++;if(v>=.12&&v<h.window.e8Feed(true,0,.12))food++}
 }
 field.push({seed,searches:1000,observations,extra,food});
}
save('campo',field);
console.log(single,Math.max(...groups.map(x=>x.maxima)),fields.length);
