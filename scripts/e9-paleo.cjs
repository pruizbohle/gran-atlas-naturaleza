'use strict';
const d=require('../docs/bal01e9/d7.json'),{ids,motor}=require('./e7-levels.cjs');
const save=(name,data)=>require('fs').writeFileSync('docs/bal01e9/'+name+'.json',JSON.stringify(data,null,1)+'\n');
const H=3600000,T=d.topes_pp;
const grades=['','I','II','III','IV','V'];
const factor=r=>d.factores.tamano[r.tamano]*d.factores.dificultad[r.dificultad]*d.factores.rareza[r.rareza];
const byId=Object.fromEntries(d.montajes.map(x=>[x.id,x]));
const recipes=d.replicas.flatMap(r=>[1,2].map(n=>({
 id:r.id,n,level:n===1?3:5,stage:n===1?4:5,
 tracks:Math.ceil(.55*r['r'+n+'_huellas']),claws:Math.ceil(.5*r['r'+n+'_garras']),
 teeth:0,money:r['r'+n+'_libras'],pp:r['r'+n+'_bono']
})));
const rooms=d.salas.map((name,i)=>({name,ids:ids.filter(id=>{
 const group=byId[id].grupo;
 return [/terópodo|dromeosáurido/,/ceratopsio|tireóforo|ornitópodo|saurópodo/,/^pterosaurio$/, /^reptil marino$/, /^(?!pterosaurio|reptil marino)/,/terópodo|dromeosáurido|reptil marino/][i].test(group);
})}));
function breakdown(lv,p={},visible=()=>true){
 const sets=motor.sets.filter(x=>x.requires.every(id=>lv[id]>=1));
 const historical=sets.reduce((a,r)=>a+100*r.bonus,0);
 const development=Math.min(T.bdm,d.montajes.reduce((v,r)=>v+factor(r)*(d.puntos_desarrollo[grades[lv[r.id]]]||0)*d.unidad_pp,0));
 const series=Math.min(T.series,d.series.reduce((v,r)=>{
  const min=Math.min(...r.miembros.map(x=>lv[x+'_mount']||0));
  return v+(min>=5?r.bono_V:min>=3?r.bono_III:0);
 },0));
 const replicas=Math.min(T.replicas,recipes.reduce((v,r)=>v+(p.replicas?.[r.id]>=r.n&&lv[r.id]>=r.level?r.pp:0),0));
 const halls=Math.min(T.salas,.15*rooms.filter((r,i)=>p.rooms?.[i]&&r.ids.some(id=>lv[id]&&visible(id))).length);
 return {historical,development,series,replicas,halls};
}
function activities(h,api){
 const {g}=h,s=g.state,p=api.p,inv=s.inventory,stage=h.window.e4Stage;
 const active=(id,place='museo')=>api.artifact(id,place);
 const visible=id=>s.museum.displays['collection:'+id]!==false;
 function spend(tracks,claws,cash=0){
  if((inv.fossil_track||0)<tracks||(inv.fossil_claw||0)<claws||s.money<cash)return false;
  inv.fossil_track=(inv.fossil_track||0)-tracks;inv.fossil_claw=(inv.fossil_claw||0)-claws;s.money-=cash;return true;
 }
 function act(action,key){
  const now=h.now,lv=api.levels(),n=Object.keys(lv).length;
  if(!api.enabled||now!==s.lastTick||now<p.clock)return false;
  if(action==='X8')return !!h.window.e9Curate(key);
  if(stage()<4||!n)return false;
  switch(action){
   case 'X1':{
    const r=recipes.find(r=>r.id===key&&r.n===(p.replicas[key]||0)+1);
    if(!r||!(lv[key]>=r.level)||stage()<r.stage)return false;
    const cost=active('maquina_electrostatica')?Math.ceil(r.money*.9):r.money;
    if(!spend(r.tracks,r.claws,cost))return false;
    p.replicas[key]=r.n;break;
   }
   case 'X2':
    if(!Number.isInteger(key)||!rooms[key]||p.rooms[key]||!rooms[key].ids.some(id=>lv[id]&&visible(id))||!spend(8,3))return false;
    p.rooms[key]=true;break;
   case 'X3':
    if(!d.series.some(r=>r.serie===key&&r.miembros.filter(i=>lv[i+'_mount']).length>=2)||!spend(6,3))return false;
    s.knowledge+=Math.max(40,Math.round(150*.8**p.studies++));break;
   case 'X4':
    if(now<p.prepareAt||p.prepared>=6||!spend(5,5))return false;
    p.prepared++;p.prepareAt=now+4*H*(active('microscopio_compuesto','taller')?.8:1);break;
   case 'X5':
    if(!(lv[key]>=3)||p.books[key]||!p.prepared||Object.keys(p.books).length>=5||!spend(10,4))return false;
    p.prepared--;p.books[key]=true;s.prestige++;s.knowledge+=200;s.money+=120;break;
   case 'X6':
    if(now<p.showAt||!(lv[key]>=3)||!visible(key)||!spend(12,6))return false;
    p.showStart=now;p.showEnd=now+(active('linterna_magica')?13:12)*H;p.showAt=now+24*H;break;
   case 'X7':{
    const period=Math.floor(now/h.x.AtlasMEC03.MARKET.renewMs);
    const valid=api.catalog.items.get(key);
    if(!(s.camp.levels.caravan>=2)||p.exchange>=period||valid?.collection!=='Fósiles menores'||!(valid.rarity<=1)||!spend(8,4))return false;
    if(!h.x.AtlasMEC03Actions.grant(key,1,'comercio','comercio',period)){inv.fossil_track+=8;inv.fossil_claw+=4;return false}
    p.exchange=period;break;
   }
   default:return false;
  }
  p.clock=now;api.sync();return true;
 }
 return {act,visible};
}
module.exports={d,T,H,save,grades,recipes,rooms,breakdown,activities};
if(require.main===module){
 const assert=require('assert/strict'),{game}=require('./e8-effects.cjs'),h=game(29),c=h.g.AtlasBeta560Actions.catalog;
 assert.deepEqual(d.montajes.map(x=>x.id).sort(),ids.slice().sort());
 assert.deepEqual(d.artefactos.map(x=>x.id).sort(),Object.keys(h.x.AtlasMEC06.ARTIFACTS).sort());
 const pieces=[];
 for(const x of d.colecciones){
  const row=c.collections.get(x.coleccion),counts=[0,0,0,0];
  assert.equal(row.cabinet,x.gabinete);assert.equal(row.ids.length,x.piezas);
  for(const id of row.ids){
   const t=c.items.get(id);assert(t.collectible&&t.collection===x.coleccion&&t.cabinet===x.gabinete);
   counts[t.rarity]++;pieces.push({id,name:t.name,collection:t.collection,cabinet:t.cabinet,rarity:t.rarity,K:d.k_descubrimiento_por_rareza[t.rarity]});
  }
  assert.deepEqual(counts,x.rareza);
 }
 assert.equal(c.cabinets.length,5);assert.equal(c.collections.size,32);
 assert.equal(new Set(pieces.map(x=>x.id)).size,431);
 assert.equal([...c.items.values()].filter(x=>x.collectible).length,431);
 assert.deepEqual(Object.values(d.familias).flat().sort(),[...c.collections.keys()].sort());
 const steps=d.montajes.flatMap(x=>grades.slice(1).map((grade,i)=>({id:x.id,grade,level:i+1,factor:factor(x),pp:d.unidad_pp*factor(x)*d.puntos_desarrollo[grade]})));
 assert.equal(steps.length,150);assert.equal(recipes.length,60);
 save('piezas',pieces);save('replicas',recipes);save('salas',rooms);save('hitos',steps);
 console.log(breakdown(Object.fromEntries(ids.map(i=>[i,5]))));
}
