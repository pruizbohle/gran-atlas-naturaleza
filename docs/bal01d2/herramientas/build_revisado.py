
# -*- coding: utf-8 -*-
"""BAL-01D.2 · catálogo revisado de investigaciones (solo documentación; no toca el motor).
Entrada: catálogo BAL-01D (CSV) + inventario de Codex. Salida: CSV revisado, tablas Markdown y JSON de resumen."""
import csv, json, os, re, collections
RAIZ = os.environ.get('BAL01_RAIZ', '.')
CAT = os.path.join(RAIZ, 'docs/bal01d/catalogo-investigaciones.csv')
INV = os.environ.get('BAL01B_INVENTARIO', os.path.join(RAIZ, 'docs/bal01b/inventario-motor.json'))
OUT = os.path.join(RAIZ, 'docs/bal01d2')
T = json.load(open(INV, encoding='utf8'))['tables']
orig = {n['id']: n for n in T['research']}
cat = list(csv.DictReader(open(CAT, encoding='utf-8-sig')))
by = {r['id']: r for r in cat}
ORDEN = ['Islas Británicas', 'Europa', 'Asia', 'África', 'Norteamérica', 'Sudamérica', 'Oceanía', 'Polos', 'Océanos', 'Océanos profundos', 'Fosas abisales']
# nodos de acreditación continental (cadena) y etapa en la que se COMPRAN (preparación del continente siguiente)
CADENA = {'asia_1': ('Asia', 'Europa'), 'africa_1': ('África', 'Asia'), 'nuevo_mundo_1': ('Nuevo Mundo', 'África'),
          'norteamerica_1': ('Norteamérica', 'África'), 'sudamerica_1': ('Sudamérica', 'Norteamérica'),
          'oceania_1': ('Oceanía', 'Sudamérica'), 'polos_1': ('Polos', 'Oceanía'),
          'mares_superficiales_1': ('Océanos', 'Polos'), 'exploracion_profunda_1': ('Océanos profundos', 'Océanos'),
          'exploracion_abisal_1': ('Fosas abisales', 'Océanos profundos')}
ACRED = {'asia_1', 'africa_1', 'nuevo_mundo_1', 'norteamerica_1', 'sudamerica_1', 'oceania_1', 'polos_1',
         'mares_superficiales_1', 'exploracion_profunda_1', 'exploracion_abisal_1'}
VISITA = {'Asia': 'Asia', 'África': 'África', 'Norteamérica': 'Norteamérica', 'Sudamérica': 'Sudamérica', 'Oceanía': 'Oceanía',
          'Polos': 'Polos', 'Océanos': 'Océanos', 'Océanos profundos': 'Océanos profundos', 'Fosas abisales': 'Fosas abisales'}

