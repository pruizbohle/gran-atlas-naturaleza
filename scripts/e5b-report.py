from pathlib import Path
import json,os,csv,statistics as st,sys,tempfile,subprocess,zipfile,xml.etree.ElementTree as ET
D=Path('docs/bal01e5b')
read=lambda f:json.loads(f.read_text())
R=D/'runs'
old=Path('docs/bal01e5/runs')
files={f.name:f for f in old.glob('FINAL-*.json')}
files.update({f.name:f for f in R.glob('*.json')})
if '--preview' in sys.argv:files.update({f.name:f for f in Path('../work/b/runs').glob('B-INT*.json')})
nodes=read(D/'catalogo.json')
ids={n['id'] for n in nodes}
curves=[];seeds=[];flows=[];sources=[];species=[];stages=[];invest=[];agg=[];territory=[];uses=[];fossils=[];pairs=[];rates=[]
continents={'Asia':(7,10),'África':(21,30),'Norteamérica':(40,60)}
for name,path in sorted(files.items()):
 d=read(path)
 if (old/name).exists() and path.parent==R:
  prefix=read(old/name)['curve']
  assert prefix==d['curve'][:len(prefix)]
 key=dict(config=d['id'],perfil=d['profile'],semilla=d['seed'])
 marks=d['marks']
 seeds.append(dict(**key,días=d['day'],**{k:marks.get(k) for k in ['Asia','África','Norteamérica','dig','Sudamérica','Oceanía','P10','P53','P116','P125']},último_prestigio=d['curve'][-1]['prestige']))
 for i,r in d['exposure'].items():
  if r.get('buy') or r.get('possible'):
   invest.append(dict(**key,id=i,compra=r.get('buy'),alternativa=r.get('alternative'),motivo=r.get('reason'),precio=r.get('cost'),segundos=r.get('seconds')))
 for v in d['curve']:
  k=dict(**key,día=v['day'])
  l=v['ledger'];sums={}
  for currency,initial in [('money',420),('knowledge',0),('prestige',0)]:
   plus,minus=[sum(x for label,x in l.items() if label.startswith(currency+'|'+side+'|')) for side in ('entrada','salida')]
   assert abs(plus-minus+initial-v[currency])<.001,(name,k,currency)
   sums[currency]=(plus,minus)
  for label,value in l.items():
   cur,side,src=label.split('|');flows.append(dict(**k,recurso=cur,sentido=side,fuente=src,total=value))
  for axis,field in [(sources,'sources'),(species,'speciesK'),(stages,'stages')]:
   for ident,(events,base,total) in v.get(field,{}).items():
    axis.append(dict(**k,clave=ident,eventos=events,base=base,ponderado=total))
  if 'sources' in v:
   paid=sum(x[2] for x in v['sources'].values())
   credited=l.get('knowledge|entrada|automático',0)+l.get('knowledge|entrada|campo',0)+v['fraction']/1e6
   assert abs(paid-credited)<3,(k,paid,credited)
  for ident,events in v.get('used',{}).items():uses.append(dict(**k,id=ident,activaciones=events))
  grants=l.get('money|entrada|subvenciones',0)
  if v.get('grants'):assert abs(grants-v['grants']['paid'])<.001
  m,t=sums['money'],sums['knowledge']
  curves.append(dict(**k,libras=v['money'],K=v['knowledge'],bruto_L=m[0],gasto_L=m[1],neto_L=m[0]-m[1],bruto_K=t[0],gasto_K=t[1],neto_K=t[0]-t[1],auto_K=l.get('knowledge|entrada|automático',0),subvenciones=grants,antes_tramos=(v.get('grants') or {}).get('gross',grants),museo=l.get('money|entrada|museo',0),prestigio=v['prestige'],obras=v['books'],series=v.get('studies'),investigaciones=v['research'],ayudantes=v['helpers'],viajes=v['voyages'],regiones=v['regions'],especies=v['species'],vitrinas=v['exhibits'],reserva=v['reserve'],instalaciones=v['levels'],equipo=v['gear'],rango=v['rank'],pendientes=v['pending']))
  if d['id']=='B-INT':
   for key2,value in v['fossils'].items():
    phase,origin,item=key2.split('|')
    if phase=='antes':fossils.append(dict(**k,fuente=origin,material=item,unidades=value))
