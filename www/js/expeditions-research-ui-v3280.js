/* Shared presentation for two existing modules. No storage, rewards, RNG or timers. */
(function(root){
 'use strict';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const number=v=>Number(v).toLocaleString('es-CL');
 const art=svg=>root.AtlasBestiaryUI.illustration(svg||'');
 const marks={ship:'<path d="M9 42h46l-9 10H20ZM30 39V7L13 35h17m5-27 17 27H35M5 57q9-5 18 0t18 0t18 0"/>',compass:'<circle cx="32" cy="32" r="25"/><path d="m42 16-5 21-21 11 12-24ZM32 2v8m0 44v8M2 32h8m44 0h8"/>',exploracion:'<circle cx="26" cy="26" r="17"/><path d="m39 39 17 17M17 26h18m-9-9v18"/>',naturalismo:'<path d="M14 54V10h32v44H14m5-36h22m-22 7h22m-22 7h14m-14 7h22m-22 7h16M9 54h42"/>',expediciones:'<path d="M9 42h46l-9 10H20ZM30 39V7L13 35h17m5-27 17 27H35M5 57q9-5 18 0t18 0t18 0"/>',museologia:'<path d="m7 22 25-14 25 14ZM10 55h44M15 27v23m11-23v23m12-23v23m11-23v23"/>',sociedad:'<path d="M16 9h33v44H16Zm7 10h19m-19 8h19m-19 8h19M9 17v43h33"/>'};
 const illustrated={ship:'expediciones',compass:'brujula',exploracion:'exploracion',naturalismo:'cuaderno',expediciones:'navegacion',museologia:'museo'};
 const symbol=id=>root.AtlasIcons530&&Object.hasOwn(illustrated,id)?root.AtlasIcons530.image(illustrated[id]):`<svg class="er28-symbol" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${marks[id]||marks.compass}</svg>`;
 const button=(action,id,label,enabled=true,alt=false)=>`<button type="button" class="btn ${alt?'alt':''}" data-action="${esc(action)}" ${id!==null?'data-id="'+esc(id)+'"':''} ${enabled?'':'disabled'}>${esc(label)}</button>`;
 const money=(m,k)=>`<span>£${number(m)}</span><span>${number(k)} conocimiento</span>`;
 const stateTag=(label,met)=>`<span class="er28-tag ${met?'met':''}">${esc(label)}</span>`;
 function fold(key,title,body,open=false){return `<details class="er28-fold" data-er28-fold="${esc(key)}" ${open?'open':''}><summary>${esc(title)}</summary><div class="er28-fold-body" data-er28-lazy="${esc(key)}" data-loaded="${!!body}">${body||''}</div></details>`;}
 function items(list,links=false){return `<div class="er28-materials">${list.map(item=>`<${links?'button':'span'} ${links?'type="button" data-action="er28-inventory" data-id="'+esc(item.id)+'"':''} class="er28-material">${item.art?art(item.art):''}<span>${esc(item.name)}<b>×${number(item.qty)}</b></span></${links?'button':'span'}>`).join('')}</div>`;}
 function possibilities(m){return `<p class="er28-note">Hallazgos posibles, no garantizados. Cada viaje utiliza el sorteo original una sola vez al regresar; las tiradas paleontológicas e históricas son independientes.</p>${items(m.items)}<h3>Bonificaciones activas</h3>${m.gear.length?'<ul>'+m.gear.map(g=>'<li><b>'+esc(g.name)+'</b> · '+esc(g.effect)+'</li>').join('')+'</ul>':'<p class="er28-note">Sin equipo de bonificación de expediciones equipado.</p>'}<p>${esc(m.hull)}</p><p>${esc(m.paleo)}</p>`;}
 function receipt(m){return `<div class="er28-receipt-income">Entregado: ${money(m.money,m.knowledge)}</div><h4>Muestra garantizada recibida</h4>${m.guaranteed.length?items(m.guaranteed,true):'<p class="er28-note">Esta ruta no entregó una muestra garantizada.</p>'}<h4>Hallazgos realmente recibidos</h4>${m.found.length?items(m.found,true):'<p class="er28-note">No hubo botín aleatorio ni hallazgos adicionales en este regreso.</p>'}${m.relictLead?'<p class="er28-note">Indicio de relicto · '+esc(m.relictLead)+'</p>':''}<p class="er28-note">Inventario ya actualizado. Consultar los objetos no vuelve a entregar recompensas.</p>`;}
 function route(m,compact=false){return `<article class="er28-route" ${compact?'':'id="er28-route"'} data-er28-route="${esc(m.id)}">${compact?'<p class="er28-destination"><strong>Destino:</strong> '+esc(m.destination)+' · <strong>Cupo libre:</strong> '+m.capacity+'</p>':''}<div class="er28-card-heading" ${compact?'hidden':''}>${symbol(m.symbol)}<div><span class="er28-eyebrow">CARTA DE NAVEGACIÓN</span><h2>${esc(m.name)}</h2><span class="er28-route-status">${stateTag(m.status,m.ready)}</span></div></div><div class="er28-costs"><span>${m.seconds} s de viaje</span><span data-er28-route-money class="${m.moneyMet?'met':'missing'}">£${number(m.cost)}</span><span data-er28-route-knowledge class="${m.knowledgeMet?'met':'missing'}">${number(m.knowledge)} conocimiento</span></div><div class="er28-route-warning">${m.missing?'Falta: '+esc(m.missing):m.ready?'Ruta habilitada. Los mapas y el prestigio no se consumen.':m.status==='Flota completa'?'Espera el regreso de un destacamento.':'Reúne los recursos indicados para zarpar.'}</div><div class="er28-actions er28-route-actions">${button('sail',m.id,'Enviar expedición',m.ready)}${m.research?button('er28-research',m.research,'Ver investigación requerida',true,true):m.item?button('er28-inventory',m.item,'Consultar mapa requerido',true,true):''}</div><div class="er28-return-preview"><span>Retorno previsto con tu equipo actual</span><div>${money(m.reward.money,m.reward.knowledge)}</div>${m.reward.sample?'<div class="er28-guarantee">Muestra garantizada: '+esc(m.reward.sample.name)+' ×1</div>':''}</div><details class="er28-requirements" ${compact?'open':''}><summary>Requisitos de esta ruta</summary><ul>${m.conditions.map(r=>`<li class="${r.met?'met':'missing'}"><span aria-hidden="true">${r.met?'✓':'○'}</span> ${esc(r.label)}</li>`).join('')}</ul></details>${compact&&m.voyageOptions.length?`<details class="er28-requirements"><summary>Modalidades de este destino</summary><div class="ux02-voyage-options">${m.voyageOptions.map(option=>`<div><span>${esc(option.label)} · ${number(option.seconds)} s · £${number(option.cost)} + ${number(option.knowledge)} conocimiento</span><button type="button" class="btn alt" data-action="${option.id==='ampliada'?'mec02-voyage':'mec03-voyage'}" data-id="${esc(m.id+'|'+option.id)}" ${option.ready?'':'disabled'}>Zarpar</button></div>`).join('')}</div></details>`:''}${compact?fold('voyage-possibilities:'+m.id,'Hallazgos posibles y equipo',null):''}</article>`;}
 function job(m){return `<article class="er28-job" data-er28-job="${esc(m.id)}">${symbol('ship')}<div><h3>${esc(m.name)}</h3><strong class="er28-time">${m.ready?'Regreso pendiente de resolución automática':esc(m.remaining)}</strong><small>Regreso: ${esc(m.date)}</small>${m.progress!==null?'<progress max="1" value="'+m.progress+'" aria-label="Progreso de la expedición"></progress>':'<small>Sin hora de partida registrada; se conserva la fecha de regreso.</small>'}${m.reward?'<p>'+(m.reservedGear?'Retorno según equipo reservado':'Previsto según equipo actual')+' · £'+number(m.reward.money)+' · '+number(m.reward.knowledge)+' conocimiento</p>':''}${m.ready?button('finish-voyage',m.id,'Recoger resultados'):''}</div></article>`;}
 function expeditionLibrary(m){
 const ready=m.active.filter(j=>j.ready),active=m.active.filter(j=>!j.ready);
 const cards=[...m.library].sort((a,b)=>Number(b.ready)-Number(a.ready)).map(r=>`<button class="ux02-library-card" type="button" data-ux02-open="voyage-${esc(r.id)}" aria-haspopup="dialog"><span class="ux02-library-art">${root.AtlasIcons530?.image('biome-'+r.biome,64)||symbol(r.symbol)}</span><strong>${esc(r.name)}</strong><small class="ux02-status ${r.ready?'ready':r.missing?'locked':'materials'}" data-ux02-voyage-status>${esc(r.status)}</small></button>`).join('');
 const dialogs=m.library.map(r=>root.AtlasFieldUI.popup('voyage-'+r.id,r.name,route(r,true))).join('');
 return `<section class="er28-root er28-expeditions ux02-voyages"><p class="small"><strong>${m.used}/${m.capacity}</strong> destacamentos · ${m.available}/${m.library.length} rutas habilitadas</p>
 ${ready.length?`<h2 class="er28-section-heading">Resultados reclamables</h2><div class="er28-jobs">${ready.map(job).join('')}</div>`:''}
 ${active.length?`<h2 class="er28-section-heading">Viajes activos</h2><div class="er28-jobs">${active.map(job).join('')}</div>`:''}
 <h2 class="er28-section-heading">Destinos y expediciones</h2><div class="ux02-library">${cards}</div>${dialogs}
 <details class="er28-fold ux01b-detail" data-ux-detail="voyage-archive"><summary>Libro de regresos · ${m.history.length}/12</summary><div class="er28-history">${m.history.map(h=>fold(h.key,h.name+' · £'+number(h.money)+' / '+number(h.knowledge)+' K · '+h.date,m.folds[h.key]?receipt(h):'',m.folds[h.key])).join('')||'<p class="er28-empty">Todavía no hay desgloses de regreso registrados.</p>'}</div></details>
 <details class="er28-fold ux01b-detail" data-ux-detail="voyage-automatic"><summary>Cómo regresan las expediciones</summary><p class="er28-note">El motor resuelve el regreso al vencer el plazo, incluido durante la ausencia.</p></details>
 ${button('er28-research','astillero','Consultar investigación del Astillero',true,true)}</section>`;
 }
 function expeditions(m){if(m.library&&root.AtlasFieldUI?.popup)return expeditionLibrary(m);return `<section class="er28-root er28-expeditions"><header class="er28-heading"><div class="er28-institution">${symbol('compass')}<div><span class="er28-eyebrow">MESA DE NAVEGACIÓN · 1842</span><h1>Expediciones del naturalista</h1><small>${m.shipyard?'Astillero construido':'Astillero por construir'}</small></div></div><div class="er28-stats"><span><b>${m.used}/${m.capacity}</b> destacamentos</span><span><b>${m.available}/${m.routes.length}</b> rutas habilitadas</span><span>Próximo regreso<b data-er28-next>${esc(m.next)}</b></span></div></header>${m.active.length?`<h2 class="er28-section-heading">Destacamentos en viaje <span>${m.active.length}/${m.capacity}</span></h2><div class="er28-jobs">${m.active.map(job).join('')}</div>`:''}<label class="er28-route-select">Preparar ruta<select data-er28-change="route" aria-controls="er28-route">${m.routes.map(r=>`<option value="${esc(r.id)}" ${r.id===m.route.id?'selected':''}>${esc(r.name)}</option>`).join('')}</select></label>${route(m.route)}<details class="er28-fold ux01b-detail" data-ux-detail="voyage-automatic"><summary>Cómo regresan las expediciones</summary><p class="er28-note">Regreso automático al vencer el plazo; las expediciones conservan el límite offline del motor. La vista no permite cobrar anticipadamente.</p></details><details class="er28-fold ux01b-detail" data-ux-detail="voyage-archive"><summary>Libro de regresos · ${m.history.length}/12</summary><div class="er28-history">${m.history.map(h=>fold(h.key,h.name+' · £'+number(h.money)+' / '+number(h.knowledge)+' K · '+h.date,m.folds[h.key]?receipt(h):'',m.folds[h.key])).join('')||'<p class="er28-empty">Todavía no hay desgloses de regreso registrados. Los viajes y materiales antiguos se conservan; su botín no se reconstruye.</p>'}</div></details>${fold('voyage-possibilities','Hallazgos posibles y equipo de viaje',m.possibilities?possibilities(m.possibilities):'',m.folds['voyage-possibilities'])}<div class="er28-footer-action">${button('er28-research','astillero','Visitar el Instituto',true,true)}</div></section>`;}
 function project(m){return `<article class="er28-project ${m.complete?'complete':''}" id="er28-project" tabindex="-1" data-er28-project="${esc(m.id)}"><div class="er28-card-heading">${symbol(m.branch)}<div><span class="er28-eyebrow">${m.repeat?'PROYECTO REPETIBLE':'PROYECTO CIENTÍFICO'}</span><h2>${esc(m.name)}</h2><span class="er28-project-status">${stateTag(m.status,m.ready||m.complete)}</span></div></div>${m.repeat?'<div class="er28-level">Nivel '+m.count+'/'+(m.max??'∞')+(m.complete?'':'. Próxima compra: '+(m.count+1)+'.')+'</div>':''}<div class="er28-dependencies">${m.requirements.length?m.requirements.map(r=>`<button type="button" class="${r.met?'met':'missing'}" data-action="er28-project" data-id="${esc(r.id)}"><span aria-hidden="true">${r.met?'✓':'○'}</span> ${esc(r.name)}</button>`).join(''):'<span class="met">Sin proyectos previos</span>'}</div>${m.material?`<div class="er28-project-material ${m.material.met?'met':'missing'}">${art(m.material.art)}<span>${esc(m.material.name)} <b>${number(m.material.have)}/${number(m.material.qty)}</b><small>${m.material.consumed?'Se consume al investigar':'Se conserva después de investigar'}</small></span>${button('er28-inventory',m.material.id,'Ver',true,true)}</div>`:''}<div class="er28-project-purchase"><div class="er28-costs"><span data-er28-money class="${m.moneyMet?'met':'missing'}">£${number(m.money)}</span><span data-er28-knowledge class="${m.knowledgeMet?'met':'missing'}">${number(m.knowledge)} conocimiento</span></div>${button('buy-node',m.id,m.complete?'Nivel completado':m.repeat?'Investigar siguiente nivel':'Investigar proyecto',m.ready)}</div><p class="er28-effect">${esc(m.description)}</p>${m.notice?'<p class="er28-effect er28-notice">'+esc(m.notice)+'.</p>':''}</article>`;}
 function buffs(m){return `<div class="er28-effective"><p><b>Encuentro manual ${esc(m.manual)}</b> · automático ${esc(m.automatic)}. Probabilidad por intento con fauna y cupo.</p><p>${m.helpers} naturalistas · búsqueda cada ${m.interval} s · conocimiento por observación ${esc(m.knowledge)}.</p><p>Censo manual ×${m.manualCensus} · automático ×${m.autoCensus}. Grupos manuales: ${esc(m.manualGroup)}. Automáticos: ${esc(m.autoGroup)}.</p><h3>Especializaciones · peso relativo</h3>${m.specialties.map(s=>'<p><b>'+esc(s.label)+' '+s.level+'/2</b><br>'+esc(s.weights)+'</p>').join('')}<p>Etología ${m.ethology}/2 · Paleontología ${m.paleo}/3. Excavaciones simultáneas ${m.excavations} · prospecciones ${m.surveys}.</p><p>Mejora de economía museológica +${m.museumIncome} %. ${esc(m.museum)}</p><p class="er28-note">La ponderación no modifica la presencia regional ni la probabilidad base de encuentro. Se conservan los cupos y velocidades originales.</p></div>`;}
 const branchIcon={exploracion:'exploracion',naturalismo:'cuaderno',expediciones:'navegacion',museologia:'museo',sociedad:'sociedad'};
 function treeStatus(node,linked=[]){
  const reason=blockReason(node);
  if(!node.complete&&!node.ready&&!node.pending&&linked.some(name=>reason==='Requiere '+name))return 'Dependencia pendiente';
  if(node.complete)return node.repeat?'Nivel máximo':'Completada';
  if(node.ready)return 'Disponible';
  return node.pending?'En preparación':blockReason(node);
 }
 // B9: siempre el motivo real que aplica el motor, no solo «Bloqueada».
 function blockReason(node){
  if(node.notice)return node.notice;
  const need=(node.requirements||[]).find(r=>!r.met);
  if(need)return 'Requiere '+need.name;
  if(node.material&&!node.material.met)return 'Falta '+(node.material.name||'material');
  const lack=[node.missingMoney?'£'+number(node.missingMoney):'',node.missingKnowledge?number(node.missingKnowledge)+' K':''].filter(Boolean);
  return lack.length?'Faltan '+lack.join(' y '):'Bloqueada';
 }
 function treeState(node){return node.complete?(node.repeat?'max':'done'):node.ready?'ready':'locked';}
 function matchesTreeFilter(node,filter){return filter==='available'?node.ready:filter==='pending'?!node.complete:filter==='completed'?node.complete:true;}
 function branchTabs(m,infrastructure){
  const infra=infrastructure?`<button type="button" class="${infrastructure.active?'selected':''}" aria-pressed="${infrastructure.active}" data-action="mec02-infra-tab"><strong>Infraestructura</strong></button>`:'';
  return `<nav class="er28-branches" aria-label="Ramas de investigación">${infra}${m.branches.map(b=>`<button type="button" class="${!infrastructure?.active&&m.branch.id===b.id?'selected':''}" aria-pressed="${!infrastructure?.active&&m.branch.id===b.id}" data-action="research-branch" data-id="${esc(b.id)}"><strong>${esc(b.name)}</strong><small>${b.done}/${b.total}</small></button>`).join('')}</nav>`;
 }
 function researchTree(m,infrastructure){
  if(infrastructure?.active)return `<section class="er28-root er28-research">${branchTabs(m,infrastructure)}${infrastructure.html}</section>`;
  const families=new Map(),parents=new Map(),ids=new Set(m.tree.map(n=>n.id));
  for(const node of m.tree){
   const parent=node.requirements.find(req=>ids.has(req.id));
   if(parent)parents.set(node.id,parent.id);
   const key=parent?.id||null;
   if(!families.has(key))families.set(key,[]);
   families.get(key).push(node);
  }
  function renderNode(node,depth=0,stub=false){
   const related=node.requirements.filter(req=>stub||req.id!==parents.get(node.id));
   const children=families.get(node.id)||[];
   const deepSiblings=children.length>1&&children.some(child=>families.has(child.id));
   const linkedByLabel=deepSiblings||children.length>2||(depth>0&&children.length>1);
   const icon=root.AtlasIcons530?.image(branchIcon[node.branch],24)||symbol(node.branch);
   return `<div class="ux02-research-path"><div class="ux02-research-node ${matchesTreeFilter(node,m.filter)?'':'muted'}" data-er28-project="${esc(node.id)}" data-state="${treeState(node)}"${node.id===m.selected?.id?' id="er28-project" tabindex="-1"':''}>
    <button type="button" class="ux02-node-button" data-action="er28-project" data-id="${esc(node.id)}" aria-haspopup="dialog">${icon}<strong>${esc(node.name)}</strong><small class="ux02-status" data-tree-status>${treeStatus(node,related.map(r=>r.name))}${node.repeat?' · '+node.count+'/'+(node.max||'∞'):''}</small></button>
    ${related.length?`<div class="ux02-edge-links">${related.map(req=>`<button type="button" data-action="er28-project" data-id="${esc(req.id)}" aria-haspopup="dialog" aria-label="Requisito de ${esc(node.name)}: ${esc(req.name)}">Requiere ${esc(req.name)}</button>`).join('')}</div>`:''}</div>
    ${children.length?`<div class="ux02-tree-children${linkedByLabel?' linked-by-label':''}${deepSiblings?' ux02-tree-stack':''}">${children.map(child=>renderNode(child,depth+1,linkedByLabel)).join('')}</div>`:''}</div>`;
  }
  const roots=families.get(null)||[];
  const filter=`<label for="ux02-research-filter">Destacar</label><select id="ux02-research-filter" data-er28-change="filter">${[['all','Todas'],['available','Disponibles'],['pending','Pendientes'],['completed','Completadas']].map(([id,label])=>`<option value="${id}" ${m.filter===id?'selected':''}>${label}</option>`).join('')}</select>`;
  return `<section class="er28-root er28-research">${branchTabs(m,infrastructure)}
   <div class="ux02-tree-tools"><button type="button" data-action="er28-ready" aria-haspopup="dialog">Disponibles en el Instituto · <b data-ux02-tree-ready>${m.readyCount??0}</b></button><div>${filter}</div></div>
   ${m.hint?'<p class="er28-empty er28-hint">'+esc(m.hint)+'</p>':''}<div class="ux02-research-tree" aria-label="Dependencias de ${esc(m.branch.name)}">${roots.map(node=>`<section class="ux02-tree-family" aria-label="${esc(node.name)}">${renderNode(node)}</section>`).join('')}</div>
   ${fold('research-buffs','Bonificaciones efectivas del Instituto',m.buffs?buffs(m.buffs):'',m.folds['research-buffs'])}
   <div class="er28-footer-action">${button('er28-expeditions',null,'Volver al astillero',true,true)}</div>
  </section>`;
 }
 function projectDetail(m){
  const node=project(m).replace(/ id="er28-project" tabindex="-1" data-er28-project="[^"]+"/,'')
    .replace('data-action="buy-node"','data-action="buy-node" data-ux02-close');
  const badges=m.accreditations?.length?`<h3>Acreditaciones</h3><ul>${m.accreditations.map(a=>`<li>${a.met?'✓':'○'} ${esc(a.name)}</li>`).join('')}</ul>`:'';
  const level=m.repeat?'':`<p>Nivel actual · ${m.count}/${m.max||1}</p>`;
  return level+node+badges;
 }
 function availableProjects(branches){
  return branches.map(branch=>`<section><h3>${esc(branch.name)}</h3><div class="ux02-available-projects">${branch.projects.map(project=>`<button type="button" data-action="er28-ready-project" data-id="${esc(project.id)}" data-ux02-close aria-haspopup="dialog">${esc(project.name)}</button>`).join('')}</div></section>`).join('')||'<p>Reúne recursos o completa requisitos para habilitar nuevos proyectos.</p>';
 }
 function syncTree(element,models,filter,readyCount){
  const ready=element.querySelector('[data-ux02-tree-ready]');
  const count=String(readyCount??models.filter(n=>n.ready).length);
  if(ready&&ready.textContent!==count)ready.textContent=count;
  for(const node of models){
   const card=element.querySelector('[data-er28-project="'+node.id+'"]');
   if(!card)continue;
   const state=treeState(node);
   if(card.dataset.state!==state)card.dataset.state=state;
   card.classList.toggle('muted',!matchesTreeFilter(node,filter));
   const badge=card.querySelector('[data-tree-status]');
   const linked=Array.from(card.querySelectorAll('.ux02-edge-links button'),el=>el.textContent.replace(/^Requiere /,''));
   const text=treeStatus(node,linked)+(node.repeat?' · '+node.count+'/'+(node.max||'∞'):'');
   if(badge&&badge.textContent!==text)badge.textContent=text;
  }
 }
 function research(m,infrastructure){if(m.tree&&root.AtlasFieldUI?.popup)return researchTree(m,infrastructure);return `<section class="er28-root er28-research"><header class="er28-heading"><div class="er28-institution">${root.AtlasIcons530?.image('investigacion')||symbol('museologia')}<div><span class="er28-eyebrow">SOCIEDAD DE NATURALISTAS · 1842</span><h1>Instituto de Historia Natural</h1><small>${infrastructure?.active?'Infraestructura':esc(m.branch.name)+' · '+m.done+'/'+m.total+' investigaciones completadas'}</small></div></div></header><nav class="er28-branches" aria-label="Ramas de investigación">${infrastructure?`<button type="button" class="${infrastructure.active?'selected':''}" aria-pressed="${infrastructure.active}" data-action="mec02-infra-tab"><strong>Infraestructura</strong></button>`:''}${m.branches.map(b=>`<button type="button" class="${!infrastructure?.active&&m.branch.id===b.id?'selected':''}" aria-pressed="${!infrastructure?.active&&m.branch.id===b.id}" data-action="research-branch" data-id="${b.id}"><strong>${esc(b.name)}</strong><small>${b.done}/${b.total}</small></button>`).join('')}</nav>${infrastructure?.active?infrastructure.html:`<div class="er28-research-controls"><label>Consultar<select data-er28-change="filter">${[['all','Todas'],['available','Disponibles'],['pending','Pendientes'],['completed','Completadas']].map(([id,label])=>`<option value="${id}" ${m.filter===id?'selected':''}>${label}</option>`).join('')}</select></label><label>Proyecto<select data-er28-change="project" aria-controls="er28-project" ${m.projects.length?'':'disabled'}>${m.projects.map(p=>`<option value="${esc(p.id)}" ${m.selected?.id===p.id?'selected':''}>${esc(p.name)}</option>`).join('')||'<option>Sin coincidencias</option>'}</select></label></div>${m.selected?project(m.selected):'<p class="er28-empty">No hay proyectos con este filtro. Cambia el criterio o actualiza la lista al reunir más recursos.</p>'}<div class="er28-project-index"><h2 class="er28-section-heading">Proyectos de ${esc(m.branch.name)} <span>${m.projects.length}</span></h2>${m.projects.map(p=>`<button type="button" class="${p.complete?'complete':''} ${p.id===m.selected?.id?'selected':''}" data-action="er28-project" data-id="${esc(p.id)}"><span>${esc(p.name)}</span><small>${esc(p.status)}</small></button>`).join('')}</div>${fold('research-buffs','Bonificaciones efectivas del Instituto',m.buffs?buffs(m.buffs):'',m.folds['research-buffs'])}<div class="er28-footer-action">${button('er28-refresh',null,'Actualizar proyectos',true,true)}${button('er28-expeditions',null,'Volver al astillero',true,true)}</div>`}</section>`;}
 function detail(key,m){return !m?'':key.startsWith('voyage-possibilities')?possibilities(m):key==='research-buffs'?buffs(m):receipt(m);}
 function bind(element,callbacks){element.addEventListener('change',e=>{const key=e.target.dataset.er28Change;if(key)callbacks.change(key,e.target.value);});element.addEventListener('toggle',e=>{const key=e.target.dataset.er28Fold;if(!key)return;callbacks.fold(key,e.target.open);const body=e.target.querySelector('[data-er28-lazy]');if(e.target.open&&body&&body.dataset.loaded!=='true'){body.innerHTML=detail(key,callbacks.load(key));body.dataset.loaded='true';}},true);element.querySelector('.er28-branches')?.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const tabs=[...element.querySelectorAll('.er28-branches button')],index=tabs.indexOf(e.target);if(index<0)return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[next].click();root.document.querySelectorAll('.er28-branches button')[next]?.focus({preventScroll:true});});}
 function syncVoyageLibrary(element,routes){
  for(const m of routes){
   const trigger=element.querySelector('[data-ux02-open="voyage-'+m.id+'"]');
   const badge=trigger?.querySelector('[data-ux02-voyage-status]');
   if(!badge)continue;
   if(badge.textContent!==m.status)badge.textContent=m.status;
   badge.classList.toggle('ready',m.ready);
   badge.classList.toggle('locked',!!m.missing);
   badge.classList.toggle('materials',!m.ready&&!m.missing);
   const dialog=element.querySelector('[data-ux02-dialog="voyage-'+m.id+'"]');
   const control=dialog?.querySelector('[data-action="sail"]');
   if(control)control.disabled=!m.ready;
   for(const option of m.voyageOptions){
    const action=dialog?.querySelector('[data-id="'+m.id+'|'+option.id+'"]');
    if(action)action.disabled=!option.ready;
   }
  }
 }
 function syncExpeditions(element,m){if(m.routes)syncVoyageLibrary(element,m.routes);for(const job of m.jobs){const row=element.querySelector('[data-er28-job="'+job.id+'"]');if(!row)continue;const time=row.querySelector('.er28-time'),text=job.ready?'Regreso pendiente de resolución automática':job.remaining;if(time.textContent!==text)time.textContent=text;const progress=row.querySelector('progress');if(progress&&job.progress!==null)progress.value=job.progress;}const next=element.querySelector('[data-er28-next]'),text=m.jobs.filter(j=>j.valid).sort((a,b)=>a.endAt-b.endAt)[0]?.remaining||'Sin viajes';if(next&&next.textContent!==text)next.textContent=text;if(m.route){const route=element.querySelector('#er28-route'),button=route?.querySelector('[data-action="sail"]');if(button)button.disabled=!m.route.ready;const warning=route?.querySelector('.er28-route-warning');if(warning)warning.textContent=m.route.missing?'Falta: '+m.route.missing:m.route.ready?'Ruta habilitada. Los mapas y el prestigio no se consumen.':m.route.status==='Flota completa'?'Espera el regreso de un destacamento.':'Reúne los recursos indicados para zarpar.';for(const[k,met]of [['route-money',m.route.moneyMet],['route-knowledge',m.route.knowledgeMet]]){const cost=route?.querySelector('[data-er28-'+k+']');cost?.classList.toggle('met',met);cost?.classList.toggle('missing',!met);}const status=route?.querySelector('.er28-tag');if(status){status.textContent=m.route.status;status.classList.toggle('met',m.route.ready);}}}
 function syncResearch(element,m){const card=element.querySelector('[data-er28-project="'+m.id+'"]');const project=element.querySelector('[data-ux02-dialog="research-project"][open] article');
 const detailCard=project?.querySelector('[data-action="buy-node"][data-id="'+m.id+'"]')?project:card;
 if(!detailCard)return;
 const status=detailCard.querySelector('.er28-tag');if(status){status.textContent=m.status;status.classList.toggle('met',m.ready||m.complete);}const button=detailCard.querySelector('[data-action="buy-node"]');if(button)button.disabled=!m.ready;for(const[key,met]of [['money',m.moneyMet],['knowledge',m.knowledgeMet]]){const cost=detailCard.querySelector('[data-er28-'+key+']');cost?.classList.toggle('met',met);cost?.classList.toggle('missing',!met);}}
 root.AtlasDevelopmentUI=Object.freeze({expeditions,research,project,projectDetail,availableProjects,syncTree,possibilities,receipt,buffs,bind,syncExpeditions,syncResearch});
})(globalThis);
