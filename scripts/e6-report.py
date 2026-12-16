"""Consolidate reconciled activity checkpoints. Use --preview while a batch runs."""
from pathlib import Path
import json,gzip,csv,sys,statistics as st,collections,os,subprocess,tempfile,zipfile,xml.etree.ElementTree as ET
D=Path('docs/bal01e6')
preview='--preview' in sys.argv
R=Path('../work/e6/pilot') if preview else D/'runs'
out=R.parent if preview else D
def read(p):return json.loads(p.read_text())
controls=Path('docs/bal01e5b/runs')
files=sorted([*controls.glob('B-INT-*.json'),*controls.glob('B-ARR-*.json'),*R.glob('E6-*.json')])
curves=[];seeds=[];checks=[];daily=[];modes=[];invest=[];comparisons=[];groups=[];gates=[];usage=[];balance=[]
windows={'Asia':(7,10),'África':(21,30),'Norteamérica':(40,60)}
for f in files:
 d=read(f);key=dict(config=d['id'],perfil=d['profile'],semilla=d['seed'])
 marks=d['marks']
 seeds.append(dict(**key,días=d['day'],**{k:marks.get(k) for k in ['Asia','África','Norteamérica','dig','Sudamérica','Oceanía','P10','P53','P116','P125']},series=d['curve'][-1]['studies']))
 for n in ['d4_campanas','n_logistica_1','n_turnos_1','d4_largo','d4_gran','n_auxiliar_1','n_auxiliar_3','n_exp_oc']:
  r=d['exposure'].get(n)
  if r:invest.append(dict(**key,id=n,visible=r.get('available'),posible=r.get('possible'),compra=r.get('buy'),motivo=r.get('reason'),alternativa=r.get('alternative')))
 for v in d['curve']:
  t=v.get('stats',{});l=v['ledger'];k=dict(**key,día=v['day'])
  totals={}
  for cur,opening in [('money',420),('knowledge',0),('prestige',0)]:
   inc,cost=[sum(n for label,n in l.items() if label.startswith(cur+'|'+a+'|')) for a in ['entrada','salida']]
   assert abs(inc-cost+opening-v[cur])<.001,(f,k,cur)
   totals[cur]=[inc,cost]
  autoOff=sum(n[2] for label,n in v['sources'].items() if label.startswith('ausencia'))
  manual=sum(t['modes'].get(i,0) for i in ('excavación','prospección','documental')) if t else None
  curves.append(dict(**k,cobros_evitados=manual,segundos_estimados=manual*12 if t else None,libras=v['money'],K=v['knowledge'],prestigio=v['prestige'],obras=v['books'],investigaciones=v['research'],ayudantes=v['helpers'],series=v['studies'],ingreso=totals['money'][0],gasto=totals['money'][1],bruto_K=totals['knowledge'][0],gastado_K=totals['knowledge'][1],K_ausencia=autoOff,subvenciones=l.get('money|entrada|subvenciones',0),museo=l.get('money|entrada|museo',0),ocupación=(1-v['idle']/v['capacity']) if v['capacity'] else None,ocio_horas=v['idle']/3600,breves=v['voyages'],pendiente_auto=v['pending'],**{x:t.get(x) for x in ['long','completed','queued','material','pieces','evidence','map','longMoney','longK','passive','active','pending']}))
  for mode,n in t.get('modes',{}).items():modes.append(dict(**k,modalidad=mode,terminadas=n))
 if not d['curve'][-1].get('stats'):continue
 z=Path(str(f)+'.gz')
 if preview and not z.exists():continue
 x=json.load(gzip.open(z));s=x['game'];l=x['ledger'];rows=l['records']
 for field in ['knowledge','money','prestige']:assert s[field]==v[field]
 assert len(set(l['running']+l['pending']))==len(l['running']+l['pending'])
 active=collections.Counter();rewards=collections.Counter()
 for i,j in rows.items():
  assert i==j['id']
  assert (i in l['running'])==(j['phase']=='ejecución')
  assert (i in l['pending'])==(j['phase']=='programada')
  if 'receipt' in j:
   assert j['phase']=='liquidada' and j['report'] and j['end']<=x['time']
   assert sum(step=='liquidada' for step,at in j['transitions'])==1
   active[j['mode']]+=1
   if i.startswith('e6/'):
    for mat,n in j['receipt']['items'].items():rewards[mat]+=n
    assert sum(j['receipt']['maps'].values())<=3
 for mode,target in sorted({(j['mode'],j['target']) for j in rows.values() if 'receipt' in j and j['id'].startswith('e6/')}):
  samples=[j for j in rows.values() if j['mode']==mode and j['target']==target and 'receipt' in j]
  def total(field):return sum(sum(j['receipt'][field].values()) for j in samples)
  seconds=sum(j['duration']/1000 for j in samples)
  charges=sum(j['cost']['money'] for j in samples)
  income=sum(j['receipt']['money'] for j in samples)
  balance.append(dict(**key,modalidad=mode,objetivo=target,interacciones=len(samples),horas=seconds/3600,coste=charges,retorno=income,neto=income-charges,neto_hora=(income-charges)*3600/seconds,insumos=sum(sum(j['cost']['items'].values()) for j in samples),materiales=total('items'),coleccionables=total('collectibles'),evidencias=total('evidence'),tiradas=sum(j['receipt']['attempts'] for j in samples),mapas=total('maps'),piezas_hora=total('maps')*3600/seconds,piezas_orden=total('maps')/len(samples)))
 assert active==t['modes'] and sum(active.values())==t['completed']
 for mat,n in rewards.items():
  usage.append(dict(**key,material=mat,entregado=n,existencia=s['inventory'].get(mat,0),uso_mínimo=max(0,n-s['inventory'].get(mat,0))))
 assert all(s['inventory'].get(k,0)<=10 for k in ['asia_map_piece','africa_map_piece','north_america_map_piece','south_america_map_piece','oceania_map_piece','polar_map_piece'])
 checks.append(dict(**key,registros=len(rows),liquidaciones=t['completed'],leídas=sum(j['report']=='leído' for j in rows.values()),pendientes=sum(j['report']=='pendiente' for j in rows.values()),ejecución=len(l['running']),cola=len(l['pending']),cierres=len(d['curve'])))
