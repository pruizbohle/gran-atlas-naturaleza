'use strict';
// Ephemeral Chromium profile and a versioned synthetic save, never a device.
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
   await ctx.addInitScript(save=>{
    if(!localStorage.getItem('gran_atlas_v05')){
     save.helpers=0;save.autoPending=[];save.lastTick=Date.now();save.lastGrant=0;
     localStorage.setItem('gran_atlas_v05',JSON.stringify(save));
    }
   },fixture);
   const p=await ctx.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(12000);
   await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
   const go=selector=>p.locator(selector).first().evaluate(el=>el.click());
   await go('.mobile-dock [data-tab="society"]');
   await go('[data-action="society-tab"][data-id="publications"]');
   await go('[data-action="publication-tab"][data-id="atlas"]');
   const button=p.locator('[data-action="compile-atlas"]');
   assert.equal(await button.getAttribute('data-id'),'atlas-1');
   const read=()=>p.evaluate(()=>window.AtlasSaveBridge.getSaveData());
   const before=await read();
   await button.click();
   const after=await read();
   assert.equal(after.knowledge,before.knowledge-500);
   assert.equal(after.prestige,before.prestige+2);
   assert.equal(await button.getAttribute('data-id'),'atlas-2');
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   await go('[data-action="society-tab"][data-id="grants"]');
   const grant=p.locator('button[data-action="grant"]');
   assert.match(await grant.innerText(),/£/);
   await grant.click();
   assert.ok(await grant.isDisabled());
   // BAL-02 B2: el árbol de Investigación abre, cabe en pantalla y no falla.
   await go('.mobile-dock [data-tab="research"]');
   await p.locator('.er28-root').first().waitFor();
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-'+width+'.png'});
   // BAL-02 B3: el Campamento abre y la infraestructura (capacidades) cabe en pantalla.
   await go('[data-action="mec02-infra-tab"]');
   await p.locator('.mec02-infrastructure').first().waitFor();
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   if(process.env.SHOT){await p.locator('.mec02-infrastructure .infra-benefit').first().scrollIntoViewIfNeeded();await p.screenshot({path:process.env.SHOT+'-camp-'+width+'.png'});}
   await go('.mobile-dock [data-tab="expeditions"]');
   await go('[data-cp-open="shipyard"]');
   await go("[data-b4-campaigns] summary");
   await go("[data-b4-campaigns] details summary");
   assert.match(await p.locator(".b4-orders").innerText(),/En espera/);
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   await go('[data-cp-back]');
   await go('[data-cp-open="caravan"]');
   assert.match(await p.locator('.b4-orders').innerText(),/En curso.*En espera/);
   for(const section of ['routes','market','contracts','barters','register']){
    await go('[data-action="trade-section"][data-id="'+section+'"]');
    await p.locator('.trade-root').first().waitFor();
    if(section==='routes')assert.equal(await p.locator('.trade-route .trade-cost').count(),4);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,section);
   }
   await p.reload();
   const back=await read();
   assert.equal(back.bal02.paid['atlas-1'],2);
   assert.equal(back.prestige,after.prestige);
   assert.deepEqual(errors,[]);
   console.log(width,'edición, subvención y recarga correctas');
   await ctx.close();
  }
 }finally{await browser.close();server.close();}
}
check().catch(error=>{console.error(error);process.exitCode=1;});
