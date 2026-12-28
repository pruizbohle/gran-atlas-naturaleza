'use strict';
// B8 §22: recorrido acotado cp7 frente a B8 (controlador MEC-09B, misma semilla, política y sesiones).
// Uso: node scripts/bal02-b8-progresion.cjs <árbol> <perfil> <semilla>   (imprime una línea JSON)
const path=require('node:path');
const [root,name='serie',seed='31']=process.argv.slice(2);process.chdir(root);
const {run}=require(path.resolve('scripts/mec09b-progression.cjs'));
const [maxSteps,stepMinutes,searches]=({serie:[700,30,12],casual:[60,1440,12],regular:[240,360,12],intensivo:[480,180,12]})[name];
const {log,h}=run({seed:+seed,maxSteps,stepMinutes,searches,reservePublication:true,m3:true,onStep:(step,s,g,x,ms)=>{for(const r of g.REGIONS)if(s.regionsVisited[r.id])ms('visita-'+r.continent);}});
const s=h.g.state,dias=Object.fromEntries(log.milestones.filter(m=>/^(primera-expedicion$|primera-monografia$|mapa-asia_map$|region-Asia$|visita-|rango-4$)/.test(m.id)).map(m=>[m.id,m.day]));
console.log(JSON.stringify({arbol:root.includes('cp7')?'cp7':'B8',perfil:name,semilla:+seed,pasos:maxSteps,dias,
 final:{day:log.final.day,money:log.final.money,knowledge:log.final.knowledge,prestige:log.final.prestige,discovered:log.final.discovered,published:log.final.published,purchases:Object.keys(s.purchases).length},
 museo:{primerHallazgo:Object.keys(s.bal02?.museo?.pagados||{}).length}}));
