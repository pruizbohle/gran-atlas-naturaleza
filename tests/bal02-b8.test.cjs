'use strict';
// BAL-02 B8 · Museo moderado. T01–T25 y R1–R7 trasladan las condiciones y resultados de
// scripts/e9-test.cjs (bb658853) al motor real; después, P8-1, P8-2, P8-4 y cobertura de integración.
const test=require('node:test'),assert=require('node:assert/strict');
const {make}=require('./helpers/mec01-game.cjs');
const visitAll=require('./helpers/bal02-visit.cjs');
const H=3600000,NOW=Date.parse('2027-05-01T12:00:00Z');
const clone=x=>JSON.parse(JSON.stringify(x));
const close=(a,b,msg)=>assert(Math.abs(a-b)<1e-7,(msg||'')+' '+a+' ≠ '+b);
const LATER=['Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales'];

function open({store,now=NOW}={}){
 let draws=0;
 const h=make({full:true,headless:true,rng:()=>(draws++,0.999),now,store});
 const x=h.window.__mec01,g=h.g;
 return {h,g,x,s:g.state,A:h.window.__mec01.AtlasB8Actions,D:x.AtlasB8.data,store:h.store,draws:()=>draws};
}
// Partida avanzada sintética: visitó hasta Norteamérica, Museo V, existencias holgadas y una muestra animal.
function fixture(){
 const f=open(),{s,g}=f;
 visitAll(f.h,LATER);
 s.money=s.knowledge=1e6;s.museum.wing=5;s.camp.levels.caravan=3;s.camp.levels.workshop=5;
 Object.assign(s.inventory,{fossil_track:5000,fossil_claw:5000,animal_trace:50,river_pebble:5000});
 for(const k of f.x.PALEO_DEV_B6.keys)s.inventory[k]=100000;
 s.museum.exhibits[g.REGIONS[0].species[0]]=true;
 f.x.syncPrestigeB1();g.persist();
 return f;
}
const ids=f=>Object.keys(f.D.montajes);
const levels=f=>ids(f).map(id=>f.x.sampleLevelB6(id));
// Sube los montajes con el motor de B6 (componentes reales) hasta el nivel pedido.
function grow(f,n,only){
 for(const id of only||ids(f)){
  if(!f.s.museum.collections[id]){f.s.museum.collections[id]=true;f.s.bal02.paleo.nivel[id]=1;}
  while(f.x.sampleLevelB6(id)<n)assert(f.x.upgradeSampleB6(id,f.x.sampleLevelB6(id)+1),id);
 }
}
const parts=(f,at)=>f.A.parts(at===undefined?f.h.now:at);
const base=f=>Object.keys(f.s.museum.exhibits).reduce((t,id)=>t+f.g.exhibitIncome(id),0);
const replica=(f,id)=>f.x.makeReplicaB6(id,f.x.replicaCountB6(id)+1);
const run=(f,k,key)=>f.A.run(k,key);
function fill(f){for(const id of f.g.AtlasBeta560Actions.catalog.items.keys())if(f.g.AtlasBeta560Actions.catalog.items.get(id).collectible)f.s.inventory[id]=20;f.g.persist();}
const nominal=(f,id)=>f.D.kRareza[f.g.AtlasBeta560Actions.catalog.items.get(id).rarity];
const paid=(value)=>value>0?Math.max(1,Math.round(value*.5)):0;