for cfg,p,day in sorted(set((v['config'],v['perfil'],v['día']) for v in curves)):
 a=[v for v in curves if (v['config'],v['perfil'],v['día'])==(cfg,p,day)]
 groups.append(dict(config=cfg,perfil=p,día=day,n=len(a),**{k:st.median(v[k] for v in a) for k in list(a[0])[4:] if all(v[k] is not None for v in a)}))
for cfg,profile in sorted({(s['config'],s['perfil']) for s in seeds}):
 sample=[s for s in seeds if s['config']==cfg and s['perfil']==profile]
 for target,(lo,hi) in windows.items():
  obs=[s[target] for s in sample if s[target]]
  gates.append(dict(config=cfg,perfil=profile,destino=target,ventana=f'{lo}–{hi}',n=len(sample),observadas=len(obs),censura=len(sample)-len(obs),en_plazo=sum(lo<=x<=hi for x in obs),mediana=st.median(obs) if obs else None,mín=min(obs,default=None),máx=max(obs,default=None)))
for v in curves:
 if v['config']!='E6-INT':continue
 ref=next((r for r in curves if r['config']=='B-INT' and all(v[k]==r[k] for k in ['perfil','semilla','día'])),None)
 if ref:comparisons.append(dict(perfil=v['perfil'],semilla=v['semilla'],día=v['día'],**{k:v[k]-ref[k] for k in ['libras','K','K_ausencia','prestigio','obras','investigaciones','breves','ocio_horas']}))
