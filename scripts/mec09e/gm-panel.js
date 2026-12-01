// Este cuerpo se inserta únicamente en el artefacto GM.
const gmRestoreOriginal=window.AtlasSaveBridge.restoreGame;
window.AtlasSaveBridge.restoreGame=function(candidate){
 if(!candidate||!acceptsSaveChannel(candidate))throw new Error('Se requiere una partida GM válida.');
 const previous=gmOffset;
 gmSetOffset(candidate.gmTest.offset);
 try{return gmRestoreOriginal.call(this,candidate);}catch(error){gmSetOffset(previous);throw error;}
};
function gmRealSightings(){return Object.values(state.sightings).reduce((sum,count)=>sum+count,0);}
const gmErrorLog=[];
const gmPointKey=STORAGE_KEY+'_checkpoint';
const gmSleep=()=>new Promise(resolve=>setTimeout(resolve,0));
let gmBusy=false,gmCancelled=false,gmRevision='local';
const gmSearchLimit=500;

function gmRecord(action,detail={}){
 state.gmTest.log.push({action,at:Date.now(),...detail});
 state.gmTest.log=state.gmTest.log.slice(-60);
}
function gmAtomic(action,change){
 const ok=tradeTransaction3300(()=>{
  const detail=change();
  if(detail===false)return false;
  gmRecord(action,detail);
  return true;
 });
 if(!ok)throw new Error('Operación rechazada o guardado fallido. Se conserva el último estado confirmado.');
}
function gmDraw(){renderCounters();renderPanel();updateFieldOutput();}
function gmIssue(error){
 gmErrorLog.push(String(error?.message||error).slice(0,180));
 if(gmErrorLog.length>8)gmErrorLog.shift();
}

function gmAddSynthetic(){
 gmAtomic('GM-01',()=>{
  if(!Number.isSafeInteger(state.gmTest.synthetic+500))return false;
  state.gmTest.synthetic+=500;
  return {synthetic:500};
 });
}

function gmCounts(){
 return {
  sightings:gmRealSightings(),species:Object.values(state.discovered).filter(Boolean).length,
  relics:Object.keys(state.museum.relicts).length,legendary:Object.keys(state.legendaryFound||{}).length,
  records:Object.keys(state.naturalRecords?.records||{}).length,knowledge:state.knowledge,
  inventory:{...state.inventory}
 };
}

function gmSearchResult(before,after,count){
 const gains=Object.fromEntries(Object.entries(after.inventory).map(([id,n])=>[id,n-(before.inventory[id]||0)]).filter(([,n])=>n>0));
 const pieces=globalThis.AtlasMEC03Catalog.pieces;
 return {count,sightings:after.sightings-before.sightings,knowledge:after.knowledge-before.knowledge,
  species:after.species-before.species,relics:after.relics-before.relics,legendary:after.legendary-before.legendary,
  records:after.records-before.records,items:Object.fromEntries(Object.entries(gains).filter(([id])=>!pieces[id])),
  collectibles:Object.fromEntries(Object.entries(gains).filter(([id])=>pieces[id]))};
}

async function gmSearches(){
 if(deepRegionIndex3330.has(state.currentRegion)){
  throw new Error('Esta región requiere sondeos temporizados. Inícialos en Campo y liquídalos con GM-04.');
 }
 const initial=gmCounts();
 let performed=0;
 let failure;
 while(performed<gmSearchLimit&&!gmCancelled){
  const batch=Math.min(gmSearchLimit-performed,10);
  try{
   gmAtomic('GM-02 lote',()=>{
    const before=gmCounts();
    batchingOffline=true;
    try{for(let i=0;i<batch;i++)encounter('manual',Date.now(),false);}
    finally{batchingOffline=false;}
    return gmSearchResult(before,gmCounts(),batch);
   });
  }catch(error){failure=error;break;}
  performed+=batch;
  gmStatus.textContent='Búsquedas confirmadas: '+performed+'/'+gmSearchLimit;
  await gmSleep();
 }
 const summary=gmSearchResult(initial,gmCounts(),performed);
 gmResult.textContent=JSON.stringify(summary,null,2);
 if(failure)throw failure;
 gmAtomic('GM-02 resumen',()=>({cancelled:gmCancelled,...summary}));
}

