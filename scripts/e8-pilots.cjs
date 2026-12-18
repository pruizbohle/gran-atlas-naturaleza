'use strict';
const fs=require('fs'),assert=require('assert/strict'),{game}=require('./e8-effects.cjs');
const {tops,nodes,save,vest,jacket,science,coat}=require('./e8-gear.cjs'),{drain}=require('./e7-base.cjs');
const root='docs/bal01e6/runs/',sessions=[],availability=[],uses=[];
const total=o=>Object.values(o||{}).reduce((a,b)=>a+b,0);
function craftPlan(g,id){
 const stock={...g.state.inventory},steps=[];
 function take(k,n){
  const need=n-(stock[k]||0);stock[k]=Math.max(0,-need);
  if(need<=0)return true;
  const r=g.RECIPES[k];
  if(!r||(r.minWorkshop||1)>g.state.camp.levels.workshop)return false;
  for(const [item,v] of Object.entries(r.requires))if(!take(item,v*need))return false;
  for(let i=0;i<need;i++)steps.push(k);
  return true;
 }
 return take(id,1)?steps:null;
}
for(const f of fs.readdirSync(root).filter(k=>k.startsWith('E6-INT-')&&k.endsWith('json.gz'))){
 const original=JSON.parse(require('zlib').gunzipSync(fs.readFileSync(root+f)));
 const v=JSON.parse(fs.readFileSync(root+f.slice(0,-3))),{seed,profile,day}=v,key={profile,seed,day};
 const baseline=require('./e7-museum.cjs').game(seed,original);
 for(const _ of drain(baseline)){}
 const snap=baseline.e6.exportData();
 const craft=game(seed,structuredClone(snap)),g=craft.g,s=g.state;craft.window.confirm=()=>true;
 const stock={...s.inventory},cash=s.money,K=s.knowledge;
 for(const x of tops){
  const node=nodes[x.id],owned=!!s.purchases[node],when=v.sessions.find(r=>r.ops.includes('investigación:'+node))?.day;
  if(!owned)g.buyNode(node);
  const unlocked=!!s.purchases[node],steps=craftPlan(g,x.id),can=!!steps&&unlocked;
  if(can)for(const k of steps)assert(g.craftItem(k),k);
  availability.push({...key,id:x.id,stage:craft.window.e4Stage(),when:when||null,owned,unlocked,can,steps:can?steps:[],reason:!unlocked?'investigación':!steps?'taller o stock':'lista'});
 }
 const consumed=Object.fromEntries(Object.entries(stock).filter(([k,n])=>s.inventory[k]<n).map(([k,n])=>[k,n-s.inventory[k]]));
 uses.push({...key,money:cash-s.money,knowledge:K-s.knowledge,consumed});
 const prepared=craft.e6.exportData();
 for(const scenario of ['E7','S1','S2','S3','S4','S5']){
  const v8=scenario==='S5'?'coste':scenario==='S3'||scenario==='S4'?'D6':scenario;
  const h=scenario==='E7'?require('./e7-museum.cjs').game(seed,structuredClone(snap)):game(seed,structuredClone(scenario==='S1'||scenario==='S2'?snap:prepared),v8);
  const g=h.g,s=g.state;
  function wear(id){if(g.ITEMS[id]?.slot&&s.inventory[id]>0&&s.equipment[g.ITEMS[id].slot]!==id)g.equipItem(id)}
  const specialized=['S4','S5'].includes(scenario);
  const start=s.money,k0=s.knowledge,seen=total(s.sightings),feed=total(s.feedObs);
  if(specialized)wear('amber_charm');
  h.now+=900000;for(const _ of drain(h)){}
  g.requestGrant();
  if(specialized){wear('shell_necklace');wear('feather_cap');wear('sturdy_pack')}
  let mission='',price=0,dig=0,time=0;
  for(const [mode,target,torso] of [['mod_extendida','regional',jacket],['mod_intermedia','flora',science]]){
   if(!s.purchases[require('./e6-rewards.cjs').modes[mode].inv])continue;
   wear(torso);
   try{const j=h.e6.begin(mode,target);mission=mode;price=j.cost.money;break}
   catch(e){if(!/cola completa|insuficientes|no visitada/.test(e.message))throw e}
  }
  if(h.window.e4Stage()>=4){
   const site=g.MUSEUM_DIG_SITES.find(x=>g.canStartExcavation(x.id));
   if(site&&h.e6.q.active('Excavaciones').length<h.e6.slots('Excavaciones')){
    wear(coat);const j=h.dig(site.id);dig=j.cost.money;time=j.duration/1000;
   }
  }
  wear(vest);
  if(specialized){wear('binoculars');wear('field_telescope');wear('field_hat');wear('scholar_hat')}
  const manual={...s.equipment},n={regular:20,casual:8,intensivo:40}[profile];
  for(let i=0;i<n;i++)g.encounter('manual',h.now,false);
  if(specialized){wear('rain_hood');wear('amulet')}
  const offline={...s.equipment};
  h.now+=3600000;for(const _ of drain(h)){}
  sessions.push({...key,scenario,mission,price,dig,time,manual,offline,n,GBP:s.money-start,K:s.knowledge-k0,net:s.money-snap.game.money,netK:s.knowledge-snap.game.knowledge,seen:total(s.sightings)-seen,feed:total(s.feedObs)-feed,pending:s.autoPending.length,prestige:s.prestige});
 }
 console.log(f);
}
save('pilotos',sessions);save('acceso',availability);save('consumo',uses);
