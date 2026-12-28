/* BAL-02 B8 · Reglas del Museo moderado (BAL-01E.9, parámetros E.10).
   Motor puro: recibe el estado y un contexto de lectura; no guarda, no pinta y no usa el reloj.
   Los beneficios se calculan siempre desde el estado real; solo se persisten los derechos ya cobrados
   y las decisiones del jugador (state.bal02.museo). */
(function(root){
'use strict';
const D=root.AtlasB8Data,H=3600000,DAY=24*H;
const obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const nat=v=>Number.isSafeInteger(v)&&v>=0?v:0;
const round=x=>Math.round(x*1e6)/1e6;

function fresh(){
 return {schema:1,pagados:{},maestria:{},donado:{},salas:{},destacada:null,estudios:0,preparadas:0,preparaEn:0,
  especial:{montaje:null,inicio:0,fin:0,siguiente:0},canje:-1,monografias:{},poblacion:{inicio:{},hecho:{}}};
}
// Aditiva e idempotente. Nunca reemplaza un registro dañado por uno vacío.
function normalize(b){
 const def=fresh();
 b.museo??={};
 const m=b.museo;
 if(!obj(m)||![undefined,1].includes(m.schema))throw Error('Registro del Museo BAL-02 incompatible.');
 for(const [k,v] of Object.entries(def))if(m[k]===undefined)m[k]=v;
 for(const k of ['pagados','maestria','donado','salas','monografias','especial','poblacion'])
  if(!obj(m[k]))throw Error('Registro del Museo BAL-02 inválido: '+k+'.');
 m.poblacion.inicio??={};m.poblacion.hecho??={};
 if(!obj(m.poblacion.inicio)||!obj(m.poblacion.hecho)||!(m.destacada===null||obj(m.destacada)))
  throw Error('Registro del Museo BAL-02 inválido.');
 return m;
}

const level=(ctx,id)=>ctx.level(id)||0;
function development(ctx){
 let v=0;
 for(const [id,x] of Object.entries(D.montajes)){
  const l=level(ctx,id);
  if(l)v+=x.factor*D.puntos[l-1]*D.unidad; // tabla acumulada: solo cuenta el nivel actual
 }
 return v;
}
function series(ctx){
 return D.series.reduce((v,s)=>{
  const min=Math.min(...s.miembros.map(id=>level(ctx,id)));
  return v+(min>=5?s.V:min>=3?s.III:0);
 },0);
}
function replicas(ctx){
 let v=0;
 for(const [id,pp] of Object.entries(D.replicas)){
  const n=Math.min(2,ctx.replicas(id)||0),l=level(ctx,id);
  for(let i=0;i<n;i++)if(l>=(i?5:3))v+=pp[i];
 }
 return v;
}
const roomReady=(ctx,i)=>D.salas[i].ids.some(id=>level(ctx,id)&&ctx.visible(id));
const halls=(ctx,m)=>D.actividades.sala.pp*D.salas.filter((r,i)=>m.salas[i]&&roomReady(ctx,i)).length;
const recognition=ctx=>.1*(Math.floor(ctx.relicts/5)+[1,3,5,10].filter(n=>ctx.legendaries>=n).length);
const mastery=m=>D.maestria.pp*Object.values(m.maestria).reduce((a,n)=>a+Math.min(3,nat(n)),0);

/* Puntos porcentuales del bloque nuevo. Orden: términos permanentes, tope del bloque (10 pp) y, dentro
   del margen restante, la exposición especial temporal. `at` null = sin temporales. */
function parts(m,ctx,at){
 const T=D.topes,raw={
  desarrollo:Math.min(T.desarrollo,development(ctx)),series:Math.min(T.series,series(ctx)),
  replicas:Math.min(T.replicas,replicas(ctx)),salas:Math.min(T.salas,halls(ctx,m)),
  maestria:Math.min(T.maestria,mastery(m)),reconocimiento:Math.min(T.reconocimiento,recognition(ctx)),
  automata:ctx.automata?D.extensiones.automata:0
 };
 for(const k in raw)raw[k]=round(raw[k]);
 const gross=round(Object.values(raw).reduce((a,v)=>a+v,0)),permanent=Math.min(T.bloque,gross);
 const showing=at!==null&&at!==undefined&&m.especial.inicio<=at&&at<m.especial.fin;
 const temporary=showing?round(Math.max(0,Math.min(T.temporal,T.especial,T.bloque-permanent))):0;
 return {...raw,bruto:gross,permanente:round(permanent),temporal:temporary,total:round(permanent+temporary),
  recortado:round(gross-permanent),tope:T.bloque};
}
// Milisegundos de la exposición especial dentro de [desde, hasta].
const overlap=(m,from,to)=>Math.max(0,Math.min(to,m.especial.fin)-Math.max(from,m.especial.inicio));

/* ── Conocimiento por descubrir: una sola vez por identificador ──────────────────────────────── */
function pay(m,state,key,nominal,scale=D.escala){
 if(Object.hasOwn(m.pagados,key))return 0;
 const K=nominal>0?Math.max(1,Math.round(nominal*scale)):0;
 m.pagados[key]=K;state.knowledge+=K;
 return K;
}
/* ctx: catalog, discovered(id), photo (cámara expuesta), indicios (suma registrada). */
function settle(m,state,ctx){
 let total=0,n=0;
 const add=(key,value)=>{const k=pay(m,state,key,value);if(k){total+=k;n++;}};
 const complete=new Set();
 for(const [name,info] of Object.entries(D.colecciones)){
  const ids=ctx.catalog.collections.get(name)?.ids;
  if(!ids)continue;
  let seen=0;
  for(const id of ids)if(ctx.discovered(id)){
   seen++;
   add('pieza/'+id,D.kRareza[ctx.catalog.items.get(id).rarity]*(ctx.photo&&name==='Imágenes daguerrotipadas'?D.recompensas.foto:1));
  }
  if(2*seen>=ids.length)add('mitad/'+name,info.sello*D.recompensas.mitad);
  if(seen===ids.length){complete.add(name);add('sello/'+name,info.sello);}
 }
 for(const [family,list] of Object.entries(D.familias))if(list.every(c=>complete.has(c)))
  add('familia/'+family,list.reduce((a,c)=>a+D.colecciones[c].sello,0)*D.recompensas.familia);
 for(const [need,value] of D.recompensas.indicios)if(ctx.indicios>=need)add('indicios/'+need,value);
 return {K:total,n};
}
/* Series poblacionales: individuos adicionales tras publicar; la evidencia cubre hasta 20. */
function population(m,state,id,ctx){
 const p=m.poblacion;
 p.inicio[id]??=ctx.sight(id);
 const base=ctx.research?D.poblacion.conInvestigacion:D.poblacion.base;
 const evidence=Math.min(D.poblacion.evidencia,nat(ctx.evidence(id)));
 const need=base-evidence,have=Math.max(0,ctx.sight(id)-p.inicio[id]);
 return {done:Object.hasOwn(p.hecho,id),base,evidence,need,have,missing:Math.max(0,need-have)};
}
function settlePopulation(m,state,ctx){
 const done=[];
 for(const [id,published] of Object.entries(state.published||{})){
  if(!published||Object.hasOwn(m.poblacion.hecho,id))continue;
  const q=population(m,state,id,ctx);
  if(q.missing)continue;
  m.poblacion.hecho[id]=ctx.sight(id);
  state.inventory[D.poblacion.premio]=(state.inventory[D.poblacion.premio]||0)+1;
  done.push(id);
 }
 return done;
}

/* ── Gabinetes: el límite interno de cada beneficio crece con lo descubierto ─────────────────── */
function cabinetCaps(catalog,discovered){
 const box={};
 for(const [name,info] of Object.entries(D.colecciones)){
  const ids=catalog.collections.get(name)?.ids||[],b=box[info.gabinete]??={seen:0,all:0};
  b.all+=ids.length;b.seen+=ids.filter(discovered).length;
 }
 const [,half,most,all]=D.gabinete.limites,out={};
 for(const [name,{seen,all:total}] of Object.entries(box)){
  const x=total?seen/total:0;
  out[name]={seen,all:total,factor:x===1?all:x>=.75?most:x>=.5?half:1};
 }
 return out;
}
// Ajusta el modelo de MEC-05 (puro) con los límites descubiertos y la exposición destacada.
function enhance(model,{caps,featured,benefits}){
 const theme=featured&&model.themes.find(t=>t.collection===featured);
 const r4=x=>Math.round(x*10000)/10000;
 const activities={};
 for(const [id,a] of Object.entries(model.activities))activities[id]={...a,parts:[],raw:0};
 for(const b of benefits){
  const a=activities[b.activity],box=model.cabinets[b.cabinet],max=b.max*(caps[b.cabinet]?.factor||1);
  const extra=theme&&theme.cabinet===b.cabinet?Math.max(0,Math.min(D.gabinete.temaTope,theme.bonus*D.gabinete.tema)-theme.bonus):0;
  const pieces=r4(Math.min(max,box.points*b.perPoint)),themes=r4(Math.min(max,(box.themeBonus+extra)*b.themeScale));
  const value=r4(pieces+themes);
  if(value>0)a.parts.push({benefit:b.id,cabinet:b.cabinet,pieces,themes,value});
  a.raw=r4(a.raw+value);
 }
 for(const a of Object.values(activities)){a.total=r4(Math.min(a.raw,a.cap));a.capped=a.raw>a.cap;}
 return {...model,activities,featured:theme?featured:null};
}

root.AtlasB8=Object.freeze({data:D,H,DAY,fresh,normalize,parts,overlap,development,series,replicas,halls,recognition,mastery,roomReady,
 pay,settle,population,settlePopulation,cabinetCaps,enhance});
})(typeof globalThis!=='undefined'?globalThis:this);
