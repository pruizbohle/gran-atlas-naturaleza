'use strict';
// B9: auditoría en navegador con partidas sintéticas. Recorre módulos y subpestañas, mide desbordes,
// controles pequeños o sin nombre y errores; guarda capturas en OUT si se indica.
// Uso: node scripts/bal02-b9-audit.cjs [--states=A,B] [--views=390x844] [--root=.] [--shots=DIR] [--json=fichero]
const path=require('node:path'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const arg=(k,d)=>(process.argv.find(a=>a.startsWith('--'+k+'='))||'').split('=')[1]||d;
const root=path.resolve(arg('root','.'));process.env.MEC09C_WWW=path.join(root,'www');process.env.PLAYWRIGHT||=require.resolve('playwright');
const {serve}=require('./mec09c-capture.cjs'),states=require('../tests/helpers/bal02-b9-states.cjs')();
const NOW=Date.UTC(2027,9,30,15);
const TABS=['atlas','field','journal','research','society','bestiary','expeditions','objects','museum'];
function measure(){
 const P=document.querySelector('main#panel'),vw=innerWidth;
 const vis=e=>{const b=e.getBoundingClientRect(),cs=getComputedStyle(e);return b.width>0&&b.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&e.checkVisibility();};
 const ctr=[...document.querySelectorAll('button,a[href],select,input:not([type=hidden]),summary,[role=button]')].filter(vis);
 const name=e=>(e.getAttribute('aria-label')||e.getAttribute('title')||e.labels?.[0]?.textContent||e.textContent||'').trim();
 const label=e=>(e.tagName.toLowerCase()+'.'+String(e.className).split(' ')[0]+' '+name(e).slice(0,30));
 const size=e=>{const t=e.matches('input[type=checkbox],input[type=radio]')?e.closest('label')||e:e;return t.getBoundingClientRect();};
 const tiny=ctr.filter(e=>size(e).height<32||size(e).width<32);
 let clipped=[];for(const e of P.querySelectorAll('*')){const b=e.getBoundingClientRect();if(b.width>0&&b.right>vw+2&&e.checkVisibility()){let p=e.parentElement,sc=false;while(p&&p!==P){const o=getComputedStyle(p).overflowX;if(o!=='visible'){sc=true;break;}p=p.parentElement;}if(!sc)clipped.push(label(e));}}
 return {overflowX:Math.max(0,document.documentElement.scrollWidth-vw,P.scrollWidth-P.clientWidth),clipped:clipped.slice(0,4),
  small:tiny.length,smallSamples:[...new Set(tiny.map(e=>label(e)+' '+Math.round(size(e).width)+'x'+Math.round(size(e).height)))].slice(0,6),
  unnamed:ctr.filter(e=>!name(e)).map(label).slice(0,5),dom:P.getElementsByTagName('*').length,scroll:P.scrollHeight,
  chars:P.innerText.length,badText:(P.innerText.match(/undefined|NaN|\[object|null\b|Infinity/g)||[]).slice(0,5)};
}
(async()=>{
 const ids=arg('states','A,B,C,D,E,F,G,H,I,J').split(','),views=arg('views','390x844').split(',').map(v=>v.split('x').map(Number)),shots=arg('shots','');
 const srv=await serve(),browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--no-proxy-server']}),rows=[];
 for(const id of ids)for(const [w,h] of views){
  const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:w<700,hasTouch:w<700,serviceWorkers:'block'});
  await ctx.addInitScript(([v,now])=>{if(!sessionStorage.getItem('b9')){localStorage.clear();if(v)localStorage.setItem('gran_atlas_v05',v);sessionStorage.setItem('b9','1');}
   const D=Date,s=D.now();globalThis.Date=class extends D{constructor(...a){super(...(a.length?a:[now+D.now()-s]));}static now(){return now+D.now()-s;}};},[states[id]?JSON.stringify(states[id]):null,NOW]);
  const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message.slice(0,160)));
  await page.goto('http://127.0.0.1:'+srv.address().port+'/index.html');
  await page.waitForFunction(()=>document.querySelector('main#panel')?.children.length>0);await page.waitForTimeout(1600);
  const shot=async name=>{if(shots)await page.screenshot({path:path.join(shots,id+'-'+name+'-'+w+'.png')});};
  if(await page.locator('dialog[open]').count()){await shot('dialogo');await page.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));}
  for(const tab of TABS){
   const click=async s=>page.evaluate(s=>{document.querySelectorAll('.ach-toast').forEach(t=>t.remove());const b=document.querySelector(s);if(!b)return false;b.click();return true;},s);
   if(!await click('.mobile-dock [data-tab="'+tab+'"]')&&!await click('[data-tab="'+tab+'"]'))continue;
   await page.waitForTimeout(250);await shot(tab);rows.push({state:id,w,h,view:tab,...await page.evaluate(measure)});
   const subs=await page.evaluate(()=>[...document.querySelectorAll('main#panel [role=tab]:not(.active),main#panel .subtab:not(.active)')].map(b=>b.dataset.action?'[data-action="'+b.dataset.action+'"][data-id="'+(b.dataset.id||'')+'"]':null).filter(Boolean).slice(0,8));
   for(const s of subs){if(!await click('main#panel '+s))continue;await page.waitForTimeout(200);const sub=tab+':'+(s.match(/data-id="([^"]*)"/)?.[1]||s);await shot(sub.replace(/[^\w-]/g,'_'));rows.push({state:id,w,h,view:sub,...await page.evaluate(measure)});}
  }
  if(errors.length)rows.push({state:id,w,h,view:'ERRORES',errors});
  await ctx.close();
 }
 await browser.close();srv.close();
 if(arg('json',''))fs.writeFileSync(arg('json',''),JSON.stringify(rows,null,1)+'\n');
 const bad=rows.filter(r=>r.errors||r.overflowX||r.clipped?.length||r.unnamed?.length||r.badText?.length);
 console.log('vistas',rows.length,'con incidencias',bad.length);
 for(const r of bad)console.log(JSON.stringify({s:r.state,w:r.w,v:r.view,ov:r.overflowX,cl:r.clipped,un:r.unnamed,bad:r.badText,err:r.errors}));
 const small={};for(const r of rows)for(const x of r.smallSamples||[]){const k=r.view.split(':')[0]+' · '+x;small[k]=(small[k]||0)+1;}
 console.log('pequeños',JSON.stringify(Object.entries(small).sort((a,b)=>b[1]-a[1]).slice(0,40)));
})().catch(e=>{console.error(e);process.exitCode=1;});
