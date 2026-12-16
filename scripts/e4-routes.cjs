'use strict';
const {engine}=require('./e4-engine.cjs'),fs=require('fs'),assert=require('assert/strict');
const {transform,preludeTransform}=engine('GEO-INTEGRAL');
const h=require('../tests/helpers/mec01-game.cjs').make({full:true,headless:true,preludeTransform,app:transform(fs.readFileSync('www/js/app.js','utf8'))});
const g=h.g,s=g.state,e=h.window.e4,geo=e.geo;
const save=(key,val)=>fs.writeFileSync('docs/bal01e4/'+key+'.json',JSON.stringify(val,null,2)+'\n');
s.collectionId="E4-rutas-29";
const source=g.REGIONS.find(r=>r.continent==='Europa'&&r.id!==g.REGIONS[0].id);
s.regionsVisited[source.id]=true;
for(const v of g.VOYAGES)assert.ok(!g.CARTOGRAPHY3400.some(d=>d.piece===v.sample));
const probabilities=[],samples=[];
for(const [i,m] of g.CARTOGRAPHY3400.entries()){
 for(const [j,route] of geo.routes[i].entries()){
  const {seconds,cost,knowledge,required}=g.VOYAGES.find(v=>v.id===route);
  const n=10000;
  let primary=0,ahead=0;
  for(let k=1;k<=n;k++){
   const result=e.draw({id:k,startedAt:1700000000000,type:route});
   primary+=+result.includes(m.piece);
   ahead+=+result.includes(g.CARTOGRAPHY3400[i+1]?.piece);
  }
  const p=.35*(!j?1:i===5?.6:1.15);
  assert.ok(Math.abs(primary/n-p)<.025);
  probabilities.push({map:m.map,route,seconds,cost,knowledge,required,p,extra:i===5?0:.002,n,primary,ahead,perHour:p*3600/seconds,perPound:p/cost});
 }
 s.regionsVisited[g.REGIONS.find(r=>r.continent===m.continent).id]=true;
}
save('rutas',probabilities);
const groups=[];
for(let seed=1;seed<=30;seed++){
 let z=require('node:crypto').createHash('sha256').update('E4-'+seed).digest().readUInt32LE();
 const rnd=()=>((z=(Math.imul(z,1664525)+1013904223)>>>0)/4294967296);
 const rolls=Array.from({length:500},()=>[rnd(),rnd()]);
 for(const p of [.25,.3,.35,.4])for(const q of [.001,.002,.005]){
  let pieces=0,extra=0,k=0,miss=0,max=0;
  for(const [a,b] of rolls){
   k++;
   if(a<p){pieces++;miss=0}else max=Math.max(max,++miss);
   if(b<q)extra++;
   if(pieces===10)break;
  }
  assert.equal(pieces,10);
  samples.push({seed,p,q,trips:k,extra,max});
 }
}
for(const p of [.25,.3,.35,.4])for(const q of [.001,.002,.005]){
 const set=samples.filter(x=>x.p===p&&x.q===q),v=set.map(x=>x.trips).sort((a,b)=>a-b);
 groups.push({p,q,n:v.length,min:v[0],median:(v[14]+v[15])/2,p95:v[28],max:v[29],worstMiss:Math.max(...set.map(x=>x.max)),ahead:set.reduce((a,x)=>a+x.extra,0)});
}
save('tiradas',samples);save('distribuciones',groups);
save('motor',{recipes:g.RECIPES,ranks:h.x.AtlasMEC04.RANKS,sites:g.MUSEUM_DIG_SITES,regional:g.REGIONS.map(r=>({id:r.id,name:r.name,stage:e.continent(r),prestige:r.unlock?.prestige})),voyages:g.VOYAGES});