test('T01–T23, T25, R1, R2 · recorrido acumulado de la especificación E.9',async t=>{
 const f=fixture(),{s,g,x,D}=f,first=ids(f)[0];
 const b=base(f);assert(b>0);close(g.museumRate(),b);
 grow(f,1,[first]);close(g.museumRate(),b);
 grow(f,1);
 await t.test('T01 · un montaje aislado no paga conjuntos; los tres completos suman 12,5 pp',()=>close(g.museumRate(),b*1.125));
 await t.test('T03 · 30 montajes en nivel I aportan cero desarrollo',()=>assert.equal(parts(f).desarrollo,0));
 assert.equal(replica(f,first),false);grow(f,2);assert.equal(replica(f,first),false);grow(f,3);
 const cabinets=JSON.stringify(s.museum.cabinets||{});
 const stock=()=>['fossil_tooth','fossil_skull','fossil_fragment'].map(k=>s.inventory[k]).join();
 const before=stock();assert(replica(f,first));assert.equal(stock(),before);assert.equal(replica(f,first),false);
 const seriesIII=parts(f).series;
 grow(f,5);assert.equal(replica(f,first),false,'segunda réplica antes de Sudamérica');
 await t.test('T11 · 150 niveles e hitos sin abrir salas; segunda réplica bloqueada hasta Sudamérica',()=>{
  assert.equal(levels(f).reduce((a,v)=>a+v,0),150);
  assert.equal(Object.keys(s.bal02.paid).filter(k=>k.startsWith('paleo:')).length,7);
  assert.deepEqual(clone(s.bal02.museo.salas),{});
 });
 visitAll(f.h,LATER.slice(1));
 await t.test('T02 · el ingreso real conserva los conjuntos y añade el desarrollo una vez',()=>close(g.museumRate(),b*(1.125+parts(f).total/100)));
 await t.test('T04 · desarrollo de 30 montajes V = 4,5 pp',()=>close(parts(f).desarrollo,4.5));
 await t.test('T05 · el desarrollo no supera 4,5 pp',()=>{assert(x.AtlasB8.development({level:()=>5})>=4.5-1e-9);assert(parts(f).desarrollo<=4.5);assert(Object.values(D.puntos).every(v=>v>=0));});
 await t.test('T07 · III y V no se suman en las series',()=>{close(seriesIII,D.series.reduce((v,r)=>v+r.III,0));close(parts(f).series,.8);});
 await t.test('T10 · sin sexto nivel ni segundo ejemplar',()=>{assert.equal(x.upgradeSampleB6(first,6),false);assert.equal(x.sampleQuoteB6(first).next,null);assert.equal(ids(f).length,30);});
 const after=stock();
 for(const id of ids(f))while(x.replicaCountB6(id)<2)assert(replica(f,id),id);
 await t.test('T08 · 60 réplicas sin dientes, cráneos ni fragmentos; 1,1896 pp',()=>{assert.equal(replica(f,first),false);assert.equal(stock(),after);close(parts(f).replicas,1.1896);});
 await t.test('T09 · las réplicas no ocupan gabinetes',()=>assert.equal(JSON.stringify(s.museum.cabinets||{}),cabinets));
 for(let i=0;i<6;i++){assert(run(f,'sala',i),'sala '+i);assert.equal(run(f,'sala',i),false);}
 await t.test('T12 · doce estudios comparativos con suelo de 40 K',()=>{
  for(let n=0;n<12;n++){const k=s.knowledge;assert(run(f,'estudio',D.series[0].serie));assert.equal(s.knowledge-k,Math.max(40,Math.round(150*.8**n)));}
  assert.equal(s.bal02.museo.estudios,12);
 });
 await t.test('T13 · canje de fósiles de rareza 0–1, uno por renovación',()=>{
  assert.equal(run(f,'canje','FOS-10'),false);assert.equal(run(f,'canje','FOS-12'),false);
  assert(run(f,'canje','FOS-01'));assert.equal(run(f,'canje','FOS-02'),false);
 });
 await t.test('R1 · seis salas, preparación, monografía y conservación nativa',()=>{
  const p=s.prestige,k=s.knowledge,money=s.money;
  assert(run(f,'preparacion'));assert.equal(run(f,'preparacion'),false);
  assert(run(f,'monografia',first));assert.equal(run(f,'monografia',first),false);
  assert.equal(s.prestige-p,1);assert.equal(s.knowledge-k,200);assert.equal(s.money-money,120);
  assert(x.curateMuseum('tracks'));assert.equal(s.museum.curationPoints,2);close(parts(f).salas,.9);
 });
 const art=f.g.AtlasMEC06Actions;
 for(const k of ['globo_celeste','estereoscopio_espejos','medallon_viajero'])s.museum.collections[k]=true;
 s.museum.displays['collection:globo_celeste']=false;s.museum.displays['collection:estereoscopio_espejos']=false;
 s.mec06.installed.globo_celeste='campamento';s.mec06.installed.estereoscopio_espejos='taller';
 await t.test('T21 · instrumentos instalados no suman ingreso; solo el medallón añade 10 pp de la base',()=>{
  const rate=g.museumRate();s.equipment.necklace='museum_medallion';
  close(g.museumRate()-rate,.1*b);close(rate,b*(1.145+parts(f).total/100));
  s.equipment.necklace=null;assert(art.modifiers().filter(v=>v.active).length>=2);
 });
 await t.test('T15 · perder y recuperar una pieza no vuelve a cobrar',()=>{
  const k=s.knowledge;s.inventory['BOT-01']=2;g.persist();delete s.inventory['BOT-01'];g.persist();
  assert(f.g.AtlasBeta560Actions.catalog.items.get('BOT-01').collectible);assert.equal(s.inventory['BOT-01']||0,0);
  s.inventory['BOT-01']=10;g.persist();
  assert.equal(s.knowledge-k,paid(nominal(f,'BOT-01')));
 });
 await t.test('T16 · descubrimiento, posesión y exposición separados',()=>{
  g.AtlasBeta560Actions.toggle('BOT-01');
  const q=x.AtlasMEC03Actions.stock('BOT-01');assert.equal(q.owned,10);assert.equal(q.exhibited,1);assert(x.AtlasMEC01.discovered(s,'BOT-01'));
 });
 await t.test('T19 · cinco donaciones con pago no creciente; la sexta se rechaza',()=>{
  const gifts=[];for(let n=0;n<5;n++){const k=s.knowledge;assert(f.A.donate('BOT-01'));gifts.push(s.knowledge-k);}
  assert.equal(f.A.donate('BOT-01'),false);assert(gifts.every((v,n)=>!n||v<=gifts[n-1]),gifts.join());
  assert.deepEqual(gifts,[1,.5,.25,.1,.1].map(r=>paid(nominal(f,'BOT-01')*.25*r)));
  assert.equal(s.inventory['BOT-01'],5);
 });
 await t.test('T20 · la última unidad queda reservada',()=>{
  s.inventory['BOT-02']=1;g.persist();
  assert.equal(f.A.donate('BOT-02'),false);assert.equal(x.AtlasMEC03Actions.stock('BOT-02').tradable,0);assert.equal(s.inventory['BOT-02'],1);
 });
 fill(f);
 await t.test('T17 · 32 sellos de colección, pagados una sola vez',()=>{
  const k=s.knowledge;g.persist();f.x.syncMuseumB8();assert.equal(s.knowledge,k);
  assert.equal(Object.keys(s.bal02.museo.pagados).filter(v=>v.startsWith('sello/')).length,32);
  assert.equal(Object.keys(s.bal02.museo.pagados).filter(v=>v.startsWith('familia/')).length,11);
 });
 await t.test('T18 · 96 niveles de maestría con 384 duplicados = 1,2 pp',()=>{
  const total=()=>Object.keys(s.inventory).filter(k=>f.g.AtlasBeta560Actions.catalog.items.get(k)?.collectible).reduce((a,k)=>a+s.inventory[k],0);
  const start=total();
  for(const name of Object.keys(D.colecciones)){for(let n=0;n<3;n++)assert(f.A.study(name),name);assert.equal(f.A.study(name),false);}
  assert.equal(start-total(),384);close(parts(f).maestria,1.2);
 });
 g.AtlasBeta560Actions.toggle('HUE-01');s.museum.collections.automata_ave=true;
 await t.test('T25 · la exposición destacada es gratis y respeta los topes de actividad',()=>{
  const money=s.money;
  assert(f.A.feature(f.g.AtlasBeta560Actions.catalog.items.get('BOT-01').collection));assert(f.A.feature('Huevos de aves'));
  assert.equal(s.money,money);
  assert(Object.values(f.g.AtlasMEC05Actions.model().activities).every(r=>r.total<=r.cap));
 });
 await t.test('T22 · reconocimiento de relictos y legendarios sin azar ni indicios nuevos',()=>{
  for(const r of g.MUSEUM_RELICTS){s.museum.relicts[r.id]=true;s.museum.relictLeads[r.id]=2;}
  for(let n=0;n<10;n++)s.legendaryFound['sintetico_'+n]=true;
  const snap=()=>JSON.stringify([s.legendaryFound,s.museum.relicts,s.museum.relictLeads,f.draws()]),old=snap();
  g.persist();close(parts(f).reconocimiento,.8);assert.equal(snap(),old);
 });
 await t.test('T06 · todo activo: 10 pp con la temporal recortada a 0,5104',()=>{
  assert(run(f,'especial',first));
  close(parts(f).permanente,9.4896);close(parts(f).temporal,.5104);close(parts(f).total,10);
 });
 await t.test('R2 · persistencia de movimientos y derechos',()=>{
  g.persist({verify:true});
  const copy=open({store:{...f.store},now:f.h.now});
  assert.deepEqual(clone(copy.s.bal02.museo),clone(s.bal02.museo));
  assert.deepEqual(clone(copy.s.bal02.paleo),clone(s.bal02.paleo));
  assert.equal(copy.s.knowledge,s.knowledge);assert.equal(copy.s.prestige,s.prestige);
 });
});

