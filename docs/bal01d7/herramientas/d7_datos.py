# -*- coding: utf-8 -*-
"""BAL-01D.7 · datos y modelo del Museo. Todo es PROPUESTA salvo lo marcado [C] (leído del motor) o [E] (Codex E.7)."""
import csv, json, os
R = os.environ.get('BAL01_RAIZ', '.')
def leer(p): return list(csv.DictReader(open(os.path.join(R, p), encoding='utf-8-sig')))
REC = leer('docs/bal01d5/23-csv/reconstrucciones.csv')
SER = leer('docs/bal01d5/23-csv/series.csv')
COLS = json.load(open(os.path.join(R, 'docs/bal01d7/datos-motor/colecciones-motor.json'), encoding='utf-8'))
NIV = ['I', 'II', 'III', 'IV', 'V']

# ── 1. Bono de desarrollo de muestras (BDM) ───────────────────────────────────────────────
# Puntos de desarrollo acumulados por nivel: el nivel I es la receta histórica y NO suma (ya lo paga el 12,5 % histórico).
PD = {'I': 0, 'II': 1.0, 'III': 2.5, 'IV': 4.5, 'V': 7.0}
DIF = {'Pequeña': 0.8, 'Mediana': 1.0, 'Grande': 1.2, 'Excepcional': 1.5}
TAMF = {'Pequeño': 0.9, 'Mediano': 1.0, 'Grande': 1.05, 'Gigante': 1.1}
RARF = {'Común': 1.0, 'Poco común': 1.03, 'Rara': 1.06, 'Muy rara': 1.10}
TOPE_BDM = 4.5      # pp, tope propio del bono por muestras
TOPE_SERIES = 0.8   # pp
TOPE_REPLICAS = 1.2
TOPE_SALAS = 0.9
TOPE_MAESTRIA = 1.2
TOPE_RECONOC = 0.8
TOPE_TEMPORAL = 2.0
TOPE_BLOQUE = 10.0  # pp: suma de TODO lo nuevo de D.7 (recomendación E.7: conservar tope del 10 %)
HIST = 12.5         # pp conjuntos fósiles históricos [C] (5 + 5 + 2,5)

def factor(r): return DIF[r['dificultad']] * TAMF[r['tamano']] * RARF[r['rareza']]
SUMA_F = sum(factor(r) for r in REC)
U = round(TOPE_BDM / (PD['V'] * SUMA_F), 5)   # pp por punto de desarrollo ponderado

def bdm(r, niv): return round(U * PD[niv] * factor(r), 4)
MONTAJES = []
for r in REC:
    f = factor(r)
    MONTAJES.append({'id': r['id'], 'nombre': r['nombre'], 'grupo': r['anatomia'], 'tamano': r['tamano'], 'dificultad': r['dificultad'],
                     'rareza': r['rareza'], 'factor': round(f, 4), **{f'bdm_{n}': bdm(r, n) for n in NIV},
                     **{f'inc_{n}': round(bdm(r, n) - (bdm(r, NIV[NIV.index(n) - 1]) if n != 'I' else 0), 4) for n in NIV}})
BDM_V = round(sum(m['bdm_V'] for m in MONTAJES), 4)

# Series (familias anatómicas, de D.5): bono propio, tope TOPE_SERIES. Un solo término por serie, el más alto alcanzado.
NS = len(SER)
SERIE_V = round(min(0.2, TOPE_SERIES / NS), 4)
SERIE_III = round(SERIE_V / 2, 4)
SERIES = []
for s in SER:
    mem = json.loads(s['miembros'])
    SERIES.append({'serie': s['serie'], 'miembros': mem, 'n': len(mem), 'bono_III': SERIE_III, 'bono_V': SERIE_V})

# Réplicas didácticas (duplicados controlados): disponibles desde el nivel III, máx. 2 por montaje, sin cráneos.
UTAM = {'Pequeño': 1, 'Mediano': 2, 'Grande': 3, 'Gigante': 4}
REP_R1, REP_R2 = 0.0215, 0.0125   # pp × factor
REPLICAS = []
for r in REC:
    u = UTAM[r['tamano']]; f = factor(r)
    h1, g1, d1 = 3 + 2 * u, 1 + u // 2, 1 + u // 2
    REPLICAS.append({'id': r['id'], 'r1_huellas': h1, 'r1_garras': g1, 'r1_dientes': d1, 'r1_libras': 150 * u,
                     'r1_bono': round(REP_R1 * f, 4),
                     'r2_huellas': round(h1 * 1.5), 'r2_garras': round(g1 * 1.5), 'r2_dientes': round(d1 * 1.5), 'r2_libras': 220 * u,
                     'r2_bono': round(REP_R2 * f, 4)})
