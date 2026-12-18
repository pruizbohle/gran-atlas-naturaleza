'use strict';
const {game}=require('./e5-model.cjs'),{patch}=require('./e6-economy.cjs'),N=require('./e6-native.cjs'),Q=require('./e6-queue.cjs');
module.exports=(id,seed,transform=x=>x)=>{
 const mode=id.slice(3),original=require('./e5b-plan.cjs')('B-INT',seed);
 const live=!['35','60','TIME','SCI'].includes(mode);
 const options={queues:mode!=='LONG',offline:!['LONG','FREE'].includes(mode),extra:mode==='Q1'?1:mode==='Q2'?2:0,reward:['LONG','FREE','OFF'].includes(mode)?'L0':'L3'};
 return {game(base,saved){
  const store=saved?{gran_atlas_v05:JSON.stringify(saved.game)}:undefined;
  const h=game('INT',seed,saved?.time??base,store,app=>{
   const value=patch(original.extend(app),live?'SCI':mode,base,live);
   return live?transform(N.expose(Q.offline(value,options.offline))):value;
  });
  if(saved)h.setSeed(saved.rng);
  if(live)h.e6=require('./e6-adapter.cjs')(h,seed,options,saved?.ledger);
  return h;
 },
 snapshot(h,v){
  original.snapshot(h,v);v.science=h.g.state.e6Science;
  if(h.e6){v.stats=h.e6.summary();v.idle-=v.stats.longSeconds}
 }};
};