test('R3 · la exposición especial vence dentro de un intervalo sin conexión',()=>{
 const f=fixture(),{s,g,x}=f,first=ids(f)[0];
 grow(f,3,[first]);assert(run(f,'especial',first));x.tick();
 const attraction=()=>x.AtlasMEC06Actions.attractionRate();
 f.h.now+=10*H;x.tick();
 const start=s.money,full=g.museumRate();assert(parts(f).temporal>0);
 f.h.now+=6*H;x.tick();const end=s.money;
 assert.equal(parts(f).temporal,0);
 close((end-start-21600*attraction())/1,7200*full+14400*g.museumRate());
 x.tick();assert.equal(s.money,end,'sin doble liquidación');
});

test('R4 · abrigo, collar y artefactos se aplican una vez sin variar mapa ni probabilidad',()=>{
 const f=fixture(),{s,x}=f;
 s.upgrades.shipyard=1;s.camp.levels.shipyard=5;s.purchases.n_logistica_1=1;s.purchases.d4_campanas=1;
 for(const k of Object.keys(x.TABLE_B4.mod_extendida.mats))s.inventory[k]=10;
 s.inventory.exploration_jacket=1;s.equipment.torso='exploration_jacket';s.equipment.necklace='shell_necklace';
 s.regionsVisited[s.currentRegion]=true;
 const before=x.campaignB4('mod_extendida','regional');
 s.museum.collections.astrolabio_laton=s.museum.collections.induccion_farad=true;
 const after=x.campaignB4('mod_extendida','regional');
 assert.deepEqual(clone(after.cost),clone(before.cost));
 assert.equal(after.cost.money,Math.ceil(x.TABLE_B4.mod_extendida.costeL*.8));
 assert.equal(after.knowledge,Math.round(before.knowledge*1.03));
 assert.equal(after.duration,Math.round(before.duration*.96));
 assert.equal(after.money,before.money);assert.equal(after.map,before.map);
 assert.equal(after.money,Math.round(x.TABLE_B4.mod_extendida.ret*1.05));
});

