"""Prueba de maquetación local sin cargar el cliente de producción."""
import json,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path('docs/bal01e8')
cards=json.loads(subprocess.check_output(['node','-e',"""
const h=require('./scripts/e8-effects.cjs').game(29);
const {gear,slots}=require('./scripts/e8-gear.cjs');
for(const slot of slots){
 const x=gear.find(x=>x.ranura===slot);
 h.g.state.inventory[x.id]=1;h.g.equipItem(x.id);
}
console.log(JSON.stringify(gear.map(x=>{
 const c=h.e8.card(x.id);
 return {...c,missing:Object.entries(c.missing).map(([k,n])=>h.g.ITEMS[k].name+' ×'+n).join(' · ')};
})));
"""]))
html='''<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Atlas · Comparador experimental</title>
<style>
*{box-sizing:border-box}body{margin:auto;padding:14px;max-width:520px;font:16px/1.4 system-ui;background:#f6f2e5;color:#243f36}
small{letter-spacing:.1em;font-size:11px;font-weight:700;color:#815127}
nav{display:flex;gap:6px;margin:10px 0}button,select{font:inherit;border:1px solid #9baf9d;background:#fffdf6;color:inherit;padding:10px;border-radius:6px;cursor:pointer}
button[aria-selected=true]{background:#1a4b40;color:white}select{width:100%}
article{margin-top:12px;padding:14px;border-radius:10px;background:white;border:1px solid #dcd7c6;overflow-wrap:anywhere}
h2{font:600 22px Georgia;margin:0 0 10px}p{margin:4px 0 12px}p:last-child{margin-bottom:0}
</style>
<small>EL GRAN ATLAS · ENSAYO E.8</small><nav><button aria-selected="true">Equipo</button><button>Bolsa</button></nav>
<select aria-label="Comparar objeto"></select><article></article>
<script>
const cards=DATA,menu=document.querySelector('select'),buttons=document.querySelectorAll('button');
cards.forEach((r,i)=>menu.add(new Option(r.name,i)));
function draw(){
 const r=cards[menu.selectedIndex],base=cards.find(x=>x.id===r.current);
 document.querySelector('article').innerHTML=buttons[0].ariaSelected==='true'?
 '<h2>'+r.name+'</h2><small>EFECTO</small><p>'+r.bonus+'</p><small>EQUIPADO · '+base.name+'</small><p>'+r.previous+'</p><small>FALTA PARA FABRICAR</small><p>'+(r.missing||'Nada')+'</p>':
 '<h2>Bolsa de ejemplo</h2>'+cards.filter(x=>x.current===x.id).map(x=>'<p>'+x.name+' ×1</p>').join('');
}
buttons.forEach(b=>b.onclick=()=>{buttons.forEach(x=>x.ariaSelected=String(b===x));menu.hidden=b===buttons[1];draw()});
menu.onchange=draw;draw();
</script></html>'''.replace('DATA',json.dumps(cards,ensure_ascii=False))
(root/'comparador.html').write_text(html)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True)
 page=browser.new_page()
 page.set_content(html)
 page.locator('button').last.click()
 assert page.locator('select').is_hidden() and 'Bolsa de ejemplo' in page.locator('article').inner_text()
 page.locator('button').first.click()
 for w in [320,360,390]:
  page.set_viewport_size(dict(width=w,height=640))
  for i,r in enumerate(cards):
   page.select_option('select',str(i))
   assert r['bonus'] in page.locator('article').inner_text()
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth && document.documentElement.scrollHeight<=innerHeight'),(w,r['name'])
 browser.close()
print('48 fichas verificadas')
