'use strict';
// Optimización de lectura limitada a la carga síncrona del arnés aislado.
// Los diccionarios de una partida nueva solo tienen identificadores del catálogo.
const fs=require('fs');
module.exports=fn=>{
 const read=fs.readFileSync;
 fs.readFileSync=function(path,...args){
  const source=read.call(this,path,...args);
  if(path!=='www/js/achievements-v3360.js'||typeof source!=='string')return source;
  return source.replace('const ids=Object.keys(ctx.species),regions=ctx.regions','const ids=[...new Set([...Object.keys(s.discovered||{}),...Object.keys(s.specialCounts||{}),...Object.keys(s.specialFound||{}),...Object.keys(s.stages||{}),...Object.keys(s.published||{}),...Object.keys(s.museum?.exhibits||{}),...legendary])].filter(k=>Object.hasOwn(ctx.species,k)),regions=ctx.regions');
 };
 try{return fn()}finally{fs.readFileSync=read}
};