// Discrepancia documentada: el simulador E.9 usaba tres plazas; la tabla aprobada e integrada en B3 da cuatro
// (2 de base + 2 del nivel V). La condición trasladada es que el Museo no amplíe las plazas.
test('T23 · el Museo no amplía las plazas del Astillero V',()=>{
 const f=fixture();f.s.camp.levels.shipyard=5;
 assert.equal(f.x.campCapacityB3('shipyard').simultaneous,4);
 grow(f,5);for(const id of ids(f))while(f.x.replicaCountB6(id)<1)assert(replica(f,id));
 assert.equal(f.x.campCapacityB3('shipyard').simultaneous,4);
});

test('T14 · el Museo no altera el controlador de excavación ni AT26',()=>{
 const f=fixture(),q=()=>clone(f.x.excavationQuoteB6('british_cliffs','denticion')),rows=JSON.stringify(f.x.PALEO_DEV_B6);
 const before=q();
 for(const k of ['astrolabio_laton','induccion_farad','linterna_magica','maquina_electrostatica','microscopio_compuesto'])f.s.museum.collections[k]=true;
 assert.deepEqual(q(),before);assert.equal(JSON.stringify(f.x.PALEO_DEV_B6),rows);
});

test('T24 · una partida anterior cargada dos veces conserva nivel I y cobra una vez',()=>{
 const f=fixture(),{s,g}=f,first=ids(f)[0];
 s.museum.collections[first]=true;s.inventory['BOT-01']=2;g.persist();
 const old=JSON.parse(f.store[Object.keys(f.store).find(k=>k==='gran_atlas_v05')]);
 delete old.bal02.museo;delete old.bal02.applied.b8;delete old.bal02.retro.museo;delete old.bal02.paleo.nivel[first];
 old.knowledge=1000;
 const one=open({store:{gran_atlas_v05:JSON.stringify(old)}});
 one.g.persist({verify:true});
 const two=open({store:{...one.store}});
 assert.equal(two.x.sampleLevelB6(first),1);assert.equal(two.s.inventory['BOT-01'],2);
 assert.equal(two.s.knowledge,1000+paid(nominal(two,'BOT-01')));
 assert.equal(two.s.bal02.retro.museo.n,1);
});

