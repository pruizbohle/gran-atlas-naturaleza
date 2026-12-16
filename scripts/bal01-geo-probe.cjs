'use strict';
const fs=require('node:fs');

function makeProbe(transform=source=>source){
 const counters={};
 let phase='active';
 const activeWindows=[];
 const app=transform(fs.readFileSync('www/js/app.js','utf8')).replace(/\n\}\)\(\);\s*$/, `
const auditedEncounter=encounter;
encounter=function(...args){
 const source=args[0]||'manual', context=args[3], sequence=state.encounterSequence||0;
 const knowledge=state.knowledge;
 const result=auditedEncounter.apply(this,args);
 const success=(state.encounterSequence||0)!==sequence;
 const entries=success?(context?.deferPresentation?context.latest?.entries:state.lastEncounter?.entries)||[]:[];
 window.geoEncounter(source,entries,state.knowledge-knowledge,knowledgeBonus(),state.helpers,args[1]??Date.now());
 return result;
};
})();
`);
 return {
  app,
  attach(window){
   window.geoEncounter=(source,entries,knowledge,bonus,helpers,at)=>{
    const clockPhase=activeWindows.some(([start,end])=>at>=start&&at<end)?'active':'offline';
    for(const key of source==='auto'?[source,'auto_'+clockPhase,'auto_processed_'+phase]:[source]){
    const row=counters[key]??={attempts:0,encounters:0,multiSpecies:0,sightings:0,knowledge:0,
     helpersMax:0,knowledgeMultiplierMax:0};
    row.attempts++;
    row.encounters+=Number(entries.length>0);
    row.multiSpecies+=Number(entries.length>1);
    for(const entry of entries)row.sightings+=entry.amount;
    row.knowledge+=knowledge;
    row.helpersMax=Math.max(row.helpersMax,helpers||0);
    row.knowledgeMultiplierMax=Math.max(row.knowledgeMultiplierMax,bonus);
    }
   };
  },
  addSession:(start,end)=>{activeWindows.push([start,end]);},
  setPhase:value=>{phase=value;},
  read:()=>JSON.parse(JSON.stringify(counters))
 };
}
module.exports={makeProbe};
