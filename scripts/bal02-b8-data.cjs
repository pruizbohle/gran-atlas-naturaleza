'use strict';
// BAL-02 B8 · Genera www/js/bal02-museum-data.js desde el bloque 7 de E.10 (commit bb658853). No inventa valores.
// Uso: node scripts/bal02-b8-data.cjs [--check]
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const ref=p=>JSON.parse(execFileSync('git',['show','bb658853:'+p],{maxBuffer:64e6}));
const rows=ref('docs/bal01e10/parametros.json').filter(r=>r.bloque===7);
const v=id=>{const r=rows.find(x=>x.id===id);assert(r,'Falta el parámetro E.10 '+id);return r.recomendado;};
assert.equal(rows.length,98);
const d7=ref('docs/bal01e9/d7.json'),caps=v('topes_pp'),mod=v('Moderación'),k=v('k_descubrimiento_por_rareza');
const montajes=v('montajes'),ids=montajes.map(m=>m.id);assert.equal(ids.length,30);
const factors=v('factores');
const factor=m=>factors.tamano[m.tamano]*factors.dificultad[m.dificultad]*factors.rareza[m.rareza];
// Los seis temas y su criterio son los de scripts/e9-paleo.cjs.
const rules=[/terópodo|dromeosáurido/,/ceratopsio|tireóforo|ornitópodo|saurópodo/,/^pterosaurio$/,/^reptil marino$/,/^(?!pterosaurio|reptil marino)/,/terópodo|dromeosáurido|reptil marino/];
assert.equal(d7.salas.length,6);
const data={
 fuente:'BAL-01E.10 bloque 7 (bb658853); especificación BAL-01E.9, variante moderada',
 topes:{desarrollo:caps.bdm,series:caps.series,replicas:caps.replicas,salas:caps.salas,maestria:caps.maestria,reconocimiento:caps.reconocimiento,temporal:caps.temporal,especial:1.2,bloque:caps.bloque_d7,historico:caps.historico,alerta:12},
 puntos:['I','II','III','IV','V'].map(g=>v('puntos_desarrollo')[g]),unidad:v('unidad_pp'),
 montajes:Object.fromEntries(montajes.map(m=>[m.id,{factor:factor(m),grupo:m.grupo}])),
 series:v('series').map(s=>({serie:s.serie,miembros:s.miembros.map(x=>x+'_mount'),III:s.bono_III,V:s.bono_V})),
 replicas:Object.fromEntries(ids.map(id=>[id,[v('replica/'+id+'/1').pp,v('replica/'+id+'/2').pp]])),
 salas:d7.salas.map((name,i)=>({name,ids:ids.filter(id=>rules[i].test(montajes.find(m=>m.id===id).grupo))})),
 colecciones:Object.fromEntries(v('colecciones').map(c=>[c.coleccion,{gabinete:c.gabinete,sello:c.k_sello}])),
 familias:v('familias'),kRareza:k,
 escala:mod.scale,donacion:mod.donation,maestria:{alas:mod.mastery,coste:mod.cost,pp:mod.pp},
 gabinete:{limites:mod.caps,tema:mod.theme,temaTope:.12,dias:mod.days},
 recompensas:{mitad:.25,familia:.25,donacion:.25,foto:1.15,indicios:[[5,50],[10,100],[20,200]]},
 // Actividades X1–X7 (E.9 y scripts/e9-paleo.cjs).
 actividades:{sala:{huellas:8,garras:3,pp:.15},estudio:{huellas:6,garras:3,k:150,factor:.8,suelo:40},
  preparacion:{huellas:5,garras:5,maximo:6,horas:4,microscopio:.8},monografia:{huellas:10,garras:4,k:200,libras:120,prestigio:1,maximo:5},
  especial:{huellas:12,garras:6,horas:12,linterna:13,espera:24},canje:{huellas:8,garras:4,rareza:1,coleccion:'Fósiles menores'}},
 extensiones:{astrolabio:.03,bobina:.04,automata:.1,maquina:.1},
 // Series poblacionales (E.5B; la evidencia reduce hasta 20 observaciones según E.6).
 poblacion:{base:100,conInvestigacion:60,evidencia:20,premio:'parchment_scrap'}
};
assert.equal(data.series.length,10);assert.equal(Object.keys(data.colecciones).length,32);assert.equal(Object.keys(data.familias).length,11);
const out='/* Generado por scripts/bal02-b8-data.cjs. No editar a mano. */\n(function(root){root.AtlasB8Data='+JSON.stringify(data)+';})(typeof globalThis!=="undefined"?globalThis:this);\n';
const file='www/js/bal02-museum-data.js';
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(file,'utf8'),out,'Datos B8 desactualizados');
else fs.writeFileSync(file,out);
console.log('Datos B8: 98 filas del bloque 7 verificadas.');