test('R5 · microscopio, linterna y máquina electrostática',()=>{
 const f=fixture(),{s,x}=f,first=ids(f)[0];
 grow(f,3,[first]);
 const money=x.replicaQuoteB6(first).money;
 for(const k of ['microscopio_compuesto','linterna_magica','maquina_electrostatica'])s.museum.collections[k]=true;
 s.museum.displays['collection:microscopio_compuesto']=false;s.mec06.installed.microscopio_compuesto='taller';
 const before=s.money;
 assert(replica(f,first));assert(run(f,'preparacion'));assert(run(f,'especial',first));
 assert.equal(s.bal02.museo.preparaEn-f.h.now,3.2*H);
 assert.equal(s.bal02.museo.especial.fin-f.h.now,13*H);
 assert.equal(before-s.money,Math.ceil(money*.9));
});

test('R6 · cámara expuesta: +15 % en el primer descubrimiento de un daguerrotipo',()=>{
 const f=fixture(),{s,x}=f;
 s.museum.collections.camara_daguerrotipos=true;
 const cat=f.g.AtlasBeta560Actions.catalog,photo=cat.collections.get('Imágenes daguerrotipadas').ids.find(id=>cat.items.get(id).rarity===3);
 assert(x.AtlasMEC03Actions.grant(photo,1,'campo','campo',1));f.g.persist();
 assert.equal(s.bal02.museo.pagados['pieza/'+photo],paid(150*1.15));
});

test('R7 · tema destacado de tres piezas y caducidad a los siete días',()=>{
 const f=fixture(),{s,g}=f;
 for(const id of ['BOT-01','BOT-02','BOT-03']){s.inventory[id]=2;g.persist();g.AtlasBeta560Actions.toggle(id);}
 const bonus=()=>g.AtlasMEC05Actions.model().activities['campo:ambiental:botanica'].total;
 const low=bonus();
 assert(f.A.feature(g.AtlasBeta560Actions.catalog.items.get('BOT-01').collection));assert(bonus()>low);
 f.h.now+=7*24*H;f.x.tick();
 close(bonus(),low);assert.equal(parts(f).temporal,0);
});

// ── Cobertura de integración ──────────────────────────────────────────────────────────────────
const tickOnce=(f,ms)=>{const m=f.s.money;f.h.now+=ms;f.x.tick();return f.s.money-m;};

test('P8-1 · el ingreso sigue el modelo: unidades, tope de 10 pp, históricos fuera del tope',()=>{
 const f=fixture(),{g,s}=f,b=base(f);
 assert.deepEqual([parts(f).total,parts(f).bruto],[0,0],'museo vacío');
 close(g.museumRate(),b);
 const report=()=>{const z=g.AtlasMEC05Actions.income();assert(z.consistent,'desglose coherente');return z;};
 report();
 // Solo históricos.
 for(const id of ids(f)){s.museum.collections[id]=true;s.bal02.paleo.nivel[id]=1;}
 close(g.museumRate(),b*1.125);close(g.museumFossilSetBonus(),.125);
 // Solo nuevos (sin conjuntos: un montaje V).
 for(const id of ids(f).slice(1))delete s.museum.collections[id];
 s.bal02.paleo.nivel[ids(f)[0]]=5;
 assert(parts(f).total>0&&parts(f).total<10);close(g.museumRate(),b*(1+parts(f).total/100));
 // Por debajo, en el tope y por encima.
 grow(f,5);for(const id of ids(f))while(f.x.replicaCountB6(id)<2){visitAll(f.h);assert(replica(f,id));}
 assert(parts(f).bruto<10);
 for(const name of Object.keys(f.D.colecciones))s.bal02.museo.maestria[name]=3;
 for(let i=0;i<6;i++)s.bal02.museo.salas[i]=true;
 for(const r of g.MUSEUM_RELICTS)s.museum.relicts[r.id]=true;
 for(let n=0;n<10;n++)s.legendaryFound['x'+n]=true;
 s.museum.collections.automata_ave=true;s.inventory['HUE-01']=2;g.persist();g.AtlasBeta560Actions.toggle('HUE-01');
 const q=parts(f);close(q.bruto,9.4896);close(q.permanente,9.4896);
 assert(q.total<=10&&q.bruto<12);
 assert(report().newTotal<=.1);
});

