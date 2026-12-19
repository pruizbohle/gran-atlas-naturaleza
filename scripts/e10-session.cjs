'use strict';
const {ids}=require('./e7-levels.cjs'),{coat,jacket,science}=require('./e8-gear.cjs');
const pieces=require('../docs/bal01e9/piezas.json');
module.exports=function advanced(h,act,marks,day,session,paleo){
 const {g,e9:a}=h,s=g.state,i=s.inventory,m=s.museum;
 const gear=paleo&&i[coat]?coat:session%3===0&&i[science]?science:jacket;
 if(i[gear]&&s.equipment.torso!==gear)act('equipar:'+gear,12,()=>g.equipItem(gear));
 if(session%4===0){
  const piece=pieces.find(r=>i[r.id]&&!a.status(r.id).exhibited&&(m.cabinets[r.cabinet]||[]).length<4*m.wing);
  if(piece)act('vitrina:'+piece.id,15,()=>g.AtlasBeta560Actions.toggle(piece.id));
  else {
   const dup=pieces.find(r=>i[r.id]>=3&&a.status(r.id).spare&&(a.p.donated[r.id]||0)<5);
   if(dup)act('donar:'+dup.id,15,()=>a.donate(dup.id));
  }
 }
 if(!paleo)return;
 const site=g.MUSEUM_DIG_SITES.filter(x=>g.canStartExcavation(x.id)).sort((x,y)=>y.skull-x.skull)[0];
 if(site&&s.money>Math.max(500,site.money*2)&&s.knowledge>Math.max(200,site.knowledge*2)){
  const o=s.purchases.n_montaje_na&&s.purchases.paleontologia_3&&!i.fossil_skull?'craneal':'estandar';
  if(act('excavación',24,()=>h.dig(site.id,'P3',o)))marks.dig??=day;
 }
 const levels=a.levels();
 for(const id of ids.slice().sort((x,y)=>(levels[x]||0)-(levels[y]||0))){
  const q=h.e8.quote(id);
  if(q.next&&!Object.keys(q.missing).length){act('muestra:'+id,24,()=>h.build(id));break}
 }
 if(i.fossil_track>10&&i.fossil_claw>5&&s.money>3000){
  const id=ids.find(k=>levels[k]>=3&&!a.p.books[k]);
  const attempt=(k,t)=>act(k,20,()=>a.act(k,t));
  if(id&&Object.keys(a.p.books).length<5&&attempt(a.p.prepared?'X5':'X4',id))return;
  for(const k of ids)if(levels[k]>=3&&attempt('X1',k))return;
  for(let r=0;r<6;r++)if(attempt('X2',r))return;
  if(session%4===0)attempt('X6',ids.find(k=>levels[k]>=3));
 }
};
