'use strict';
const {d,H}=require('./e9-paleo.cjs'),cfg=require('../docs/bal01e9/configuracion.json');
function cabinets(h,api){
 const s=h.g.state,p=api.p,c=api.catalog,M=h.x.AtlasMEC01;
 const known=id=>M.discovered(s,id);
 function status(id){
  if(!c.items.get(id)?.collectible)return null;
  const x=M.pieceStatus(s,c,id);
  return {...x,spare:Math.max(0,x.owned-x.exhibited-1)};
 }
 const k=id=>d.k_descubrimiento_por_rareza[c.items.get(id).rarity];
 const collections=new Map(d.colecciones.map(r=>[r.coleccion,r]));
 const pay=(key,knowledge,prestige=0)=>{
  if(Object.hasOwn(p.paid,key))return;
  const K=Math.max(knowledge>0?1:0,Math.round(knowledge*api.scale)),P=api.variant==='D7'?prestige:0;
  p.paid[key]={K,P};s.knowledge+=K;s.prestige+=P;
 };
 function sync(){
  if(!api.enabled)return;
  M.reconcileRegistry(s,c,'otros',h.now);
  const counts={},complete=new Set();
  for(const [name,r] of collections){
   const box=counts[r.gabinete]??={all:0,seen:0};
   const ids=c.collections.get(name).ids;
   let n=0;
   for(const id of ids)if(known(id)){
    n++;
    const photo=name==='Imágenes daguerrotipadas'&&api.artifact('camara_daguerrotipos');
    pay('pieza/'+id,k(id)*(photo?1.15:1));
   }
   box.all+=ids.length;box.seen+=n;
   if(2*n>=ids.length)pay('mitad/'+name,r.k_sello*.25);
   if(n===ids.length){complete.add(name);pay('sello/'+name,r.k_sello)}
  }
  for(const [name,list] of Object.entries(d.familias))if(list.every(k=>complete.has(k)))
   pay('familia/'+name,list.reduce((a,k)=>a+collections.get(k).k_sello,0)*.25,1);
  for(const [key,{seen,all}] of Object.entries(counts)){
   const x=seen/all;
   p.caps[key]=x===1?1.25:x>=.75?1.15:x>=.5?1.1:1;
   if(x===1)pay('gabinete/'+key,0,2);
  }
  const clues=h.g.MUSEUM_RELICTS.reduce((v,r)=>v+Math.min(3,s.museum.relictLeads?.[r.id]||0),0);
  for(const n of [5,10,20])if(clues>=n)pay('indicios/'+n,10*n);
 }
 function donate(id){
  const n=p.donated[id]||0;
  if(!api.enabled||!status(id)?.spare||n>=5)return false;
  s.inventory[id]--;p.donated[id]=n+1;pay('donacion/'+id+'/'+n,k(id)*.25*cfg.donation[n]);return true;
 }
 function study(name){
  const r=c.collections.get(name),n=p.mastery[name]||0;
  if(!api.enabled||!r||n>=3||s.museum.wing<[2,4,5][n])return false;
  let left=4;const costs=[];
  for(const id of r.ids){
   const take=Math.min(left,status(id).spare);
   if(take)costs.push([id,take]);left-=take;
  }
  if(left)return false;
  for(const [id,q] of costs)s.inventory[id]-=q;
  p.mastery[name]=n+1;return true;
 }
 function feature(name){
  const r=c.collections.get(name);
  if(!api.enabled||!r||s.museum.wing<3||!r.ids.some(id=>status(id).exhibited)||h.now!==s.lastTick)return false;
  p.feature=name;p.until=h.now+cfg.monthlyDays*24*H;return true;
 }
 // The engine memoizes the base model. Only rebuild the affected capped parts.
 function enhance(model){
  if(!api.enabled)return model;
  const theme=model.themes.find(t=>t.collection===p.feature&&p.until>h.now);
  for(const a of Object.values(model.activities)){a.raw=0;a.parts=[]}
  for(const b of h.x.AtlasMEC05.BENEFITS){
   const a=model.activities[b.activity],box=model.cabinets[b.cabinet];
   const max=b.max*(p.caps[b.cabinet]||1);
   const extra=theme?.cabinet===b.cabinet?Math.min(.12,theme.bonus*1.25)-theme.bonus:0;
   const pieces=Math.min(max,box.points*b.perPoint),themes=Math.min(max,(box.themeBonus+extra)*b.themeScale);
   const value=pieces+themes;
   if(value>0)a.parts.push({benefit:b.id,cabinet:b.cabinet,pieces,themes,value});
   a.raw+=value;
  }
  for(const a of Object.values(model.activities)){a.total=Math.min(a.raw,a.cap);a.capped=a.raw>a.cap}
  return model;
 }
 return {status,sync,donate,study,feature,enhance};
}
module.exports=cabinets;
