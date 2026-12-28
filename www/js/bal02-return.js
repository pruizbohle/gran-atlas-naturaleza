'use strict';
// BAL-02 B9.17 · Resumen de regreso. Solo compara dos fotografías de la partida y las presenta:
// no liquida, no cobra y no entrega nada (eso lo hace el motor antes de que se muestre).
(root=>{
const MIN_AWAY=10*60000;
const num=v=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:2});
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const duration=ms=>{const m=Math.floor(ms/60000),d=Math.floor(m/1440),h=Math.floor(m%1440/60);
 return d?d+' d '+h+' h':h?h+' h '+(m%60)+' min':m+' min';};
const gains=(a={},b={})=>Object.keys(b).map(k=>[k,(Number(b[k])||0)-(Number(a[k])||0)]).filter(([,n])=>n>0.004);
function diff(before,after,away){
 const still=new Set(after.jobs.map(j=>j.key)),done=new Set(before.history);
 const completed=after.historyRows.filter(r=>!done.has(r.uid)).map(r=>({kind:r.kind,label:r.label}))
  .concat(before.jobs.filter(j=>!j.tracked&&!still.has(j.key)).map(j=>({kind:j.kind,label:j.label})));
 const waiting=new Set(after.waiting);
 return {away,
  field:{used:Math.min(away,before.fieldMs),window:before.fieldMs},
  museum:{used:Math.min(away,before.museumMs),window:before.museumMs},
  money:after.money-before.money,knowledge:after.knowledge-before.knowledge,
  sightings:gains(before.sightings,after.sightings).reduce((t,[,n])=>t+n,0),
  species:Object.keys(after.discovered).filter(k=>after.discovered[k]&&!before.discovered[k]),
  income:gains(before.income,after.income),
  evidence:gains(before.evidence,after.evidence),
  items:gains(before.inventory,after.inventory),
  completed,
  started:before.waiting.filter(uid=>!waiting.has(uid)).length,
  published:Object.keys(after.published).filter(k=>after.published[k]&&!before.published[k]).length};
}
// B10. Un solo parte acumulado. Los totales sobreviven al límite de detalle.
function valid(d){
 return d?.schema===1&&Number.isFinite(d.until)&&d.away>=0&&Number.isFinite(d.away)
  &&['money','knowledge','sightings','published','started','count','periods'].every(k=>Number.isFinite(d[k]))
  &&['field','museum'].every(k=>Number.isFinite(d[k]?.used)&&Number.isFinite(d[k]?.window))
  &&['income','items','evidence'].every(k=>Array.isArray(d[k])&&d[k].length<=2000&&d[k].every(r=>Array.isArray(r)&&typeof r[0]==='string'&&Number.isFinite(r[1])))
  &&Array.isArray(d.species)&&d.species.length<=2000&&d.species.every(k=>typeof k==='string')
  &&Array.isArray(d.completed)&&d.completed.length<=40&&d.completed.every(j=>Object.hasOwn(KINDS,j?.kind)&&typeof j.label==='string');
}
function consolidate(previous,d,until){
 const old=valid(previous)?previous:null;
 const resume=old?.partial===true&&d.away===0;
 if(old&&old.until>=until&&!resume)return old;
 if(resume)until=Math.max(until,old.until);
 const out={...d,schema:1,until,count:(old?.count||0)+d.completed.length,periods:(old?.periods||0)+(resume?0:1)};
 for(const k of ['away','money','knowledge','sightings','published','started'])out[k]+=old?.[k]||0;
 for(const k of ['field','museum'])out[k]={...d[k],used:d[k].used+(old?.[k].used||0)};
 for(const k of ['items','income','evidence']){
  const totals=new Map(old?.[k]);
  for(const [id,n] of d[k])totals.set(id,(totals.get(id)||0)+n);
  out[k]=[...totals].slice(-2000);
 }
 out.species=[...new Set([...(old?.species||[]),...d.species])].slice(-2000);
 out.completed=[...(old?.completed||[]),...d.completed].slice(-40);
 return out;
}
const empty=d=>!d.evidence?.length&&!d.sightings&&!d.completed.length&&!d.items.length&&!d.income.length&&!d.started&&!d.published&&Math.abs(d.money)<0.005&&!d.knowledge;
const KINDS={campaign:'Campañas terminadas',voyage:'Expediciones terminadas',trade:'Envíos comerciales cobrados',dig:'Excavaciones terminadas',survey:'Rastreos de relictos terminados',prospect:'Prospecciones terminadas'};
const signed=v=>(v>0?'+':v<0?'−':'')+num(Math.abs(v));
function html(d,names){
 const row=(k,v)=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>';
 const fold=(title,list)=>list.length?'<details><summary>'+title+'</summary><ul>'+list.map(x=>'<li>'+x+'</li>').join('')+'</ul></details>':'';
 let out='<h2 id="b9-return-title" tabindex="-1">Tu regreso</h2><p>Has estado fuera '+duration(d.away)+'. Todo esto ya está anotado en tu partida.</p><dl class="b9-ledger">'+
  row('Avistamientos',num(d.sightings))+row('Conocimiento','<span>'+signed(d.knowledge)+' K</span>')+row('Libras (variación neta)',(d.money<0?'−':'+')+'£'+num(Math.abs(d.money)))+
  (d.species.length?row('Especies nuevas',d.species.length):'')+(d.published?row('Monografías publicadas',d.published):'')+
  (d.started?row('Iniciadas desde la cola',d.started):'')+'</dl>';
 if(d.periods>1)out+='<p>'+num(d.periods)+' ausencias acumuladas. Los máximos indicados corresponden a la última ausencia.</p>';
 if(d.count>d.completed.length)out+='<p>'+num(d.count)+' trabajos terminados. Detalle de los últimos 40.</p>';
 out+=fold('Evidencias científicas', (d.evidence||[]).map(([id,n])=>esc(names.species(id))+' ×'+num(n)));
 const groups=Object.create(null);for(const c of d.completed)(groups[c.kind]??=[]).push(esc(c.label));
 out+=Object.entries(groups).map(([k,l])=>fold((KINDS[k]||'Trabajos terminados')+' · '+l.length,l)).join('');
 out+=fold('Hallazgos y materiales · '+d.items.length,d.items.map(([id,n])=>esc(names.item(id))+' ×'+num(n)));
 out+=fold('Ingresos por origen',d.income.map(([k,n])=>esc(names.source(k))+': £'+num(n)));
 out+=fold('Especies nuevas · '+d.species.length,d.species.map(id=>esc(names.species(id))));
 out+='<p class="small">Observación automática: '+duration(d.field.used)+' aprovechadas (máximo '+duration(d.field.window)+'). Museo: '+duration(d.museum.used)+' (máximo '+duration(d.museum.window)+'). Los trabajos con plazo terminan en su fecha.</p>';
 return out+'<form method="dialog"><button type="submit" class="btn">Continuar</button></form>';
}
function open(d,names,doc){
 const box=doc.createElement('dialog');box.id='b9-return';box.className='b9-return';
 box.setAttribute('aria-labelledby','b9-return-title');box.innerHTML=html(d,names);
 doc.body.appendChild(box);
 if(typeof box.showModal!=='function')return;
 const previous=doc.activeElement;
 box.addEventListener('close',()=>{box.remove();previous?.focus?.();});
 box.showModal();box.querySelector('h2')?.focus();
}
// Aviso que no bloquea la pantalla: el resumen completo se abre solo si se pide.
function show(d,names,doc=root.document){
 if(!doc?.body||typeof doc.createElement!=='function'||empty(d))return false;
 doc.getElementById?.('b9-return-notice')?.remove?.();
 const note=doc.createElement('aside');note.id='b9-return-notice';note.className='b9-return-notice';note.setAttribute('role','status');
 note.innerHTML='<button type="button" class="b9-open">Has estado fuera '+duration(d.away)+' · <strong>Ver resumen</strong></button><button type="button" class="b9-dismiss" aria-label="Cerrar aviso de regreso">×</button>';
 doc.body.appendChild(note);
 note.querySelector?.('.b9-open')?.addEventListener('click',()=>{note.remove();open(d,names,doc);names.read?.();});
 note.querySelector?.('.b9-dismiss')?.addEventListener('click',()=>{note.remove();names.read?.();});
 return true;
}
root.AtlasReturn=Object.freeze({MIN_AWAY,diff,consolidate,valid,empty,html,show,duration});
if(typeof module!=='undefined')module.exports=root.AtlasReturn;
})(typeof globalThis!=='undefined'?globalThis:this);
