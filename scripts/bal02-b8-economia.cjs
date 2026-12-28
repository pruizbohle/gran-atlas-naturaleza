'use strict';
// BAL-02 B8.17 · Escenarios SINTÉTICOS y deterministas (no son partidas). El mismo estado se evalúa en el motor
// actual y en el árbol de cp7. Uso: node scripts/bal02-b8-economia.cjs <árbol-cp7> [--write]
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.cwd(),cp7=process.argv[2];assert(cp7,'Indica el árbol de bal02-cp7');
const NOW=Date.parse('2027-05-01T12:00:00Z');
const R=x=>Math.round(x*1000)/1000;
function load(tree){process.chdir(tree);const {make}=require(path.join(tree,'tests/helpers/mec01-game.cjs'));return make;}
function build(make,dir,scn){
 process.chdir(dir);
 const h=make({full:true,headless:true,rng:()=>.999,now:NOW}),g=h.g,x=h.window.__mec01,s=g.state;
 require(path.join(root,'tests/helpers/bal02-visit.cjs'))(h);
 s.museum.wing=5;
 const species=[...new Set(g.REGIONS.flatMap(r=>r.species))];
 for(const id of species.slice(0,scn.animals))s.museum.exhibits[id]=true;
 const mounts=Object.keys(x.PALEO_DEV_B6.levels);
 for(const id of mounts.slice(0,scn.mounts)){s.museum.collections[id]=true;s.bal02.paleo.nivel[id]=scn.level;if(scn.replicas)s.bal02.paleo.replicas[id]=scn.replicas;}
 if(scn.medallion)s.equipment.necklace='museum_medallion';
 const m=s.bal02.museo;
 if(m){
  if(scn.halls)for(let i=0;i<6;i++)m.salas[i]=true;
  if(scn.mastery)for(const c of Object.keys(x.AtlasB8.data.colecciones))m.maestria[c]=3;
  if(scn.show)m.especial={montaje:mounts[0],inicio:NOW,fin:NOW+43200000,siguiente:NOW+86400000};
 }
 if(scn.recognition){for(const r of g.MUSEUM_RELICTS)s.museum.relicts[r.id]=true;for(let n=0;n<10;n++)s.legendaryFound['s'+n]=true;}
 return {h,g,x,s};
}
const SCENARIOS={
 A:{nombre:'Inicial',animals:3,mounts:0,level:1},
 B:{nombre:'Intermedio',animals:12,mounts:10,level:2},
 C:{nombre:'Avanzado',animals:25,mounts:30,level:3},
 D:{nombre:'Reconstrucciones desarrolladas',animals:25,mounts:30,level:5},
 E:{nombre:'Réplicas',animals:25,mounts:30,level:5,replicas:2},
 F:{nombre:'Series científicas (nivel III)',animals:25,mounts:30,level:3,replicas:1,halls:true},
 G:{nombre:'Todos los permanentes',animals:25,mounts:30,level:5,replicas:2,halls:true,mastery:true,recognition:true},
 H:{nombre:'Temporal y medallón',animals:25,mounts:30,level:5,replicas:2,halls:true,mastery:true,recognition:true,show:true,medallion:true}
};
const before=load(cp7),out=[];
process.chdir(root);
delete require.cache[require.resolve(path.join(root,'tests/helpers/mec01-game.cjs'))];
const after=load(root);
for(const [id,scn] of Object.entries(SCENARIOS)){
 const a=build(after,root,scn),b=build(before,cp7,scn);
 const base=Object.keys(a.s.museum.exhibits).reduce((t,k)=>t+a.g.exhibitIncome(k)*60,0),p=a.x.AtlasB8Actions.parts();
 const effective=a.g.museumRate()*60,old=b.g.museumRate()*60;
 const historic=a.g.museumFossilSetBonus()*100+(scn.medallion?10:0);
 assert(p.total<=10+1e-9&&a.g.museumFossilSetBonus()<=.125+1e-9);
 assert(Math.abs(effective-old-base*p.total/100)<1e-7,'La diferencia con cp7 debe ser el bloque nuevo '+id);
 out.push({id,escenario:scn.nombre,base_libras_min:R(base),historico_pp:R(historic),nuevo_bruto_pp:R(p.bruto),nuevo_permanente_pp:R(p.permanente),temporal_pp:R(p.temporal),efectivo_libras_min:R(effective),cp7_libras_min:R(old),diferencia_libras_min:R(effective-old),diferencia_8h_libras:R((effective-old)*480)});
}
process.chdir(root);
console.table(out);
if(process.argv.includes('--write')){
 fs.writeFileSync('docs/bal02/B8-economia.json',JSON.stringify({tipo:'escenarios sintéticos; no son campañas ni partidas',unidad:'£/min de muestras animales; los artefactos (£/s) no cambian',escenarios:out},null,1)+'\n');
}
