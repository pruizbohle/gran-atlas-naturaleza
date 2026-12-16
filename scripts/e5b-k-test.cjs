const assert=require('node:assert/strict'),{factor}=require('./e5b-k.cjs'),fs=require('fs');
const plan=require('./e5b-plan.cjs')('B-K3',29),now=Date.UTC(2027,2,1);
let h=plan.game(now),s=h.g.state;
let sum=0;
for(let j=0;j<5;j++){
 sum+=h.window.b.pay(false,1,null,now);
 h=require('./e5-model.cjs').game('FINAL',29,now,{gran_atlas_v05:JSON.stringify(h.g.state)},plan.extend);
}
assert.equal(sum,1);assert.equal(h.g.state.bFraction,0);
let rows=[];
for(const m of ['A','B','C'])for(const n of [1,100,500,1000,5000,10000]){
 const values=[0,1,2,3,4,5].map(i=>factor(m,i,n));
 if(m==='C')assert(values[0]-values[5]<=.030001&&values[5]>=.4);
 rows.push([m,n,...values]);
}
fs.writeFileSync('docs/bal01e5b/retorno.csv','modelo,individuos,0,I,II,III,IV,V\n'+rows.map(r=>r.join(',')).join('\n')+'\n');
