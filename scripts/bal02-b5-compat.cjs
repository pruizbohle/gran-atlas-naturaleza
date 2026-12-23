'use strict';
// Ejecutar desde B5 pasando la ruta a una copia limpia de cp4.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const current=process.cwd(),base=path.resolve(process.argv[2]);
const git=(...args)=>execFileSync('git',args,{cwd:base,encoding:'utf8'}).trim();
const hash=git('rev-parse','HEAD');
assert.equal(hash,'05a3328abc1f580ea0dd5000bb5d7c91931547b8');
assert.equal(git('status','--porcelain'),'');
const load=dir=>{process.chdir(dir);return require(path.join(dir,'tests/helpers/bal02-research.cjs'));};
const old=load(base),h=old.play(),s=h.g.state;
h.window.confirm=()=>true;old.visit(h,7);
Object.assign(s,{money:50000,knowledge:50000,prestige:500});
s.upgrades.shipyard=1;s.purchases.astillero=1;s.camp.levels.caravan=5;
for(const k of ['parchment_scrap','old_ink','brass_shard','polished_lens','pressed_flower','river_pebble','carved_wood','fossil_fragment'])s.inventory[k]=200;
for(const [i,r] of h.g.TRADE_ROUTES.entries())assert.ok(h.g.startTrade3300(r.id,['documentation','instruments','natural','museum'][i]));
for(const r of h.g.TRADE_ROUTES.slice(0,3))assert.ok(h.g.startTrade3300(r.id));
assert.equal(s.bal02.orders.waiting.length,3);
s.purchases.n_caravana_1=1;
h.g.persist();
const store={...h.store};
function settle(dir){
 const H=load(dir),b=H.play({...store},h.now);
 const snapshot=()=>{const t=b.g.state;return JSON.parse(JSON.stringify({
  money:t.money,K:t.knowledge,P:t.prestige,inventory:t.inventory,commerce:t.commerce,orders:t.bal02.orders,
  income:t.moneyLedger.bySource,camp:t.camp.levels,gear:t.equipment,research:t.purchases
 }));};
 const before=snapshot();
 b.now+=48*3600000;b.g.tick();
 const result=snapshot();
 assert.equal(result.commerce.tradeReceipts.length,7);
 assert.equal(result.orders.waiting.length,0);
 b.g.tick();assert.deepEqual(snapshot(),result);
 return {before,result};
}
const reference=settle(base),candidate=settle(current);
assert.deepEqual(candidate,reference);
const {before,result}=candidate;
const report={base:hash,checks:Object.keys(result),money:[before.money,result.money],K:[before.K,result.K],orders:result.orders.history};
fs.writeFileSync('docs/bal02/B5-P5-1.json',JSON.stringify(report,null,1)+'\n');
