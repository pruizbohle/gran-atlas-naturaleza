'use strict';
const tree=require('../docs/bal01e4/arbol.json');
const excluded=new Set(require('../docs/bal01e4/consultas.json').map(r=>r.id));
const {floors}=require('./e4-engine.cjs');
const facilities=require('../docs/bal01e4/instalaciones.json');
const gates=['asia_1','africa_1','nuevo_mundo_1','norteamerica_1','sudamerica_1','oceania_1','polos_1','mares_superficiales_1','exploracion_profunda_1','exploracion_abisal_1'];
const boot=['capacitacion_1','novato','astillero','metodo_1','rutas_1','rutas_2'];
const science=['cuaderno_1','sociedad_1','gabinete_1','metodo_2','casco_1','flota_1','economia_museo_1','capacitacion_2','metodo_3','n_auxiliar_0','n_auxiliar_1','prismaticos_1','prismaticos_2','censo_campo_1','grupos_1','grupos_2','etologia_1','etologia_2','paleontologia_1','excavaciones_1','paleontologia_2','preparacion_fosiles_1','grupos_3','grupos_auto_1'];
function policy(h,mode){
 const info=h.window.b?new Set():excluded;
 const {g,x}=h,s=g.state,camp=x.AtlasCampMEC02,soc=x.AtlasMEC04;
 const exposure={},equipment=Object.keys(g.ITEMS).filter(k=>g.ITEMS[k].slot&&g.RECIPES[k]);
 const book=(key,label,cost)=>exposure[key]={label,cost,reason:'bloqueado'};
 for(const n of g.RESEARCH_NODES)book(n.id,n.desc,[n.money,n.knowledge]);
 for(const f of facilities)book(f.id+f.level,f.functions.join(' / '),[f.cost.money,f.cost.knowledge]);
 for(const id of equipment)book(id,g.ITEMS[id].bonus,g.RECIPES[id].requires);
 const level=()=>h.window.e4Stage();
 function options(day,session){
  const list=[],stage=level(),region=r=>h.window.e4.continent(r);
  function add(i,key,seconds,score,run,invest=false,cost=0){list.push({i,key,seconds,score,run,invest,cost})}
  const next=g.CARTOGRAPHY3400.find(d=>!s.purchases[d.research]);
  const saving=next&&(s.inventory[next.map]||s.inventory[next.piece]>=7);
  const reserve=150+(saving?g.RESEARCH_NODES.find(n=>n.id===next.research).money:0);
  const buffer=reserve+(mode==='P3'&&stage>=1?(stage===1?500:2000):0);
  function see(i,visible,possible,reason){
   const r=exposure[i];if(r.buy)return;
   if(visible)r.available??=day;
   if(possible)r.possible??=day;
   r.reason=reason||(possible?'asequible sin prioridad':visible?'requisitos o saldo':'bloqueado');
  }
  for(const n of g.RESEARCH_NODES){
   const i=n.id,extra=i==='novato',gate=gates.includes(i);
   if(s.purchases[i]&&!extra)continue;
   const visible=stage>=n.e4Stage&&n.reqAll.every(k=>s.purchases[k]);
   const can=visible&&g.canBuy(n);
   see(i,visible,can,info.has(i)?'consulta excluida':null);
   if(info.has(i)||!can)continue;
   const early=boot.includes(i)&&!s.purchases[i];
   if(!gate&&!early&&s.money<n.money+buffer){exposure[i].reason='reserva';continue}
   let score=gate?160:early?135-boot.indexOf(i):science.includes(i)?78-science.indexOf(i):0;
   if(extra&&!early)score=s.helpers<Math.min(stage*2+1,6)?68-s.helpers:0;
   if(i.startsWith('n_cart_')&&next&&i==='n_cart_'+['as','af','','sa','oc','po'][g.CARTOGRAPHY3400.indexOf(next)]&&!saving)score=62;
   if(i==='excavaciones_1')score=95;
   if(h.window.b&&!score&&["n_metodo_1","n_conducta_1","n_logistica_1","n_museo_1","n_paleo_cons","n_series_1","n_prosp_1","n_caravana_1","n_taller_1","n_equip_1"].includes(i))score=48;
   if(h.e6&&['d4_campanas','n_turnos_1','d4_largo','d4_gran','n_auxiliar_2','n_auxiliar_3'].includes(i))score=52;
   if(!score)continue;
   add(i,(extra?'ayudante:':'investigación:')+i,extra?16:gate?40:28,score,()=>g.buyNode(i),!gate&&!early,n.money);
  }
  for(const f of facilities){
   const id=f.id,i=id+f.level,lv=camp.level(s,id),visible=stage>=f.stage&&(id!=='shipyard'||s.upgrades.shipyard);
   if(lv>=f.level){
    if(visible&&!exposure[i].buy){see(i,true,true);Object.assign(exposure[i],{buy:day,reason:'inicial'})}
    continue;
   }
   const can=visible&&lv+1===f.level&&camp.check(s,id).ok;
   see(i,visible&&lv+1===f.level,can);
   if(!can||f.cost.money+reserve>s.money)continue;
   const demand={shipyard:s.museum.voyagesCompleted>=6,caravan:!!s.commerce.seq,workshop:Object.keys(s.craftedItems).length>=2,surveys:!!s.prospections?.seq,excavations:s.museum.excavationSeq>0};
   if(!demand[id])continue;
   add(i,'instalación:'+i,52,(mode==='P3'?91:76)-f.level*3,()=>g.mec02Action('mec02-upgrade',id),true,f.cost.money);
  }
  for(const id of Object.keys(g.RECIPES)){
   const item=g.ITEMS[id],gear=equipment.includes(id),owned=s.inventory[id]>0;
   if(gear)see(id,stage>=1,g.canCraft(id));
   if(owned&&gear&&!s.equipment[item.slot])add(id,'equipar:'+id,12,87,()=>g.equipItem(id),true);
   if(owned||!g.canCraft(id))continue;
   const vital=id.endsWith('_map')||['brass_compass','oceanic_quadrant','polar_coat','sounding_kit'].includes(id);
   const desired=['field_hat','binoculars','feather_cap','sturdy_pack','rain_hood','field_telescope','scholar_hat','amulet'];
   if(!vital&&!desired.includes(id))continue;
   if(!vital&&s.craftedItems[id]&&!(id==='sturdy_pack'&&s.craftedItems.polar_coat&&!s.craftedItems.sounding_kit))continue;
   if(!vital&&stage<2&&['field_telescope','scholar_hat','rain_hood','sturdy_pack'].includes(id))continue;
   add(id,'fabricar:'+id,30,vital?170:72,()=>g.craftItem(id),!vital);
  }
  const visited=new Set(g.REGIONS.filter(r=>s.regionsVisited[r.id]).map(region));
  const routes=g.REGIONS.filter(r=>!s.regionUnlocked[r.id]&&g.regionRequirementsMet(r));
  const target=routes.find(r=>!visited.has(region(r)))||routes[0];
  if(target)add(null,'abrir:'+target.id,32,!visited.has(region(target))||stage===0?180:session%3===0?88:44,()=>g.unlockRegion(target.id));
  const ed=h.window.e5?.next();
  if(ed)add(null,'edición:'+ed.id,55,125,()=>h.window.e4.compile());
  const books=Object.keys(s.published);
  const specimen=books.filter(i=>!s.museum.exhibits[i]&&g.exhibitPrice(i)+buffer<=s.money).sort((a,b)=>g.exhibitPrice(b)-g.exhibitPrice(a))[0];
  if(stage&&specimen&&Object.keys(s.museum.exhibits).length<Math.min([0,3,7,12,18,24][s.museum.wing],stage*3))add(null,'museo:'+specimen,36,82,()=>g.exhibitAnimal(specimen),true,g.exhibitPrice(specimen));
  if(x.AtlasMEC04Actions.eligibility().ok)add(null,'ascenso',36,119,()=>g.mec02Action('mec04-ascend',''));
  const ids=Object.keys(s.discovered).filter(i=>!s.published[i]).sort((a,b)=>(s.stages[b]||0)-(s.stages[a]||0)||s.sightings[b]-s.sightings[a]);
  for(const i of ids){
   const n=s.stages[i]||0;
   if(n===5){add(null,'publicación:'+i,32,118,()=>g.publishMonograph(i));break}
   const req=g.stageRequirements(i,n);
   if(!req.extraOk||!req.sightOk||!req.knowledgeOk)continue;
   if(s.money-req.money<reserve){
    if(s.knowledge>req.knowledge+320&&!saving)add(null,'canje',8,90,()=>g.exchangeNotes());
    break;
   }
   if(req.allOk){
    add(null,'cuaderno:'+i,18+n*4,mode==='P1'?64+n*4:80+n*2,()=>g.advanceSpecies(i),false,req.money);break;
   }
  }
  return {list,reserve,buffer};
 }
 return {options,exposure};
}
module.exports={policy,info:excluded,tree};
