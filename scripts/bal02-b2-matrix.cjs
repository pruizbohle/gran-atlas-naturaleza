'use strict';
// Genera docs/bal02/B2-matriz.md a partir de las mismas sondas que usa tests/bal02-b2.test.cjs.
const fs=require('node:fs');
const H=require('../tests/helpers/bal02-research.cjs');
const source=fs.readFileSync('www/js/app.js','utf8');
const added=new Set([...source.match(/const RESEARCH_NEW_B2=[\s\S]*?\n\];/)[0].matchAll(/\n\s*\["([a-z0-9_]+)"/g)].map(m=>m[1]));
const base=H.play();
const block=id=>id==='n_series_1'?'B8':id.startsWith('n_equip_')?'B7':'B4';
const equivalent={fondos_x1:'Se acredita si la partida ya tenía descubrimientos',metodo_4:'Se acredita con autoTier 3',metodo_5:'Se acredita con autoTier ≥4',metodo_6:'Se acredita con autoTier ≥4'};
const priced={metodo_3:'Precio nuevo; la compra previa se conserva',flota_1:'Precio nuevo; la compra previa se conserva',economia_museo_1:'Precio nuevo; la compra previa se conserva'};
const cell=x=>String(x).replace(/\|/g,'/').replace(/\n/g,' ');
const rows=[],detail=[];
let operative=0,pending=0,news=0;
for(const node of base.b.RESEARCH_NODES){
 const {result:r}=H.run(node.id),isNew=added.has(node.id);
 const ok=r.rejected&&(r.pending||(r.bought&&r.paid&&String(r.before)!==String(r.after)));
 if(!ok)throw Error('Sonda fallida: '+node.id);
 if(r.pending)pending++;else operative++;if(isNew)news++;
 const compat=equivalent[node.id]||(node.id.startsWith('n_auxiliar_')?'Se acredita según ayudantes ya contratados':'')||priced[node.id]||(isNew?'Nuevo':'Conserva ID y compra');
 rows.push([node.id,node.name,r.stage+' '+base.b.BAL02_STAGES[r.stage],r.money,r.knowledge,r.deps.join(', ')||'—',r.item||'—',r.pending?'Pendiente '+block(node.id):'Operativa',compat]);
 detail.push([node.id,node.desc,r.pending?'No se cobra: '+base.b.researchBlockB2(node):r.effect+': '+r.before+' → '+r.after]);
}
const table=(head,data)=>'| '+head.join(' | ')+' |\n|'+head.map(()=>'---').join('|')+'|\n'+data.map(x=>'| '+x.map(cell).join(' | ')+' |').join('\n')+'\n';
fs.writeFileSync('docs/bal02/B2-matriz.md','# BAL-02 B2 · Matriz de las 97 investigaciones\n\n'+
 'Generada con `node scripts/bal02-b2-matrix.cjs`. '+operative+' operativas, '+pending+' pendientes de bloques posteriores; '+news+' incorporadas en B2. '+
 'Para cada operativa: rechazo sin recursos o sin visita (sin cargo), cargo igual al publicado, efecto observado; la recompra y la recarga se comprueban en `tests/bal02-b2.test.cjs`.\n\n## Requisitos, costes y compatibilidad\n\n'+
 table(['ID','Nombre','Etapa (visita)','£','K','Dependencias','Objeto','Estado','Partidas anteriores'],rows)+
 '\n## Descripción y efecto observado\n\n'+table(['ID','Descripción','Sonda: antes → después'],detail));
console.log({operative,pending,news});
