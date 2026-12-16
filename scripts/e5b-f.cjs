'use strict';
function setup(){
 const b=window.b,draw=rollLoot,counts=window.e5Fossils={},original=addInventory;
 let source='otra';
 b.early=()=>window.e4Stage()<4;
 b.field=(manual)=>{source=manual?'manual':'automático'};
 b.trip=()=>{source='expedición'};
 addInventory=function(id,n=1,...args){
  if(/^fossil_(fragment|tooth|skull|amber|track|claw)$/.test(id)){
   const key=(b.early()?'antes':'después')+'|'+source+'|'+id;
   counts[key]=(counts[key]||0)+n;
  }
  return original(id,n,...args);
 };
 b.fieldEarly=()=>!state.bAmerica;
 const switchRegion=setRegion;
 setRegion=(...args)=>{const ret=switchRegion(...args);if(!b.early())state.bAmerica=true;return ret};
 state.bAmerica=!b.early();
 b.find=maybeMuseumFieldDiscovery;b.math=Math;
 rollLoot=(...args)=>{
  const k=draw(...args);
  return k==='fossil_fragment'&&b.early()&&Math.random()>=.04?null:k;
 };
}
module.exports=app=>{
 const sub=(x,y)=>{if(!app.includes(x))throw Error(x);app=app.replace(x,()=>y)};
 sub('if(Math.random()<(manual?0.008:0.0015))','window.b.field(manual);const pre=window.b.fieldEarly();if(Math.random()<(manual?0.008:0.0015)*(pre?.04:1))');
 sub('if(Math.random()<(manual?0.0015:0.00035))','if(Math.random()<(manual?0.0015:0.00035)*(pre?.035:1))');
 sub('if(Math.random()<(manual?0.00008:0.000015))','if(Math.random()<(manual?0.00008:0.000015)*(pre?.025:1))');
 sub('if(v.sample && ITEMS[v.sample])','window.b.trip();const pre=window.b.early();if(v.sample && ITEMS[v.sample]&&(!pre||v.sample!=="fossil_fragment"||Math.random()<.04))');
 sub('if(paleontology<0.025)','if(pre&&paleontology>=.008&&paleontology<.011){const id=paleontology<.01?"fossil_track":"fossil_claw";addInventory(id,1);pushLog("Hallazgo: "+ITEMS[id].name)}else if(paleontology<(pre?.00025:.025))');
 sub('else if(paleontology<0.23)','else if(paleontology<(pre?.007425:.23))');
 sub('const item=roll<skull?', 'const item=pre?(roll<.0001&&skull?"fossil_skull":roll>=.0001&&roll<.0001+tooth*.035?"fossil_tooth":roll>=.0001+tooth*.035&&roll<.0001+tooth*.035+fragment*.04?"fossil_fragment":null):roll<skull?');
 sub('if(Math.random()<amberChance)','if(Math.random()<amberChance*(pre?.1:1))');
 return app.replace(/\n\}\)\(\);\s*$/,()=> '\n('+setup+')();\n})();');
};
