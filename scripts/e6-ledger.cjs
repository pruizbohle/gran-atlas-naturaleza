'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const copy=x=>JSON.parse(JSON.stringify(x));
function ledger(){return {seq:0,clock:0,anomalies:0,records:{},pending:[],running:[]}}
function record(l,job){
 const id=job.id||'e6/'+(++l.seq);
 if(Object.hasOwn(l.records,id))throw Error('Identificador duplicado');
 const row=copy({...job,id,phase:'programada',report:null,transitions:[['programada',job.at]]});
 l.records[id]=row;return row;
}
function move(row,phase,at){
 const next={programada:['ejecución','cancelada'],ejecución:['finalizada','cancelada'],finalizada:['liquidada']};
 assert(next[row.phase]?.includes(phase),row.id+' '+row.phase+' → '+phase);
 row.phase=phase;row.transitions.push([phase,at]);
}
function start(l,row,at){
 assert(at>=row.at&&row.duration>0);
 move(row,'ejecución',at);row.start=at;row.end=at+row.duration;row.reserved=false;l.running.push(row.id);
}
function finish(l,row,now,credit){
 if(row.phase!=='ejecución'||row.end>now)return false;
 move(row,'finalizada',row.end);
 row.receipt=copy(credit(row));
 move(row,'liquidada',row.end);
 row.report='pendiente';row.postedAt=now;
 l.running=l.running.filter(i=>i!==row.id);
 return true;
}
function report(l,history=false){
 const byFacility={},highlights=[],active=[],pending=[];
 for(const r of Object.values(l.records)){
  if(r.phase==='ejecución')active.push(r.id);
  if(r.phase==='programada')pending.push(r.id);
  if(!r.receipt||(!history&&r.report!=='pendiente'))continue;
  (byFacility[r.facility]??=[]).push({id:r.id,mode:r.mode,target:r.target,at:r.end,...r.receipt});
  for(const item of r.receipt.special||[])if(highlights.length<3)highlights.push({id:r.id,item});
 }
 return copy({byFacility,highlights,active,pending});
}
function read(l,id,archive=false){
 const r=l.records[id];
 if(archive&&r?.report==='leído')r.report='archivado';
 else if(!archive&&r?.report==='pendiente')r.report='leído';
}
function clock(l,t){
 if(!Number.isSafeInteger(t)||t<l.clock){l.anomalies++;return false}
 l.clock=t;return true;
}
// One local writer per revision. Never modify the live object before commit.
function commit(path,version,update){
 const lock=path+'.lock',fd=fs.openSync(lock,'wx');
 try{
  const old=fs.existsSync(path)?JSON.parse(fs.readFileSync(path)):{version:0};
  if(version!==old.version)throw Error('Versión obsoleta');
  const data=update(old.data);
  const file=path+'.tmp',out=fs.openSync(file,'w');
  try{fs.writeFileSync(out,JSON.stringify({version:version+1,data}));fs.fsyncSync(out)}finally{fs.closeSync(out)}
  fs.renameSync(file,path);return version+1;
 }finally{fs.closeSync(fd);fs.unlinkSync(lock)}
}
function delta(s,before){
 const items={},collectibles={},special=[],maps={};
 for(const [id,n] of Object.entries(s.inventory)){
  const add=n-(before.inventory[id]||0);
  if(add<=0)continue;
  const group=id.endsWith('_map_piece')?maps:/^[A-Z]+-/.test(id)?collectibles:items;
  group[id]=add;if(group!==items||/skull|amber|claw|track/.test(id))special.push(id);
 }
 return {money:s.money-before.money,knowledge:s.knowledge-before.knowledge,items,collectibles,maps,special,evidence:{}};
}
function snapshot(s){return {money:s.money,knowledge:s.knowledge,inventory:{...s.inventory}}}
module.exports={copy,ledger,record,move,start,finish,report,read,clock,commit,delta,snapshot};
