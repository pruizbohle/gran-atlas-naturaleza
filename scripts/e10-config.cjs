'use strict';
const fs=require('fs'),assert=require('assert/strict'),path='docs/bal01e10/',cfg=require('../'+path+'config.json');
const h=require('./e9-museum.cjs').game(29),g=h.g;
const old=require('../tests/helpers/mec01-game.cjs').make({full:true,headless:true,now:h.now,rng:()=>.5}).g;
const out=[],newValue=null;
function put(block,id,anterior,candidato,motivo,evidencia,lugar,recomendado=candidato){
 out.push({bloque:block,id,anterior:anterior??null,candidato,recomendado,motivo,evidencia,ubicacion:'www/js/'+lugar});
}
const eco=(...args)=>put(1,...args);
eco('Cuaderno IV–V £',[500,1000],[350,700],'Reducir el coste uniforme de cierre','E.4 · E.10 I01','app.js stageRequirements');
eco('Rango II P',5,4,'Facilitar el primer ascenso sin cambiar especies','E.1–4 · I01','mec04-society.js RANKS');
eco('Prestigio continental',[10,53,116,125],cfg.candidate.gate,'Conservar requisitos de acceso, sin fechas','E.5 · I02','app.js regionRequirementsMet');
eco('Ediciones','Atlas repetible',require('./e5-prestige.cjs').editions,'Premiar una vez por edición','E.5 · I05','app.js compileAtlas');
eco('Prestigio por hito',0,{map:2,visit:2,collection:2,relict:1,legendary:1},'Registrar identificadores pagados. Los montajes usan G01–G07','E.5 y E.7','app.js publishMonograph y registro de hitos');
eco('Subvención · segundos',60,900,'Limitar repetición en sesión','E.7 procesamiento','app.js requestGrant');
eco('S2 · tramos marginales',[1],{hasta700:1,hasta2000:.5,resto:.25},'Moderar liquidez tardía','E.5B · I05','app.js requestGrant');
eco('SCI · tasa automática',1,{hasta119999:.6,hasta239999:.45,resto:.35},'Mantener arranque, moderar repetición','E.6 · I05','app.js encounter');
eco('K por especie · modelo C',1,{tramos:[[100,1],[500,.8],[1000,.6],[5000,.4]],interpolacion:'lineal entre cortes',publicada:.97,minimo:.4,decimales:6},'Menor retorno por reiteración. El factor de publicación precede al mínimo','E.5B scripts/e5b-k.cjs','app.js encounter');
eco('Museo · divisor de milisegundos',1000,60000,'Adecuar base animal a minutos, atractivo por segundo','E.5 · I10','app.js tick');
const info=r=>r&&({nombre:r.name,GBP:r.money,K:r.knowledge,deps:r.reqAll||[r.req].filter(Boolean),objeto:r.reqItem||null,cantidad:r.reqItem?r.reqItemQty||1:0,stage:r.e4Stage??null,efecto:r.desc});
for(const r of g.RESEARCH_NODES)put(2,r.id,info(old.RESEARCH_NODES.find(n=>n.id===r.id)),info(r),'Exponer al cumplir etapa y dependencias. Ver compras y faltantes','E.6 catálogo y E.8 S5 · activos.csv','app.js RESEARCH_NODES');
assert.equal(g.RESEARCH_NODES.length,97);
for(const f of require('../docs/bal01e4/instalaciones.json')){
 const {stage,...base}=f;
 put(2,f.id+'-'+f.level,base,{...base,stage},'Visita antes de ampliar, conservar coste y efecto','E.4 instalaciones · I03','mec02-camp.js check');
}
put(2,'Intervalos s',[5,3,2,1,.5],[5,3,2.5,1.5,1,.75,.5],'Escalonar automatización','E.4–6','app.js autoInterval');
put(2,'Capacidad ayudantes',old.RESEARCH_NODES.find(x=>x.id==='novato').max,[2,4,6,8,10],'Cuatro mejoras acumulativas','E.4–6','app.js canBuy');
for(const [k,m] of Object.entries(require('./e6-rewards.cjs').modes))put(3,k,m.orden===1?m:null,m,'Reserva fija duración y coste. dur[2] en segundos para salidas largas','E.6 modalidades · I07','app.js sail y processVoyages');
put(3,'Recompensas L3',null,{perfil:[2,.65,1],rareza:[1,.55,.15],evidencia:.6,tope:20},'Limitar duplicados útiles y evidencia por especie','E.6 recompensas','app.js resolveVoyageReward');
put(3,'Q0 pendientes por instalación',[0],[0,0,1,2,3],'Separar ranuras de espera, sin plazas comerciales','E.6 prueba de colas','mec02-camp.js y app.js tick');
put(3,'Campo offline h',[8],[8,10,12],'Solo con n_auxiliar_1 y n_auxiliar_3. Museo fijo 8 h','I13 · pruebas.json','app.js queueAutomaticSearches');
for(const [i,r] of g.CARTOGRAPHY3400.entries()){
 const d=old.CARTOGRAPHY3400[i];
 put(3,r.map,{cantidad:d.quantity,tipo:old.ITEMS[d.piece].kind},{cantidad:10,max:10,tipo:'key',rutas:h.window.e4.geo.routes[i],principal:.35,secundaria:i===5?.21:.4025,extra:.002,investigacion:.02},'Bloquear entregas tras mapa completo. Secundaria solo si existe ruta','E.1–4 scripts/e4-map.cjs · I02','app.js prepareCartography3400');
}
put(4,'Caravana · rutas hasta 8 horas',1,.9,'Aplicar descuento con n_caravana_1 una vez','E.5B catálogo','app.js TRADE_ROUTES');
put(4,'Reserva de colección',0,1,'Reservar una unidad además de las expuestas','E.9 T20','mec03-collect.js stock');
const {d,ids,recipes}=require('./e7-levels.cjs'),{tables}=require('./e8-effects.cjs');
for(const x of d.probabilidades)put(5,x.yacimiento+'/'+x.material,x.historica,x.propuesta,'P3, perfil de yacimiento sin sustituir las tasas de campo','E.7 d5.json','app.js MUSEUM_DIG_SITES');
for(const [k,x] of Object.entries(d.orientaciones))put(5,'orientación/'+k,k==='estandar'?x:null,x,'Multiplicar sobre la base solo tras comprobar investigación','E.7 scripts/e7-digs.cjs','app.js startExcavation');
for(const line of fs.readFileSync('docs/bal01e5b/probabilidades.csv','utf8').trim().split('\n').slice(1)){
 const [source,item,a,b]=line.split(',');put(5,'previo/'+source+'/'+item,+a,+b,'Hallazgos ocasionales antes de Norteamérica','E.5B probabilidades.csv','app.js maybeMuseumFieldDiscovery y resolveVoyageReward');
}
for(const id of ids)put(5,id,recipes[id],tables.progresiva[id],'Coste acumulado. Restar lo instalado y aplicar descuentos al fabricar cada componente','E.7 y E.8 AT26','app.js MUSEUM_FOSSIL_RECIPES');
put(5,'Hitos globales',null,d.hitos_globales,'Evitar doble prestigio de montajes antiguos','E.7 scripts/e7-museum.cjs','app.js craftMuseumFossil');
const gear=require('./e8-gear.cjs');
for(const r of gear.gear)put(6,r.id,old.ITEMS[r.id]?{bonus:old.ITEMS[r.id].bonus,recipe:old.RECIPES[r.id]?.requires}:null,{slot:r.ranura,node:gear.nodes[r.id]||null,bonus:gear.bonus(r.id,'coste'),recipe:g.RECIPES[r.id]?.requires},'Una prenda por ranura y captura en la reserva','E.8 S5 y E.9 R4','app.js ITEMS, RECIPES y equipItem');
const p=require('./e9-paleo.cjs');
for(const r of p.recipes)put(7,'replica/'+r.id+'/'+r.n,null,r,'Consumir solo huellas y garras, sin vitrinas','E.9 T08–T09','app.js craftMuseumFossil');
for(const k of ['topes_pp','series','factores','puntos_desarrollo','unidad_pp','montajes','familias','colecciones','k_descubrimiento_por_rareza'])put(7,k,k==='topes_pp'?{historico:12.5}:null,p.d[k],'Aplicar la escala de la variante moderada sobre premios nominales','E.9 d7.json y T01–T25','mec05-museum.js y app.js museumRate');
put(7,'Moderación',null,{scale:.5,round:'redondeo por evento, mínimo uno si positivo',familyP:0,cabinetP:0,mastery:[2,4,5],cost:4,pp:.0125,caps:[1,1.1,1.15,1.25],theme:1.25,days:7,donation:[1,.5,.25,.1,.1]},'Reconocimiento sin acelerar prestigio de familias y gabinetes','E.9 scripts/e9-cabinets.cjs','mec05-museum.js compute');
for(const x of require('../docs/bal01e9/actividades.json'))put(7,x.id,x.id==='X8'?x:null,x,'Opcional desde Norteamérica salvo curaduría histórica','E.9 scripts/e9-paleo.cjs','app.js curateMuseum');
for(const x of require('../docs/bal01e9/artefactos.json'))put(7,x.id,{vigente:x.vigente,atractivo:x.atractivo},x,'Activar solo por lugar y uso compatible','E.9 R4–R6','mec06-workshop.js y app.js');
put(8,'Guardado',{key:'gran_atlas_v05',backup:'el-gran-atlas-save',version:1},{key:'gran_atlas_v05',backup:'el-gran-atlas-save',version:1,extra:['ledger','rng','e6Science','museum.e7','museum.e9','e5Paid']},'Migración aditiva, primero validar respaldo','E.6–9 · I15','save-manager.js y app.js persist');
assert.equal(new Set(out.map(x=>x.bloque+'-'+x.id)).size,out.length);
fs.writeFileSync(path+'parametros.json',JSON.stringify(out,null,1)+'\n');
console.log(out.length);
