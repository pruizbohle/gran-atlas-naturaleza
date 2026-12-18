# -*- coding: utf-8 -*-
"""BAL-01D.7 · genera JSON, CSV y Excel. Ejecutar desde la raíz: BAL01_RAIZ=. python3 -I docs/bal01d7/herramientas/build_d7.py"""
import sys, os, json, csv
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import d7_datos as d
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
OUT = os.path.join(d.R, 'docs/bal01d7')
os.makedirs(OUT + '/09-csv', exist_ok=True)
J = d.a_json()
json.dump(J, open(OUT + '/09-configuracion-d7.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
def W(name, rows, head):
    with open(f'{OUT}/09-csv/{name}.csv', 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.writer(f); w.writerow(head); w.writerows(rows)
W('montajes-bdm', [[m['id'], m['grupo'], m['tamano'], m['dificultad'], m['rareza'], m['factor'], *[m[f'bdm_{n}'] for n in d.NIV], *[m[f'inc_{n}'] for n in d.NIV[1:]]] for m in d.MONTAJES],
  ['id', 'anatomia', 'tamano', 'dificultad', 'rareza', 'factor', 'bdm_I_pp', 'bdm_II_pp', 'bdm_III_pp', 'bdm_IV_pp', 'bdm_V_pp', 'inc_II_pp', 'inc_III_pp', 'inc_IV_pp', 'inc_V_pp'])
W('series', [[s['serie'], '|'.join(s['miembros']), s['bono_III'], s['bono_V']] for s in d.SERIES], ['serie', 'miembros', 'bono_III_pp', 'bono_V_pp'])
W('replicas', [[x[k] for k in x] for x in d.REPLICAS], list(d.REPLICAS[0].keys()))
W('excedentes', [[e['id'], e['uso'], e['tipo'], e['huellas'], e['garras'], e['recompensa'], e['repetible']] for e in d.EXCEDENTES], ['id', 'uso', 'tipo', 'huellas_max', 'garras_max', 'recompensa', 'repetible'])
W('colecciones', [[c['coleccion'], c['gabinete'], d.FAM_DE[c['coleccion']], c['n'], '/'.join(map(str, c['rareza'])), d.K_PRIMERA[c['coleccion']], d.K_SELLO[c['coleccion']]] for c in d.COLS],
  ['coleccion', 'gabinete', 'familia', 'piezas', 'rareza_0_3', 'k_primer_descubrimiento_total', 'k_sello'])
W('artefactos', [list(a) for a in d.ART], ['id', 'nombre', 'eje', 'posesion', 'exposicion', 'uso', 'estado'])
W('reconocimiento', [list(r) for r in d.RECONOCE], ['nombre', 'condicion', 'beneficio', 'base'])
W('etapas', [list(e) for e in d.ETAPAS], ['etapa', 'museo', 'actividades', 'sistemas', 'metas'])
W('comparacion-e7', [[c['dia'], c['montajes_I_III_V'], c['M0_hist'], c['M1'], c['M2'], c['D7_nuevo'], c['D7_total']] for c in d.COMPARA], ['dia', 'montajes_I_III_V', 'M0_pp', 'M1_pp', 'M2_pp', 'D7_nuevo_pp', 'D7_total_pp'])

wb = Workbook(); H = Font(bold=True, color='FFFFFF'); F = PatternFill('solid', fgColor='355C7D')
def hoja(nombre, head, rows, anchos=None):
    ws = wb.create_sheet(nombre); ws.append(head)
    for c in ws[1]: c.font = H; c.fill = F; c.alignment = Alignment(wrap_text=True, vertical='top')
    for r in rows: ws.append(r)
    ws.freeze_panes = 'A2'
    for i, col in enumerate(ws.columns):
        ws.column_dimensions[col[0].column_letter].width = (anchos or {}).get(i, min(48, max(10, max(len(str(c.value or '')) for c in col[:40]) + 2)))
    return ws
wb.remove(wb.active)
ws = hoja('Parametros', ['parametro', 'valor', 'nota'], [
 ['Conjuntos históricos (pp)', d.HIST, 'Se conservan [C]'], ['Unidad BDM (pp por punto ponderado)', d.U, 'Calculada: tope / (7 × Σ factor)'],
 ['Tope BDM (pp)', d.TOPE_BDM, ''], ['Tope series (pp)', d.TOPE_SERIES, ''], ['Tope réplicas (pp)', d.TOPE_REPLICAS, ''], ['Tope salas (pp)', d.TOPE_SALAS, ''],
 ['Tope maestría (pp)', d.TOPE_MAESTRIA, ''], ['Tope reconocimiento (pp)', d.TOPE_RECONOC, ''], ['Tope temporal (pp)', d.TOPE_TEMPORAL, ''], ['Tope bloque D.7 (pp)', d.TOPE_BLOQUE, 'Suma de todo lo nuevo']])
P = {r[0].value: r[1].coordinate for r in ws.iter_rows(min_row=2)}
ws2 = hoja('Montajes_BDM', ['id', 'anatomía', 'tamaño', 'dificultad', 'rareza', 'factor', 'nivel (I–V)', 'PD acumulado', 'BDM pp (fórmula)', 'BDM_V pp'],
  [[m['id'], m['grupo'], m['tamano'], m['dificultad'], m['rareza'], m['factor'], 'V', None, None, m['bdm_V']] for m in d.MONTAJES])
for i in range(2, 2 + len(d.MONTAJES)):
    ws2[f'H{i}'] = f'=IF(G{i}="I",0,IF(G{i}="II",1,IF(G{i}="III",2.5,IF(G{i}="IV",4.5,7))))'
    ws2[f'I{i}'] = f'=ROUND(Parametros!$B$3*H{i}*F{i},4)'
dv = DataValidation(type='list', formula1='"I,II,III,IV,V"', allow_blank=False); ws2.add_data_validation(dv); dv.add(f'G2:G{1 + len(d.MONTAJES)}')
n = 2 + len(d.MONTAJES); ws2[f'H{n}'] = 'Total (con tope)'; ws2[f'I{n}'] = f'=MIN(SUM(I2:I{n-1}),Parametros!$B$4)'
hoja('Series', ['serie', 'miembros', 'bono III pp', 'bono V pp'], [[s['serie'], ', '.join(s['miembros']), s['bono_III'], s['bono_V']] for s in d.SERIES])
hoja('Replicas', list(d.REPLICAS[0].keys()), [[x[k] for k in x] for x in d.REPLICAS])
hoja('Excedentes', ['id', 'uso', 'tipo', 'huellas', 'garras', 'recompensa', 'repetible'], [[e['id'], e['uso'], e['tipo'], e['huellas'], e['garras'], e['recompensa'], e['repetible']] for e in d.EXCEDENTES])
hoja('Colecciones', ['colección', 'gabinete', 'familia', 'piezas', 'rareza 0/1/2/3', 'K primer descubrimiento', 'K sello'], [[c['coleccion'], c['gabinete'], d.FAM_DE[c['coleccion']], c['n'], '/'.join(map(str, c['rareza'])), d.K_PRIMERA[c['coleccion']], d.K_SELLO[c['coleccion']]] for c in d.COLS])
hoja('Artefactos', ['id', 'nombre', 'eje', 'posesión', 'exposición', 'uso', 'estado'], [list(a) for a in d.ART])
hoja('Reconocimiento', ['nombre', 'condición', 'beneficio', 'base'], [list(r) for r in d.RECONOCE])
hoja('Etapas', ['etapa', 'museo', 'actividades', 'sistemas', 'metas'], [list(e) for e in d.ETAPAS], {1: 40, 2: 50, 3: 40, 4: 40})
hoja('Comparacion_E7', ['día', 'montajes ≥I/≥III/≥V', 'M0', 'M1', 'M2', 'D.7 nuevo', 'D.7 total'], [[c['dia'], c['montajes_I_III_V'], c['M0_hist'], c['M1'], c['M2'], c['D7_nuevo'], c['D7_total']] for c in d.COMPARA])
wb.save(OUT + '/10-consolidado.xlsx'); print('ok', len(d.MONTAJES), d.BDM_V, d.REP_TOT)
