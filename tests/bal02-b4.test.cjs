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
test('P4-1 y P4-4 · la ruta Norte conserva una carta antigua de Oceanía y no recibe M3 retroactiva',()=>{
 const h=H.play(),s=h.g.state;
 s.voyages=[{type:'north',id:8,startedAt:H.T-100,endAt:H.T+100,cartography:{version:1,parts:{oceania_map_piece:1}}}];
 h.g.persist();const raw=JSON.parse(h.store.gran_atlas_v05);
 delete raw.bal02.applied.b4;delete raw.bal02.orders;
 const r=H.play({gran_atlas_v05:JSON.stringify(raw)},H.T+hour);
 assert.equal(r.g.state.money,s.money);
 r.g.tick();r.g.tick();
 assert.equal(r.g.state.inventory.oceania_map_piece,1);
 assert.equal(r.g.state.voyageHistory.length,1);
 assert.equal(r.g.state.voyageHistory[0].money,150);
});
test('M3 · campañas con bandas disjuntas y máximo de una pieza por tirada',()=>{
 const h=H.play();H.visit(h,1);
 assert.equal(h.x.chartB4(null,3,()=>0).asia_map_piece,3);
 assert.equal(h.x.chartB4(null,3,()=>.351).africa_map_piece,3);
 assert.equal(Object.keys(h.x.chartB4(null,3,()=>.353)).length,0);
});
test('Q0 · rollback de reserva, pago reproducible y cancelación sin inflar el libro',()=>{
 const h=rich(),b=h.x.AtlasB4,s=h.g.state,write=h.localStorage.setItem;
 const total=s.moneyLedger.total;
 h.localStorage.setItem=()=>{throw Error('QuotaExceededError')};
 assert.equal(b.reserve('mod_intermedia','flora'),false);
 assert.equal(s.inventory.parchment_scrap,100);assert.equal(s.bal02.orders.active.length,0);
 h.localStorage.setItem=write;
 assert.ok(b.reserve('mod_intermedia','flora'));assert.ok(b.cancel(1,true));
 assert.equal(s.moneyLedger.total,total);
 assert.ok(h.g.sail('coast'));assert.ok(b.reserve('mod_nocturna','conducta'));
 const replay=dice=>{const r=H.play({...h.store},H.T+24*hour);r.dice.v=dice;r.g.tick();return JSON.stringify(r.g.state.bal02.orders.history);};
 assert.equal(replay(.01),replay(.99));
});
test('Q0 · tiempos reales de Campo 8/10/12 h y pasos de 750/1500/2500 ms al recargar',()=>{
 for(const [tier,hours] of [[0,8],[1,10],[3,12]]){
  const h=H.play(),s=h.g.state;
  if(tier)s.purchases['n_auxiliar_'+tier]=1;
  s.helpers=1;s.upgrades.autoTier=4;
  h.now+=48*hour;h.g.tick();
  assert.ok(s.autoPending.length);
  const segment=s.autoPending[0];
  assert.equal(segment.end,h.now);
  assert.ok(segment.at>=h.now-hours*hour&&segment.at<h.now-(hours-1)*hour);
  s.autoPending=[750,1500,2500].map((interval,i)=>({...segment,interval,at:H.T+i*13*hour,end:H.T+(i*13+12)*hour}));
  h.g.persist();const r=H.play({...h.store},h.now);assert.equal(r.g.state.autoPending.length,3);
 }
});
test('Caravana · manifiesto pagado, cancelación íntegra y posterior retorno',()=>{
 const h=rich(),g=h.g,s=g.state;
 assert.ok(g.startTrade3300('coastal_trade'));assert.ok(g.startTrade3300('coastal_trade'));
 const money=s.money,k=s.knowledge;
 assert.ok(g.startTrade3300('coastal_trade','documentation'));
 const j=s.bal02.orders.waiting[0];
 assert.equal(s.inventory.old_ink,99);assert.equal(s.inventory.parchment_scrap,96);
 assert.ok(h.x.AtlasB4.cancel(j.uid));
 assert.equal(s.money,money);assert.equal(s.knowledge,k);
 assert.equal(s.inventory.old_ink,100);assert.equal(s.inventory.parchment_scrap,100);
 assert.ok(g.startTrade3300('coastal_trade','documentation'));
 h.now+=9*hour;g.tick();
 assert.equal(s.inventory.old_ink,99);assert.equal(s.inventory.parchment_scrap,105);
 assert.equal(s.commerce.history.at(-1).manifest.money,100);
 assert.equal(s.bal02.orders.history.at(-1).knowledge,70);
});
test('Sondeo documental sin cola libera plaza compartida para prospección',()=>{
 const h=rich(),g=h.g,s=g.state,A=h.x.AtlasMEC03Actions;
 const candidates=g.MUSEUM_RELICTS.filter(r=>g.canStartRelictSurvey(r.id));
 assert.ok(g.startRelictSurvey(candidates[0].id));assert.ok(A.startProspection('regional','HX-01-09'));
 assert.ok(!g.startRelictSurvey(candidates[1].id));
 assert.ok(A.startProspection('regional','HX-01-09'));
 const at=s.museum.relictSurveys[0].endAt;
 assert.equal(s.bal02.orders.waiting.length,1);h.now+=24*hour;g.tick();
 const history=s.bal02.orders.history;
 assert.equal(history.length,3);assert.equal(history.find(j=>j.uid===3).startedAt,at);
});
test('13 objetivos · requisitos, precios, probabilidades fijas y cobro exacto',()=>{
 const h=rich(),g=h.g,s=g.state,b=h.x.AtlasB4;
 for(const r of g.REGIONS)if(r.continent==='Polos')delete s.regionsVisited[r.id];
 s.purchases.n_exp_oc=1;
 let count=0;
 for(const [mode,m] of Object.entries(h.x.TABLE_B4))if(m.obj)for(const [target,o] of Object.entries(m.obj)){
  const r=target==='oceano'?g.REGIONS.find(r=>s.regionsVisited[r.id]&&r.habitats.some(x=>/costa|marin|oceano|arrecife|archipielago/.test(x))).id:s.currentRegion;
  const money=s.money,k=s.knowledge,inv={...s.inventory};
  delete s.purchases[m.inv];assert.equal(b.reserve(mode,target,r),false);s.purchases[m.inv]=1;
  const q=b.quote(mode,target,r);
  assert.deepEqual(Array.from(q.missing),[],target);
  assert.equal(q.cost.money,Math.ceil(m.costeL*(m.orden<4?.9:.8)));
  assert.ok(b.reserve(mode,target,r),target);
  assert.equal(s.money,money-q.cost.money);assert.equal(s.knowledge,k-q.cost.knowledge);
  for(const [id,n] of Object.entries(m.mats))assert.equal(inv[id]-s.inventory[id],n);
  const job=s.bal02.orders.active[0];assert.equal(job.endAt-h.now,m.dur[2]*1000);
  if(target==='cartografico')assert.equal(b.reserve(mode,target,r),false);
  h.now=job.endAt;assert.equal(b.drain(),1);
  const row=s.bal02.orders.history.at(-1);assert.equal(row.money,m.ret);assert.equal(row.knowledge,m.k);
  assert.ok(Object.keys(o.w).some(id=>row.items[id]>0));
  if(m.garantizado)for(const [id,n] of Object.entries(m.garantizado))assert.ok(row.items[id]>=n);
  count++;
 }
 assert.equal(count,13);
});
