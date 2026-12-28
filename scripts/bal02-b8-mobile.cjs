'use strict';
// B8 en móvil: pliegues del Museo, una donación y una sala en perfiles efímeros de producción.
process.env.PLAYWRIGHT ||= require.resolve('playwright');
const assert=require('node:assert/strict');
const {serve}=require('./mec09c-capture.cjs');
const {chromium}=require(process.env.PLAYWRIGHT);
const fixture=require('../docs/mec09c/saves/D-final-mec09b.json');
async function check(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']});
 const server=await serve();
 try{
  for(const width of [320,390]){
   const ctx=await browser.newContext({viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
   const save=JSON.parse(JSON.stringify(fixture));
   Object.assign(save,{helpers:0,autoPending:[],money:1e6,knowledge:1e6,regionsVisited:{...save.regionsVisited,'HX-02-02':true}});
   save.inventory={...save.inventory,'BOT-01':3,fossil_track:100,fossil_claw:100};
   save.museum={...save.museum,wing:5,collections:{...save.museum.collections,trex_mount:true,triceratops_mount:true,gallimimus_mount:true,oviraptor_mount:true}};
   await ctx.addInitScript(data=>{if(!localStorage.getItem('gran_atlas_v05')){data.lastTick=Date.now();data.lastGrant=0;localStorage.setItem('gran_atlas_v05',JSON.stringify(data));}},save);
   const p=await ctx.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
   p.setDefaultTimeout(30000);
   await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
   const go=selector=>p.locator(selector).first().evaluate(el=>el.click());
   const fits=async name=>{assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'desborde '+name+' '+width);
    if(process.env.SHOT)await p.locator('[data-b8-fold="'+name+'"]').screenshot({path:process.env.SHOT+'-'+name+'-'+width+'.png'});};
   const read=()=>p.evaluate(()=>window.AtlasSaveBridge.getSaveData());
   const room=id=>go('[data-action="museum-tab"][data-id="'+id+'"]');
   const openFold=async key=>{await p.locator('[data-b8-fold="'+key+'"] > summary').tap();await p.locator('[data-b8-fold="'+key+'"] .m27-fold-body p').first().waitFor();};
   await go('.mobile-dock [data-tab="museum"]');
   await room('exhibitions');await openFold('b8-economia');await fits('b8-economia');
   await openFold('b8-salas');await fits('b8-salas');
   // Comprobar el coste visible, el cargo, el premio y la actualización de la ficha.
   async function action(kind,h,c,k=0,money=0,prestige=0){
    const button=p.locator('[data-b8="run"][data-b8-key^="'+kind+'|"]:enabled').first();
    const line=await button.locator('xpath=..').innerText();
    assert.ok(line.includes(h+' Huella')&&line.includes(c+' Garra'),line);
    if(k)assert.ok(line.includes('+'+k+' de conocimiento'),line);
    if(money)assert.ok(line.includes('+£'+money)&&line.includes('1 muestra preparada'),line);
    const before=await read();await button.tap();const after=await read();
    assert.equal(before.inventory.fossil_track-after.inventory.fossil_track,h,kind);
    assert.equal(before.inventory.fossil_claw-after.inventory.fossil_claw,c,kind);
    assert.equal(after.knowledge-before.knowledge,k,kind);
    if(money)assert.equal(after.moneyLedger.bySource.publicaciones-(before.moneyLedger.bySource.publicaciones||0),money);
    assert.equal(after.prestige-before.prestige,prestige,kind);
   }
   await action('sala',8,3);
   assert.equal((await read()).bal02.museo.salas[0],true);
   await room('samples');await openFold('b8-colecciones');
   await p.locator('[data-b8-fold^="b8-c-"] > summary').first().tap();
   await p.locator('[data-b8="donate"][data-b8-key="BOT-01"]').tap();
   assert.equal((await read()).inventory['BOT-01'],2);await fits('b8-colecciones');
   await room('fossils');await openFold('b8-ciencia');await fits('b8-ciencia');
   await action('estudio',6,3,150);
   await action('estudio',6,3,120);
   await action('preparacion',5,5);
   assert.ok(await p.locator('[data-b8-key="preparacion|"]').isDisabled());
   // Prerrequisito sintético. El desarrollo I–V se comprueba aparte en B6.
   await p.evaluate(()=>{const s=AtlasSaveBridge.getSaveData();s.bal02.paleo.nivel.trex_mount=3;AtlasSaveBridge.restoreGame(s);});
   await go('.mobile-dock [data-tab="museum"]');await room('fossils');
   if(!await p.locator('[data-b8-fold="b8-ciencia"]').evaluate(d=>d.open))await openFold('b8-ciencia');
   await action('monografia',10,4,200,120,1);
   await room('exhibitions');
   if(!await p.locator('[data-b8-fold="b8-salas"]').evaluate(d=>d.open))await openFold('b8-salas');
   await action('especial',12,6);
   await room('artifacts');await openFold('b8-artefactos');await fits('b8-artefactos');
   await p.reload();
   assert.equal((await read()).bal02.museo.donado['BOT-01'],1);
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  console.log('BAL-02 B8 móvil: correcto (320×568 y 390×844).');
 }finally{await browser.close();server.close();}
}
check().catch(e=>{console.error(e);process.exit(1);});
