'use strict';
// B9.20 · cp8 frente a B9 en el mismo navegador, resolución, partidas y método (series alternas).
// Uso: node scripts/bal02-b9-rendimiento.cjs --base <checkout cp8> [--series 3] [--reps 7] [--out docs/bal02]
const path=require('node:path'),fs=require('node:fs'),{spawnSync}=require('node:child_process');
const args=process.argv.slice(2),arg=(n,d)=>args.includes(n)?args[args.indexOf(n)+1]:d;
const root=path.resolve(__dirname,'..');
const NOW=Date.UTC(2027,9,30,15),STATES=['I','H'];
const TABS=['atlas','field','journal','research','society','bestiary','expeditions','objects','museum'];
async function worker(www,reps,out){
 process.env.MEC09C_WWW=www;
 const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),{serve}=require('./mec09c-capture.cjs');
 const states=require('../tests/helpers/bal02-b9-states.cjs')(NOW);
 const srv=await serve(),browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--no-proxy-server']});
 const rows={};let state;
 const add=(k,v)=>(rows[process.env.B10_PERF?state+' · '+k:k]??=[]).push(v);
 for(const id of STATES){
  state=id;
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  await context.addInitScript(([save,now])=>{if(!sessionStorage.getItem('b9')){localStorage.clear();localStorage.setItem('gran_atlas_v05',save);sessionStorage.setItem('b9','1');}
   const D=Date,s=D.now();globalThis.Date=class extends D{constructor(...a){super(...(a.length?a:[now+D.now()-s]));}static now(){return now+D.now()-s;}};},[JSON.stringify(states[id]),NOW]);
  const page=await context.newPage(),url='http://127.0.0.1:'+srv.address().port+'/index.html';
  const ready=()=>page.waitForFunction(()=>document.querySelector('main#panel')?.children.length>0);
  const time=(selector)=>page.evaluate(async selector=>{const el=document.querySelector(selector);if(!el)return null;const t=performance.now();el.click();
   document.body.offsetHeight;await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));return performance.now()-t;},selector);
  const put=async(k,s)=>{const v=await time(s);if(v!=null)add(k,v);};
  let t=Date.now();await page.goto(url);await ready();add('carga en frío',Date.now()-t);
  for(let i=0;i<3;i++){t=Date.now();await page.reload();await ready();add('carga con caché',Date.now()-t);}
  await page.waitForTimeout(1500);
  for(let i=0;i<reps;i++){
   for(const tab of TABS){await put((i?'cambio':'primera apertura')+' · '+tab,'.mobile-dock [data-tab="'+tab+'"]');await page.waitForTimeout(40);}
   await page.evaluate(()=>document.querySelector('.mobile-dock [data-tab="museum"]').click());
   for(const room of ['samples','fossils','artifacts','exhibitions'])await put('museo · sala '+room,'[data-action="museum-tab"][data-id="'+room+'"]');
   await page.evaluate(()=>document.querySelector('[data-action="museum-tab"][data-id="fossils"]')?.click());
   await put('ficha de museo · abrir','main#panel [data-action="m27-open"]');await put('ficha de museo · cerrar','[data-action="m27-close"]');
   await page.keyboard.press('Escape');
   await put('excavaciones · abrir','[data-m27-fold="dig-sites"]>summary');
   await page.evaluate(()=>document.querySelector('.mobile-dock [data-tab="objects"]').click());
   await put('inventario · ficha abrir','main#panel [data-action="inv-f-item"]');await page.keyboard.press('Escape');
   await put('filtros · abrir','.ux02-filter-tool');await page.keyboard.press('Escape');
   await page.evaluate(()=>document.querySelector('.mobile-dock [data-tab="research"]').click());
   await put('investigación · rama','[data-action="research-branch"]:not(.selected)');
   add('guardar (exportación)',await page.evaluate(()=>{const t=performance.now();JSON.stringify(AtlasSaveBridge.getSaveData());return performance.now()-t;}));
  }
  if(process.env.B10_PERF){
   add('restaurar',await page.evaluate(()=>{const s=AtlasSaveBridge.getSaveData(),t=performance.now();AtlasSaveBridge.restoreGame(s);return performance.now()-t;}));
   // Sembrar J después del pagehide anterior y antes de arrancar el motor.
   // La pestaña saliente puede persistir su propio estado durante la navegación.
   await page.addInitScript(save=>localStorage.setItem('gran_atlas_v05',JSON.stringify(save)),states.J);
   await page.reload();await page.waitForSelector('.b9-open',{timeout:45000});
   await put('resumen de regreso','.b9-open');
  }
  await context.close();
 }
 await browser.close();srv.close();fs.writeFileSync(out,JSON.stringify(rows));
}
const stats=v=>{const s=[...v].sort((a,b)=>a-b),at=q=>s[Math.min(s.length-1,Math.ceil(q*s.length)-1)];return {n:s.length,min:s[0],mediana:at(.5),p95:at(.95),max:s.at(-1),mas250:s.filter(x=>x>250).length};};
if(args[0]==='--worker'){worker(args[1],Number(args[2]),args[3]).catch(e=>{console.error(e);process.exit(1);});}
else{
 const current=args.includes('--b10');if(current)process.env.B10_PERF='1';
 const series=Number(arg('--series',3)),reps=Number(arg('--reps',7)),builds={cp8:path.join(path.resolve(arg('--base','/tmp/cp8')),'www'),b9:path.join(root,'www')},all={cp8:{},b9:{}},byserie=[];
 for(let i=0;i<series;i++)for(const k of i%2?['b9','cp8']:['cp8','b9']){
  const tmp='/tmp/perf-'+k+'-'+i+'.json',r=spawnSync(process.execPath,[__filename,'--worker',builds[k],String(reps),tmp],{stdio:'inherit',env:process.env});
  if(r.status)process.exit(r.status);
  const rows=JSON.parse(fs.readFileSync(tmp,'utf8'));
  for(const [op,v] of Object.entries(rows)){(all[k][op]??=[]).push(...v);byserie.push([i+1,current?(k==="cp8"?"cp9":"b10"):k,op,...Object.values(stats(v))]);}
  console.log('serie',i+1,current?(k==='cp8'?'cp9':'b10'):k,'lista');
 }
 const out=path.resolve(root,arg('--out','docs/bal02'));
 const table=Object.keys(all.cp8).map(op=>({operacion:op,cp8:stats(all.cp8[op]),b9:all.b9[op]?stats(all.b9[op]):null}));
 const prefix=current?'B10':'B9';
 const resultados=current?table.map(({operacion,cp8,b9})=>({operacion,cp9:cp8,b10:b9})):table;
 fs.writeFileSync(path.join(out,prefix+'-rendimiento.json'),JSON.stringify({entorno:{node:process.version,cpu:require('node:os').cpus().length,viewport:'390x844',estrangulamiento:'ninguno',estados:STATES,series,reps,sintetico:true},resultados},null,1));
 fs.writeFileSync(path.join(out,prefix+'-rendimiento-series.csv'),'serie,version,operacion,n,min,mediana,p95,max,mas250\n'+byserie.map(r=>r.map((x,i)=>typeof x==='number'&&i>3?x.toFixed(1):typeof x==='string'?'"'+x+'"':x).join(',')).join('\n')+'\n');
 for(const r of table)console.log(r.operacion.padEnd(34),['cp8','b9'].map(k=>r[k]?r[k].mediana.toFixed(0)+'/'+r[k].p95.toFixed(0)+'/'+r[k].max.toFixed(0)+' >250:'+r[k].mas250:'-').join('   '));
}
