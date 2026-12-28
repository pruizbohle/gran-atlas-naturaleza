'use strict';
// BAL-02 B9.17 · resumen de regreso (partidas sintéticas).
const test=require('node:test'),assert=require('node:assert/strict');
const {make}=require('./helpers/mec01-game.cjs'),states=require('./helpers/bal02-b9-states.cjs');
const NOW=Date.UTC(2027,9,30,15),M=60000,H=60*M;
const clone=v=>JSON.parse(JSON.stringify(v));
const base=states(NOW).I;
function back(away){
 const save=clone(base);save.lastTick=NOW;
 const h=make({full:true,headless:true,rng:()=>.42,now:NOW,store:{gran_atlas_v05:JSON.stringify(save)}});
 h.now=NOW+away;h.x.tick();
 for(let i=0;i<500&&h.g.state.autoPending.length;i++)h.x.tick();
 return h;
}
for(const [label,away] of [['8 min',8*M],['15 min',15*M],['1 h',H],['8 h',8*H],['10 h',10*H],['12 h',12*H],['24 h',24*H],['30 h',30*H]])
 test('regreso tras '+label+': informa lo liquidado y no cobra dos veces',()=>{
  const h=back(away),d=h.x.returnLastB9,s=h.g.state;
  if(away<10*M)return assert.equal(d,null,'sin resumen en pausas cortas');
  assert.equal(d.away,away);
  assert.equal(d.field.used,Math.min(away,d.field.window));
  assert.equal(d.museum.used,Math.min(away,8*H),'ventana del Museo sin cambios');
  assert.ok([8,10,12].includes(d.field.window/H));
  const money=s.money,knowledge=s.knowledge,inv=JSON.stringify(s.inventory),history=s.bal02.orders.history.length;
  h.x.tick();
  assert.deepEqual([s.money,s.knowledge,JSON.stringify(s.inventory),s.bal02.orders.history.length],[money,knowledge,inv,history]);
  assert.equal(h.x.returnLastB9,d,'no se genera un segundo resumen');
 });
test('las campañas vencidas y las iniciadas desde la cola aparecen una vez',()=>{
 const d=back(30*H).x.returnLastB9;
 assert.ok(d.completed.length>=3);assert.ok(d.started>=1);
});
test('la presentación es solo informativa, accesible y agrupada',()=>{
 const {html,diff,empty}=require('../www/js/bal02-return.js');
 const snap={money:5,knowledge:1,sightings:{},discovered:{},published:{},inventory:{},income:{},fieldMs:8*H,museumMs:8*H,jobs:[],history:[],historyRows:[],waiting:[]};
 assert.equal(empty(diff(snap,snap,H)),true);
 const out=html(diff(snap,{...snap,inventory:{x:3},income:{museo:4},money:9},26*H),{item:i=>i,source:i=>i,species:i=>i});
 assert.match(out,/id="b9-return-title"/);assert.match(out,/1 d 2 h/);assert.match(out,/<details><summary>Hallazgos/);
 assert.match(out,/<form method="dialog">/);assert.doesNotMatch(out,/data-action/,'sin una segunda recogida');
});
