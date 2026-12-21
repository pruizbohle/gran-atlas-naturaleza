'use strict';
const fs=require('fs'),z=require('zlib'),assert=require('assert/strict'),{execFileSync}=require('child_process');
const dir='docs/bal01e10/',cfg=require('../'+dir+'config.json'),{game}=require('./e9-museum.cjs'),rows=[];
const record=(test,detail)=>rows.push({test,detail,result:'OK'});
assert.equal(execFileSync('git',['rev-parse','HEAD:www'],{encoding:'utf8'}).trim(),cfg.tree);
execFileSync('git',['diff','--exit-code',cfg.base,'--','www']);record('Árbol',cfg.tree);
for(const file of ['e5b-f-test','e6-test-contracts','e6-test-ledger','e6-test-queue','e6-test-facilities','e6-test-migration','e6-test-save','e7-test','e8-check','e9-test']){
 execFileSync(process.execPath,['scripts/'+file+'.cjs'],{stdio:'pipe'});record(file,'Aserciones ejecutadas');
}
const H=3600000,core=h=>{
 const s=h.g.state;
 return JSON.stringify([s.money,s.knowledge,s.prestige,Object.entries(s.inventory).filter(([,v])=>v).sort(),s.sightings,s.e6Science,h.getSeed(),s.museum.e9,h.e6.l.pending,h.e6.l.running,h.e6.l.seq]);
};
for(const cap of [8,10,12]){
 const h=game(29),s=h.g.state;s.helpers=1;s.purchases.n_auxiliar_1=+(cap>=10);s.purchases.n_auxiliar_3=+(cap>=12);
 s.museum.exhibits[h.g.REGIONS[0].species[0]]=true;
 const amount=h.g.museumRate()*480,start=s.money;
 h.now+=24*H;h.e6.tick();
 const part=s.autoPending[0];assert(part&&part.end===h.now);
 assert.equal(part.at-501*part.interval,h.now-cap*H);
 assert(Math.abs(s.money-start-amount-(h.window.audit.totals['money|entrada|descubrimientos']||0))<1e-5);
 const reload=game(29,h.e6.exportData());
 for(const x of [h,reload])for(const _ of require('./e7-base.cjs').drain(x)){}
 assert(core(h)===core(reload),'recarga '+cap);
 const end=core(h);h.e6.tick();assert(end===core(h));
 record('Ausencia '+cap+' h','24 h de reloj, '+cap+' h de Campo, 8 h de Museo, recarga tras 500 intentos y segundo tick sin duplicación');
}
for(const file of fs.readdirSync(dir+'runs').filter(k=>/[0-9]+-(30|60|90|180|365|540)\.gz$/.test(k)&&k.startsWith('CAND-'))){
 const d=JSON.parse(z.gunzipSync(fs.readFileSync(dir+'runs/'+file))),h=game(d.seed,d.save),s=h.g.state;
 for(const k of ['money','knowledge','prestige'])assert.equal(s[k],d.save.game[k]);
 for(const [k,v] of Object.entries(d.save.game.inventory))if(v)assert.equal(s.inventory[k],v,k);
 assert.equal(JSON.stringify(s.museum.e9),JSON.stringify(d.save.game.museum.e9));
 record('Recarga '+file,'Saldos, inventario positivo y registro del Museo');
}
fs.writeFileSync(dir+'pruebas.json',JSON.stringify(rows,null,1)+'\n');
console.log(rows.length);
