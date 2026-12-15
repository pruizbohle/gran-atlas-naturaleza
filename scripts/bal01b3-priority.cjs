'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {run}=require('./bal01-sessions.cjs');
const save=fs.readFileSync(process.argv[2],'utf8');
const initial=JSON.parse(save);
assert.ok(initial.inventory.asia_map>=1&&initial.prestige>=10&&!initial.purchases.asia_1);
const result=run('regular',29,1,()=>{},{policy:'objetivos_prioridad',audit:true,initialSave:save});
const accreditation=result.trace.find(row=>row.key==='research:asia_1'&&row.success);
assert.ok(accreditation);
assert.ok(result.final.continents.includes('Asia'));
console.log(JSON.stringify({precondition:{prestige:initial.prestige,maps:initial.inventory.asia_map},
 accreditation,visitedAsia:result.trace.some(row=>row.key==='travel'&&row.success&&row.continent==='Asia'),
 finalContinents:result.final.continents,actions:result.actions},null,2));
