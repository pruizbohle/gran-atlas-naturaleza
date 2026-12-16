'use strict';
const {game}=require('./e5-model.cjs'),{patch}=require('./e6-economy.cjs');
module.exports=(id,seed)=>{
 const mode=id.slice(3),original=require('./e5b-plan.cjs')('B-INT',seed);
 return {game(base){return game('INT',seed,base,undefined,app=>patch(original.extend(app),mode,base,false))},
 snapshot(h,v){original.snapshot(h,v);v.science=h.g.state.e6Science}};
};
