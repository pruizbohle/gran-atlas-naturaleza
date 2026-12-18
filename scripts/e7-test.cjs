'use strict';
const assert=require('assert/strict'),{ids,d,targets,empty,migrate,quote,upgrade,recipes}=require('./e7-levels.cjs');
const {game,benefit,settle,card}=require('./e7-museum.cjs'),{spec,sites,roll}=require('./e7-digs.cjs');
const {save,base,load}=require('./e7-base.cjs'),{random}=require('./e6-native.cjs');
const results=[],test=(n,pass,evidence,status='OK')=>{
 assert(pass,'AT-'+n);results.push({...d.pruebas[n-1],status,evidence});
};
const s=empty(),id=ids[0],copy=o=>JSON.parse(JSON.stringify(o));
migrate(s);Object.assign(s.inventory,recipes[id]);
test(1,upgrade(s,id)&&Object.values(s.inventory).every(x=>!x),'Receta de T. rex en componentes');
const old=empty();old.museum.collections[id]=true;migrate(old);let before=copy(old);migrate(old);assert.deepEqual(old,before);
test(2,old.museum.e7.samples[id].level===1,'Doble migración sin inventario');
let q=quote(s,id);assert.deepEqual(q.nominal,d.hitos_150[1].coste_incremental);
before=copy(s);test(4,!upgrade(s,id)&&Object.keys(q.missing).length,'Faltantes básicos');assert.deepEqual(s,before);
Object.assign(s.inventory,q.nominal);test(3,upgrade(s,id)&&Object.values(s.inventory).every(x=>!x),'Solo delta I a II');
test(5,Object.values(targets).every(t=>ids.every(k=>t[k].every((a,i)=>Object.entries(t[k][i-1]||{}).every(([j,n])=>a[j]>=n)))),'450 acumulados');
s.museum.exhibits[id]=true;
for(const x of ['fossil_fragment','fossil_claw','fossil_tooth','fossil_skull'])s.inventory[x]=5000;
upgrade(s,id,'completismo');const prev=s.museum.e7.samples[id].installed;
upgrade(s,id,'moderada');test(6,Object.entries(prev).every(([k,n])=>s.museum.e7.samples[id].installed[k]>=n),'III avanzada a IV moderada');
upgrade(s,id);test(7,!upgrade(s,id),'Rechazo de VI');
before=copy(s);q=card(s,ids[1]);assert.deepEqual(s,before);test(8,true,'Comparación integral antes y después');
test(9,s.museum.exhibits[id],'Exposición sin cambios');
const b=v=>benefit({[id]:v}).bonus;
test(10,Math.abs(b(3)-b(2)-2*1.5*.00017)<1e-10,'Delta exacto 0,051 puntos porcentuales');
const full=Object.fromEntries(ids.map(k=>[k,5]));
test(11,benefit(full).bonus<=.1&&benefit(full).prestige===7,'Galería magistral');
const family=benefit(Object.fromEntries(d.series[0].miembros.map(x=>[x+'_mount',3])));
test(12,Math.abs(family.bonus-.00017*family.points-.002)<1e-10,'Una serie III');
settle(old);test(13,old.prestige===1,'Primera migración sin cobro previo');
settle(old);test(14,old.prestige===1,'Segundo cálculo');
const fs=require('fs'),snap=JSON.parse(require('zlib').gunzipSync(fs.readFileSync('docs/bal01e6/runs/E6-INT-regular-29.json.gz')));
test(15,snap.game.bAmerica&&!snap.game.museum.e7,'Control visitó Norteamérica sin niveles');
const h=game(41),a=h.g.state,site=sites[0],na=h.g.REGIONS.find(r=>r.continent==='Norteamérica');
a.regionUnlocked[site.region]=a.regionUnlocked[na.id]=true;a.money=a.knowledge=1e6;
assert.throws(()=>h.dig(site.id));test(20,!a.museum.excavations.length,'Acceso bloqueado antes de la visita');
let rng=h.window.b.math.random,seq=[1,1,.0000002,1];h.window.b.math.random=()=>seq.shift();
h.window.b.find('auto');h.window.b.math.random=rng;
test(21,a.inventory.fossil_skull===1,'Uniforme de campo 0,0000002');
h.g.setRegion(na.id);a.inventory.north_america_map=1;assert.throws(()=>h.dig(site.id,'P3','craneal'));test(19,true,'Falta investigación');
const normal=spec(site,'P1'),dent=spec(site,'P3','denticion');
test(17,dent.tooth===normal.tooth*2&&dent.frag===.6&&dent.money===72,'Redondeo único de £71,5');
const cranial=spec(sites[3],'P3','craneal'),r=random(29);
const hits=Array.from({length:100},()=>roll(cranial,r)).filter(x=>x.fossil_skull).length;
test(18,hits<100&&cranial.skull===.07,hits+' de 100 en Canadá');
test(22,sites.every(x=>spec(x,'P2').part===.015&&!roll(spec(x,'P2'),()=>.999)[x.p.item]),'Una prueba particular en P2');
function dig(h,p){
 const j=p?h.dig(site.id,p):h.e6.reserve('excavación',site.id);
 h.now=j.end;h.e6.tick();return j.receipt;
}
const ref=require('./e6-plan.cjs')('E6-INT',41).game(base,h.e6.exportData());
assert.deepEqual(dig(h,'P0'),dig(ref));test(16,sites.every(x=>['tooth','track','claw','skull'].every(k=>x[k]===spec(x,'P0')[k])),'Recibo nativo y 40 probabilidades');
const equipped=game(41,h.e6.exportData());equipped.g.state.equipment.instrument='sturdy_pack';
assert.deepEqual(dig(h,'P3'),dig(equipped,'P3'));test(23,true,'Mismo recibo con mochila');
Object.assign(a.inventory,{fossil_fragment:500,fossil_tooth:50});assert(h.build(id)&&h.build(id));
const imported=game(41,h.e6.exportData()).g.state;
assert.deepEqual(copy(imported.inventory),copy(a.inventory));test(24,imported.museum.e7.samples[id].level===2,'Recarga desde exportData');
assert.deepEqual(imported.museum.e7,a.museum.e7);test(25,imported.prestige===a.prestige,'Incluye hitos');
const conflicts=d.hitos_150.filter(x=>x.nivel!=='I'&&d.reconstrucciones.find(t=>t.id===x.reconstruccion).coherencia&&x.expandido_incremental.fossil_tooth);
test(26,conflicts.length>0,conflicts.map(x=>x.id).join(', '),'Conflicto D.5');
test(27,q.next===1&&q.future>q.current&&q.missing,'Ficha de datos sin interfaz Android','Modelo');
test(28,ids.length===30&&sites.length===10&&!JSON.stringify(targets).includes('crown'),'Catálogo cerrado sin monetización');
test(29,d.hitos_150.filter(x=>x.nivel!=='V'&&x.expandido_acumulado.fossil_skull).length===24,'Seis históricas en los cuatro niveles');
const h0=game(29,snap),ref0=require('./e6-plan.cjs')('E6-INT',29).game(base,snap);
assert.equal(h0.g.museumRate(),ref0.g.museumRate());
const rates=[];
for(const m of ['M0','M1','M2','M3-15','M3-20']){
 const exp=game(29,snap,m),state=exp.g.state;
 for(const k of ids)state.museum.e7.samples[k]={level:5};
 const z=settle(state,m);rates.push({model:m,base:ref0.g.museumRate(),rate:exp.g.museumRate(),bonus:z.bonus});
}
assert.equal(rates[1].rate,rates[4].rate);save('tasas',rates);
test(30,h0.getSeed()===ref0.getSeed(),'Tasa y RNG sin muestras, P0 nativo. SCI y S2 se ensayan aparte','Control');
const historic=copy(snap);delete historic.game.e6Science;assert(load(29,historic).g.state.e6Science>240000);
assert.equal(new Set(results.map(x=>x.id)).size,30);
save('pruebas',results.sort((a,b)=>a.id.localeCompare(b.id)));
for(const site of sites)for(const mode of ['normal','profunda','especial'])for(const o of Object.keys(d.orientaciones)){
 const c=spec(site,'P3',o,mode,{excavationTier:1,specimenPrep:1});
 const factor={normal:1,profunda:2,especial:1.5}[mode],orientation=d.orientaciones[o];
 assert.equal(c.money,Math.round(site.money*factor*orientation.coste));
 assert.equal(c.seconds,Math.round(site.seconds*factor*orientation.dur));
 assert.equal(c.track,Math.min(1,(site.p.track+.1)*orientation.huella));
 assert.equal(c.skull,site.skull*orientation.craneo);
 let draws=0;roll(c,()=>{draws++;return .99});assert.equal(draws,mode==='profunda'?7:6);
}
const legacy=empty();legacy.museum.collections[id]=true;legacy.e5Paid={['mount:'+id]:2};settle(legacy);assert.equal(legacy.prestige,0);
for(const c of Object.keys(targets)){
 const x=empty();
 for(const k of ['fossil_tooth','fossil_track','fossil_claw','fossil_skull','fossil_fragment','river_pebble'])x.inventory[k]=50000;
 for(let i=1;i<=5;i++){
  for(const k of ids)assert(upgrade(x,k,c));
  const pool=require('../docs/bal01e7/curvas.json').find(r=>r.level===i&&r.curve===c);
  for(const [k,n] of Object.entries(x.inventory))assert.equal(50000-n,pool[k]||0);
  settle(x);settle(x);
 }
 assert.equal(x.prestige,7);
}
