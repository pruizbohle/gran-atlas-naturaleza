'use strict';
const modes=require('../docs/bal01e6/modalidades.json'),{random}=require('./e6-native.cjs');
const sets={flora:/Herbario|Hojas|Maderas|Pteridomanía/,fauna:/Huevos|Arquitecturas/,levantamiento:/Cartografía/,regional:/Cartografía/,abastecimiento:/Instrumentos/,geologica:/Minerales|Piedras|Rocas|Metales/,censo:/Huevos|Arquitecturas/,conducta:/Arquitecturas|Imágenes/,oceano:/Conchas|Corales|Algas/,paleo:/Fósiles menores/,cartografico:/Cartografía/,cientifico:/Imágenes|Instrumentos|Herbario/,historico:/Numismática|Objetos de civilizaciones|Máscaras/};
const variants={L0:[0,0,0],L1:[.6,.10,0],L2:[0,.65,0],L3:[.3,.4,1]};
function prepare(h,mode,target,region,variant='L3'){
 const {g}=h,s=g.state,m=modes[mode],o=m?.obj?.[target],r=g.REGIONS.find(v=>v.id===region);
 if(!o||!variants[variant])throw Error('objetivo inválido');
 if(!s.purchases[m.inv])throw Error('investigación pendiente');
 if(!s.upgrades.shipyard||!r||!s.regionsVisited[region])throw Error('región no visitada');
 if(target==='oceano'&&!r.habitats.some(x=>/costa|marin|oceano|arrecife|archipielago/.test(x)))throw Error('sin litoral');
 if(target==='paleo'&&h.window.e4Stage()<4)throw Error('falta acceso');
 const continent=h.window.e4.continent(r);
 const pool=[...g.AtlasBeta560Actions.catalog.items.values()].filter(i=>i.collectible&&sets[target].test(i.collection)&&
  [continent,'Mundial'].includes(i.continent)&&(!i.origin||i.origin===region)&&i.rarity<3).map(i=>[i.id,i.rarity]);
 const price=m.orden<4?(s.purchases.n_logistica_1?.9:1):(s.purchases.n_exp_oc?.8:1);
 const species=r.species.find(k=>s.published[k]&&!s.bStudies?.[k])||r.species.find(k=>s.discovered[k]);
 const index=g.CARTOGRAPHY3400.findIndex(d=>!g.REGIONS.some(x=>s.regionsVisited[x.id]&&h.window.e4.continent(x)===d.continent));
 const map=index<0?null:g.CARTOGRAPHY3400[index];
 const extra=['as','af',null,'sa','oc','po'][index];
 const spec={mode,target,region,facility:'Astillero',duration:m.dur[2]*1000,
 cost:{money:Math.ceil(m.costeL*price),knowledge:m.costeK,items:{...m.mats}},
 config:{variant,continent,pool,species,weights:o.w,rolls:m.rolls,profile:variants[variant],
 money:Math.round(m.ret*(s.equipment.necklace==='shell_necklace'?1.05:1)),knowledge:m.k,
 cart:o.cart||0,map:map?.piece,next:map&&g.CARTOGRAPHY3400[index+1]?.piece,rate:extra&&s.purchases['n_cart_'+extra]?.37:.35}};
 return h.e8?.voyage?h.e8.voyage(spec,m,price):spec;
}
function rewards(job){
 const c=job.config,roll=random(job.seed),[amount,chance,science]=c.profile;
 const r={money:c.money,knowledge:c.knowledge,items:{},collectibles:{},evidence:{},maps:{},special:[],attempts:0};
 const add=(bag,id)=>bag[id]=(bag[id]||0)+1;
 const weights=Object.entries(c.weights);
 for(let j=0;j<c.rolls;j++){
  let u=roll();
  const id=weights.find(([,v])=>(u-=v)<0)?.[0]||weights.at(-1)[0];
  add(r.items,id);
 }
 for(let j=0;j<Math.round(amount*c.rolls);j++)add(r.items,weights[0][0]);
 if(c.pool.length&&roll()<chance){
  const [id,tier]=c.pool[Math.floor(roll()*c.pool.length)];
  if(roll()<[1,.55,.15][tier]){add(r.collectibles,id);if(tier>=1)r.special.push(id)}
 }
 if(science&&c.species&&roll()<(c.evidenceChance??.6))r.evidence[c.species]=Math.min(10,c.rolls);
 if(job.target==='paleo'&&roll()<.12)add(r.items,'fossil_tooth');
 return r;
}
function credit(h,j){
 const {g}=h,s=g.state,c=j.config,r=rewards(j),rng=random(j.seed^0xbf3124da);
 for(const [id,n] of Object.entries(r.items))s.inventory[id]=(s.inventory[id]||0)+n;
 for(const [id,n] of Object.entries(r.collectibles))if(!h.x.AtlasMEC03Actions.grant(id,n,'expediciones','expedicion',j.id))throw Error(id);
 for(const [id,n] of Object.entries(r.evidence)){
  const book=s.e6Evidence??={},amount=Math.min(20-(book[id]||0),n);
  book[id]=(book[id]||0)+amount;r.evidence[id]=amount;
 }
 const can=piece=>piece&&g.CARTOGRAPHY3400.some(d=>d.piece===piece&&!h.window.e4.geo.done(d)&&(s.inventory[piece]||0)<10);
 for(let i=0;i<c.cart&&can(c.map);i++){
  r.attempts++;
  const give=id=>{h.window.e4.geo.award(id);r.maps[id]=(r.maps[id]||0)+1;r.special.push(id)};
  if(rng()<c.rate)give(c.map);
  else if(can(c.next)&&rng()<.002/(1-c.rate))give(c.next);
 }
 const log=h.window.audit;log.source='E6 '+j.mode;
 try{s.money+=r.money;s.knowledge+=r.knowledge}finally{log.source=null}
 return r;
}
module.exports={modes,prepare,rewards,credit,variants};
