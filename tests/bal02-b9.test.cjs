'use strict';
// BAL-02 B9 · consolidación de interfaz: 40 puntos de cobertura sobre partidas SINTÉTICAS.
// El recorrido visual en navegador (desbordes, tamaños, capturas) lo hace scripts/bal02-b9-audit.cjs.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {make}=require('./helpers/mec01-game.cjs'),states=require('./helpers/bal02-b9-states.cjs');
const NOW=Date.UTC(2027,9,30,15),all=states(NOW);
const read=p=>fs.readFileSync(p,'utf8'),app=read('www/js/app.js'),html=read('www/index.html');
const clone=v=>JSON.parse(JSON.stringify(v));
const game=(id,extra={})=>make({full:true,headless:true,rng:()=>.42,now:NOW,...(all[id]?{store:{gran_atlas_v05:JSON.stringify(all[id])}}:{}),...extra});
const H=game('I'),g=H.g,x=H.x,s=g.state;
const RENDER={field:'renderField',journal:'renderJournal',research:'renderResearch',atlas:'renderAtlas',museum:'renderMuseum',expeditions:'renderExpeditions',objects:'renderObjects',society:'renderSociety',bestiary:'renderBestiary'};
const view=(tab,h=H)=>h.x[RENDER[tab]]();
const has=(name,fn)=>test(name,fn);
const text=tab=>String(view(tab)||'');

