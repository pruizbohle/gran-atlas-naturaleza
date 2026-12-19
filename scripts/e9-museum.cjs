'use strict';
const assert=require('assert/strict'),cfg=require('../docs/bal01e9/configuracion.json');
const {d,T,grades,breakdown,activities}=require('./e9-paleo.cjs');
const {levels}=require('./e7-museum.cjs');
function patch(app){
 const sub=(a,b)=>{assert(app.includes(a),a);app=app.replace(a,()=>b)};
 // Leave the original set test in place, bypassing only the experimental E.7 override.
 sub('function museumFossilSetBonus(){','function museumFossilSetBonus() {');
 sub('+museumFossilSetBonus()+museumCurationBonus()', '+museumFossilSetBonus()+(window.e9?.rate()||0)+museumCurationBonus()');
 sub("earnMoney(museumRate()*(elapsed/60000),'museo')","earnMoney(window.e9.integrate(museumRate(),previous,elapsed),'museo')");
 sub('existingTotal:sum,newBonuses:[],total,perHour:total*3600','existingTotal:sum,newBonuses:window.e9?[window.e9.parts()]:[],total,perHour:total*60');
 sub('offlineMax:total*MAX_OFFLINE_MS/1000,consistent:Math.abs(base*(1+sum)-total)','offlineMax:window.e9?window.e9.integrate(total,Date.now(),MAX_OFFLINE_MS):total*MAX_OFFLINE_MS/60000,consistent:Math.abs(base*(1+sum+(window.e9?.rate()||0))-total)');
 sub('combined:z.total+art,combinedPerHour:(z.total+art)*3600','combined:z.total/60+art,combinedPerHour:z.perHour+art*3600');
 sub('offlineZoological:z.total*h,offlineArtifacts:art*h,offlineCombined:(z.total+art)*h','offlineZoological:z.offlineMax,offlineArtifacts:art*h,offlineCombined:z.offlineMax+art*h');
 sub('A1.withSource(source,()=>addInventory(id,n));','A1.withSource(source,()=>addInventory(id,n));window.e9?.sync();');
 sub("const key=state.museum.wing+'|'","const key=(window.e9?.cache()||'')+state.museum.wing+'|'");
 sub('model:X5.compute(state,CAT,slots())','model:window.e9?window.e9.enhance(X5.compute(state,CAT,slots())):X5.compute(state,CAT,slots())');
 sub('const stock=id=>E.stock(state,id,reserved);',`const stock=id=>{
  const q=E.stock(state,id,reserved);
  if(window.e9?.enabled)q.tradable=Math.min(q.tradable,window.e9.status(id)?.spare??q.tradable);
  return q;
 };`);
 return app.replace(/\n\}\)\(\);\s*$/,()=> '\nwindow.e9Curate=curateMuseum;\n})();');
}
function game(seed,saved,variant=cfg.recommended){
 assert(Object.hasOwn(cfg.variants,variant));
 const h=require('./e8-effects.cjs').game(seed,saved&&structuredClone(saved),cfg.equipment,[],patch);
 const {g}=h,s=g.state,m=s.museum;
 const p=m.e9??={clock:0,paid:{},donated:{},mastery:{},replicas:{},rooms:{},books:{},studies:0,prepared:0,
  prepareAt:0,showAt:0,showStart:0,showEnd:0,exchange:-1,caps:{},milestones:{}};
 const api=h.e9=h.window.e9={variant,p,scale:cfg.variants[variant],enabled:variant!=='historica',
  catalog:g.AtlasBeta560Actions.catalog,levels:()=>levels(s),
  artifact:(id,place='museo')=>api.enabled&&h.x.AtlasMEC06Actions.location(id)===place};
 Object.assign(api,activities(h,api),require('./e9-cabinets.cjs')(h,api));
 const register=api.sync;
 api.sync=()=>{
  require("./e7-levels.cjs").migrate(s);register();
  for(const [id,n] of Object.entries(api.levels()))for(let i=1;i<=n;i++)p.milestones[id+'/'+grades[i]]=true;
 };
 api.cache=()=>JSON.stringify([p.caps,p.until>h.now?p.feature:null,variant]);
 api.parts=(at=h.now)=>{
  const r=breakdown(api.levels(),p,api.visible);
  const relics=g.MUSEUM_RELICTS.filter(x=>m.relicts[x.id]&&m.displays['relict:'+x.id]!==false).length;
  const legends=Object.values(s.legendaryFound||{}).filter(Boolean).length;
  r.recognition=Math.min(T.reconocimiento,.1*(Math.floor(relics/5)+[1,3,5,10].filter(n=>legends>=n).length));
  r.mastery=Math.min(T.maestria,.0125*Object.values(p.mastery).reduce((a,b)=>a+b,0));
  const eggs=api.catalog.collections.get('Huevos de aves');
  r.bird=api.artifact('automata_ave')&&eggs.ids.some(k=>api.status(k).exhibited)?.1:0;
  const raw=r.development+r.series+r.replicas+r.halls+r.recognition+r.mastery+r.bird;
  r.permanent=api.enabled?Math.min(T.bloque_d7,raw):0;
  r.temporary=api.enabled&&p.showStart<=at&&at<p.showEnd?Math.min(T.temporal,1.2,T.bloque_d7-r.permanent):0;
  r.total=r.permanent+r.temporary;return r;
 };
 api.rate=()=>api.parts().total/100;
 api.integrate=(rate,start,elapsed)=>{
  if(!elapsed)return 0;
  const base=Object.keys(m.exhibits).reduce((a,id)=>a+g.exhibitIncome(id),0);
  const overlap=Math.max(0,Math.min(start+elapsed,p.showEnd)-Math.max(start,p.showStart));
  const current=api.parts(),extra=overlap?api.parts(p.showStart).temporary:0;
  return ((rate-base*current.temporary/100)*elapsed+base*extra*overlap/100)/60000;
 };
 const voyage=h.e8.voyage;
 h.e8.voyage=(job,mode,price)=>{
  voyage(job,mode,price);
  const c=job.config;
  c.e9={astrolabe:api.artifact('astrolabio_laton'),coil:mode.orden>=3&&api.artifact('induccion_farad')};
  if(c.e9.astrolabe)c.knowledge+=Math.round(c.knowledge*.03);
  if(c.e9.coil)job.duration=Math.max(30000,Math.ceil(job.duration*.96/1000)*1000);
  return job;
 };
 const tick=h.e6.tick,build=h.build;
 h.e6.tick=()=>{tick();api.sync()};
 h.build=(...args)=>{const ok=build(...args);if(ok)api.sync();return ok};
 api.sync();return h;
}
module.exports={game,cfg};
if(require.main===module){
 const h=game(29,null,'D7'),s=h.g.state,a=h.e9;
 const effects={
 astrolabio_laton:'Expuesto · +3 % K al reservar expedición programada',
 induccion_farad:'Expuesta · −4 % duración programada desde Extendida',
 automata_ave:'Expuesto con huevos en gabinete · +0,10 pp',
 camara_daguerrotipos:'Expuesta · +15 % K inicial de imágenes',
 linterna_magica:'Expuesta · +1 h a X6',
 maquina_electrostatica:'Expuesta · −10 % £ de X1',
 microscopio_compuesto:'En taller · −20 % espera X4'
 };
 require('./e9-paleo.cjs').save('artefactos',d.artefactos.map(r=>{
  const x=h.x.AtlasMEC06.ARTIFACTS[r.id];
  return {id:r.id,nombre:r.nombre,atractivo:x.attraction,vigente:x.benefits||'MEC06',lugares:x.places.join(', '),experimental:effects[r.id]||'Solo función vigente'};
 }));
 h.x.AtlasMEC03Actions.grant('BOT-01',3,'campo','campo',1);a.sync();
 h.g.AtlasBeta560Actions.toggle('BOT-01');assert.equal(a.status('BOT-01').exhibited,1);
 assert(a.donate('BOT-01'));assert(!a.donate('BOT-01'));
 const b=game(29,h.e6.exportData(),'D7');
 assert.equal(b.g.state.knowledge,s.knowledge);assert.equal(b.e9.status('BOT-01').spare,0);
}
