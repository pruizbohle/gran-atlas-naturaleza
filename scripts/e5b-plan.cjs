const {game,configurations}=require('./e5-model.cjs'),{transform}=require('./e5b.cjs'),{knowledge}=require('./e5b-k.cjs');
module.exports=(id,seed)=>{
 const name=id.slice(2),integral=['INT','ARR'].includes(name);
 const scale=({K0:1,K1:.6,K2:.35,K3:.2,KC:.35,INT:.35,ARR:.6})[name]??1;
 const model=({A:'A',B:'B',C:'C',KC:'C',INT:'C',ARR:'C'})[name]||'';
 function extend(app){const modified= require('./e5b-s.cjs').subsidies(knowledge(transform(app),scale,model),integral?'S2':name);return integral?require('./e5b-f.cjs')(modified):modified}
 configurations.INT={...configurations.FINAL,fossils:null};
 return {
 extend,game:base=>game(integral?'INT':'FINAL',seed,base,undefined,extend),
 snapshot(h,v){
  const b=h.window.b,s=h.g.state;
  Object.assign(v,JSON.parse(JSON.stringify({grants:b.grants,used:b.used,studies:Object.keys(s.bStudies).length,sources:b.sources,stages:b.stages,speciesK:b.species,fraction:s.bFraction,individuals:Object.values(s.sightings).reduce((a,b)=>a+b,0)})));
 }
 };
};
