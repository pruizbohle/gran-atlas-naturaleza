'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const {variant,hash}=require('./bal01e-engine.cjs');
const {run}=require('./bal01-sessions.cjs');
const [file,id='base',seedText='29',daysText='1',profile='regular']=process.argv.slice(2);
const seed=Number(seedText), days=Number(daysText);
assert.ok(file&&Number.isSafeInteger(seed)&&seed>=0&&seed<2**32&&[1,3,7,14,30].includes(days));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const tree=git('rev-parse','HEAD:www');
assert.equal(tree,git('rev-parse','f999f694:www'));
assert.equal(git('status','--porcelain','--','www'),'');
const {spec,transform,preludeTransform,configurationHash,adapterHash}=variant(id);
const metadata={id,seed,days,profile,tree,spec,configurationHash,adapterHash,
 policy:'objetivos_prioridad',controllerHash:hash(fs.readFileSync(require.resolve('./bal01-sessions.cjs')))};
const write=(path,result)=>{const temporary=path+'.partial';fs.writeFileSync(temporary,JSON.stringify({...metadata,result}));fs.renameSync(temporary,path);};
const outcome=run(profile,seed,days,shot=>write(file+'.day'+shot.days,shot),{
 policy:metadata.policy,audit:true,transform,preludeTransform
});
write(file,outcome);
