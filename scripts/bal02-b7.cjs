'use strict';
// Ejecutar desde la raíz. Solo se modifica memoria de pruebas.
const fs=require('node:fs'),assert=require('node:assert/strict'),H=require('../tests/helpers/bal02-research.cjs');
const ref=path=>JSON.parse(require('node:child_process').execFileSync('git',['show','bb658853:docs/'+path+'.json']));
const rows=ref('bal01e10/parametros'),cat=ref('bal01e8/catalogo');
const h=H.play(),{g,b}=h,s=g.state,A=h.x.AtlasB4;
const piezas=rows.filter(r=>r.bloque===6).map(({id,recomendado:r})=>{
 const {expandido,limitante}=cat.find(v=>v.id===id);
 assert.deepEqual(JSON.parse(JSON.stringify(g.RECIPES[id].requires)),r.recipe);
 return {id,nombre:g.ITEMS[id].name,ranura:r.slot,efecto:g.gearTextB7(id),receta:g.RECIPES[id],expandido,limitante};
});
const proyectos=rows.filter(r=>/^n_equip_/.test(r.id)).map(({id,recomendado})=>({id,...recomendado}));
const preparaciones=Object.fromEntries(['polar_coat','oceanic_quadrant','sounding_kit','engranaje','carta_estelar','espejo'].map(id=>[id,g.RECIPES[id]]));
const write=(file,obj)=>fs.writeFileSync('docs/bal02/B7-'+file+'.json',JSON.stringify(obj,null,1)+'\n');
write('matriz',{piezas,proyectos,preparaciones});
// Ensayo de especialización con tres ayudantes y una muestra, sin variar el resto.
s.helpers=3;
const ids=Object.keys(g.SPECIES).slice(0,300);
for(const id of ids)s.discovered[id]=true;
s.museum.exhibits[ids[0]]=true;
const kit=slot=>piezas.filter(p=>p.ranura===slot).map(p=>p.id);
const profiles=[],quote=(m,t)=>A.quote('mod_'+m,t);
for(const hat of kit('hat'))for(const instrument of kit('instrument'))
for(const necklace of kit('necklace'))for(const torso of kit('torso')){
 s.equipment={hat,instrument,necklace,torso};
 const v=g.VOYAGES[0],long=quote('extendida','regional');
 profiles.push({equipo:s.equipment,valores:{
  encuentro:b.manualSearchChance(),factorK:b.knowledgeBonus(),ambiente:g.ambientChanceB7(true,.03),
  alimentacion:g.feedChanceB7(true,0),automatico:b.automaticSearchChance(),botin:g.lootChanceB7(),
  notas:g.voyageKnowledgeReward(v),premio:g.voyageMoneyReward(v),subvencion:b.grantQuote(),
  retorno:long.money,ahorroExtendida:500-long.cost.money,evidencia:quote('gran','cientifico').gear.evidenceChance,
  ahorroCanada:750-g.excavationQuoteB6('canadian_rocks').money,museo:b.animalRateB1()
 }});
}
const metrics=Object.keys(profiles[0].valores),rangos={};
for(const k of metrics){
 const a=profiles.map(p=>p.valores[k]),min=Math.min(...a),max=Math.max(...a);
 rangos[k]={min,max,optimos:a.filter(v=>v===max).length};assert.ok(max>min,k);
}
const domina=(a,b)=>metrics.every(k=>a[k]>=b[k])&&metrics.some(k=>a[k]>b[k]);
const frente=profiles.filter(p=>!profiles.some(q=>domina(q.valores,p.valores)));
const universales=profiles.filter(p=>metrics.every(k=>p.valores[k]===rangos[k].max)).length;
assert.equal(universales,0);assert.equal(profiles.length,256);
const inferiores=piezas.filter(p=>!frente.some(f=>f.equipo[p.ranura]===p.id)).map(p=>p.id);
s.equipment={};
const excavaciones=[];
for(const site of g.MUSEUM_DIG_SITES)for(const o of Object.keys(g.PALEO_ORIENT_B6)){
 s.equipment.torso=null;const a=g.excavationQuoteB6(site.id,o);
 s.equipment.torso='waterproof_coat';const c=g.excavationQuoteB6(site.id,o);
 assert.deepEqual({...c,money:a.money},{...a});
 excavaciones.push([site.id,o,a.money,c.money,a.money-c.money,Math.ceil(1040/(a.money-c.money))]);
}
fs.writeFileSync('docs/bal02/B7-ahorro.csv',['yacimiento,orientacion,base,abrigo,ahorro,usos_para_1040',...excavaciones.map(r=>r.join(','))].join('\n')+'\n');
s.purchases.n_logistica_1=s.purchases.n_exp_oc=1;
const tarifas={};
for(const [id,m] of Object.entries(g.TABLE_B4))if(m.obj){
 const target=Object.keys(m.obj)[0];s.equipment.torso=null;
 const tarifa=A.quote(id,target).cost.money;
 s.equipment.torso='exploration_jacket';const chaqueta=A.quote(id,target).cost.money;
 tarifas[id]={base:m.costeL,tarifa,chaqueta,ahorro:tarifa-chaqueta};
}
// Continuación sin regalos. Se intenta elaborar cada componente faltante por la vía ordinaria.
const cp=JSON.parse(require('node:zlib').gunzipSync(fs.readFileSync('docs/bal02/B5-regular-C.checkpoint.json.gz')));
const game=H.play({gran_atlas_v05:cp.raw},cp.at),x=game.g,t=x.state;
game.window.confirm=()=>true;
const saldo=()=>[Math.floor(t.money),t.knowledge,t.prestige];
const compras=[],antes=saldo();
function elaborar(id){
 const r=x.RECIPES[id];if(!r)return false;
 for(const [k,n] of Object.entries(r.requires))while((t.inventory[k]||0)<n&&elaborar(k)){}
 const old=t.inventory[id]||0;
 if(x.canCraft(id))x.craftItem(id);
 return t.inventory[id]>old;
}
for(const {id,receta:r} of piezas.filter(p=>p.ranura==='torso').sort((a,b)=>a.receta.node.localeCompare(b.receta.node))){
 const n=x.RESEARCH_NODES.find(n=>n.id===r.node),bloqueo=game.b.researchBlockB2(n);
 if(game.b.canBuy(n))game.b.buyNode(n.id);
 const comprada=!!t.purchases[n.id],fabricada=comprada&&elaborar(id);
 if(fabricada)x.equipItem(id);
 const faltan=Object.fromEntries(Object.entries(r.requires).map(([k,v])=>[k,v-(t.inventory[k]||0)]).filter(([,v])=>v>0));
 compras.push({id,bloqueo,comprada,fabricada,equipada:t.equipment.torso===id,faltan:fabricada?{}:faltan,saldo:saldo()});
}
write('evaluacion',{sintetico:{combinaciones:profiles.length,rangos,universales,noDominadas:frente.length,inferiores,tarifas},regularC:{antes,compras}});
