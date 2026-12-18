from pathlib import Path
import json,statistics as st,os,tempfile,subprocess,zipfile,xml.etree.ElementTree as ET
p=Path('docs/bal01e8')
def read(k):return json.loads((p/(k+'.json')).read_text())
cfg=read('configuracion')
rows=read('pilotos')
summary=[]
for profile in ('regular','casual','intensivo'):
 for scenario in ['S1','S2','S3','S4','S5']:
  pairs=[(x,y) for x in rows for y in rows if x['profile']==y['profile']==profile and x['seed']==y['seed'] and x['scenario']==scenario and y['scenario']=='E7']
  summary.append(dict(Perfil=profile,Variante=scenario,N=len(pairs),**{label:round(st.median(x[k]-y[k] for x,y in pairs),3) for k,label in zip(['GBP','K','net','netK','seen','feed'],['£ operación','K operación','£ con nodos','K con nodos','Avistamientos','Alimentación'])}))
usage=[]
for file in sorted(Path('docs/bal01e6/runs').glob('E6-INT-*.json')):
 v=json.loads(file.read_text())
 for x in read('catalogo')[:12]:
  r=v['exposure'][x['id']]
  usage.append(dict(perfil=v['profile'],semilla=v['seed'],día=v['day'],id=x['id'],adquisición=r.get('buy'),horas=round(r.get('seconds',0)/3600,2)))
for k,values in [('uso',usage),('resumen',summary)]:
 (p/(k+'.json')).write_text(json.dumps(values,indent=1,ensure_ascii=False)+'\n')
pay=[dict(Prenda='Chaqueta',Actividad=k,Inversión=390,Ahorro=v) for k,v in [('Extendida',50),('Nocturna',70),('Largo recorrido',140),('Gran expedición',200)]]
pay.extend(dict(Prenda='Abrigo',Actividad=k,Inversión=1040,Ahorro=v) for k,v in [('Islas Británicas',2),('Canadá estándar',37),('Canadá craneal',60)])
tables={'Resumen':summary,'Amortización':pay}
for k in ['catalogo','individual','base','acceso','consumo','pilotos','uso','combinaciones','campo','viajes','abrigo','AT26','pruebas']:
 tables[k.capitalize()]=read(k)
tables['Alcance']=[dict(Término=k,Definición=v) for k,v in {
 'Resumen':'Diferencias medianas respecto de E.7 en 75 minutos. K representa conocimiento.',
 'S1 y S2':'Equipo histórico sin sustitutos y con aclaración de textos en S2.',
 'S3 y S4':'Torso D.6 por actividad. En S4 se adapta también el resto del equipo disponible.',
 'S5':'Como S4, con ahorro del 5 % del coste de excavación en lugar de los dos efectos del abrigo.',
 'Amortización':'Solo libras del nodo propio. No valora conocimiento, prerrequisitos ni materiales.',
 'Individual':'Diferencias frente a Base. Vacío indica que no cambia el parámetro. Las probabilidades son fracciones, salvo loot en puntos porcentuales.',
 'Uso':'Horas históricas de los controles E6-INT. No incluyen prendas nuevas.',
 'Viajes y Abrigo':'10.000 ensayos por fila. Las evidencias son ofertas antes del límite de 20 por especie.',
 'Fuentes':'Datos de docs/bal01e8 y controles de docs/bal01e6/runs. Véase metodo.md para supuestos y unidades.'}.items()]
out=Path('../outputs/bal01e8').resolve()
out.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as work:
 tmp=Path(work)
 (tmp/'node_modules').symlink_to(os.environ['CODEX_PRIMARY_RUNTIME_NODE_MODULES'],target_is_directory=True)
 src=Path('scripts/bal01e-workbook.mjs').read_text().replace('Motor:[{commit:data.baseline,arbol:data.tree}],...data.tables','...data.tables,Fuentes:[{motor:data.baseline,diseno:data.tree}]')
 src=src.replace('sheet.freezePanes.freezeRows(1);',"""sheet.freezePanes.freezeRows(1);
 sheet.getRange(range).format.rowHeight=21;
 if(['Catalogo','Pilotos','Pruebas','Consumo','Acceso','Alcance'].includes(name)){
  sheet.getRange(range).format.wrapText=true;
  sheet.getRange(range).format.rowHeight=100;
 }
 if(name==='Resumen'){
  sheet.getRange('A18:I18').merge();
  sheet.getRange('A18').values=[['E.8   /   Diferencias medianas frente a E.7   ·   75 minutos   ·   K = conocimiento']];
  sheet.getRange('A18:I18').format.font={color:'#24493D',bold:true};
  sheet.getRange('D2:I16').setNumberFormat('+#,##0.0;-#,##0.0;0');
 }
 if(name==='Amortización'){
  sheet.getRange('E1').values=[['Órdenes necesarias']];
  sheet.getRange('E1:E8').format.columnWidth=24;
  sheet.getRange('E2:E8').formulas=rows.map((_,i)=>['=ROUNDUP(C'+(i+2)+'/D'+(i+2)+',0)']);
  sheet.getRange('E1').format.fill='#24493D';
  sheet.getRange('E1').format.font={color:'#FFFFFF',bold:true};
 }
 sheet.getRange('A1:'+column(keys.length-1)+'1').format.rowHeight=32;""")
 src=src.replace('book.recalculate();',"""book.recalculate();
 const png=await book.render({sheetName:'Resumen',range:'A1:I18',scale:0.85,format:'png'});
 await fs.writeFile(destination+'.png',new Uint8Array(await png.arrayBuffer()));""")
 (tmp/'book.mjs').write_text(src)
 (tmp/'source.json').write_text(json.dumps(dict(baseline=cfg['base'],tree=cfg['diseno'],tables=tables)))
 dest=out/'consolidado.xlsx'
 subprocess.run([os.environ['CODEX_PRIMARY_RUNTIME_NODE'],'book.mjs','source.json',dest],cwd=tmp,check=True)
 with zipfile.ZipFile(dest) as z:
  assert z.testzip() is None
  names=[a.get('name') for a in ET.fromstring(z.read('xl/workbook.xml')).findall('.//{*}sheet')]
  for k,values in tables.items():
   xml=ET.fromstring(z.read('xl/worksheets/sheet%d.xml'%(names.index(k)+1)))
   assert not xml.findall('.//{*}c[@t="e"]') and len(xml.findall('.//{*}row'))>=len(values)+1,k
   if k=='Amortización':
    assert len(xml.findall('.//{*}f'))==7
    assert [int(float(xml.find('.//{*}c[@r="E%d"]/{*}v'%i).text)) for i in range(2,9)]==[8,6,3,2,520,29,18]
  print(names)
 (p/'consolidado.xlsx').write_bytes(dest.read_bytes())