for config,profile,day in sorted(set((v['config'],v['perfil'],v['día']) for v in curves)):
 a=[v for v in curves if (v['config'],v['perfil'],v['día'])==(config,profile,day)]
 agg.append(dict(config=config,perfil=profile,día=day,n=len(a),**{key:st.median(v[key] for v in a) for key in list(a[0])[4:] if all(isinstance(v[key],(int,float)) for v in a)}))
for config in ['FINAL','B-INT']:
 for profile in ['regular','casual','intensivo']:
  group=[s for s in seeds if s['config']==config and s['perfil']==profile]
  if not group:continue
  for c,(lo,hi) in continents.items():
   observed=[s[c] for s in group if s[c]]
   eligible=sum(bool(s[c]) or s['días']>=hi for s in group)
   territory.append(dict(config=config,perfil=profile,continente=c,objetivo=f'{lo}–{hi}',n=len(group),evaluables=eligible,censura=len(group)-len(observed),en_plazo=sum(lo<=x<=hi for x in observed),mediana=st.median(observed) if observed else None,visitas=observed))
for v in curves:
 if v['config']!='B-INT':continue
 ref=next((r for r in curves if r['config']=='FINAL' and all(v[k]==r[k] for k in ['perfil','semilla','día'])),None)
 if ref:pairs.append(dict(perfil=v['perfil'],semilla=v['semilla'],día=v['día'],**{k:v[k]-ref[k] for k in ['libras','K','bruto_K','auto_K','subvenciones','museo','prestigio','obras','investigaciones','viajes']}))
for day in [1,3,7,10,14,21,30,40,45]:
 a=[v for v in curves if v['config']=='B-INT' and v['perfil']=='regular' and v['día']==day]
 if not a:continue
 for mat in ['fragment','tooth','skull','track','claw','amber']:
  total=sum(r['unidades'] for r in fossils if r['perfil']=='regular' and r['día']==day and r['material']=='fossil_'+mat)
  rates.append(dict(día=day,n=len(a),material=mat,total=total,por_día=total/day/len(a),por_hora=total/day/24/len(a)))
intervals=[]
for low,high in [(0,7),(7,21),(21,30),(30,45)]:
 for src in ('manual','automático','expedición'):
  def exposure(day):
   if src=='expedición':
    return sum(v['viajes'] for v in curves if v['config']=='B-INT' and v['perfil']=='regular' and v['día']==day)
   return sum(v['eventos'] for v in sources if v['config']=='B-INT' and v['perfil']=='regular' and v['día']==day and v['clave'].endswith('encuentro') and v['clave'].startswith('manual')==(src=='manual'))
  for mat in ('fragment','tooth','skull','amber','track','claw'):
   def found(day):
    return sum(v['unidades'] for v in fossils if v['perfil']=='regular' and v['fuente']==src and v['material']=='fossil_'+mat and v['día']==day)
   total=found(high)-found(low)
   events=exposure(high)-exposure(low)
   n=sum(r['config']=='B-INT' and r['perfil']=='regular' and r['día']==high for r in curves)
   if n and events>0:intervals.append(dict(desde=low+1,hasta=high,fuente=src,material=mat,oportunidades=events,total=total,por_mil=1000*total/events,por_día=total/(high-low)/n,por_hora=total/24/(high-low)/n))
