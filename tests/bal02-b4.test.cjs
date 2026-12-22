'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const H=require('./helpers/bal02-research.cjs');
const hour=3600000;
function rich(){
 const h=H.play(),s=h.g.state;
 H.visit(h,7);h.window.confirm=()=>true;
 Object.assign(s,{money:1e7,knowledge:1e7,prestige:500});
 s.upgrades.shipyard=1;s.purchases.astillero=1;
 for(const id of ['shipyard','caravan','excavations','surveys'])s.camp.levels[id]=3;
 for(const r of h.g.REGIONS)s.regionUnlocked[r.id]=true;
 for(const t of Object.values(h.x.TABLE_B4))if(t.obj){
  s.purchases[t.inv]=1;
  for(const k of Object.keys(t.mats))s.inventory[k]=100;
 }
 return h;
}
test('E.10 · las 15 filas coinciden íntegramente',()=>{
 const rows=JSON.parse(require('node:child_process').execFileSync('git',['show','bb658853:docs/bal01e10/parametros.json'])).filter(r=>r.bloque===3);
 assert.equal(rows.length,15);
 assert.deepEqual(JSON.parse(JSON.stringify(H.play().x.TABLE_B4)),Object.fromEntries(rows.map(r=>[r.id,r.recomendado])));
});
test('M3 · seis destinos, fuentes, anticipación, máximo y fabricación',()=>{
 const h=H.play(),s=h.g.state;
 s.money=s.knowledge=1e7;h.window.confirm=()=>true;
 h.g.CARTOGRAPHY3400.forEach((d,i)=>{
  H.visit(h,i+1);
  const t=h.x.TABLE_B4[d.map];
  assert.equal(h.g.ITEMS[d.piece].kind,'key');
  for(const [j,id] of t.rutas.entries()){
   const rate=j?t.secundaria:t.principal;
   assert.equal(h.x.chartB4(id,1,()=>rate-.001)[d.piece],1);
   assert.equal(h.x.chartB4(id,1,()=>rate)[d.piece],undefined);
  }
  if(i<5)assert.equal(h.x.chartB4(t.rutas[0],1,()=>0)[h.g.CARTOGRAPHY3400[i+1].piece],1);
  h.x.creditChartB4({[d.piece]:15});assert.equal(s.inventory[d.piece],10);
  assert.ok(h.g.craftItem(d.map),d.map);assert.ok(!s.purchases[d.research]);
  assert.equal(s.inventory[d.map],1);
 });
 assert.ok(h.g.craftItem('world_map'));for(const d of h.g.CARTOGRAPHY3400)assert.equal(s.inventory[d.map],1);
});
for(const kind of ['voyage','trade','dig','prospect'])test('Q0 · '+kind+' cobra una vez, recarga, releva y liquida',()=>{
 const h=rich(),g=h.g,s=g.state;
 const start={voyage:()=>g.sail('coast'),trade:()=>g.startTrade3300(g.TRADE_ROUTES[0].id),dig:()=>h.x.AtlasCampMEC02Actions.dig('british_cliffs','normal'),prospect:()=>h.x.AtlasMEC03Actions.startProspection('regional','HX-01-09')}[kind];
 const n=kind==='voyage'?3:2;
 for(let i=0;i<=n;i++)assert.ok(start(),i+'');
 assert.equal(s.bal02.orders.waiting.length,1);
 const paid=s.money;assert.equal(!!start(),false);assert.equal(s.money,paid);
 const q=s.bal02.orders.waiting[0],eta=h.x.AtlasB4.times(q.facility)[0];
 const again=H.play({...h.store},H.T+96*hour),a=again.g.state;
 assert.equal(a.money,paid);again.g.tick();
 assert.equal(a.bal02.orders.history.length,n+1);
 assert.equal(a.bal02.orders.history.at(-1).startedAt,eta.start);
 assert.equal(a.bal02.orders.history.at(-1).endAt,eta.end);
 again.g.tick();assert.equal(a.bal02.orders.history.length,n+1);
});
test('Cancelación y reserva de materiales, reloj atrás y devolución proporcional',()=>{
 const h=rich(),s=h.g.state,b=h.x.AtlasB4;
 for(let i=0;i<4;i++)assert.ok(b.reserve('mod_intermedia','flora'));
 assert.equal(s.inventory.parchment_scrap,92);
 assert.ok(b.cancel(4));assert.equal(s.inventory.parchment_scrap,94);
 assert.equal(b.cancel(4),false);assert.equal(b.cancel(1),false);
 h.now-=hour;h.g.tick();assert.equal(s.bal02.orders.history.length,0);
 h.now=H.T+1350000;assert.ok(b.cancel(1,true));assert.equal(s.inventory.parchment_scrap,95);
 assert.equal(s.money,1e7-108*3+54);
});
for(const hours of [.25,8,12,24,120])test('Ausencia '+hours+' h · campañas y Campo',()=>{
 const h=rich(),s=h.g.state,b=h.x.AtlasB4;
 for(const [m,t] of [['mod_nocturna','censo'],['mod_largo','paleo'],['mod_gran','cientifico'],['mod_extendida','regional']])assert.ok(b.reserve(m,t),m);
 assert.equal(b.fieldHours(),8);s.purchases.n_auxiliar_1=1;assert.equal(b.fieldHours(),10);s.purchases.n_auxiliar_3=1;assert.equal(b.fieldHours(),12);
 const again=H.play({...h.store},H.T+hours*hour);again.g.tick();
 assert.equal(again.g.state.bal02.orders.history.length,[8,11,12,24].filter(n=>n<=hours).length);
});
