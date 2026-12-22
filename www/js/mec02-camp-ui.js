/* El Gran Atlas · V5.6.2 Beta — MEC-02 · ficha de instalación del Campamento.
 * Solo genera HTML a partir del modelo que prepara app.js. */
(function(root){'use strict';
const esc=x=>String(x??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const fmt=n=>new Intl.NumberFormat('es-CL').format(Math.floor(Number(n)||0));
const list=items=>items.length?`<ul>${items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:'';
function card(m,{showArt=true,operational=false}={}){
 const campArt=root.AtlasCampArt;
 const illustration=campArt?.picture(campArt.entries[m.artRef]);
 const cap=m.capacity?`<div class="mec02-cap"><span>Capacidad: ${m.capacity.used} de ${m.capacity.total} ${esc(m.capacity.unit)}</span><div class="progress"><div style="width:${m.capacity.total?Math.min(100,Math.round(100*m.capacity.used/m.capacity.total)):0}%"></div></div></div>`:'';
 const acts=m.activities?`<p class="mec02-acts"><b>${m.activities.running}</b> en curso · <b>${m.activities.finished}</b> terminada${m.activities.finished===1?'':'s'}${m.activities.pending?' · <b>'+m.activities.pending+'</b> con recompensa por recoger':''} · ${fmt(m.activities.settled)} liquidada${m.activities.settled===1?'':'s'}</p>`:'';
 if(operational)return `<section class="mec02-card mec02-operational" data-mec02-facility="${esc(m.id)}" aria-label="Operaciones de ${esc(m.name)}">${m.status==='Operativa'?'':`<p class="small">${esc(m.status)}</p>`}${cap}${acts}${m.controls||''}</section>`;
 const next=m.next?`<details class="mec02-next ux01b-detail" data-ux-detail="facility-upgrade"><summary>Próximo nivel ${esc(m.next.roman)} · ${esc(m.next.name)}</summary>${list(m.next.functions)}<p class="small">Costo: £${fmt(m.next.cost.money)} y ${fmt(m.next.cost.knowledge)} de conocimiento · Prestigio mínimo ${fmt(m.next.prestige)} (se conserva) · Valores provisionales.</p>${m.next.reasons.length?`<p class="small mec02-missing">Falta: ${esc(m.next.reasons.join(' · '))}</p>`:''}<button type="button" class="btn${m.next.ok?' gold':' alt'}" data-action="mec02-upgrade" data-id="${esc(m.id)}"${m.next.ok?'':' disabled'}>Mejorar a ${esc(m.next.name)}</button></details>`:'<p class="mec02-max">Nivel máximo alcanzado.</p>';
 return `<section class="mec02-card" data-mec02-facility="${esc(m.id)}" aria-label="${esc(m.name)}, nivel ${esc(m.roman)} de V"><header>${showArt?`<span class="mec02-art${illustration?' camp-art-card':''}" data-art-ref="${esc(m.artRef)}" title="${illustration?'Ilustración de la instalación':'Ilustración provisional'}">${illustration||m.art||''}</span>`:''}<div><span class="mec02-kicker">INSTALACIÓN · NIVEL ${esc(m.roman)}/V <span class="mec01-beta">BETA</span></span><h3>${esc(m.stageName)}</h3><p class="small">${esc(m.name)} · ${esc(m.status)}</p></div></header>${cap}${acts}<details class="mec02-functions"${m.openFunctions?' open':''}><summary>Funciones disponibles</summary>${list(m.functions)}</details>${m.controls||''}${next}</section>`;
}
function building(id,level){
 const entry=root.AtlasCampArt?.stage(id,level);
 const illustration=root.AtlasCampProfile3430?.illustration(entry);
 return illustration?'<span class="infra-art" aria-hidden="true">'+illustration+'</span>':'';
}
// Actividades simultáneas y plazas de espera son cosas distintas; la espera aún no opera.
function capacityNote(c){
 if(!c)return '';
 const slots=c.simultaneous===null?'Fabricación inmediata, sin plazas.':'Actividades simultáneas: <b>'+c.simultaneous+'</b> (base '+c.base+', nivel +'+c.level+', investigación +'+c.research+').';
 const queue=c.queue?' Plazas de espera previstas en este nivel: '+c.queue.total+(c.queue.operative?'.':' · aún no disponibles.'):'';
 return (c.blocked?'<p class="req small camp-visit">'+esc(c.blocked)+' para usar esta instalación.</p>':'')+'<p class="small infra-capacity">'+slots+queue+'</p>';
}
function badge(f){
 return f.check.max?'Máximo':f.check.ok?'Mejora disponible':'';
}
function infrastructure(m){
 const {current,stage,next,roman}=m;
 const preview=stage.level===next?.level;
 const compactNames={excavations:'Excava&shy;ciones',surveys:'Prospec&shy;ciones'};
 const selector=m.facilities.map(f=>`<button type="button" data-action="mec02-infra-select" data-id="${esc(f.id)}" aria-pressed="${f.id===current.id}">${building(f.id,f.level)}<strong>${compactNames[f.id]||esc(f.name)} <span>${f.roman}</span></strong><small data-infra-status="${esc(f.id)}">${badge(f)}</small></button>`).join('');
 const steps=roman.slice(1).map((label,i)=>{
  const level=i+1,relation=level<current.level?'Alcanzado':level===current.level?'Actual':level===next?.level?'Próxima mejora':'Bloqueado';
  return `<button type="button" class="infra-step ${level<=current.level?'reached':level===next?.level?'next':'locked'}" aria-pressed="${stage.level===level}" aria-label="Nivel ${label}, ${relation}" data-action="mec02-infra-stage" data-id="${level}" ${level>current.level+1?'disabled':''}>${label}</button>`;
 }).join('');
 const requirements=m.requirements.map(r=>`<li data-infra-requirement="${r.id}"><span>${esc(r.label)}</span><small>${r.met?'Cumplido':r.id==='money'||r.id==='knowledge'?'Insuficiente':'Pendiente'}</small>${r.action?`<button type="button" class="ux3410-link" data-action="ux-open" data-id="${esc(r.action.join('|'))}" ${r.met?'hidden':''}>${r.id==='rank'?'Consultar Sociedad':'Consultar proyecto'}</button>`:''}</li>`).join('');
 return `<section class="mec02-infrastructure" aria-label="Infraestructura">
 <div class="infra-selector" role="group" aria-label="Instalaciones">${selector}</div>
 <div class="infra-steps" role="group" aria-label="Etapas de desarrollo">${steps}</div>
 <article class="infra-project">
 <header><div><h2 data-infra-heading tabindex="-1">${esc(current.name)} ${current.roman}${preview?' → '+roman[stage.level]:''}</h2><p>${esc(stage.name)}${!next?' · Nivel máximo':''}</p></div>${building(current.id,stage.level)}</header>
 ${preview?`<ul class="infra-requirements" aria-label="Coste y requisitos">${requirements}</ul>
 <button type="button" class="btn gold infra-upgrade" data-action="mec02-infra-upgrade" data-id="${current.id}|${stage.level}" ${current.check.ok?'':'disabled'}>Mejorar a nivel ${roman[stage.level]}</button>`:''}
 ${capacityNote(m.capacity)}
 <p class="infra-benefit">${esc(stage.functions[0]||'')}</p>
 ${stage.functions.length>1?`<details><summary>Beneficios de esta etapa</summary>${list(stage.functions)}</details>`:''}
 </article>
 <button type="button" class="ux3410-link infra-return" data-action="mec02-infra-return" data-id="${esc(current.id)}">Ir a ${esc(current.name)}</button>
 </section>`;
}
function syncInfrastructure(root,m){
 if(!m)return;
 const text=(el,value)=>{if(el&&el.textContent!==value)el.textContent=value;};
 for(const f of m.facilities)text(root.querySelector('[data-infra-status="'+f.id+'"]'),badge(f));
 for(const r of m.requirements){
  const row=root.querySelector('[data-infra-requirement="'+r.id+'"]');
  if(!row)continue;
  text(row.querySelector('small'),r.met?'Cumplido':r.id==='money'||r.id==='knowledge'?'Insuficiente':'Pendiente');
  const link=row.querySelector('button');if(link)link.hidden=r.met;
 }
 const upgrade=root.querySelector('.infra-upgrade');if(upgrade)upgrade.disabled=!m.current.check.ok;
}
root.AtlasCampMEC02UI=Object.freeze({card,esc,fmt,infrastructure,syncInfrastructure});
})(typeof globalThis!=='undefined'?globalThis:window);