REP_TOT = round(sum(x['r1_bono'] + x['r2_bono'] for x in REPLICAS), 4)
REP_HUE = sum(x['r1_huellas'] + x['r2_huellas'] for x in REPLICAS)
REP_GAR = sum(x['r1_garras'] + x['r2_garras'] for x in REPLICAS)
REP_DIE = sum(x['r1_dientes'] + x['r2_dientes'] for x in REPLICAS)

# Comparación con los modelos de E.7 (valores [E] del harness, partida 29, día 60)
E7 = {'M0': 12.5, 'M1': 8.171, 'M2': 9.882, 'M3': 8.171}
# Medianas de montajes con nivel ≥I/≥III/≥V (régimen regular, E.7) [E]
MED = {60: (16, 14, 6), 90: (20, 18, 11), 180: (26, 25, 24), 540: (30, 30, 30)}
FMED = SUMA_F / len(REC)

def bdm_dia(dia):
    n1, n3, n5 = MED[dia]
    # supuesto [H]: los montajes ≥III pero <V están en III; los ≥I pero <III en I; quien llega a V pasó por III
    c3 = n3 - n5
    pts = n5 * PD['V'] + c3 * PD['III']
    v = U * pts * FMED
    # series: se estima que una serie suma si todos sus miembros están en el nivel (aprox. proporcional) [H]
    s = 0.0
    if n3 >= 28: s += SERIE_III * NS
    if n5 >= 28: s += (SERIE_V - SERIE_III) * NS
    elif n5 >= 12: s += (SERIE_V - SERIE_III) * NS * (n5 / 30) ** 2
    elif n3 >= 20: s += SERIE_III * NS * (n3 / 30) ** 2
    return round(min(v, TOPE_BDM), 3), round(min(s, TOPE_SERIES), 3)
COMPARA = []
for d in MED:
    b, s = bdm_dia(d)
    COMPARA.append({'dia': d, 'montajes_I_III_V': '/'.join(map(str, MED[d])), 'M0_hist': HIST, 'M1': E7['M1'], 'M2': E7['M2'],
                    'D7_nuevo': round(b + s, 3), 'D7_total': round(HIST + b + s, 3)})

# ── 2. Excedentes (huellas/garras) ─────────────────────────────────────────────────────
SALAS = ['Terópodos y carnívoros', 'Herbívoros y acorazados', 'Cielos del Mesozoico', 'Mares del Mesozoico', 'Rastros y pisadas', 'Garras y dentición']
EXCEDENTES = [
 {'id': 'X1', 'uso': 'Réplicas didácticas (R1/R2)', 'huellas': REP_HUE, 'garras': REP_GAR, 'recompensa': f'BDM-réplicas hasta +{TOPE_REPLICAS} pp, ejemplares ilimitados no', 'repetible': 'No (2 por montaje)', 'tipo': 'Duplicado controlado'},
 {'id': 'X2', 'uso': 'Sala temática de rastros (6 salas)', 'huellas': 6 * 8, 'garras': 6 * 3, 'recompensa': f'+0,15 pp por sala, tope {TOPE_SALAS} pp; reconocimiento descriptivo', 'repetible': 'No (única)', 'tipo': 'Exposición temática'},
 {'id': 'X3', 'uso': 'Estudio comparativo entre montajes de una serie', 'huellas': 6, 'garras': 3, 'recompensa': 'Conocimiento 150 K × 0,8^n por estudio (n=estudios previos), mín. 40 K; sin £', 'repetible': 'Sí, con rendimiento decreciente', 'tipo': 'Estudio'},
 {'id': 'X4', 'uso': 'Preparación de muestras de laboratorio', 'huellas': 5, 'garras': 5, 'recompensa': '1 muestra preparada (insumo de X1/X5); tope de 6 en inventario', 'repetible': 'Sí, cooldown 4 h', 'tipo': 'Preparación'},
 {'id': 'X5', 'uso': 'Monografía paleontológica', 'huellas': 10, 'garras': 4, 'recompensa': '+1 prestigio (máx. 5 monografías), 200 K, +£120; requiere 1 muestra preparada', 'repetible': 'Hasta 5', 'tipo': 'Publicación científica'},
 {'id': 'X6', 'uso': 'Exposición especial paleontológica (temporal)', 'huellas': 12, 'garras': 6, 'recompensa': f'+1,2 pp de ingreso durante 12 h (tope temporal {TOPE_TEMPORAL} pp); no se acumulan dos', 'repetible': 'Sí, cooldown 24 h', 'tipo': 'Exposición especializada'},
 {'id': 'X7', 'uso': 'Canje proporcional en la Caravana', 'huellas': 8, 'garras': 4, 'recompensa': '1 coleccionable de «Fósiles menores» de rareza ≤ Poco común (nunca Raro/Muy raro garantizado)', 'repetible': 'Sí, 1 por periodo de Caravana', 'tipo': 'Intercambio proporcionado'},
 {'id': 'X8', 'uso': 'Proyectos curatoriales existentes [C]', 'huellas': 2, 'garras': 0, 'recompensa': '+2 pt de curaduría (1 % c/u) hasta 20 pt: se mantiene sin cambios', 'repetible': 'Hasta el tope 20', 'tipo': 'Vigente'},
]
EXCED_E7 = {'huellas': 394, 'garras': 119}

