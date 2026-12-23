'use strict';
const fs=require('node:fs'),H=require('../tests/helpers/bal02-research.cjs');
const h=H.play(),g=h.g,dir='docs/bal02/';
const write=(id,data)=>fs.writeFileSync(dir+'B5-'+id+'.json',JSON.stringify(data,null,1)+'\n');
const activities=[];
const ui={AtlasMEC06:h.x.AtlasMEC06,AtlasMEC03Catalog:h.x.AtlasMEC03Catalog};
require('node:vm').runInNewContext(fs.readFileSync('www/js/inventory-ux01f.js','utf8'),ui);
const regular=JSON.parse(fs.readFileSync(dir+'B5-regular-B.json'));
function row(id,hours,cost,K,returnGBP,returnK,extra){
 const net=returnGBP-cost;
 activities.push({id,hours,slots:1,cost,K,returnGBP,returnK,net,netK:returnK-K,
  perSlotHour:+(net/hours).toFixed(3),perCalendarHour:Object.fromEntries([3,6,24].map(t=>[t,+(net/(Math.ceil(hours/t)*t)).toFixed(3)])),...extra});
}
const matrix=new Map(h.x.AtlasMEC06Actions.inventoryAudit().map(r=>[r.id,{
 id:r.id,name:r.name,category:r.category,sources:r.sources,uses:[...new Set([...r.uses.map(x=>x.label),...r.research,...r.commissions,...r.tradable,...(r.benefit?[r.benefit]:[])])],
 level:r.workshop,functions:new Set(),future:[]
}]));
function add(id,side,label,role){
 const r=matrix.get(id);if(!r)throw Error(id);
 if(!r[side].includes(label))r[side].push(label);r.functions.add(role);
}
for(const v of g.VOYAGES){
 const loot=[...g.V316_LOOT_BASE,...g.V316_LOOT_BY_ROUTE[v.id]||[]].filter(([id])=>!g.CARTOGRAPHY3400.some(d=>d.piece===id));
 row(v.id,g.voyageDuration(v.seconds)/3600,v.cost,v.knowledge,v.prize,v.notes,{loot,sample:v.sample,charts:g.CARTOGRAPHY3400.filter(d=>d.routes.includes(v.id)).map(d=>d.map)});
}
for(const [id,m] of Object.entries(g.TABLE_B4))if(m.obj){
 for(const [target,o] of Object.entries(m.obj)){
  const label=m.nombre+' · '+o.nombre;
  for(const k of Object.keys(m.mats))add(k,'uses',label,'expedición');
  for(const k of new Set([...Object.keys(o.w),...Object.keys(m.garantizado||{})]))add(k,'sources',label,'expedición');
  row(id+'/'+target,m.dur[2]/3600,m.costeL,m.costeK,m.ret,m.k,{requires:m.mats,rolls:m.rolls,weights:o.w,guaranteed:m.garantizado,
   extraFirst:Math.round(g.TABLE_B4['Recompensas L3'].perfil[0]*m.rolls),chartRolls:o.cart||0,tooth:target==='paleo'?.12:m.extra_fosil||0});
 }
}
for(const r of g.TRADE_ROUTES){
 const cargo=g.CARGO_MANIFESTS3390.find(m=>m.route===r.id);
 for(const k of Object.keys(cargo.requires))add(k,'uses',cargo.name,'comercial');
 for(const k of Object.keys(r.rewards))add(k,'sources',r.name,'comercial');
 for(const cost of new Set([r.cost,r.hours<=8?Math.ceil(.9*r.cost):r.cost])){
  for(const m of [null,cargo])row(r.id+(cost===r.cost?'':'/10%')+(m?'/'+m.id:''),r.hours,cost,r.knowledge,r.money+(m?.money||0),m?.knowledge||0,{requires:m?.requires||{},rewards:r.rewards,prestige:r.prestige});
 }
}
for(const d of g.SUPPLY_CONTRACTS3390)for(const id of Object.keys(d.requires))add(id,'uses',d.name,'comercial');
for(const d of g.REGIONAL_BARTERS3400)add(d.material,'uses',d.id+' ×'+d.quantity,'comercial');
for(const [id,r] of Object.entries(g.RECIPES))for(const k of Object.keys(r.requires))add(k,'uses',id,'fabricación');

for(const r of matrix.values()){
 const {id,category:c,functions:f}=r;
 r.inventory=ui.AtlasInventoryF.category(id,g.ITEMS[id]);
 if(r.inventory==='keys')f.add('clave');
 if(c==='material fósil'){f.add('paleontológico');r.future.push('B6 · revisar consumo repetido');}
 if(c==='equipamiento')r.future.push('B7 · revisar efectos');
 if(c==='coleccionable'){f.add('coleccionable');r.uses.push('Gabinete');r.future.push('B8 · excedentes');}
 if(c==='materia prima')f.add('común');
 if(/instrumento|artefacto/.test(c)||r.uses.some(x=>/estudio|investigaci/i.test(x)))f.add('científico');
 if(/mercancía/.test(c)||r.uses.some(x=>/trueque|mercado|Caravana/i.test(x)))f.add('comercial');
 if(!f.size||/animal|componente/.test(c))f.add('especializado');
 r.functions=[...f];
 r.inRegular=regular.obtained[id]||0;r.outRegular=regular.used[id]||0;
 r.class=r.uses.length?(r.sources.length?'A':'D'):r.future.length?'B':'C';
 if(r.inRegular>=50&&r.outRegular*10<r.inRegular){
  r.class='D';r.review='Acumulación en regular B';
 }
}
write('materiales',[...matrix.values()]);
write('rendimiento',{activities,probabilities:g.TABLE_B4['Recompensas L3'],charts:g.CARTOGRAPHY3400.map(d=>g.TABLE_B4[d.map]),market:g.TRADE_MARKET,barters:g.TRADE_BARTERS,contracts:g.SUPPLY_CONTRACTS3390});
