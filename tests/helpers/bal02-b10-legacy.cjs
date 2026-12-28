'use strict';
// Oráculo independiente de B2. No se admiten compras adicionales distintas de estas equivalencias.
module.exports=function expected(original,key){
 if(key!=='purchases'||original.bal02?.applied?.b2)return original[key];
 const p={...original.purchases},tier=original.upgrades?.autoTier||0;
 if(Object.keys(original.discovered||{}).length)p.fondos_x1 ||= 1;
 if(tier===3)p.metodo_4 ||= 1;
 if(tier>=4){p.metodo_5 ||= 1;p.metodo_6 ||= 1;}
 for(const [i,n] of [4,6,8,10].entries())if(original.helpers>=n)p['n_auxiliar_'+i] ||= 1;
 return p;
};
