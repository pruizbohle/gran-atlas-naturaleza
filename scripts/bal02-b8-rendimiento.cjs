'use strict';
// B8 §23: interacciones del Museo, cp7 frente a B8, con la misma partida grande y series alternadas.
// Uso: node scripts/bal02-b8-rendimiento.cjs <árbol cp7> [--write]
const path=require('node:path'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const save=JSON.parse(fs.readFileSync('docs/mec09c/saves/D-final-mec09b.json','utf8'));
for(const k of Object.keys(save.inventory))save.inventory[k]=Math.max(save.inventory[k],25); // inventario grande
const raw=JSON.stringify(save),base=path.resolve(process.argv[2]||'');
async function medida(root){
 process.env.MEC09C_WWW=path.resolve(root,'www');
 const mod=require.resolve('./mec09c-capture.cjs');delete require.cache[mod];
 const srv=await require(mod).serve();
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--no-proxy-server','--enable-precise-memory-info']});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  await ctx.addInitScript(data=>{
   localStorage.setItem('gran_atlas_v05',data);
   const D=Date,s=D.now(),now=Date.UTC(2027,9,30,15);
   globalThis.Date=class extends D{constructor(...a){super(...(a.length?a:[now+D.now()-s]));}static now(){return now+D.now()-s;}};
  },raw);
  const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+srv.address().port+'/index.html');
  await page.waitForFunction(()=>document.querySelector('main#panel')?.children.length>0);
  const click=selector=>page.evaluate(sel=>new Promise(resolve=>{
   document.querySelectorAll('.ach-toast').forEach(t=>t.remove());
   const el=document.querySelector(sel);if(!el)return resolve(null);
   const start=performance.now();el.click();
   requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(performance.now()-start)));
  }),selector);
  const out={},median=a=>a.sort((x,y)=>x-y)[a.length>>1];
  out['abrir Museo']=await click('.mobile-dock [data-tab="museum"]');
  for(const sala of ['samples','fossils','relicts','artifacts','exhibitions'])out['sección '+sala]=await click('[data-action="museum-tab"][data-id="'+sala+'"]');
  out['nodos en #panel (Exposiciones, plegado)']=await page.evaluate(()=>document.querySelectorAll('main#panel *').length);
  // Exponer y retirar una pieza real desde el gabinete de Botánica.
  await click('[data-action="museum-tab"][data-id="samples"]');
  out['abrir gabinete']=await click('[data-mec01-cabinet="Botánica"]>summary');await page.waitForTimeout(300);
  out['abrir ficha de pieza']=await click('[data-mec01-cabinet] [data-mec01-cab-piece] [data-action="m27-open"],[data-mec01-cabinet] [data-mec01-cab-shown] [data-action="m27-open"]');
  await page.waitForTimeout(300);
  const t=[];for(let i=0;i<6;i++){t.push(await click('[data-action="museum-display"]'));await page.waitForTimeout(200);}
  out['exponer/retirar (mediana de 6)']=t.every(x=>x!==null)?median(t):null;
  await page.keyboard.press('Escape');await page.waitForTimeout(200);
  for(const [sala,fold] of [['exhibitions','b8-economia'],['exhibitions','b8-salas'],['samples','b8-colecciones'],['fossils','b8-ciencia'],['artifacts','b8-artefactos']]){
   await click('[data-action="museum-tab"][data-id="'+sala+'"]');
   out['desplegar '+fold]=await click('details[data-b8-fold="'+fold+'"]>summary');
   await page.waitForTimeout(150);
   await click('details[data-b8-fold="'+fold+'"]>summary');
  }
  await click('[data-action="museum-tab"][data-id="exhibitions"]');
  // Actualización periódica con el Museo abierto: tiempo de tarea durante 5 s.
  const cdp=await ctx.newCDPSession(page);await cdp.send('Performance.enable');
  const metric=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
  const a=await metric();await page.waitForTimeout(5000);const b=await metric();
  out['CPU en reposo 5 s']=(b.TaskDuration-a.TaskDuration)*1000;
  out['memoria JS (MB)']=b.JSHeapUsedSize/1048576;out['nodos DOM']=b.Nodes;
  for(const k in out)if(out[k]!==null)out[k]=Math.round(out[k]*10)/10;
  out.errores=errors;return out;
 }finally{await browser.close();srv.close();}
}
(async()=>{
 const series={cp7:[],B8:[]};
 for(const key of ['cp7','B8','B8','cp7','cp7','B8'])series[key].push(await medida(key==='cp7'?base:'.'));
 const resumen={};
 for(const [key,rows] of Object.entries(series))for(const k of Object.keys(rows[0]).filter(k=>k!=='errores'))
  (resumen[k] ||= {})[key]={max:Math.max(...rows.map(r=>r[k]??-1)),min:Math.min(...rows.map(r=>r[k]??-1))};
 const report={criterio_ms:250,resumen,series};
 console.log(JSON.stringify(resumen));console.log(series.B8[0].errores,series.cp7[0].errores);
 if(process.argv.includes('--write'))fs.writeFileSync('docs/bal02/B8-rendimiento.json',JSON.stringify(report,null,1)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1;});
