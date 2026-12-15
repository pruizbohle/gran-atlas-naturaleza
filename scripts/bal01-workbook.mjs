import fs from 'node:fs/promises';
import path from 'node:path';
import {Workbook, SpreadsheetFile} from '@oai/artifact-tool';

const [source, destination] = process.argv.slice(2);
if (!source || !destination) throw new Error('Uso: bal01-workbook.mjs OBSERVACIONES.json DESTINO.xlsx');
const data = JSON.parse(await fs.readFile(source,'utf8'));
const book = Workbook.create();
const info = book.worksheets.add('Ejecución');
const observations = book.worksheets.add('Observaciones');
function sheet(target, columns, widths, rows) {
 target.getRangeByIndexes(0,0,rows.length+1,columns.length).values = [columns,...rows];
 const head = target.getRangeByIndexes(0,0,1,columns.length);
 head.format.fill = '#24493D';
 head.format.font = {bold:true,color:'#FFFFFF'};
 head.format.rowHeight = 24;
 widths.forEach((width,index) => {
  target.getRangeByIndexes(0,index,rows.length+1,1).format.columnWidth = width;
 });
 target.freezePanes.freezeRows(1);
}
sheet(info,['Parámetro','Valor'],[30,90],[
 ['Motor (árbol Git www)',data.engine],
 ['Commit base',data.baselineCommit],
 ['Semillas',data.seeds.join(', ')],
 ['Pasos máximos por semilla',data.steps],
 ['Búsquedas por paso',data.searches],
 ['Minutos virtuales por avance',data.stepMinutes],
 ['Inicio del reloj UTC',new Date(data.now).toISOString()],
 ['Observaciones',data.rows.length],
 ['Política',data.policy.join(' | ')],
 ['Uso','Piloto con política codiciosa. Tiempo virtual y recursos del motor.']
]);
info.getRange('B10').format.wrapText = true;
info.getRange('A10:B10').format.rowHeight = 85;
const keys = ['engine','seed','scope','step','event','metric','value','unit'];
sheet(observations,keys,[43,12,16,10,36,27,15,23],data.rows.map(row=>keys.map(key=>row[key])));
book.recalculate();
const workbook = await SpreadsheetFile.exportXlsx(book);
await fs.mkdir(path.dirname(destination),{recursive:true});
await workbook.save(destination);
