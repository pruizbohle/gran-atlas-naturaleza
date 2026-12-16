// Serialización experimental. No inicia, resuelve ni cobra actividades.
const assert=require('node:assert/strict');
function record({job,mode=null,requires=null,facility=null,slot=0,limit=1,quantity=null,rarity=null,specialty=null,postedAt=null,reportedAt=null,receipt=null,passiveHours=8}){
 const {id,startedAt,endAt}=job;
 assert(id!=null&&Number.isFinite(startedAt)&&Number.isFinite(endAt)&&endAt>=startedAt);
 assert(Number.isInteger(slot)&&slot>=0&&Number.isInteger(limit)&&slot<limit);
 assert(postedAt===null||postedAt>=endAt&&receipt!=null);
 assert(reportedAt===null||postedAt!==null&&reportedAt>=postedAt);
 assert(passiveHours===8);
 return {id,mode,requires,startedAt,endAt,duration:endAt-startedAt,facility,slot,limit,quantity,rarity,specialty,postedAt,reportedAt,receipt,passiveHours};
}
module.exports={record};
if(require.main===module){
 const job={id:'series/1',startedAt:0,endAt:43200000};
 assert.equal(record({job}).duration,43200000);
 assert.throws(()=>record({job,slot:1}));
 assert.throws(()=>record({job,reportedAt:43200001}));
 assert.throws(()=>record({job,postedAt:43200001}));
}