# clasificación de los 47 nodos nuevos: (clase, correspondencia con el motor, revisión, motivo)
# clase: P puerta de mecánica existente · Q mejora cuantitativa sobre mecánica existente · N función nueva (exige motor)
NUEVOS = {
 'n_auxiliar_0': ('N', 'Hoy `novato` es repetible hasta 10; no hay tope por etapa', 'Mantener', 'Tope por etapa es función nueva'),
 'n_auxiliar_1': ('N', 'Idem', 'Mantener', ''), 'n_auxiliar_2': ('N', 'Idem', 'Mantener', ''), 'n_auxiliar_3': ('N', 'Idem', 'Mantener', ''),
 'n_cart_as': ('N', 'No existe fuente dirigida; hoy tirada de botín compartida', 'Mantener', 'Modificador de la fuente dirigida'),
 'n_cart_af': ('N', 'Idem', 'Mantener', ''), 'n_cart_sa': ('N', 'Hoy tirada separada del 50 % (`prepareCartography3400`)', 'Mantener', 'Modifica una fuente ya independiente'),
 'n_cart_oc': ('N', 'Idem', 'Mantener', ''), 'n_cart_po': ('N', 'Idem', 'Mantener', ''), 'n_cart_ma': ('N', 'Mapamundi se ensambla en Taller con seis mapas', 'Redefinir', 'Debe ser una fuente de los dos últimos mapas, no del Mapamundi'),
 'n_cart_pr': ('N', 'El Equipo de sondeo tiene receta propia', 'Redefinir', 'Fuente de ingredientes; sin cambiar la receta'),
 'n_comercio_1': ('P', '`workshop_trade` ya exige prestigio 10; el comercio lo habilita `astillero`', 'Candidato a retirar', 'Doble puerta sin función propia'),
 'n_caravana_1': ('P', 'Niveles de Caravana 2–5 por prestigio 2–20 y rango', 'Redefinir', 'Equivale a mover los umbrales de los niveles 3–5 de Caravana'),
 'n_caravana_2': ('P', 'Lotes ×5 ya existen en el nivel 3 (prestigio 5)', 'Candidato a retirar', 'Duplica el nivel 3 de Caravana'),
 'n_conserv_1': ('N', 'El tratamiento de duplicados no está verificado (H-B06)', 'Redefinir', 'Depende de H-B06'),
 'n_conserv_2': ('P', '`collectibleExchange` ya sube con el nivel de Caravana (comunes, regionales, raras, especializados)', 'Candidato a retirar', 'Duplica el intercambio por nivel'),
 'n_colec_1': ('P', 'Intercambio de coleccionables raros ya existe en Caravana 4', 'Candidato a retirar', 'Duplica el intercambio por nivel'),
 'n_equip_1': ('N', 'Las cuatro prendas de Torso son marcadores sin receta ni efecto', 'Mantener', ''),
 'n_equip_2': ('N', 'Idem', 'Mantener', ''), 'n_equip_3': ('N', 'Idem', 'Mantener', ''), 'n_equip_4': ('N', 'Idem', 'Mantener', ''),
 'n_taller_1': ('P', 'El Taller no tiene puerta de investigación hoy (`unlock` nulo)', 'Redefinir', 'Decidir entre puerta de investigación o umbral de nivel'),
 'n_museo_1': ('P', 'El Museo no tiene puerta de investigación hoy', 'Redefinir', 'Idem'),
 'n_museo_2': ('P', 'Conjuntos fósiles y exhibición ya existen', 'Redefinir', 'Verificar qué añade'),
 'n_museo_3': ('Q', 'Existen bonificaciones de Museo y colecciones (MEC-05, MEC-08)', 'Redefinir', 'Comprobar duplicidad de bonificaciones'),
 'n_censo_as': ('N', 'El cupo por especie y hora es una constante (100)', 'Mantener', 'Cupo por etapa es función nueva; puede percibirse como recorte'),
 'n_censo_af': ('N', 'Idem', 'Mantener', ''), 'n_censo_na': ('N', 'Idem', 'Mantener', ''),
 'n_nav_af': ('N', 'La receta del Cuadrante no exige investigación', 'Mantener', 'Añade un requisito de investigación a la receta'),
 'n_prosp_1': ('P', 'Tipo `regional` de prospección: nivel 1 de instalación', 'Redefinir', 'Nodo o umbral de nivel (decisión)'),
 'n_prosp_2': ('P', 'Tipo `geologica`: nivel 2 de instalación', 'Redefinir', 'Idem'),
 'n_prosp_3': ('P', 'Tipo `especializada`: nivel 4 de instalación', 'Redefinir', 'Idem'),
 'n_yac_na': ('P', 'Los yacimientos ya exigen la acreditación del continente (`reqResearch`)', 'Candidato a retirar', 'Duplica la puerta existente; la especialidad es un parámetro del yacimiento'),
 'n_yac_sa': ('P', 'Idem', 'Candidato a retirar', ''), 'n_yac_oc': ('P', 'Idem', 'Candidato a retirar', ''),
 'n_montaje_na': ('N', 'Los 30 montajes se pueden fabricar por receta', 'Redefinir', 'Nivel de dificultad por montaje: función nueva'),
 'n_etno_sa': ('N', 'Los tres indicios de relicto ya revelan hexágono, bioma y horario', 'Retirar', 'Contradice el diseño de relictos vigente'),
 'n_exp_oc': ('N', 'Modalidades de expedición dependen del nivel de Astillero', 'Redefinir', 'Ver modalidades temporizadas'),
 'n_polo_equip': ('N', 'El Abrigo polar es objeto clave con receta propia', 'Redefinir', 'No sustituir ni mejorar el objeto clave'),
 'n_sociedad_po': ('P', '`grant:patrocinio` se desbloquea con el rango 14', 'Candidato a retirar', 'Duplica un desbloqueo de rango'),
 'n_ictio_ma': ('N', 'Pesos de encuentro marinos son datos de región', 'Mantener', 'Modificador de pesos'),
 'n_ocean_1': ('P', 'Los mares superficiales ya se abren con `mares_superficiales_1`', 'Redefinir', 'Sin nuevas fichas de peces (no se amplía catálogo)'),
 'n_ocean_2': ('N', 'Condiciones marinas visibles no existen', 'Mantener', 'Modificador'),
 'n_ocean_3': ('P', '`exploracion_profunda_1` más Equipo de sondeo ya abren el sondeo profundo', 'Candidato a retirar', 'Duplica la puerta existente'),
 'n_ocean_4': ('P', 'Red de columna y draga ya los habilita el Equipo de sondeo', 'Candidato a retirar', 'Duplica el objeto clave'),
 'n_ocean_5': ('P', '`exploracion_abisal_1` ya separa planicie abisal y sectores hadales', 'Candidato a retirar', 'Duplica la puerta existente'),
 'n_registro': ('N', 'No existe un hito de cierre', 'Redefinir', 'Hito de rango o logro, no investigación'),
}
assert set(NUEVOS) == {r['id'] for r in cat if r['id'].startswith('n_')}, set(NUEVOS) ^ {r['id'] for r in cat if r['id'].startswith('n_')}

