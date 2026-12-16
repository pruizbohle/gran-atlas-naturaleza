"""Construye tablas con denominador por horizonte. No imputa fechas censuradas."""
from pathlib import Path
import json,statistics as st,math,csv,sys,os,tempfile,subprocess
from collections import defaultdict,Counter
D=Path('docs/bal01e5');E=Path('docs/bal01e4')
def read(p):return json.loads(p.read_text())
def save(name,rows):
 if not rows:return
 keys=list(dict.fromkeys(k for row in rows for k in row))
 with (D/(name+'.csv')).open('w') as f:
  w=csv.DictWriter(f,fieldnames=keys,lineterminator='\n');w.writeheader()
  for r in rows:w.writerow({k:json.dumps(v,ensure_ascii=False) if isinstance(v,(list,dict)) else v for k,v in r.items()})
def counts(values):
 arr=sorted(values)
 return dict(n=len(arr),min=arr[0],p25=arr[math.ceil(.25*len(arr))-1],mediana=st.median(arr),p75=arr[math.ceil(.75*len(arr))-1],max=arr[-1])
def rounded(n):return round(n,4)
tree={r['id']:r for r in read(E/'arbol.json')}
info={r['id'] for r in read(E/'consultas.json')}
camp=read(E/'instalaciones.json')
facilities={r['id']+str(r['level']) for r in camp}
materials=read(E/'motor.json')['recipes']
seeds=[];curves=[];flow=[];usage=[];bones=[];blocks=[];visits=[];actions=[];net=[];portfolio=[];gates=[];profiles=[]
cohorts=defaultdict(list)
limits={'Asia':(7,10),'África':(21,30),'Norteamérica':(40,60)}
for file in sorted((E/'runs').glob('*.json'))+sorted((D/'runs').glob('*.json')):
 x=read(file);old='snapshots' in x
 if old and (x['id'] not in ('BASE','GEO-INTEGRAL') or x['profile']!='regular'):continue
 if old:
  series=[{**v,'day':int(k[3:]),'books':v['monographs'],'species':v['discovered'],'levels':v['camp']} for k,v in x['snapshots'].items() if k.startswith('day')]
 else:
  if not Path(str(file)+'.gz').exists() or x['day']!=x['sessions'][-1]['day']:continue
  series=x['curve']
 tag=dict(config=x['id'],perfil=x['profile'],semilla=x['seed'])
 final=series[-1];end=final['day'];m=final['marks']
 seeds.append({**tag,'corte':end,**{i:m.get(i) for i in ['Asia','África','Norteamérica','dig','quadrant','P10','P53','P116','P125','asia_map_piece','asia_map','asia_1','africa_map_piece','africa_map','africa_1','north_america_map_piece','north_america_map','norteamerica_1']},'monografías':final['books'],'prestigio':final['prestige'],'saldoGBP':rounded(final['money']),'saldoK':final['knowledge'],'investigaciones':final['research']})
 for v in series:
  day=v['day'];base={**tag,'día':day};ledger=v.get('ledger',{})
  row={**base,'libras':rounded(v['money']),'conocimiento':v['knowledge'],'prestigio':v['prestige'],'rango':v['rank'],'monografías':v['books'],'especies':v['species'],'identificadas':v.get('identified'),'investigaciones':v['research'],'ayudantes':v['helpers'],'exposiciones':v.get('exhibits'),'reservaGBP':v.get('reserve'),'viajes_resueltos':v.get('voyages') if not old else None,'cola_segmentos':v.get('pending'),**v['levels']}
  for c in limits:row[c]=int(c in v['marks'])
  if not old:
   row['ediciones']=sum(k.startswith('atlas-') for k in v.get('paid',{}))
   row['libreGBP']=rounded(v['money']-v['reserve'])
   row['ociosidad_pct']=round(v['idle']*100/v['capacity'],2) if v['capacity'] else None
   for k,val in ledger.items():
    resource,sign,source=k.split('|')
    if source=='recompensas' and resource=='money':source='recompensas (incluye ascenso)'
    flow.append({**base,'recurso':resource,'sentido':sign,'fuente':source,'bruto':rounded(val)})
   for k,opening in [('money',420),('knowledge',0),('prestige',0)]:
    for side in ['entrada','salida']:row[k+'_'+side]=rounded(sum(n for key,n in ledger.items() if key.startswith(k+'|'+side+'|')))
    assert abs(opening+row[k+'_entrada']-row[k+'_salida']-v[k])<.001,(file,day,k)
   for name,credit,debit in [('Astillero','expediciones','viaje'),('Caravana','comercio','comercio'),('Museo','museo','museo')]:
    income=ledger.get('money|entrada|'+credit,0);spent=ledger.get('money|salida|'+debit,0)
    net.append({**base,'actividad':name,'ingreso':rounded(income),'coste_directo':spent,'margen':rounded(income-spent)})
   for k,r in v.get('fossils',{}).items():
    phase,src,item=k.split('|');assert r['paid']==r['diferenciada']
    bones.append({**base,'fase':phase,'fuente':src,'material':item,**r})
   nxt=next((c for c in limits if c not in v['marks']),None)
   if nxt:
    key,points={'Asia':('asia',10),'África':('africa',53),'Norteamérica':('north_america',125)}[nxt]
    short=max(0,points-v['prestige'])
    blocks.append({**base,'próximo':nxt,'déficit_P':short,'falta_mapa':key+'_map' not in v['marks'],'falta_acreditación':{'Asia':'asia_1','África':'africa_1','Norteamérica':'norteamerica_1'}[nxt] not in v['marks'],'déficit_ruta':max(0,116-v['prestige']) if points==125 else None})
  curves.append(row);cohorts[x['id'],x['profile'],day].append(row)
 if old:continue
 for t in x.get('transitions',[]):
  if t['destination'] in limits:
   assert t['before']>={'Asia':10,'África':53,'Norteamérica':125}[t['destination']]
   visits.append({**tag,**t})
 for i,r in x['exposure'].items():
  kind='consulta excluida' if i in info else 'investigación' if i in tree else 'instalación' if i in facilities else 'equipo'
  if i in info:assert not r.get('buy')
  label=tree[i]['effect'] if i in tree else r['label']
  usage.append({**tag,'corte':end,'tipo':kind,'id':i,'disponible':r.get('available'),'consulta':r.get('consult'),'posible':r.get('possible'),'adquisición':r.get('buy'),'motivo':r['reason'],'alternativa':r.get('alternative'),'días_desde_compra':end-r['buy'] if r.get('buy') else None,'horas_equipado':round(r.get('seconds',0)/3600,2) if kind=='equipo' and x['id']=='FINAL' else None,'beneficio':label,'coste':r['cost']})
 counter=Counter()
 for se in x['sessions']:
  actions.append({**tag,'día':se['day'],'sesión':se['session'],'máximo':se['limit'],'decisiones':se['chosen'],'acciones':' / '.join(se['ops'])})
  counter.update(k.split(':')[0] for k in se['ops'])
 portfolio.append({**tag,'corte':end,'sesiones':len(x['sessions']),'decisiones':sum(se['chosen'] for se in x['sessions']),**counter})
