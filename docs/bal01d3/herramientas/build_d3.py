# -*- coding: utf-8 -*-
import ast, csv, json, os, sys, collections
sys.path.insert(0, os.path.dirname(__file__))
from d3_nodos import *
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment
HIST = {r['id'] for r in E4 if r['oldMoney'] != ''}
E4_ORIG = len(E4)
assert len(HIST) == 57, len(HIST)
E4 = E4 + [dict(id=i, name='', family='', etapa=d['etapa'], money='0', knowledge='0', req='[]', effect='', oldMoney='', fake=True) for i, d in NUEVOS.items()]
base = {r['id']: r for r in E4}
REAL = [r for r in E4 if not r.get('fake')]
EVENTO = {'workshop': 'onCraft', 'recipe': 'onCraft', 'museum': 'onMuseumIncomeTick', 'trade': 'onTradeStart', 'survey': 'onSurveyStart/onSurveySettle', 'paleo': 'onReconstruction',
          'voyage': 'onVoyageStart/onVoyageSettle', 'notebook': 'onNotebookAction', 'prestige': 'onPurchase', 'encounter': 'onManualSearch', 'knowledge': 'onSighting', 'deep': 'onDeepStart/onDeepSettle'}
def deps_of(r): return ast.literal_eval(r['req']) if r['req'] else []
nodos, audit = [], []
for r in E4:
    i = r['id']; old_effect = r['effect']; est = 'Histórico' if i in HIST else 'Nuevo E.4'
    if i in RETIRADOS:
        m, k = RETIRADOS[i]
        audit.append(dict(id=i, nombre=r['name'], familia=r['family'], etapa=r['etapa'], libras=r['money'], conocimiento=r['knowledge'], deps=r['req'], funcion_real=old_effect + ' (consulta de análisis sin interfaz)',
            beneficio='Ninguno: solo informa', utilidad=1, relevancia='Baja', equivalente=m, desarrollo='Ninguno si es función de interfaz gratuita', simplificacion=k, clase='Retirar'))
        continue
    n = dict(id=i, nombre=r['name'], familia=r['family'], etapa=r['etapa'], deps=deps_of(r), estado=est, efecto_anterior=old_effect, libras=int(float(r['money'])), conocimiento=int(float(r['knowledge'])), clase='Mantener', nota='')
    util = UTIL.get(i)
    if i in SUST or i in NUEVOS:
        d = SUST.get(i) or NUEVOS[i]; n['estado'] = 'Sustituido' if i in SUST else 'Nuevo D.3'
        n.update(nombre=d['nombre'], familia=d['familia'], etapa=d['etapa'], deps=d['deps'], efecto=d['efecto'], params=d['params'], afect=d['afect'], excl=d['excl'], acum=d['acum'], limite=d['limite'], utilidad_txt=d['util'], just=d['just'], compl=d['compl'], prueba=d['prueba'], indic=d['indic'])
        n['libras'], n['conocimiento'] = coste(d['tier'], d['etapa']); n['tier'] = d['tier']; n['clase'] = 'Sustituir' if i in SUST else 'Nuevo'
        n['util'] = 3 if d['tier'] in ('T2', 'T3') else 2; n['relev'] = 'Media'
    else:
        a = AJUSTE.get(i, {}); fd = defaults(r['family'])
        n['efecto'] = a.get('efecto', old_effect); n['params'] = a.get('params', {'op': 'conservar', 'param': 'efecto histórico', 'value': old_effect})
        n['afect'], n['excl'], n['acum'], n['limite'], n['indic'], n['prueba'] = fd
        n['afect'] = fd[0]; n['excl'] = fd[1]; n['acum'] = fd[2]; n['limite'] = fd[3]; n['indic'] = fd[4]; n['prueba'] = fd[5]
        n['utilidad_txt'] = r['effect'][:80]; n['just'] = a.get('nota') or ('Efecto histórico conservado' if i in HIST else 'Mantenido de E.4')
        n['compl'] = [1] if i not in AJUSTE else ([1, 6] if i != 'paleontologia_1' else [1, 4, 6])
        n['util'], n['relev'] = util or (3, 'Media'); n['clase'] = a.get('clase', 'Mantener'); n['nota'] = a.get('nota', '')
        if 'etapa' in a: n['etapa'] = a['etapa']
        if 'tier' in a:
            n['libras'], n['conocimiento'] = coste(a['tier'], n['etapa']); n['tier'] = a['tier']
        if i in ('paleontologia_1',): n['prueba'] = 'Con un perfil previo, el efecto anterior persiste hasta la primera visita a Norteamérica; con perfil nuevo, tasas 6 % / 0,5 %'
    n.setdefault('tier', 'histórico/E.4')
    n['visita'] = n['etapa']
    pref = str(n['params'].get('param', '')).split('.')[0]
    n['evento'] = EVENTO.get(pref, 'onPurchase'); n['predicado'] = n['afect']
    n['redundancia'] = REDUNDANCIA.get(i, 'Ninguna conocida')
    nodos.append(n)
    audit.append(dict(id=i, nombre=n['nombre'], familia=n['familia'], etapa=n['etapa'], libras=n['libras'], conocimiento=n['conocimiento'], deps=n['deps'], funcion_real=n['efecto'][:150],
        beneficio=n['utilidad_txt'][:100], utilidad=n['util'], relevancia=n['relev'], equivalente=n['redundancia'], desarrollo='Nuevo desarrollo' if 3 in n['compl'] else ('Ampliar función' if 2 in n['compl'] else 'Reutiliza el motor'),
        simplificacion='—', clase=n['clase']))
