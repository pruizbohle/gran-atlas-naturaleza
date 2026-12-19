'use strict';
const assert=require('assert/strict'),G=require('./e8-gear.cjs'),P=require('./e7-levels.cjs');
const {settle}=require('./e7-museum.cjs'),{random}=require('./e6-native.cjs');
const {vest,jacket,science,coat}=G;
const config=require('../docs/bal01e8/configuracion.json');
const tables=structuredClone(P.targets),corrections=[];
for(const [curve,table] of Object.entries(tables)){
 for(const key of ['oviraptor','pteranodon','quetzalcoatlus']){
  const id=key+'_mount',rows=table[id],base=rows[0].fossil_cranial_crest;
  let previous=0;
  for(const [index,row] of rows.entries()){
   const extra=row.fossil_cranial_crest-base;
   if(!extra)continue;
   row.fossil_cranial_crest=base;
   P.add(row,'fossil_hollow_bone',extra*3);
   if(extra>previous)corrections.push({curve,id,level:index+1,removed:extra-previous,hollow:3*(extra-previous),fragmentDelta:2*(extra-previous),toothDelta:previous-extra});
   previous=extra;
  }
 }
}
const discount=(base,other,bonus)=>Math.ceil(base*(1-Math.min(config.descuentoMaximo,other+bonus))-1e-8);
const duration=(seconds,other,bonus)=>Math.max(30,discount(seconds,other,bonus));
function patch(app){
 const sub=(a,b)=>{assert(app.includes(a),a);app=app.replace(a,()=>b)};
 sub('state.money>=site.money&&state.knowledge>=site.knowledge','state.money>=(window.e8Price?.(site.money)??site.money)&&state.knowledge>=site.knowledge');
 sub('state.money-=site.money;state.knowledge-=site.knowledge;', 'state.money-=(window.e8Price?.(site.money)??site.money);state.knowledge-=site.knowledge;');
 sub("base=X.RATES.ambiental[c.manual?'manual':'auto']","base=window.e8Ambient(c.manual,X.RATES.ambiental[c.manual?'manual':'auto'])");
 sub('museumMEC05.ambientBands(pool,base)',"museumMEC05.ambientBands(pool,X.RATES.ambiental[c.manual?'manual':'auto'])");
 sub('(manual&&window.b?.use("n_conducta_1")?0.15:0.12)','window.e8Feed(manual,feed(chosen),(manual&&window.b?.use("n_conducta_1")?0.15:0.12))');
 sub('state.voyages.push({id:state.voyageSeq','state.voyages.push({e8Gear:{...state.equipment},id:state.voyageSeq');
 sub("resolveVoyageReward=(j,...args)=>fn('breve',j,()=>voyage(j,...args));",`resolveVoyageReward=(j,...args)=>fn('breve',j,()=>{
  const current=state.equipment;
  try{if(j.e8Gear)state.equipment={...j.e8Gear};return voyage(j,...args)}
  finally{state.equipment=current}
 });`);
 return app;
}
function adjust(c,site,variant,up,enabled=()=>true){
 const o=P.d.orientaciones[c.orientation];
 if(variant==='coste')c.money=discount(c.money,0,config.descuentoExcavacion);
 if(variant==='fragmentos')c.extraChance=.2;
 if(variant==='D6'){
  if(enabled('EF-04'))c.seconds=duration(c.seconds,0,.10);
  if(enabled('EF-05')){
   const p=c.P==='P0'?site:site.p;
   c.track=Math.min(.85,(p.track+(up.specimenPrep?.1:0)+.02)*o.huella);
   c.claw=Math.min(.35,(p.claw+(up.specimenPrep?.05:0)+.01)*o.garra);
  }
 }
 return c;
}
function game(seed,saved,variant=config.variante,off=[],extend=x=>x){
 function attach(h){
  const s=h.g.state,e=h.e8,enabled=id=>!off.includes(id),on=id=>s.equipment.torso===id;
  h.window.e8Price=price=>on(coat)&&variant==='coste'?discount(price,0,config.descuentoExcavacion):price;
  h.window.e8Ambient=(manual,p)=>manual&&on(vest)&&enabled('EF-01')?Math.min(.08,p+.01):p;
  h.window.e8Feed=(manual,n,p)=>manual&&n<10&&on(vest)&&enabled('EF-02')?Math.min(.2,p+.02):p;
  e.voyage=(spec,m,price)=>{
   const c=spec.config;c.gear={...s.equipment};
   if(on(jacket)&&m.orden>=3&&enabled('EF-03'))spec.cost.money=discount(m.costeL,1-price,.10);
   if(on(science)&&[2,6].includes(m.orden)&&enabled('EF-06'))c.evidenceChance=Math.min(.8,.6+.10);
   return spec;
  };
  e.excavation=(c,site)=>{
   c.gear={...s.equipment};
   if(on(coat))adjust(c,site,variant,s.upgrades,enabled);
  };
  const reserve=h.e6.reserve;
  let starting=false;
  h.e6.reserve=(mode,...args)=>{
   if(mode==='excavación'&&!starting)return h.dig(args[0]);
   const j=reserve(mode,...args);
   j.config.gear={...s.equipment};
   if(mode==='prospección'&&on(coat)&&variant==='D6'&&enabled('EF-04')){
    const reduction=j.target!=='regional'&&s.purchases.n_prosp_2?.15:0;
    j.duration=1000*duration(j.duration/1000/(1-reduction),reduction,.10);
    if(j.start)j.end=j.start+j.duration;
   }
   return j;
  };
  const dig=h.dig;
  h.dig=(...args)=>{
   let j;starting=true;
   try{j=dig(...args)}finally{starting=false}
   const c=j.config.native.e7;
   if(c.extraChance)c.extra=random(j.seed^0x8e9ae12f)()<c.extraChance;
   return j;
  };
  const roll=h.window.e7Roll;
  h.window.e7Roll=(c,...args)=>{
   const items=roll(c,...args);
   if(c.extra)items.fossil_fragment++;
   return items;
  };
  // A crest already paid above I counts towards the new requirement.
  for(const [id,sample] of Object.entries(s.museum.e7.samples)){
   if(!corrections.some(r=>r.id===id))continue;
   const extra=sample.installed.fossil_cranial_crest-P.recipes[id].fossil_cranial_crest;
   if(extra>0&&!sample.e8Credit){
    sample.e8Credit=extra*3;
    P.add(sample.installed,'fossil_hollow_bone',sample.e8Credit);
   }
  }
  e.quote=(id,curve)=>P.quote(s,id,curve,tables);
  h.build=(id,curve)=>{if(!P.upgrade(s,id,curve,tables))return false;settle(s);return true};
 }
 return G.game(seed,saved,variant,{patch:app=>extend(patch(app)),attach});
}
module.exports={game,adjust,discount,duration,tables,corrections};
if(require.main===module){
 const h=game(29),s=h.g.state;
 for(const [curve,t] of Object.entries(tables))for(const id of P.ids){
  assert.deepEqual(t[id][0],P.recipes[id]);
  const x=P.empty();Object.assign(x.inventory,{fossil_fragment:5000,river_pebble:1000,fossil_tooth:500,fossil_track:200,fossil_claw:200,fossil_skull:20});
  for(let i=0;i<5;i++){
   const teeth=x.inventory.fossil_tooth;
   assert(P.upgrade(x,id,curve,tables));
   if(i&&corrections.some(r=>r.id===id))assert.equal(x.inventory.fossil_tooth,teeth);
  }
 }
 G.save('AT26',corrections);
 console.log(h.window.e8Ambient(true,.03),corrections.length);
}
