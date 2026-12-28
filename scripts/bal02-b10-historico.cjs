'use strict';
// Ejecutar desde B10, sobre un worktree limpio anterior a BAL-02.
const {execFileSync,spawnSync}=require('node:child_process');
const rows=require('../docs/bal02/B10-deuda.json');
const cwd=process.argv[2];
const git=(...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim();
if(!cwd||git('rev-parse','HEAD')!=='6af842b49f48068e3062a571d40c354d87a2e24f'||git('status','--porcelain'))
 throw Error('Se necesita un worktree limpio de 6af842b4');
const pattern=rows.map(r=>RegExp.escape(r.original)).join('|');
const result=spawnSync(process.execPath,['--test','--test-reporter=tap','--test-concurrency=1','--test-name-pattern=^(?:'+pattern+')$',...new Set(rows.map(r=>r.archivo))],{cwd,encoding:'utf8',maxBuffer:64*1024*1024});
process.stdout.write(result.stdout);
process.stderr.write(result.stderr);
if(result.status!==0||!/^# pass 91$/m.test(result.stdout))process.exitCode=1;
