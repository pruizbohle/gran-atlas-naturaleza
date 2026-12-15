import fs from 'node:fs/promises';
import {Workbook, SpreadsheetFile} from '@oai/artifact-tool';
const [source,destination]=process.argv.slice(2);
if(!source||!destination)throw new Error('Uso: bal01-tables-workbook.mjs TABLAS.json SALIDA.xlsx');
const data=JSON.parse(await fs.readFile(source,'utf8'));
const book=Workbook.create();
const tables={Metadata:[{commit:data.baseline,arbol:data.tree}],...data.tables};
for(const [name,rows] of Object.entries(tables)){
 if(!rows.length)continue;
 const sheet=book.worksheets.add(name.slice(0,31));
 const headers=[...new Set(rows.flatMap(Object.keys))];
 const contents=rows.map(row=>headers.map(key=>{
  const value=row[key];
  return value&&typeof value==='object'?JSON.stringify(value):value??null;
 }));
 sheet.getRangeByIndexes(0,0,rows.length+1,headers.length).values=[headers,...contents];
 const header=sheet.getRangeByIndexes(0,0,1,headers.length);
 header.format.fill='#24493D';
 header.format.font={bold:true,color:'#FFFFFF'};
 sheet.freezePanes.freezeRows(1);
 headers.forEach((key,i)=>{
  const longest=contents.reduce((n,row)=>Math.max(n,String(row[i]??'').length),key.length);
  sheet.getRangeByIndexes(0,i,rows.length+1,1).format.columnWidth=Math.min(48,Math.max(12,longest+2));
 });
}
if(data.curve?.length){
 const sheet=book.worksheets.getItem('Curva');
 const columns=Object.keys(data.curve[0]).length;
 const chart=sheet.charts.add('line',sheet.getRangeByIndexes(0,0,data.curve.length+1,columns));
 chart.title=columns>2?'Descubrimientos por política · perfil regular':'Fauna descubierta · referencia regular';
 chart.setPosition('D2','K15');
}
book.recalculate();
const file=await SpreadsheetFile.exportXlsx(book);
await file.save(destination);
