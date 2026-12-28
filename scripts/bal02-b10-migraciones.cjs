'use strict';
// Origen sintético, exportador y motor auténticos de cada revisión. Sin red externa.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),assert=require('node:assert/strict');
const {execFileSync:run}=require('node:child_process'),fs=require('node:fs');
const {make}=require('../tests/helpers/mec01-game.cjs');
const refs=['660d7407','6af842b4','f042b5b4','714ed3ef',...Array.from({length:8},(_,i)=>'bal02-cp'+(i+2))];
const git=(...args)=>run('git',args,{maxBuffer:32e6,encoding:'utf8'});
const fields=['money','knowledge','prestige','inventory','equipment','sightings','discovered','published','regionUnlocked','regionsVisited','craftedItems','currentRegion','voyages','helpers'];
const copy=o=>JSON.parse(JSON.stringify(o));
async function check(browser,ref){
 const ctx=await browser.newContext({serviceWorkers:'block'});
 try{
  const page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{
   const url=new URL(route.request().url()),path=url.pathname.slice(1);
   if(url.host!=='atlas.test'||!/^[-a-z0-9_./]+\.(js|html)$/i.test(path)||path.includes('..'))return route.abort();
   return route.fulfill({body:git('show',ref+':www/'+path),contentType:path.endsWith('.js')?'text/javascript':'text/html'});
  });
  await page.goto('http://atlas.test/index.html');
  assert.deepEqual(errors,[],ref);
  // El código publicado genera el sobre y la descarga, sin sustituir su normalizador.
  const download=page.waitForEvent('download',{timeout:15000});
  await page.evaluate(()=>{
   const s=AtlasSaveBridge.getSaveData();
   s.money=12345;s.knowledge=2345;s.prestige=73;
   s.inventory.river_pebble=9;s.inventory.binoculars=1;s.equipment.instrument='binoculars';
   s.sightings.lobo_gris=17;s.discovered.lobo_gris=true;
   AtlasSaveBridge.restoreGame(s);
   document.getElementById('saveDownloadBtn').click();
  });
  const backup=JSON.parse(fs.readFileSync(await (await download).path(),'utf8'));
  assert.equal(backup.format,'el-gran-atlas-save');assert.equal(backup.formatVersion,1);
  assert.equal(backup.game.inventory.river_pebble,9);
  const now=Date.UTC(2028,1,3),options={now,full:true,headless:true,rng:()=>.5};
  const h=make({...options,backup});await h.import();
  const first=copy(h.g.state);
  const reopened=make({...options,store:{...h.store}});
  reopened.window.AtlasSaveBridge.restoreGame(copy(first));
  const second=copy(reopened.g.state);
  for(const k of fields){
   if(Object.hasOwn(backup.game,k)){
    if(k==='equipment')for(const [slot,item] of Object.entries(backup.game[k]))assert.equal(first[k][slot],item,slot);
    else assert.deepEqual(first[k],backup.game[k],k);
   }
   assert.deepEqual(second[k],first[k],k);
  }
  for(const k of ['bal02','purchases','museum','commerce','moneyLedger'])assert.deepEqual(second[k],first[k],k);
  return {ref,commit:git('rev-parse',ref).trim(),version:backup.gameVersion,campos:Object.keys(backup.game).length,esquema:first.bal02.schema,reimportacion:true};
 }finally{await ctx.close();}
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const results=[];
  for(const ref of refs){results.push(await check(browser,ref));console.log(ref,'OK');}
  fs.writeFileSync('docs/bal02/B10-migraciones.json',JSON.stringify({origen:'Partidas sintéticas exportadas por cada web histórica',fields,results},null,1)+'\n');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