def deps(r):
    s = r['dependencias'].strip()
    return [x.strip() for x in re.split(r'[,;+]| y ', s) if x.strip() in by]
def odeps(n):
    out = []
    if n.get('req'): out.append(n['req'])
    out += n.get('reqAll', []) or []
    return list(dict.fromkeys(out))

NUEVO_ESCALAS = {'conservadora': 0.45, 'intermedia': 0.70, 'avanzada': 1.00}
ETAPAS_TEMPRANAS = {'Islas Británicas', 'Europa', 'Asia'}  # conservan el coste de BAL-01D en las tres escalas
def r5(x): return int(round(x / 5.0) * 5)

rows = []
for r in cat:
    i = r['id']; nuevo = i.startswith('n_')
    cont = r['continente']
    etapa = CADENA[i][1] if i in CADENA else cont
    d_new = deps(r)
    if nuevo:
        clase, corr, rev, mot = NUEVOS[i]
    else:
        clase = 'C' if r['estado'].startswith('Histórica conservada') else 'R'
        corr = 'Función ya implementada en el motor'
        rev, mot = 'Mantener', ''
        if i in ACRED: corr = 'Acreditación continental (consume el mapa); no es visita'
    # dependencias revisadas: en reubicados se sustituye la acreditación añadida por requisito de primera visita
    d_rev = list(d_new)
    visita = '—'
    if not nuevo and i in orig:
        o = set(odeps(orig[i]))
        extra = [d for d in d_new if d in ACRED and d not in o]
        if extra and i not in ACRED:
            d_rev = [d for d in d_new if d not in extra]
            visita = cont
    if nuevo and i not in ACRED:
        extra = [d for d in d_new if d in ACRED]
        if cont in VISITA and not i.startswith('n_cart_') and i != 'n_nav_af':
            d_rev = [d for d in d_new if d not in ACRED]
            visita = VISITA[cont]
        elif i.startswith('n_cart_') or i == 'n_nav_af':
            d_rev = list(d_new); visita = cont if cont in VISITA else '—'
    if i in CADENA:
        visita = CADENA[i][1] if CADENA[i][1] in VISITA else '—'
        d_rev = list(d_new)
    m = int(float(r['coste_libras'] or 0)); k = int(float(r['coste_conocimiento'] or 0))
    esc = {}
    for nom, f in NUEVO_ESCALAS.items():
        if nuevo and etapa not in ETAPAS_TEMPRANAS and f != 1.0:
            esc[nom] = (r5(m * f), r5(k * f))
        else:
            esc[nom] = (m, k)
    rows.append(dict(id=i, nombre=r['nombre'], familia=r['familia'], continente_bal01d=cont, etapa_compra=etapa,
                     visita_requerida=visita, clase=clase, correspondencia_motor=corr, revision=rev, motivo=mot,
                     dependencias_bal01d='; '.join(d_new), dependencias_revisadas='; '.join(d_rev),
                     libras_conservadora=esc['conservadora'][0], conocimiento_conservadora=esc['conservadora'][1],
                     libras_intermedia=esc['intermedia'][0], conocimiento_intermedia=esc['intermedia'][1],
                     libras_avanzada=esc['avanzada'][0], conocimiento_avanzada=esc['avanzada'][1],
                     efecto_propuesto=r['efecto_propuesto'], tipo_efecto=r['tipo_de_efecto'], magnitud=r['magnitud_propuesta'], limite=r['limite']))

