(function(root){
'use strict';
const categories=Object.freeze({
 all:'Todos',materials:'Materiales',animals:'Animales',fossils:'Fósiles',
 components:'Componentes',collectibles:'Coleccionables',keys:'Objetos clave',artifacts:'Artefactos'
});
const keyItems=new Set(['polar_coat','sounding_kit','oceanic_quadrant']);
const fossilItems=new Set(['fossil_fragment','fossil_amber']);
function category(id,item={}){
 const science=root.AtlasMEC06;
 if(science?.ARTIFACTS[id])return 'artifacts';
 if(item.slot)return 'equipment';
 if(root.AtlasMEC03Catalog?.pieces[id]||item.kind==='regional'||item.kind==='beta')return 'collectibles';
 if(keyItems.has(id)||/_map(?:_piece)?$/.test(id))return 'keys';
 if(science?.COMPONENTS[id])return 'components';
 if(item.kind==='fossil'||fossilItems.has(id))return 'fossils';
 if(item.kind==='animal'||id==='animal_trace')return 'animals';
 return 'materials';
}
root.AtlasInventoryF={categories,category};
})(globalThis);

(function(root){
'use strict';
const F=root.AtlasInventoryF;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=value=>String(value).normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('es');
const quantity=value=>Number(value||0).toLocaleString('es-CL');
const options=(values,selected)=>Object.entries(values).map(([value,label])=>`<option value="${value}"${value===selected?' selected':''}>${esc(label)}</option>`).join('');
const art=(model,size=64)=>model.art(size);
function tile(m){
 return `<button class="bag-tile ${m.rarityIndex==null?'':'bag-rarity-'+m.rarityIndex}" type="button" data-action="inv-f-item" data-id="${esc(m.id)}" aria-label="${esc(m.name)}, ${quantity(m.count)}"><span class="bag-art">${art(m)}</span><span class="bag-count" data-bag-count>×${quantity(m.count)}</span></button>`;
}
function filtersActive(ui){return !!(ui.fQuery.trim()||ui.fCategory!=='all'||ui.fSort!=='alpha');}
function section(ui,equipment){
 const controls=`<div class="bag-tools"><label><span>Categoría</span><select data-bag-filter="fCategory">${options(F.categories,ui.fCategory)}</select></label><label><span>Buscar</span><input type="search" data-bag-filter="fQuery" maxlength="80" value="${esc(ui.fQuery)}" placeholder="Nombre del objeto"></label><label><span>Orden</span><select data-bag-filter="fSort">${options({alpha:'Nombre',quantity:'Cantidad',rarity:'Rareza',category:'Categoría'},ui.fSort)}</select></label></div>`;
 const filters=root.AtlasFieldUI?.filters(controls,filtersActive(ui))||controls;
 return `<section class="bag-root" aria-label="Inventario"><div class="inventory-subtabs" role="tablist" aria-label="Inventario">${[['bolsa','Bolsa'],['equipo','Equipo']].map(([id,label])=>`<button type="button" class="inventory-subtab ${id===ui.view?'active':''}" role="tab" aria-selected="${id===ui.view}" data-action="inv-f-view" data-id="${id}">${label}</button>`).join('')}</div>
 ${ui.view==='equipo'?equipment:`${filters}
 <div class="bag-grid"></div><p class="bag-empty" hidden>Sin objetos en esta vista.</p><button type="button" class="bag-more btn alt" data-action="inv-f-more">Ver más objetos</button>`}
 </section>`;
}
function selected(rows,ui){
 const query=norm(ui.fQuery).trim();
 return rows.filter(m=>(ui.fCategory==='all'||ui.fCategory===m.category)&&(!query||norm(m.name+' '+m.id).includes(query))).sort((a,b)=>
  (ui.fSort==='quantity'?b.count-a.count:ui.fSort==='rarity'?(b.rarityIndex??-1)-(a.rarityIndex??-1):ui.fSort==='category'?F.categories[a.category].localeCompare(F.categories[b.category],'es'):0)||a.name.localeCompare(b.name,'es')||a.id.localeCompare(b.id));
}
function detail(m){
 const destinations=links=>links.map(([type,id,label])=>`<button type="button" class="ux3410-link" data-action="ux-open" data-id="${esc(type+'|'+id)}">${esc(label)}</button>`).join('');
 const facts=[['Posesión total',quantity(m.count+(m.committed||0))]];
 if(m.committed)facts.push(['En actividades (ya descontadas)',quantity(m.committed)],['En bolsa',quantity(m.count)]);
 if(m.protected)facts.push(['Protegidas para colección',quantity(m.protected)]);
 if(m.tradable!==undefined)facts.push(['Para intercambio',quantity(m.tradable)]);
 if(m.exhibited!==undefined)facts.push(['Expuestas',quantity(m.exhibited)]);
 if(m.reserved>0)facts.push(['Reservadas para suministros',quantity(Math.min(m.count,m.reserved))]);
 if(m.available!==undefined)facts.push([m.tradable!==undefined?'Sin exponer':'Disponibles',quantity(m.available)]);
 if(m.location)facts.push(['Ubicación',m.location]);
 if(m.origin)facts.push(['Procedencia',m.origin]);
 if(m.family)facts.push(['Familia',m.family]);
 if(m.places?.length)facts.push(['Destinos',m.places.join(', ')]);
 if(m.accredited)facts.push(['Progresión','Acreditado']);
 return `<header class="bag-sheet-header"><div class="bag-sheet-art">${art(m,128)}</div><div><h2 id="bag-dialog-title">${esc(m.name)}</h2><p>${esc(F.categories[m.category]||'Equipo')}${m.rarity?' · '+esc(m.rarity):''}</p></div></header>
 <dl class="bag-facts">${facts.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
 ${m.description?`<p>${esc(m.description)}</p>`:''}
 ${m.links?.length?`<nav class="bag-links" aria-label="Destinos">${destinations(m.links.slice(0,3))}${m.links.length>3?`<details><summary>Otros destinos</summary>${destinations(m.links.slice(3))}</details>`:''}</nav>`:''}
 ${m.sources?.length?`<details><summary>Fuentes de obtención</summary><ul>${m.sources.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:''}
 ${m.uses?.length?`<details><summary>Usos</summary><ul>${m.uses.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:''}`;
}
Object.assign(F,{esc,art,tile,section,selected,detail,quantity,filtersActive});
})(globalThis);

(function(root){
'use strict';
const F=root.AtlasInventoryF;
const slots=Object.freeze({hat:'Cabeza',torso:'Torso',instrument:'Instrumento',necklace:'Colgante'});
const garments=Object.freeze(Object.fromEntries([
 ['naturalist_vest','Chaleco de naturalista'],['exploration_jacket','Chaqueta de exploración'],
 ['waterproof_coat','Abrigo impermeable'],['advanced_expedition_coat','Abrigo de expedición avanzado']
].map(([id,name])=>[id,Object.freeze({name,kind:'equip',slot:'torso',bonus:'Efectos pendientes de BAL-01.',pendingBalance:true})])));
const garmentArt=id=>'<img src="img/equipo-ux01f/'+id+'.webp" alt="" decoding="async" loading="lazy">';
function kitChoices(slot,items,state,art){
 return Object.entries(items).filter(([id,item])=>item.slot===slot&&state.inventory[id]>0).map(([id,item])=>{
  const active=state.equipment[slot]===id;
  return `<button type="button" class="kit-piece ${active?'active':''}" data-action="inv-f-piece" data-id="${F.esc(id)}" aria-haspopup="dialog" aria-label="${F.esc(item.name)}${active?', equipado':''}">${art(id,64)}<span>${F.esc(item.name)}</span></button>`;
 }).join('');
}
function equipment(items,state,art){
 const active=Object.entries(slots).filter(([slot])=>items[state.equipment[slot]]);
 const summaries=active.map(([slot])=>items[state.equipment[slot]]);
 const effects=summaries.length?`<ul>${summaries.map(item=>`<li><strong>${F.esc(item.name)}</strong> · ${F.esc(item.bonus)}</li>`).join('')}</ul>`:'<p>Sin piezas equipadas.</p>';
 return `<section class="kit-root" aria-label="Equipo del naturalista">
 <div class="ux02-kit-slots">${Object.entries(slots).map(([slot,label])=>{
  const id=state.equipment[slot];
  return `<button type="button" class="kit-slot ${id?'active':''}" data-action="${id?'inv-f-piece':'inv-f-slot'}" data-id="${F.esc(id||slot)}" aria-haspopup="dialog" aria-label="${label}: ${F.esc(items[id]?.name||'vacío')}"><span class="kit-art">${id?art(id,64):'<span aria-hidden="true">—</span>'}</span><strong>${label}</strong></button>`;
 }).join('')}</div>
 <button type="button" class="btn alt ux02-kit-effects" data-ux02-open="kit-bonuses" aria-haspopup="dialog">Bonificaciones · ${active.length}/4</button>
 ${root.AtlasFieldUI?.popup('kit-bonuses','Bonificaciones activas',effects)||effects}
 <div class="ux02-kit-library">${Object.entries(slots).map(([slot,label])=>{
  const choices=kitChoices(slot,items,state,art);
  return choices?`<section><h3>${label}</h3><div class="ux02-kit-items">${choices}</div></section>`:'';
 }).join('')||'<p class="small">Sin piezas de equipo en posesión.</p>'}</div>
 </section>`;
}
function slotDialog(slot,items,state,art){
 const choices=kitChoices(slot,items,state,art);
 return `<h2 id="bag-dialog-title">${slots[slot]}</h2>${choices?`<div class="ux02-kit-items">${choices}</div>`:`<p>${slot==='torso'?'Las prendas de torso están pendientes de BAL-01.':'Sin piezas compatibles en posesión.'}</p><button class="ux3410-link" type="button" data-action="ux-open" data-id="workshop|fabrication">Consultar Taller</button>`}`;
}
function pieceDialog(id,items,state,art){
 const item=items[id],active=state.equipment[item.slot],isEquipped=active===id;
 const comparison=isEquipped?'Esta pieza ocupa la ranura.':active?items[active].name+' · '+items[active].bonus:'Ranura vacía';
 return `<header class="bag-sheet-header"><div class="bag-sheet-art">${art(id,128)}</div><div><h2 id="bag-dialog-title">${F.esc(item.name)}</h2><p>${slots[item.slot]} · ${isEquipped?'Equipado':'En posesión'}</p></div></header>
 <p><strong>Bonificación</strong><br>${F.esc(item.bonus)}</p><p><strong>Comparación con el equipo activo</strong><br>${F.esc(comparison)}</p>
 <button type="button" class="btn" data-action="inv-f-equip" data-id="${F.esc(id)}">${isEquipped?'Desequipar':'Equipar'}</button>`;
}
Object.assign(F,{slots,garments,garmentArt,equipment,slotDialog,pieceDialog});
})(globalThis);
