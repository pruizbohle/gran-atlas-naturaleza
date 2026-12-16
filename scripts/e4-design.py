import csv,json,subprocess,hashlib,io,zipfile,graphlib
from pathlib import Path
D=Path('docs/bal01e4')
def read(ref,path): return subprocess.check_output(['git','show',ref+':'+path])
design='ee8f43491fd90f9e4af20718cc08a853a48bd9c3'
def save(name,data):
 (D/(name+'.json')).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
sources={}
for ref,folders in [(design,['bal01d','bal01d2']),('759aa23',['bal01e','bal01geo','bal01b3'])]:
 for path in subprocess.check_output(['git','ls-tree','-r','--name-only',ref,*['docs/'+x for x in folders]]).decode().splitlines():
  b=read(ref,path)
  if b.startswith(b'PK'):assert not zipfile.ZipFile(io.BytesIO(b)).testzip()
  elif path.endswith('.json'):json.loads(b)
  sources[path]=hashlib.sha256(b).hexdigest()
save('referencias',sources)
history={r['id']:r for r in csv.DictReader(open('docs/bal01geo/research.csv'))}
effects=json.loads(subprocess.check_output(['node','-e',"""const {make}=require('./tests/helpers/mec01-game.cjs');console.log(JSON.stringify(Object.fromEntries(make({full:true,headless:true}).g.RESEARCH_NODES.map(n=>[n.id,n.desc]))))"""]))
rows=list(csv.DictReader(io.StringIO(read(design,'docs/bal01d2/catalogo-investigaciones-revisado.csv').decode('utf-8-sig'))))
changes=dict(zip('n_conserv_1 n_taller_1 n_museo_1 n_caravana_1 n_prosp_1 n_prosp_2 n_museo_2 n_montaje_na n_prosp_3 n_exp_oc n_museo_3 n_cart_ma n_polo_equip n_cart_pr n_ocean_1 n_registro'.split(),[
'Clasificar duplicados por material de canje','Comparar ingredientes de dos recetas','Ordenar vitrinas por conjuntos incompletos','Comparar rendimientos regionales','Filtrar familias regionales','Priorizar minerales dentro del modo geológico','Mostrar huecos de series fósiles','Planificar montajes con piezas compartidas','Seleccionar familia de colección pendiente','Planificar rutas de 12–24 h','Exhibir series completas por procedencia','Localizar mapas físicos pendientes del Mapamundi','Comparar aislamiento polar','Localizar insumos de sondeo','Registrar muestras por profundidad','Exportar registro de expediciones abisales']))
for k in ['as','af','na']:changes['n_censo_'+k]='Desglosar censos regionales por '+dict(as_='bioma',af='horario',na='estación')[k+'_' if k=='as' else k]
changes['n_nav_af']='Comparar rutas transatlánticas por coste de materiales'
for k in ['as','af','sa','oc','po']:changes['n_cart_'+k]='Mejora opcional de ruta dirigida en 2 puntos porcentuales'
stages=['Islas Británicas','Europa','Asia','África','Norteamérica','Sudamérica','Oceanía','Polos','Océanos','Océanos profundos','Fosas abisales']
modules=['Campo, Cuaderno, Atlas, Astillero','Taller, Sociedad, Museo, comercio y mapas','Caravana avanzada y rutas extendidas','Prospecciones y Cuadrante','Excavaciones y reconstrucción','Especialización','Logística y Abrigo','Exploración extrema','Oceanografía y sondeo preparatorio','Sondeo especializado','Registro abisal']
save('etapas',[dict(stage=i,name=n,module=modules[i]) for i,n in enumerate(stages)])
changes.update(n_equip_1='Comparar sombreros de campo',n_equip_2='Comparar prismáticos y brújula',n_equip_3='Comparar capucha y morral',n_equip_4='Comparar sombrero académico y telescopio',n_polo_equip='Prever insumos conjuntos de abrigo y sondeo',n_ocean_2='Comparar hábitats y cobertura del inventario marino por región',n_ocean_1='Comparar especies registradas por profundidad',n_prosp_2='Filtrar minerales pendientes',n_conserv_1='Listar duplicados por colección',n_nav_af='Comparar costes y margen de reconocimientos',n_ictio_ma='Consultar pesos de observación en superficie',n_museo_3='Agrupar series completas por procedencia',n_censo_as='Especies observadas en Asia por bioma compatible',n_censo_af='Especies observadas en África por horario compatible',n_censo_na='Especies observadas en Norteamérica por estación compatible')
tree=[]
for r in rows:
 i=r['id']
 if r['revision'].startswith(('Can','Ret')):continue
 old=history.get(i,{})
 stage=stages.index(r['etapa_compra'])
 effect=changes.get(i,effects.get(i,r['efecto_propuesto']))
 if i.startswith('metodo_'):effect='Intervalo (s) '+str([3,2.5,1.5,1][int(i[-1])-1])
 tree.append(dict(id=i,name=r['nombre'],family=r['familia'],stage=stage,req=list(filter(None,r['dependencias_revisadas'].split('; '))),item=old.get('item',''),oldMoney=old.get('money'),oldKnowledge=old.get('knowledge'),money=int(r['libras_conservadora']),knowledge=int(r['conocimiento_conservadora']),before=effects.get(i),effect=effect,reason=('Evitar duplicar permisos o variar cupos. ' if i in changes else '')+('Conservar coste histórico de ' if old else 'Probar referencia conservadora por utilidad de ')+r['nombre']+' en '+stages[stage]))
for k,m,c,t in [(5,480,360,.75),(6,850,640,.5)]:
 tree.append(dict(id=f'metodo_{k}',name=f'Método de rastreo {k}',family='Automatización',stage=k-1,req=[f'metodo_{k-1}'],money=m,knowledge=c,effect=f'Intervalo (s) {t}',reason='Compra separada por rendimiento pasivo acumulativo'))
assert len(tree)==94 and set(history)<={r['id'] for r in tree}
list(graphlib.TopologicalSorter({r['id']:r['req'] for r in tree}).static_order())
save('arbol',tree)
save('bajas',[dict(id=r['id'],motivo=r['motivo']) for r in rows if r['revision'].startswith(('Can','Ret'))])
