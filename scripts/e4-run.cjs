'use strict';
const fs=require('fs'),assert=require('assert/strict'),{engine}=require('./e4-engine.cjs');
const [id,seed,days,profile='regular']=process.argv.slice(2);
const tree=require('child_process').execSync('git rev-parse HEAD:www').toString().trim();
assert.equal(tree,'bb48083b9eab24f946936ee74f481cff6979b026');
const d='docs/bal01e4/runs/';
fs.mkdirSync(d,{recursive:true});
const file=d+[id,profile,seed].join('-')+'.json';
let src=fs.readFileSync(require.resolve('./bal01-sessions.cjs'),'utf8').split('if(require.main')[0];
function edit(from,to){
 assert.equal(src.split(from).length,2,from);
 src=src.replace(from,()=>to);
}
edit('1,3,7,14,30','1,3,7,10,14,30');
edit('const snapshot=()=>({',`const marks={}, mark=(key,value)=>{if(value)marks[key]??=session.day};
 function track(){
  for(const m of g.CARTOGRAPHY3400){
   const n=s.inventory[m.piece]||0;
   mark(m.piece,n);mark(m.piece+'10',n>=10);mark(m.map,s.craftedItems[m.map]);mark(m.research,s.purchases[m.research]);
  }
  for(const r of g.REGIONS){
   const c=h.window.e4?.continent(r)||r.continent;
   mark('unlock_'+c,s.regionUnlocked[r.id]);mark('visit_'+c,s.regionsVisited[r.id]);
  }
  mark('P10',s.prestige>=10);mark('quadrant',s.craftedItems.oceanic_quadrant);
  mark('shipyard',s.purchases.astillero);
 }
 const snapshot=()=>({marks:{...marks},helpers:s.helpers,inventory:{...s.inventory},purchases:{...s.purchases},stage:h.window.e4Stage?.(),`);
edit('sessions.push(session);','track();sessions.push(session);');
edit("const priority=['capacitacion_1','astillero','novato','rutas_1','rutas_2','asia_1','africa_1','nuevo_mundo_1','norteamerica_1'];",`const priority=['capacitacion_1','astillero','novato','metodo_1','rutas_1','rutas_2','metodo_2','asia_1','africa_1','nuevo_mundo_1','norteamerica_1','sudamerica_1','oceania_1','polos_1','mares_superficiales_1','exploracion_profunda_1','exploracion_abisal_1'];`);
edit("const id=priority.find(key=>!s.purchases[key]);","const id=priority.find(key=>!s.purchases[key]&&g.RESEARCH_NODES.some(n=>n.id===key&&g.canBuy(n)));");
edit("return spend('decision',()=>!!g.buyNode(node.id),'research:'+node.id);","return spend('decision',()=>{g.buyNode(node.id);return !!s.purchases[node.id]},'research:'+node.id);");
edit("'north_america_map'].find","'north_america_map','south_america_map','oceania_map','polar_map','world_map','brass_compass','field_telescope','scholar_hat','polar_coat','sounding_kit'].find");
edit("const order=territorial?[buyGate,rank,explore,chart,notebook]:[rank,explore,chart,notebook,buyGate];",`const reserve=g.RESEARCH_NODES.find(n=>isTerritorial(n)&&!s.purchases[n.id]&&s.inventory[n.reqItem]);
   const save=reserve&&s.money<reserve.money+100;
   const order=territorial?[buyGate,rank,explore,chart,notebook]:save?[rank,explore,chart]:
   [rank,chart,explore,buyGate,notebook,upgrade,research];`);
edit("ready.find(v=>v.id==='north')",`ready.find(v=>v.id===(!marks.visit_Asia?'north':!marks['visit_África']?'carpathians':!marks['visit_Oceanía']?'atlantic_survey':'alps'))`);
edit('const result=operation();','const result=operation();if(key!=="search")track();');
const out={};
const model=require('./e4-cache.cjs')(id);
new Function('require','module',src)(require,out);
const run=out.exports.run(profile,+seed,+days,shot=>{
 const data={id,seed:+seed,profile,days:shot.days,snapshots:shot.snapshots,expenses:shot.expenses,actions:shot.actions};
 fs.writeFileSync(file+'.tmp',JSON.stringify(data));fs.renameSync(file+'.tmp',file);
 console.log(id,seed,shot.days,shot.final.prestige,shot.final.maps.asia_map_piece,shot.final.marks.visit_Asia);
},{...model,audit:true,policy:'objetivos_prioridad'});
const data=JSON.parse(fs.readFileSync(file));
data.sessions=run.sessions.map((s,i)=>[s.day,s.gapSeconds,run.trace.filter(t=>t.session===i+1&&t.success).map(t=>t.key)]);
data.blockers=run.trace.filter(t=>t.key==='objective_blocked');
fs.writeFileSync(file,JSON.stringify(data)+'\n');
