'use strict';
const ad=require('../docs/bal01e6/adenda.json');
const nodes=require('../docs/bal01e5b/catalogo.json').map(r=>({...r}));
for(const n of ad.nodos_nuevos)nodes.push({id:n.id,nombre:n.nombre,stage:{Europa:1,'Norteamérica':4,'Sudamérica':5}[n.visita],money:n.libras,knowledge:n.conocimiento,deps:n.deps.join(' '),efecto:n.efecto});
nodes.find(n=>n.id==='n_logistica_1').deps+=' d4_campanas';
for(const a of ad.ajustes)nodes.find(n=>n.id===a.id).efecto+=' '+a.cambio;
nodes.find(n=>n.id==='n_exp_oc').efecto='Descuento del 20 % en Nueva Zelanda, Nocturna, Largo y Gran. No se acumula con Logística.';
function rate(mode,elapsed,count){
 if(mode==='35')return .35;
 if(mode==='60')return .60;
 const x=mode==='TIME'?elapsed/86400000:count/30000;
 return x<4?.60:x<8?.45:.35;
}
function patch(app,mode,base,withNodes){
 if(withNodes)app=app.replace(JSON.stringify(require('../docs/bal01e5b/catalogo.json')),()=>JSON.stringify(nodes));
 const key='const rate=manual?1:scale;';
 if(!app.includes(key))throw Error(key);
 return app.replace(key,()=>`s.e6Science??=0;
 const rate=manual?1:(${rate})('${mode}',at-${base},s.e6Science);
 if(ids)s.e6Science+=ids.length;`);
}
module.exports={nodes,rate,patch};
