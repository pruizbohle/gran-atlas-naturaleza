from pathlib import Path
import csv,json,statistics as st,os,tempfile,subprocess,zipfile,xml.etree.ElementTree as ET
p=Path('docs/bal01e10')
def load(name):return json.loads((p/(name+'.json')).read_text())
def num(v):
 if v=='':return None
 try:return int(v)
 except ValueError:
  try:return float(v)
  except ValueError:return v
def read(name):
 with (p/(name+'.csv')).open(encoding='utf-8-sig') as f:return [{k:num(v) for k,v in r.items()} for r in csv.DictReader(f)]
def write(name,rows):
 with (p/(name+'.csv')).open('w',encoding='utf-8-sig') as f:
  o=csv.DictWriter(f,list(dict.fromkeys(k for r in rows for k in r)),lineterminator='\n');o.writeheader();o.writerows(rows)
cfg=load('config')
rows=read('cortes');C='CAND-E9';R='regular'
def pick(v=C,profile=None,day=None):
 return [x for x in rows if x['variante']==v and (not profile or x['perfil']==profile) and (day is None or x['dia']==day)]
def narrow(xs,keys):return [{k:r[k] for k in keys.split()} for r in xs]
summary=[]
for profile in [R,'casual','intensivo']:
 for day in [7,30,60,90,180,365,540]:
  group=pick(C,profile,day)
  if not group:continue
  summary.append(dict(Perfil=profile,Día=day,Casos=len(group),**{label:round(st.median(x[k] for x in group),2) for label,k in [('Obras','obras'),('Prestigio','P'),('Saldo £','libras'),('Saldo K','K'),('Nodos','nodos'),('Viajes breves','viajes'),('Piezas','piezas')]}))
write('resumen',summary)
details=[];orders=[];stock=[];traces=[];rewards=[];catalog={}
for r in rows:
 k={t:r[t] for t in ['variante','perfil','semilla','dia']};f='-'.join(map(str,k.values()))
 x=load('runs/'+f);s=x['stats']
 details.append(dict(**k,**x.get('parts',{}),cambiosPorOrden=x['stats']['gear']/max(1,x['stats']['actions']),accionesSesion=s['actions']/x['session'],maxDiasK=max(s['maxK'].values(),default=0),sinAcceso=s['blocks'].get('etapa/dependencia',0),faltaGBP=s['blocks'].get('£',0),otras=s['blocks'].get('rango/material/otro',0),**{'horas'+str(n):s['absences'].get(str(n),0) for n in [8,10,12]}))
 for mode,n in x['jobs'].items():orders.append(dict(**k,modalidad=mode,liquidadas=n,**x['returns'][mode]))
 for key,v in x['marks'].items():traces.append(dict(**k,hito=key,primero=v))
 for key,v in x['stock'].items():
  if v:stock.append(dict(**k,id=key,unidades=v))
 if r['variante']==C and r['dia']>=30:
  for key,data in x['exposure'].items():
   if key not in catalog:catalog[key]=dict(id=key,**{'Cortes':0,'Visibles':0,'Posibles':0,'Comprados':0})
   a=catalog[key];a['Cortes']+=1
   for col,attr in [('Visibles','available'),('Posibles','possible'),('Comprados','buy')]:a[col]+=int(bool(data.get(attr)))
for name,data in [('detalle',details),('ordenes',orders),('inventario',stock),('hitos',traces),('oferta',list(catalog.values()))]:write(name,data)
ais=[x for f in sorted((p/'ais').glob('*.json')) for x in json.loads(f.read_text())]
ais=narrow(ais,'tipo origen seed inicio perfil modo dia desdePrimeraOrden sitio orders miss spent saved money K P coat I III V first all replicas books pp track claw fragment skull tooth fraccionH fraccionG')
if ais:write('ais',ais)
pairs=[]
for x in rows:
 if x['variante']==C or x['dia']<30:continue
 y=next(t for t in pick(C,x['perfil'],x['dia']) if t['semilla']==x['semilla'])
 pairs.append(dict(referencia=x['variante'],perfil=x['perfil'],seed=x['semilla'],día=x['dia'],**{k:round(y[k]-x[k],5) if None not in [y[k],x[k]] else None for k in ['libras','K','P','obras','nodos','museo','Asia','África','Norteamérica','Sudamérica']}))
