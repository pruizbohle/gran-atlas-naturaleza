'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {run}=require('./bal01-sessions.cjs');
const [file,policy='original',seedText='29',daysText='7']=process.argv.slice(2);
const seed=Number(seedText),days=Number(daysText);
assert.ok(file&&Number.isInteger(seed)&&seed>=0&&seed<=0xffffffff&&[1,3,7,14,30].includes(days));
const tree=execFileSync('git',['rev-parse','HEAD:www'],{encoding:'utf8'}).trim();
assert.equal(tree,execFileSync('git',['rev-parse','f999f694:www'],{encoding:'utf8'}).trim());
assert.equal(execFileSync('git',['status','--porcelain','--','www'],{encoding:'utf8'}).trim(),'');
const payload=result=>JSON.stringify({tree,policy,result},null,2)+'\n';
const result=run('regular',seed,days,checkpoint=>{
 fs.writeFileSync(file+'.checkpoint-'+checkpoint.days+'.json',payload(checkpoint));
},{policy,audit:true});
fs.writeFileSync(file,payload(result));
