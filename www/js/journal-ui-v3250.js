/* Cuaderno del naturalista: presentation only. The game supplies gated facts
 * and the results of stageRequirements(); this module never changes a save. */
(function(root){
 'use strict';
 const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const normalize=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 // Engines also attach diagnostic family/profile metadata. Strip it from the
 // journal's illustrations, where that metadata could spoil identification.
 function illustration(markup){return String(markup).replace(/\s(?:data-[\w-]+|aria-label|title)=(?:"[^"]*"|'[^']*')/g,'').replace(/<(?:title|desc)\b[^>]*>[\s\S]*?<\/(?:title|desc)>/g,'');}
 const unknown='<span class="j25-unknown" aria-hidden="true">?</span>';
 function sheet(m){
  const p=m.selected,n=p.next;
  const stamps=['Vista','Nombre','Conducta','Hábitos','Estudio'].map((name,i)=>`<li class="j25-stamp ${i<p.stage?'earned':i===p.stage?'current':''}" ${i===p.stage?'aria-current="step"':''}><span aria-hidden="true">${['I','II','III','IV','V'][i]}</span><small>${name}</small><span class="sr-only">${i<p.stage?'completada':i===p.stage?'próxima':'pendiente'}</span></li>`).join('');
  const objectives=n?[
   ['Avistamientos',`${p.sightings}/${n.needSight}`,n.sightOk],['Conocimiento',`${m.knowledge}/${n.knowledge}`,n.knowledgeOk],['Libras',`£${m.money}/£${n.money}`,n.moneyOk],
   ...(n.extra==='Ninguno'?[]:[[p.extraLabel,p.extraProgress,n.extraOk]])
  ].map(([label,value,ok])=>`<div class="j25-objective ${ok?'complete':'pending'}"><span aria-hidden="true">${ok?'✓':'○'}</span><span>${escape(label)}<b>${escape(value)}</b></span><span class="sr-only">${ok?'Cumplido':'Pendiente'}</span></div>`).join(''):'';
  return `<article class="journal-sheet j25-sheet ${p.stage===5?'j25-finished':''}" aria-label="Ficha de investigación">
   <div class="j25-folio"><span>DIARIO DEL NATURALISTA · 1842</span><span>LÁMINA ${String(p.slot+1).padStart(2,'0')}</span></div>
   <div class="j25-plate"><div class="j25-portrait" role="img" aria-label="${p.discovered?'Ilustración del espécimen observado':'Espécimen aún no observado'}">${p.discovered?illustration(p.sprite):unknown}<small>DEL NATURAL</small></div><div class="j25-identity"><span class="j25-kicker">${p.stage===5?'Estudio completo':'Cuaderno de campo'}</span><h2>${escape(p.name)}</h2><em>${escape(p.latin)}</em><div class="j25-rarity">${escape(p.rarity)}</div><span class="j25-sightings">${p.sightings} avistamientos · ${p.stage}/5</span></div></div>
   <ol class="j25-stages" aria-label="Cinco etapas de investigación">${stamps}</ol>
   <section class="j25-research ${n?.allOk?'j25-ready':''}" aria-label="Investigación actual">${m.readOnly?'<p>Consulta regional · ' + p.stage + '/5 etapas completadas</p>':n?`<div class="j25-next"><span>PRÓXIMO OBJETIVO</span><strong>${escape(n.label)}</strong></div><div class="j25-objectives">${objectives}</div><button type="button" class="btn j25-advance" data-action="advance-species" data-journal-slot="${p.slot}" ${n.allOk?'':'disabled'}>${n.allOk?'✦ Investigar':'Investigación pendiente'} · ${p.stage+1}/5</button>`:`<div class="j25-completion"><span class="j25-seal" aria-hidden="true">V<br>ESTUDIO</span><div><strong>Monografía completa</strong><p>${p.published?'Publicada en la Sociedad.':'Lista para presentar en la Sociedad.'}</p>${p.published?'':`<button type="button" class="btn alt" data-action="journal-society">Ir a Sociedad</button>`}</div></div>`}</section>
   <div class="j25-notes">
    <details><summary>Observaciones <span>${p.sightings} registros</span></summary><div class="j25-note-body j25-observations"><span>Avistamientos <b>${p.sightings}</b></span><span>Alimentación <b>${p.food}/10</b></span><span>Especiales <b>${p.specials}</b></span><span>Dimorfismo <b>${escape(p.sexProgress)}</b></span></div></details>
    <details><summary>Registro zoológico <span>Notas de campo</span></summary><div class="j25-note-body"><p>${escape(p.taxonomy)}</p><p><b>Hábitats:</b> ${p.conditions?.habitats||escape(p.habitats)}</p><p><b>Horarios:</b> ${p.conditions?.times||escape(p.times)}</p><p><b>Estaciones:</b> ${p.conditions?.seasons||escape(p.seasons)}</p></div></details>
    <details><summary>Especímenes <span>Hallazgos observados</span></summary><div class="j25-note-body">${p.variants?illustration(p.variants):'<p>Sin variantes observadas.</p>'}${p.sexes?illustration(p.sexes):''}</div></details>
   </div><footer class="j25-colophon">EL GRAN ATLAS · SOCIEDAD DE HISTORIA NATURAL</footer>
  </article>`;
 }
 function railButton(p,selected,q,defer){return `<button type="button" class="j25-animal ${p.slot===selected?'selected':''}${p.monograph?' monograph-complete':''}" data-action="select-journal" data-journal-slot="${p.slot}" ${p.slot===selected?'aria-current="true"':''} ${!q||normalize(p.name).includes(q)?'':'hidden'} aria-label="${escape(railLabel(p))}"><span class="j25-avatar">${p.discovered?(defer?'':illustration(p.sprite)):unknown}</span><span class="j25-animal-name">${escape(p.name)}</span><span class="j25-animal-progress">${p.stage}/5 · ${p.sightings}</span></button>`;}
 function updateRail(rail,m,previous){
  const q=normalize(m.query);
  const buttons=Array.from(rail.children),bySlot=new Map(buttons.map(button=>[Number(button.dataset.journalSlot),button]));
  let next=rail.firstElementChild;
  for(const item of m.items){
   const button=bySlot.get(item.slot),old=previous.get(item.slot),selected=item.slot===m.selected.slot;
   if(button!==next)rail.insertBefore(button,next);
   next=button.nextElementSibling;
   const hidden=!!q&&!normalize(item.name).includes(q);
   if(button.hidden!==hidden)button.hidden=hidden;
   if(button.classList.contains('selected')!==selected){
    button.classList.toggle('selected',selected);
    if(selected)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');
   }
   if(old.name!==item.name)button.querySelector('.j25-animal-name').textContent=item.name;
   if(old.monograph!==item.monograph)button.classList.toggle('monograph-complete',!!item.monograph);
   if(old.sightings!==item.sightings||old.stage!==item.stage)button.querySelector('.j25-animal-progress').textContent=item.stage+'/5 · '+item.sightings;
   if(old.name!==item.name||old.sightings!==item.sightings||old.stage!==item.stage||old.monograph!==item.monograph)button.setAttribute('aria-label',railLabel(item));
   if(old.discovered!==item.discovered)button.querySelector('.j25-avatar').innerHTML=item.discovered?illustration(item.sprite):unknown;
  }
 }
 const railLabel=p=>p.name+', '+p.sightings+' avistamientos, '+p.stage+' de 5'+(p.monograph?', monografía completa':'');
 function render(m,reuseRail=false,lazyRail=false){
  const q=normalize(m.query),visible=q?m.items.filter(p=>normalize(p.name).includes(q)).length:m.items.length;
  const filterControls=`<div class="j25-filters"><label class="sr-only" for="journalRailSearch">Buscar especie conocida</label><input id="journalRailSearch" type="search" placeholder="Buscar especie" autocomplete="off" value="${escape(m.query)}"><label class="sr-only" for="journalRailSort">Ordenar especies</label><select id="journalRailSort" aria-label="Ordenar especies"><option value="catalog" ${m.sort==='catalog'?'selected':''}>Catálogo</option><option value="sightings" ${m.sort==='sightings'?'selected':''}>Más avistadas</option></select><span id="journalRailCount" aria-live="polite">${visible?visible+' especies':'Sin resultados'}</span></div>`;
  const filters=root.AtlasFieldUI?.filters(filterControls,q||m.sort!=='sightings')||filterControls;
  return `<div class="journal-v3250"><header class="j25-heading"><span>${escape(m.region)} · ${m.identified}/${m.items.length} identificadas</span></header>${filters}<div class="j25-layout"><aside class="j25-directory" aria-label="Especies de la región"><nav id="journalSpeciesRail" class="j25-rail" aria-label="Selector de especies de la región">${reuseRail?'':m.items.map((p,i)=>railButton(p,m.selected.slot,q,lazyRail&&i>=10&&p.slot!==m.selected.slot&&typeof root.IntersectionObserver==='function')).join('')}</nav></aside><div id="journalSelectedSheet">${sheet(m)}</div></div></div>`;
 }
 // Las láminas lejanas no deben competir por decodificación con la ficha.
 // Mantener todos los botones, sus nombres accesibles y las medidas del carril.
 let portraits;
 function observeRail(rail,items){
  portraits?.disconnect();
  portraits=null;
  if(!root.IntersectionObserver)return;
  const pending=rail.querySelectorAll('.j25-avatar:empty');
  if(!pending.length)return;
  const observer=new root.IntersectionObserver(entries=>{
   if(observer!==portraits)return;
   for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    observer.unobserve(target);
    const item=items.get(Number(target.parentElement.dataset.journalSlot));
    if(item?.discovered&&!target.firstChild)target.innerHTML=illustration(item.sprite);
   }
  },{root:rail,rootMargin:'200px'});
  portraits=observer;
  pending.forEach(node=>observer.observe(node));
 }
 root.AtlasJournalUI=Object.freeze({render,sheet,updateRail,observeRail,illustration,normalize});
})(globalThis);
