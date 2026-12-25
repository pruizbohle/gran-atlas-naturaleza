'use strict';
// Diagnóstico adicional al caso 11 de MEC-09C. Mide todas las pestañas aun si una excede el umbral.
const path=require('node:path'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
process.env.PLAYWRIGHT ||= require.resolve('playwright');
const tabs=['atlas','field','journal','research','society','bestiary','expeditions','objects','museum'];
const raw=fs.readFileSync('docs/mec09c/saves/D-final-mec09b.json','utf8');
async function medida(root){
 process.env.MEC09C_WWW=path.resolve(root,'www');
 const mod=require.resolve('./mec09c-capture.cjs');
 delete require.cache[mod];
 const srv=await require(mod).serve();
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--no-proxy-server']});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  await ctx.addInitScript(data=>{
   localStorage.setItem('gran_atlas_v05',data);
   const D=Date,s=D.now(),now=Date.UTC(2027,9,30,15);
   globalThis.Date=class extends D{constructor(...a){super(...(a.length?a:[now+D.now()-s]));}static now(){return now+D.now()-s;}};
  },raw);
  const page=await ctx.newPage();
  await page.goto('http://127.0.0.1:'+srv.address().port+'/index.html');
  await page.waitForFunction(()=>document.querySelector('main#panel')?.children.length>0);
  await page.evaluate(()=>document.querySelectorAll('.ach-toast').forEach(t=>t.remove()));
  const tiempos={};
  for(const t of tabs)tiempos[t]=Math.round(await page.evaluate(tab=>new Promise(resolve=>{
   const start=performance.now();
   document.querySelector('.mobile-dock [data-tab="'+tab+'"]').click();
   requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(performance.now()-start)));
  }),t));
  return tiempos;
 }finally{await browser.close();srv.close();}
}
(async()=>{
 if(!process.argv[2])throw Error('Indicar ruta al árbol de cp6');
 const series={cp6:[],B7:[]};
 for(const key of ['cp6','B7','B7','cp6','cp6','B7'])series[key].push(await medida(key==='cp6'?process.argv[2]:'.'));
 console.log(JSON.stringify(series));
})().catch(e=>{console.error(e);process.exitCode=1;});