async function gmJump(hours){
 if(![1,8,24,72,168].includes(hours))throw new Error('Salto temporal no válido.');
 const previous=gmOffset,offset=previous+hours*3600000;
 if(offset>gmMaxOffset)throw new Error('Límite del calendario de pruebas alcanzado.');
 try{
  gmAtomic('GM-03',()=>{
   gmSetOffset(offset);
   state.gmTest.offset=offset;
   tick();
   return {hours};
  });
 }catch(error){gmSetOffset(previous);throw error;}
}

function gmJobs(snapshot=state){
 const sets=[
  ['voyage','Expedición',snapshot.voyages],['trade','Ruta comercial',snapshot.commerce?.jobs],
  ['dig','Excavación',snapshot.museum.excavations],['relict','Prospección documental',snapshot.museum.relictSurveys],
  ['prospection','Prospección regional',snapshot.prospections?.jobs],['deep','Sondeo',snapshot.deepSurvey?.jobs]
 ];
 return sets.flatMap(([kind,label,jobs])=>(jobs||[]).map(job=>({kind,label,job})));
}

function gmSettle(key){
 const selected=gmJobs().find(({kind,job})=>kind+'|'+job.id===key);
 if(!selected)throw new Error('Selecciona una actividad pendiente.');
 const {kind,job}=selected,now=Date.now();
 gmAtomic('GM-04',()=>{
  if(job.endAt>now){
   if(kind==='trade')job.startedAt-=job.endAt-now;
   job.endAt=now;
  }
  const settlers={voyage:()=>finishVoyage(job.id),trade:()=>settleTrade3300(now),
   dig:()=>collectExcavation(job.id,now),relict:()=>collectRelictSurvey(job.id,now),
   prospection:()=>globalThis.AtlasMEC03Actions.collectProspection(job.id,now),
   deep:()=>processDeep3330(now)};
  settlers[kind]();
  return gmJobs().some(entry=>entry.kind===kind&&entry.job.id===job.id)?false:{kind,id:job.id};
 });
}

function gmResource(id){
 if(id==='money'||id==='knowledge')return state[id];
 if(!Object.hasOwn(ITEMS,id))throw new Error('Recurso desconocido. Elige un identificador del inventario.');
 return state.inventory[id]||0;
}

function gmSetResource(id,input){
 const previous=gmResource(id),amount=Number(input);
 if(input===''||!Number.isSafeInteger(amount)||amount<0||amount>1e9)throw new Error('Cantidad: entero entre 0 y 1.000.000.000.');
 if(!window.confirm(id+' · Actual: '+previous+' · Nueva: '+amount+' ¿Aplicar?'))return false;
 gmAtomic('GM-05',()=>{
  if(id==='money'||id==='knowledge')state[id]=amount;
  else{
   const exhibited=Object.values(state.museum.cabinets||{}).flat().filter(piece=>piece===id).length;
   if(amount<exhibited||amount===0&&Object.values(state.equipment).includes(id))return false;
   if(amount>previous)addInventory(id,amount-previous);
   else state.inventory[id]=amount;
  }
  return {id,previous,amount};
 });
 return true;
}

function gmUnlock(kind,id){
 const action={
  region:()=>{
   const region=REGIONS.find(r=>r.id===id);
   if(!region||!regionRequirementsMet(region))return false;
   if(!regionAccessible(region))unlockRegion(id);
   if(!regionAccessible(region))return false;
   setRegion(id);
   return state.currentRegion===id;
  },
  research:()=>buyNode(id),
  society:()=>globalThis.AtlasMEC04Actions.ascend(),
  camp:()=>globalThis.AtlasCampMEC02Actions.upgrade(id),
  museum:()=>expandMuseum(),
  voyage:()=>sail(id),
  dig:()=>startExcavation(id)
 }[kind];
 if(typeof action!=='function'||!Object.hasOwn({region:1,research:1,society:1,camp:1,museum:1,voyage:1,dig:1},kind))throw new Error('Acción desconocida.');
 gmAtomic('GM-06',()=>{
  const wing=state.museum.wing;
  const changed=action();
  return (kind==='museum'?state.museum.wing!==wing:changed)?{kind,id}:false;
 });
}

