# -*- coding: utf-8 -*-
"""BAL-01D.5 · genera CSV, JSON y XLSX. Uso: BAL01_RAIZ=. python3 docs/bal01d5/herramientas/build_d5.py"""
import csv, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from d5_final import *
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
OUT = os.path.join(RAIZ, 'docs/bal01d5'); CSVD = os.path.join(OUT, '23-csv'); os.makedirs(CSVD, exist_ok=True)
def J_(v): return json.dumps(v, ensure_ascii=False, sort_keys=True)
def wcsv(name, rows):
    cols = list(rows[0].keys())
    with open(os.path.join(CSVD, name), 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.DictWriter(f, fieldnames=cols); w.writeheader()
        for r in rows: w.writerow({k:(J_(v) if isinstance(v,(dict,list)) else v) for k,v in r.items()})
    return rows
# ---- recetas históricas (44) ----
rec = []
for r in RECETAS:
    e = expandir(r['requires'])
    rec.append(dict(id=r['id'], nombre=r['name'], tipo='reconstrucción' if r.get('unique') else 'componente', grupo=r.get('group',''), requiere=r['requires'], expandido=e, excavaciones_limitantes=round(excav_limitante(e),1)))
wcsv('recetas-historicas.csv', rec)
ing = []
for b in ['fossil_fragment','fossil_tooth','fossil_skull','fossil_track','fossil_claw','river_pebble','fossil_amber']:
    ing.append(dict(id=b, nombre=NOM[b], tipo='material básico', rendimiento_medio_por_excavacion=round(RENDIMIENTO.get(b,0),4), excavaciones_por_unidad=round(1/RENDIMIENTO[b],1) if b in RENDIMIENTO else '', usos_en_recetas=sum(1 for r in RECETAS if b in expandir(r['requires']))))
for c in COMPONENTES:
    ing.append(dict(id=c, nombre=NOM[c], tipo='componente fabricado', rendimiento_medio_por_excavacion='', excavaciones_por_unidad=round(excav_limitante(expandir(REC[c]['requires'])),2), usos_en_recetas=sum(1 for r in RECETAS if c in r['requires'])))
wcsv('ingredientes.csv', ing)
# ---- reconstrucciones ----
cat = []
for m in MONTAJES:
    e = exp_receta(m); k = corto(m)
    cat.append(dict(id=m, genero=FICHAS[m]['scientificName'], nombre=NOM[m], grupo=grupo(m), anatomia=ANAT[k], periodo=PERIODO[m], continente_fichas=CONT[k], tamano_m=TAM[k], tamano=tamano(m), dificultad=dificultad(m), rareza=rareza(e),
        receta_I=REC[m]['requires'], expandido_I=e, excavaciones_limitantes_I=round(excav_limitante(e),1), yacimientos_relevantes=yacimientos_relevantes(m), investigaciones=investigaciones(m),
        coherencia=('Receta histórica incluye dientes aunque la especie no los tuvo (vía cresta craneal); se conserva en el nivel I y los niveles II–V no añaden dientes' if k in ('oviraptor','pteranodon','quetzalcoatlus') else '')))
wcsv('reconstrucciones.csv', cat)
# ---- niveles (150) ----
niv = []
for m in MONTAJES:
    res = nivel_requisitos(m); inc = incremental(res); k = corto(m)
    for i, n in enumerate(NIV):
        eacum = expandir(res[n]); einc = expandir(inc[n])
        niv.append(dict(id='%s_%s' % (k, n), reconstruccion=m, nivel=n, nombre_nivel=NOMBRE_NIVEL[n], requisitos_acumulados=res[n], coste_incremental=inc[n], expandido_acumulado=eacum, expandido_incremental=einc,
            excavaciones_acumuladas=round(excav_limitante(eacum),1), excavaciones_incrementales=round(excav_limitante(einc),1), puntos_exposicion=PTS[n], peso=PESO[dificultad(m)], bono_ingreso_pct=round(100*K_PUNTO*PTS[n]*PESO[dificultad(m)],4),
            dependencia=('%s_%s' % (k, NIV[i-1]) if i else 'ninguna (receta histórica)'), investigaciones=investigaciones(m), condicion_mejora='Nivel previo; materiales incrementales; sin cobrar lo ya aportado', compatibilidad='Nivel I = collections[id] histórico' if i == 0 else 'Nuevo'))
assert len(niv) == 150
wcsv('niveles.csv', niv)
# ---- yacimientos y probabilidades ----
yac = []; prob = []
for s in SITIOS:
    y = YAC[s['id']]; base, nuevo = probs_propuestas(s); cst = [c for c in costes_yacimiento() if c['id']==s['id']][0]
    yac.append(dict(id=s['id'], nombre=s['name'], region=s['region'], region_nombre=s['regionName'], continente=s['continent'], identidad=y['ident'], periodos=y['periodos'], predominante=y['pred'], secundario=y['sec'], raros=y['raro'],
        hallazgo_particular=y['part'][1], modalidades='normal; profunda (Excavaciones III); especial (V); orientaciones por investigación', libras=s['money'], conocimiento=s['knowledge'], segundos=s['seconds'], fragmentos=s['fragments'],
        investigacion_requerida=s.get('reqResearch','(base)'), reconstrucciones_relevantes=[corto(x) for x in MONTAJES if corto(x) in y['rel']], licencia=y['licencia'], libras_por_valor=cst['libras_por_valor']))
    for mat, bb in (('tooth','diente'),('track','huella'),('claw','garra')):
        prob.append(dict(yacimiento=s['id'], material=bb, historica=base[mat], propuesta=nuevo[mat], multiplicador_perfil=y['tilt'][['tooth','track','claw'].index(mat)], nota='Reponderación neutra: conserva el valor de escasez del yacimiento'))
    prob.append(dict(yacimiento=s['id'], material='fragmento', historica=s['fragments'], propuesta=s['fragments'], multiplicador_perfil=1, nota='Sin cambio'))
    prob.append(dict(yacimiento=s['id'], material='cráneo', historica=s['skull'], propuesta=s['skull'], multiplicador_perfil=1, nota='Sin cambio; no se garantiza'))
    prob.append(dict(yacimiento=s['id'], material='hallazgo particular', historica=0, propuesta=PART_PROB, multiplicador_perfil='—', nota=y['part'][0]))
wcsv('yacimientos.csv', yac); wcsv('probabilidades.csv', prob)
wcsv('orientaciones.csv', [dict(id=k, **{kk:vv for kk,vv in o.items()}) for k,o in ORIENT.items()])
wcsv('evaluacion-orientaciones.csv', tabla_orientaciones())
wcsv('costes-yacimiento.csv', costes_yacimiento())
# ---- curvas ----
cur = []
for cv in CURVAS:
    t = pool(cv)
    for n in NIV: cur.append(dict(curva=cv, nivel=n, multiplicador=CURVAS[cv][NIV.index(n)], fragmentos=round(t[n].get('fossil_fragment',0)), dientes=round(t[n].get('fossil_tooth',0)), cráneos=round(t[n].get('fossil_skull',0)), huellas=round(t[n].get('fossil_track',0)), garras=round(t[n].get('fossil_claw',0)),
        piedras=round(t[n].get('river_pebble',0)), excavaciones_limitantes=round(excav_limitante(t[n])), excavaciones_totales=round(excav_total(t[n]))))
wcsv('curvas.csv', cur)
tot, nser = resumen_beneficios()
ben = [dict(nivel=n, puntos=PTS[n], bono_total_30_reconstrucciones_pct=round(100*tot[n],2)) for n in NIV]
wcsv('beneficios.csv', ben)
wcsv('series.csv', [dict(serie=s, miembros=[corto(m) for m in serie_miembros(s)], bono_nivel_III_pct=round(100*K_SERIE,2), bono_nivel_V_pct=round(100*K_SERIE,2)) for s in SERIES])
wcsv('hitos-globales.csv', [dict(id=a, nombre=b, condicion=c, prestigio=d, nota=e) for a,b,c,d,e in HITOS_GLOBALES])
wcsv('migracion.csv', [dict(caso=a, origen=b, tratamiento=c, nota=d) for a,b,c,d in MIGRACION])
wcsv('sobrantes.csv', [dict(opcion=a, descripcion=b, estado=c, nota=d) for a,b,c,d in SOBRANTES])
wcsv('pruebas.csv', PRUEBAS)
# ---- JSON ----
cfg = dict(version='BAL-01D.5 configuración propuesta', aviso='Valores propuestos [H]; el nivel I es el histórico; no modifican el motor.', referencias=dict(d5='docs/bal01d5', e5b='b4a238ca377511ab53fc962fd1ab4b47ae77c42f'),
  niveles=dict(nombres=NOMBRE_NIVEL, puntos=PTS, pesos=PESO, curvas=CURVAS, modulacion=MOD_DIF, recomendada='progresiva', cráneos_fijos=sorted(CRANEOS), raros=sorted(RAROS), tope_paleo=TOPE_PALEO, k_punto=K_PUNTO, k_serie=K_SERIE),
  reconstrucciones=cat, hitos_150=niv, yacimientos=yac, probabilidades=prob, orientaciones=ORIENT, evaluacion_orientaciones=tabla_orientaciones(), curvas=cur, beneficios=ben,
  series=[dict(serie=s, miembros=[corto(m) for m in serie_miembros(s)]) for s in SERIES], hitos_globales=[dict(id=a, nombre=b, condicion=c, prestigio=d) for a,b,c,d,e in HITOS_GLOBALES],
  persistencia=dict(clave='state.museum.paleo', campos=['version','levels','contributed','milestones'], nota='collections[id] se conserva como nivel ≥ I'), migracion=[dict(caso=a, tratamiento=c) for a,b,c,d in MIGRACION], pruebas=PRUEBAS, e5b_hitos_tempranos=E5B)
json.dump(cfg, open(os.path.join(OUT, '22-configuracion-d5.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# ---- XLSX ----
wb = Workbook(); wb.remove(wb.active)
def sheet(name, rows):
    ws = wb.create_sheet(name[:31]); cols = list(rows[0].keys()); ws.append(cols)
    for c in ws[1]: c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor='5A4630'); c.alignment = Alignment(wrap_text=True, vertical='top')
    for r in rows: ws.append([J_(r[k]) if isinstance(r[k],(dict,list)) else r[k] for k in cols])
    for i, c in enumerate(cols, 1): ws.column_dimensions[ws.cell(1,i).column_letter].width = min(48, max(12, len(str(c))+4))
    ws.freeze_panes = 'A2'
for n, r in (('Recetas históricas',rec),('Ingredientes',ing),('Reconstrucciones',cat),('150 hitos',niv),('Yacimientos',yac),('Probabilidades',prob),('Orientaciones',tabla_orientaciones()),('Costes yacimiento',costes_yacimiento()),('Curvas',cur),('Beneficios',ben),('Hitos globales',[dict(id=a,nombre=b,condicion=c,prestigio=d) for a,b,c,d,e in HITOS_GLOBALES]),('Migración',[dict(caso=a,origen=b,tratamiento=c,nota=d) for a,b,c,d in MIGRACION]),('Sobrantes',[dict(opcion=a,descripcion=b,estado=c,nota=d) for a,b,c,d in SOBRANTES]),('Pruebas',PRUEBAS)):
    sheet(n, r)
wb.save(os.path.join(OUT, '24-consolidado.xlsx'))
json.dump(dict(reconstrucciones=30, niveles=150, yacimientos=10, recetas=44, pruebas=len(PRUEBAS), csv=sorted(os.listdir(CSVD))), open(os.path.join(OUT,'resumen.json'),'w'), ensure_ascii=False, indent=1)
print('OK', len(niv), len(cat), len(rec), len(PRUEBAS), len(os.listdir(CSVD)))
