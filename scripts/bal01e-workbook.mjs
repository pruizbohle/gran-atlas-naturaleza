import fs from 'node:fs/promises';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
const [source,destination]=process.argv.slice(2);
const data=JSON.parse(await fs.readFile(source,'utf8'));
const book=Workbook.create();
let tableId=0;
function column(index){
 let result='';
 for(let n=index+1;n>0;n=Math.floor((n-1)/26))result=String.fromCharCode(65+(n-1)%26)+result;
 return result;
}
for(const [name,rows] of Object.entries({Motor:[{commit:data.baseline,arbol:data.tree}],...data.tables})){
 if(!rows.length)continue;
 const sheet=book.worksheets.add(name.slice(0,31));
 const keys=[...new Set(rows.flatMap(Object.keys))];
 const values=rows.map(row=>keys.map(key=>typeof row[key]==='object'&&row[key]!==null?JSON.stringify(row[key]):row[key]??null));
 const range='A1:'+column(keys.length-1)+(rows.length+1);
 sheet.getRange(range).values=[keys,...values];
 if(name!=='Curva'){
  const table=sheet.tables.add(range,true,'Datos'+(++tableId));
  table.showFilterButton=true;
 }else{
  const chart=sheet.charts.add('line',sheet.getRange(range));
  chart.title='Monografías por horizonte · regular';
  chart.setPosition('H2','P17');
 }
 sheet.getRange('A1:'+column(keys.length-1)+'1').format.fill='#24493D';
 sheet.getRange('A1:'+column(keys.length-1)+'1').format.font={color:'#FFFFFF',bold:true};
 keys.forEach((key,i)=>{
  const width=Math.min(46,Math.max(12,key.length+3,...values.slice(0,30).map(row=>String(row[i]??'').length)));
  sheet.getRange(column(i)+':'+column(i)).format.columnWidth=width;
 });
 sheet.freezePanes.freezeRows(1);
}
book.recalculate();
const file=await SpreadsheetFile.exportXlsx(book);
await file.save(destination);
