// Releer los movimientos exportados, sin confiar en los agregados del simulador.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),zlib=require('node:zlib');
const dir='docs/bal01e5/runs/',output=[];
for(const name of fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort()){
 const file=dir+name;
 if(process.argv.includes('--piloto')&&(!fs.existsSync(file+'.gz')||name==='FINAL-regular-41.json'))continue;
 const x=JSON.parse(fs.readFileSync(file));
 const history=JSON.parse(zlib.gunzipSync(fs.readFileSync(file+'.gz')));
 const totals={},limits={},first={},data={money:420,knowledge:0,prestige:0};
 let postings=0,pos=0,gradual=0,cut60=null;
 assert.equal(x.sessions.at(-1).day,x.day);
 for(const v of x.curve){
  while(pos<history.length&&x.sessions[history[pos][0]-1].day<=v.day){
   const [session,op,key,amount,n]=history[pos++];
   const [k,side,source]=key.split('|');
   assert.ok(n>=1&&Number.isInteger(n));assert.equal(side,amount>0?'entrada':'salida');
   data[k]+=amount*n;postings+=n;
   totals[key]=(totals[key]||0)+Math.abs(amount)*n;
   if(data[k]<-.001)throw Error('saldo negativo '+name+' '+op);
   if(side==='salida'&&k==='money')first[source]??=x.sessions[session-1].day;
   if(k==='money'){
    if(side==='entrada'&&source==='subvenciones')gradual+=Math.max(0,amount-700)*.5*n;
    const grants=totals['money|entrada|subvenciones']||0;
    const exhibitions=totals['money|entrada|museo']||0;
    for(const [id,loss] of [['subvenciones',grants],['mitad_subvenciones',grants/2],['museo',exhibitions],['gradual',gradual]]){
     if(data.money-loss<-.001)limits[id]??=x.sessions[session-1].day;
    }
   }
  }
  if(v.day===60)cut60=gradual;
  for(const k of Object.keys(data))assert.ok(Math.abs(data[k]-v[k])<.001,name+' '+k);
  for(const [k,n] of Object.entries(v.ledger))assert.ok(Math.abs(totals[k]-n)<.001,name+' '+k);
  if(x.id==='FINAL'){
   const extra=Object.values(v.paid).reduce((a,b)=>a+b,0);
   const p=Object.entries(v.ledger).filter(([key])=>/^prestige\|entrada\|(map|visit|collection|mount|legendary|relict|atlas-)/.test(key)).reduce((a,[,n])=>a+n,0);
   assert.equal(p,extra);
   for(const [key,n] of Object.entries(v.fossils))if(key.startsWith('después'))assert.equal(n.historica,n.paid);
  }
 }
 assert.equal(pos,history.length);
 output.push({config:x.id,perfil:x.profile,semilla:x.seed,días:x.day,asientos:postings,cortes:x.curve.length,
  ahorro_gradual_D60:cut60,ahorro_gradual_final:gradual,déficit_gradual:limits.gradual??null,déficit_sin_subvenciones:limits.subvenciones??null,déficit_media_subvención:limits.mitad_subvenciones??null,déficit_sin_museo:limits.museo??null,
  primera_investigación:first.investigación,primera_instalación:first.instalación,primer_museo:first.museo});
}
fs.writeFileSync('docs/bal01e5/conciliacion.json',JSON.stringify(output,null,2)+'\n');
console.log(output.length,output.reduce((n,row)=>n+row.asientos,0));