# nuevos nodos añadidos al orden
for i, d in NUEVOS.items():
    pass
byid = {n['id']: n for n in nodos}
# ---- limpiar dependencias hacia retirados
for n in nodos:
    n['deps'] = [d for d in n['deps'] if d not in RETIRADOS]
# ---- validaciones
errs = []
for n in nodos:
    for d in n['deps']:
        if d not in byid: errs.append(('dep inexistente', n['id'], d))
        elif IDX[byid[d]['etapa']] > IDX[n['etapa']]: errs.append(('dep de etapa posterior', n['id'], d, byid[d]['etapa'], n['etapa']))
color = {}
def dfs(u, path):
    color[u] = 1
    for v in byid[u]['deps']:
        if color.get(v) == 1: errs.append(('ciclo', u, v))
        elif v not in color: dfs(v, path)
    color[u] = 2
for u in byid:
    if u not in color: dfs(u, [])
CHAIN = ['capacitacion_1', 'astillero', 'rutas_1', 'rutas_2', 'asia_1', 'africa_1', 'nuevo_mundo_1', 'norteamerica_1', 'sudamerica_1', 'oceania_1', 'polos_1', 'mares_superficiales_1', 'exploracion_profunda_1', 'exploracion_abisal_1']
req = set(); st = list(CHAIN)
while st:
    u = st.pop()
    if u in req: continue
    req.add(u); st += byid[u]['deps']
oblig_no_hist = [u for u in req if u not in HIST]
if oblig_no_hist: errs.append(('obligatorio no histórico', oblig_no_hist))
if len(HIST - set(byid)) : errs.append(('histórico perdido', HIST - set(byid)))
assert not errs, errs
# cadena obligatoria: coste acumulado
cadena = []; acc = [0, 0]
for u in sorted(req, key=lambda x: (IDX[byid[x]['etapa']], x)):
    acc[0] += byid[u]['libras']; acc[1] += byid[u]['conocimiento']
dist = collections.Counter(n['etapa'] for n in nodos)
dist4 = collections.Counter(r['etapa'] for r in REAL)
tot = lambda L: (sum(n['libras'] for n in L), sum(n['conocimiento'] for n in L))
res = dict(nodos=len(nodos), retirados=len(RETIRADOS), historicos=len([n for n in nodos if n['id'] in HIST]), clases=dict(collections.Counter(n['clase'] for n in nodos)), distribucion=dict(dist), distribucion_e4=dict(dist4),
    totales=tot(nodos), totales_e4=(sum(int(float(r['money'])) for r in REAL), sum(int(float(r['knowledge'])) for r in REAL)), totales_hist=tot([n for n in nodos if n['id'] in HIST]),
    obligatorios=sorted(req), cadena_coste=acc, aristas=sum(len(n['deps']) for n in nodos), ciclos=0)
