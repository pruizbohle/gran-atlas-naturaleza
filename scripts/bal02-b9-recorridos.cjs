'use strict';
// B9.§31/32 · recorridos A–H con clics reales sobre partidas SINTÉTICAS, capturas y rotación.
// Uso: node scripts/bal02-b9-recorridos.cjs [--shots docs/bal02/capturas-b9]
const path=require('node:path'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),{serve}=require('./mec09c-capture.cjs');
const NOW=Date.UTC(2027,9,30,15),states=require('../tests/helpers/bal02-b9-states.cjs')(NOW);
const i=process.argv.indexOf('--shots'),shots=path.resolve(__dirname,'..',i>0?process.argv[i+1]:'docs/bal02/capturas-b9');
fs.mkdirSync(shots,{recursive:true});
(async()=>{
 const srv=await serve(),browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--no-proxy-server']}),out=[];
 async function journey(name,state,steps){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  await ctx.addInitScript(([v,now])=>{if(!sessionStorage.getItem('b9')){localStorage.clear();if(v)localStorage.setItem('gran_atlas_v05',v);sessionStorage.setItem('b9','1');}
   const D=Date,s=D.now();globalThis.Date=class extends D{constructor(...a){super(...(a.length?a:[now+D.now()-s]));}static now(){return now+D.now()-s;}};},[states[state]?JSON.stringify(states[state]):null,NOW]);
  const page=await ctx.newPage(),errors=[],log=[];page.on('pageerror',e=>errors.push(e.message.slice(0,200)));
  await page.goto('http://127.0.0.1:'+srv.address().port+'/index.html');
  await page.waitForFunction(()=>document.querySelector('main#panel')?.children.length>0);await page.waitForTimeout(1500);
  const api={page,
   clean:()=>page.evaluate(()=>{document.querySelectorAll('.ach-toast,.ux3410-toast,[class*="toast"]').forEach(t=>t.remove());}),
   async click(label,selector,optional){await api.clean();const ok=await page.evaluate(s=>{const b=document.querySelector(s);if(!b||b.disabled)return false;b.click();return true;},selector);
    log.push({paso:label,hecho:ok});if(!ok&&!optional)errors.push('No disponible: '+label);await page.waitForTimeout(350);return ok;},
   tab:t=>api.click('abrir '+t,'.mobile-dock [data-tab="'+t+'"]'),
   async shot(file){await api.clean();await page.screenshot({path:path.join(shots,file+'.jpg'),type:'jpeg',quality:70});},
   async fits(label){const o=await page.evaluate(()=>Math.max(document.documentElement.scrollWidth-innerWidth,document.querySelector('main#panel').scrollWidth-document.querySelector('main#panel').clientWidth));
    log.push({paso:'sin desborde · '+label,hecho:o<=1});if(o>1)errors.push('Desborde '+o+' px: '+label);}};
  await steps(api);
  out.push({recorrido:name,estado:state,sintetico:true,pasos:log,errores:errors});await ctx.close();
 }
 await journey('A · inicio','A',async j=>{await j.tab('field');await j.shot('campo');await j.click('Observar fauna','[data-action="search"],[data-action="observe"],[data-action="field-observe"]',true);
  await j.page.getByRole('button',{name:/Observar fauna/}).first().click({force:true});await j.page.waitForTimeout(3500);await j.tab('journal');await j.shot('cuaderno');await j.tab('atlas');await j.shot('atlas');});
 await journey('B · territorial','C',async j=>{await j.tab('research');await j.shot('investigaciones');await j.click('rama Expediciones','[data-action="research-branch"]:not(.selected)');
  await j.click('abrir proyecto','main#panel [data-action="er28-project"]');await j.page.keyboard.press('Escape');await j.tab('atlas');await j.fits('atlas');await j.tab('bestiary');await j.shot('bestiario');});
 await journey('C · expediciones','I',async j=>{await j.tab('expeditions');await j.shot('campamento');await j.click('Astillero','[data-cp-open="shipyard"]');
  await j.page.waitForTimeout(500);await j.shot('expediciones');await j.fits('astillero');});
 await journey('D · fabricación','I',async j=>{await j.tab('expeditions');await j.click('Taller','[data-cp-open="workshop"]');await j.page.waitForTimeout(500);await j.shot('taller');await j.fits('taller');
  await j.tab('objects');await j.shot('bolsa');await j.click('Equipo','[data-action="inv-f-view"][data-id="equipo"]');await j.shot('equipo');});
 await journey('E · paleontología','I',async j=>{await j.tab('museum');await j.click('sala Fósiles','[data-action="museum-tab"][data-id="fossils"]');await j.click('yacimientos','[data-m27-fold="dig-sites"]>summary');
  await j.shot('paleontologia');await j.click('ficha de reconstrucción','.m27-mounts [data-action="m27-open"]');await j.page.keyboard.press('Escape');await j.fits('fósiles');});
 await journey('F · museo','H',async j=>{await j.tab('museum');await j.shot('museo');await j.click('ingresos','[data-b8-fold="b8-economia"]>summary');await j.fits('economía');
  for(const r of ['samples','relicts','artifacts']){await j.click('sala '+r,'[data-action="museum-tab"][data-id="'+r+'"]');await j.fits(r);}});
 await journey('G · ausencia de 30 h','J',async j=>{await j.page.waitForSelector('#b9-return-notice',{timeout:30000}).catch(()=>{});await j.click('Ver resumen','#b9-return-notice .b9-open');await j.shot('resumen-regreso');await j.click('Continuar','#b9-return button');});
 await journey('H · avanzado, rotación y vuelta','H',async j=>{for(const t of ['field','journal','research','society','bestiary','expeditions','objects','museum','atlas']){await j.tab(t);}
  await j.page.setViewportSize({width:844,height:390});await j.page.waitForTimeout(500);await j.fits('horizontal');await j.tab('museum');await j.fits('museo horizontal');
  await j.page.setViewportSize({width:390,height:844});await j.page.waitForTimeout(500);await j.fits('vertical');await j.tab('society');await j.fits('sociedad');});
 await browser.close();srv.close();
 fs.writeFileSync(path.resolve(__dirname,'..',process.env.ATLAS_REPORT||'docs/bal02/B9-recorridos.json'),JSON.stringify(out,null,1));
 for(const r of out)console.log(r.recorrido,r.pasos.length,'pasos',r.errores.length?r.errores:'ok');
})().catch(e=>{console.error(e);process.exit(1);});
