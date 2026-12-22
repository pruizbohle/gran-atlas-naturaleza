'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {make}=require('./helpers/mec01-game.cjs');
const H=require('./helpers/bal02-research.cjs');
const T=H.T,KEY='gran_atlas_v05';
const EXPOSE='campBlockB3,campCapacityB3,canCraft,canStartExcavation,canStartRelictSurvey,tradeCanStart3300,TRADE_ROUTES,MUSEUM_DIG_SITES,MUSEUM_RELICTS,RECIPES,REGIONS,maxVoyages,maxExcavations,maxRelictSurveys,renderExcavations,renderTrade3300,renderObjects';
const app=fs.readFileSync('www/js/app.js','utf8').replace(/\n\}\)\(\);\s*$/,'\nwindow.b3={'+EXPOSE.split(',').map(n=>'get '+n+'(){return '+n+'}').join(',')+'};\n})();');
function play(store={}){
 const h=make({full:true,headless:true,rng:()=>.42,app,store,now:T});
 h.b=h.window.b3;h.C=h.window.AtlasCampMEC02||h.g.AtlasCampMEC02||h.x.AtlasCampMEC02;return h;
}
const json=x=>JSON.parse(JSON.stringify(x));
const stages=['Islas Británicas','Europa','Asia','África','Norteamérica','Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales'];
function visit(h,n){const s=h.g.state;for(let i=1;i<=n;i++){const r=h.b.REGIONS.find(r=>r.continent===stages[i]&&r.id!==h.b.REGIONS[0].id);if(r)s.regionsVisited[r.id]=true;}}
function rich(h){const s=h.g.state;s.money=1e7;s.knowledge=1e7;s.prestige=1e4;s.upgrades.shipyard=1;}
const FLOORS={shipyard:[0,1,2,3,4],caravan:[1,2,2,3,6],workshop:[1,1,2,4,5],excavations:[4,4,5,6,7],surveys:[3,3,4,5,6]};

test('BAL-02 B3: pisos de visita E.10 en los 25 niveles; costes y requisitos previos sin cambios',()=>{
 const h=play(),C=h.C;
 assert.deepEqual(json(C.VISIT_FLOORS),FLOORS);
 for(const f of C.FACILITIES)f.levels.forEach((l,i)=>{assert.equal(l.cost.money,[0,500,2000,8000,25000][i]);assert.equal(l.cost.knowledge,[0,300,1200,4000,12000][i]);assert.equal(l.requires.prestige,[0,2,5,10,20][i]);});
});

test('BAL-02 B3: cada mejora exige la visita, no cobra sin ella y conserva niveles adquiridos',()=>{
 for(const [id,floors] of Object.entries(FLOORS))for(let lv=2;lv<=5;lv++){
  const h=play(),C=h.C,s=h.g.state;rich(h);
  s.camp.levels[id]=lv-1;
  const need=floors[lv-1],before=[s.money,s.knowledge];
  if(need){
   visit(h,need-1);
   assert.match(C.check(s,id).reasons.join('|'),/Requiere visitar /,id+lv);
   assert.equal(C.upgrade(s,id,T).ok,false);assert.deepEqual([s.money,s.knowledge],before);
  }
  visit(h,need);
  assert.ok(!C.check(s,id).reasons.some(r=>r.startsWith('Requiere visitar')),id+lv);
 }
 const h=play(),s=h.g.state;s.camp.levels.excavations=4;
 h.g.persist({verify:true});
 assert.equal(play({...h.store}).g.state.camp.levels.excavations,4);
});

