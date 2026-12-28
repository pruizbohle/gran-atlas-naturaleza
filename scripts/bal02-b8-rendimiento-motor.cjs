'use strict';
// B8 §23 (motor, arnés VM sin DOM real): exponer/retirar, ingresos y pintado de la sección Museo.
// Uso: node scripts/bal02-b8-rendimiento-motor.cjs <árbol cp7> [--write]
const path=require('node:path'),fs=require('node:fs');
const raw=fs.readFileSync('docs/mec09c/saves/D-final-mec09b.json','utf8'),data=JSON.parse(raw);
for(const k of Object.keys(data.inventory))data.inventory[k]=Math.max(data.inventory[k],25);
const here=process.cwd();
function medir(root){
 process.chdir(root);
 for(const k of Object.keys(require.cache))delete require.cache[k];
 const {make}=require(path.resolve('tests/helpers/mec01-game.cjs'));
 const h=make({full:true,headless:true,rng:()=>.42,store:{gran_atlas_v05:JSON.stringify(data)},now:data.lastTick});
 const M=h.window.AtlasMEC01||h.x.AtlasMEC01,A=h.window.AtlasBeta560Actions||h.x.AtlasBeta560Actions,s=h.g.state;
 const ids=[...A.catalog.collections.values()].flatMap(c=>c.ids).filter(id=>s.inventory[id]>0&&!M.withdraw(s,A.catalog,id).ok);
 const time=(n,f)=>{const t=[];for(let i=0;i<n;i++){const a=process.hrtime.bigint();f(i);t.push(Number(process.hrtime.bigint()-a)/1e6);}t.sort((x,y)=>x-y);return {mediana:+t[n>>1].toFixed(2),p95:+t[Math.floor(n*.95)].toFixed(2)};};
 let id=ids.find(x=>{const r=M.expose(s,A.catalog,x,A.cabinetSlots());if(r.ok)M.withdraw(s,A.catalog,x);return r.ok;});
 const out={
  'exponer+retirar y guardar':id?time(30,()=>{M.expose(s,A.catalog,id,A.cabinetSlots());h.g.persist();M.withdraw(s,A.catalog,id);h.g.persist();}):null,
  'actualizar beneficios (tick)':time(100,()=>{h.now+=1000;h.g.tick();}),
  'pintar Museo':time(40,()=>h.g.renderMuseum())
 };
 process.chdir(here);return out;
}
const base=path.resolve(process.argv[2]),report={unidad:'ms',cp7:medir(base),B8:medir(here)};
console.log(JSON.stringify(report));
if(process.argv.includes('--write'))fs.writeFileSync('docs/bal02/B8-rendimiento-motor.json',JSON.stringify(report,null,1)+'\n');