json.dump(res, open(os.path.join(D3, 'resumen.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
# ---- salidas
COLS = ['id', 'nombre', 'familia', 'etapa', 'visita', 'deps', 'libras', 'conocimiento', 'efecto', 'magnitud', 'afect', 'excl', 'acum', 'limite', 'utilidad_txt', 'just', 'compl', 'estado', 'clase', 'prueba', 'indic', 'tier', 'evento', 'predicado', 'redundancia', 'efecto_anterior', 'nota']
HDR = ['Identificador', 'Nombre', 'Familia', 'Etapa de compra', 'Primera visita requerida', 'Dependencias', 'Coste en libras', 'Coste en conocimiento', 'Efecto exacto', 'Magnitud (JSON)', 'Operaciones afectadas', 'Operaciones excluidas', 'Tipo de acumulación', 'Límite', 'Utilidad', 'Justificación', 'Complejidad técnica (1 reutiliza, 2 amplía, 3 función nueva, 4 persistencia, 5 interfaz, 6 pruebas)', 'Estado histórico o nuevo', 'Clasificación', 'Prueba necesaria', 'Indicador de balance', 'Nivel de utilidad (coste)', 'Evento', 'Predicado', 'Redundancia', 'Efecto anterior (E.4)', 'Nota']
def row(n):
    o = []
    for c in COLS:
        v = n.get(c, '')
        if c == 'magnitud': v = json.dumps(n['params'], ensure_ascii=False)
        if c == 'deps': v = ';'.join(v)
        if c == 'compl': v = ','.join(map(str, v))
        o.append(v)
    return o
order = sorted(nodos, key=lambda n: (IDX[n['etapa']], n['familia'], n['id']))
with open(os.path.join(D3, 'catalogo-finalista.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f); w.writerow(HDR); [w.writerow(row(n)) for n in order]
json.dump(dict(version='BAL-01D.3', nota='Valores sugeridos, no aprobados. No modifica el motor.', nodos=[{**{k: n.get(k) for k in COLS if k not in ('magnitud', 'deps', 'compl')}, 'deps': n['deps'], 'magnitud': n['params'], 'complejidad': n['compl']} for n in order],
    retirados=[{'id': i, 'motivo': m, 'alternativa': k} for i, (m, k) in RETIRADOS.items()]), open(os.path.join(D3, 'catalogo-finalista.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
with open(os.path.join(D3, 'grafo.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f); w.writerow(['origen', 'destino', 'etapa_origen', 'etapa_destino']); [w.writerow([d, n['id'], byid[d]['etapa'], n['etapa']]) for n in order for d in n['deps']]
# Excel
wb = openpyxl.Workbook(); wb.remove(wb.active)
def sheet(name, hdr, rows):
    ws = wb.create_sheet(name); ws.append(hdr)
    for c in ws[1]: c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor='3B5B3E'); c.alignment = Alignment(wrap_text=True, vertical='top')
    for r_ in rows: ws.append([json.dumps(x, ensure_ascii=False) if isinstance(x, (list, dict)) else x for x in r_])
    ws.freeze_panes = 'C2'
    for col in ws.columns: ws.column_dimensions[col[0].column_letter].width = min(48, max(10, max(len(str(c.value or '')) for c in col[:40]) + 2))
    ws.auto_filter.ref = ws.dimensions
sheet('Catálogo', HDR, [row(n) for n in order])
sheet('Auditoría 94', ['Id', 'Nombre', 'Familia', 'Etapa', 'Libras', 'Conocimiento', 'Dependencias', 'Función real', 'Beneficio', 'Utilidad 1-5', 'Relevancia', 'Equivalente / redundancia', 'Necesidad de desarrollo', 'Simplificación', 'Clasificación'],
      [[a['id'], a['nombre'], a['familia'], a['etapa'], a['libras'], a['conocimiento'], a['deps'], a['funcion_real'], a['beneficio'], a['utilidad'], a['relevancia'], a['equivalente'], a['desarrollo'], a['simplificacion'], a['clase']] for a in audit])
with open(os.path.join(D3, 'auditoria-nodos.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f); w.writerow(['id', 'nombre', 'familia', 'etapa', 'libras', 'conocimiento', 'dependencias', 'funcion_real', 'beneficio', 'utilidad', 'relevancia', 'equivalente_redundancia', 'desarrollo', 'simplificacion', 'clasificacion'])
    for a in audit: w.writerow([a['id'], a['nombre'], a['familia'], a['etapa'], a['libras'], a['conocimiento'], ';'.join(a['deps']) if isinstance(a['deps'], list) else a['deps'], a['funcion_real'], a['beneficio'], a['utilidad'], a['relevancia'], a['equivalente'], a['desarrollo'], a['simplificacion'], a['clase']])
sheet('Retirados', ['Id', 'Nombre E.4', 'Motivo', 'Alternativa'], [[i, base[i]['name'], m, k] for i, (m, k) in RETIRADOS.items()])
sheet('Costes', ['Id', 'Etapa', 'Nivel', 'Libras', 'Conocimiento', 'Libras E.4', 'Conocimiento E.4', 'Clase'],
      [[n['id'], n['etapa'], n['tier'], n['libras'], n['conocimiento'], base[n['id']]['money'] if not base[n['id']].get('fake') else '', base[n['id']]['knowledge'] if not base[n['id']].get('fake') else '', n['clase']] for n in order])
sheet('Distribución', ['Etapa', 'E.4', 'D.3'], [[e, dist4.get(e, 0), dist.get(e, 0)] for e in ETAPAS] + [['Total', sum(dist4.values()), sum(dist.values())]])
sheet('Grafo', ['Origen', 'Destino', 'Etapa origen', 'Etapa destino'], [[d, n['id'], byid[d]['etapa'], n['etapa']] for n in order for d in n['deps']])
wb.save(os.path.join(D3, 'catalogo-finalista.xlsx'))
print(json.dumps({k: res[k] for k in ('nodos', 'retirados', 'historicos', 'clases', 'distribucion', 'totales', 'totales_e4', 'totales_hist', 'cadena_coste', 'aristas')}, ensure_ascii=False))