pressure=read(D/'presion.json')
for level,profile,bonus in sorted({(v['level'],v['profile'],v['extra']) for v in pressure}):
 a=[v for v in pressure if (v['level'],v['profile'],v['extra'])==(level,profile,bonus)]
 base=[v for v in pressure if (v['level'],v['profile'],v['extra'])==(level,profile,0)]
 med=lambda k:st.median(v[k] for v in a)
 daily.append(dict(nivel=level,perfil=profile,bonus=bonus,n=len(a),**{k:med(k) for k in list(a[0])[4:]},extra_actividades=med('completed')-base[0]['completed'],horas_adelanto=st.median(v['mapReadyHour']-w['mapReadyHour'] for v,w in zip(base,a))))
tables={'Ventanas':gates,'Agregados':groups,'Semillas':seeds,'Pares':comparisons,'Trayectorias':curves,'Elecciones':modes,'Retornos':balance,'Investigaciones':invest,'Colas':daily,'Uso':usage,'Integridad':checks}
def write(name,rows):
 if not rows:return
 with open(out/(name.lower()+'.csv'),'w') as stream:
  w=csv.DictWriter(stream,list(dict.fromkeys(k for r in rows for k in r)),lineterminator='\n')
  w.writeheader();w.writerows(rows)
for name,a in tables.items():write(name,a)
print(len(checks),sum(x['liquidaciones'] for x in checks))
if not preview:
 assert sum(r['config']=='E6-INT' and r['perfil']=='regular' and r['días']>=60 for r in seeds)==7
 assert len(checks)==18
if '--excel' in sys.argv:
 chart=[{k:r[k] for k in ['día','obras','investigaciones','prestigio']} for r in groups if r['config']=='E6-INT' and r['perfil']=='regular' and r['día']<=60]
 tables={'Curva':chart,'Modalidades':[dict(id=i,nombre=v['nombre'],requisito=v['inv'],etapa=v['etapa'],duración_s=v['dur'][2],coste_L=v['costeL'],coste_K=v['costeK'],provisiones=v['mats'],retorno_L=v['ret'],retorno_K=v['k'],tiradas=v['rolls']) for i,v in read(D/'modalidades.json').items()],**tables,**{k.capitalize():read(D/(k+'.json')) for k in ['catalogo','subvenciones','galeria','recompensas','ausencias','presion']}}
 if (D/'pendientes.json').exists():tables["Atraso"]=read(D/'pendientes.json')
 if (D/'aceptacion.csv').exists():tables['Aceptación']=list(csv.DictReader(open(D/'aceptacion.csv')))
 with tempfile.TemporaryDirectory() as work:
  tmp=Path(work);(tmp/'node_modules').symlink_to(os.environ['CODEX_PRIMARY_RUNTIME_NODE_MODULES'],target_is_directory=True)
  src=Path('scripts/bal01e-workbook.mjs').read_text().replace('Monografías por horizonte · regular','E.6 · Progresión gratuita regular (medianas)').replace('sheet.freezePanes.freezeRows(1);',"""sheet.freezePanes.freezeRows(1);
 if(['Catalogo','Aceptación'].includes(name)){
  sheet.getRange(range).format.wrapText=true;
  sheet.getRange(range).format.rowHeight=98;
 }
 sheet.getRange('A1:'+column(keys.length-1)+'1').format.rowHeight=32;""")
  (tmp/'book.mjs').write_text(src)
  (tmp/'source.json').write_text(json.dumps(dict(baseline='f999f6940f81a8542f16db43f3864d4bf54d383e',tree='bb48083b9eab24f946936ee74f481cff6979b026',tables=tables)))
  subprocess.run([os.environ['CODEX_PRIMARY_RUNTIME_NODE'],'book.mjs','source.json','book.xlsx'],cwd=tmp,check=True)
  with zipfile.ZipFile(tmp/'book.xlsx') as z:
   assert z.testzip() is None
   names=[a.get('name') for a in ET.fromstring(z.read('xl/workbook.xml')).findall('.//{*}sheet')]
   for k,rows in tables.items():
    xml=ET.fromstring(z.read('xl/worksheets/sheet%d.xml'%(names.index(k)+1)))
    assert not xml.findall('.//{*}c[@t="e"]') and len(xml.findall('.//{*}row'))==len(rows)+1,k
  (out/'consolidado.xlsx').write_bytes((tmp/'book.xlsx').read_bytes())