agg=[]
for (config,profile,day),group in sorted(cohorts.items()):
 for k in ['libras','conocimiento','prestigio','rango','monografías','especies','investigaciones','ayudantes','exposiciones','ociosidad_pct','ediciones','money_entrada','money_salida','knowledge_entrada','knowledge_salida']:
  nums=[r[k] for r in group if r.get(k)!=None]
  if nums:agg.append(dict(config=config,perfil=profile,día=day,variable=k,**counts(nums)))
 for c in limits:gates.append(dict(config=config,perfil=profile,día=day,continente=c,n=len(group),visitas=sum(r[c] for r in group),sin_visita=sum(1-r[c] for r in group)))
for c,(lo,hi) in limits.items():
 group=[r for r in seeds if r['config']=='FINAL' and r['perfil']=='regular' and r['corte']>=hi]
 nums=[r[c] for r in group if r[c]]
 if group:profiles.append(dict(continente=c,ventana=f'{lo}–{hi}',seguimiento=len(group),censura=len(group)-len(nums),en_plazo=sum(lo<=n<=hi for n in nums),**(counts(nums) if nums else {})))
for name,data in [('semillas',seeds),('curvas',curves),('agregados',agg),('entradas',profiles),('visitas',visits),('censura',gates),('movimientos',flow),('margenes',net),('exposicion',usage),('fosiles',bones),('bloqueos',blocks),('sesiones',actions),('inversiones',portfolio)]:save(name,data)
print(profiles)
