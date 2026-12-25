'use strict';
// S5 en perfiles efímeros de producción.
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
   save.inventory={...save.inventory,waterproof_coat:1,naturalist_vest:1};save.purchases={...save.purchases,n_equip_1:1,n_equip_2:1,n_equip_3:1,n_equip_4:1,paleontologia_2:1};
   save.regionUnlocked={...save.regionUnlocked,"HX-01-09":true};save.museum.excavations=[];
   await ctx.addInitScript(data=>{if(!localStorage.getItem('gran_atlas_v05')){data.lastTick=Date.now();data.lastGrant=0;localStorage.setItem('gran_atlas_v05',JSON.stringify(data));}},save);
   const p=await ctx.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(30000);
   await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
   const go=selector=>p.locator(selector).first().evaluate(el=>el.click());
   const fits=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'desborde '+width);
   const shot=async name=>{if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-'+name+'-'+width+'.png'});};
   const read=()=>p.evaluate(()=>window.AtlasSaveBridge.getSaveData());
   await go('.mobile-dock [data-tab="objects"]');
   await go('[data-action=inv-f-view][data-id=equipo]');
   assert.equal(await p.locator('[data-action=inv-f-slot]').count(),4);
   const open=id=>p.locator('.ux02-kit-library [data-action=inv-f-piece][data-id="'+id+'"]').tap();
   await open('waterproof_coat');
   const dialog=p.locator('.bag-dialog');
   assert.match(await dialog.innerText(),/5 % en libras de excavación/);
   await dialog.locator('[data-action=inv-f-equip]').tap();
   await fits();await shot('equipo');
   await p.reload();
   assert.equal((await read()).equipment.torso,'waterproof_coat');
   await go('.mobile-dock [data-tab="expeditions"]');
   await go('.cp-e1-plan [data-cp-open=workshop]');
   await go('[data-action=inv-f-recipe][data-id=naturalist_vest]');
   assert.match(await p.locator('body').innerText(),/garza real con Gabinete/);
   await fits();await shot('taller');
   await p.reload();
   await go('.mobile-dock [data-tab="museum"]');
   await go('[data-action="museum-tab"][data-id="fossils"]');
   await go('[data-m27-fold="dig-sites"] summary');
   await p.locator('select[data-m27-filter="orientation"]').selectOption('denticion');
   await p.locator('.m27-sites article').first().waitFor();
   assert.match(await p.locator('.m27-sites article').first().innerText(),/£69/);
   await p.locator('.m27-sites').scrollIntoViewIfNeeded();await fits();await shot('yacimientos');
   const site=p.locator(".m27-sites article").first();
   assert.match(await site.innerText(),/£69 · 20 conocimiento/);
   await site.getByRole("button",{name:"Iniciar excavación"}).tap();
   const job=(await read()).museum.excavations[0];
   assert.equal(job.b4.cost.money,69);assert.equal(job.b4.cost.knowledge,20);
   assert.equal(job.b4.gear.slots.torso,"waterproof_coat");
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  console.log('BAL-02 B7 móvil: correcto (320 y 390 px).');
 }finally{await browser.close();server.close();}
}
check().catch(e=>{console.error(e);process.exit(1);});
