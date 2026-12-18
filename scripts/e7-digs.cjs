'use strict';
const {d,motor,add}=require('./e7-levels.cjs'),assert=require('assert/strict'),{load,save}=require('./e7-base.cjs');
const keys={diente:'tooth',huella:'track',garra:'claw','cráneo':'skull'};
const modes=JSON.parse(JSON.stringify(load(1).x.AtlasCampMEC02.DIG_MODES));
const sites=motor.sites.map(site=>{
 const p={};
 for(const row of d.probabilidades.filter(x=>x.yacimiento===site.id)){
  if(keys[row.material]){
   assert.equal(site[keys[row.material]],row.historica);
   p[keys[row.material]]=row.propuesta;
  }else if(row.material==='fragmento')assert.deepEqual(row.propuesta,site.fragments);
  else {p.item=row.nota;p.part=row.propuesta}
 }
 const y=d.yacimientos.find(x=>x.id===site.id);
 assert.deepEqual([site.region,site.money,site.knowledge,site.seconds,site.fragments],[y.region,y.libras,y.conocimiento,y.segundos,y.fragmentos]);
 return {...site,p};
});
function spec(site,P='P3',orientation='estandar',mode='normal',up={}){
 const o=d.orientaciones[orientation],m=modes[mode];
 if(!['P0','P1','P2','P3'].includes(P)||P!=='P3'&&orientation!=='estandar'||!o||!m)throw Error('variante');
 const p=P==='P0'?site:site.p;
 const cost=n=>Math.round(n*m.costFactor*o.coste);
 return {site:site.id,P,orientation,mode,money:cost(site.money),knowledge:cost(site.knowledge),seconds:Math.round(site.seconds*m.durationFactor*o.dur),
  fragments:site.fragments,plus:up.excavationTier?1:0,frag:o.frag,tooth:Math.min(1,p.tooth*o.diente),
  track:Math.min(1,(p.track+(up.specimenPrep?.1:0))*o.huella),claw:Math.min(1,(p.claw+(up.specimenPrep?.05:0))*o.garra),
  skull:p.skull*o.craneo,item:p.item,part:['P2','P3'].includes(P)?p.part*o.part:0};
}
function roll(c,rng,extra=true){
 const [lo,hi]=c.fragments;
 const items={fossil_fragment:Math.round((lo+Math.floor(rng()*(hi-lo+1))+c.plus)*c.frag)};
 for(const k of ['tooth','track','claw','skull'])if(rng()<c[k])add(items,'fossil_'+k,1);
 if(c.part&&rng()<c.part)add(items,c.item,1);
 if(extra&&c.mode==='profunda'){items.fossil_fragment+=2;if(rng()<c.tooth)add(items,'fossil_tooth',1)}
 if(extra&&c.mode==='especial')add(items,'fossil_track',1);
 return items;
}
function patch(app){
 const a=app.indexOf('const [lo,hi]=site.fragments;',app.indexOf('function collectExcavation(')),b=app.indexOf('state.museum.excavationsCompleted=',a);
 assert(a>0&&b>a);
 return (app.slice(0,a)+`let found=[],rewards=job.e7?window.e7Roll(job.e7,random,false):null;
 if(rewards){found=Object.keys(rewards);for(const [k,n] of Object.entries(rewards))addInventory(k,n)}
 else {${app.slice(a,b).replace('const found=', 'found=').replace(',rewards={fossil_fragment:amount}',';rewards={fossil_fragment:amount}')}
 }
 `+app.slice(b)).replace('if(random()<site.tooth){addInventory','if(random()<(job.e7?.tooth??site.tooth)){addInventory');
}
function attach(h){
 h.window.e7Roll=roll;
 const s=h.g.state;
 h.dig=(id,P='P3',orientation='estandar',mode='normal')=>{
  const site=sites.find(x=>x.id===id),c=spec(site,P,orientation,mode,s.upgrades),inv=d.orientaciones[orientation].inv;
  h.e8?.excavation?.(c,site);
  if(!h.g.canStartExcavation(id)||s.camp.levels.excavations<modes[mode].minLevel||inv!=='—'&&!inv.split(' + ').every(k=>s.purchases[k])||s.money<c.money||s.knowledge<c.knowledge)throw Error('requisitos');
  const j=h.e6.reserve('excavación',id),n=j.config.native;
  s.money-=c.money-j.cost.money;s.knowledge-=c.knowledge-j.cost.knowledge;
  Object.assign(j.cost,{money:c.money,knowledge:c.knowledge});
  j.duration=c.seconds*1000;if(j.start)j.end=j.start+j.duration;
  n.mode=mode;n.mec={...n.mec,mode,extra:modes[mode].extra};
  if(P!=='P0'||c.gear)n.e7=c;
  return j;
 };
 return h;
}
module.exports={attach,patch,sites,spec,roll};
if(require.main===module){
 let h=attach(load(29,null,15,patch)),s=h.g.state,site=sites[0];
 s.money=s.knowledge=3000;s.regionUnlocked[site.region]=true;
 assert.throws(()=>h.dig(site.id));
 const na=h.g.REGIONS.find(r=>r.continent==='Norteamérica');s.regionUnlocked[na.id]=true;h.g.setRegion(na.id);
 s.camp.levels.excavations=5;
 assert.throws(()=>h.dig(site.id,'P3','craneal'));
 s.purchases.paleontologia_3=s.purchases.n_montaje_na=true;
 h.dig(site.id,'P0');h.dig(site.id,'P3','craneal','profunda');h.dig(site.id,'P2','estandar','especial');
 const before=s.money,j=h.dig(site.id);assert(j.reserved);assert(h.e6.q.cancel(j.id,h.now));assert.equal(s.money,before);
 h.dig(site.id,'P3','craneal');
 h=attach(load(29,h.e6.exportData(),15,patch));h.now+=3600000;h.e6.tick();h.e6.tick();
 const report=require('./e6-ledger.cjs').report(h.e6.l);
 assert.equal(report.byFacility.Excavaciones.length,4);save('cola',report);
 save('yacimientos',sites.flatMap(s=>Object.keys(d.orientaciones).flatMap(o=>Object.keys(modes).map(m=>spec(s,'P3',o,m)))));
}
