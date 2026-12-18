'use strict';
const fs=require('fs'),{ids,quote}=require('./e7-levels.cjs'),{game,levels}=require('./e7-museum.cjs');
module.exports=(id,seed,profile)=>{
 const plan=require('./e6-plan.cjs')('E6-INT',seed),file='docs/bal01e6/runs/E6-INT-'+profile+'-'+seed+'.json';
 const {day,marks}=JSON.parse(fs.readFileSync(file));
 const saved=JSON.parse(require('zlib').gunzipSync(fs.readFileSync(file+'.gz')));
 return {day,marks,game:base=>id==='E7-C'?plan.game(base,saved):game(seed,saved),
 snapshot(h,v){
  plan.snapshot(h,v);
  const s=h.g.state;
  if(s.museum.e7)Object.assign(v,{samples:levels(s),bonus:s.museum.e7.benefit.bonus});
 }};
};
module.exports.session=(h,act,marks,day)=>{
 const s=h.g.state;
 const site=h.g.MUSEUM_DIG_SITES.filter(x=>h.g.canStartExcavation(x.id)).sort((x,y)=>y.skull-x.skull)[0];
 if(site&&s.money>500&&s.knowledge>200){
  const o=s.purchases.n_montaje_na&&s.purchases.paleontologia_3&&!s.inventory.fossil_skull?'craneal':'estandar';
  if(act('excavación',24,()=>h.dig(site.id,'P3',o)))marks.dig??=day;
 }
 for(const id of ids.slice().sort((a,b)=>(s.museum.e7.samples[a]?.level||0)-(s.museum.e7.samples[b]?.level||0))){
  const q=quote(s,id);
  if(q.next&&!Object.keys(q.missing).length){act('muestra',24,()=>h.build(id));break}
 }
};
