'use strict';
const awards={
 'P-BASE':{map:0,visit:0,collection:0,mount:0,relict:0,legendary:0},
 'P-CONSERVADOR':{map:1,visit:1,collection:1,mount:1,relict:1,legendary:1},
 'P-DIVERSIFICADO':{map:2,visit:2,collection:2,mount:2,relict:1,legendary:1},
 E4:{map:2,visit:0,collection:0,mount:0,relict:0,legendary:0}
};
const editions=[20,50,100,150,225,300].map((books,i)=>({
 id:'atlas-'+(i+1),name:['Primer Atlas regional','Atlas ampliado','Compendio continental','Atlas comparado','Gran síntesis naturalista','Edición mayor'][i],
 books,regions:[4,8,14,20,28,36][i],research:[6,10,14,18,22,26][i],
 cost:[500,1500,4000,8000,14000,22000][i],points:[2,3,4,5,6,7][i]
}));
function install(cfg,awards,editions){
 const s=state,weights=awards[cfg.prize],legacy=!s.e5Paid;
 s.e5Paid??={};
 const count=o=>Object.values(o).filter(Boolean).length;
 function grant(key,value,history=false){
  if(Object.hasOwn(s.e5Paid,key))return false;
  s.e5Paid[key]=history?0:value;
  if(!history&&value){window.audit.source=key.split(':')[0];s.prestige+=value;window.audit.source=null}
  return true;
 }
 function scan(history=false){
  for(const d of CARTOGRAPHY3400)if(s.craftedItems[d.map])grant('map:'+d.map,weights.map,history);
  for(const r of REGIONS)if(s.regionsVisited[r.id]&&r.continent!=='Europa')grant('visit:'+cartographicContinent3400(r),weights.visit,history);
  for(const m of MUSEUM_FOSSIL_RECIPES)if(m.unique&&s.museum.collections[m.id])grant('mount:'+m.id,weights.mount,history);
  for(const [kind,source] of [['relict',s.museum.relicts],['legendary',s.legendaryFound]])for(const id of Object.keys(source||{}))if(source[id])grant(kind+':'+id,weights[kind],history);
  for(const [id,c] of globalThis.AtlasBeta560Actions.catalog.collections)
   if(c.ids.every(k=>globalThis.AtlasMEC01.discovered(s,k)))grant('collection:'+id,weights.collection,history);
 }
 function next(){
  const ed=editions.find(r=>!Object.hasOwn(s.e5Paid,r.id));
  if(ed&&count(s.published)>=ed.books&&count(s.regionsVisited)>=ed.regions&&count(s.purchases)>=ed.research&&s.knowledge>=ed.cost)return ed;
 }
 scan(true);
 if(legacy)for(const ed of editions)if((s.e4Edition||0)>=ed.books)grant(ed.id,0,true);
 if(cfg.editions){
  compileAtlas=()=>{
   const ed=next();if(!ed)return false;
   s.knowledge-=ed.cost;
   grant(ed.id,ed.points);return true;
  };
 }
 window.e5={scan,next:cfg.editions?next:()=>null};
}
module.exports={install,awards,editions};
