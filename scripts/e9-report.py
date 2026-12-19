from pathlib import Path
import json,statistics as st,os,tempfile,subprocess,zipfile,xml.etree.ElementTree as ET
p=Path('docs/bal01e9')
def read(k):return json.loads((p/(k+'.json')).read_text())
cfg=read('configuracion')
rows=read("controles")
summary=[]
for profile in ("regular","casual","intensivo"):
 for variant in cfg["variants"]:
  r=[x for x in rows if x["profile"]==profile and x["variant"]==variant]
  summary.append(dict(Perfil=profile,Variante=variant,Casos=len(r),**{label:st.median(x[key] for x in r) for key,label in zip(["retroK","retroP","GBP1h","K1h","museum1h"],["K al cargar","P al cargar","£ en 1 h","K en 1 h","£ Museo en 1 h"])}))
tables={"Resumen":summary,"Controles":rows,"Extremos":read("extremos"),"Excedentes":read("excedentes"),"Actividades":read("actividades"),"Réplicas":read("replicas"),"Montajes":read("hitos"),"Colecciones":read("d7")["colecciones"],"Piezas":read("piezas"),"Artefactos":read("artefactos"),"Pruebas":read("pruebas")}
tables["Método"]=[dict(Serie=k,Definición=v) for k,v in {
 "Resumen":"Medianas por perfil de once partidas E6-INT, en tres variantes. K es conocimiento y P prestigio.",
 "Controles":"Una hora sin compras tras la migración. Museo mide la tasa final por hora de la base zoológica.",
 "Extremos":"Inventario sintético completo con una especie. share es el porcentaje del ingreso zoológico atribuible al bloque.",
 "Excedentes":"Siete inventarios regulares E.7 del día 540. H son huellas y G garras. Los saldos son unidades restantes.",
 "Réplicas":"stage 4 indica Norteamérica y 5 Sudamérica. pp son puntos porcentuales. Coste en libras antes de descuentos.",
 "Colecciones":"K nominal D.7. La moderada redondea el 50 % por evento y retira el prestigio de familias y gabinetes.",
 "Fuentes":"Controles E.6, trayectorias E.7, S5 y AT26 de E.8, diseño D.7 y pruebas BAL-01E.9."}.items()]
out=Path('../outputs/bal01e9').resolve()
out.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as work:
 tmp=Path(work)
 (tmp/'node_modules').symlink_to(os.environ['CODEX_PRIMARY_RUNTIME_NODE_MODULES'],target_is_directory=True)
 src=Path('scripts/bal01e-workbook.mjs').read_text().replace('Motor:[{commit:data.baseline,arbol:data.tree}],...data.tables','...data.tables,Fuentes:[{motor:data.baseline,design:data.tree}]')
 src=src.replace('sheet.freezePanes.freezeRows(1);',"""sheet.freezePanes.freezeRows(1);
 sheet.getRange(range).format.rowHeight=21;
 sheet.getRange(range).format.wrapText=true;
 sheet.getRange(range).format.rowHeight=(['Método','Pruebas','Actividades','Artefactos'].includes(name)?75:32);
 if(name==='Resumen'){
  sheet.getRange("F2:H10").setNumberFormat("#,##0.00");
  sheet.getRange("A12:H12").merge();
  sheet.getRange("A12").values=[["Museo de El Gran Atlas · Medianas por perfil · K = conocimiento · P = prestigio"]];
  sheet.getRange("A12:H12").format.font={color:"#24493D",bold:true};
 }
 if(name==="Excedentes"){
  sheet.getRange("M1:N1").values=[["H usadas","G usadas"]];
  sheet.getRange("M1:N1").format.fill="#24493D";
  sheet.getRange("M1:N1").format.font={color:"#FFFFFF",bold:true};
  sheet.getRange("M2:N22").formulas=rows.map((_,i)=>["=1-E"+(i+2)+"/C"+(i+2),"=1-F"+(i+2)+"/D"+(i+2)]);
  sheet.getRange("M2:N22").setNumberFormat("0.0%");
 }
 sheet.getRange('A1:'+column(keys.length-1)+'1').format.rowHeight=32;""")
 src=src.replace('book.recalculate();',"""book.recalculate();
 console.log((await book.inspect({kind:"table",range:"Resumen!A1:H4",include:"values,formulas",tableMaxRows:4,tableMaxCols:8})).ndjson);
 console.log((await book.inspect({kind:"match",searchTerm:"#REF!|#DIV/0!|#VALUE!|#N/A",options:{useRegex:true,maxResults:5}})).ndjson);
 for(const sh of book.worksheets.items){
 const png=await book.render({sheetName:sh.name,range:sh.name==="Resumen"?"A1:H12":"A1:"+column(sh.name==="Excedentes"?13:sh.tables.items[0].getRange().columnCount-1)+"3",scale:.75,format:"png"});
 await fs.writeFile(destination+sh.name+".png",new Uint8Array(await png.arrayBuffer()));}""")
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
   if k=="Excedentes":
    for n,x in enumerate(values,2):
     assert abs(float(xml.find(".//{*}c[@r='M%d']/{*}v"%n).text)-(1-x["leftTracks"]/x["tracks"]))<1e-6
  print(names)
 (p/'consolidado.xlsx').write_bytes(dest.read_bytes())