write('pares',pairs)
curve=[dict(Día=x['dia'],Prestigio=x['P'],Obras=x['obras'],Investigaciones=x['nodos']) for x in pick(C,R) if x['semilla']==29]
curve.sort(key=lambda x:x['Día'])
tables={'Resumen':summary,'Curva':curve,'Criterios':read('criterios'),'Pares':pairs,'Visitas':narrow(rows,'variante perfil semilla dia book rank exit Asia África Norteamérica Sudamérica Oceanía Polos dig firstV allV gear four'),'Economía':narrow(rows,'variante perfil semilla dia entra gasta libras entraK gastaK K P museo'),'Ciencia':narrow(rows,'variante perfil semilla dia nodos disponibles faltanK piezas poseidas expuestas sellos I III V replicas librosPaleo pp relictos legendarios indicios'),'Ocupación':read('ocupacion'),'Modalidades':orders,'Oferta':list(catalog.values()),'Museo':details,'Ensayo AIS':ais,'Integridad':load('pruebas')}
tables['Parámetros']=[{k:(str(v)[:120]+' …' if len(str(v))>125 else v) for k,v in r.items() if k not in ['candidato','motivo']} for r in read('parametros')]
tables['Método']=[dict(Serie=k,Definición=v) for k,v in {
'Resumen':'Medianas candidatas por corte. Las muestras cambian. No sumar cortes de la misma partida.',
'Curva':'Solo regular 29, cortes observados ordenados. La distancia entre categorías no representa días transcurridos.',
'Pares':'Candidata menos referencia para el mismo perfil, semilla y día. En visitas, vacío indica censura en al menos una variante.',
'Visitas':'Primer día de publicación, ascenso, salida y visita. Vacío si no se observó al corte.',
'Economía':'Flujos acumulados, £420 iniciales y 0 K. P es prestigio. La última columna es la cuota del Museo en ingreso bruto.',
'Oferta':'Cortes candidatos desde día 30 que registraron visibilidad, asequibilidad o compra. Incluye niveles iniciales.',
'Ocupación':'Horas de ranura. En Caravana se aproxima al día. Una reserva requiere espera, no basta estar en ejecución.',
'Museo':'Términos en puntos porcentuales. Horas de Campo agrupadas por el límite aplicable.',
'Ensayo AIS':'Sensibilidad con calendario alternativo desde un corte regular. No se incluye en estadísticas integrales ni acredita ventanas.',
'Parámetros':'Extracto por ID. Para traslado usar parametros.json sin abreviar, incluido el motivo y la configuración candidata.',
'Fuentes':'Archivos de docs/bal01e10. D.8 aporta protocolo, E.1–E.9 reglas y ensayos previos. Motor y diseño se identifican por revisión.'}.items()]
out=Path('../outputs/bal01e10').resolve()
out.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as work:
 tmp=Path(work)
 (tmp/'node_modules').symlink_to(os.environ['CODEX_PRIMARY_RUNTIME_NODE_MODULES'],target_is_directory=True)
 src=Path('scripts/bal01e-workbook.mjs').read_text().replace('Motor:[{commit:data.baseline,arbol:data.tree}],...data.tables','...data.tables,Fuentes:[{motor:data.baseline,design:data.tree}]')
 src=src.replace('sheet.freezePanes.freezeRows(1);',"""sheet.freezePanes.freezeRows(1);
 sheet.getRange(range).format.rowHeight=21;
 sheet.getRange(range).format.wrapText=true;
 sheet.getRange(range).format.rowHeight=(['Método','Integridad','Criterios','Parámetros'].includes(name)?75:32);
 if(name==='Resumen'){
  sheet.getRange('F2:G'+(rows.length+1)).setNumberFormat('#,##0.00');
  sheet.getRange('A15:J15').merge();
  sheet.getRange('A15').values=[['BAL-01E.10    Medianas por corte de la candidata    /    K = conocimiento    /    Tamaños de muestra variables']];
  sheet.getRange('A15:J15').format.font={color:'#24493D',bold:true};
 }
 if(name==='Economía'){
  const end=rows.length+1;
  sheet.getRange('M1').values=[['Peso Museo']];
  sheet.getRange('M1').format.fill='#24493D';
  sheet.getRange('M1').format.font={color:'#FFFFFF',bold:true};
  sheet.getRange('M1:M'+end).format.columnWidth=16;
  sheet.getRange('M2:M'+end).formulas=rows.map((_,i)=>['=IF(E'+(i+2)+'=0,0,L'+(i+2)+'/E'+(i+2)+')']);
  sheet.getRange('M2:M'+end).setNumberFormat('0.00%');
  sheet.getRange('E2:L'+end).setNumberFormat('#,##0.00');
 }
 if(name==='Parámetros'){sheet.getRange(range).format.rowHeight=106;}
 if(name==='Ocupación'){sheet.getRange('H2:H'+(rows.length+1)).setNumberFormat('0.00%');}
 sheet.getRange('A1:'+column(keys.length-1)+'1').format.rowHeight=32;""")
 src=src.replace('book.recalculate();',"""book.recalculate();
 console.log((await book.inspect({kind:"table",range:"Resumen!A1:H4",include:"values,formulas",tableMaxRows:4,tableMaxCols:8})).ndjson);
 console.log((await book.inspect({kind:"match",searchTerm:"#REF!|#DIV/0!|#VALUE!|#N/A",options:{useRegex:true,maxResults:5}})).ndjson);
 for(const sh of book.worksheets.items){
 const png=await book.render({sheetName:sh.name,range:sh.name==="Resumen"?"A1:J15":sh.name==="Curva"?"A1:P17":"A1:"+column(sh.name==="Economía"?12:Math.min(12,sh.tables.items[0].getRange().columnCount-1))+"3",scale:.75,format:"png"});
 await fs.writeFile(destination+sh.name+".png",new Uint8Array(await png.arrayBuffer()));}""")
 src=src.replace('Monografías por horizonte · regular','Regular 29 · evolución observada').replace('A1:J15','A1:J15')
 (tmp/'book.mjs').write_text(src)
 (tmp/'source.json').write_text(json.dumps(dict(baseline=cfg['base'],tree=cfg['design'],tables=tables)))
 dest=out/'consolidado.xlsx'
 subprocess.run([os.environ['CODEX_PRIMARY_RUNTIME_NODE'],'book.mjs','source.json',dest],cwd=tmp,check=True)
 with zipfile.ZipFile(dest) as z:
  assert z.testzip() is None
  names=[a.get('name') for a in ET.fromstring(z.read('xl/workbook.xml')).findall('.//{*}sheet')]
  for k,values in tables.items():
   xml=ET.fromstring(z.read('xl/worksheets/sheet%d.xml'%(names.index(k)+1)))
   assert not xml.findall('.//{*}c[@t="e"]') and len(xml.findall('.//{*}row'))>=len(values)+1,k
   if k=="Economía":
    for n,x in enumerate(values,2):
     assert abs(float(xml.find(".//{*}c[@r='M%d']/{*}v"%n).text)-(x["museo"]/x["entra"]))<1e-6
  print(names)
 (p/'consolidado.xlsx').write_bytes(dest.read_bytes())
