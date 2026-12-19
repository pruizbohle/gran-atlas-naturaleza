'use strict';
const fs=require('fs'),z=require('zlib'),assert=require('assert/strict'),{H,d,rooms,recipes,save}=require('./e9-paleo.cjs');
const {game,cfg}=require('./e9-museum.cjs'),{fixture,grow,fill,visit}=require('./e9-test.cjs'),{drain}=require('./e7-base.cjs');
const variants=Object.keys(cfg.variants),dir='docs/bal01e6/runs/',rows=[],surplus=[],stress=[];
const round=x=>+x.toFixed(5);
for(const file of fs.readdirSync(dir).filter(x=>/^E6-INT-.*json.gz$/.test(x))){
 const {profile,seed,day}=require('../'+dir+file.slice(0,-3));
 let data=JSON.parse(z.gunzipSync(fs.readFileSync(dir+file)));
 if(data.game.autoPending.length){
  const b=require('./e8-effects.cjs').game(seed,data,'coste');
  for(const _ of drain(b)){}
  data=b.e6.exportData();
 }
 for(const variant of variants){
  const h=game(seed,data,variant),s=h.g.state,stage=h.window.e4Stage(),K=s.knowledge,P=s.prestige,M=s.money;
  h.now+=H;for(const _ of drain(h)){}
  assert.equal(h.window.e4Stage(),stage);
  rows.push({profile,seed,day,variant,stage,P,retroK:round(K-data.game.knowledge),retroP:P-data.game.prestige,GBP1h:round(s.money-M),K1h:round(s.knowledge-K),P1h:s.prestige-P,museum1h:round(h.g.museumRate()*60)});
 }
 console.log(file);
}
save('controles',rows);
for(const variant of variants){
 const h=fixture(variant),s=h.g.state,K=s.knowledge,P=s.prestige;
 const measure=phase=>{const r=h.x.museumMEC05.income();assert(r.consistent);stress.push({variant,phase,K:s.knowledge-K,P:s.prestige-P,base:r.base,hour:round(r.perHour),pp:round(h.e9.parts().total),share:round(100*r.base*h.e9.rate()/r.total)})};
 fill(h);measure('431 piezas');grow(h,5);measure('Más 30 V');
 if(h.e9.enabled)for(const c of d.colecciones)for(let n=0;n<3;n++)assert(h.e9.study(c.coleccion));
 measure('Con maestría');
}
save('extremos',stress);
const h=fixture();grow(h,5);visit(h,'Sudamérica');
for(const x of require('../docs/bal01e7/trayectorias.json').filter(x=>x.variant==='candidata'&&x.day===540&&x.profile==='regular')){
 for(const strategy of ['reserva','réplicas','mixta']){
  const b=game(x.seed,h.e6.exportData()),s=b.g.state,a=b.e9,i=s.inventory,K=s.knowledge,P=s.prestige,M=s.money;
  const tracks=i.fossil_track=x.left.fossil_track,claws=i.fossil_claw=x.left.fossil_claw;
  if(strategy==='mixta'){
   rooms.forEach((_,n)=>assert(a.act('X2',n)));
   for(const [k,id] of [['X3',d.series[0].serie],['X4'],['X5',recipes[0].id],['X6',recipes[0].id],['X7','FOS-01']])assert(a.act(k,id),k);
  }
  if(strategy!=='reserva')for(const r of recipes)if((a.p.replicas[r.id]||0)===r.n-1)a.act('X1',r.id);
  const v=a.parts();
  surplus.push({seed:x.seed,strategy,tracks,claws,leftTracks:i.fossil_track,leftClaws:i.fossil_claw,replicas:Object.values(a.p.replicas).reduce((v,n)=>v+n,0),netGBP:s.money-M,K:s.knowledge-K,P:s.prestige-P,permanent:round(v.permanent),temporary:v.temporary});
 }
}
assert.equal(surplus.length,21);save('excedentes',surplus);