// Con los parámetros E.10, la suma de los topes por término es 9,4896 pp: el bloque de 10 pp solo lo alcanza
// la exposición temporal, que se recorta al margen restante.
test('topes por término y temporal recortada al margen del bloque',()=>{
 const f=fixture(),{x}=f;
 const m=x.AtlasB8.fresh();for(let i=0;i<6;i++)m.salas[i]=true;for(let i=0;i<40;i++)m.maestria[i]=3;
 m.especial={montaje:'x',inicio:0,fin:10,siguiente:0};
 const q=x.AtlasB8.parts(m,{level:()=>5,replicas:()=>2,visible:()=>true,relicts:20,legendaries:10,automata:true},5);
 close(q.permanente,9.4896);close(q.temporal,.5104);close(q.total,10);assert.equal(q.recortado,0);
 for(const k of ['desarrollo','series','replicas','salas','maestria','reconocimiento'])assert(q[k]<=f.D.topes[k]+1e-9,k);
});

test('medallón: +10 % histórico de la base, fuera del tope nuevo y sin doble multiplicador',()=>{
 const f=fixture(),{g,s}=f,b=base(f);grow(f,5);
 const off=g.museumRate();s.equipment.necklace='museum_medallion';
 close(g.museumRate()-off,.1*b);close(g.museumRate(),b*(1.225+parts(f).total/100));
});

test('activo y sin conexión usan el mismo cálculo; la temporal solo paga su intervalo; sin doble cargo',()=>{
 const f=fixture(),{s,g,x}=f,first=ids(f)[0];grow(f,3,[first]);f.h.now+=1000;x.tick();
 const art=()=>x.AtlasMEC06Actions.attractionRate();
 const rate=g.museumRate();close(tickOnce(f,H),rate*3600+art()*3600);
 const tracks=s.inventory.fossil_track;assert(run(f,'especial',first));assert.equal(tracks-s.inventory.fossil_track,12);
 assert.equal(run(f,'especial',first),false,'no se cobra otra vez');assert.equal(tracks-s.inventory.fossil_track,12);
 const withShow=g.museumRate(),without=g.museumRate()-base(f)*parts(f).temporal/100;
 g.persist({verify:true});
 // Cerrar y volver 30 horas después: se acreditan 8 h, de las cuales 8 dentro de la exposición (12 h).
 const later=f.h.now+30*H,copy=open({store:{...f.store},now:later});
 copy.x.tick();
 close(copy.s.money-s.money,withShow*8*3600+art()*8*3600);
 const settled=copy.s.money;copy.x.tick();assert.equal(copy.s.money,settled,'sin doble liquidación');
 assert.equal(copy.A.parts(later).temporal,0);close(copy.g.museumRate(),without);
 // Reloj hacia atrás: ni cobra ni duplica, y no permite actividades temporizadas.
 const m=copy.s.money;copy.h.now-=2*H;copy.x.tick();assert.equal(copy.s.money,m);
 assert(copy.x.AtlasB8Actions.activity('preparacion').missing.some(v=>v.includes('hora')));
});

