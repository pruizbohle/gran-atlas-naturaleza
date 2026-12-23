'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const H=require('./helpers/bal02-research.cjs');
const hour=3600000;
function game(level=3){
 const h=H.play(),s=h.g.state;
 H.visit(h,7);h.window.confirm=()=>true;
 Object.assign(s,{money:1e6,knowledge:1e6,prestige:500});
 s.society.rank=20;s.upgrades.shipyard=1;s.purchases.astillero=1;s.camp.levels.caravan=level;
 return h;
}
for(const [i,hours] of [4,8,12,24].entries())test('Precio único, recibo P5-1 y recarga · '+hours+' h',()=>{
 const h=game(),g=h.g,s=g.state,r=g.TRADE_ROUTES[i],cost=[108,252,500,900][i];
 assert.equal(r.cost,[120,280,500,900][i]);
 s.purchases.n_caravana_1=true;
 assert.equal(r.cost,cost);
 const html=g.renderTrade3300().split('data-route-status="'+r.id+'"')[1].split('</article>')[0];
 assert.ok(html.includes('£'+cost+' + '+r.knowledge));
 assert.equal(html.includes('−10 %'),i<2);
 assert.ok(g.startTrade3300(r.id));assert.equal(s.money,1e6-cost);
 assert.equal(s.commerce.jobs[0].b4.cost.money,cost);
 // Simular la forma anterior a Q0, sin metadatos de pedido.
 delete s.commerce.jobs[0].b4;g.persist();
 const b=H.play({...h.store},h.now),t=b.g.state;
 assert.equal(t.commerce.jobs[0].endAt,h.now+hours*hour);
 assert.equal(b.g.TRADE_ROUTES[i].cost,cost);
 b.now+=hours*hour;assert.ok(b.g.settleTrade3300());
 assert.equal(t.money,1e6-cost+[180,420,750,1350][i]);
 for(const [key,n] of Object.entries(r.rewards))assert.equal(t.inventory[key],n);
 assert.equal(b.g.settleTrade3300(),false);
 assert.equal(t.commerce.tradeReceipts.length,1);
});
test('Reserva adicional a la exposición y solicitud rechazada sin cobro',()=>{
 const h=game(5),a=h.x.AtlasMEC03Actions,s=h.g.state;
 const req=a.market().offers.find(o=>o.kind==='solicitud'),id=req.piece;
 h.g.addInventory(id,2);assert.ok(h.M.expose(s,h.A.catalog,id,20).ok);
 const st=a.stock(id);
 assert.deepEqual([st.owned,st.exhibited,st.available,st.protected,st.tradable],[2,1,1,1,0]);
 assert.equal(a.offerPlan(req),null);
 const cash=s.money;assert.equal(a.executeOffer(req.id),false);assert.equal(s.money,cash);
 h.g.addInventory(id,1);assert.ok(a.executeOffer(req.id));
 assert.equal(s.inventory[id],2);assert.equal(a.stock(id).tradable,0);
 assert.equal(a.stock('river_pebble').protected,0);
});
test('Una reserva previa conserva el precio y devuelve el manifiesto una vez',()=>{
 const h=game(),g=h.g,s=g.state;
 Object.assign(s.inventory,{parchment_scrap:100,old_ink:100});
 for(let i=0;i<3;i++)assert.ok(g.startTrade3300('coastal_trade','documentation'));
 s.purchases.n_caravana_1=1;g.persist();
 const b=H.play({...h.store},h.now),t=b.g.state,j=t.bal02.orders.waiting[0];
 assert.equal(j.cost.money,120);assert.equal(t.inventory.old_ink,97);
 assert.ok(!b.g.startTrade3300('coastal_trade'));
 assert.ok(b.x.AtlasB4.cancel(j.uid));assert.ok(!b.x.AtlasB4.cancel(j.uid));
 assert.equal(t.money,1e6-240);assert.equal(t.inventory.old_ink,98);
 assert.equal(t.inventory.parchment_scrap,92);
 assert.ok(b.g.startTrade3300('coastal_trade'));assert.equal(t.money,1e6-348);
 b.now+=9*hour;b.g.tick();b.g.tick();
 assert.equal(t.commerce.tradeReceipts.length,3);
 assert.equal(t.inventory.parchment_scrap,101);
});
test('Mercado, conversión, contrato y claves con listas cerradas',()=>{
 const h=game(),g=h.g,s=g.state;
 for(const id of ['asia_map','world_map','__proto__']){
  s.inventory[id==='__proto__'?'asia_map':id]=1;
  assert.equal(g.buyTrade3300(id),false);assert.equal(g.barterTrade3300(id),false);
 }
 assert.equal(s.money,1e6);assert.equal(s.inventory.asia_map,1);
 for(let i=0;i<8;i++)assert.ok(g.buyTrade3300('river_pebble'));
 assert.equal(s.money,1e6-240);assert.equal(h.x.AtlasMEC03Actions.stock('river_pebble').protected,0);
 assert.ok(g.barterTrade3300('stone_lens'));assert.ok(!g.barterTrade3300('stone_lens'));
 assert.equal(s.inventory.river_pebble,0);assert.equal(s.inventory.polished_lens,1);
 const d=g.SUPPLY_CONTRACTS3390[0];
 for(const id of Object.keys(d.requires))s.inventory[id]=1000;
 assert.ok(g.deliverContract3390(d.id,0));assert.equal(g.deliverContract3390(d.id,0),false);
 assert.equal(s.money,1e6-240+d.money);assert.ok(Object.values(s.inventory).every(n=>n>=0));
});
for(const [i,n] of [1,2,2,3,4].entries())test('Caravana '+(i+1)+' · capacidad real, cola completa y orden de llegada',()=>{
 const h=game(i+1),g=h.g,s=g.state,wait=Math.max(0,i-1);
 for(let j=0;j<n+wait;j++)assert.ok(g.startTrade3300('coastal_trade'));
 assert.equal(s.commerce.jobs.length,n);
 assert.equal(s.bal02.orders.waiting.length,wait);
 const money=s.money;
 assert.equal(g.startTrade3300('coastal_trade'),false);
 assert.equal(s.money,money);
 const b=H.play({...h.store},h.now+9*hour);b.g.tick();
 const receipts=b.g.state.commerce.tradeReceipts;
 assert.equal(receipts.length,n+wait);
 for(let j=0;j<receipts.length;j++){
  assert.equal(receipts[j].id,j+1);
  assert.equal(receipts[j].at,h.now+(j<n?4:8)*hour);
 }
 assert.equal(b.g.state.bal02.orders.waiting.length,0);
 assert.equal(b.g.state.commerce.jobs.length,0);
});
test('Respaldo de Caravana · espera, exposición, contrato y retorno sin duplicar',()=>{
 const h=game(),s=h.g.state,id='BOT-01',d=h.g.SUPPLY_CONTRACTS3390[0];
 h.g.addInventory(id,2);assert.ok(h.M.expose(s,h.A.catalog,id,20).ok);
 for(const key of Object.keys(d.requires))s.inventory[key]=1000;
 assert.ok(h.g.deliverContract3390(d.id,0));
 Object.assign(s.inventory,{old_ink:100,parchment_scrap:100});
 for(let i=0;i<3;i++)assert.ok(h.g.startTrade3300('coastal_trade','documentation'));
 const backup=h.window.AtlasSaveBridge.getSaveData(),b=H.play({},h.now);
 b.window.AtlasSaveBridge.restoreGame(backup);
 const t=b.g.state;
 assert.equal(t.commerce.deliveries.length,1);
 assert.equal(t.bal02.orders.waiting.length,1);
 assert.equal(t.commerce.jobs.length,2);
 assert.equal(t.money,s.money);
 assert.equal(t.inventory.old_ink,97);
 assert.equal(b.x.AtlasMEC03Actions.stock(id).exhibited,1);
 assert.equal(b.x.AtlasMEC03Actions.stock(id).tradable,0);
 b.now+=10*hour;b.g.tick();assert.equal(t.commerce.tradeReceipts.length,3);
 const paid=b.window.AtlasSaveBridge.getSaveData();
 b.window.AtlasSaveBridge.restoreGame(paid);b.g.tick();
 assert.equal(b.g.state.commerce.tradeReceipts.length,3);
 assert.equal(b.g.state.inventory.parchment_scrap,97);
 assert.equal(b.g.state.moneyLedger.bySource.comercio,d.money+3*280);
});
