'use strict';
// Navegador limpio, tiempo fijo y estados sintéticos. Comparaciones sobre el guardado real.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),assert=require('node:assert/strict');
const {serve}=require('./mec09c-capture.cjs');
const now=Date.UTC(2027,9,30,15);
const states=require('../tests/helpers/bal02-b9-states.cjs')(now);
async function run(browser,url,width,height){
 const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 const p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
 p.setDefaultTimeout(15000);
 await p.clock.setFixedTime(new Date(now));
 await p.goto(url);
 const read=()=>p.evaluate(()=>AtlasSaveBridge.getSaveData());
 const tap=selector=>p.locator(selector).first().tap();
 const tab=id=>tap('.mobile-dock [data-tab="'+id+'"]');
 const restore=save=>p.evaluate(s=>AtlasSaveBridge.restoreGame(s),save);
 const initial=await read();
 await restore({...initial,money:54,knowledge:40});
 await tab('research');
 const trigger='[data-action="er28-project"][data-id="metodo_1"]';
 const buy='dialog[open] [data-action="buy-node"][data-id="metodo_1"]';
 await tap(trigger);
 assert.ok(await p.locator(buy).isDisabled());
 await p.keyboard.press('Escape');
 assert.equal((await read()).money,54);
 await restore({...initial,money:55,knowledge:40});
 await tab('research');
 await p.locator(trigger).first().focus();await p.keyboard.press('Enter');
 assert.equal(await p.locator('dialog[open] [data-er28-money]').first().innerText(),'£55');
 assert.match(await p.locator('dialog[open] [data-er28-knowledge]').first().innerText(),/^40 /);
 await tap(buy);
 const bought=await read();
 assert.deepEqual([bought.money,bought.knowledge,bought.purchases.metodo_1],[0,0,1]);
 const save=JSON.parse(JSON.stringify(states.I));
 save.helpers=0;save.inventory.naturalist_vest=0;delete save.craftedItems.naturalist_vest;
 save.equipment.torso=null;
 await restore(save);
 await tab('expeditions');await tap('.cp-e1-plan [data-cp-open=workshop]');
 await tap('[data-action=inv-f-recipe][data-id=naturalist_vest]');
 const modal='[data-ux02-dialog="craft-recipe"]';
 assert.match(await p.locator(modal).innerText(),/garza real/i);
 const before=await read();
 await tap(modal+' [data-action=inv-craft]');
 const after=await read();
 assert.equal(after.inventory.naturalist_vest,1);
 for(const [id,n] of Object.entries({pressed_flower:4,parchment_scrap:3,river_pebble:2,heron_feather:1}))
  assert.equal(before.inventory[id]-after.inventory[id],n,id);
 await p.keyboard.press('Escape');
 await p.evaluate(()=>{AtlasSociety3360.clearNotifications();AtlasSociety3360.notify([{summary:4}]);});
 const note=await p.locator('.ach-toast').boundingBox(),dock=await p.locator('.mobile-dock').boundingBox();
 assert.ok(note.y+note.height<=dock.y);
 await tab('objects');
 await p.reload();assert.equal((await read()).inventory.naturalist_vest,1);
 // Abrir el respaldo antes de cargar el motor. Así el guardado de pagehide
 // de la partida anterior no puede sobrescribir la ausencia sintética.
 await p.addInitScript(s=>{
  if(!sessionStorage.getItem('ausencia')){
   sessionStorage.setItem('ausencia','1');
   localStorage.setItem('gran_atlas_v05',JSON.stringify(s));
  }
 },states.J);
 await p.reload();await p.locator('.b9-open').waitFor({timeout:45000});
 const first=await read();assert.ok(first.bal02.returnNotice);
 await p.reload();await tap('.b9-open');
 assert.equal(await p.evaluate(()=>document.activeElement.id),'b9-return-title');
 await p.keyboard.press('Escape');
 await p.reload();const last=await read();
 assert.equal(last.bal02.returnNotice,undefined);
 for(const k of ['money','knowledge','inventory','prestige'])assert.deepEqual(last[k],first[k],k);
 // La última miniatura debe cargar al entrar en el carril, también al filtrar.
 await restore(states.H);
 await tab('journal');
 const rail=p.locator('#journalSpeciesRail');
 const end=rail.locator('.j25-animal').last();
 assert.ok(await rail.locator('.j25-animal').count()>15);
 const name=await end.locator('.j25-animal-name').innerText();
 const image=end.locator('.j25-avatar img');
 await end.scrollIntoViewIfNeeded();
 await image.evaluate(img=>img.decode());
 assert.ok(await image.evaluate(img=>img.naturalWidth)>0);
 await tab('field');await tab('journal');
 await p.evaluate(query=>{
  const search=document.getElementById('journalRailSearch');
  search.value=query;search.dispatchEvent(new Event('input',{bubbles:true}));
 },name);
 assert.equal(await end.isVisible(),true);
 assert.ok(await image.evaluate(img=>img.naturalWidth)>0);
 assert.deepEqual(errors,[]);await ctx.close();
 console.log(width,height,'OK');
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']}),server=await serve();
 try{for(const [w,h] of [[320,568],[390,844]])await run(browser,'http://127.0.0.1:'+server.address().port+'/index.html',w,h);}
 finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