# ── 3. Colecciones, familias y descubrimiento ───────────────────────────────────────────
FAMILIAS = {
 'Flora viva': ['Herbario del mundo', 'Hojas y frondas del mundo', 'Pteridomanía'],
 'Flora útil': ['Maderas del mundo', 'Semillas extraordinarias', 'Pigmentos del mundo'],
 'Gemas y metales': ['Piedras preciosas', 'Minerales extraordinarios', 'Metales raros'],
 'Cielo y suelo': ['Meteoritos', 'Ámbar y resinas fósiles', 'Rocas y formaciones geológicas'],
 'Mares y rutas': ['Los siete mares', 'Curiosidades de marineros', 'Secretos de Atlántida'],
 'Vida marina': ['Conchas de los océanos', 'Corales del mundo', 'Algas del mundo'],
 'Moneda y honor': ['Numismática', 'Medallas y condecoraciones históricas', 'Armería histórica'],
 'Civilizaciones': ['Objetos de civilizaciones', 'Máscaras y figurillas', 'Siete maravillas antiguas'],
 'Mapas e instrumentos': ['Cartografía antigua', 'Instrumentos de exploración', 'Imágenes daguerrotipadas'],
 'Vida natural': ['Huevos de aves', 'Fósiles menores', 'Arquitecturas animales'],
 'Maravillas': ['Gabinete de maravillas', 'Rarezas y mitos'],
}
K_DESC = [10, 25, 60, 150]   # K por primer descubrimiento según rareza [H]
def n_pieza(c): return c['n']
K_PRIMERA = {c['coleccion']: sum(a * b for a, b in zip(c['rareza'], K_DESC)) for c in COLS}
K_SELLO = {c['coleccion']: round(0.5 * K_PRIMERA[c['coleccion']] / 10) * 10 for c in COLS}
CAB_ID = {'Botánica': 'botanica', 'Geología': 'geologia', 'Oceanografía': 'oceanografia', 'Historia': 'historia', 'Historia natural y exploración': 'exploracion'}
FAM_DE = {col: fam for fam, lst in FAMILIAS.items() for col in lst}
assert set(FAM_DE) == {c['coleccion'] for c in COLS}, set(c['coleccion'] for c in COLS) ^ set(FAM_DE)
K_PRIMERA_TOTAL = sum(K_PRIMERA.values())
MAESTRIA_POR_NIVEL = 0.0125   # pp por nivel de maestría de colección, 3 niveles × 32 colecciones
MAESTRIA_TOT = round(MAESTRIA_POR_NIVEL * 3 * len(COLS), 3)

