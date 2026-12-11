/* Field presentation only. Pure model → HTML, shared by game and isolated review. */
(function(root){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function encounter(model){
 const entries=model.entries||[],special=entries.find(e=>e.variant||e.category),legendary=entries.some(e=>e.category==='Legendario'||e.variant==='Legendario'),fresh=entries.some(e=>e.first),sex=entries.find(e=>e.sexNew);
 const status=legendary?'INDIVIDUO LEGENDARIO':fresh?'NUEVA ESPECIE':special?'HALLAZGO ESPECIAL':sex?'DIMORFISMO REGISTRADO':entries.length?'OBSERVACIÓN REGISTRADA':model.failed?'RASTROS EN EL SENDERO':'EL CAMPO TE ESPERA';
 const title=entries.length?(entries.length>1?'Encuentro múltiple · '+entries.length+' especies':entries[0].name):model.title||'Sigue los rastros';
 const art=entries.map((entry,index)=>{
  const type=[...new Set([entry.variant,entry.category].filter(Boolean))].join(' · ');
  const amount=entry.amount>1?`<span class="field-census encounter-multiplier" aria-label="${entry.amount} avistamientos">×${entry.amount}</span>`:'';
  const label=entries.length>1?`<span class="field-animal-name" title="${esc(entry.name)}">${esc(entry.name)}</span>${type?`<small class="field-animal-variant">${esc(type)}</small>`:''}`:'';
  return `<div class="field-animal encounter-species-art" style="--field-index:${index}"><div class="field-animal-sprite">${entry.image}</div>${amount}${label}</div>`;
 }).join('');
 const badge=entries.length>1?'':special?[...new Set([special.variant,special.category].filter(Boolean))].join(' · '):sex?'Registro '+sex.sexLabel:'';
 return '<div class="field-sighting '+(legendary?'is-legendary':fresh?'is-new':special?'is-special':'')+'"'+(legendary?' data-field-legendary':'')+'><div class="field-actors '+(entries.length>1?'field-actors-group encounter-graphic-multi':'')+'">'+(art||'<div class="field-empty-art">'+(model.legacyImage||model.emptyImage||'')+'</div>')+'</div><div class="field-reward" tabindex="0"><div class="field-reward-kicker">'+esc(status)+(entries.length>1?' · '+entries.length+' ESPECIES':'')+'</div><strong class="field-reward-name">'+esc(title)+'</strong><div class="field-reward-line">'+(badge?'<span class="field-finding-badge">'+esc(badge)+'</span>':'')+'<span>'+esc(model.reward||'Observa y completa tu cuaderno de viaje.')+'</span></div></div></div>';
}
function relictNotice(relict){
 if(!relict)return '';
 return `<details class="field-relict-disclosure"><summary>Relicto · ${esc(relict.name)}</summary><article class="field-relict-card">
  <div class="field-relict-art">${relict.art}</div><div><strong>${esc(relict.name)}</strong><p>${esc(relict.description)}</p></div>
  <button type="button" class="btn alt" data-action="dismiss-relict-notice" data-id="${esc(relict.id)}">Cerrar aviso</button>
 </article></details>`;
}
function progress(model){
 const percent=Math.max(0,Math.min(100,model.percent||0));
 return `<button class="field-progress" data-field-progress data-action="field-journal"${model.id?' data-id="'+esc(model.id)+'"':''} type="button" aria-describedby="fieldProgressGoal">
  <span class="field-progress-heading"><span>${esc(model.name||'Cuaderno de campo')}</span><b>${esc(model.label||'Primeros pasos')} <span aria-hidden="true">›</span></b></span>
  <span class="field-progress-track" role="progressbar" aria-label="Avance del registro" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></span>
 </button>`;
}
function popup(key,title,contents){
 return `<dialog class="ux02-popup" data-ux02-dialog="${esc(key)}" aria-labelledby="ux02-title-${esc(key)}">
  <header><h2 id="ux02-title-${esc(key)}">${esc(title)}</h2><button type="button" data-ux02-close aria-label="Cerrar" autofocus>×</button></header>
  <div class="ux02-popup-content">${contents}</div>
 </dialog>`;
}
function environmentIcon(kind,id,size=20){
 const icons=root.AtlasIcons530;
 if(!icons)return '';
 return icons.image(kind==='biome'?('biome-'+(icons.biomes[id]||'bosque')):'env-'+id,size);
}
function environmentFact(kind,ids,format){
 return ids.map(id=>`<span class="ux02-fact">${environmentIcon(kind,id,16)}${esc(format(id).replace(/^[^\p{L}\p{N}]+/u,''))}</span>`).join(' · ');
}
function filters(contents,active){
 return popup('filters','Filtros y orden',contents).replace('data-ux02-dialog="filters"','data-ux02-dialog="filters" data-filters-active="'+!!active+'"');
}
function environmentOptions(group){
 const choices=group.options.map(option=>`<button type="button" class="choice ${option.id===group.current?'active':''}" aria-pressed="${option.id===group.current}" data-action="${esc(group.action)}" data-id="${esc(option.id)}" data-ux02-close>${environmentIcon(group.key,option.id)}${esc(option.label)}</button>`).join('');
 return popup(group.key,group.label,`<div class="ux02-environment-options">${choices}</div>`);
}
function render(model){
 const groups=model.environment||[];
 const chips=groups.map(group=>{
  const label=group.options.find(option=>option.id===group.current)?.label||group.label;
  return `<button type="button" data-ux02-open="${esc(group.key)}" aria-haspopup="dialog" aria-label="${esc(group.label)}: ${esc(label)}">${environmentIcon(group.key,group.current)}<span>${esc(label)}</span></button>`;
 }).join('');
 return `<section class="field-game" aria-label="Expedición de campo">
  <header class="field-expedition-head"><div><span class="field-kicker">EXPEDICIÓN · ${esc(model.regionCode)}</span><h2>${esc(model.regionName)}</h2></div><span class="field-date">1842<span aria-hidden="true">✦</span></span></header>
  <div class="field-stage" id="fieldScene" data-biome="${esc(model.biome)}" data-light="${esc(model.time)}" role="group" aria-label="Paisaje de ${esc(model.habitatLabel)}">
   <div class="field-environment">${model.backgroundSVG}</div>
   <div class="field-location-chips">${chips}</div>
   <div id="fieldResult" class="field-encounter" aria-live="polite" aria-atomic="true">${encounter(model.encounter)}</div>
   <div id="fieldRelictNotice" data-relict-id="${esc(model.relictNotice?.id)}" aria-live="polite">${relictNotice(model.relictNotice)}</div>
  </div>
  <button class="field-explore" data-action="search-manual" type="button"><span class="field-explore-glyph" aria-hidden="true">⌕</span><span>Observar fauna</span><span aria-hidden="true">→</span></button>
  <div id="fieldProgress">${progress(model.progress)}</div>
  ${groups.map(environmentOptions).join('')}
  ${popup('field-bonuses','Bonificaciones',`
    <button class="field-auto" data-action="field-research" type="button" data-ux02-close><span><strong id="autoNotice">${esc(model.auto.summary)}</strong><small id="fieldAutoCadence">${esc(model.auto.detail)}</small></span><span aria-hidden="true">›</span></button>
    <h3>Apoyo a la exploración</h3><div id="fieldBuffSummary">${model.buffHTML}</div>${model.toolsHTML}`)}
  ${popup('field-log','Registro de campo',`
    <p id="fieldProgressGoal" class="field-goal">${esc(model.progress.goal)}</p><p id="fieldAutoDetail">${esc(model.auto.notice||'Aquí quedan tus últimos hallazgos.')}</p><div id="fieldLog">${model.logHTML}</div>`)}
 </section>`;
}
const api=Object.freeze({render,encounter,progress,relictNotice,popup,filters,environmentIcon,environmentFact});root.AtlasFieldUI=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