# ---- comprobaciones ----
idx = {x['id']: x for x in rows}
def deps_rev(i): return [d for d in idx[i]['dependencias_revisadas'].split('; ') if d]
# ciclos
state = {}
def dfs(n):
    if state.get(n) == 1: raise SystemExit('ciclo en ' + n)
    if state.get(n) == 2: return
    state[n] = 1
    for d in deps_rev(n): dfs(d)
    state[n] = 2
for i in idx: dfs(i)
# orden de etapas: ningún nodo depende de otro cuya etapa de compra sea posterior
pos = {c: n for n, c in enumerate(ORDEN)}
viol = [(i, d) for i in idx for d in deps_rev(i) if pos[idx[d]['etapa_compra']] > pos[idx[i]['etapa_compra']]]
assert not viol, viol
# la acreditación no puede exigir la visita del continente que acredita
for i, (cont, etapa) in CADENA.items():
    assert idx[i]['visita_requerida'] in ('—', etapa)

# ---- salidas ----
campos = list(rows[0].keys())
with open(os.path.join(OUT, 'catalogo-investigaciones-revisado.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.DictWriter(f, fieldnames=campos); w.writeheader(); w.writerows(rows)
resumen = {}
resumen['total'] = len(rows)
resumen['revision'] = collections.Counter(x['revision'] for x in rows)
resumen['clase'] = collections.Counter(x['clase'] for x in rows)
resumen['por_etapa_compra'] = collections.OrderedDict((c, sum(1 for x in rows if x['etapa_compra'] == c)) for c in ORDEN)
resumen['por_etapa_bal01d'] = collections.OrderedDict((c, sum(1 for x in rows if x['continente_bal01d'] == c)) for c in ORDEN)
def tot(esc, filt=lambda x: True):
    return (sum(x['libras_' + esc] for x in rows if filt(x)), sum(x['conocimiento_' + esc] for x in rows if filt(x)))
resumen['totales'] = {e: tot(e) for e in NUEVO_ESCALAS}
hist = [x for x in rows if not x['id'].startswith('n_')]
resumen['totales_historicos'] = (sum(x['libras_avanzada'] for x in hist), sum(x['conocimiento_avanzada'] for x in hist))
ret = lambda x: x['revision'] in ('Retirar', 'Candidato a retirar')
resumen['sin_candidatos_a_retirar'] = {e: tot(e, lambda x: not ret(x)) for e in NUEVO_ESCALAS}
resumen['nodos_sin_candidatos'] = sum(1 for x in rows if not ret(x))
resumen['por_etapa_coste'] = {e: collections.OrderedDict((c, (sum(1 for x in rows if x['etapa_compra'] == c), sum(x['libras_' + e] for x in rows if x['etapa_compra'] == c), sum(x['conocimiento_' + e] for x in rows if x['etapa_compra'] == c))) for c in ORDEN) for e in NUEVO_ESCALAS}
resumen['retirar'] = [x['id'] for x in rows if ret(x)]
resumen['redefinir'] = [x['id'] for x in rows if x['revision'] == 'Redefinir']
json.dump(resumen, open(os.path.join(OUT, 'resumen-catalogo-revisado.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1, default=list)
print(json.dumps({k: v for k, v in resumen.items() if k not in ('por_etapa_coste',)}, ensure_ascii=False, default=list, indent=0)[:3500])
