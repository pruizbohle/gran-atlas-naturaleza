'use strict';
// BAL-02 B6 · Taller paleontológico en Chromium móvil con una partida sintética (perfil efímero, nunca un dispositivo).
process.env.PLAYWRIGHT ||= require.resolve("playwright");
const assert=require('node:assert/strict');
const {serve}=require('./mec09c-capture.cjs');
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const fixture=require('../docs/mec09c/saves/D-final-mec09b.json');
async function check(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']});
 const server=await serve();
 try{
  for(const width of [320,390]){
   const ctx=await browser.newContext({viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
   const save=JSON.parse(JSON.stringify(fixture));
   Object.assign(save,{helpers:0,autoPending:[],money:1e6,knowledge:1e6,regionsVisited:{...save.regionsVisited,'HX-02-02':true}});
   save.museum={...save.museum,collections:{...save.museum?.collections,velociraptor_mount:true}};
   save.inventory={...save.inventory,bone_short:40,fossil_hollow_bone:20,fossil_feather_impression:10,fossil_track:10,fossil_claw:10};
   await ctx.addInitScript(data=>{if(!localStorage.getItem('gran_atlas_v05')){data.lastTick=Date.now();data.lastGrant=0;localStorage.setItem('gran_atlas_v05',JSON.stringify(data));}},save);
   const p=await ctx.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(12000);
   await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
   const go=selector=>p.locator(selector).first().evaluate(el=>el.click());
   const fits=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'desborde '+width);
   const shot=async name=>{if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-'+name+'-'+width+'.png'});};
   const read=()=>p.evaluate(()=>window.AtlasSaveBridge.getSaveData());
   await go('.mobile-dock [data-tab="museum"]');
   await go('[data-action="museum-tab"][data-id="fossils"]');
   await go('[data-m27-fold="dig-sites"] summary');
   await p.locator('select[data-m27-filter="orientation"]').selectOption('denticion');
   await p.locator('.m27-sites article').first().waitFor();
   assert.match(await p.locator('.m27-sites article').first().innerText(),/£72/);
   await p.locator('.m27-sites').scrollIntoViewIfNeeded();await fits();await shot('yacimientos');
   await p.locator('.m27-mounts .m27-piece',{hasText:'Velociraptor'}).locator('[data-action="m27-open"]').evaluate(el=>el.click());
   const dialog=p.locator('.m27-dialog[open]');await dialog.waitFor();
   assert.match(await dialog.innerText(),/Ampliar a nivel II/);await fits();await shot('muestra');
   const before=await read();
   await dialog.locator('[data-action="upgrade-sample"]').click();
   const after=await read();
   assert.equal(after.bal02.paleo.nivel.velociraptor_mount,2);
   assert.equal(before.inventory.bone_short-after.inventory.bone_short,3);
   assert.match(await dialog.innerText(),/Ampliar a nivel III/);
   await dialog.locator('[data-action="upgrade-sample"]').click();
   await dialog.locator('[data-action="make-replica"]').click();
   assert.equal((await read()).bal02.paleo.replicas.velociraptor_mount,1);
   await dialog.locator('.m27-dialog-body').evaluate(el=>el.scrollTop=el.scrollHeight);await shot('replica');
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  console.log('BAL-02 B6 móvil: correcto (320 y 390 px).');
 }finally{await browser.close();server.close();}
}
check().catch(e=>{console.error(e);process.exit(1);});