test('P8-2 · conocimiento por primer descubrimiento: una vez por identificador',()=>{
 const f=fixture(),{s,g,x}=f;
 const k=s.knowledge;s.inventory['BOT-03']=1;g.persist();
 const first=s.knowledge-k;assert.equal(first,paid(nominal(f,'BOT-03')));
 const after=s.knowledge;
 s.inventory['BOT-03']=7;g.persist();                       // duplicados
 s.inventory['BOT-03']=0;g.persist();s.inventory['BOT-03']=1;g.persist(); // vender y recuperar
 g.AtlasBeta560Actions.toggle('BOT-03');g.AtlasBeta560Actions.toggle('BOT-03'); // exponer y retirar
 g.persist({verify:true});
 const copy=open({store:{...f.store},now:f.h.now});copy.g.persist();
 assert.equal(s.knowledge,after);assert.equal(copy.s.knowledge,after);
});

test('duplicados: lo expuesto no se consume; la última copia solo con permiso; consumo atómico',()=>{
 const f=fixture(),{s,g,x}=f;
 s.inventory['BOT-01']=1;g.persist();g.AtlasBeta560Actions.toggle('BOT-01');
 assert.equal(f.A.donate('BOT-01'),false);assert.equal(s.inventory['BOT-01'],1);
 x.AtlasMEC03Actions.setProtection(false);
 assert.equal(f.A.donate('BOT-01'),false,'el permiso nunca libera la copia expuesta');
 s.inventory['BOT-02']=1;g.persist();assert(f.A.donate('BOT-02'),'última copia con permiso expreso');
 assert.equal(s.inventory['BOT-02'],0);assert.equal(f.A.donate('BOT-02'),false);assert.equal(s.inventory['BOT-02'],0);
 assert(x.AtlasMEC01.discovered(s,'BOT-02'));
 // Un estudio sin duplicados suficientes no consume nada.
 const name=g.AtlasBeta560Actions.catalog.items.get('BOT-01').collection,inv=JSON.stringify(s.inventory);
 assert.equal(f.A.study(name),false);assert.equal(JSON.stringify(s.inventory),inv);
});

test('series poblacionales: 100 (60 con n_series_1), evidencia hasta 20, premio único sin K',()=>{
 const f=fixture(),{s,g,x}=f,[a,b]=g.REGIONS[0].species;
 const node=g.RESEARCH_NODES.find(n=>n.id==='n_series_1');
 assert(!node.pending);assert.equal(node.money,1040);assert.equal(node.knowledge,780);
 assert.equal(g.RESEARCH_NODES.filter(n=>n.pending).length,0,'97 investigaciones operativas');
 s.sightings[a]=500;s.published[a]=true;g.persist();
 assert.deepEqual(clone(f.A.population(a)),{done:false,base:100,evidence:0,need:100,have:0,missing:100},'sin retroactividad');
 const k=s.knowledge,parchment=s.inventory.parchment_scrap||0;
 s.sightings[a]=579;s.bal02.orders.evidence[a]=20;g.persist();assert.equal(f.A.population(a).missing,1);
 s.sightings[a]=580;g.persist();g.persist();
 assert.equal(s.inventory.parchment_scrap,parchment+1);assert.equal(s.knowledge,k);assert(f.A.population(a).done);
 s.sightings[b]=10;s.published[b]=true;g.persist();s.purchases.n_series_1=1;
 s.sightings[b]=69;g.persist();assert.equal(f.A.population(b).done,false);
 s.sightings[b]=70;g.persist();assert.equal(s.inventory.parchment_scrap,parchment+2);
});

test('P8-4 · artefacto en vitrina o como instrumento, nunca ambos (MG-08 conserva el instrumento)',()=>{
 const f=fixture(),{s,g,x}=f,A6=x.AtlasMEC06Actions;
 s.museum.collections.induccion_farad=true;
 assert.equal(x.campaignB4('mod_extendida','regional',g.REGIONS[0].id).duration,x.TABLE_B4.mod_extendida.dur[2]*960);
 assert(A6.setLocation('induccion_farad','taller'));
 assert.equal(A6.location('induccion_farad'),'taller');
 assert.equal(x.campaignB4('mod_extendida','regional',g.REGIONS[0].id).duration,x.TABLE_B4.mod_extendida.dur[2]*1000);
 assert(A6.setLocation('induccion_farad','museo'));assert.equal(s.mec06.installed.induccion_farad,undefined);
 // Conflicto heredado.
 s.mec06.installed.induccion_farad='taller';delete s.museum.displays['collection:induccion_farad'];g.persist({verify:true});
 const copy=open({store:{...f.store},now:f.h.now});
 assert.equal(copy.x.AtlasMEC06Actions.location('induccion_farad'),'taller');assert(copy.s.museum.collections.induccion_farad);
});

