'use strict';
// BAL-02 B6.15/B6.16 · Demanda de materiales y desarrollo paleontológico con partidas SINTÉTICAS.
// Sintético: Norteamérica y Sudamérica ya visitadas, investigaciones paleontológicas compradas, Excavaciones
// nivel III y fondos ilimitados (el gasto se mide, no limita). Las excavaciones, probabilidades, recetas,
// niveles, réplicas e hitos son los del motor. No estima el tiempo de llegada a Norteamérica ni representa a
// un jugador real. Uso: node scripts/bal02-b6-desarrollo.cjs
const fs=require('node:fs');
const {make}=require('../tests/helpers/mec01-game.cjs');
const visitAll=require('../tests/helpers/bal02-visit.cjs');
const rng=seed=>{let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};};
const NOW=Date.UTC(2027,2,1,0);
const RAW=['fossil_fragment','fossil_tooth','fossil_track','fossil_claw','fossil_skull'];
const POLICIES={moderada:[8,14,21],intensiva:[7,8.5,10,11.5,13,14.5,16,17.5,19,20.5,22,23]};
const NODES=['paleontologia_1','paleontologia_2','paleontologia_3','excavaciones_1','preparacion_fosiles_1','n_montaje_na','n_paleo_cons'];
function setup(seed){
 const h=make({full:true,headless:true,rng:rng(seed),now:NOW});visitAll(h);
 const g=h.g,s=g.state,x=h.window.__mec01;s.money=s.knowledge=1e9;
 for(const r of g.REGIONS)s.regionUnlocked[r.id]=true;
 for(let pass=0;pass<8;pass++)for(const id of NODES)if(!s.purchases[id])g.buyNode(id);
 for(const id of NODES)if(!s.purchases[id])s.purchases[id]=true;
 for(const d of x.MUSEUM_DIG_SITES)if(d.reqResearch)s.purchases[d.reqResearch]=true;
 s.upgrades.excavationTier=1;s.upgrades.specimenPrep=1;
 s.camp.levels.excavations=3;s.inventory.river_pebble=1000; // piedras de río: material de campo, se da por disponible (Hueso duro)
 x.syncPrestigeB1();
 return {h,g,s,x};
}
const recipeMap=x=>Object.fromEntries(x.MUSEUM_FOSSIL_RECIPES.filter(r=>!r.unique).map(r=>[r.id,r.requires]));
// Expande una demanda de componentes a materiales brutos, descontando existencias.
function expand(x,demand,stock){
 const recipes=recipeMap(x),raw={},have={...stock};
 const add=(k,n)=>{
  const use=Math.min(n,have[k]||0);have[k]=(have[k]||0)-use;n-=use;if(!n)return;
  if(recipes[k])for(const [m,q] of Object.entries(recipes[k]))add(m,q*n);else raw[k]=(raw[k]||0)+n;
 };
 for(const [k,n] of Object.entries(demand))add(k,n);
 return raw;
}
const plus=(a,b)=>{for(const [k,n] of Object.entries(b))a[k]=(a[k]||0)+n;return a;};
function materials(){
 const {x}=setup(1),ids=Object.keys(x.PALEO_DEV_B6.levels),byLevel={},replicas={},components={};
 for(let level=1;level<=5;level++){
  const total={};for(const id of ids)plus(total,x.sampleTargetB6(id,level));
  byLevel[level]={componentes:total,brutos:expand(x,total,{})};
 }
 for(let n=0;n<2;n++){
  const rows=ids.map(id=>x.PALEO_DEV_B6.replicas[id][n]);
  replicas['R'+(n+1)]={fossil_track:rows.reduce((t,r)=>t+r[0],0),fossil_claw:rows.reduce((t,r)=>t+r[1],0),libras:rows.reduce((t,r)=>t+r[2],0)};
 }
 for(const k of x.PALEO_DEV_B6.keys){
  const users=ids.filter(id=>x.sampleTargetB6(id,5)[k]);
  components[k]={montajes:users.length,nivelI:byLevel[1].componentes[k]||0,nivelV:byLevel[5].componentes[k]||0,fuentes:x.inventorySources3400(k)};
 }
 const sites=Object.fromEntries(x.MUSEUM_DIG_SITES.map(d=>{const p=x.PALEO_SITES_B6[d.id];return [d.id,{nombre:d.name,continente:d.continent,pieza:p.item,probabilidadPieza:p.part}];}));
 return {nota:'Totales de las 30 muestras. Los niveles son acumulados (V incluye I–IV).',porNivel:byLevel,replicas,componentes:components,yacimientos:sites};
}
function simulate(policy,seed,maxDays=420){
 const {h,g,s,x}=setup(seed),ids=Object.keys(x.PALEO_DEV_B6.levels),focus='velociraptor_mount';
 const comps=Object.keys(recipeMap(x)),marks={},got={},installed={},digs={};
 const spent={libras:0,conocimiento:0,librasReplicas:0};
 const count=level=>ids.filter(id=>x.sampleLevelB6(id)>=level).length;
 const demand=()=>{
  const d={};const missing=ids.filter(id=>!x.sampleLevelB6(id));
  for(const id of missing)plus(d,x.sampleTargetB6(id,1));
  if(x.sampleLevelB6(focus)&&x.sampleLevelB6(focus)<5)plus(d,x.sampleQuoteB6(focus).need);
  if(!missing.length)for(const id of ids){const q=x.sampleQuoteB6(id);if(q.next&&id!==focus)plus(d,q.need);}
  return d;
 };
 const build=()=>{
  for(let again=true;again;){
   again=false;
   const order=[focus,...ids.filter(id=>id!==focus).sort((a,b)=>x.sampleLevelB6(a)-x.sampleLevelB6(b))];
   for(const id of order){
    const level=x.sampleLevelB6(id);
    if(level&&id!==focus&&count(1)<ids.length)continue;
    const need=level?x.sampleQuoteB6(id).need:x.sampleTargetB6(id,1);
    if(level>=5)continue;
    for(const [k,n] of Object.entries(need)){
     if(!comps.includes(k))continue;
     const short=n-(s.inventory[k]||0);
     if(short>0){const r=recipeMap(x)[k];const q=Math.min(short,...Object.entries(r).map(([m,c])=>Math.floor((s.inventory[m]||0)/c)));if(q>0)x.craftMuseumFossil(k,q);}
    }
    if(level?x.upgradeSampleB6(id,level+1):x.craftMuseumFossil(id)){plus(installed,need);again=true;}
   }
   for(const id of ids){const q=x.replicaQuoteB6(id);if(q.ready){const m=s.money;if(x.makeReplicaB6(id,q.n)){spent.librasReplicas+=m-s.money;plus(installed,{fossil_track:q.tracks,fossil_claw:q.claws});again=true;marks.primeraReplica??=day;}}}
  }
 };
 const average={fossil_fragment:4,fossil_tooth:.5,fossil_track:.45,fossil_claw:.15,fossil_skull:.02};
 const choose=()=>{
  const d=demand(),raw=expand(x,d,s.inventory),reps=ids.reduce((t,id)=>{const q=x.replicaQuoteB6(id);if(!q.n)return t;if(x.sampleLevelB6(id)>=q.level){t.fossil_track+=q.tracks;t.fossil_claw+=q.claws;}return t;},{fossil_track:0,fossil_claw:0});
  for(const k of ['fossil_track','fossil_claw'])raw[k]=(raw[k]||0)+Math.max(0,reps[k]-(s.inventory[k]||0));
  let best=null;
  for(const site of x.MUSEUM_DIG_SITES)for(const o of Object.keys(x.PALEO_ORIENT_B6)){
   if(!x.canStartExcavation(site.id,{orientation:o}))continue;
   const q=x.excavationQuoteB6(site.id,o),odds=q.odds;
   const e={fossil_fragment:((odds.fragments[0]+odds.fragments[1])/2+odds.plus)*odds.frag,fossil_tooth:odds.tooth,fossil_track:odds.track,fossil_claw:odds.claw,fossil_skull:odds.skull};
   if(odds.part&&d[odds.item])for(const [m,n] of Object.entries(expand(x,{[odds.item]:1},{})))e[m]=(e[m]||0)+n*odds.part;
   let score=0;for(const k of RAW)score+=((raw[k]||0)/average[k])*(Math.min(e[k]||0,raw[k]||0)/average[k]);
   score/=Math.max(1,q.seconds/600);
   if(!best||score>best.score)best={site:site.id,o,score};
  }
  return best;
 };
 let day=0,prev={...s.inventory};
 const hours=POLICIES[policy];
 for(let i=0;i<maxDays*hours.length;i++){
  day=Math.floor(i/hours.length)+1;h.now=NOW+(day-1)*864e5+hours[i%hours.length]*36e5;
  g.tick();
  for(const k of [...RAW,...comps]){const n=(s.inventory[k]||0)-(prev[k]||0);if(n>0)got[k]=(got[k]||0)+n;}
  build();
  if(s.museum.excavationsCompleted)marks.primeraExcavacion??=day;
  for(const [key,level,n] of [['primeraReconstruccion',1,1],['primerNivelII',2,1],['primerNivelIII',3,1],['primerNivelIV',4,1],['primerNivelV',5,1],['diezNivelI',1,10],['treintaNivelI',1,30],['diezNivelIII',3,10],['treintaNivelV',5,30]])if(count(level)>=n)marks[key]??=day;
  if(count(5)===30&&ids.every(id=>x.replicaCountB6(id)===2)){marks.todasReplicas??=day;break;}
  for(let k=0;k<12;k++){
   const c=choose();if(!c)break;
   const m=s.money,kn=s.knowledge;if(!g.startExcavation(c.site,h.now,{orientation:c.o}))break;
   spent.libras+=m-s.money;spent.conocimiento+=kn-s.knowledge;digs[c.site+'/'+c.o]=(digs[c.site+'/'+c.o]||0)+1;
  }
  prev={...s.inventory};
 }
 const stock=Object.fromEntries([...RAW,...comps].map(k=>[k,s.inventory[k]||0]).filter(([,n])=>n));
 return {politica:policy,semilla:seed,diasSimulados:day,hitos:marks,excavaciones:s.museum.excavationsCompleted,gasto:spent,obtenido:got,instalado:installed,excedente:stock,
  porExcavacion:Object.fromEntries(Object.entries(digs).sort((a,b)=>b[1]-a[1]).slice(0,8)),prestigioHitos:Object.keys(s.bal02.paid).filter(k=>k.startsWith('paleo:')).length};
}
module.exports={materials,simulate,setup};
if(require.main===module){
 const out='docs/bal02/';
 fs.writeFileSync(out+'B6-materiales.json',JSON.stringify(materials(),null,1)+'\n');
 const runs=[];
 for(const policy of Object.keys(POLICIES))for(const seed of [31,47,59]){const t=Date.now(),r=simulate(policy,seed);runs.push(r);console.error(policy,seed,((Date.now()-t)/1000).toFixed(0)+'s',r.diasSimulados,JSON.stringify(r.hitos));fs.writeFileSync(out+'B6-desarrollo.json',JSON.stringify({tipo:'sintético; días contados desde el acceso a Norteamérica',politicas:POLICIES,ejecuciones:runs},null,1)+'\n');}
}
