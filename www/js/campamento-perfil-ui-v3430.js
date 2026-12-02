/* Campamento y perfil 3.43.0. Presentación pura; las actividades conservan su motor original. */
(function(root){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const avatars=[['campo','Sombrero de campo','#d3a97d','#715139',0],['botanica','Botánica con lentes','#a77450','#3f4938',1],['canoso','Naturalista canoso','#d1a583','#b5afa0',2],['capucha','Cuaderno y capucha','#bc9066','#443c33',3],['cartografa','Cartógrafa de gabinete','#e1b897','#594231',4],['marino','Marino de expedición','#9a6d50','#45392f',5],['conservadora','Conservadora del Museo','#c6946e','#493d35',6],['joven','Joven naturalista','#b47b51','#2f362e',7]];
function profile(s){const p=s?.naturalistProfile3430;return {avatar:avatars.some(a=>a[0]===p?.avatar)?p.avatar:'campo',name:typeof p?.name==='string'?(validName(p.name)??''):''};}
function validName(value){if(typeof value!=='string')return null;const name=value.normalize('NFKC').trim().replace(/\s+/g,' ');return Array.from(name).length<=32&&/^[\p{L}\p{M}\p{N} .’'\-]*$/u.test(name)?name:null;}
function portrait(id){const a=avatars.find(a=>a[0]===id)||avatars[0],n=a[4];const hat=n===0?'<path d="M19 37H81L70 32 66 18H34L29 32Z" fill="#ae9567"/>':n===5?'<path d="M25 32Q50 18 75 32L71 42H28Z" fill="#375a52"/><path d="M29 36H74V43H29Z" fill="#b39966"/>':n===3?'<path d="M23 65Q19 17 51 18Q83 19 79 65L66 72 33 71Z" fill="#777b5a"/>':n===4?'<path d="M23 31Q50 8 76 31L70 39H28Z" fill="#817b59"/>':n===6?'<path d="M31 31Q50 12 69 31L76 46 26 45Z" fill="#e0d0aa"/>':'';return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(a[1])}" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="47" fill="#eee3c7" stroke="#7f8966" stroke-width="2"/><g stroke="#354c3c" stroke-width="1.8" stroke-linejoin="round"><path d="M16 95Q19 72 39 70H61Q82 74 85 95" fill="${n%2?'#6e7656':'#48634c'}"/><path d="M38 71L50 82 63 70 58 95H42Z" fill="#e9ddbc"/><path d="M45 77L49 85 46 95H56L52 85 56 77" fill="#8a6847"/>${n===3?hat:''}<path d="M31 46Q26 25 48 24Q74 24 71 48L66 63 35 63Z" fill="${a[3]}"/><path d="M32 43Q32 31 50 32Q69 32 68 45L65 63Q50 80 35 63Z" fill="${a[2]}"/><path d="M42 67V74L50 79 58 74V67" fill="${a[2]}"/><path d="M34 42Q36 25 57 30L67 41 63 31 46 25 33 34Z" fill="${a[3]}"/>${n===2?'<path d="M35 57L40 70 50 76 61 68 66 57 57 62 51 60 43 63Z" fill="#beb7a3"/>':''}${[1,4,6].includes(n)?'<g fill="none"><circle cx="41" cy="49" r="7"/><circle cx="59" cy="49" r="7"/><path d="M48 48H52"/></g>':''}<path d="M48 50L45 58H51M44 64Q50 67 56 63" fill="none"/><circle cx="41" cy="49" r="1.2" fill="#354c3c"/><circle cx="59" cy="49" r="1.2" fill="#354c3c"/>${n!==3?hat:''}<path d="M22 91H35M67 85H78" fill="none"/>${n===1?'<path d="M73 87L74 71M74 79Q65 70 66 76M74 75Q81 66 80 74" fill="none"/>':''}</g></svg>`;}
const facilities=[['shipyard','Astillero','Expediciones científicas'],['caravan','Caravana','Comercio y suministros'],['workshop','Taller','Recetas y preparación'],['excavations','Excavaciones','Yacimientos y fósiles'],['surveys','Prospecciones','Indicios de relictos']];
const facilityIcons={shipyard:'expediciones',caravan:'comercio',workshop:'taller',excavations:'excavacion',surveys:'indicios'};
function art(id){if(root.AtlasIcons530&&Object.hasOwn(facilityIcons,id))return root.AtlasIcons530.image(facilityIcons[id],96);const common='fill="none" stroke="#385342" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';const body={shipyard:'<path d="M16 66H105L91 82H34Z" fill="#b59565"/><path d="M58 17V67M58 23L91 59H58Z" fill="#eadfbe"/><path d="M53 33L31 59H53Z" fill="#d2d0ac"/><path d="M8 87Q23 81 38 87T70 87T105 87M17 73L8 60M100 69L111 52"/><path d="M7 48H26V68H7Z" fill="#7c8666"/>',caravan:'<circle cx="34" cy="78" r="11" fill="#a68a5c"/><circle cx="91" cy="78" r="11" fill="#a68a5c"/><path d="M17 64H107V72H17Z" fill="#b49461"/><path d="M23 63V42Q60 7 101 42V63Z" fill="#ddd1aa"/><path d="M38 25V62M59 21V61M81 27V61M108 70L119 74"/><path d="M49 50H68V64H49Z" fill="#8a8e66"/>',workshop:'<path d="M15 46L60 17 106 46Z" fill="#7e8768"/><path d="M23 46H98V83H23Z" fill="#ba9b6a"/><path d="M32 54H88V83H32Z" fill="#e0d3ad"/><path d="M17 65H103V72H17ZM32 72V87M91 72V87" fill="#94744c"/><path d="M45 50L56 61M48 46L61 56M68 57L78 47M78 47L85 48 85 55 80 58"/><path d="M83 20V6H94V29" fill="#a89473"/>',excavations:'<path d="M8 72L29 44 72 36 112 72V88H8Z" fill="#c6b58b"/><path d="M17 65H107M24 76H100M39 46V86M71 40V87"/><path d="M61 16L99 47M73 9L87 25 79 31 65 16Z" fill="#8a7b5b"/><path d="M45 66Q51 53 65 61L74 73 66 78 60 71 53 76Z" fill="#eee2c2"/><path d="M18 80L21 24H33"/>',surveys:'<path d="M22 81L37 27 73 29 99 82M39 27L45 80M70 29L64 80"/><path d="M25 54L86 40 95 68 34 81Z" fill="#d5c69b"/><path d="M42 51L61 52 57 67 77 69M68 46L76 52"/><circle cx="86" cy="27" r="16" fill="#ece2c4"/><circle cx="86" cy="27" r="10"/><path d="M97 39L112 54" stroke-width="6"/><path d="M6 78Q14 67 24 77M12 69V86"/>'}[id]||'';return `<svg viewBox="0 0 125 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g ${common}>${body}</g></svg>`;}
// Ancho de las siluetas por sector y etapa, en porcentaje del claro.
const buildingWidths={
 shipyard:[30,33,35,37,39],caravan:[23,26,29,32,35],workshop:[21,24,27,30,34],
 excavations:[22,26,29,34,38],surveys:[18,21,23,26,34],'central-camp':[23]
};

function artCrop(entry){
 const art=root.AtlasCampArt,measure=entry&&art.layout.measures[entry.id];
 if(!measure)return null;
 const [left,top,right,bottom]=measure.bounds;
 const width=right-left,height=bottom-top;
 return {left,top,right,bottom,width,height,ratio:384*width/(269*height)};
}

function illustration(entry, crop=artCrop(entry)){
 if(!crop)return '';
 const {left,top,width,height,ratio}=crop;
 return `<span class="cp-e1-art" style="--cp-ratio:${ratio};--cp-img-width:${100/width}%;--cp-img-left:${-100*left/width}%;--cp-img-top:${-100*top/height}%">${root.AtlasCampArt.picture(entry)}</span>`;
}

function campLabel(name, model){
 return `<span class="cp-e1-label"><strong>${esc(name)}</strong><span class="cp3430-state"><i aria-hidden="true"></i>${esc(model.label)}</span></span>`;
}

function illustratedCamp(models,summary,visual){
 const buildings=visual.zones.map(zone=>{
  const shop=zone.id==='central-camp',model=shop?{kind:'available',label:'Equipo'}:models[zone.id];
  const name=shop?'Tienda':zone.name;
  const level=shop?1:model.artLevel;
  const entry=visual.stage(zone.id,level),crop=artCrop(entry),anchor=visual.layout.zones[zone.id];
  const [pinX,pinY]=anchor.pins?.[level-1]??[(crop.left+crop.right)/2,crop.bottom];
  const pivotX=(pinX-crop.left)/crop.width,pivotY=(pinY-crop.top)/crop.height;
  const groundY=anchor.y===87?84.5:anchor.y;
  const placement=`--cp-zone-x:${anchor.x};--cp-zone-y:${(groundY-72)*1.5};--cp-target:${buildingWidths[zone.id][level-1]};--cp-ratio:${crop.ratio};--cp-pin-x:${pivotX};--cp-pin-y:${pivotY}`;
  return `<button type="button" class="${shop?'cp3430-shop':'cp3430-facility'} cp-e1-building state-${esc(model.kind)}" ${shop?'data-cp-shop':'data-cp-open="'+esc(zone.id)+'"'} data-camp-building="${esc(entry.id)}" style="${placement}" aria-label="${esc(name)}: ${esc(model.label)}">${illustration(entry,crop)}${campLabel(name,model)}</button>`;
 }).join('');
 return `<section class="cp3430-camp cp-e1-camp"><header class="cp3430-title"><h1>Campamento</h1></header>
  <div class="cp3430-plan cp-e1-plan" aria-label="Plano del Campamento" style="background-image:url(&quot;${esc(visual.url(visual.backdrop.file))}&quot;)">${buildings}</div>
  <p class="cp3430-summary" role="status">${esc(summary)}</p>
 </section>`;
}

function campLayers(models){
 const art=root.AtlasCampArt;
 if(!art)return '';
 return art.zones.map(zone=>{
  const level=zone.id==='central-camp'?1:models[zone.id]?.artLevel;
  const entry=art.stage(zone.id,level);
  const image=art.picture(entry);
  return image?'<div class="camp-art-layer" style="'+art.placement(zone,entry)+'" aria-hidden="true">'+image+'</div>':'';
 }).join('');
}
function camp(models,summary){
 const visual=root.AtlasCampArt;
 if(visual&&facilities.every(([id])=>visual.stage(id,models[id]?.artLevel)?.file))return illustratedCamp(models,summary,visual);
 const backdrop=visual?' style="background-image:url(&quot;'+esc(visual.url(visual.backdrop.file))+'&quot;)"':'';
 return `<section class="cp3430-camp"><header class="cp3430-title"><span>CENTRO DE OPERACIONES · 1842</span><h1>Campamento</h1><p>Elige una instalación para preparar tu próxima salida.</p></header><div class="cp3430-plan" aria-label="Plano del Campamento"${backdrop}>${campLayers(models)}<svg class="cp3430-paths" viewBox="0 0 600 440" aria-hidden="true"><path d="M300 210L120 85M300 210L478 85M300 210L99 285M300 210L490 285M300 210V390" fill="none" stroke="#b6a476" stroke-width="3" stroke-dasharray="3 7"/><path d="M235 230L300 145 366 230Z" fill="#d4cba3" stroke="#426044" stroke-width="2"/><path d="M300 145V230L323 230 303 175 280 230" fill="#546c4e" stroke="#426044" stroke-width="2"/><path d="M225 232H375M300 142V130" stroke="#426044" stroke-width="2"/></svg><button type="button" class="cp3430-shop" data-cp-shop aria-label="Tienda del naturalista: equipo">${root.AtlasIcons530?root.AtlasIcons530.image('campamento',96):''}<strong>Tienda</strong><span class="cp3430-state"><i aria-hidden="true"></i>Equipo</span></button>${facilities.map(([id,name,desc])=>{const m=models[id];const hasArt=visual?.stage(id,m.artLevel)?.file;const zone=hasArt&&visual.zones.find(item=>item.id===id);return `<button type="button" class="cp3430-facility cp3430-${id} state-${esc(m.kind)}${hasArt?' cp3430-illustrated':''}" data-cp-open="${id}"${zone?' style="--camp-visual-anchor:'+visual.layout.zones[id].y+'%"':''} aria-label="${name}: ${esc(m.label)}. ${desc}">${hasArt?'':art(id)}<strong>${name}</strong><span class="cp3430-state"><i aria-hidden="true"></i>${esc(m.label)}</span></button>`;}).join('')}</div><p class="cp3430-summary" role="status">${esc(summary)}</p><details class="cp3430-compact"><summary>Accesos compactos a las cinco instalaciones</summary><nav aria-label="Instalaciones">${facilities.map(([id,name])=>`<button type="button" data-cp-open="${id}">${name}<span>${esc(models[id].label)} →</span></button>`).join('')}</nav></details><p class="cp3430-note">Entrar permite consultar. Cada actividad conserva su confirmación y sus requisitos.</p></section>`;}
function section(id,level,artLevel){
 const f=facilities.find(x=>x[0]===id);
 const entry=root.AtlasCampArt?.stage(id,artLevel),picture=illustration(entry);
 return `<header class="cp3430-section${picture?' cp-e1-section':''}"><button type="button" class="cp3430-back" data-cp-back aria-label="Volver al Campamento"><span aria-hidden="true">←</span><span class="cp3430-back-label">Volver al Campamento</span></button><span>OPERACIONES DEL NATURALISTA</span><h1>${f[1]}${level?` <small class="cp3430-level">Nivel ${esc(level)}</small>`:''}</h1><p>${f[2]}</p>${picture?`<div class="cp-e1-portrait" data-camp-portrait="${esc(entry.id)}" aria-hidden="true">${picture}</div>`:''}<nav aria-label="Cambiar de instalación">${facilities.map(([key,name])=>`<button type="button" data-cp-open="${key}" aria-current="${key===id?'page':'false'}">${name}</button>`).join('')}</nav></header>`;
}

function statistics(s,c){const ids=Object.keys(c.species),known=(o,list)=>list.filter(id=>o?.[id]).length,rows=[];const add=(group,label,value,note='')=>rows.push({group,label,value,note});add('Cuaderno','Especies descubiertas',known(s.discovered,ids)+' / '+ids.length);add('Cuaderno','Monografías publicadas',known(s.published,ids));add('Cuaderno','Avistamientos acumulados',ids.reduce((n,id)=>n+Math.max(0,Number(s.sightings?.[id])||0),0));add('Territorio','Regiones desbloqueadas',c.regions.filter(r=>c.accessible(r)).length+' / '+c.regions.length);add('Territorio','Regiones visitadas registradas',known(s.regionsVisited,c.regions.map(r=>r.id)),'El registro de visitas puede ser parcial en partidas antiguas.');add('Hallazgos','Individuos legendarios',known(s.legendaryFound,c.legendary.map(r=>r.id)));add('Hallazgos','Variantes especiales registradas',ids.reduce((n,id)=>n+Object.values(s.specialFound?.[id]||{}).filter(Boolean).length,0),'Pares especie–variante conservados; no cuenta avistamientos repetidos ni reconstruye registros ausentes.');add('Operaciones','Expediciones científicas completadas',s.museum.voyagesCompleted||0);add('Operaciones','Excavaciones completadas',s.museum.excavationsCompleted||0);add('Operaciones','Prospecciones: regresos conservados',(s.museum.relictSurveyHistory||[]).length,'Historial limitado; no equivale al total de prospecciones de la partida.');add('Sociedad y Museo','Logros obtenidos',known(s.achievements?.unlocked,c.achievements.map(d=>d.id))+' / '+c.achievements.length);add('Sociedad y Museo','Colecciones catalogadas',known(s.museum.collections,c.collections.map(d=>d.id))+' / '+c.collections.length);const mounts=c.fossils.filter(d=>d.unique);add('Sociedad y Museo','Reconstrucciones montadas',known(s.museum.collections,mounts.map(d=>d.id))+' / '+mounts.length);add('Sociedad y Museo','Relictos catalogados',known(s.museum.relicts,c.relicts.map(d=>d.id))+' / '+c.relicts.length);add('Sociedad y Museo','Exposiciones acreditadas',known(s.museum.curation?.completed,c.curation.map(d=>d.id))+' / '+c.curation.length);return rows;}
function stats(rows){return '<div class="cp3430-statistics">'+[...new Set(rows.map(r=>r.group))].map(group=>`<section><h3>${esc(group)}</h3><dl>${rows.filter(r=>r.group===group).map(r=>`<div><dt>${esc(r.label)}</dt><dd>${esc(typeof r.value==='number'?r.value.toLocaleString('es-CL'):r.value)}</dd>${r.note?'<small>'+esc(r.note)+'</small>':''}</div>`).join('')}</dl></section>`).join('')+'</div>';}
function profileForm(p,title){return `<div class="cp3430-profile-identity">${portrait(p.avatar)}<div><strong>${esc(p.name||'Tu naturalista')}</strong><span>${esc(title)}</span></div></div><form id="cp3430-profile-form"><label>Nombre del naturalista <small>Opcional · hasta 32 caracteres</small><input name="naturalistName" id="cp3430-name" maxlength="40" value="${esc(p.name)}" autocomplete="off" placeholder="Tu nombre de expedición"></label><fieldset><legend>Retrato del naturalista</legend><div class="cp3430-avatars">${avatars.map(a=>`<label class="${p.avatar===a[0]?'selected':''}"><input type="radio" name="naturalistAvatar" value="${a[0]}" ${p.avatar===a[0]?'checked':''}>${portrait(a[0])}<span>${a[1]}</span></label>`).join('')}</div></fieldset><p class="cp3430-note">La partida no registra una fecha de inicio fiable. El perfil es local y viaja con el JSON de respaldo.</p><p id="cp3430-profile-status" role="status"></p><button type="button" data-cp-profile-save class="btn">Guardar perfil</button></form>`;}
function about(version,{laboratory=false}={}){return `<div class="cp3430-about"><span class="cp3430-about-mark" aria-hidden="true">✦</span><h3>El Gran Atlas de la Naturaleza</h3><p>Motor instalado: <b>${esc(version)}</b><br>${laboratory?'Laboratorio de Campamento y perfil.':'Campamento y perfil del naturalista.'}</p><p>En 1842, reúne observaciones, completa estudios y prepara expediciones para conocer la diversidad del mundo.</p><p>Es una representación lúdica de la historia natural. Algunos conocimientos y reconstrucciones exceden los recursos de la época.</p><p>El progreso se guarda localmente y admite juego offline. Exporta una copia JSON para conservarlo fuera de esta instalación.</p><p class="cp3430-note">${laboratory?'Esta copia usa datos sintéticos. ':''}Proyecto de referencia: pruizbohle/gran-atlas-naturaleza.</p></div>`;}
function normalize(s){if(!Object.hasOwn(s,'naturalistProfile3430'))return;const previous=s.naturalistProfile3430;s.naturalistProfile3430={...(previous&&typeof previous==='object'&&!Array.isArray(previous)?previous:{}),...profile(s)};}
const api={version:'3.43.0',normalize,esc,avatars,profile,validName,portrait,facilities,art,camp,section,statistics,stats,profileForm,about};root.AtlasCampProfile3430=Object.freeze(api);if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
