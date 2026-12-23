'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),dir='docs/bal02/';
const read=n=>JSON.parse(fs.readFileSync(dir+n+'.json'));
const round=n=>Math.round(n*100)/100,rows=[];
for(const policy of ['A','B','C'])for(const profile of ['serie','casual','regular','intensivo']){
 if(policy==='A'&&profile!=='regular'||profile==='serie'&&policy!=='B')continue;
 const id='B5-'+profile+'-'+policy;
 const b4=read('B4-'+profile),b=read(id),f=b.final;
 assert.equal(f.step,b.config.maxSteps);
 assert.equal(Math.round(b.initial.money+b.gross-b.spent),f.money);
 const day=id=>b.milestones.find(m=>m.id===id)?.day??null;
 const e=f.earned,c=b.expenses;
 const summary={id,days:f.day,sameAsB4:JSON.stringify(b4.final)===JSON.stringify(f),money:f.money,K:f.knowledge,P:f.prestige,
  changeFromB4:{money:f.money-b4.final.money,K:f.knowledge-b4.final.knowledge,P:f.prestige-b4.final.prestige},
  monograph:day('primera-monografia'),asiaMap:day('mapa-asia_map'),asiaResearch:day('investigacion-Asia'),
  unlock:{},visit:{},gross:round(b.gross),spent:round(b.spent),net:round(b.net),netByActivity:{},queue:b.peaks};
 for(const name of ['Asia','África','Norteamérica']){
  summary.unlock[name]=day('region-'+name);summary.visit[name]=day('visita-'+name);
 }
 for(const key of ['expediciones','comercio','museo'])summary.netByActivity[key]=round((e[key]||0)-c[key]);
 rows.push(summary);
}
fs.writeFileSync(dir+'B5-comparativa.json',JSON.stringify(rows,null,1)+'\n');
