'use strict';
// B9: partidas SINTÉTICAS para inspección visual y mediciones (no son partidas normales ni reales).
const fs=require('node:fs'),path=require('node:path');
const {make}=require('./mec01-game.cjs');
const ORDER=['Europa','Asia','África','Norteamérica','Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales'];
const saveOf=h=>JSON.parse(JSON.stringify(h.window.AtlasSaveBridge.getSaveData()));
const load=name=>JSON.parse(fs.readFileSync(path.join(__dirname,'..','..','docs','mec09c','saves',name),'utf8'));
function until(continent,now){
 const h=make({full:true,headless:true,rng:()=>.42,now}),s=h.g.state,stage=ORDER.indexOf(continent);
 s.regionsVisited??={};
 for(const c of ORDER.slice(0,stage+1)){const r=h.g.REGIONS.find(r=>r.continent===c);if(r){s.regionsVisited[r.id]=true;s.regionUnlocked[r.id]=true;}}
 const species=Object.keys(h.g.SPECIES).slice(0,12+stage*14);
 species.forEach((id,i)=>{s.discovered[id]=true;s.sightings[id]=[3,12,60,140,520][i%5];s.stages[id]=[0,1,2,3,5][i%5];if(i%5===4)s.published[id]=true;});
 Object.assign(s,{money:4000*(stage+1),knowledge:2500*(stage+1),prestige:8+14*stage,helpers:Math.min(6,1+stage)});
 s.upgrades.shipyard=1;for(const k of Object.keys(s.camp.levels))s.camp.levels[k]=Math.min(5,1+Math.floor(stage/2));
 for(const id of Object.keys(h.g.ITEMS).slice(0,20+stage*10))s.inventory[id]=4+stage;
 h.g.persist();return h;
}
module.exports=function states(now=Date.UTC(2027,9,30,15)){
 const out={};
 out.A=null;
 for(const [k,c] of [['B','Europa'],['C','Asia'],['D','África'],['E','Norteamérica']])out[k]=saveOf(until(c,now));
 out.F=load('C-avanzada.json');
 const g=load('D-final-mec09b.json');
 g.museum={...g.museum,wing:5};
 Object.assign(g.inventory,{fossil_track:200,fossil_claw:200,'BOT-01':3});out.G=g;
 const inv=load('D-final-mec09b.json');for(const k of Object.keys(until('Europa',now).g.ITEMS))inv.inventory[k]=Math.max(inv.inventory[k]||0,7);out.H=inv;
 const h=until('Norteamérica',now),s=h.g.state;
 Object.assign(s,{money:1e6,knowledge:1e6});for(const id of Object.keys(h.g.ITEMS))s.inventory[id]=60;h.g.persist();
 for(const n of h.g.RESEARCH_NODES)if(!n.pending)s.purchases[n.id]=1;
 for(const k of Object.keys(s.camp.levels))s.camp.levels[k]=3;
 const x=h.window.__mec01;
 let reserved=0;
 for(const mode of ['mod_intermedia','mod_extendida','mod_intermedia','mod_extendida','mod_intermedia'])
  for(const t of Object.keys(x.TABLE_B4[mode].obj))if(x.reserveCampaignB4(mode,t)){reserved++;break;}
 if(reserved<3)throw Error('El estado I debe tener campañas en curso y en cola: '+reserved);
 for(let i=0;i<3;i++)h.g.sail?.('coast');
 out.I=saveOf(h);
 const j=JSON.parse(JSON.stringify(out.I));
 for(const [k,v] of Object.entries(out))if(v){v.lastTick=now;}
 j.lastTick=now-30*3600000;
 // Los plazos se trasladan 30 h atrás: en J ya han vencido al volver.
 const back=r=>{for(const k of ['startedAt','endAt','createdAt'])if(Number.isFinite(r?.[k]))r[k]-=30*3600000;};
 [...(j.voyages||[]),...j.bal02.orders.active,...j.bal02.orders.waiting].forEach(back);out.J=j;
 return out;
};
