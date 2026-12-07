import json
import mimetypes
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import sys
import threading
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile
from playwright.sync_api import sync_playwright, expect

archive = ZipFile(sys.argv[1], metadata_encoding='utf-8')
prefix = 'assets/public/'

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        target = unquote(urlsplit(self.path).path).lstrip('/') or 'index.html'
        try:
            body = archive.read(prefix + target)
        except KeyError:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header('Content-type', mimetypes.guess_type(target)[0] or 'application/octet-stream')
        self.send_header('Content-length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, *args):
        pass

http = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
threading.Thread(target=http.serve_forever, daemon=True).start()
origin = f'http://127.0.0.1:{http.server_port}'

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/chromium'), args=['--no-sandbox'])
    context = browser.new_context(viewport={'width':390,'height':844}, is_mobile=True, has_touch=True, service_workers='block')
    outside = []
    def local_only(route):
        if route.request.url.startswith(origin+'/'):
            route.continue_()
        else:
            outside.append(route.request.url)
            route.abort()
    context.route('**/*',local_only)
    context.add_init_script('''
      window.Capacitor={getPlatform:()=> 'android', Plugins:{
        Filesystem:{writeFile: async data=>{window.staged=data;return {uri:'file:///cache/'+data.path};}},
        AtlasExport:{saveFile: async data=>{window.savedBackup=data;return {uri:'content://test'};}},
        AtlasImport:{openFile: async ()=>({content:window.importOverride ?? sessionStorage.getItem('backup'), name:'GM.json'})}
      }};
    ''')
    page = context.new_page()
    errors = []
    page.on('pageerror',lambda error: errors.append(str(error)))
    page.on('dialog', lambda dialog: dialog.accept())
    page.goto(origin+'/index.html')
    expect(page.get_by_role('button', name='Abrir panel Game Master')).to_be_visible()
    page.locator('#gm-open').click()
    page.locator('[data-gm="search"]').click()
    expect(page.locator('#gm-status')).to_have_text('Operación completada.', timeout=60000)
    assert json.loads(page.locator('#gm-result').inner_text())['count']==500
    key = 'gran_atlas_v05_gm_mec09e'
    first = page.evaluate('(key)=>JSON.parse(localStorage.getItem(key)).sightings',key)
    assert sum(first.values())>0
    page.reload()
    assert page.evaluate('(key)=>JSON.parse(localStorage.getItem(key)).sightings',key)==first
    assert page.evaluate("localStorage.getItem('gran_atlas_v05')") is None
    page.locator('#saveManagerOpen').click()
    page.locator('[data-cp-dialog="profile"]:visible').click()
    page.locator('#cp-profile-lang').select_option('en')
    expect(page.locator('html')).to_have_attribute('lang','en')
    page.reload()
    expect(page.locator('html')).to_have_attribute('lang','en')
    page.locator('#saveManagerOpen').click()
    page.locator('[data-cp-dialog="profile"]:visible').click()
    page.locator('#cp-profile-lang').select_option('es')
    page.reload()
    page.locator('.mobile-dock [data-tab="expeditions"]').click()
    for target in ['img/campamento-art-camp-03.webp','objetos-cientificos/arte/BOT-01/clasica-256.webp','art-camp-02/arte/workshop-1-384.webp','naturalist-art/plates/128/af_tortuga_laúd--normal.webp']:
        assert page.evaluate('async target => {const image=new Image(); image.src=target; await image.decode(); return image.naturalWidth;}',target)>0
    page.locator('#saveManagerOpen').click()
    page.locator('[data-cp-save]:visible').click()
    page.locator('#saveDownloadBtn').click()
    expect(page.locator('#saveManagerStatus')).to_contain_text('Respaldo guardado')
    exported = page.evaluate('''() => {
      if(staged.directory!=='CACHE'||staged.path!==savedBackup.cacheName||'content' in savedBackup)throw Error('Canal de exportación incorrecto');
      sessionStorage.setItem('backup',staged.data);
      return JSON.parse(staged.data);
    }''')
    assert exported['format']=='el-gran-atlas-gm-save' and exported['game']['sightings']==first
    page.evaluate("window.importOverride=sessionStorage.getItem('backup').replace('el-gran-atlas-gm-save','el-gran-atlas-save')")
    page.locator('#saveNativeImportBtn').click()
    expect(page.locator('#saveImportBtn')).to_be_disabled()
    page.evaluate('window.importOverride=null')
    page.locator('#saveNativeImportBtn').click()
    expect(page.locator('#saveImportBtn')).to_be_enabled()
    page.locator('#saveImportBtn').click()
    expect(page.locator('#saveManagerStatus')).to_contain_text('Restauración confirmada', timeout=10000)
    assert page.evaluate('(key)=>JSON.parse(localStorage.getItem(key)).sightings',key)==first
    if '--ux01g' in sys.argv[2:]:
        page.reload()
        page.locator('#gm-open').click()
        expect(page.get_by_text('UX-01G · V5.7.1 Beta GM', exact=True).last).to_be_visible()
        page.locator('#gm-scenario').select_option('avanzada')
        page.locator('[data-gm="scenario"]').click()
        expect(page.locator('#gm-status')).to_have_text('Operación completada.')
        page.locator('[data-gm="close"]').click()
        page.locator('.mobile-dock [data-tab="objects"]').click()
        page.locator('[data-action="inv-f-view"][data-id="equipo"]').click()
        page.locator('[data-action="inv-f-slot"][data-id="torso"]').click()
        for garment in ['naturalist_vest','exploration_jacket','waterproof_coat','advanced_expedition_coat']:
            expect(page.locator(f'[data-action="inv-f-equip"][data-id="{garment}"]')).to_be_visible()
        page.locator('[data-action="inv-f-equip"][data-id="waterproof_coat"]').click()
        page.reload()
        assert page.evaluate('(key)=>JSON.parse(localStorage.getItem(key)).equipment.torso', key)=='waterproof_coat'
        for route in [name for name in archive.namelist() if name.startswith(prefix+'img/collection-paleontology/') and name.endswith('.webp')]:
            assert page.evaluate('async target => {const image=new Image(); image.src=target; await image.decode(); return image.naturalWidth;}', route[len(prefix):]) > 0
    assert not errors and not outside,(errors,outside)
    print('APK: activos directos del ZIP, red externa bloqueada, 500 búsquedas, recarga y recursos visuales. Español/English persistente. Puente Capacitor simulado: archivo GM exportado e importado; formato ordinario rechazado.')
    browser.close()
http.shutdown()