# ── 4. Artefactos (20, de MEC-06 [C]) ───────────────────────────────────────────────────
# (id, nombre, eje, posesión, exposición, uso, estado de la mecánica)
ART = [
 ('carta_historica', 'Carta histórica', 'Cartografía', 'Registro del documento (K una vez)', '+1 región con «mapa conocido» en la ficha del continente actual [H]', 'Sin uso activo', 'Historico; función nueva (E.9)'),
 ('medallon_viajero', 'Medallón viajero', 'Museo (ya vigente)', 'Sin efecto', '+10 % ingreso del Museo [C]', 'Sin uso activo', 'Vigente [C]; no se toca'),
 ('astrolabio_laton', 'Astrolabio de latón', 'Expediciones', 'Registro', '+3 % K de expediciones al liquidarlas [H]', 'Sin uso activo', 'Nueva (E.9)'),
 ('diario_explorador', 'Diario del explorador', 'Interpretación', 'Registro', '+10 % K en entradas de registro de campo', 'Sin uso activo', 'Nueva (E.9)'),
 ('globo_cartografico', 'Globo cartográfico', 'Cartografía', 'Registro', 'Muestra el progreso por continente en la sala (cosmético funcional)', 'Sin uso activo', 'Cosmético/UI'),
 ('microscopio_compuesto', 'Microscopio compuesto', 'Paleontología', 'Registro', '+5 % K al preparar muestras (X4)', 'Instrumento: preparación de muestras reduce 20 % la espera', 'Nueva (E.9)'),
 ('telescopio_astronomico', 'Telescopio astronómico', 'Investigaciones', 'Registro', '+3 % K de investigaciones del árbol de Ciencias', 'Sin uso activo', 'Nueva (E.9)'),
 ('globo_celeste', 'Globo celeste', 'Expediciones', 'Registro', 'Expedición: duración −10 %, tope −10 % [C]', 'Vigente [C]', 'Vigente; no se toca'),
 ('esfera_armilar', 'Esfera armilar', 'Cartografía', 'Registro', '+5 % K al completar una cartografía de región', 'Sin uso activo', 'Nueva (E.9)'),
 ('planetario_orrery', 'Planetario orrery', 'Exposiciones', 'Registro', 'La «Exposición del mes» dura +4 h de refresco gratis', 'Sin uso activo', 'Nueva (E.9)'),
 ('automata_ave', 'Autómata ave', 'Exposiciones', 'Registro', '+0,10 pp ingreso si hay ≥1 pieza de «Huevos de aves» expuesta', 'Sin uso activo', 'Nueva (E.9)'),
 ('automata_escribiente', 'Autómata escribiente', 'Interpretación', 'Registro', '+1 ficha de registro validable por semana (MEC-07)', 'Sin uso activo', 'Nueva (E.9)'),
 ('estereoscopio_espejos', 'Estereoscopio de espejos', 'Fotografía', 'Registro', 'Fotografía: probabilidad +15 % [C]', 'Vigente [C]', 'Vigente; no se toca'),
 ('camara_daguerrotipos', 'Cámara de daguerrotipos', 'Interpretación', 'Registro', 'Los daguerrotipos de la colección «Imágenes daguerrotipadas» valen +25 % K al descubrirse', 'Sin uso activo', 'Nueva (E.9)'),
 ('linterna_magica', 'Linterna mágica', 'Exposiciones', 'Registro', 'Ofrece la Exposición especial X6 con +1 h de ventana', 'Sin uso activo', 'Nueva (E.9)'),
 ('camara_oscura', 'Cámara oscura', 'Interpretación', 'Registro', '+3 pp probabilidad de validación de un récord (MEC-07)', 'Sin uso activo', 'Nueva (E.9)'),
 ('maquina_electrostatica', 'Máquina electrostática', 'Paleontología', 'Registro', '−10 % £ de réplicas (X1)', 'Sin uso activo', 'Nueva (E.9)'),
 ('pila_volta', 'Pila de Volta', 'Investigaciones', 'Registro', '+3 % K de investigaciones de Física', 'Sin uso activo', 'Nueva (E.9)'),
 ('galvanometro', 'Galvanómetro', 'Interpretación', 'Registro', '+3 pp de validación (instrumento) en registros de MEC-07', 'Sin uso activo', 'Nueva (E.9)'),
 ('induccion_farad', 'Bobina de inducción', 'Expediciones', 'Registro', '−4 % duración de expediciones prolongadas (dentro del tope D.6 de 30 %)', 'Sin uso activo', 'Nueva (E.9)'),
]
ARTE_TOPE = 'Total de beneficios de exposición de artefactos por eje: ≤ 15 %; ningún artefacto es requisito de progreso continental'

# ── 5. Relictos, legendarios, indicios: reconocimiento del Museo (sin tocar su aparición) ───
RECONOCE = [
 ('Sala de supervivientes', 'Relictos expuestos 5 / 10 / 15 / 20 (de 20)', '+0,10 pp ingreso por escalón (máx. +0,40); registro descriptivo', 'Museo + MUSEUM_RELICTS [C]'),
 ('Libro de indicios', 'Indicios registrados 5 / 10 / 20 (según registro vigente)', '+50 / 100 / 200 K una vez; no cambia el hallazgo', 'MEC-07/relictos [C]'),
 ('Vitrina de excepcionales', 'Primer legendario, 3, 5 y 10 legendarios distintos', '+0,10 pp por escalón (máx. +0,40) y reconocimiento visual', 'legendaryFound [C]'),
]
PREST_RECONOCE = 0   # D.7 no añade prestigio por relictos (E.7: prestigio podría desplazar visitas)

