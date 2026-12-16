// Consultas de solo lectura. No utilizan acciones de GM ni escriben en el perfil.
module.exports=function ficha(h,id,selection=[]){
 const {g,x}=h,s=g.state;
 if(!s.purchases[id])return null;
 const catalog=x.AtlasBeta560Actions.catalog;
 const pieces=[...catalog.items.values()].filter(v=>v.collectible);
 const groups=()=>[...catalog.collections].map(([key,c])=>({key,
  missing:c.ids.filter(k=>!x.AtlasMEC01.discovered(s,k)),
  origins:[...new Set(c.ids.map(k=>catalog.items.get(k)?.continent))]}));
 const stock=k=>s.inventory[k]||0;
 const requirements=recipes=>{
  const total={};
  for(const r of recipes)for(const [k,n] of Object.entries(r.requires))total[k]=(total[k]||0)+n;
  return Object.entries(total).map(([k,n])=>({id:k,n,stock:stock(k),deficit:Math.max(0,n-stock(k))}));
 };
 const mounts=g.MUSEUM_FOSSIL_RECIPES.filter(r=>r.unique&&!s.museum.collections[r.id]);
 const regional=c=>g.REGIONS.filter(r=>h.window.e4.continent(r)===c&&s.regionsVisited[r.id]);
 const species=c=>[...new Set(regional(c).flatMap(r=>r.species))].filter(k=>s.discovered[k]);
 const census=(c,field)=>{
  const groups={};
  for(const k of species(c))for(const value of g.SPECIES[k][field]||[])groups[value]=(groups[value]||0)+1;
  return Object.entries(groups);
 };
 const routes=()=>g.VOYAGES.map(v=>({id:v.id,duration:v.seconds,money:v.cost,knowledge:v.knowledge,net:v.prize-v.cost,ready:g.voyageRoute3280(v).ready}));
 const gear=ids=>ids.map(k=>({id:k,slot:g.ITEMS[k].slot,bonus:g.ITEMS[k].bonus,owned:stock(k),materials:requirements([g.RECIPES[k]])}));
 const plan={
  n_conserv_1:()=>pieces.filter(v=>stock(v.id)>1).map(v=>({id:v.id,family:v.collection,extra:stock(v.id)-1})),
  n_taller_1:()=>requirements(selection.slice(0,2).map(k=>g.RECIPES[k]).filter(Boolean)),
  n_museo_1:()=>groups().filter(v=>v.missing.length).sort((a,b)=>a.missing.length-b.missing.length),
  n_museo_2:()=>mounts.map(r=>({name:r.name,missing:requirements([r]).filter(v=>v.deficit)})),
  n_museo_3:()=>groups().filter(v=>!v.missing.length),
  n_montaje_na:()=>requirements(mounts.filter(r=>selection.includes(r.id))),
  n_caravana_1:()=>g.TRADE_ROUTES.map(r=>({id:r.id,hours:r.hours,netHour:(r.money-r.cost)/r.hours,rewards:r.rewards})),
  n_censo_as:()=>census('Asia','habitats'),n_censo_af:()=>census('África','times'),n_censo_na:()=>census('Norteamérica','seasons'),
  n_prosp_1:()=>pieces.filter(p=>p.continent===g.REGIONS.find(r=>r.id===s.currentRegion)?.continent&&(!selection.length||selection.includes(p.collection))).map(v=>v.id),
  n_prosp_2:()=>pieces.filter(p=>/mineral|metal|roca/i.test(p.collection)&&!x.AtlasMEC01.discovered(s,p.id)).map(v=>v.id),
  n_prosp_3:()=>groups().filter(c=>c.missing.length&&selection.includes(c.key)),
  n_equip_1:()=>gear(['field_hat','feather_cap']),n_equip_2:()=>gear(['binoculars','brass_compass']),
  n_equip_3:()=>gear(['rain_hood','sturdy_pack']),n_equip_4:()=>gear(['scholar_hat','field_telescope']),
  n_nav_af:()=>routes().filter(v=>v.id.includes('survey')),
  n_exp_oc:()=>routes().filter(v=>v.ready).map(v=>({...v,cycles12:Math.floor(43200/v.duration),cycles24:Math.floor(86400/v.duration)})),
  n_cart_ma:()=>requirements([g.RECIPES.world_map]),
  n_polo_equip:()=>requirements([g.RECIPES.polar_coat,g.RECIPES.sounding_kit]),
  n_cart_pr:()=>requirements([g.RECIPES.sounding_kit]),
  n_ictio_ma:()=>species('Océanos').map(k=>({id:k,rarity:g.SPECIES[k].rare,weight:h.window.e4.weight(k)})),
  n_ocean_1:()=>['Océanos','Océanos profundos','Fosas abisales'].map(c=>({c,registered:species(c).length})),
  n_ocean_2:()=>regional('Océanos').map(r=>({id:r.id,habitats:r.habitats,observed:r.species.filter(k=>s.discovered[k]).length,total:r.species.length})),
  n_registro:()=>regional('Fosas abisales').map(r=>({id:r.id,published:r.species.filter(k=>s.published[k])}))
 };
 return plan[id]?.()??null;
};
