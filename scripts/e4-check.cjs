const assert=require('node:assert/strict'),fs=require('fs');
const {engine,floors,configs}=require('./e4-engine.cjs');
const dir='docs/bal01e4/';
function game(id){
 const {transform,preludeTransform}=engine(id);
 return require('../tests/helpers/mec01-game.cjs').make({full:true,headless:true,preludeTransform,app:transform(fs.readFileSync('www/js/app.js','utf8')).replace(/\n\}\)\(\);\s*$/, "\nwindow.testCompile=compileAtlas;\n})();")});
}
const save=(key,val)=>fs.writeFileSync(dir+key+'.json',JSON.stringify(val,null,2)+'\n');
const h=game('GEO-INTEGRAL'),g=h.g,s=g.state,e=h.window.e4;
assert.equal(g.RESEARCH_NODES.length,94);
assert.equal(e.interval(),5);
assert.equal(g.MUSEUM_DIG_SITES.length,10);
s.money=s.knowledge=1e6;
g.buyNode('metodo_1');assert.equal(e.interval(),3);
g.buyNode('metodo_2');assert.equal(e.interval(),3);
for(const [i,t] of require('../docs/bal01e4/etapas.json').entries()){
 if(i===0)continue;
 const r=g.REGIONS.find(x=>e.continent(x)===t.name&&x.id!==g.REGIONS[0].id);
 s.regionsVisited[r.id]=true;
 assert.equal(e.geo.stage(),i);
 if(i<=5){
  g.buyNode('metodo_'+(i+1));assert.equal(e.interval(),[3,2.5,1.5,1,.75,.5][i]);
 }
}
save('instalaciones',Object.keys(floors).flatMap(id=>h.x.AtlasCampMEC02.facility(id).levels.map(l=>({id,stage:floors[id][l.level-1],...l}))));
save('configuraciones',configs);
const tests=[];
for(const id of ['BASE','FIRST','GEO-INTEGRAL','R5']){
 const x=game(id),a=x.g.state;
 a.knowledge=5000;
 for(let i=0;i<25;i++){
  a.published[i]=true;
  if(i===19||i===24)for(let j=0;j<2;j++)(x.window.e4?.compile||x.window.testCompile)();
 }
 tests.push({id,points:a.prestige});
 assert.equal(a.prestige,id==='BASE'?4:id==='FIRST'?1:2);
}
save('ediciones',tests);
const demo=game('GEO-INTEGRAL'),a=demo.g,b=a.state,geo=demo.window.e4.geo;
demo.window.confirm=()=>true;
b.knowledge=b.money=1e7;b.prestige=550;
const evidence=[];
function supply(id){
 for(const [k,v] of Object.entries(a.RECIPES[id].requires))b.inventory[k]=v;
}
function buy(id){
 a.buyNode(id);assert.ok(b.purchases[id],id);
}
for(const id of ['capacitacion_1','astillero','rutas_1'])buy(id);
supply('oceanic_quadrant');
const site=a.MUSEUM_DIG_SITES[0];
b.regionUnlocked[site.region]=true;
const stages=require('../docs/bal01e4/etapas.json');
for(const {stage:i,name} of stages.slice(1)){
 const r=a.REGIONS.find(r=>demo.window.e4.continent(r)===name&&r.id!==a.REGIONS[0].id);
 if(i===2){
  buy('rutas_2');buy('paleontologia_1');
  for(const id of ['brass_compass','field_telescope','scholar_hat']){supply(id);a.craftItem(id)}
 }
 if(i===4||i===7||i===9){
  const obj={4:'oceanic_quadrant',7:'polar_coat',9:'sounding_kit'}[i];
  supply(obj);a.craftItem(obj);assert.ok(b.craftedItems[obj],obj);
  if(i===4)buy('nuevo_mundo_1');
 }
 if(i<=3)assert.ok(!a.canCraft('oceanic_quadrant'));
 if(i>=2&&i<=7){
  const d=a.CARTOGRAPHY3400[i-2];
  for(let j=0;j<12;j++)geo.award(d.piece);
  assert.equal(b.inventory[d.piece],10);
  a.craftItem(d.map);assert.ok(b.craftedItems[d.map],d.map);
  geo.award(d.piece);assert.equal(b.inventory[d.piece],0);
  buy(d.research);
 }
 if(i===8)a.craftItem('world_map');
 if(i>=8)buy(['mares_superficiales_1','exploracion_profunda_1','exploracion_abisal_1'][i-8]);
 assert.ok(a.regionRequirementsMet(r),name);
 a.unlockRegion(r.id);
 assert.equal(geo.stage(),i-1);
 a.setRegion(r.id);assert.equal(geo.stage(),i);
 if(i===4)buy('excavaciones_1');
 a.setRegion(a.REGIONS[0].id);assert.equal(geo.stage(),i);
 const dig=a.canStartExcavation(site.id);
 assert.equal(!!dig,i>=4);
 evidence.push({name,region:r.id,dig,returnStage:geo.stage(),tipo:'sintético'});
}
save('transiciones',evidence);
const compatibility=[];
for(const i of [0,1,2,3,4,10,11]){
 const x=game('GEO-INTEGRAL'),st=x.g.state,gg=x.window.e4.geo;
 for(const t of stages.slice(1,i+1))st.regionsVisited[x.g.REGIONS.find(r=>x.window.e4.continent(r)===t.name&&r.id!==x.g.REGIONS[0].id).id]=true;
 if(i){
  st.inventory.asia_map_piece=14;st.helpers=9;st.camp.levels.shipyard=4;
  st.inventory.fossil_skull=3;st.voyages.push({id:99,type:'north',endAt:1e12});
  if(i>=2)st.purchases.asia_1=1;
  if(i===11){st.craftedItems.oceanic_quadrant=true;st.craftedItems.polar_map=true;}
  if(i===10)st.inventory.world_map=1;
  if(i===1)st.inventory.north_america_map=1;
 }
 const before=JSON.stringify(st,(k,v)=>['inventory','craftedItems','e4Legacy'].includes(k)?undefined:v);
 gg.migrate();const once=JSON.stringify(st);gg.migrate();assert.equal(once,JSON.stringify(st));
 assert.equal(before,JSON.stringify(st,(k,v)=>['inventory','craftedItems','e4Legacy'].includes(k)?undefined:v));
 if(i){assert.equal(st.e4Legacy.asia_map_piece,4);assert.equal(st.inventory.asia_map_piece,10);assert.equal(st.inventory.fossil_skull,3)}
 if(i===1)assert.ok(st.craftedItems.north_america_map);
 compatibility.push({perfil:['Nueva','Europa avanzada','Asia','África','América'][i]|| (i===10?'Mundial':'Anticipada'),stage:gg.stage(),exceso:st.e4Legacy?.asia_map_piece||0,idempotente:true});
}
save('compatibilidad',compatibility);
const u=game('GEO-INTEGRAL'),ut=u.window.e4.geo,us=u.g.state;
assert.equal(ut.visibility().filter(v=>v==='anticipado').length,1);
assert.ok(ut.hint().includes('europeo'));
us.regionsVisited[u.g.REGIONS[1].id]=true;
assert.equal(ut.stage(),1);
const job={type:'north',id:1,startedAt:1};
assert.deepEqual(Array.from(ut.draw(job,{rate:.25,ahead:.001},()=>0)),['asia_map_piece','africa_map_piece']);
assert.deepEqual(Array.from(ut.draw({...job,type:'coast'},{rate:.35,ahead:.002},()=>0)),[]);
assert.ok(!u.x.AtlasCampMEC02.check(us,'caravan').ok);
us.purchases.asia_1=1;ut.migrate();
assert.equal(us.inventory.asia_map,1);
assert.equal(ut.progress()[0].progress,'10/10');
assert.equal(ut.draw(job,{rate:.25,ahead:.001},()=>0).length,1);
us.inventory.asia_map_piece=15;ut.migrate();u.g.persist();
const cfg=engine('GEO-INTEGRAL');
const reload=require('../tests/helpers/mec01-game.cjs').make({full:true,headless:true,store:{gran_atlas_v05:JSON.stringify(us)},app:cfg.transform(fs.readFileSync('www/js/app.js','utf8')),preludeTransform:cfg.preludeTransform});
assert.equal(reload.g.state.e4Legacy.asia_map_piece,5);
assert.ok(reload.window.e4.geo.progress()[0].complete);
const ficha=require('./e4-fichas.cjs');
const reports=[];
for(const node of require('../docs/bal01e4/arbol.json').filter(n=>!n.before&&!/^(metodo_|n_auxiliar_|n_cart_(as|af|sa|po|oc)$)/.test(n.id))){
 assert.equal(ficha(h,node.id),null);
 s.purchases[node.id]=1;
 const rows=ficha(h,node.id,['field_hat','rain_hood']);
 assert.ok(Array.isArray(rows),node.id);
 reports.push({id:node.id,rows:rows.length});
}
assert.equal(reports.length,26);
save('consultas',reports);
const {catalog}=g.AtlasBeta560Actions;
assert.deepEqual([Object.keys(g.SPECIES).length,g.REGIONS.length,catalog.pieces.length,catalog.collections.size,
 g.MUSEUM_FOSSIL_RECIPES.filter(r=>r.unique).length,g.LEGENDARY_SPECIMENS.length,g.MUSEUM_RELICTS.length,
 Object.keys(s.equipment).length,g.MAX_OFFLINE_MS],[1000,125,431,32,30,30,20,4,28800000]);
const auto=game('GEO-INTEGRAL'),at=auto.g.state;
at.money=at.knowledge=1e6;
for(let i=0;i<5;i++){
 if(i){
  const r=auto.g.REGIONS.find(r=>r.continent===stages[i].name&&r.id!==auto.g.REGIONS[0].id);
  at.regionsVisited[r.id]=true;
  at.purchases.sociedad_1=at.purchases.capacitacion_2=1;
  auto.g.buyNode('n_auxiliar_'+(i-1));
 }
 for(let k=0;k<3;k++)auto.g.buyNode('novato');
 assert.equal(at.helpers,(i+1)*2);
}
