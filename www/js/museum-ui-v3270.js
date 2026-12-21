/* Museum presentation only. All operations are validated by the existing game. */
(function(root){
 'use strict';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const art=svg=>root.AtlasBestiaryUI.illustration(svg||'');
 const roomIcons={exhibitions:'exposiciones',samples:'muestras',fossils:'fosiles',relicts:'relictos',artifacts:'coleccionables',legendaries:'logros'};
 const icon=id=>id?root.AtlasIcons530?.image(id)||'':'';
 const rooms=[['exhibitions','Exposiciones'],['samples','Gabinetes'],['fossils','Fósiles'],['relicts','Relictos'],['artifacts','Artefactos'],['legendaries','Legendarios']];
 const button=a=>`<button type="button" class="btn ${a.alt?'alt':''}" data-action="${esc(a.action)}" ${a.token?'data-m27-token="'+esc(a.token)+'"':''} ${a.qty?'data-m27-qty="'+a.qty+'"':''} ${a.aria?'aria-label="'+esc(a.aria)+'"':''} ${a.enabled===false?'disabled':''}>${esc(a.label)}</button>`;
 const actions=items=>items.length?`<div class="m27-actions">${items.map(button).join('')}</div>`:'';
 const materials=items=>`<ul class="m27-materials">${items.map(p=>`<li class="m27-material ${p.met?'met':'missing'}"><span class="m27-material-icon" aria-hidden="true">${art(p.art)}</span><span class="m27-material-name">${esc(p.name)}</span><b aria-label="${p.have} disponibles de ${p.need} necesarios">${p.have}/${p.need}</b><i aria-label="${p.met?'Requisito cumplido':'Requisito pendiente'}">${p.met?'✓':'○'}</i></li>`).join('')}</ul>`;
 function relictDetails(p){return p.details?.length?'<dl class="m27-relict-details">'+p.details.map(row=>'<div><dt>'+esc(row.label)+'</dt><dd>'+esc(row.value)+'</dd></div>').join('')+'</dl>':'';}
 function relictLeads(count){return `<div class="m27-leads" aria-label="${count} de 3 indicios">${[0,1,2].map(i=>`<span class="${i<count?'known':''}" aria-hidden="true">${i<count?'✦':'○'}</span>`).join('')}<small>${count}/3 indicios</small></div>`;}
 function relictArt(p){return '<div class="m27-relict-art m27-art">'+(p.art?art(p.art):'<span class="m27-question" aria-hidden="true">?</span>')+'</div>';}
 function relictSummary(p){return (p.latin?'<p class="m27-relict-latin"><i>'+esc(p.latin)+'</i></p>':'')+'<p class="m27-relict-status"><span class="m27-tag">'+esc(p.status)+'</span></p>';}
 function relictPlate(p){
  const title=p.open?`<button type="button" class="m27-relict-title" data-action="m27-open" data-m27-token="${esc(p.token)}" aria-haspopup="dialog" aria-label="Consultar ${esc(p.name)}">${esc(p.name)}</button>`:esc(p.name);
  return `<article class="m27-piece m27-relict ${p.owned?'owned':'pending'}" data-m27-card="${esc(p.token)}"><div class="m27-relict-content"><h3>${title}</h3>${relictArt(p)}${relictSummary(p)}${relictLeads(p.leads)}${relictDetails(p)}${p.description?'<p class="m27-relict-description">'+esc(p.description)+'</p>':''}</div>${actions(p.actions)}</article>`;
 }
 function plate(p,{compact=false,mount=false}={}){return `<article class="m27-piece ${p.owned?'owned':'pending'}" data-m27-card="${esc(p.token)}"><${p.open?'button':'div'} ${p.open?'type="button" data-action="m27-open" data-m27-token="'+esc(p.token)+'" aria-haspopup="dialog"':''} class="m27-plate" ${p.open?'aria-label="Consultar '+esc(p.name)+'"':''}><span class="m27-art ${p.silhouette?'silhouette':''}">${p.art?art(p.art):'<span class="m27-question" aria-hidden="true">?</span>'}</span><strong>${esc(p.displayName||p.name)}</strong>${!compact&&p.latin?'<em>'+esc(p.latin)+'</em>':''}<span class="m27-tag">${esc(p.status)}</span></${p.open?'button':'div'}>${!compact&&!mount&&p.detail?'<p class="m27-detail">'+esc(p.detail)+'</p>':''}${!compact&&p.materials?.length?materials(p.materials):''}${!compact&&p.knowledge?`<div class="m27-cost ${p.knowledge.met?'met':'missing'}">Conocimiento ${p.knowledge.have}/${p.knowledge.need}</div>`:''}${mount&&p.reason?`<p class="m27-notice">${esc(p.reason)}</p>`:''}${!compact?actions(p.actions||[]):''}</article>`;}
 function pager(page,pages,total,kind){return `<nav class="m27-pager" aria-label="Páginas de ${kind==='samples'?'muestras':kind==='relicts'?'relictos':'gabinetes'}" data-m27-page="${page}" data-m27-total="${total}">${button({action:'m27-page',token:kind,label:'←',aria:'Página anterior',enabled:page>0,qty:page+1})}<span role="status">${total} piezas · página ${page+1}/${pages}</span><button type="button" class="btn alt" data-action="m27-next" data-m27-token="${kind}" ${page>=pages-1?'disabled':''} aria-label="Página siguiente">→</button></nav>`;}
 function samples(m){return `${pager(m.page,m.pages,m.total,'samples')}<div class="m27-grid">${m.pieces.map(plate).join('')||'<p class="m27-empty">'+esc(m.emptyMessage)+'</p>'}</div>`;}
 function jobs(items){return items.length?`<div class="m27-jobs">${items.map(j=>`<article class="m27-job ${j.ready?'ready':''}" data-m27-job="${j.type}:${j.id}"><div><span class="m27-eyebrow">${esc(j.kind)}</span><h4>${esc(j.name)}</h4><small>${esc(j.region)}</small></div><strong class="m27-time">${j.ready?esc(j.finished):`<span ${j.type==='dig'?'data-excavation-remaining':'data-relict-survey-remaining'}="${j.id}">${esc(j.remaining)}</span>`}</strong>${j.progress!==null?`<progress max="1" value="${j.progress}" data-m27-progress="${j.type}:${j.id}" aria-label="Progreso de ${esc(j.kind)}"></progress><small class="m27-time-note">${esc(j.progressNote)}</small>`:'<small>Progreso no calculable con este registro.</small>'}<p>${esc(j.reward)}</p>${actions(j.actions)}</article>`).join('')}</div>`:'';}
 function sets(items){return `<div class="m27-sets">${items.map(s=>`<article class="${s.complete?'active':''}"><strong>${esc(s.name)}</strong><span>${s.done}/${s.total} · ${esc(s.label)}</span></article>`).join('')}</div>`;}
 function history(rows,empty){return rows.length?`<div class="m27-history">${rows.map(r=>`<article><strong>${esc(r.name)}</strong><time>${esc(r.date)}</time><span>${esc(r.detail)}</span></article>`).join('')}</div>`:`<p class="m27-note">${esc(empty)}</p>`;}
 const lazyFolds=new Set(['components','fossil-records','curation']);
 const fold=(key,title,body,m,open=false)=>`<details class="m27-section" data-m27-fold="${key}" ${(m.folds[key]??open)?'open':''}><summary>${({curation:'conservacion','relict-history':'indicios',ledger:'registro-cientifico'})[key]?icon(({curation:'conservacion','relict-history':'indicios',ledger:'registro-cientifico'})[key]):''} ${esc(title)}</summary><div class="m27-fold-body" ${lazyFolds.has(key)?'data-m27-lazy="'+key+'" data-loaded="'+!!(m.folds[key]??open)+'"':''}>${lazyFolds.has(key)&&!(m.folds[key]??open)?'':body}</div></details>`;
 function exhibitions(m){return `<div class="m27-room-heading"><h2>Sala de exposiciones</h2>${m.expand?button(m.expand):'<span class="m27-tag">Galería máxima</span>'}</div><div class="m27-grid m27-vitrines">${m.animals.map(plate).join('')}${Array.from({length:m.emptySlots},(_,i)=>`<button type="button" class="m27-vacant" data-action="m27-candidates"><span aria-hidden="true">＋</span><strong>Vitrina disponible</strong><small>Elegir una muestra</small></button>`).join('')}</div><div class="m27-room-heading"><h3>Gabinetes científicos</h3><small>Vitrinas independientes</small></div>${m.extra.total?`${pager(m.extra.page,m.extra.pages,m.extra.total,'gallery')}<div class="m27-grid m27-catalog">${m.extra.pieces.map(p=>plate(p,{compact:true})).join('')}</div>`:'<p class="m27-empty">Los fósiles, relictos y artefactos expuestos ocuparán estos gabinetes. Conservan sus bonificaciones y no consumen vitrinas animales.</p>'}${m.mec05?`<details class="m27-section" data-ux-detail="museum-exhibition-effects"><summary>Capacidad y efectos del Museo</summary><div class="m27-fold-body">${m.mec05}</div></details>`:''}`;}
 function foldContent(key,m){return key==='components'?`<div class="m27-grid m27-catalog">${m.components.map(p=>plate(p,{compact:true})).join('')}</div>`:key==='fossil-records'?`<div class="m27-grid m27-catalog">${m.records.map(p=>plate(p,{compact:true})).join('')}</div>`:key==='curation'?`<h4>Bonificaciones activas</h4>${sets(m.curation.active)}<p class="m27-note">Conservación: +${m.curation.bonus}% de ingresos del Museo.</p><h4>Conjuntos pendientes</h4>${sets(m.curation.pending)}<h4>Proyectos disponibles</h4><div class="m27-projects">${m.curation.projects.map(p=>`<article><strong>${esc(p.name)}</strong>${materials(p.materials)}<small>+${p.reward} conocimiento · +${p.points} puntos, hasta 20.</small>${actions(p.actions)}</article>`).join('')}</div>`:'';}
 function fossilLibrary(m){
  const groups=[['dinosaur','Dinosaurios'],['pterosaur','Pterosaurios'],['marine','Reptiles marinos']];
  return groups.map(([group,label])=>{
   const mounts=m.mounts.filter(p=>(p.group||'dinosaur')===group);
   return mounts.length?`<section class="ux02-paleo-group"><h4>${label} <small>${mounts.filter(p=>p.owned).length}/${mounts.length}</small></h4><div class="m27-grid m27-mounts">${mounts.map(p=>plate({...p,displayName:p.genus},{compact:true})).join('')}</div></section>`:'';
  }).join('');
 }
 function fossils(m){return `<h2 class="m27-room-title">Taller paleontológico</h2>${jobs(m.jobs)}${fold('dig-sites','Yacimientos y campañas · '+m.activeJobs+'/'+m.maxJobs+' equipos',`<div class="m27-sites">${m.sites.map(s=>`<article><strong>${esc(s.name)}</strong><small>${esc(s.region)} · ${s.minutes} min</small><p>${esc(s.reward)}</p><span>£${s.money} · ${s.knowledge} conocimiento</span>${actions(s.actions)}</article>`).join('')}</div>`,m)}<div class="m27-room-heading"><h3>Reconstrucciones</h3><small>${m.mountCount}/${m.mountTotal??m.mounts.length} montadas</small></div>${fossilLibrary(m)}${fold('components','Componentes y materiales',foldContent('components',m),m)}${fold('fossil-records','Registros y huellas catalogadas',foldContent('fossil-records',m),m)}${fold('curation','Conservación y conjuntos · '+m.curation.points+'/20',foldContent('curation',m),m)}${fold('dig-history','Historial de excavaciones · '+m.completedJobs,history(m.history,'Sin recompensas registradas. Se conservan los materiales antiguos; no se reconstruye un historial inexistente.'),m)}`;}
 function relicts(m){return `<h2 class="m27-room-title">Gabinete de hallazgos excepcionales</h2>${jobs(m.jobs)}<p class="m27-note">${m.owned}/${m.total??m.pieces.length} descubiertos · ${m.activeJobs}/${m.maxJobs} prospecciones. Los indicios orientan la búsqueda en Campo.</p>${m.pages>1?pager(m.page,m.pages,m.total,'relicts'):''}<div class="m27-grid m27-relict-grid ${m.operational?'':'m27-catalog'}">${m.pieces.map(p=>m.operational?relictPlate(p):plate({...p,open:true},{compact:true})).join('')}</div>${fold('relict-sets','Conjuntos y bonificaciones',`<h4>Bonificaciones activas</h4>${sets(m.activeSets)}<h4>Conjuntos pendientes</h4>${sets(m.pendingSets)}`,m)}${fold('relict-achievements','Hitos de investigación',`<div class="m27-projects">${m.milestones.map(p=>`<article class="${p.claimed?'claimed':''}"><strong>${esc(p.name)}</strong><small>${p.done}/${p.total} registros · ${p.claimed?'Logro obtenido':`+${p.knowledge} conocimiento`}</small><p>+3 % de conocimiento de Campo ${p.claimed?'activo':'al reclamar'}.</p>${actions(p.actions)}</article>`).join('')}</div><h4>Análisis comparativo · ${m.research.points}/12</h4><p class="m27-note">Activo: +${m.research.bonus}% de conocimiento; hitos +${m.research.achievementBonus}%. Cada análisis consume 100 conocimiento, 2 muestras de huellas y 1 tinta.</p>${actions(m.research.actions)}`,m)}${fold('relict-history','Archivo de prospecciones',history(m.history,'Sin prospecciones completadas registradas.'),m)}`;}
 function legendaries(m){
  const hidden='<article class="m27-piece m27-legendary-unknown"><div class="m27-plate"><span class="m27-art" aria-hidden="true">?</span><strong>Sin descubrir</strong></div></article>';
  return `<h2 class="m27-room-title">Legendarios descubiertos: ${m.owned}/${m.pieces.length}</h2><div class="m27-grid m27-vitrines m27-legendaries">${m.pieces.filter(Boolean).map(p=>plate(p,{compact:true})).join('')}${hidden.repeat(m.pieces.length-m.owned)}</div>`;
 }
 function render(m){let content=m.room==='exhibitions'?exhibitions(m.view):m.room==='samples'?`<details class="m27-section" data-m27-fold="zoological" ${m.folds.zoological?'open':''}><summary>Muestras zoológicas</summary><div class="m27-fold-body"><div class="m27-sample-controls"><label>Consultar<select data-m27-filter="filter">${[['all','Todas'],['available','Disponibles para exponer'],['exhibited','Actualmente expuestas'],['Mamífero','Mamíferos'],['Ave','Aves'],['Reptil/Anfibio','Reptiles y anfibios'],['Pez','Peces']].map(([id,label])=>`<option value="${id}" ${m.view.filter===id?'selected':''}>${label}</option>`).join('')}</select></label><label>Orden<select data-m27-filter="sort">${[['income-desc','Mayor ingreso'],['income-asc','Menor ingreso'],['alpha','Alfabético']].map(([id,label])=>`<option value="${id}" ${m.view.sort===id?'selected':''}>${label}</option>`).join('')}</select></label></div><div id="m27-samples-result">${samples(m.view)}</div></div></details>${m.view.cabinets||''}`:m.room==='fossils'?fossils(m.view):m.room==='relicts'?relicts(m.view):m.room==='legendaries'?legendaries(m.view):`<h2 class="m27-room-title">Galería histórica</h2><p class="m27-note">${m.view.owned}/${m.view.pieces.length} artefactos catalogados. Las piezas retiradas permanecen en tu colección.</p><div class="m27-grid m27-catalog">${m.view.pieces.map(p=>plate(p,{compact:true})).join('')}</div>`;
  return `<div class="m27-root"><header class="m27-heading"><div class="m27-institution">${icon('museo')||'<svg viewBox="0 0 60 48" aria-hidden="true"><path d="M4 17L30 3 56 17ZM7 43H53M12 20V39M24 20V39M36 20V39M48 20V39" fill="none" stroke="currentColor" stroke-width="3"/><path d="M8 44H52M9 17H51" stroke="currentColor" stroke-width="4"/></svg>'}<div><span class="m27-eyebrow">INSTITUTO DE HISTORIA NATURAL · 1842</span><h1 tabindex="-1">Museo de Historia Natural</h1><small>Galería nivel ${m.level} · ${esc(m.wingName)}</small></div></div><div class="m27-statline"><span><b>${m.used}/${m.capacity}</b> vitrinas animales</span><span><b>£${m.rate.toFixed(2)}/min</b> ingreso total</span><span><b>${m.cataloged}</b> catalogadas</span></div></header><nav class="m27-rooms" role="tablist" aria-label="Salas del Museo">${rooms.map(([id,name])=>`<button type="button" role="tab" class="${m.room===id?'selected':''}" aria-selected="${m.room===id}" aria-controls="m27-room" aria-label="${esc(name)}" data-action="museum-tab" data-id="${id}">${icon(roomIcons[id])} ${name}</button>`).join('')}</nav><section id="m27-room" role="tabpanel" aria-label="${rooms.find(r=>r[0]===m.room)[1]}">${content}</section>${fold('ledger','Registro institucional y economía',`<p>Renta animal calculada por el Museo: £${m.rate.toFixed(2)}/min, hasta ocho horas offline. Los precios de las muestras no constituyen un precio de venta.</p><p>${m.collections} colecciones y reconstrucciones · ${m.relicts} relictos · ${m.otherCount} piezas científicas en exposición independiente.</p>${m.expandInfo?`<p>${esc(m.expandInfo)}</p>`:''}`,m)}</div>`;
 }
 function scientificNote(facts){
  if(!facts)return '';
  const fields=[
   ['Grupo taxonómico',facts.group],['Periodo geológico',facts.period],
   ['Alimentación',facts.diet],['Dimensiones aproximadas',facts.dimensions],
   ['Distribución fósil',facts.distribution]
  ];
  const citations=facts.sources.filter(source=>source.url.startsWith('https://'));
  return `<details class="m27-modal-materials m27-scientific">
   <summary>Ficha científica</summary>
   <p><i>${esc(facts.scientificName)}</i></p>
   <dl>${fields.map(([name,value])=>`<dt>${esc(name)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>
   <p>${esc(facts.description)}</p><p><strong>Rasgo distintivo</strong> · ${esc(facts.anatomy)}</p>
   <h3>Referencias paleontológicas</h3><ul>${citations.map(source=>`<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a></li>`).join('')}</ul>
  </details>`;
 }
 function modal(m){
  const facts=m.facts?.length?relictDetails({details:m.facts}):'';
  const needs=m.materials?.length||m.knowledge;
  const requirements=needs?`<section class="m27-requirements" aria-label="Coste y requisitos">${m.materials?.length?materials(m.materials):''}${m.knowledge?`<p class="m27-notice">Conocimiento · ${m.knowledge.need} requeridos · ${m.knowledge.have} disponibles${m.knowledge.met?' ✓':''}</p>`:''}</section>`:'';
  return `<header class="m27-dialog-heading"><div><span class="m27-eyebrow">${esc(m.kind)} · ${esc(m.status)}</span><h2 id="m27-dialog-title">${esc(m.name)}</h2>${m.latin?'<em>'+esc(m.latin)+'</em>':''}</div><button type="button" class="m27-close" data-action="m27-close" aria-label="Cerrar ficha" autofocus>×</button></header><div class="m27-dialog-body">${facts}${requirements}${m.notice?`<p class="m27-notice">${esc(m.notice)}</p>`:''}${m.reason?`<p class="m27-notice m27-blocked" role="status">${esc(m.reason)}</p>`:''}${actions(m.actions)}${m.art?`<div class="m27-dialog-art ${m.silhouette?'silhouette':''}">${art(m.art)}</div>`:''}${m.leads===undefined?'':relictLeads(m.leads)}${scientificNote(m.science)}${m.detail?'<p>'+esc(m.detail)+'</p>':''}${relictDetails(m)}${m.description?'<p class="m27-note">'+esc(m.description)+'</p>':''}${m.firstSeen?'<p>'+esc(m.firstSeen)+'</p>':''}${m.sources?.length?`<details class="m27-modal-materials"><summary>Procedencia y obtención</summary><ul>${m.sources.map(s=>'<li>'+esc(s)+'</li>').join('')}</ul></details>`:''}${m.referenceMaterials?.length&&!m.materials?.length?`<details class="m27-modal-materials"><summary>Materiales de la receta</summary>${materials(m.referenceMaterials)}</details>`:''}</div>`;
 }
 let dialog=null,origin=null,overflow='',inert=[],onAction=null,onClose=null;
 function close({restore=true}={}){
  if(!dialog?.hasAttribute('open'))return;
  if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');
  document.body.style.overflow=overflow;
  for(const [element,value] of inert)element.inert=value;
  inert=[];
  onClose?.();
  onClose=null;
  if(restore&&origin){
   const {opener,token,cabinet,scroller,scroll}=origin;
   const candidates=token?[...document.querySelectorAll('.m27-root [data-action="m27-open"]')]:[];
   const replacement=candidates.find(el=>el.dataset.m27Token===token&&el.getClientRects().length);
   const cabinetSummary=cabinet?[...document.querySelectorAll('.mec01-cabinet')].find(el=>el.dataset.mec01Cabinet===cabinet)?.querySelector('summary'):null;
   const target=opener?.isConnected?opener:replacement||cabinetSummary||document.querySelector('.m27-rooms .selected');
   target?.focus({preventScroll:true});
   scroller.scrollTo?.({top:scroll,behavior:'instant'});
  }
  dialog.innerHTML='';
  origin=null;
  onAction=null;
 }
 function show(m,handlers,source){if(!dialog){dialog=document.createElement('dialog');dialog.className='m27-dialog';dialog.setAttribute('aria-labelledby','m27-dialog-title');dialog.setAttribute('aria-modal','true');document.body.appendChild(dialog);dialog.addEventListener('cancel',e=>{e.preventDefault();close();});let outside=false;const beyond=e=>{const b=dialog.getBoundingClientRect();return e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom;};dialog.addEventListener('pointerdown',e=>{outside=e.target===dialog&&beyond(e);});dialog.addEventListener('click',e=>{const el=e.target.closest?.('[data-action]');if(el){if(el.dataset.action==='m27-close')close();else if(!el.disabled)onAction?.(el.dataset.action,el.dataset.m27Token,el.dataset.m27Qty);}else if(outside&&e.target===dialog&&beyond(e))close();outside=false;});dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}if(e.key==='Tab'){const list=[...dialog.querySelectorAll('button:not(:disabled),summary,a[href]')].filter(e=>e.getClientRects().length),first=list[0],last=list.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}});}
  const open=dialog.hasAttribute('open');
  const bodyScroll=open?dialog.querySelector('.m27-dialog-body').scrollTop:0;
  const scienceOpen=open&&dialog.querySelector('.m27-scientific')?.open;
  dialog.innerHTML=modal(m);
  if(scienceOpen&&m.science)dialog.querySelector('.m27-scientific').open=true;
  onAction=handlers.action;
  onClose=handlers.close;
  if(!open){
   const opener=source||document.activeElement;
   const panel=document.querySelector('#panel');
   const scroller=panel&&/auto|scroll/.test(root.getComputedStyle(panel).overflowY)?panel:root;
   origin={opener,token:m.token,cabinet:opener?.closest('.mec01-cabinet')?.dataset.mec01Cabinet,scroller,scroll:scroller===root?root.scrollY:scroller.scrollTop};
   overflow=document.body.style.overflow;
   document.body.style.overflow='hidden';
   inert=[...document.body.children].filter(n=>n!==dialog).map(n=>[n,n.inert]);
   for(const [element] of inert)element.inert=true;
   if(typeof dialog.showModal==='function')dialog.showModal();
   else{dialog.setAttribute('role','dialog');dialog.setAttribute('open','');}
  }
  dialog.querySelector('.m27-close')?.focus({preventScroll:true});
  dialog.querySelector('.m27-dialog-body').scrollTop=bodyScroll;
 }
 function bind(element,callbacks){element.addEventListener('change',e=>{if(e.target.dataset.m27Filter)callbacks.filter(e.target.dataset.m27Filter,e.target.value);});element.addEventListener('toggle',e=>{const key=e.target.dataset.m27Fold;if(!key)return;callbacks.fold(key,e.target.open);const lazy=e.target.querySelector('[data-m27-lazy]');if(e.target.open&&lazy&&lazy.dataset.loaded!=='true'){lazy.innerHTML=foldContent(key,callbacks.loadFold(key));lazy.dataset.loaded='true';}},true);element.querySelector('.m27-rooms')?.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const tabs=[...element.querySelectorAll('[role="tab"]')],i=tabs.indexOf(e.target);if(i<0)return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[next].click();});}
 function sync(element,timers){for(const t of timers){const row=element.querySelector('[data-m27-job="'+t.type+':'+t.id+'"]');if(!row)continue;const bar=row.querySelector('progress');if(bar&&t.progress!==null)bar.value=t.progress;row.classList.toggle('ready',t.ready);row.querySelector('.m27-time').textContent=t.ready?(t.type==='dig'?'Excavación finalizada — Recoger hallazgos':'Prospección finalizada — Recoger indicios'):t.remaining;const button=row.querySelector('button');if(button){button.disabled=!t.ready;button.textContent=t.ready?'Recoger hallazgos':'En curso';}}}
 root.AtlasMuseumUI=Object.freeze({render,samples,modal,bind,sync,show,close});
})(globalThis);
