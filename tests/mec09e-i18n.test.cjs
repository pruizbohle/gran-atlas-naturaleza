'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {message}=require('../www/js/mec09e-i18n.js');

test('MEC-09E Idiomas · las claves documentadas empiezan en español y la cobertura ausente conserva el texto',()=>{
 assert.equal(message('field'),'Campo');
 assert.equal(message('unmapped','Oryx gazella'),'Oryx gazella');
 assert.equal(message('unmapped'),'');
});

let playwright;
try{playwright=require(process.env.PLAYWRIGHT||'/opt/npm-tools/node_modules/playwright');}catch(_){}
const chrome=process.env.CHROME||'/usr/bin/google-chrome';
const browserTest=playwright&&fs.existsSync(chrome)?test:test.skip;

browserTest('MEC-09E Idiomas · el perfil cambia y conserva la preferencia sin cambiar la progresión',async t=>{
 const {serve}=require('../scripts/mec09c-capture.cjs');
 const server=await serve();
 const browser=await playwright.chromium.launch({executablePath:chrome,args:['--no-sandbox','--no-proxy-server']});
 t.after(async()=>{await browser.close();server.close();});
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:width===390?844:800},isMobile:width===390,hasTouch:width===390,serviceWorkers:'block'});
  const page=await context.newPage();
  page.on('pageerror',error=>{throw error;});
  const url='http://127.0.0.1:'+server.address().port+'/index.html';
  await page.goto(url);
  const stable=()=>page.evaluate(()=>{
   const game=AtlasSaveBridge.getSaveData();
   return Object.fromEntries(['money','knowledge','prestige','sightings','purchases','inventory'].map(key=>[key,game[key]]));
  });
  const before=await stable();
  const fieldNav=page.locator((width===390?'.mobile-dock':'nav.tabs')+' [data-tab="field"]');
  const profile=async()=>{
   await page.locator('#saveManagerOpen').click();
   await page.locator('[data-cp-dialog="profile"]:visible').click();
  };
  await profile();
  await page.locator('#cp-profile-lang').selectOption('en');
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  assert.equal((await fieldNav.innerText()).trim(),'Field');
  assert.deepEqual(await stable(),before);
  assert.ok(await page.locator('#cp3430-dialog-content').evaluate(element=>element.scrollWidth<=element.clientWidth+1));
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  await fieldNav.click();
  await page.getByRole('button',{name:'Observe wildlife'}).waitFor();
  await profile();
  assert.equal(await page.locator('#cp-profile-lang').inputValue(),'en');
  await page.locator('#cp-profile-lang').selectOption('es');
  assert.equal(await page.locator('html').getAttribute('lang'),'es');
  assert.equal((await fieldNav.innerText()).trim(),'Campo');
  assert.deepEqual(await stable(),before);
  await context.close();
 }
});
