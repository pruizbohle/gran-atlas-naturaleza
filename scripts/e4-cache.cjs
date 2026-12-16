const {engine}=require('./e4-engine.cjs');
module.exports=function(id){
const model=engine(id);
const prelude=model.preludeTransform, app=model.transform;
model.transform=s=>app(s).replace('mec03AmbientFinds=function(ctx){',`
 const pools=new Map();
 function poolFor(r,h){
  const k=JSON.stringify([r?.id,h]);
  if(!pools.has(k))pools.set(k,E.ambient(r,h));
  return pools.get(k).slice();
 }
 mec03AmbientFinds=function(ctx){`).replace('pool=E.ambient(region,c.habitats)','pool=poolFor(region,c.habitats)');
model.preludeTransform=(name,s)=>{
 if(name==='mec08-recognition')s=s.replace('function occurrence(e,year){',`
 const dates=new Map();
 function occurrence(e,year){
  const k=e.id+'-'+year;
  if(!dates.has(k))dates.set(k,originalDate(e,year));
  return {...dates.get(k)};
 }
 function originalDate(e,year){`);
 return prelude(name,s);
};
return model;
};
