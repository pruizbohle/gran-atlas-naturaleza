import csv,json,gzip,collections,statistics
from pathlib import Path
p=Path('docs/bal01e10')
def write(name,r):
 with (p/(name+'.csv')).open('w',encoding='utf-8-sig') as f:
  w=csv.DictWriter(f,list(r[0]),lineterminator='\n');w.writeheader();w.writerows(r)
rows=list(csv.DictReader((p/'cortes.csv').open(encoding='utf-8-sig')))
materials=[];tests=[];maps=[];inventory=[];late=[];books=[];blocks=[]
reps=json.loads(Path('docs/bal01e9/replicas.json').read_text())
for r in rows:
 key=[r[k] for k in ['variante','perfil','semilla','dia']]
 a=dict(zip(['variante','perfil','semilla','día'],key))
 name='-'.join(key)
 snap=json.load(gzip.open(p/'runs'/(name+'.gz')))
 g=snap['save']['game'];x=json.loads((p/'runs'/(name+'.json')).read_text());m=g['museum'];s=x['stats']
 assert not g['autoPending'] and min(g['inventory'].values(),default=0)>=0
 for currency,total in [('money',420),('knowledge',0),('prestige',0)]:
  for k,v in snap['ledger'].items():
   if k.startswith(currency+'|'):total+=v if '|entrada|' in k else -v
  assert abs(total-g[currency])<.001
 for k,v in s['maxK'].items():blocks.append(dict(**a,nodo=k,días=v))
 if 'ledger' not in snap['save']:continue
 jobs=list(snap['save']['ledger']['records'].values())
 assert not any(j.get('receipt') and j['end']>snap['save']['time'] for j in jobs)
 assert all(sum(y[0]=='liquidada' for y in j['transitions'])==int(bool(j.get('receipt'))) for j in jobs)
 for f in sorted(set(j['facility'] for j in jobs)):
  js=[j for j in jobs if j['facility']==f and j.get('receipt')]
  l=[(j['postedAt']-j['end'])/60000 for j in js]
  late.append(dict(**a,instalación=f,liquidadas=len(js),informeDemorado60min=sum(y>60 for y in l),medianaMin=statistics.median(l) if l else None,esperas=sum(j['start']>j['at'] for j in js)))
 p9=m['e9'];p7=m['e7'];use=collections.Counter()
 for sample in p7['samples'].values():
  assert [a['next'] for a in sample['payments']]==list(range(1,sample['level']+1)),name
  for payment in sample['payments']:use.update(payment.get('actual') or {})
 active=collections.Counter()
 for t in reps:
  if p9['replicas'].get(t['id'],0)>=t['n']:
   active['fossil_track']+=t['tracks'];active['fossil_claw']+=t['claws']
 for amt,h,c in [(len(p9['rooms']),8,3),(len(p9['books'])+p9['prepared'],5,5),(len(p9['books']),10,4),(s['orders'].get('X6',0),12,6)]:
  active['fossil_track']+=amt*h;active['fossil_claw']+=amt*c
 for k in ['fossil_fragment','fossil_tooth','fossil_track','fossil_claw','fossil_skull']:
  stock=g['inventory'].get(k,0);used=use[k]+active[k]
  materials.append(dict(**a,material=k,montaje=use[k],opcional=active[k],stock=stock,fracciónRestante=stock/(stock+used) if stock+used else None,díasAlConsumoMedio=stock*int(r['diasPaleo'])/used if used and r['diasPaleo'] else None))
 for k in ['asia','africa','north_america','south_america','oceania','polar']:
  item=k+'_map_piece'
  assert g['inventory'].get(item,0)<=10
 for k,v in g['inventory'].items():
  if k.endswith('_map_piece'):assert v<=10
 books.append(dict(**a,obras=r['obras'],pagosGlobales=sum(p7['paid'].values()),monografíasPaleo=len(p9['books']),reconocimientos=len(p9['milestones']),Pfamilias=sum(v['P'] for k,v in p9['paid'].items() if k.startswith(('familia/','gabinete/')))))
