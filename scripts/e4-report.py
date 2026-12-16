from pathlib import Path
import json,csv,statistics,math,subprocess,sys
D=Path('docs/bal01e4')
def load(k):return json.loads((D/(k+'.json')).read_text())
def rows(p):return list(csv.DictReader(open(p)))
def write(k,data):
 keys=list(dict.fromkeys(x for r in data for x in r))
 with (D/(k+'.csv')).open('w') as f:
  w=csv.DictWriter(f,fieldnames=keys,lineterminator='\n');w.writeheader();w.writerows(data)
tree,stages=load('arbol'),load('etapas')
series=[];events=[];blocks=[];sessions=[];ledger=[];progress=[]
def pct(v,p):return sorted(v)[math.ceil(len(v)*p)-1]
for f in sorted((D/'runs').glob('*.json')):
 x=json.loads(f.read_text())
 tag={k:x[k] for k in ('id','profile','seed')}
 latest=x['snapshots']['day'+str(x['days'])]
 m=latest['marks'].copy()
 m['inicio_británico']=m.pop('visit_Europa',None)
 m.pop('unlock_Europa',None)
 m['Europa_continental']=next((d for d,g,ops in x.get('sessions',[]) if 'travel' in ops),None)
 m['sesiones_bloqueadas']=len(set(a['session'] for a in x.get('blockers',[])))
 events.append({**tag,'corte':x['days'],**m})
 for i,(day,gap,keys) in enumerate(x.get('sessions',[])):
  sessions.append({**tag,'día':day,'sesión':i+1,'ausencia_s':gap,'acciones':' / '.join(keys)})
 for k,val in x['expenses'].items():
  if any(val.values()):ledger.append({**tag,'corte':x['days'],'gasto':k,**val})
 for k,v in x['snapshots'].items():
  if not k.startswith('day'):continue
  day=int(k[3:]);labels={**tag,'day':day};marks=v['marks']
  series.append({**labels,**{j:v[j] for j in ['prestige','rank','monographs','discovered','identified','sightings','money','knowledge','helpers','research','availableResearch','visited','regions','offlineEligibleSeconds','offlineDiscardedSeconds']},'Asia':int('visit_Asia' in marks),'África':int('visit_África' in marks),'NA':int('visit_Norteamérica' in marks),**v['maps'],**{key:q['sightings'] for key,q in v['searches'].items()},**v['camp'],**{'ingreso_'+k:n for k,n in v['income'].items()},'fósiles_dientes':v['inventory'].get('fossil_tooth',0),'fósiles_cráneos':v['inventory'].get('fossil_skull',0)})
  if x['id']=='GEO-INTEGRAL':
   for t in stages:
    ids=[n['id'] for n in tree if n['stage']==t['stage']]
    owned=sum(bool(v['purchases'].get(i)) for i in ids)
    progress.append({**labels,'etapa':t['name'],'compradas':owned,'total':len(ids),'porcentaje':round(100*owned/len(ids),1)})
  for c,stem,acc,p,item in [('Asia','asia_map','asia_1',10,None),('África','africa_map','africa_1',53,'brass_compass'),('Norteamérica','north_america_map','norteamerica_1',125,'oceanic_quadrant')]:
   if 'visit_'+c in marks:continue
   missing=[]
   if not v['maps'][stem]:missing.append('mapa')
   if not v['purchases'].get(acc):missing.append('acreditación')
   if v['prestige']<p:missing.append('prestigio')
   if item and not v['inventory'].get(item):missing.append(item)
   blocks.append({**labels,'destino':c,'pendiente':', '.join(missing) or 'desbloqueo o viaje','déficit_P':max(0,p-v['prestige']),'fragmentos':v['maps'][stem+'_piece']})
   break
agg=[]
for key in sorted(set((v['id'],v['profile'],v['day']) for v in series)):
 group=[r for r in series if (r['id'],r['profile'],r['day'])==key]
 for label in ['prestige','monographs','discovered','identified','sightings','money','knowledge','research','availableResearch','Asia','África','NA']:
  v=[g[label] for g in group]
  agg.append(dict(id=key[0],profile=key[1],day=key[2],metric=label,n=len(v),min=min(v),p25=pct(v,.25),median=statistics.median(v),p75=pct(v,.75),max=max(v),mean=round(statistics.mean(v),3)))