test('MG-04 · migración aditiva, idempotente, registrada; prestigio y datos conservados',()=>{
 const f=fixture(),{s,g}=f;
 s.inventory['BOT-01']=3;s.inventory['BOT-02']=1;g.persist();
 const old=clone(s);delete old.bal02.museo;delete old.bal02.applied.b8;delete old.bal02.retro.museo;old.knowledge=0;old.museum.relictLeads={};
 const one=open({store:{gran_atlas_v05:JSON.stringify(old)},now:f.h.now});one.g.persist({verify:true});
 const k=one.s.knowledge,r=clone(one.s.bal02.retro.museo);
 assert(k>0&&r.K===k&&r.n===2);assert.equal(one.s.prestige,old.prestige);
 assert.equal(one.s.inventory['BOT-01'],3);assert.equal(one.s.money,old.money);
 const two=open({store:{...one.store},now:f.h.now});two.g.persist({verify:true});
 assert.equal(two.s.knowledge,k);assert.deepEqual(clone(two.s.bal02.retro.museo),r);
});

test('registro dañado: se rechaza sin reemplazarlo por uno vacío',()=>{
 const f=fixture(),{s,g}=f;g.persist({verify:true});
 const bad=clone(s);bad.bal02.museo={schema:7,pagados:{a:1}};
 const raw=JSON.stringify(bad),h=open({store:{gran_atlas_v05:raw},now:f.h.now});
 h.g.persist();assert.equal(h.store.gran_atlas_v05,raw);
});

test('familias y gabinetes no otorgan prestigio; el prestigio previo no baja',()=>{
 const f=fixture(),{s,g}=f,p=s.prestige;
 const coll=Object.keys(s.bal02.paid).filter(k=>k.startsWith('collection:')).length;
 fill(f);
 const added=Object.keys(s.bal02.paid).filter(k=>k.startsWith('collection:')).length-coll;
 assert.equal(s.prestige-p,added*2,'solo el sello histórico de B1');
});

test('interfaz: los pliegues viven en las salas existentes y solo calculan lo abierto',()=>{
 const f=fixture(),{s,g,h}=f,first=ids(f)[0];grow(f,3,[first]);
 s.inventory['BOT-01']=3;s.published[g.REGIONS[0].species[0]]=true;g.persist();
 const panel=room=>{g.navigate?.('museum');s.museumView=room;return h.window.__mec01.renderMuseum();};
 const closed=panel('samples');assert.match(closed,/Ingresos del Museo/);assert.doesNotMatch(closed,/Series poblacionales/);
 const folds=h.window.__mec01.museumUI3270.folds;
 Object.assign(folds,{'b8-economia':true,'b8-salas':true,'b8-ciencia':true,'b8-colecciones':true,'b8-artefactos':true});
 folds['b8-c-'+g.AtlasBeta560Actions.catalog.items.get('BOT-01').collection]=true;
 assert.match(panel('samples'),/Donar 1[\s\S]*Series poblacionales/);
 assert.match(panel('exhibitions'),/Museo nuevo efectivo[\s\S]*exposición especial/i);
 assert.match(panel('fossils'),/Series anatómicas/);
 assert.match(panel('artifacts'),/vitrina o instrumento/i);
});

test('importación/exportación conserva el Museo sin repagar; una partida de Game Master se rechaza',()=>{
 const f=fixture(),{s,h}=f;
 const data=clone(h.window.AtlasSaveBridge.getSaveData()),K=data.knowledge,museo=clone(data.bal02.museo);
 h.window.AtlasSaveBridge.restoreGame(clone(data));h.window.AtlasSaveBridge.restoreGame(clone(data));
 const after=clone(h.window.AtlasSaveBridge.getSaveData());
 assert.equal(after.knowledge,K,'sin doble cargo ni pago');assert.deepEqual(after.bal02.museo,museo);
 assert.throws(()=>h.window.AtlasSaveBridge.restoreGame({...clone(data),gmTest:true,money:1}),/otro canal/);
 assert.equal(clone(h.window.AtlasSaveBridge.getSaveData()).money,after.money,'producción intacta');
});
