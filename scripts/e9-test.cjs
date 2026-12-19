'use strict';
const assert=require('assert/strict'),{game}=require('./e9-museum.cjs'),{d,H,save,recipes,rooms,breakdown}=require('./e9-paleo.cjs');
const {ids,motor}=require('./e7-levels.cjs'),pieces=require('../docs/bal01e9/piezas.json');
const close=(x,y)=>Math.abs(x-y)<1e-7;
function visit(h,name){h.g.state.regionsVisited[h.g.REGIONS.find(r=>r.continent===name).id]=true}
function fixture(v='D7'){
 const h=game(29,null,v),s=h.g.state;
 s.money=s.knowledge=1e6;s.museum.wing=5;s.camp.levels.caravan=3;
 Object.assign(s.inventory,{fossil_fragment:50000,fossil_tooth:5000,fossil_track:5000,fossil_claw:5000,fossil_skull:500,river_pebble:5000,animal_trace:50});
 s.museum.exhibits[h.g.REGIONS[0].species[0]]=true;
 visit(h,'Norteamérica');return h;
}
function grow(h,n){for(const id of ids)while((h.e9.levels()[id]||0)<n)assert(h.build(id),id)}
function fill(h){for(const r of pieces)h.g.state.inventory[r.id]=20;h.e9.sync()}
module.exports={fixture,visit,grow,fill};
if(require.main===module){
 const tests=[],test=(id,ok,prueba)=>{assert(ok,id+' '+prueba);tests.push({id,prueba,estado:'OK'})};
 const h=fixture(),{g,e9:a}=h,s=g.state,m=s.museum,p=a.p,i=s.inventory,id=ids[0],base=g.museumRate();
 assert(base>0);assert(h.build(id));assert(!a.parts().historical&&close(g.museumRate(),base));grow(h,1);
 test('T01',close(g.museumRate(),base*1.125)&&motor.sets.length===3,'Un montaje aislado no paga conjuntos. Tres conjuntos completos suman 12,5 pp');
 test('T03',!a.parts().development,'30 montajes I aportan cero desarrollo');
 assert(!a.act('X1',id));grow(h,2);assert(!a.act('X1',id));grow(h,3);
 const before=JSON.stringify(m.cabinets),stock=()=>[i.fossil_tooth,i.fossil_skull,i.fossil_fragment].join(),initial=stock();
  assert(a.act('X1',id));assert.equal(initial,stock());assert(!a.act('X1',id));const series=a.parts().series;
 grow(h,5);assert(!a.act('X1',id));visit(h,'Sudamérica');
 test('T11',Object.keys(p.milestones).length===150&&!Object.keys(p.rooms).length&&h.window.e4Stage()===5,'150 hitos sin salas. Segunda réplica bloqueada hasta Sudamérica');
 test('T02',close(g.museumRate(),base*(1.125+a.rate())),'Ingreso real conserva conjuntos y añade desarrollo una vez');
 test('T04',close(a.parts().development,4.5),'Desarrollo con 30 V');
 test('T05',breakdown(a.levels()).development<=4.5&&d.montajes.every(x=>Object.values(d.puntos_desarrollo).every(n=>n>=0)),'Tope de desarrollo en el extremo superior');
 test('T07',close(series,d.series.reduce((v,r)=>v+r.bono_III,0))&&close(a.parts().series,.8),'III y V no se suman');
 test('T10',!h.build(id)&&Object.keys(a.levels()).length===30,'Sin sexto nivel ni segundo ejemplar');
 const afterGrowth=stock();for(const r of recipes.slice(1))assert(a.act('X1',r.id));
 test('T08',!a.act('X1',id)&&afterGrowth===stock()&&close(a.parts().replicas,1.1896),'60 réplicas sin dientes, cráneos ni fragmentos');
 test('T09',before===JSON.stringify(m.cabinets),'Sin ocupación adicional');
 rooms.forEach((r,n)=>{assert(a.act('X2',n));assert(!a.act('X2',n))});
 for(let n=0;n<12;n++){const k=s.knowledge;assert(a.act('X3',d.series[0].serie));assert.equal(s.knowledge-k,Math.max(40,Math.round(150*.8**n)))}
 test('T12',p.studies===12,'Doce estudios con suelo de 40 K');
 test('T13',!a.act('X7','FOS-10')&&!a.act('X7','FOS-12')&&a.act('X7','FOS-01')&&!a.act('X7','FOS-02'),'Intercambio diario de rarezas 0–1');
 assert(a.act('X4')&&!a.act('X4')&&a.act('X5',id)&&!a.act('X5',id));
 test('R1',a.act('X8','tracks')&&m.curationPoints===2&&close(a.parts().halls,.9),'Seis salas, preparación, monografía y conservación nativa');
 const art=h.x.AtlasMEC06Actions;
 for(const k of ['globo_celeste','estereoscopio_espejos','medallon_viajero'])m.collections[k]=true;
 s.mec06.installed.globo_celeste='campamento';s.mec06.installed.estereoscopio_espejos='taller';
 const rate=g.museumRate();s.equipment.necklace='museum_medallion';
 test('T21',art.modifiers().filter(x=>x.active).length>=2&&close(g.museumRate()-rate,.1*base)&&close(rate,base*(1.145+a.rate())),'Globo y estereoscopio instalados. Solo el colgante añade 10 pp');
 s.equipment.necklace=null;
 const k=s.knowledge; i['BOT-01']=2;a.sync();delete i['BOT-01'];a.sync();
 const lost=a.status('BOT-01');i['BOT-01']=10;a.sync();
 test('T15',s.knowledge-k===10&&lost.discovered&&!lost.owned,'Redescubrimiento sin segundo abono');
 g.AtlasBeta560Actions.toggle('BOT-01');
 test('T16',a.status('BOT-01').exhibited===1&&a.status('BOT-01').owned===10,'Registro, posesión y exposición separados');
 const gifts=[];for(let n=0;n<5;n++){const old=s.knowledge;assert(a.donate('BOT-01'));gifts.push(s.knowledge-old)}
 test('T19',!a.donate('BOT-01')&&gifts.every((x,n)=>!n||x<=gifts[n-1]),'Cinco donaciones con redondeo · '+gifts.join(', '));
 i['BOT-02']=1;a.sync();
 test('T20',!a.donate('BOT-02')&&!h.x.AtlasMEC03Actions.stock('BOT-02').tradable,'Última unidad reservada');
 fill(h);const money=s.money,K=s.knowledge;a.sync();
 test('T17',K===s.knowledge&&Object.keys(p.paid).filter(x=>x.startsWith('sello/')).length===32,'32 sellos sin repetir');
 for(const r of d.colecciones){for(let n=0;n<3;n++)assert(a.study(r.coleccion));assert(!a.study(r.coleccion))}
 test('T18',close(a.parts().mastery,1.2),'96 niveles por 384 duplicados');
 g.AtlasBeta560Actions.toggle('HUE-01');m.collections.automata_ave=true;
 const model=()=>h.x.museumMEC05.model();
 test('T25',a.feature(a.catalog.items.get('BOT-01').collection)&&a.feature('Huevos de aves')&&s.money===money&&Object.values(model().activities).every(r=>r.total<=r.cap),'Cambio gratis con límites MEC05');
 for(const r of g.MUSEUM_RELICTS){m.relicts[r.id]=true;m.relictLeads[r.id]=2}
 for(let n=0;n<10;n++)s.legendaryFound[n]=true;
 const snap=()=>JSON.stringify([s.legendaryFound,m.relicts,m.relictLeads,h.getSeed()]),old=snap();a.sync();
 test('T22',a.parts().recognition===.8&&snap()===old,'Reconocimiento de registros sintéticos sin consumir azar ni indicios');
 assert(a.act('X6',id));
 test('T06',close(a.parts().total,10)&&close(a.parts().temporary,.5104),'Saturación con temporal recortado');
 const copy=game(29,h.e6.exportData(),'D7');
 test('R2',JSON.stringify(copy.e9.p)===JSON.stringify(p)&&copy.g.state.knowledge===s.knowledge,'Persistencia de movimientos y derechos');
 h.now+=10*H;h.e6.tick();const start=s.money,full=g.museumRate();h.now+=6*H;h.e6.tick();const end=s.money;
 test('R3',close(end-start-21600*art.attractionRate(),120*full+240*g.museumRate())&&!a.parts().temporary,'Vencimiento de X6 dentro del intervalo offline');
 h.e6.tick();assert.equal(s.money,end);
 const legacy=fixture('historica');legacy.g.state.museum.collections[id]=true;legacy.g.state.inventory['BOT-01']=2;
 const data=legacy.e6.exportData();delete data.game.museum.e7;delete data.game.museum.e9;
 const one=game(29,data,'D7'),two=game(29,one.e6.exportData(),'D7');
 test('T24',two.e9.levels()[id]===1&&two.e9.status('BOT-01').owned===2&&two.g.state.knowledge===data.game.knowledge+10,'Partida anterior a E.7 cargada dos veces');
 const q=fixture(),u=q.g.state,R=require('./e6-rewards.cjs');
 u.upgrades.shipyard=true;u.camp.levels.shipyard=5;u.purchases.n_logistica_1=1;
 for(const key in R.modes.mod_extendida.mats)u.inventory[key]=10;
 const {jacket}=require('./e8-gear.cjs');u.inventory[jacket]=1;q.g.equipItem(jacket);u.equipment.necklace='shell_necklace';
 const plan=()=>R.prepare(q,'mod_extendida','regional',u.currentRegion),v=plan();
 u.museum.collections.astrolabio_laton=u.museum.collections.induccion_farad=true;
 const j=q.e6.begin('mod_extendida','regional');
 test('R4',j.cost.money===400&&j.config.knowledge===v.config.knowledge+Math.round(v.config.knowledge*.03)&&j.duration<v.duration&&j.config.map===v.config.map&&j.config.rate===v.config.rate&&j.config.money===Math.round(R.modes.mod_extendida.ret*1.05),'S5 y artefactos aplicados una vez sin variar mapa ni probabilidad');
 test('T23',q.e6.limit('Astillero')===3,'Astillero V mantiene tres plazas');
 test('T14',q.dig.toString()===require('./e8-effects.cjs').game(29).dig.toString()&&require('./e8-effects.cjs').corrections.length>0,'Mismo controlador de excavación E.8 con AT26');
 const f=fixture(),z=f.g.state,t=f.e9;
 grow(f,5);
 for(const k of ['microscopio_compuesto','linterna_magica','maquina_electrostatica','camara_daguerrotipos'])z.museum.collections[k]=true;
 z.mec06.installed.microscopio_compuesto='taller';
 const M=z.money;
 assert(t.act('X1',id)&&t.act('X4')&&t.act('X6',id));
 test('R5',t.p.prepareAt-f.now===3.2*H&&t.p.showEnd-f.now===13*H&&M-z.money===Math.ceil(recipes[0].money*.9),'Microscopio en taller, linterna y máquina en exposición');
 const photo=pieces.find(x=>x.collection==='Imágenes daguerrotipadas'&&x.rarity===3);
 f.x.AtlasMEC03Actions.grant(photo.id,1,'campo','campo',1);
 test('R6',t.p.paid['pieza/'+photo.id].K===Math.round(photo.K*1.15),'Cámara expuesta, primer descubrimiento con tope de 15 %');
 for(const x of ['BOT-01','BOT-02','BOT-03']){z.inventory[x]=2;f.g.AtlasBeta560Actions.toggle(x)}
 t.sync();
 const bonus=()=>f.x.museumMEC05.model().activities['campo:ambiental:botanica'].total;
 const low=bonus();assert(t.feature(t.catalog.items.get('BOT-01').collection));assert(bonus()>low);
 f.now+=7*24*H;f.e6.tick();
 test('R7',close(bonus(),low)&&!t.parts().temporary,'Tema de tres piezas y caducidad después de siete días');
 save('pruebas',tests.sort((a,b)=>a.id.localeCompare(b.id)));console.log(tests.length);
}