async function gmScenario(name){
 if(!['inicial','intermedia','avanzada','final','casi'].includes(name))throw new Error('Escenario desconocido.');
 if(!window.confirm('¿Restaurar el escenario GM «'+name+'»? Puedes crear un punto de prueba antes.'))return false;
 let next;
 if(name==='inicial')next=initialState();
 else{
  const response=await fetch('gm-'+(name==='casi'?'final':name)+'.json');
  if(!response.ok)throw new Error('No se pudo abrir la partida de referencia.');
  next=await response.json();
 }
 const now=Date.now();
 // Las actividades de la referencia conservan su espera relativa al iniciar el escenario.
 const delta=now-next.lastTick;
 if(Number.isFinite(delta)){
  for(const {job} of gmJobs(next)){
   for(const key of ['startedAt','endAt'])if(Number.isFinite(job[key]))job[key]+=delta;
  }
 }
 next.lastTick=now;
 next.autoPending=[];
 next.gmTest={...gmFresh(),scenario:name,log:[{action:'GM-06 escenario',at:now,scenario:name}]};
 if(name==='casi'){
  const catalog=globalThis.AtlasBeta560Actions.catalog;
  const missing=catalog.pieces.filter(id=>!next.collectionRegistry.pieces[id]);
  for(const id of missing.slice(1)){
   next.inventory[id]=Math.max(1,next.inventory[id]||0);
   globalThis.AtlasMEC01.recordPiece(next,catalog,id,1,'otros',now);
  }
 }
 window.AtlasSaveBridge.restoreGame(next);
 return true;
}

function gmCheckpoint(restore){
 if(restore){
  const raw=localStorage.getItem(gmPointKey);
  if(!raw)throw new Error('Todavía no se ha creado un punto de prueba.');
  if(!window.confirm('¿Restaurar el punto de prueba GM?'))return false;
  window.AtlasSaveBridge.restoreGame(JSON.parse(raw));
 }else{
  if(!persist({verify:true}))throw new Error('El guardado de origen no se pudo verificar.');
  const raw=localStorage.getItem(STORAGE_KEY);
  localStorage.setItem(gmPointKey,raw);
  if(localStorage.getItem(gmPointKey)!==raw)throw new Error('El punto de prueba no se pudo verificar.');
 }
 return true;
}

function gmValidate(){
 const bad=[];
 if(!acceptsSaveChannel(state)||state.gmTest.offset!==gmOffset)bad.push('Canal o reloj');
 if(!REGIONS.some(region=>region.id===state.currentRegion)||!state.regionUnlocked[state.currentRegion])bad.push('Región');
 if(![state.money,state.knowledge,state.prestige].every(n=>Number.isFinite(n)&&n>=0))bad.push('Recursos');
 if(Object.values(state.inventory).some(n=>!Number.isFinite(n)||n<0))bad.push('Inventario');
 if(Object.keys(state.sightings).some(id=>!Object.hasOwn(SPECIES,id)))bad.push('Avistamientos');
 for(const id of Object.keys(state.camp.levels)){
  const level=state.camp.levels[id];
  if(!globalThis.AtlasCampMEC02.facility(id)||!Number.isInteger(level)||level<1||level>5)bad.push('Instalación '+id);
 }
 const jobs=gmJobs();
 if(jobs.some(x=>!Number.isFinite(x.job.endAt))||new Set(jobs.map(x=>x.kind+'|'+x.job.id)).size!==jobs.length)bad.push('Actividades');
 return bad;
}

function gmSnapshot(){
 const count=gmCounts();
 const collections=globalThis.AtlasBeta560Actions.catalog.collections;
 const completed=[...collections.values()].filter(c=>c.ids.every(id=>state.collectionRegistry.pieces[id])).length;
 return {
  version:document.querySelector('meta[name="atlas-version"]')?.content,revision:gmRevision,mode:'GM',
  scenario:state.gmTest.scenario,at:new Date().toISOString(),
  elapsedHours:Math.max(0,+( (Date.now()-state.gmTest.startedAt)/3600000 ).toFixed(2)),
  virtualHours:gmOffset/3600000,region:currentRegion().name,
  continents:[...new Set(REGIONS.filter(regionAccessible).map(r=>r.continent))],
  money:state.money,knowledge:state.knowledge,sightings:count.sightings,synthetic:state.gmTest.synthetic,
  species:count.species,monographs:Object.values(state.published).filter(Boolean).length,
  society:state.society.rank,camp:state.camp.levels,
  collections:{pieces:Object.keys(state.collectionRegistry.pieces).length,completed,total:collections.size},
  museum:{wing:state.museum.wing,relicts:count.relics,exhibits:Object.keys(state.museum.exhibits).length},
  activities:gmJobs().map(({kind,job})=>({kind,id:job.id,endAt:job.endAt})),
  storage:{healthy:!unreadableSave&&!storageFault,verified:window.AtlasSaveBridge.verifySavedGame()},
  validation:gmValidate()
 };
}