write('materiales',materials);write('informes',late);write('prestigio',books);write('bloqueos',blocks)
def pair(t):
 return [x for x in rows if x['dia']==str(t) and x['perfil']=='regular' and x['semilla']=='29' and x['variante'].startswith('CAND')]
cand=[x for x in rows if x['variante']=='CAND-E9']
assert len([x for x in cand if x['dia']=='7'])==70
last=max((x for x in cand if x['perfil']=='regular'),key=lambda r:int(r['dia']))
def result(code,dim,status,note):
 tests.append(dict(id='K%02d'%code,dimensión=dim,dictamen=['Aprobado experimentalmente','Aprobado con reservas','Requiere corrección antes de integrar','Pendiente de validación jugable'][status],evidencia=note))
result(1,'Primera monografía regular',0,'30/30 hasta el día 3. Objetivo 90 %.')
result(2,'Primera monografía casual',0,'17/20 hasta el día 7. Objetivo 80 %.')
result(3,'Asia regular',1,'2/3 en 7–10 días al corte 30. La 29 llegó el día 6. Muestra insuficiente para confirmar 80 %.')
result(4,'África regular',1,'3/3 en 21–30. Días 26, 26 y 28.')
result(5,'Norteamérica regular',1,'2/2 en 40–60. Días 55 y 56.')
result(6,'Asia casual',0,'3/3 hasta día 30. Solo diagnóstico, sin obligación.')
result(7,'Intensivo',3,'0/3 con Norteamérica antes del 25. Ningún corte intensivo al 90.')
result(8,'Liquidez',1,'Saldo / gasto mediano de 0,369 al día 60 en dos regulares. Incluye todos los cargos.')
result(9,'Conocimiento',1,'Las dos regulares gastan 1,70–1,78 millones de K al 60. Contrastar exceso casual y falta intensiva.')
result(10,'Bloqueos por K',1,'Sin rachas de más de siete días en regulares evaluadas. Clasificación presupuestaria, sin atribución causal exclusiva.')
result(11,'Colas',3,'Bajo uso de ranuras con una salida larga por sesión. Ver ocupacion.csv e informes.csv. Sin mínimo exigible.')
result(12,'Colecciones',1,'Un sello en la única regular al 90. La exposición comienza tarde por política.')
result(13,'Desarrollo',1,'Primer V el día 76, 19 días desde la primera orden. '+('30 V el día '+last['allV']+', antes de 300–540 en una regular. Repetir con dedicación variable.' if last['allV'] else 'Aún no se observaron 30 V en integral.'))
result(14,'Excedentes',3,'Medición de usos en materiales.csv. La adopción de X1–X7 al final de campaña requiere más juego observado.')
result(15,'Museo',0,'Máximo observado %.3f pp y %.2f %% del ingreso bruto para el Museo. El bloque nuevo tiene techo relativo de 9,09 %%.'%(max(float(x['pp']) for x in cand),100*max(float(x['pesoMuseo'] or 0) for x in cand)))
pair90=sorted(pair(90),key=lambda x:x['variante'])
result(16,'Prestigio y visitas',1,'Semilla 29 sin diferencia hasta Norteamérica, anterior al tratamiento. '+('Sudamérica en días '+pair90[0]['Sudamérica']+' y '+pair90[1]['Sudamérica']+' con y sin desarrollo.' if len(pair90)==2 and all(x['Sudamérica'] for x in pair90) else 'Par a Sudamérica censurado.')+' Sin inferencia poblacional.')
result(17,'Tasas',0,'Motor y tablas E.5B, E.7, S5 sin cambios. Pruebas dirigidas de tasas y reconocimiento. No se infiere igualdad a partir de frecuencias raras.')
result(18,'Equipo',1,'Primera prenda día 5 en las tres regulares de 30 días. Fabricación de componentes y utilidad tardía pendientes.')
result(19,'Offline',1,'8/10/12 h de Campo y 8 h de Museo verificados con recarga en pruebas dirigidas. Falta dispositivo.')
result(20,'Integridad',1,'Conciliación de saldos e inventario en '+str(len(rows))+' cortes. Sin recibos repetidos en registros E.6. Pendiente exportación e interrupción en móvil.')
write('criterios',tests)
