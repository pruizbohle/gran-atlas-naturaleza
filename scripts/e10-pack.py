from pathlib import Path
import json,gzip,hashlib,csv,statistics,sys,shutil
root=Path(sys.argv[1])
dest=Path('docs/bal01e10')
runs=dest/'runs'
runs.mkdir(exist_ok=True)
cfg=json.loads((dest/'config.json').read_text())
def table(name,rows):
 if not rows:return
 with (dest/(name+'.csv')).open('w',encoding='utf-8-sig') as f:
  out=csv.DictWriter(f,list(dict.fromkeys(k for r in rows for k in r)),lineterminator='\n')
  out.writeheader();out.writerows(rows)
def dist(vals):
 a=sorted(vals)
 if not a:return {}
 return dict(n=len(a),p10=a[(len(a)-1)//10],p50=statistics.median(a),p90=a[(9*len(a)-1)//10],min=a[0],max=a[-1],sd=round(statistics.pstdev(a),5))
profiles=json.loads(Path('docs/bal01b/perfiles.json').read_text())
def calendar(seed,profile,day):
 # Replay only the independent calendar stream, including dropped sessions.
 phase=seed^0x97ed011
 def pick(a,b):
  nonlocal phase
  phase=(phase*1664525+1013904223)%2**32
  return a+(phase*(b-a+1)//2**32)
 pr=profiles[profile];mins=[]
 for _ in range(day):
  n=pick(*pr['sessions'])
  width=len(pr['hours']) if 'hours' in pr else n
  for i in range(width):pick(0,1)
  for i in range(width,n,-1):pick(0,i-1)
  mins.extend(pick(*pr['minutes']) for _ in range(n))
 return phase,mins
results=[];flows=[];assets=[];files=[];occupancy=[]
for src in sorted(root.glob('*.json')):
 if not src.with_suffix('.gz').exists():continue
 x=json.loads(src.read_text());v=x['id'];profile=x['profile'];day=x['day'];seed=x['seed']
 b=dict(variante=v,perfil=profile,semilla=seed,dia=day)
 data=src.with_suffix('.gz').read_bytes()
 snap=json.loads(gzip.decompress(data))
 assert all(snap[k]==x[k] for k in ['id','profile','seed','day'])
 s=snap['save']['game']
 assert s['money']==x['money'] and s['knowledge']==x['knowledge'] and min(s['inventory'].values(),default=0)>=0
 for f in [src,src.with_suffix('.gz')]:
  if f.parent!=runs and (not (runs/f.name).exists() or f.read_bytes()!=(runs/f.name).read_bytes()):shutil.copyfile(f,runs/f.name)
 files.append(dict(**b,sha256=hashlib.sha256(data).hexdigest(),segundos=x['elapsed'],checkpointOnly=day<30))
 a=x['stats'];m=x['marks'];p=x.get('parts',{});L=x['ledger']
 def total(k,d):return sum(n for key,n in L.items() if key.startswith(k+'|'+d+'|'))
 if v==cfg['variants'][0]:
  # Native earnMoney has a separate journal. Do not also count the automatic tick.
  L={k:y for k,y in L.items() if not k.startswith('money|entrada|')}
  L.update({'money|entrada|'+k:y for k,y in s['moneyLedger']['bySource'].items()})
  assert abs(total('money','entrada')-total('money','salida')+420-s['money'])<.001
 for k,n in L.items():
  currency,d,source=k.split('|',2);flows.append(dict(**b,unidad=currency,flujo=d,origen=source,importe=n))
 for key,t in x['exposure'].items():
  assets.append(dict(**b,id=key,visible=t.get('available'),asequible=t.get('possible'),compra=t.get('buy'),motivo=t['reason']))
 capacities=dict(a['hours'])
 if v!=cfg['variants'][0] and m.get('exit'):
  # Calendar-day resolution for the caravan. Trade becomes available on entering Europe.
  last=(snap['save']['time']-1803859200000)/3600000
  capacities['Caravana']=sum(max(0,min(24,last-24*(j-1)))*[1,2,2,3,4][max([1]+[lv for lv in range(2,6) if x['exposure']['caravan'+str(lv)].get('buy',9999)<=j])-1] for j in range(m['exit'],day+1))
 for f,h in capacities.items():
  assert h+1e-4>=x['hours'].get(f,0),(src,f,h,x['hours'])
  if h>0:occupancy.append(dict(**b,instalacion=f,horas=h,uso=x['hours'].get(f,0),fraccion=x['hours'].get(f,0)/h,reservas=x['queued'].get(f,0)))
 gross=total('money','entrada');spent=total('money','salida');mus=L.get('money|entrada|museo',0)
 row=dict(**b,sesiones=x['session'],acciones=a['actions'],decisiones=a['decisions'],**{k:m.get(k) for k in ['book','rank','exit','Asia','África','Norteamérica','Sudamérica','Oceanía','Polos','dig','firstV','allV','gear','four']},
  diasPaleo=day-m['dig']+1 if 'dig' in m else None,
  libras=x['money'],entra=gross,gasta=spent,ratio=x['money']/spent if spent else None,K=x['knowledge'],entraK=total('knowledge','entrada'),gastaK=total('knowledge','salida'),P=x['prestige'],obras=x['books'],nodos=x['research'],disponibles=a['blocks'].get('disponible',0),faltanK=a['blocks'].get('K',0),viajes=x['voyages'],largas=sum(n for k,n in x['jobs'].items() if k.startswith('mod_')),cambios=a['gear'],piezas=x['pieces'],poseidas=x['owned'],expuestas=x['shown'],duplicados=x['duplicates'],sellos=x['seals'],I=x['I'],III=x['III'],V=x['V'],replicas=x['replicas'],librosPaleo=x['paleoBooks'],**{k:x['stock'].get('fossil_'+k,0) for k in ['fragment','tooth','skull','track','claw']},museo=mus,pesoMuseo=mus/gross if gross else None,pp=p.get('total'),historico=p.get('historical'),relictos=x['relics'],legendarios=x['legendary'],indicios=x['leads'],pendientes=x['pending'])
 phase,mins=calendar(seed,profile,day)
 assert phase==snap['phase'] and len(mins)==x['session']
 m0=s['museum']
 row.update(minutosProgramados=sum(mins),decisionesPorSesion=a['decisions']/len(mins),cambiosPorSesion=a['gear']/len(mins),relictosExpuestos=sum(bool(val) and m0.get('displays',{}).get('relict:'+k)!=False for k,val in m0['relicts'].items()))
 results.append(row)
params=json.loads((dest/'parametros.json').read_text())
table_json=lambda y:json.dumps(y,ensure_ascii=False,separators=(',',':')) if isinstance(y,(dict,list)) else y
table('parametros',[{k:table_json(v) for k,v in r.items()} for r in params])
table('cortes',results);table('fuentes',flows);table('activos',assets);table('ocupacion',occupancy);table('manifest',files)
out=[]
for key in sorted(set((x['variante'],x['perfil'],x['dia']) for x in results)):
 r=[x for x in results if (x['variante'],x['perfil'],x['dia'])==key]
 for k in list(r[0])[4:]:
  vs=[x[k] for x in r if x[k]!=None]
  out.append(dict(variante=key[0],perfil=key[1],dia=key[2],medida=k,casos=len(r),sinDato=len(r)-len(vs),**dist(vs)))
table('distribucion',out)
print(len(results),[(x['perfil'],x['semilla'],x['dia'],x['Asia'],x['África'],x['Norteamérica']) for x in results if x['dia']>=30])
