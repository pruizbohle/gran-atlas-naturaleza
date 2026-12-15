'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');

const root = path.resolve(__dirname, '..');
const [destination, budget = '24', seeds = '29,31,43'] = process.argv.slice(2);
if (!destination) throw new Error('Uso: node scripts/bal01-sample.cjs DESTINO [PASOS] [SEMILLAS]');
const out = path.resolve(destination);
const steps = Number(budget);
const seedList = seeds.split(',').map(seed => /^\d+$/.test(seed) ? Number(seed) : NaN);
if (!Number.isSafeInteger(steps) || steps < 1) throw new Error('PASOS debe ser un entero positivo.');
if (seedList.some(seed => !Number.isInteger(seed) || seed < 0 || seed > 0xffffffff)
 || new Set(seedList).size !== seedList.length) throw new Error('SEMILLAS debe contener enteros uint32 distintos.');

process.chdir(root);
const {run} = require('./mec09b-progression.cjs');
const engine = execFileSync('git', ['rev-parse', 'HEAD:www'], {encoding:'utf8'}).trim();
if (execFileSync('git', ['status','--porcelain','--untracked-files=all','--','www'], {encoding:'utf8'}).trim()) {
 throw new Error('La auditoría requiere un árbol www limpio para identificar el motor.');
}
const base = 'f999f6940f81a8542f16db43f3864d4bf54d383e';
const baseTree = execFileSync('git', ['rev-parse', base+':www'], {encoding:'utf8'}).trim();
const inputs = {full:true, searches:12, stepMinutes:30, now:Date.UTC(2027,2,1,12)};
const units = {day:'dias_virtuales', money:'libras', knowledge:'puntos', prestige:'puntos'};
const rows = [];
const policies = new Set();
for (const seed of seedList) {
 const add = (scope, step, event, metrics) => {
  for (const [metric, value] of Object.entries(metrics)) {
   if (metric === 'step' || typeof value !== 'number' || !Number.isFinite(value)) continue;
   rows.push({engine,seed,scope,step,event,metric,value,unit:units[metric] || 'conteo'});
  }
 };
 const {log} = run({...inputs,seed,maxSteps:steps,onStep(step,state,game,modules,milestone,trace) {
  add('step',step,'end_of_step',trace.snapFn());
 }});
 policies.add(log.policy);
 add('initial',0,'new_game',log.initial);
 for (const milestone of log.milestones) add('milestone',milestone.step,milestone.id,milestone);
 add('final',log.final.step,'end_of_run',log.final);
 add('action',log.final.step,'cumulative',log.actions);
}
const columns = ['engine','seed','scope','step','event','metric','value','unit'];
const quote = value => '"' + String(value).replaceAll('"','""') + '"';
const csv = [columns.join(','), ...rows.map(row => columns.map(key => typeof row[key] === 'number' ? row[key] : quote(row[key])).join(','))].join('\r\n')+'\r\n';
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'observaciones.csv'),csv);
fs.writeFileSync(path.join(out,'observaciones.json'),JSON.stringify({
 schema:1,engine,baselineCommit:engine === baseTree ? base : null,steps,seeds:seedList,...inputs,
 policy:[...policies],rows
},null,2)+'\n');
console.log(JSON.stringify({engine,seeds:seedList,steps,rows:rows.length}));
