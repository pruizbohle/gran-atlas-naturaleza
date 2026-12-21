'use strict';
// AIS. Isolate the excavation and museum budget from a real synthetic checkpoint.
// No assumed field finds, map progress, imported money or automatic knowledge.
const fs=require('fs'),assert=require('assert/strict'),z=require('zlib'),cfg=require('../docs/bal01e10/config.json');
const {game}=require('./e9-museum.cjs'),{ids}=require('./e7-levels.cjs'),{spec,sites,roll}=require('./e7-digs.cjs');
const {random,hash}=require('./e6-native.cjs'),{coat}=require('./e8-gear.cjs'),{grant}=require('./e5b-s.cjs');
const [file,profile,mode,dir]=process.argv.slice(2),d=JSON.parse(z.gunzipSync(fs.readFileSync(file)));
assert(d.id==='CAND-E9'&&d.marks.dig);
const h=game(d.seed,d.save),s=h.g.state,a=h.e9,i=s.inventory,records=[],adjust=mode==='taller',initial=s.money;
const p=cfg.calendar[profile],start=Date.parse(cfg.start),clock=random(d.seed^cfg.calendarXOR),pick=(x,y)=>x+Math.floor(clock()*(y-x+1));
const name=[d.profile,d.seed,d.day,profile,mode].join('-'),out=dir+'/'+name;
const stocks=()=>Object.fromEntries(['track','claw','fragment','skull','tooth'].map(k=>[k,i['fossil_'+k]||0]));
const initialStock=stocks(),added={};let spent=0,orders=0,miss=0,first=d.marks.firstV||null,all=null,subsidy=0,museum=0,pending=[],saved=0;
const log={};
function tick(t){
 const ms=Math.min(8*36e5,t-s.lastTick);assert(ms>=0);
 h.now=t;const income=a.integrate(h.g.museumRate(),s.lastTick,ms);
 s.lastTick=t;s.money+=income;museum+=income;
 while(pending.length&&pending[0].end<=t){
  const j=pending.shift();
  for(const [id,n] of Object.entries(roll(j.c,random(j.seed)))){
   i[id]=(i[id]||0)+n;added[id]=(added[id]||0)+n;
  }
 }
}
function prepare(){
 const node=k=>h.g.RESEARCH_NODES.find(x=>x.id===k);
 for(const k of ['n_montaje_na','paleontologia_3','n_equip_4'])if(!s.purchases[k]&&h.g.canBuy(node(k)))h.g.buyNode(k);
 if(adjust&&s.purchases.n_equip_4&&!i[coat]&&!i.engranaje&&h.g.canCraft('engranaje'))h.g.craftItem('engranaje');
 if(!i[coat]&&h.g.canCraft(coat))h.g.craftItem(coat);
 if(i[coat])h.g.equipItem(coat);
}
function act(k,id){if(!a.act(k,id))return false;log[k]=(log[k]||0)+1;return true}
const available=sites.filter(r=>s.regionUnlocked[r.region]&&(!r.reqResearch||s.purchases[r.reqResearch])).sort((a,b)=>b.skull-a.skull);
assert(available.length);const site=available[0];
for(let day=1;day<=540;day++){
 const count=pick(...p.sessions),hours=p.hours?p.hours.map((m,k)=>m+pick(-p.jitter[k],p.jitter[k])):Array.from({length:count},(_,i)=>450+Math.round(i*870/(count-1))+pick(-25,25));
 while(hours.length>count)hours.splice(pick(0,hours.length-1),1);
 for(const minute of hours){
  const duration=pick(...p.minutes);
  if(day<=d.day)continue;
  const at=start+(day-1)*86400000+minute*60000;
  tick(at);
  const g=grant('S2',Math.round((35+Object.keys(s.discovered).length*5)*(1+(s.upgrades.grantBonus||0)+(s.equipment.necklace==='amber_charm'?.05:0))));
  if(at-s.lastGrant>=900000){s.money+=g;subsidy+=g;s.lastGrant=at}
  if(!orders)prepare();
  if(!all){
   const o=s.purchases.n_montaje_na&&s.purchases.paleontologia_3&&!i.fossil_skull?'craneal':'estandar';
   const c=spec(site,'P3',o,'normal',s.upgrades),cost=c.money;h.e8.excavation(c,site);
   if(s.money>=c.money+500&&s.knowledge>=c.knowledge&&pending.length<h.e6.slots('Excavaciones')){
    orders++;spent+=c.money;saved+=cost-c.money;s.money-=c.money;s.knowledge-=c.knowledge;
    pending.push({end:at+c.seconds*1000,c,seed:hash(d.seed+'|AIS|'+orders)});
   }else miss++;
   const levels=a.levels();
   for(const id of ids.slice().sort((u,v)=>(levels[u]||0)-(levels[v]||0))){
    if(levels[id]===5)continue;
    const q=h.e8.quote(id);if(q.next&&!Object.keys(q.missing).length){assert(h.build(id));break}
   }
  }
  const lv=a.levels(),v=Object.values(lv).filter(x=>x===5).length;
  if(v)first??=day;if(v===30)all??=day;
  if(i.fossil_track>10&&i.fossil_claw>5&&s.money>3000){
   const id=ids.find(k=>lv[k]>=3&&!a.p.books[k]);
   if(!(id&&Object.keys(a.p.books).length<5&&act(a.p.prepared?'X5':'X4',id))&&!ids.some(k=>lv[k]>=3&&act('X1',k))&&![0,1,2,3,4,5].some(k=>act('X2',k)))act('X6',ids.find(k=>lv[k]>=3));
  }
  tick(at+duration*60000);
 }
 if(day<=d.day||![180,365,540].includes(day))continue;
 const lv=Object.values(a.levels()),stock=stocks();
 const left=k=>stock[k]/Math.max(1,initialStock[k]+(added['fossil_'+k]||0));
 records.push({tipo:'AIS',origen:d.profile,seed:d.seed,inicio:d.day,perfil:profile,modo:mode,dia:day,desdePrimeraOrden:day-d.marks.dig+1,sitio:site.id,orders,miss,initial,subsidy,museum,spent,saved,money:s.money,K:s.knowledge,P:s.prestige,coat:s.equipment.torso===coat,I:lv.length,III:lv.filter(x=>x>=3).length,V:lv.filter(x=>x===5).length,first,all,replicas:Object.values(a.p.replicas).reduce((v,n)=>v+n,0),books:Object.keys(a.p.books).length,pp:a.parts().total,...stock,fraccionH:left('track'),fraccionG:left('claw'),actions:{...log},added:{...added},initialStock});
 assert(Object.values(i).every(q=>q>=0)&&s.money>=0&&s.knowledge>=0);
 fs.writeFileSync(out+'.json',JSON.stringify(records,null,1)+'\n');
}
console.log(name,orders,saved,first,all);
