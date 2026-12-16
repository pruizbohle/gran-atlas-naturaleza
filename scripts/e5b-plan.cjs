const {game}=require('./e5-model.cjs'),{transform}=require('./e5b.cjs'),{knowledge}=require('./e5b-k.cjs');
module.exports=(id,seed)=>{
 const name=id.slice(2);
 const scale=({K0:1,K1:.6,K2:.35,K3:.2,KC:.35,INT:.35})[name]??1;
 const model=({A:'A',B:'B',C:'C',KC:'C',INT:'C'})[name]||'';
 function extend(app){return require('./e5b-s.cjs').subsidies(knowledge(transform(app),scale,model),name==='INT'?'S2':name)}
 return {
 extend,game:base=>game('FINAL',seed,base,undefined,extend),
 snapshot(h,v){
  const b=h.window.b,s=h.g.state;
  Object.assign(v,JSON.parse(JSON.stringify({grants:b.grants,used:b.used,studies:Object.keys(s.bStudies).length,sources:b.sources,stages:b.stages,speciesK:b.species,fraction:s.bFraction,individuals:Object.values(s.sightings).reduce((a,b)=>a+b,0)})));
 }
 };
};
