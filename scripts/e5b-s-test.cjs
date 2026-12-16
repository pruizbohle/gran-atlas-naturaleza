const {grant}=require('./e5b-s.cjs'),assert=require('node:assert/strict'),fs=require('fs');
const rows=['bruta,S0,S1,S2,S3'];
for(const n of [35,700,701,1700,2000,2500,5000,10000])rows.push([n,...['S0','S1','S2','S3'].map(x=>grant(x,n))].join(','));
assert.equal(grant('S1',1700),1200);
assert.equal(grant('S2',5000),2100);
for(const name of ['S0','S1','S2','S3']){
 const h=require('./e5b-plan.cjs')('B-'+name,29).game(Date.UTC(2027,2,1)),s=h.g.state;
 for(const id of Object.keys(h.g.SPECIES).slice(0,500))s.discovered[id]=true;
 const before=s.money;
 h.g.requestGrant();h.g.requestGrant();
 assert.equal(h.window.b.grants.count,1);
 assert.equal(s.money-before,grant(name,2535));
 h.now+=60000;h.g.requestGrant();assert.equal(h.window.b.grants.count,2);
}
fs.writeFileSync('docs/bal01e5b/tramos.csv',rows.join('\n')+'\n');
