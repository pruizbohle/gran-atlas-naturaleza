/* MEC-09E · Claves de presentación y preferencia local. */
(function(root){
 'use strict';
 const storageKey='gran_atlas_language_v570';
 const labels=Object.freeze({
  atlas:['Atlas','Atlas'],field:['Campo','Field'],journal:['Cuaderno','Journal'],bestiary:['Bestiario','Bestiary'],
  research:['Investigación','Research'],society:['Sociedad','Society'],camp:['Campamento','Camp'],
  inventory:['Inventario','Inventory'],museum:['Museo','Museum'],expeditions:['Expediciones','Expeditions'],
  menu:['Menú','Menu'],mobileNav:['Navegación móvil','Mobile navigation'],profile:['Perfil','Profile'],
  profileTitle:['Perfil del naturalista','Naturalist profile'],settings:['Configuración','Settings'],
  preferences:['Preferencias','Preferences'],language:['Idioma','Language'],gameLanguage:['Idioma del juego','Game language'],
  languageNote:['Los textos pendientes se muestran en español.','Text that has yet to be translated appears in Spanish.'],
  saveProfile:['Guardar perfil','Save profile'],savedProfile:['Perfil guardado en esta partida.','Profile saved in this game.'],
  about:['Acerca de','About'],aboutAtlas:['Sobre El Gran Atlas','About El Gran Atlas'],statistics:['Estadísticas','Statistics'],
  statsTitle:['Estadísticas de tu expedición','Your expedition statistics'],name:['Nombre del naturalista','Naturalist name'],
  portrait:['Retrato del naturalista','Naturalist portrait'],save:['Guardar','Save'],close:['Cerrar','Close'],
  cancel:['Cancelar','Cancel'],confirm:['Confirmar','Confirm'],open:['Abrir','Open'],back:['Volver','Back'],
  next:['Siguiente','Next'],previous:['Anterior','Previous'],continue:['Continuar','Continue'],
  search:['Buscar','Search'],filter:['Filtrar','Filter'],filters:['Filtros','Filters'],reset:['Restablecer','Reset'],
  all:['Todas','All'],allMasculine:['Todos','All'],available:['Disponible','Available'],
  blocked:['Bloqueada','Locked'],requirements:['Requisitos','Requirements'],locked:['No disponible','Unavailable'],
  settingsSave:['Guardado y respaldos','Saves and backups'],version:['Versión','Version'],
  saveRestore:['Guardar y restaurar','Save and restore'],autoSave:['Guardado local automático; el progreso offline se procesa hasta 8 horas.','Automatic local saves. Up to eight hours of offline progress are processed.'],
  export:['Exportar partida','Export game'],import:['Importar partida','Import game'],chooseFile:['Seleccionar archivo','Choose file'],
  openFile:['Abrir archivo del teléfono','Open a file from this device'],backup:['Respaldos','Backups'],
  share:['Compartir respaldo','Share backup'],bkpRecovery:['Respaldo y recuperación de partida','Game backup and recovery'],
  updates:['Buscar actualizaciones','Check for updates'],openUpdater:['Abrir el actualizador','Open the updater'],
  resources:['Recursos','Resources'],money:['Libras','Pounds'],knowledge:['Conocimiento','Knowledge'],
  prestige:['Prestigio','Prestige'],equipment:['Equipo','Equipment'],animals:['Animales','Animals'],
  workshop:['Taller','Workshop'],inventoryWorkshop:['Inventario y Taller','Inventory and Workshop'],
  materials:['Materiales','Materials'],collection:['Colección','Collection'],collections:['Colecciones','Collections'],
  pieces:['Coleccionables','Collectibles'],cabinet:['Gabinete del Museo','Museum cabinet'],
  cabinets:['Gabinetes','Cabinets'],exhibits:['Exposiciones','Exhibitions'],artifact:['Artefactos','Artifacts'],
  fossil:['Fósiles','Fossils'],reconstruction:['Reconstrucciones','Reconstructions'],relict:['Relictos','Relicts'],
  itemName:['Nombre del objeto','Item name'],pieceName:['Nombre de la pieza','Collectible name'],
  filtersSort:['Filtros y orden','Filters and sorting'],equip:['Equipar','Equip'],unequip:['Desequipar','Unequip'],
  found:['Descubiertas','Discovered'],unfound:['Sin descubrir','Undiscovered'],pending:['Pendientes','Pending'],
  craft:['Fabricar','Craft'],study:['Estudiar','Study'],show:['Exponer','Display'],withdraw:['Retirar','Withdraw'],
  fieldAction:['Observar fauna','Observe wildlife'],fieldActionName:['Observa fauna','Observe wildlife'],
  fieldJournal:['Cuaderno de campo','Field journal'],fieldHelp:['Explora con ayuda de naturalistas','Explore with naturalists'],
  fieldStart:['Sigue los rastros','Follow the tracks'],noSighting:['Sin avistamiento','No sighting'],
  habitat:['Hábitat','Habitat'],time:['Horario','Time of day'],season:['Estación','Season'],environment:['Entorno','Environment'],
  fieldDiary:['Diario','Diary'],forest:['Bosque','Forest'],grassland:['Pradera','Grassland'],river:['Río','River'],
  dawn:['Amanecer','Dawn'],day:['Día','Day'],dusk:['Atardecer','Dusk'],night:['Noche','Night'],
  spring:['Primavera','Spring'],summer:['Verano','Summer'],autumn:['Otoño','Autumn'],winter:['Invierno','Winter'],
  atlasCurrent:['Mi ubicación','My location'],region:['Región','Region'],regions:['Regiones','Regions'],
  continent:['Continente','Continent'],unlock:['Desbloquear','Unlock'],travel:['Viajar','Travel'],goField:['Viajar a Campo','Travel to Field'],
  europe:['Europa','Europe'],asia:['Asia','Asia'],africa:['África','Africa'],americaNorth:['Norteamérica','North America'],
  americaSouth:['Sudamérica','South America'],oceania:['Oceanía','Oceania'],poles:['Polos','Poles'],oceans:['Océanos','Oceans'],
  fieldNotes:['Cuaderno del naturalista','Naturalist journal'],searchSpecies:['Buscar especie','Find a species'],
  catalog:['Catálogo','Catalogue'],observations:['Observaciones','Observations'],zoology:['Registro zoológico','Zoological record'],
  specimens:['Especímenes','Specimens'],scientificName:['Nombre científico','Scientific name'],
  naturalistBestiary:['Bestiario del naturalista','Naturalist bestiary'],searchName:['Buscar nombre común o científico','Search common or scientific name'],
  unknown:['No identificado','Unidentified'],monographs:['Monografías','Monographs'],
  zoologicalResearch:['Instituto de Historia Natural','Institute of Natural History'],
  exploration:['Exploración','Exploration'],naturalism:['Naturalismo','Natural history'],researchProject:['Investigar proyecto','Research project'],
  researched:['Investigada','Researched'],explorationProjects:['Proyectos de Exploración','Exploration projects'],
  project:['Proyecto','Project'],researchStatus:['Estado','Status'],select:['Seleccionar','Select'],
  shipyard:['Astillero','Shipyard'],caravan:['Caravana','Caravan'],dig:['Excavaciones','Excavations'],
  survey:['Prospecciones','Surveys'],shop:['Tienda','Shop'],campBack:['Volver al Campamento','Back to Camp'],
  campOverview:['Elige una instalación para preparar tu próxima salida.','Choose a facility to prepare your next expedition.'],
  campPlan:['Plano del Campamento','Camp map'],campLevel:['Nivel máximo alcanzado.','Maximum level reached.'],
  campFunctions:['Funciones disponibles','Available functions'],campJobs:['Actividades','Activities'],
  museumNatural:['Museo de Historia Natural','Natural History Museum'],museumCabinets:['Gabinetes de colección','Collection cabinets'],
  museumChoose:['Elegir piezas','Choose collectibles'],museumShown:['Expuestas','On display'],
  museumWithdraw:['Retirar de la vitrina','Remove from display'],
  museumSamples:['Muestras zoológicas','Zoological specimens'],museumViewSamples:['Ver muestras zoológicas','View zoological specimens'],
  museumCabinetEffects:['Efectos de los gabinetes','Cabinet effects'],museumCapacityEffects:['Capacidad y efectos del Museo','Museum capacity and effects'],
  museumSources:['Procedencia y obtención','Provenance and sources'],museumRecipeMaterials:['Materiales de la receta','Recipe materials'],
  museumCosts:['Coste y requisitos','Cost and requirements'],
  museumInfo:['Más información','More information'],museumExhibitions:['Exposiciones temáticas','Themed exhibitions'],
  societyTitle:['Real Sociedad de Historia Natural','Royal Society of Natural History'],
  funding:['Subvenciones','Grants'],publications:['Publicaciones','Publications'],commissions:['Encargos','Commissions'],
  achievements:['Logros','Achievements'],rank:['Rango','Rank'],events:['Eventos','Events'],grant:['Solicitar subvención','Request a grant'],
  commerce:['Comercio','Trade'],voyages:['Expediciones científicas','Scientific expeditions'],
  depart:['Zarpar','Depart'],collect:['Recoger','Collect'],inProgress:['En curso','In progress'],completed:['Completada','Completed'],
  rewards:['Recompensas','Rewards'],
  gmBadge:['PARTIDA GM · Game Master','GM GAME · Game Master'],
  gmInfo:['Partida de prueba aislada. Sus recompensas, logros y descubrimientos solo existen en Game Master.','Isolated test game. Its rewards, achievements and discoveries only exist in Game Master.'],
  gmDiagnostics:['Diagnóstico','Diagnostics'],gmSynthetic:['Añadir 500 avistamientos artificiales','Add 500 artificial sightings'],
  gmSearch:['Ejecutar 500 búsquedas reales','Run 500 field searches'],gmStop:['Detener búsquedas','Stop searches'],
  gmClock:['Reloj y actividades','Clock and activities'],gmFinish:['Finalizar actividad seleccionada','Finish selected activity'],
  gmResources:['Recursos de prueba','Test resources'],gmQuantity:['Cantidad nueva','New amount'],gmApply:['Revisar y aplicar','Review and apply'],
  gmProgression:['Progresión y escenarios','Progress and scenarios'],gmScenario:['Escenario','Scenario'],
  gmLoad:['Cargar o reiniciar escenario','Load or restart scenario'],gmCheckpoint:['Guardar punto de prueba','Save checkpoint'],
  gmRestore:['Restaurar punto de prueba','Restore checkpoint'],gmExport:['Exportar diagnóstico','Export diagnostics'],
  gmRefresh:['Actualizar diagnóstico','Refresh diagnostics'],gmHistory:['Registro cronológico','Action log'],
  gmDone:['Operación completada.','Action completed.'],gmCancelled:['Cancelada.','Cancelled.'],
  gmProcessing:['Procesando…','Processing…'],gmActivity:['Actividad','Activity'],gmRestoreLabel:['Restauración','Restore'],
  gmInitial:['Inicial','Initial'],gmIntermediate:['Intermedia','Intermediate'],gmAdvanced:['Avanzada','Advanced'],
  gmFinal:['Final','Final'],gmAlmost:['Casi completada','Nearly complete'],gmWeek:['7 días','7 days']
 });
 const sourceKeys=new Map(Object.entries(labels).map(([key,[spanish]])=>[spanish,key]));
 function readLanguage(){
  try{return root.localStorage.getItem(storageKey)==='en'?'en':'es';}catch(_){return 'es';}
 }
 let current=readLanguage();
 const message=(key,fallback='')=>Object.hasOwn(labels,key)?labels[key][current==='en'?1:0]:fallback;
 const translation=(text)=>text.replace(/\S(?:[\s\S]*\S)?/,part=>message(sourceKeys.get(part),part));
 const textRecords=new WeakMap(), attrRecords=new WeakMap();
 const attrs=['aria-label','title','placeholder'];
 const scope='header,nav,button,label,summary,h1,h2,h3,h4,option,dialog,[role="dialog"],[role="status"],.frame-title,.dock-label,.stat-card';
 const excluded='script,style,pre,textarea,code,[contenteditable],.cp3430-profile-identity strong,[data-atlas-no-translate]';

 function applyText(node){
  const parent=node.parentElement;
  if(!parent||parent.closest(excluded)||!parent.closest(scope))return;
  if(parent.tagName==='OPTION'&&!parent.hasAttribute('value'))return;
  const old=textRecords.get(node);
  const source=old?.rendered===node.data?old.source:node.data;
  const rendered=translation(source);
  if(rendered!==source||old)textRecords.set(node,{source,rendered});
  if(node.data!==rendered)node.data=rendered;
 }
 function applyAttributes(element){
  const old=attrRecords.get(element)||{};
  let changed=false;
  for(const name of attrs){
   const value=element.getAttribute(name);
   if(value===null){delete old[name];continue;}
   const source=old[name]?.rendered===value?old[name].source:value;
   const rendered=translation(source);
   if(rendered!==source||old[name]){
    old[name]={source,rendered};
    changed=true;
   }
   if(rendered!==value)element.setAttribute(name,rendered);
  }
  if(changed)attrRecords.set(element,old);
  if(element.matches('select[data-atlas-language]')&&element.value!==current)element.value=current;
 }
 function apply(node){
  if(node.nodeType===3){applyText(node);return;}
  if(node.nodeType!==1||node.closest(excluded))return;
  applyAttributes(node);
  const walker=root.document.createTreeWalker(node,5);
  for(let child=walker.nextNode();child;child=walker.nextNode()){
   if(child.nodeType===3)applyText(child);
   else if(child.matches('[aria-label],[title],[placeholder],[data-atlas-language]')&&!child.closest(excluded))applyAttributes(child);
  }
 }

 function selectLanguage(language){
  if(language!=='es'&&language!=='en')return false;
  try{root.localStorage.setItem(storageKey,language);}catch(_){return false;}
  current=language;
  root.document.documentElement.lang=language;
  apply(root.document.body);
  return true;
 }
 const picker=(id)=>`<label for="${id}">Idioma del juego</label><select id="${id}" data-atlas-language aria-describedby="${id}-note"><option value="es">Español</option><option value="en">English</option></select><p id="${id}-note">Los textos pendientes se muestran en español.</p>`;
 const api=Object.freeze({message,language:()=>current,selectLanguage,picker});
 root.AtlasI18n=api;
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(!root.document?.createTreeWalker||typeof root.MutationObserver!=='function')return;

 function connect(){
  root.document.documentElement.lang=current;
  apply(root.document.body);
  new root.MutationObserver(records=>{
   for(const change of records){
    if(change.type==='childList'){
     for(const node of change.addedNodes){
      if(current==='en'||node.nodeType===1&&node.querySelector('[data-atlas-language]'))apply(node);
     }
    }else if(change.type==='characterData'){
     if(current==='en'||textRecords.has(change.target))applyText(change.target);
    }else if(current==='en'||attrRecords.has(change.target))applyAttributes(change.target);
   }
  }).observe(root.document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
  root.document.addEventListener('change',event=>{
   const control=event.target;
   if(!control.matches?.('select[data-atlas-language]'))return;
   if(!selectLanguage(control.value))control.value=current;
  });
 }
 if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',connect,{once:true});
 else connect();
})(globalThis);