test('BAL-02 B3: actividades bloqueadas en una partida nueva y abiertas al visitar su etapa',()=>{
 const h=play(),{b}=h,s=h.g.state;rich(h);
 const site=()=>{const x=b.MUSEUM_DIG_SITES.find(x=>!x.reqResearch);s.regionUnlocked[x.region]=true;return x;};
 const relict=()=>{const r=b.MUSEUM_RELICTS[0];s.regionUnlocked[r.region]=true;return r;};
 const recipe=()=>{const id=Object.keys(b.RECIPES).find(id=>id!=='world_map');for(const [m,n] of Object.entries(b.RECIPES[id].requires))s.inventory[m]=n;return id;};
 const can={workshop:()=>b.canCraft(recipe()),caravan:()=>b.tradeCanStart3300(b.TRADE_ROUTES[0]),surveys:()=>b.canStartRelictSurvey(relict().id),excavations:()=>b.canStartExcavation(site().id)};
 for(const [id,open] of Object.entries(can)){
  s.regionsVisited={};
  assert.equal(open(),false,id);assert.match(b.campBlockB3(id),/Requiere visitar/);
  visit(h,FLOORS[id][0]-1);if(FLOORS[id][0]>1)assert.equal(open(),false,id+' antes');
  visit(h,FLOORS[id][0]);assert.equal(open(),true,id+' tras visitar');
 }
 s.regionsVisited={};
 assert.match(b.renderExcavations(),/Requiere visitar Norteamérica/);
});

test('BAL-02 B3: una partida que ya usaba la actividad conserva el acceso; la migración es única',()=>{
 const seed=play();seed.g.persist({verify:true});
 const saved=JSON.parse(seed.store[KEY]);
 delete saved.bal02.applied.b3;delete saved.bal02.campLegacy;
 saved.museum.excavationSeq=2;saved.commerce.seq=1;saved.craftedItems={brass_compass:true};
 const h=play({...seed.store,[KEY]:JSON.stringify(saved)});
 assert.deepEqual(Object.keys(h.g.state.bal02.campLegacy).sort(),['caravan','excavations','workshop']);
 assert.equal(h.b.campBlockB3('excavations'),'');assert.match(h.b.campBlockB3('surveys'),/África/);
 h.g.persist({verify:true});
 const again=play({...h.store});
 assert.deepEqual(json(again.g.state.bal02.campLegacy),json(h.g.state.bal02.campLegacy));
 assert.deepEqual(json(again.g.state.bal02.applied.b3),json(h.g.state.bal02.applied.b3));
});

test('BAL-02 B3: una partida anterior con objetos fabricados o equipados abre y conserva el Taller',()=>{
 for(const extra of [{inventory:{brass_compass:1},equipment:{}},{inventory:{},equipment:{instrument:'brass_compass'}}]){
  const seed=play();seed.g.persist({verify:true});
  const saved=JSON.parse(seed.store[KEY]);delete saved.bal02;saved.money=4321;Object.assign(saved,extra);
  const h=play({...seed.store,[KEY]:JSON.stringify(saved)});
  assert.equal(h.g.state.money,4321,'la partida se lee, no se sustituye por una nueva');
  assert.equal(h.g.state.bal02.campLegacy.workshop,true);
 }
});

test('BAL-02 B3: capacidades simultáneas y configuración Q0 por nivel',()=>{
 const h=play(),{b,C}=h,s=h.g.state;
 const expected={shipyard:[2,3,3,4,4],caravan:[1,2,2,3,4],excavations:[1,2,2,3,3],surveys:[1,2,2,2,3]};
 for(const [id,row] of Object.entries(expected))row.forEach((n,i)=>{
  s.camp.levels[id]=i+1;const c=b.campCapacityB3(id);
  assert.equal(c.simultaneous,n,id+(i+1));assert.equal(c.queue.total,[0,0,1,2,3][i]);
  assert.deepEqual(json(c.queue),{base:0,progression:[0,0,1,2,3][i],entitlement:0,total:[0,0,1,2,3][i],max:4,operative:false});
  if(id!=='caravan')assert.equal(c.simultaneous,({shipyard:b.maxVoyages,excavations:b.maxExcavations,surveys:b.maxRelictSurveys})[id](),id);
 });
 s.upgrades.fleet=1;s.upgrades.excavationTier=1;s.upgrades.relictSurveyTier=1;
 for(const id of ['shipyard','excavations','surveys'])assert.equal(b.campCapacityB3(id).research,1,id);
 assert.equal(C.queueCapacity(s,'workshop'),null);assert.equal(b.campCapacityB3('workshop').simultaneous,null);
 // Una plaza pendiente admite una reserva sin ampliar el número en marcha.
 s.camp.levels.caravan=3;s.commerce.jobs=[{id:1},{id:2}];rich(h);visit(h,6);
 assert.equal(b.tradeCanStart3300(b.TRADE_ROUTES[0]),true);
});
