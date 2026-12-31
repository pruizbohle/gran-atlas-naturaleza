'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {make}=require('./helpers/mec01-game.cjs');
const api=require('../www/js/bal02-return.js');
const key='gran_atlas_v05',now=Date.UTC(2027,9,30,15),hour=3600000;
function open(save,time){
 return make({store:{[key]:JSON.stringify(save)},now:time,full:true,headless:true,rng:()=>.42});
}
function advance(h,time){
 h.now=time;h.x.tick();
 for(let i=0;i<500&&h.g.state.autoPending.length;i++)h.x.tick();
 assert.equal(h.g.state.autoPending.length,0);
}
test('B10 · dos ausencias, evidencia efectiva, exportación, importación y lectura sin cobro',()=>{
 const save=require('./helpers/bal02-b9-states.cjs')(now).I;
 const id=Object.keys(save.discovered)[0];
 assert.ok(id);
 // Reserva sintética. El motor debe limitar el abono a una sola evidencia.
 save.bal02.orders.evidence[id]=19;
 save.bal02.orders.active[0].evidence={species:id,n:5};
 const h=open(save,now);
 advance(h,now+30*hour);
 const pending=h.x.returnLastB9;
 assert.deepEqual(JSON.parse(JSON.stringify(pending.evidence)),[[id,1],["buho_comun",15]]);
 assert.match(api.html(pending,{item:String,source:String,species:String}),/Evidencias científicas/);
 const backup=JSON.parse(JSON.stringify(h.window.AtlasSaveBridge.getSaveData()));
 assert.ok(api.valid(backup.bal02.returnNotice));
 const next=open(JSON.parse(h.store[key]),h.now);
 assert.equal(next.x.returnLastB9.periods,1);
 advance(next,h.now+hour);
 const merged=next.x.returnLastB9;
 assert.equal(merged.periods,2);
 assert.equal(merged.away,31*hour);
 assert.equal(merged.evidence[0][1],1);
 assert.equal(merged.money,next.g.state.money-save.money);
 next.window.AtlasSaveBridge.restoreGame(backup);
 assert.equal(next.x.returnLastB9.periods,1);
 const before=JSON.parse(next.store[key]);
 next.g.readReturnB10();
 next.g.readReturnB10();
 const after=JSON.parse(next.store[key]);
 delete before.bal02.returnNotice;
 assert.deepEqual(after,before);
 assert.equal(open(after,next.now).x.returnLastB9,null);
});
test('B10 · un cursor repetido no acumula y el detalle tiene límite',()=>{
 const snap={money:0,knowledge:0,sightings:{},discovered:{},published:{},inventory:{},income:{},fieldMs:hour,museumMs:hour,jobs:[],history:[],historyRows:[],waiting:[]};
 const d=api.diff(snap,{...snap,historyRows:[{uid:1,kind:'dig',label:'Prueba'}]},hour);
 let notice;
 for(let i=1;i<=70;i++)notice=api.consolidate(notice,d,i);
 assert.equal(notice.count,70);
 assert.equal(notice.completed.length,40);
 assert.equal(api.consolidate(notice,d,70),notice);
 assert.equal(api.valid({...notice,evidence:[null]}),false);
});
test('B10 · diez importaciones mantienen el reconocimiento, las reservas y los datos ajenos',()=>{
 const save=require('./helpers/bal02-b9-states.cjs')(now).I;
 save.bal02.extensionPrueba={dato:19};
 save.inventory['BOT-01']=3;
 delete save.bal02.museo;
 const h=open(save,now);
 const bridge=h.window.AtlasSaveBridge;
 const snapshot=()=>{
  const s=bridge.getSaveData();
  return JSON.stringify([s.money,s.knowledge,s.prestige,s.inventory,s.bal02,s.purchases,s.museum,s.equipment,s.voyages,s.commerce]);
 };
 bridge.restoreGame(save);
 const first=snapshot();
 for(let i=2;i<=10;i++){
  bridge.restoreGame(bridge.getSaveData());
  assert.equal(snapshot()===first,true,'Restauración '+i);
 }
 assert.equal(h.g.state.bal02.extensionPrueba.dato,19);
 assert.ok(h.g.state.bal02.orders.waiting.length);
});
test('B10 · el parte continúa desde el cursor durable tras cerrar a mitad de lote',()=>{
 const h=make({full:true,headless:true,now,rng:()=>.99});
 h.g.state.helpers=1;
 const initial=h.g.state.knowledge;
 h.now=now+hour;h.x.tick();
 const partial=JSON.parse(h.store[key]);
 assert.ok(partial.autoPending.length);
 assert.equal(partial.bal02.returnNotice.partial,true);
 const next=open(partial,h.now);
 advance(next,h.now);
 const d=next.x.returnLastB9;
 assert.equal(d.periods,1);assert.equal(d.away,hour);
 assert.equal(d.knowledge,next.g.state.knowledge-initial);
 assert.ok(d.knowledge>partial.bal02.returnNotice.knowledge);
 assert.equal(d.partial,false);
});

test('B10 · navegar en cadena aplaza el guardado con límite y conserva el intervalo real',()=>{
 const app=require('node:fs').readFileSync('www/js/app.js','utf8')
  .replace('setInterval(tick,1000);','window.navigate=()=>{navigationUntilB10=performance.now()+100;};setInterval(tick,1000);');
 let ms=0;
 const h=make({now,app,full:true,headless:true,performance:{now:()=>ms}});
 const initial=h.g.state.lastTick;
 h.now=now+1000;
 h.window.navigate();
 h.x.tick();
 assert.equal(h.g.state.lastTick,initial);
 for(ms=100;ms<=800;ms+=100){
  h.now=now+1000+ms;
  h.window.navigate();
  h.finishTimers();
  if(ms<800)assert.equal(h.g.state.lastTick,initial);
 }
 assert.equal(h.g.state.lastTick,now+1800);
 assert.equal(JSON.parse(h.store[key]).lastTick,now+1800);
 const first=h.store[key];
 h.finishTimers();
 assert.equal(h.store[key],first);
 h.now=now+2000;
 h.x.tick();
 assert.equal(h.g.state.lastTick,now+2000);
});
