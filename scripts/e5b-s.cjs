const assert=require('node:assert/strict');
function grant(name,g){
 const excess=Math.max(0,g-700);
 if(!excess)return g;
 if(name==='S1')return 700+excess/2;
 if(name==='S2')return 700+Math.min(1300,excess)/2+Math.max(0,excess-1300)/4;
 if(name==='S3')return 700+500*Math.log1p(excess/500);
 return g;
}
function subsidies(app,name){
 const key="earnMoney(grant,'subvenciones');";
 assert(app.includes(key));
 return app.replace('const grant=Math.round((35+discovered','const gross=Math.round((35+discovered')
 .replace(key,()=>`const grant=(${grant})('${name}',gross);
 const log=window.b.grants??={count:0,gross:0,paid:0};
 log.count++;log.gross+=gross;log.paid+=grant;
 ${key}`);
}
module.exports={grant,subsidies};