# ── 6. Progresión del Museo por etapa ────────────────────────────────────────────────────
ETAPAS = [
 ('E1 · Islas Británicas', 'Nivel 1 «Galería de fauna» (3 animales / 4 gabinete)', 'Primeras piezas de campo; exposición de 4 coleccionables; primer hito de colección «Conjunto inicial» (3 piezas)', 'Descubrimientos y Libro de colecciones; ninguna paleontología aún', 'Corto: 1.ª pieza expuesta y 1.ª colección con 3 piezas'),
 ('E2 · Europa', 'Nivel 2 «Sala de historia natural» (£300)', 'Gabinete de 8; primera Caravana; excavaciones europeas; primeras reconstrucciones (nivel I)', 'Reconstrucciones I; Sala temática 1; maestría de colección I', 'Corto-medio: 5 reconstrucciones, primer conjunto fósil histórico'),
 ('E3 · Asia', 'Nivel 3 «Gran galería» (£900)', 'Gabinete de 12; modalidad prolongada; réplicas didácticas (nivel III); estudios comparativos', 'Réplicas R1; X3/X4; Exposición del mes', 'Medio: 10 montajes ≥III, primeras réplicas'),
 ('E4 · África', 'Nivel 3 completo (12/12)', 'Muestras II–III de las series; Monografía 1; relictos africanos', 'Series III; Monografía; Libro de indicios', 'Medio: serie completa en III'),
 ('E5 · Norteamérica', 'Nivel 4 beta «Pabellón» (£50.000, rango 11)', 'Gabinete de 16; muestras IV; Exposición especial X6; estudios con reconocimiento', 'Niveles IV; X6; maestría II', 'Medio-largo: primeras muestras IV'),
 ('E6 · Sudamérica y avanzado', 'Nivel 5 beta «Gabinete de maravillas» (£500.000, rango 14)', 'Gabinete de 20; muestras V; réplicas R2; Gran galería magistral', 'V, G07, Sala completa; maestría III', 'Largo: 30 montajes en V (≈día 336–420 [E]) y gabinetes descubiertos'),
]
CONSERVACION_OPCIONAL = 'Exposición del mes (decisión semanal gratuita, sin penalización): elegir 1 colección expuesta para ×1,25 de su bono temático; cambiarla cuesta 0.'

def a_json():
    return {'version': 'D7-1', 'etiqueta': 'PROPUESTA', 'principios': ['Se conservan los +12,5 pp históricos de conjuntos fósiles', 'Todo lo nuevo suma aparte con tope de bloque 10 pp', 'No se cobra dos veces el mismo avance'],
            'topes_pp': {'historico': HIST, 'bdm': TOPE_BDM, 'series': TOPE_SERIES, 'replicas': TOPE_REPLICAS, 'salas': TOPE_SALAS, 'maestria': TOPE_MAESTRIA, 'reconocimiento': TOPE_RECONOC, 'temporal': TOPE_TEMPORAL, 'bloque_d7': TOPE_BLOQUE},
            'puntos_desarrollo': PD, 'unidad_pp': U, 'factores': {'dificultad': DIF, 'tamano': TAMF, 'rareza': RARF},
            'montajes': MONTAJES, 'series': SERIES, 'replicas': REPLICAS, 'excedentes': EXCEDENTES, 'salas': SALAS,
            'colecciones': [{'coleccion': c['coleccion'], 'gabinete': c['gabinete'], 'familia': FAM_DE[c['coleccion']], 'piezas': c['n'], 'rareza': c['rareza'],
                             'k_primera_total': K_PRIMERA[c['coleccion']], 'k_sello': K_SELLO[c['coleccion']]} for c in COLS],
            'k_descubrimiento_por_rareza': K_DESC, 'familias': FAMILIAS, 'artefactos': [dict(zip(['id', 'nombre', 'eje', 'posesion', 'exposicion', 'uso', 'estado'], a)) for a in ART],
            'reconocimiento': [dict(zip(['nombre', 'condicion', 'beneficio', 'base'], r)) for r in RECONOCE], 'etapas': [dict(zip(['etapa', 'museo', 'actividades', 'sistemas', 'metas'], e)) for e in ETAPAS],
            'comparacion_e7': COMPARA}
