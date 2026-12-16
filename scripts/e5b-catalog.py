from pathlib import Path
import json,csv
D=Path('docs/bal01e5b')
nodes=json.load(open(D/'d3.json'))['nodos']
old={n['id']:n for n in json.load(open('docs/bal01e4/arbol.json'))}
stages=[n['name'] for n in json.load(open('docs/bal01e4/etapas.json'))]
costs={'flota_1':(500,900),'metodo_3':(650,2400),'economia_museo_1':(420,1200)}
changes={
'n_series_1':'Tras publicar, reducir de 100 a 60 los individuos adicionales necesarios para un estudio poblacional único por especie. Sin K adicional.',
'n_paleo_cons':'Ahorrar un fragmento al preparar hueso largo. Sin reserva ni inventario paralelo.',
'n_montaje_na':'Ahorrar un fragmento en piezas de cinco o más fragmentos. Excluye hueso largo y montajes sin fragmentos.',
'n_museo_1':'Añadir 10 % al ingreso base de vitrinas de especies de una región completamente publicada. Una vez por vitrina, sin multiplicadores.',
'n_herbario_1':'Una flor prensada adicional al completar la ruta de los Alpes.',
'n_prosp_3':'Una tirada adicional al iniciar una prospección especializada. Sin selección de familia.',
'n_exp_oc':'Reducir 20 % las libras de la expedición a Nueva Zelanda. Sin modalidades nuevas.',
'n_isla_1':'Un fragmento de pergamino adicional en la ruta del Pacífico.',
'n_ocean_1':'Una unidad de latón adicional en la ruta del Índico.',
'n_hadal_1':'Un pergamino adicional por sondeo abisal liquidado.',
'n_registro':'Dos puntos de prestigio al comprar una sola vez en Fosas.',
'n_logistica_1':'Reducir 10 % las libras de coast, north, alps, carpathians y balkans.',
'n_taller_1':'Ahorrar una unidad del material más abundante entre pergamino, latón, tinta, madera y guijarro si hay tres distintos de esa lista, mínimo uno.',
'paleontologia_1':'Activar tirada de viaje de nivel I con una sola selección temprana en la integral. Después de la visita, probabilidades del motor.'}
for j,key in enumerate(['field_hat','binoculars','sturdy_pack','scholar_hat'],1):
 changes['n_equip_'+str(j)]='Sumar '+str(4+j*2)+' % relativo a la probabilidad manual con '+key+' equipado, antes del tope de 96 %. Sin receta nueva.'
rows=[]
for n in nodes:
 i=n['id'];r=old.get(i,{});m,k=costs.get(i,(n['libras'],n['conocimiento']))
 assert i not in [x['id'] for x in rows] and m>=0 and k>=0
 rows.append(dict(id=i,nombre=n['nombre'],stage=stages.index(n['visita']),deps=' '.join(n['deps']),E4_L=r.get('money'),E4_K=r.get('knowledge'),D3_L=n['libras'],D3_K=n['conocimiento'],money=m,knowledge=k,origen='E.5 · conservar sensibilidad de precio' if i in costs else 'D.3 · '+n['just'],efecto=changes.get(i,n['efecto']),contrato='Sustituye íntegramente a D.3' if i in changes else 'D.3',prueba=('Comparar con y sin compra y exigir solo el cambio descrito en efecto' if i in changes else n['prueba'])))
seen=set()
def visit(i,path):
 assert i not in path
 r=next(n for n in rows if n['id']==i)
 for p in r['deps'].split():assert visit(p,path+[i])<=r['stage']
 seen.add(i);return r['stage']
for n in rows:visit(n['id'],[])
assert len(seen)==94
with open(D/'catalogo.csv','w') as f:
 w=csv.DictWriter(f,rows[0],lineterminator='\n');w.writeheader();w.writerows(rows)
(D/'catalogo.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1)+'\n')
print([sum(r[k] for r in rows) for k in ['D3_L','D3_K','money','knowledge']])
matrix=[]
for n,r in zip(nodes,rows):
 i=r['id'];custom=r['contrato']!='D.3'
 tested=i in ['n_museo_1','n_conducta_1','n_series_1','n_paleo_cons','n_logistica_1','n_metodo_1','n_caravana_1','n_polo_equip','n_hielo_1','n_exp_oc','n_taller_1','n_registro','fondos_x1','metodo_6','censo_auto_1','censo_campo_2'] or i.startswith('n_equip_')
 matrix.append(dict(id=i,operación=r['efecto'],incluye='Solo el supuesto descrito en operación' if custom else n['afect'],excluye='Las demás operaciones y el efecto original' if custom else n['excl'],acumulación='Una aplicación por operación elegible' if custom else n['acum'],límite='Una vez por especie' if i=='n_series_1' else 'Una vez por compra única' if i=='n_registro' else '96 % final' if i.startswith('n_equip_') else 'Una vez por operación' if custom else n['limite'],persistencia='purchases y bStudies por especie' if i=='n_series_1' else 'purchases',compatibilidad='Mantiene compra y no repite el pago',ensayo='Compra, recarga y contraste dirigido' if tested else 'Compra y recarga. Validación de operación pendiente o parcial',aceptación=r['prueba']))
with open(D/'efectos.csv','w') as f:
 w=csv.DictWriter(f,matrix[0],lineterminator='\n');w.writeheader();w.writerows(matrix)
