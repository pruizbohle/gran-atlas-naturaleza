const {game}=require('./e5-model.cjs'),{transform}=require('./e5b.cjs');
module.exports=(id,seed)=>({
 game:base=>game('FINAL',seed,base,undefined,transform),
 snapshot(h,v){v.used={...h.window.b.used};v.studies=Object.keys(h.g.state.bStudies).length}
});