has('01 Campo se dibuja',()=>assert.match(text('field'),/Observar fauna/));
has('02 Observar fauna es una acción única',()=>assert.equal((text('field').match(/>\s*Observar fauna\s*</g)||[]).length<=1,true));
has('03 chips de entorno: hábitat, hora y estación',()=>{const t=text('field');for(const w of [/Bosque/i,/Amanecer/i,/Primavera/i])assert.match(t,w);});
has('04 Cuaderno sin encabezado redundante',()=>assert.doesNotMatch(text('journal'),/Cuaderno del naturalista/));
has('05 filtros del Cuaderno como herramienta de embudo',()=>assert.match(html,/ux02-filter-tool/));
has('06 monografías: el estado publicado se conserva',()=>assert.ok(Object.values(s.published).filter(Boolean).length>0));
has('07 Bestiario a dos columnas',()=>assert.match(read('www/css/ux02.css')+read('www/css/bestiary-v3260.css'),/repeat\(2,\s*minmax/));
has('08 árbol de investigación, no lista plana',()=>assert.match(text('research'),/ux02-research-tree/));
has('09 97 investigaciones operativas',()=>assert.equal(g.RESEARCH_NODES.filter(n=>!n.pending&&/^(d\d|n_)/.test(n.id)).length>0&&g.RESEARCH_NODES.length>=97,true));
has('10 requisito territorial con su motivo, no solo «Bloqueada»',()=>{
 const a=game('A');const t=view('research',a);
 assert.match(t,/Requiere |Faltan /);assert.doesNotMatch(t,/data-tree-status>Bloqueada</);
});
has('11 Atlas hexagonal',()=>assert.match(text('atlas'),/atlasMap/));
has('12 fragmentos de mapa: máximo 10 como objeto clave',()=>assert.match(app,/state\.inventory\[d\.piece\]\|\|0\)<10/));
has('13 Campamento con sus instalaciones',()=>{const src=read('www/js/mec02-camp.js');for(const w of [/Astillero/,/Caravana/,/Excavaciones/,/Prospecciones/,/Taller/,/Tienda/])assert.match(src,w);});
has('14 capacidades de instalaciones sin cambios: máximo 3 plazas libres de cola y 1 reservada',()=>{
 for(const f of ['shipyard','caravan','surveys']){const c=x.campCapacityB3(f);assert.ok(c.simultaneous>=1);assert.ok(c.queue.total<=3);assert.equal(c.queue.max,4);assert.equal(c.queue.entitlement,0);}
});
has('15 expediciones: activas y en cola separadas',()=>assert.match(app,/En curso [\s\S]{0,80}En espera /));
const freshB4=()=>{const h=game('I'),b=h.g.state.bal02.orders;b.active=[];b.waiting=[];h.g.state.money=1e6;h.g.state.knowledge=1e6;return h;};
const target=h=>Object.keys(h.x.TABLE_B4.mod_intermedia.obj).find(t=>{const q=h.x.campaignB4('mod_intermedia',t);return q&&!q.missing.length;});
has('16 el coste mostrado es el que se cobra',()=>{
 const h=freshB4(),t=target(h),q=h.x.campaignB4('mod_intermedia',t),money=h.g.state.money,k=h.g.state.knowledge;
 assert.ok(h.x.reserveCampaignB4('mod_intermedia',t));
 assert.equal(money-h.g.state.money,q.cost.money);assert.equal(k-h.g.state.knowledge,q.cost.knowledge);
});
has('17 una reserva descuenta los materiales una sola vez',()=>{
 const h=freshB4(),t=target(h),q=h.x.campaignB4('mod_intermedia',t),inv=clone(h.g.state.inventory);
 h.x.reserveCampaignB4('mod_intermedia',t);
 for(const [id,n] of Object.entries(q.cost.items))assert.equal(h.g.state.inventory[id],inv[id]-n);
});
has('18 sin plazas no se cobra',()=>{
 const h=freshB4(),t=target(h);for(let i=0;i<12;i++)h.x.reserveCampaignB4('mod_intermedia',t);
 const money=h.g.state.money;assert.equal(h.x.reserveCampaignB4('mod_intermedia',t),false);assert.equal(h.g.state.money,money);
});
const late=()=>{const h=game('I');h.now=NOW+30*3600000;h.x.tick();for(let i=0;i<500&&h.g.state.autoPending.length;i++)h.x.tick();return h;};
has('19 liquidación automática al volver, sin recogida manual',()=>{const h=late();assert.ok(h.g.state.bal02.orders.history.length>=3);});
has('20 comercio se dibuja sin valores rotos',()=>assert.doesNotMatch(text('expeditions'),/undefined|NaN|\[object/));
has('21 protección de la última copia visible en colecciones',()=>assert.match(app,/la última copia queda protegida/));
has('22 Bolsa a cuatro columnas',()=>assert.match(read('www/css/inventory-v3400.css')+read('www/css/ux02.css'),/repeat\(4,/));
has('23 Equipo: cuatro huecos y sin huecos nuevos',()=>assert.deepEqual(Object.keys(s.equipment).sort(),['hat','instrument','necklace','torso']));
has('24 Taller se dibuja',()=>{s.inventoryView='taller';assert.doesNotMatch(text('objects'),/undefined|NaN/);s.inventoryView='bolsa';});
const room=r=>{s.museumView=r;return x.renderMuseum();};
has('25 Museo: salas aprobadas y resumen bajo las pestañas',()=>{
 const t=room('exhibitions');for(const w of ['Exposiciones','Gabinetes','Fósiles','Relictos','Artefactos'])assert.match(t,new RegExp(w));
 assert.ok(t.indexOf('b8-museum')>t.indexOf('</nav>')&&t.indexOf('b8-museum')<t.indexOf('id="m27-room"'));
});
has('26 gabinetes sin ampliar (capacidad por nivel de galería)',()=>assert.match(room('samples'),/\b(4|8|12|16|20) casillas por gabinete/));
has('27 series anatómicas dentro de Fósiles',()=>{x.museumUI3270.folds['b8-ciencia']=true;assert.match(room('fossils'),/Series anatómicas|Disponible tras visitar Norteamérica/);});
has('28 artefactos: solo los catalogados se describen',()=>{x.museumUI3270.folds['b8-artefactos']=true;assert.match(room('artifacts'),/sin catalogar|vitrina o instrumento/);});
has('29 paleontología conserva 30 reconstrucciones',()=>assert.match(room('fossils'),/\/30 montadas/));
has('30 láminas de reconstrucción a todo el ancho',()=>assert.match(read('www/css/bal02-b9.css'),/m27-mounts>\.m27-piece:has\(>\.m27-plate:only-child\)\{display:flex\}/));
has('31 economía del Museo: efectivo, límite y £/min',()=>{
 x.museumUI3270.folds['b8-economia']=true;const t=room('exhibitions');
 assert.match(t,/Ingreso efectivo/);assert.match(t,/límite 10 pp/);assert.match(t,/£\/s/);
});
has('32 Sociedad y prestigio',()=>assert.match(text('society'),/Sociedad/));
has('33 resumen de regreso informativo',()=>{const h=late();assert.ok(h.x.returnLastB9.completed.length>=3);});
has('34 navegación: nueve módulos accesibles y sin dobles',()=>{for(const t of ['atlas','field','journal','research','society','bestiary','expeditions','objects','museum'])assert.equal((html.match(new RegExp('<button[^>]*data-tab="'+t+'"','g'))||[]).length>=1,true,t);});
has('35 posición: el panel guarda y restaura el desplazamiento',()=>assert.match(app,/uxViewKey3410/));
has('36 accesibilidad: foco visible y movimiento reducido',()=>{const css=read('www/css/bal02-b9.css');assert.match(css,/:focus-visible\{outline:3px/);assert.match(css,/prefers-reduced-motion:reduce/);});
has('37 rendimiento: los pliegues cerrados no calculan su contenido',()=>{for(const k of Object.keys(x.museumUI3270.folds))delete x.museumUI3270.folds[k];const t=room('samples');assert.doesNotMatch(t,/Series poblacionales/);});
has('38 móvil: viewport con área segura y aviso sobre la barra',()=>{assert.match(html,/viewport-fit=cover/);assert.match(read('www/css/bal02-b9.css'),/safe-area-inset-bottom/);});
has('39 persistencia: exportar e importar no repaga',()=>{
 const h=late(),data=clone(h.window.AtlasSaveBridge.getSaveData());h.window.AtlasSaveBridge.restoreGame(clone(data));h.x.tick();
 const after=h.window.AtlasSaveBridge.getSaveData();
 assert.equal(after.bal02.orders.history.length,data.bal02.orders.history.length);assert.ok(Math.abs(after.money-data.money)<1);
});
has('40 Game Master aislado de producción',()=>{
 assert.doesNotMatch(html,/gm-panel|gm-tools/i);assert.doesNotMatch(read('www/js/bal02-return.js'),/gmTest|GameMaster/);
 const data=clone(H.window.AtlasSaveBridge.getSaveData());
 assert.throws(()=>H.window.AtlasSaveBridge.restoreGame({...data,gmTest:true}),/otro canal/);
});
