'use strict';
const {run}=require('./mec09b-progression.cjs');
const [name='serie']=process.argv.slice(2);
const [maxSteps,stepMinutes,searches]=({serie:[660,30,12],casual:[60,1440,12],regular:[240,360,12],intensivo:[480,180,12]})[name];
let maxWaiting=0;
const {log,h}=run({seed:31,maxSteps,stepMinutes,searches,reservePublication:true,m3:true,onStep:(step,s,g,x,ms)=>{
 if(step%25===0)console.error(name,step,s.prestige,s.money,s.knowledge);
 maxWaiting=Math.max(maxWaiting,s.bal02.orders.waiting.length);
 for(const r of g.REGIONS)if(s.regionsVisited[r.id])ms('visita-'+r.continent);
}});
const s=h.g.state;
const report={name,seed:31,stepMinutes,searches,maxSteps,maxWaiting,final:log.final,actions:log.actions,
 milestones:log.milestones.filter(m=>/^(primera-monografia|primera-expedicion$|mapa-|visita-|region-|investigacion-|rango-)/.test(m.id)),
 locked:h.g.RESEARCH_NODES.filter(n=>!s.purchases[n.id]&&!h.g.canBuy(n)).map(n=>n.id)};
require('fs').writeFileSync('docs/bal02/B4-'+name+'.json',JSON.stringify(report,null,1)+'\n');
