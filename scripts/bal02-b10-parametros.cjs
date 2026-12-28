'use strict';
// Cruce de las entradas de E.10 con proyecciones del motor. Los campos narrativos
// conservan la referencia original. Se distingue el dato leído de la prueba de conducta.
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync:run}=require('node:child_process');
const file='docs/bal02/B10-parametros.json',app=fs.readFileSync('www/js/app.js','utf8');
const rows=JSON.parse(run('git',['show','bb658853:docs/bal01e10/parametros.json']));
const {b,g,x}=require('../tests/helpers/bal02-research.cjs').play();
const s=b.state,c=x.AtlasCampMEC02,d=x.AtlasB8.data;
for(const script of ['reference','b8-data'])run(process.execPath,['scripts/bal02-'+script+'.cjs','--check']);
const plain=a=>JSON.parse(JSON.stringify(a)),same=(a,e,id)=>assert.deepEqual(plain(a),e,id);
const get=id=>rows.find(r=>r.id===id).recomendado;
const stages=['I','II','III','IV','V'];
const key={diente:'tooth',huella:'track',garra:'claw','cráneo':'skull','hallazgo particular':'part'};
const units=['','£, P, K, tasas o tiempo según id','£, K, etapa y unidades','s, £, K, piezas y probabilidades','factor o piezas','probabilidad o unidades','unidades y efecto indicado','pp, £, K, P y unidades'];
const output=rows.map(({id,bloque:k,recomendado:e,ubicacion})=>{
 let fn=ubicacion,op,proof='tests/bal02-b'+[0,1,2,4,5,6,7,8][k]+'.test.cjs',condition='Regla base',tipo='operativo';
 const match=(a,expected=e)=>{same(a,expected,id);op=a;};
 if(k===1){
  // El verificador compara importes, límites y funciones por tramos en el motor real.
  proof='scripts/bal02-reference.cjs';op=e;condition='Dominio y fronteras de la función verificada';
 }else if(k===2){
  if(e.deps){
   const n=b.RESEARCH_NODES.find(n=>n.id===id);
   const {efecto,...fields}=e;
   match({nombre:n.name,GBP:n.money,K:n.knowledge,deps:[...new Set([n.req,...n.reqAll||[]].filter(Boolean))],objeto:n.reqItem||null,cantidad:n.reqItem?1:0,stage:b.researchStageB2(n)},fields);
   assert.ok(!n.pending&&!n.pendingBalance,id);
   condition='Visita de etapa '+e.stage+' y dependencias indicadas';fn='canBuy / buyNode';op.descripcion=n.desc;
   if(id.startsWith('n_equip'))proof='tests/bal02-b7.test.cjs';
  }else if(e.level){
   fn='AtlasCampMEC02.upgrade';condition='Nivel anterior, rango y etapa';proof='tests/bal02-b3.test.cjs';
   match({id:e.id,...c.facility(e.id).levels[e.level-1],stage:c.VISIT_FLOORS[e.id][e.level-1]});
  }else if(id==='Intervalos s'){
   fn='autoInterval';match(e.map((_,i)=>{s.upgrades.autoTier=i;return b.autoInterval();}));s.upgrades.autoTier=0;
  }else{
   fn='helperCapB2';match(e.map((_,i)=>{if(i)s.purchases['n_auxiliar_'+(i-1)]=1;return b.helperCapB2();}));
  }
 }else if(k===3){
  fn=id.endsWith('_map')?'chartB4':id.startsWith('mod_')?'campaignB4 / enqueueB4':ubicacion;
  match(x.TABLE_B4[id]);condition=e.etapa||'Modalidad o destino elegible';
 }else if(k===4){
  if(typeof e==='number'&&e<1){
   const routes=b.TRADE_ROUTES.filter(r=>r.hours<=8),base=routes.map(r=>r.cost);
   s.purchases.n_caravana_1=1;assert.ok(routes.length);
   routes.forEach((r,i)=>assert.equal(r.cost,Math.ceil(base[i]*e)));
   fn='installDiscountsB2';condition='n_caravana_1 y duración ≤ 8 h';op=routes.map((r,i)=>[r.id,base[i],r.cost]);
  }else{
   const item=Object.keys(x.AtlasMEC03Catalog.pieces)[0];s.inventory[item]=2;
   fn='AtlasMEC03.stock';condition='Proteger última copia';match(x.AtlasMEC03Actions.stock(item).protected);
  }
 }else if(k===5){
  const [a,t]=id.split('/');
  if(x.PALEO_SITES_B6[a]){
   fn='excavationQuoteB6';condition='P3 estándar';
   match(t==='fragmento'?x.MUSEUM_DIG_SITES.find(z=>z.id===a).fragments:x.PALEO_SITES_B6[a][key[t]]);
  }else if(a==='orientación'){
   const o=x.PALEO_ORIENT_B6[t];fn='excavationQuoteB6';condition=o.req.join(' + ')||'—';
   match([o.cost,o.dur,o.frag,o.tooth,o.track,o.claw,o.skull,o.part,condition],[e.coste,e.dur,e.frag,e.diente,e.huella,e.garra,e.craneo,e.part,e.inv]);
  }else if(id.endsWith('_mount')){
   fn='sampleTargetB6';condition='Objetivos acumulados I–V';
   match(stages.map((_,i)=>x.sampleTargetB6(id,i+1)),e.map(o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v))));
  }else if(id==='Hitos globales'){
   fn='settlePaleoB6';condition='Primer cumplimiento';
   const list=Array.from(app.matchAll(/\['(G0\d)','([^']+)',(\d+),(\d+),(\d+)\]/g),m=>[m[1],m[2],+m[3],+m[4],+m[5]]);
   match(list.map(([i,n,,,v])=>[i,n,v]),e.map(m=>[m.id,m.nombre,m.prestigio]));op=list;
  }else{
   condition='Antes de Norteamérica';fn=['manual','automático'].includes(t)?'maybeMuseumFieldDiscovery':'resolveVoyageReward';
   const snippets=app.split('\n').filter(l=>t==='botín'?l.includes('function preFossilB6'):fn==='maybeMuseumFieldDiscovery'?l.includes('manual?')&&l.includes('paleoPreNAB6'):l.includes('preNA')||l.includes('const amberChance=')||l.includes('=tier===3?0.'));
   assert.ok(snippets.length);op=snippets.map(l=>l.trim());tipo=e===null?'estructural':'operativo · cotejo de fórmula';
  }
 }else if(k===6){
  const item=g.ITEMS[id],r=g.RECIPES[id];const {bonus,...fields}=e;
  match({slot:item.slot,node:r.node||null,recipe:r.requires},fields);
  op.texto=item.bonus;fn='equipItem / '+ubicacion;condition='Una pieza por ranura';
 }else if(k===8){
  tipo='estructural';proof='tests/bal02-b0.test.cjs';condition='Formato 1, extensiones aditivas';
  const src=fs.readFileSync('www/js/save-manager.js','utf8');
  for(const str of [e.key,e.backup,'FORMAT_VERSION = '+e.version])assert.ok(src.includes(str));
  op={key:e.key,backup:e.backup,version:e.version,extra:['moneyLedger','bal02.orders.*.seed','bal02.orders.evidence','bal02.paleo','bal02.museo','bal02.paid']};
 }else{
  fn='AtlasB8 / '+ubicacion;condition='Museo moderado';
  if(id.startsWith('replica/')){
   const {id:m,n}=e;s.bal02.paleo.replicas[m]=n-1;
   const {level,stage,tracks,claws,money}=x.replicaQuoteB6(m);
   match({id:m,n,level,stage,tracks,claws,money,teeth:0,pp:d.replicas[m][n-1]});fn='replicaQuoteB6 / replicas';
  }else if(e.vigente){
   const item=x.AtlasMEC06.ARTIFACTS[id];
   match([item.attraction,item.places.join(', ')],[e.atractivo,e.lugares]);fn='AtlasMEC06.ARTIFACTS';condition='Ubicación activa';
  }else if(/^X\d/.test(id)){
   const activities=[null,d.topes.replicas,d.actividades.sala,d.actividades.estudio,d.actividades.preparacion,d.actividades.monografia,d.actividades.especial,d.actividades.canje,g.MUSEUM_CURATORIAL_PROJECTS?.find(p=>p.id==='tracks')||app.split('\n').find(l=>l.includes("id:'tracks',name:'Análisis"))];
   op=activities[Number(id.slice(1))];assert.ok(op,id);fn='AtlasB8Actions / '+e.actividad;condition=e.acceso;
  }else{
   const generated={topes_pp:d.topes,series:d.series,factores:d.montajes,puntos_desarrollo:d.puntos,unidad_pp:d.unidad,montajes:d.montajes,familias:d.familias,colecciones:d.colecciones,k_descubrimiento_por_rareza:d.kRareza,'Moderación':[d.escala,d.maestria,d.gabinete,d.donacion]};
   op=generated[id];assert.ok(op,id);proof+=' + scripts/bal02-b8-data.cjs --check';
   if(id==='factores')tipo='estructural';
  }
 }
 assert.notEqual(op,undefined,id);
 return {bloque:k,id,esperado:e,operativo:op,funcion:fn,unidad:units[k]||"formato",condicion:condition,prueba:proof,estado:tipo};
});
assert.equal(output.length,386);
const raw='[\n'+output.map(r=>JSON.stringify(r)).join(',\n')+'\n]\n';
if(process.argv.includes('--write'))fs.writeFileSync(file,raw);else assert.equal(fs.readFileSync(file,'utf8')===raw,true,'Matriz desactualizada');
console.log(output.length,'entradas E.10');
