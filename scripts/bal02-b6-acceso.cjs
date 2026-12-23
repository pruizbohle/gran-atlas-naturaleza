'use strict';
// BAL-02 B6.16 · Control acotado del acceso: mismo controlador, semilla y perfil que B5 regular C, con el código B6.
const fs=require('node:fs'),{run}=require('./mec09b-progression.cjs');
const {log}=run({profile:'regular',policy:'C',maxSteps:240,stepMinutes:360,seed:31,searches:12,m3:true,reservePublication:true,visitNew:true,informed:true,
 onStep(step,s,g,x,ms){for(const r of g.REGIONS)if(s.regionsVisited[r.id])ms('visita-'+r.continent);if(step%40===0)console.error(step,s.prestige);}});
const base=require('../docs/bal02/B5-regular-C.json');
const pick=r=>({milestones:Object.fromEntries(r.milestones.filter(m=>/^(visita|region|mapa|investigacion-)|primera-excavacion/.test(m.id)).map(m=>[m.id,m.day])),final:{day:r.final.day,prestige:r.final.prestige,money:r.final.money,knowledge:r.final.knowledge}});
fs.writeFileSync('docs/bal02/B6-acceso.json',JSON.stringify({perfil:'regular C, semilla 31, 60 días',B5:pick(base),B6:pick(log)},null,1)+'\n');