for name,data in [('semillas',events),('curvas',series),('agregados',agg),('bloqueos',blocks),('sesiones',sessions),('gastos',ledger),('agotamiento',progress)]:write(name,data)
regular=[e for e in events if e['profile']=='regular' and e['id']=='GEO-INTEGRAL' and e['corte']>=10]
visits=[e['visit_Asia'] for e in regular if 'visit_Asia' in e]
print('Visitas',visits,'n',len(regular))
for e in regular:print(e)
curve=[{'día':day,**{c:next((r['median'] for r in agg if r['day']==day and r['metric']=='monographs' and r['profile']=='regular' and r['id']==c),None) for c in ['BASE','GEO-CORE','GEO-CART','GEO-AUTO','GEO-CUAD','GEO-INTEGRAL']}} for day in (1,3,7,10)]
for n in tree:
 n['oldMoney']=int(n['oldMoney']) if n.get('oldMoney') is not None else None
 n['oldKnowledge']=int(n['oldKnowledge']) if n.get('oldKnowledge') is not None else None
 n['etapa']=stages[n['stage']]['name']
 n['estado']='motor' if n.get('before') or n['id'].startswith(('metodo_','n_auxiliar_')) or n['id'] in ['n_cart_'+k for k in ['as','af','sa','oc','po']] else 'consulta experimental sin interfaz'
 n['compras_regulares']=sum(bool(json.loads(f.read_text())['snapshots']['day10']['purchases'].get(n['id'])) for f in (D/'runs').glob('GEO-INTEGRAL-regular*.json') if 'day10' in json.loads(f.read_text())['snapshots'])
 n['riesgo']='Sin exposición regular al día 10' if not n['compras_regulares'] else 'Muestra pequeña, compra condicionada por política'
 n['dictamen']='Ajustar' if n['estado']!='motor' else 'Mantener en reserva' if not n['compras_regulares'] else 'Aprobar para siguiente fase'
write('matriz',tree)
for row in events:
 if row['id']=='GEO-INTEGRAL':
  assert 'visit_Asia' not in row or row['asia_map']<=row['asia_1']<=row['unlock_Asia']<=row['visit_Asia']
if '--excel' in sys.argv:
 ref=load('motor')
 tables={'Hitos':events,'Curva':curve,'Parámetros':rows(D/'parametros.csv'),'Campaña':series,'Agregados':agg,'Bloqueos':blocks,'Árbol':tree,'Retiradas':load('bajas'),'Visitas':stages,'Instalaciones':load('instalaciones'),'Rutas':load('rutas'),'Tasas':load('distribuciones'),'Tiradas':load('tiradas'),'Migraciones':load('compatibilidad'),'Predicados':load('transiciones'),'Itinerario':load('itinerario'),'Ediciones':load('ediciones'),'Grafo':rows(D/'grafo.csv'),'Compras por etapa':progress,'Gastos':ledger,'Sesiones':sessions,'Yacimientos':ref['sites'],'Rangos':ref['ranks'],'Regiones':ref['regional'],'Configuraciones':[dict(id=i,opciones=v) for i,v in load('configuraciones').items()]}
 path=D/'.excel.json'
 path.write_text(json.dumps(dict(baseline='f999f6940f81a8542f16db43f3864d4bf54d383e',tree='bb48083b9eab24f946936ee74f481cff6979b026',tables=tables)))
 try:
  import os,tempfile
  with tempfile.TemporaryDirectory() as tmp:
   builder=Path(tmp)/'libro.mjs'
   modules=os.getenv('CODEX_PRIMARY_RUNTIME_NODE_MODULES',str(Path('node_modules').resolve()))
   (Path(tmp)/'node_modules').symlink_to(modules,target_is_directory=True)
   src=Path('scripts/bal01e-workbook.mjs').read_text()
   src=src.replace("sheet.freezePanes.freezeRows(1);","""sheet.freezePanes.freezeRows(1);
 if(['Árbol','Parámetros','Instalaciones','Hitos','Rangos'].includes(name)){
  sheet.getRange(range).format.wrapText=true;
  sheet.getRange(range).format.rowHeight=name==='Instalaciones'?110:65;
 }
 sheet.getRange('A1:'+column(keys.length-1)+'1').format.rowHeight=32;""")
   builder.write_text(src)
   subprocess.run([os.getenv('CODEX_PRIMARY_RUNTIME_NODE','node'),str(builder),str(path),str(Path(tmp)/'consolidado.xlsx')],check=True)
   (D/'consolidado.xlsx').write_bytes((Path(tmp)/'consolidado.xlsx').read_bytes())
 finally:path.unlink()