function gmDiagnosticExport(){
 const data={format:'el-gran-atlas-gm-diagnostic',snapshot:gmSnapshot(),actions:state.gmTest.log};
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
 const link=document.createElement('a');link.href=url;link.download='gran-atlas-diagnostico-gm.json';link.click();
 setTimeout(()=>URL.revokeObjectURL(url),10000);
}

const gmLauncher=document.createElement('button');
gmLauncher.id='gm-open';
gmLauncher.type='button';
gmLauncher.textContent='GM';
gmLauncher.title='Partida Game Master';
gmLauncher.setAttribute('aria-label','Abrir panel Game Master');
gmLauncher.setAttribute('aria-haspopup','dialog');
gmLauncher.setAttribute('aria-controls','gm-panel');
const gmPanel=document.createElement('dialog');
gmPanel.id='gm-panel';gmPanel.setAttribute('aria-labelledby','gm-title');
gmPanel.innerHTML=`
<header><h2 id="gm-title">Game Master</h2><button type="button" data-gm="close">Cerrar</button></header>
<p id="gm-build-label"></p>
<p>Partida de prueba aislada. Sus recompensas, logros y descubrimientos solo existen en Game Master.</p>
<p role="status" id="gm-status"></p>
<details open><summary>Diagnóstico</summary><pre id="gm-diagnostics"></pre></details>
<fieldset><legend>Campo</legend><button type="button" data-gm="synthetic">Añadir 500 avistamientos artificiales</button>
<button type="button" data-gm="search">Ejecutar 500 búsquedas reales</button>
<button type="button" data-gm="cancel" disabled>Detener búsquedas</button><pre id="gm-result"></pre></fieldset>
<fieldset><legend>Reloj y actividades</legend>
<button type="button" data-gm="jump" data-hours="1">1 h</button><button type="button" data-gm="jump" data-hours="8">8 h</button>
<button type="button" data-gm="jump" data-hours="24">24 h</button><button type="button" data-gm="jump" data-hours="72">72 h</button>
<button type="button" data-gm="jump" data-hours="168">7 días</button>
<label>Actividad <select id="gm-job"></select></label><button type="button" data-gm="settle">Finalizar actividad seleccionada</button></fieldset>
<fieldset><legend>Recursos de prueba</legend>
<label>Recurso <input id="gm-resource" list="gm-resources" placeholder="money, knowledge o ID del objeto"></label><datalist id="gm-resources"></datalist>
<label>Cantidad nueva <input id="gm-quantity" type="number" min="0" max="1000000000"></label>
<button type="button" data-gm="resource">Revisar y aplicar</button></fieldset>
<fieldset><legend>Progresión y escenarios</legend>
<label>Acción <select id="gm-unlock-kind"><option value="region">Región y viaje</option><option value="research">Investigación</option>
<option value="society">Ascenso de Sociedad</option><option value="camp">Mejora de instalación</option><option value="museum">Ampliación del Museo</option>
<option value="voyage">Zarpar expedición</option><option value="dig">Iniciar excavación</option></select></label>
<label>Destino <select id="gm-unlock-id"></select></label>
<button type="button" data-gm="unlock">Comprobar requisitos y ejecutar</button>
<label>Escenario <select id="gm-scenario"><option value="inicial">Inicial</option><option value="intermedia">Intermedia</option>
<option value="avanzada">Avanzada</option><option value="final">Final</option><option value="casi">Casi completada</option></select></label>
<button type="button" data-gm="scenario">Cargar o reiniciar escenario</button></fieldset>
<fieldset><legend>Restauración</legend>
<button type="button" data-gm="checkpoint">Guardar punto de prueba</button><button type="button" data-gm="restore">Restaurar punto de prueba</button>
<button type="button" data-gm="export">Exportar diagnóstico</button><button type="button" data-gm="inspect">Actualizar diagnóstico</button>
<details><summary>Registro cronológico</summary><pre id="gm-history"></pre></details></fieldset>`;
document.getElementById('saveManagerOpen').before(gmLauncher);
document.body.append(gmPanel);
const gmElement=id=>gmPanel.querySelector('#gm-'+id);
gmElement('build-label').textContent='Partida GM · V'+document.querySelector('meta[name="atlas-version"]').content+' Beta';
const gmStatus=gmElement('status'),gmResult=gmElement('result');
const gmOptions=(select,rows)=>select.replaceChildren(...rows.map(([value,label])=>new Option(label,value)));
const gmTargets={
 region:()=>REGIONS.map(r=>[r.id,r.name]),research:()=>RESEARCH_NODES.map(r=>[r.id,r.name]),
 society:()=>[['','Siguiente rango']],camp:()=>globalThis.AtlasCampMEC02.FACILITIES.map(r=>[r.id,r.name]),
 museum:()=>[['','Siguiente capacidad']],voyage:()=>VOYAGES.map(r=>[r.id,r.name]),dig:()=>MUSEUM_DIG_SITES.map(r=>[r.id,r.name])
};
function gmRefresh(){
 gmElement('diagnostics').textContent=JSON.stringify({...gmSnapshot(),recentErrors:gmErrorLog},null,2);
 gmElement('history').textContent=JSON.stringify(state.gmTest.log,null,2);
 const jobs=gmElement('job'),selected=jobs.value;
 gmOptions(jobs,[['','Selecciona una actividad'],...gmJobs().map(({kind,label,job})=>[kind+'|'+job.id,label+' · '+(job.type||job.site||job.route||job.method||job.id)])]);
 if([...jobs.options].some(option=>option.value===selected))jobs.value=selected;
}
gmOptions(gmElement('resources'),[['money','Libras'],['knowledge','Conocimiento'],...Object.entries(ITEMS).map(([id,item])=>[id,item.name])]);
function gmRefreshTargets(){gmOptions(gmElement('unlock-id'),gmTargets[gmElement('unlock-kind').value]());}
gmElement('unlock-kind').addEventListener('change',gmRefreshTargets);gmRefreshTargets();
gmLauncher.addEventListener('click',()=>{gmPanel.showModal();gmRefresh();});
const gmActions={
 synthetic:gmAddSynthetic, search:gmSearches, jump:button=>gmJump(Number(button.dataset.hours)),
 settle:()=>gmSettle(gmElement('job').value),resource:()=>gmSetResource(gmElement('resource').value.trim(),gmElement('quantity').value),
 unlock:()=>gmUnlock(gmElement('unlock-kind').value,gmElement('unlock-id').value),
 scenario:()=>gmScenario(gmElement('scenario').value),checkpoint:()=>gmCheckpoint(false),restore:()=>gmCheckpoint(true),
 export:gmDiagnosticExport,inspect:gmRefresh
};
gmPanel.addEventListener('click',async event=>{
 const button=event.target.closest('button[data-gm]');
 if(!button)return;
 const id=button.dataset.gm;
 if(id==='cancel'){gmCancelled=true;return;}
 if(gmBusy)return;
 if(id==='close'){gmPanel.close();return;}
 if(!Object.hasOwn(gmActions,id))return;
 gmBusy=true;gmCancelled=false;
 const controls=[...gmPanel.querySelectorAll('button, select, input')];
 controls.forEach(control=>control.disabled=true);
 if(id==='search')gmPanel.querySelector('[data-gm="cancel"]').disabled=false;
 gmStatus.textContent='Procesando…';
 try{
  const result=await gmActions[id](button);
  gmStatus.textContent=result===false?'Cancelada.':gmCancelled?'Búsquedas detenidas; lotes confirmados guardados.':'Operación completada.';
  if(id!=='inspect'&&id!=='export')gmDraw();
 }catch(error){gmIssue(error);gmStatus.textContent=error.message;}
 finally{
  gmBusy=false;
  controls.forEach(control=>control.disabled=control.dataset.gm==='cancel');
  gmRefresh();
 }
});
gmPanel.addEventListener('cancel',event=>{if(gmBusy){event.preventDefault();gmCancelled=true;}});
window.addEventListener('error',event=>gmIssue(event.error||event.message));
window.addEventListener('unhandledrejection',event=>gmIssue(event.reason));
fetch('preview-mec09d.json').then(r=>r.json()).then(info=>{gmRevision=info.sourceCommit;}).catch(()=>{});
