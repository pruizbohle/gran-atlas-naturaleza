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
function section(ui,equipment){
 return `<section class="bag-root" aria-label="Inventario"><div class="inventory-subtabs" role="tablist" aria-label="Inventario">${[['bolsa','Bolsa'],['equipo','Equipo']].map(([id,label])=>`<button type="button" class="inventory-subtab ${id===ui.view?'active':''}" role="tab" aria-selected="${id===ui.view}" data-action="inv-f-view" data-id="${id}">${label}</button>`).join('')}</div>
 ${ui.view==='equipo'?equipment:`<div class="bag-tools"><label><span>Categoría</span><select data-bag-filter="fCategory">${options(F.categories,ui.fCategory)}</select></label><label><span>Buscar</span><input type="search" data-bag-filter="fQuery" maxlength="80" value="${esc(ui.fQuery)}" placeholder="Nombre del objeto"></label><label><span>Orden</span><select data-bag-filter="fSort">${options({alpha:'Nombre',quantity:'Cantidad',rarity:'Rareza',category:'Categoría'},ui.fSort)}</select></label></div>
 <div class="bag-grid"></div><p class="bag-empty" hidden>Sin objetos en esta vista.</p><button type="button" class="bag-more btn alt" data-action="inv-f-more">Ver más objetos</button>`}
 </section>`;
}
function selected(rows,ui){
 const query=norm(ui.fQuery).trim();
 return rows.filter(m=>(ui.fCategory==='all'||ui.fCategory===m.category)&&(!query||norm(m.name+' '+m.id).includes(query))).sort((a,b)=>
  (ui.fSort==='quantity'?b.count-a.count:ui.fSort==='rarity'?(b.rarityIndex??-1)-(a.rarityIndex??-1):ui.fSort==='category'?F.categories[a.category].localeCompare(F.categories[b.category],'es'):0)||a.name.localeCompare(b.name,'es')||a.id.localeCompare(b.id));
}
function detail(m){
 const facts=[['Posesión total',quantity(m.count)]];
 if(m.exhibited!==undefined)facts.push(['Expuestas',quantity(m.exhibited)]);
 if(m.reserved>0)facts.push(['Reservadas para suministros',quantity(m.reserved)]);
 if(m.available!==undefined)facts.push(['Disponibles',quantity(m.available)]);
 if(m.location)facts.push(['Ubicación',m.location]);
 if(m.origin)facts.push(['Procedencia',m.origin]);
 if(m.family)facts.push(['Familia',m.family]);
 if(m.places?.length)facts.push(['Destinos',m.places.join(', ')]);
 if(m.accredited)facts.push(['Progresión','Acreditado']);
 return `<header class="bag-sheet-header"><div class="bag-sheet-art">${art(m,128)}</div><div><h2 id="bag-dialog-title">${esc(m.name)}</h2><p>${esc(F.categories[m.category]||'Equipo')}${m.rarity?' · '+esc(m.rarity):''}</p></div></header>
 <dl class="bag-facts">${facts.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
 ${m.description?`<p>${esc(m.description)}</p>`:''}
 ${m.links?.length?`<nav class="bag-links" aria-label="Destinos">${m.links.map(([type,id,label])=>`<button type="button" class="ux3410-link" data-action="ux-open" data-id="${esc(type+'|'+id)}">${esc(label)}</button>`).join('')}</nav>`:''}
 ${m.sources?.length?`<details><summary>Fuentes de obtención</summary><ul>${m.sources.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:''}
 ${m.uses?.length?`<details><summary>Usos</summary><ul>${m.uses.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:''}`;
}
Object.assign(F,{esc,art,tile,section,selected,detail,quantity});
})(globalThis);
