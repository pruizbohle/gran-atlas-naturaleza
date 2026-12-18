from pathlib import Path
import csv,json,statistics as st,os,tempfile,subprocess,zipfile,xml.etree.ElementTree as ET
p=Path('docs/bal01e7')
def data(n):return json.loads((p/(n+'.json')).read_text())
d=data('d5')
cfg=data('configuracion')
runs=data('trayectorias')
summary=[]
for variant in dict.fromkeys(x['variant'] for x in runs):
 for profile in ('regular','casual','intensivo'):
  for day in cfg['horizontes']:
   rows=[x for x in runs if (x['variant'],x['profile'],x['day'])==(variant,profile,day)]
   summary.append(dict(Variante=variant,Perfil=profile,Días=day,N=len(rows),Completas=sum('all' in x for x in rows),
    **{k:round(st.median(x[k] for x in rows),5) if all(k in x for x in rows) else None for k in 'I III V first third fifth ten thirty all n money k occupation blocked skullOnly M0 M1 M2 net'.split()}))
with (p/'resumen.csv').open('w') as f:
 w=csv.DictWriter(f,summary[0],lineterminator='\n')
 w.writeheader()
 w.writerows(summary)
chart=[dict(Días=x['Días'],Inicial=x['I'],Detallada=x['III'],Magistral=x['V']) for x in summary if x['Perfil']=='regular' and x['Variante']=='candidata']
flat=[]
for x in runs:
 row={k:v for k,v in x.items() if not isinstance(v,dict)}
 for group in ('got','spent','left','use'):
  row.update({group+' '+k:n for k,n in x[group].items()})
 flat.append(row)
tables={'Curva':chart,'Resumen':summary,'Cráneos':data('craneos'),'Tempranos':data('tempranos'),'Pares':data('pares'),'Control':data('control'),'Trayectorias':flat,
 'Costes':data('curvas'),'Tasas':data('tasas'),'Museo':[{k:v for k,v in x.items() if k!='milestones'} for x in data('museo')],
 'Familias':d['series'],'Hitos':d['hitos_globales'],'Recetas':list(csv.DictReader(open(p/'compatibilidad.csv'))),
 'Niveles':[{k:v for k,v in x.items() if k in ['id','nivel','requisitos_acumulados','coste_incremental','expandido_acumulado','expandido_incremental','peso','puntos_exposicion']} for x in d['hitos_150']],
 'Orientaciones':[dict(id=k,**v) for k,v in d['orientaciones'].items()],'Sitios':data('yacimientos'),
 'SCI':data('procesamiento')['rows'],'Pruebas':data('pruebas')}
out=Path('../outputs/bal01e7').resolve()
out.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as work:
 tmp=Path(work)
 (tmp/'node_modules').symlink_to(os.environ['CODEX_PRIMARY_RUNTIME_NODE_MODULES'],target_is_directory=True)
 src=Path('scripts/bal01e-workbook.mjs').read_text().replace('Monografías por horizonte · regular','Muestras por nivel mínimo · regular · días desde la visita').replace('Monografías','Muestras')
 src=src.replace('Motor:[{commit:data.baseline,arbol:data.tree}],...data.tables','...data.tables,Fuentes:[{motor:data.baseline,diseno:data.tree}]')
 src=src.replace('sheet.freezePanes.freezeRows(1);',"""sheet.freezePanes.freezeRows(1);
 sheet.getRange(range).format.rowHeight=21;
 if(['Niveles','Recetas','Pruebas','Familias','Pares','Control','Tempranos','Orientaciones'].includes(name)){
  sheet.getRange(range).format.wrapText=true;
  sheet.getRange(range).format.rowHeight=96;
 }
 if(name==='Tasas'){
  sheet.getRange('E1').values=[['Incremento por minuto']];
  sheet.getRange('E1:E6').format.columnWidth=28;
  sheet.getRange('E2:E6').formulas=rows.map((_,i)=>['=C'+(i+2)+'-B'+(i+2)]);
  sheet.getRange('D2:D6').setNumberFormat('0.000%');
 }
 if(name==='Curva'){
  sheet.getRange('A8:D8').merge();
  sheet.getRange('A8').values=[['Candidata · siete semillas · medianas']];
  sheet.getRange('A9:D9').merge();
  sheet.getRange('A9').values=[['Escenario aislado con financiación disponible']];
 }
 sheet.getRange('A1:'+column(keys.length-1)+'1').format.rowHeight=33;""")
 src=src.replace("book.recalculate();","""book.recalculate();
 const preview=await book.render({sheetName:"Curva",range:"A1:P18",scale:1,format:"png"});
 await fs.writeFile(destination+".png",new Uint8Array(await preview.arrayBuffer()));""")
 (tmp/'book.mjs').write_text(src)
 (tmp/'source.json').write_text(json.dumps(dict(baseline=cfg['motor'],tree=cfg['diseno'],tables=tables)))
 dest=out/'consolidado.xlsx'
 subprocess.run([os.environ['CODEX_PRIMARY_RUNTIME_NODE'],'book.mjs','source.json',dest],cwd=tmp,check=True)
 with zipfile.ZipFile(dest) as z:
  assert z.testzip() is None
  names=[a.get('name') for a in ET.fromstring(z.read('xl/workbook.xml')).findall('.//{*}sheet')]
  for k,rows in tables.items():
   xml=ET.fromstring(z.read('xl/worksheets/sheet%d.xml'%(names.index(k)+1)))
   assert not xml.findall('.//{*}c[@t="e"]') and len(xml.findall('.//{*}row'))>=len(rows)+1,k
   if k=='Tasas':assert len(xml.findall('.//{*}f'))==5
  print(names)
 (p/'consolidado.xlsx').write_bytes(dest.read_bytes())