# Evidencia de uso conservadora. No sumar distintos tipos de activación.
observed=[]
for name,path in files.items():
 if not name.startswith('B-INT-regular'):continue
 d=read(path)
 for node in nodes:
  i=node['id'];day=d['exposure'][i].get('buy')
  if not day:continue
  ops=[op for sess in d['sessions'] if sess['day']>day for op in sess['ops']]
  sample={'astillero':'viaje:','n_logistica_1':('viaje:coast','viaje:north','viaje:carpathians','viaje:balkans','viaje:alps'),'n_caravana_1':('comercio:coastal_trade','comercio:workshop_trade'),'excavaciones_1':'excavación','cuaderno_1':'cuaderno:','sociedad_1':'subvención','n_prosp_1':'prospección'}.get(i)
  observed.append(dict(semilla=d['seed'],id=i,día_compra=day,consultas=d['curve'][-1]['used'].get(i),operaciones_posteriores=sum(op.startswith(sample) for op in ops) if sample else None,visita_destino=d['marks'].get({'asia_1':'Asia','africa_1':'África','norteamerica_1':'Norteamérica','sudamerica_1':'Sudamérica'}.get(i))))
tables={'Continuidad':territory,'Uso':observed,'Periodos':intervals,'Agregados':agg,'Semillas':seeds,'Comparación':pairs,'Trayectorias':curves,'Flujos':flows,'Fuentes':sources,'Etapas':stages,'Activaciones':uses,'Inversiones':invest,'Fósiles':fossils,'Frecuencias':rates}
def write(name,rows):
 if not rows:return
 with (D/(name+'.csv')).open('w') as out:
  w=csv.DictWriter(out,dict.fromkeys(k for r in rows for k in r),lineterminator='\n');w.writeheader();w.writerows(rows)
for n,a in tables.items():write(n.lower(),a)
write('por-especie',species)
print([(s['semilla'],s['días'],s['Norteamérica']) for s in seeds if s['config']=='B-INT'])
if '--excel' in sys.argv:
 for name in ['parametros','probabilidades','retorno','tramos','efectos']:
  tables[name.capitalize()]=list(csv.DictReader((D/(name+'.csv')).open()))
 chart=[{k:r[k] for k in ['día','obras','series','prestigio']} for r in agg if r['config']=='B-INT' and r['perfil']=='regular' and r['día']<=60]
 tables={'Parámetros':tables.pop('Parametros'),'Curva':chart,'Catálogo':nodes,**tables,'Especies D60':[r for r in species if r['día']==60]}
 with tempfile.TemporaryDirectory() as work:
  tmp=Path(work);(tmp/'node_modules').symlink_to(os.environ['CODEX_PRIMARY_RUNTIME_NODE_MODULES'],target_is_directory=True)
  src=Path('scripts/bal01e-workbook.mjs').read_text().replace('Monografías por horizonte · regular','E.5B · Medianas regulares hasta el día 60').replace("sheet.freezePanes.freezeRows(1);","""sheet.freezePanes.freezeRows(1);
 if(['Catálogo','Parámetros','Efectos'].includes(name)){
  sheet.getRange(range).format.wrapText=true;
  sheet.getRange(range).format.rowHeight=name==='Efectos'?132:110;
 }
 sheet.getRange('A1:'+column(keys.length-1)+'1').format.rowHeight=32;""")
  (tmp/'book.mjs').write_text(src)
  (tmp/'source.json').write_text(json.dumps(dict(baseline='f999f6940f81a8542f16db43f3864d4bf54d383e',tree='bb48083b9eab24f946936ee74f481cff6979b026',tables=tables)))
  subprocess.run([os.environ['CODEX_PRIMARY_RUNTIME_NODE'],'book.mjs','source.json','book.xlsx'],cwd=tmp,check=True)
  with zipfile.ZipFile(tmp/'book.xlsx') as z:
   assert z.testzip() is None
   for n in z.namelist():
    if n.startswith('xl/worksheets/sheet'):assert not ET.fromstring(z.read(n)).findall('.//{*}c[@t="e"]')
  (D/'consolidado.xlsx').write_bytes((tmp/'book.xlsx').read_bytes())
