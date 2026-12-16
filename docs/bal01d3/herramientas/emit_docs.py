# -*- coding: utf-8 -*-
import csv, json, os, sys, collections
sys.path.insert(0, os.path.dirname(__file__))
from d3_nodos import *
RAIZ = os.environ.get('BAL01_RAIZ', '.'); D3 = os.path.join(RAIZ, 'docs/bal01d3')
J = json.load(open(os.path.join(D3, 'catalogo-finalista.json'), encoding='utf8')); R = json.load(open(os.path.join(D3, 'resumen.json'), encoding='utf8'))
N_ = J['nodos']; byid = {n['id']: n for n in N_}
AUD = list(csv.DictReader(open(os.path.join(D3, 'auditoria-nodos.csv'), encoding='utf-8-sig')))
E4I = {r['id']: r for r in E4}
fm = lambda n: f'{int(n):,}'.replace(',', '.')
def T(head, rows):
    s = '| ' + ' | '.join(head) + ' |\n|' + '|'.join(['---'] * len(head)) + '|\n'
    for r in rows: s += '| ' + ' | '.join(str(x).replace('|', '/').replace('\n', ' ') for x in r) + ' |\n'
    return s + '\n'
def W(name, txt): open(os.path.join(D3, name), 'w', encoding='utf8').write(txt)
ETQ = 'Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**\n\n'
cls = collections.Counter(n['clase'] for n in N_)
ret = list(RETIRADOS.items())
sust_ids = [i for i in SUST]; nuevos_ids = [i for i in NUEVOS]
ids_e4 = [r['id'] for r in E4 if not r.get('fake')]
# ---------------- 01 informe ejecutivo ----------------
tot = R['totales']; te4 = R['totales_e4']
W('01-informe-ejecutivo.md', f'''# 01 · Informe ejecutivo (BAL-01D.3)

Rediseño de las investigaciones: de investigaciones informativas a investigaciones funcionales. Punto de partida: `ee8f43491fd90f9e4af20718cc08a853a48bd9c3` (mi rama) y `920aef03201a83879aacce1fcf57e78ea186787c` (E.4 de Codex, `bal-01e/experimentacion`, leído sin modificar). No se tocó el motor, la interfaz, la rama de Codex ni probabilidades efectivas.

{ETQ}## 1. Resultado

| Concepto | E.4 | BAL-01D.3 |
|---|---|---|
| Investigaciones | 94 (57 históricas, 37 añadidas) | **{R['nodos']}** (57 históricas + 37 nuevas o sustituidas); rango aprobado 90–100 |
| Consultas informativas | 26 | **0**: 11 retiradas y 15 sustituidas por efectos funcionales |
| Nodos funcionales nuevos | — | 11 |
| Coste del catálogo (£ / conocimiento) | {fm(te4[0])} / {fm(te4[1])} | **{fm(tot[0])} / {fm(tot[1])}** (−{round(100*(1-tot[0]/te4[0]))} % en libras) |
| Coste solo de los 57 históricos | £53.455 / 42.845 | sin cambios (derechos adquiridos) |
| Ciclos y dependencias hacia etapas posteriores | — | 0 y 0 [A] (validado en `build_d3.py`) |
| Nodos obligatorios que no son históricos | — | 0: la cadena de acceso continental (14 nodos) es histórica |

## 2. Qué se hizo

1. **Auditoría de las 94** ([02](02-auditoria-94.md)): función real, beneficio, utilidad, etapa, coste, dependencias, relevancia, equivalencia, desarrollo y simplificación.
2. **Consultas** ([03](03-revision-26-consultas.md)): las 26 eran listas, comparaciones o filtros sobre datos que el jugador ya posee. Se retiran 11 ([04](04-investigaciones-retiradas.md)); su valor útil pasa a funciones gratuitas de interfaz. Las otras 15 se convierten en efectos con parámetros verificables ([05](05-investigaciones-sustituidas.md)).
3. **Nodos funcionales nuevos** ({len(nuevos_ids)}; [06](06-investigaciones-funcionales-nuevas.md)): para dar a cada etapa objetivos propios y no repetir pequeños porcentajes.
4. **Especialización zoológica** ([02 §3](02-auditoria-94.md)): no hay una especialidad general que haga innecesarias a las demás; se reubican tres nodos por la distribución real de especies no comunes.
5. **Paleontología**: el hallazgo fósil de viaje antes de Norteamérica baja un 75–80 % y existe una reserva de campo que conserva los fragmentos; ninguna investigación abre Excavaciones antes ([14](14-especificaciones-equipamiento.md), [15](15-compatibilidad.md)).
6. **Equipamiento**: las cuatro prendas de Torso se conservan y se desbloquean por receta (n_equip_1…4) con efectos y exclusiones precisos ([14](14-especificaciones-equipamiento.md)).
7. **Automatización**: se conservan los seis intervalos y se muestra que el cupo de 100 por especie y hora puede ser el verdadero límite ([08 §3](08-matriz-efectos.md)).
8. **Entrega estructurada**: [CSV](catalogo-finalista.csv), [JSON](catalogo-finalista.json) y [Excel](catalogo-finalista.xlsx) con parámetros, eventos, predicados e indicadores ([21](21-instrucciones-integracion-codex.md)).

## 3. Decisiones aprobadas que se respetan

| Decisión aprobada | Cómo se respeta |
|---|---|
| 90–100 investigaciones útiles | {R['nodos']} nodos; ninguna es solo informativa |
| Modelo híbrido y primera visita efectiva | Cada nodo declara «etapa de compra» = visita requerida |
| Costes individuales según utilidad y etapa | Cuatro niveles de utilidad; factor de etapa moderado ([09](09-matriz-costes.md)) |
| Asia 7–10, África 21–30, Norteamérica 40–60 | Ningún nodo nuevo es requisito de acceso, y su coste es modesto; no deberían desplazar estos días (a medir: H-D3-01) |
| Excavaciones desde Norteamérica | Ninguna investigación abre Excavaciones antes |
| Fósiles reducidos antes de Norteamérica | `paleontologia_1` baja a 6 % y 0,5 % |

## 4. Limitaciones

- La evidencia de E.4 sobre Asia procede de **siete partidas regulares** (visitas los días 7–9); África y América proceden de **una partida extendida** y quedan sin muestra [E].
- Las prestaciones de varios efectos nuevos dependen de parámetros del motor que no se leyeron aquí (`n_museo_1`, `n_conducta_1`, `n_series_1`): se marcan «VERIFICAR».
- Los costes son propuestas; los evalúa Codex en BAL-01E.5.

Se detiene BAL-01D.3 al entregar; decisiones en [20](20-decisiones-pendientes.md).
''')
# ---------------- 02 auditoría ----------------
cl94 = collections.Counter(a['clasificacion'] for a in AUD if a['id'] in ids_e4)
rows = [(a['id'], a['nombre'], a['etapa'], f"£{fm(a['libras'])} / {fm(a['conocimiento'])}", a['utilidad'], a['relevancia'], a['clasificacion'], a['funcion_real'][:90], a['equivalente_redundancia'][:70], a['desarrollo']) for a in AUD if a['id'] in ids_e4]
W('02-auditoria-94.md', f'''# 02 · Auditoría de las 94 investigaciones

{ETQ}Fuente: `docs/bal01e4/matriz.csv` y `arbol.json` (E.4). Datos completos: [auditoria-nodos.csv](auditoria-nodos.csv) (incluye también los 11 nodos nuevos de D.3).

## 1. Resultado por clasificación

{T(['Clasificación', 'Nodos'], [(k, cl94[k]) for k in ('Mantener', 'Ajustar efecto', 'Ajustar coste', 'Reubicar', 'Sustituir', 'Retirar')])}Total {sum(cl94.values())} = 94. Utilidad 1 a 5: 5 = decisiva o permiso de continente; 1 = informativa sin efecto.

## 2. Auditoría nodo por nodo

{T(['Id', 'Nombre', 'Etapa', 'Coste', 'Util.', 'Relev.', 'Clase', 'Función real', 'Equivalente / redundancia', 'Desarrollo'], rows)}
## 3. Especialización zoológica (Bloque C)

Cálculo propio sobre el catálogo real de 1.000 especies [C]. Las especialidades cambian el **peso** de las especies no comunes, nunca la presencia; las 384 comunes no se ven afectadas (`researchRarityWeight`).

{T(['Grupo', 'Especies no comunes (616)', 'Nodos', 'Observación'], [
 ('Mamíferos', 301, 'masto_1, masto_2', 'La más potente: casi la mitad de las no comunes; 92 aparecen primero en África'),
 ('Aves', 174, 'ornito_1, ornito_2', '35 en Sudamérica y 37 en África'),
 ('Reptiles y anfibios', 78, 'herpeto_1, herpeto_2', '7 en Asia pero 26 en África: `herpeto_1` pasa a África'),
 ('Peces', 51, 'ictio_1, ictio_2', 'Solo 21 en continentes terrestres; 29 en Océanos: `ictio_1` pasa a Oceanía e `ictio_2` a Océanos'),
 ('Otros', 12, '—', 'Fuera de los cuatro grupos')])}
- **Etología** (sexo y variantes) es transversal pero solo afecta a **59 especies dimórficas** (6 %) y a un requisito de la etapa IV: no sustituye a ninguna especialidad [C].
- **No hay una especialidad general** que reúna a las cuatro; por tanto ninguna hace innecesarias las demás.
- **Mejoras propuestas sin crear estrategias obligatorias:** no se añade ninguna mejora específica por grupo; solo se reubican tres nodos y se añade `n_conducta_1` (alimentación, vinculada a etología). No se crean nuevas categorías ni se modifican distribuciones.
- Las especialidades son **opcionales**: ninguna es requisito de acceso a un continente.

## 4. Hallazgos principales

1. **Consultas (26)**: ninguna aporta un beneficio, y se pagaban con libras y conocimiento. Ver [03](03-revision-26-consultas.md).
2. **Solapamientos con instalaciones** (`flota_1`, `excavaciones_1`, `relictos_1`, `casco_1`): se conservan por derecho adquirido y se documentan en [12](12-matriz-redundancias.md).
3. **`paleontologia_1`** concede 24 % de fragmento fósil y 2,5 % de diente por viaje desde Europa, contra la decisión aprobada de reducir considerablemente esos hallazgos.
4. **Efectos pequeños y caros**: las cinco `n_cart_*` dan +2 puntos porcentuales por £260–£1.890; se abaratan al nivel T1.
''')
# ---------------- 03 consultas ----------------
cons = [r for r in E4 if r['estado'].startswith('consulta')]
rows = []
for r in cons:
    i = r['id']
    if i in RETIRADOS: rows.append((i, r['name'], r['effect'][:60], 'Retirar', RETIRADOS[i][0][:90], RETIRADOS[i][1][:70]))
    else: rows.append((i, r['name'], r['effect'][:60], 'Sustituir', f"→ {SUST[i]['nombre']} ({SUST[i]['etapa']})", SUST[i]['efecto'][:90]))
W('03-revision-26-consultas.md', f'''# 03 · Revisión de las 26 consultas

{ETQ}Las consultas son los 26 nodos de E.4 con estado «consulta experimental sin interfaz». Codex las probó solo en estados preparados y no demostraron utilidad en partidas ordinarias (`consultas.json`: 10 de ellas devolvieron 0 filas).

## 1. Criterio

Una consulta no es una investigación si: muestra una lista ya disponible, consulta datos básicos, compara información que debería ser gratuita, muestra especies compatibles sin otro efecto, muestra una receta conocida, informa de existencias, muestra porcentajes o abre una pantalla estadística. Si la herramienta es útil, pasa a ser una **función gratuita de interfaz** (se anota en [04](04-investigaciones-retiradas.md); la interfaz no se modifica aquí).

## 2. Resultado

{T(['Id', 'Nombre', 'Función E.4', 'Decisión', 'Motivo o nuevo nodo', 'Efecto nuevo / alternativa'], rows)}
Retiradas: {len(RETIRADOS)}. Sustituidas: {len(SUST)}. Total 26.

## 3. Lo que no se hizo

- No se conservó ninguna consulta solo por mantener una cifra de nodos: el catálogo final de {R['nodos']} se alcanza con 11 nodos funcionales nuevos.
- No se cobra por información esencial.
''')
# ---------------- 04 retiradas ----------------
W('04-investigaciones-retiradas.md', f'''# 04 · Investigaciones retiradas

{ETQ}Los 11 nodos retirados son consultas de E.4 (ids no históricos): **no hay derechos adquiridos** que conservar en producción, puesto que existen solo en la rama experimental. Otros candidatos de BAL-01D.2 (`n_comercio_1`, `n_caravana_2`, `n_conserv_2`, `n_yac_*`, `n_colec_1`, `n_sociedad_po`, `n_ocean_3–5`) ya no figuran en E.4, y `n_etno_sa` se retiró aquí por contradecir los relictos; este último sí se cuenta entre los retirados en BAL-01D.2.

{T(['Id', 'Nombre en E.4', 'Etapa', 'Motivo', 'Alternativa (función gratuita o cobertura)'], [(i, E4I[i]['name'], E4I[i]['etapa'], m, k) for i, (m, k) in ret])}
## Dependencias afectadas

Solo `n_cart_af` dependía de una consulta (`n_caravana_1`), que se mantiene como nodo funcional; ningún nodo obligatorio depende de un retirado [A].

## Sobre el retiro de beneficios históricos

Ningún nodo histórico se retira. Los tres nodos históricos reubicados y el ajuste de `paleontologia_1` se tratan en [15](15-compatibilidad.md).
''')
# ---------------- 05 sustituidas ----------------
rows = [(i, E4I[i]['name'], E4I[i]['effect'][:50], d['nombre'], d['etapa'], d['efecto'], d['afect'], d['excl']) for i, d in SUST.items()]
W('05-investigaciones-sustituidas.md', f'''# 05 · Investigaciones sustituidas

{ETQ}Las 15 sustituciones conservan el id de E.4 para facilitar la integración (los ids no son históricos). Cada una pasa de informar a conceder un beneficio verificable.

{T(['Id', 'Nombre E.4', 'Efecto E.4', 'Nombre nuevo', 'Etapa de compra', 'Efecto nuevo', 'Operaciones afectadas', 'Operaciones excluidas'], rows)}
## Parámetros

Los parámetros (operador, clave, valor, ámbito, tope) están en [08](08-matriz-efectos.md) y en el JSON. Las claves como `workshop.saveUnit` o `survey.materialRolls` son **nombres propuestos**: no existen en el motor ni en E.4.
''')
# ---------------- 06 nuevas ----------------
rows = [(i, d['nombre'], d['etapa'], ';'.join(d['deps']), d['efecto'], d['util'], d['just']) for i, d in NUEVOS.items()]
W('06-investigaciones-funcionales-nuevas.md', f'''# 06 · Investigaciones funcionales nuevas

{ETQ}Once nodos nuevos que cubren beneficios pedidos por el propietario y que no estaban en E.4 (Bloque B). Ninguno es requisito de acceso a un continente.

{T(['Id', 'Nombre', 'Etapa de compra', 'Dependencias', 'Efecto exacto', 'Utilidad', 'Justificación'], rows)}
## Por qué estos nodos

- **Cuaderno y método**: `n_metodo_1` y `n_series_1`.
- **Observación y conducta**: `n_conducta_1`, `n_turnos_1`.
- **Logística y materiales**: `n_logistica_1`, `n_herbario_1`, `n_isla_1`, `n_hielo_1`.
- **Paleontología**: `n_paleo_cons` (preparación y conservación antes de Norteamérica).
- **Oceanografía**: `n_dragado_1`, `n_hadal_1`.

Se evitó un nodo por cada beneficio posible: Comercio, Museo y Cartografía ya tienen nodos sustituidos; las rutas de reconocimiento ya dependen de prestigio y no se les añade una puerta de investigación (Bloque E).
''')
# ---------------- 07 catálogo ----------------
parts = []
for e in ETAPAS:
    sub = [n for n in N_ if n['etapa'] == e]
    parts.append(f"### {e} ({len(sub)})\n\n" + T(['Id', 'Nombre', 'Familia', 'Coste £ / K', 'Dependencias', 'Clase', 'Efecto'], [(n['id'], n['nombre'], n['familia'], f"{fm(n['libras'])} / {fm(n['conocimiento'])}", ';'.join(n['deps']) or '—', n['clase'], (n['efecto'] or '')[:110]) for n in sub]))
W('07-catalogo-finalista.md', f'''# 07 · Catálogo finalista de {R['nodos']} investigaciones

{ETQ}Formato completo (20 campos obligatorios): [CSV](catalogo-finalista.csv) · [JSON](catalogo-finalista.json) · [Excel](catalogo-finalista.xlsx). La etapa es la de **compra**: se exige la primera visita efectiva a esa etapa.

Estado: 57 históricos (53 sin cambios de definición, 1 con el efecto ajustado y 3 reubicados; ver [02](02-auditoria-94.md)), 11 mejoras de E.4 (seis de automatización, cinco de rutas), 15 sustituidos y 11 nuevos.

''' + '\n'.join(parts))
# ---------------- 08 efectos ----------------
rows = [(n['id'], json.dumps(n['magnitud'], ensure_ascii=False)[:150], n['evento'], n['acum'][:40], n['limite'][:40], ','.join(map(str, n['complejidad']))) for n in N_]
W('08-matriz-efectos.md', f'''# 08 · Matriz de efectos

{ETQ}Cada efecto se expresa con un operador (`unlock`, `add`, `mul`, `set`), una clave de parámetro, un valor, un ámbito y un tope. Las claves son propuestas.

## 1. Efectos por nodo

{T(['Id', 'Magnitud (parámetros)', 'Evento', 'Acumulación', 'Límite', 'Compl.'], rows)}
Complejidad: 1 reutiliza parámetro; 2 amplía función; 3 función nueva; 4 persistencia; 5 interfaz; 6 pruebas.

## 2. Predicados y eventos

Eventos de referencia: `onCraft`, `onVoyageStart/Settle`, `onSurveyStart/Settle`, `onReconstruction`, `onMuseumIncomeTick`, `onTradeStart`, `onManualSearch`, `onSighting`, `onNotebookAction`, `onDeepStart/Settle`, `onPurchase`. El predicado de cada efecto es su campo «operaciones afectadas».

## 3. Automatización: interacciones (Bloque F)

Se conserva la dirección aprobada: ayudantes distribuidos, seis intervalos (3; 2,5; 1,5; 1; 0,75 y 0,5 s), cupo inicial de 100 por especie y hora y 8 h sin conexión. No se añade ningún multiplicador nuevo de gran magnitud.

{T(['Intervalo', 'Intentos por hora y ranura [A]', 'Encuentros por hora con probabilidad 0,551 [A]', 'Especies elegibles para no saturar el cupo [A]', 'Nodo'], [(s, fm(3600/v), fm(3600/v*0.551), -(-int(3600/v*0.551)//100), n) for s, v, n in [('5 s (inicial)', 5, '—'), ('3 s', 3, 'metodo_1'), ('2,5 s', 2.5, 'metodo_2'), ('1,5 s', 1.5, 'metodo_3'), ('1 s', 1, 'metodo_4'), ('0,75 s', 0.75, 'metodo_5'), ('0,5 s', 0.5, 'metodo_6')]])}
La probabilidad 0,551 es el máximo con diez ayudantes y Capacitación II (base 0,38 × 1,45) [C: B.3]. Interacciones relevantes:

- **El cupo de 100 por especie y hora es el verdadero límite.** Por contexto (hábitat, turno y estación) hay una mediana de **3 especies elegibles** (p25 = 1, p75 = 6, p95 = 13, máximo 47; 9.611 combinaciones) [C: cálculo propio sobre el catálogo]. Con 3 especies el techo es de 300 avistamientos por hora; con 5 s y la probabilidad máxima ya se producen ≈ 397 encuentros por hora. Para no saturar el cupo hacen falta tantas especies elegibles como indica la cuarta columna: con 13 especies (p95) quedan sin saturar solo los intervalos de 2,5 s o más lentos, y los de 1 s a 0,5 s exigen 20–40 especies [A; hipótesis a verificar: el cupo podría aplicarse por especie y hora en todo el juego y no por ranura ni contexto].
- **Capacitación y ayudantes** comparten el tope de +45 % relativo: `capacitacion_2` y los ayudantes adicionales dejan de aportar al llegar a él (diez ayudantes dan +30 %; Capacitación I y II, +8 y +16 %).
- **Grupos y censos** multiplican el número de especies o de avistamientos por búsqueda pero **respetan el cupo**; con el cupo ocupado tienen valor casi nulo.
- **Equipamiento**: Amuleto (+8 %) y Capucha (+5 %) suben la probabilidad dentro del tope de 96 %; el Chaleco (+8 % unidades) se excluye de las búsquedas automáticas.
- **Conocimiento**: 3 por encuentro automático y 1,5 sin encuentro; 99,7 % de los avistamientos fueron automáticos y el 98 % del conocimiento procedió de tiempo sin conexión [C: B.3].

**Consecuencia para el diseño:** la diferencia entre los intervalos de las etapas avanzadas puede ser menor en la práctica que en la tabla; es una hipótesis para Codex (H-D3-02). Los tramos de ayudantes por etapa (tope 2 → 4 → 6 → 8 → 10) y los intervalos no se solapan en su efecto sobre el cupo.
''')
# ---------------- 09 costes ----------------
bytier = collections.defaultdict(list)
for n in N_: bytier[n['tier']].append(n)
rows_e = []
for e in ETAPAS:
    sub = [n for n in N_ if n['etapa'] == e]
    s4 = [r for r in E4 if r['etapa'] == e and not r.get('fake')]
    rows_e.append((e, len(sub), f"£{fm(sum(n['libras'] for n in sub))} / {fm(sum(n['conocimiento'] for n in sub))}", f"£{fm(sum(int(float(r['money'])) for r in s4))} / {fm(sum(int(float(r['knowledge'])) for r in s4))}"))
rows_n = [(n['id'], n['nombre'], n['etapa'], n['tier'], f"{fm(n['libras'])} / {fm(n['conocimiento'])}", (f"{E4I[n['id']]['money']} / {E4I[n['id']]['knowledge']}" if n['id'] in E4I and not E4I[n['id']].get('fake') else '—')) for n in N_ if n['clase'] in ('Sustituir', 'Nuevo', 'Ajustar coste', 'Reubicar')]
W('09-matriz-costes.md', f'''# 09 · Matriz de costes

{ETQ}Los costes de los 57 históricos **no cambian**. Los 11 nodos de E.4 de automatización y ayudantes y los de rutas conservan los de E.4, salvo las cinco mejoras de ruta (se abaratan). Solo los sustituidos y nuevos se recalculan.

## 1. Fórmula

`coste £ = nivel × (1 + 0,15 × índice de etapa)`; conocimiento = 0,75 × libras. Niveles: **T1 £120** (efecto pequeño u ocasional), **T2 £300** (útil), **T3 £650** (frecuente o fuerte), **T4 £1.200** (estructural; no se usó). El factor de etapa llega solo a ×1,6 en Norteamérica y ×2,5 en Fosas: una investigación posterior **no** es automáticamente mucho más cara. Ningún nodo se diseñó para absorber excedentes.

## 2. Costes de los nodos recalculados

{T(['Id', 'Nombre', 'Etapa', 'Nivel', 'D.3 £ / K', 'E.4 £ / K'], rows_n)}
## 3. Por etapa

{T(['Etapa', 'Nodos D.3', 'D.3 £ / K', 'E.4 £ / K'], rows_e + [('**Total**', R['nodos'], f"**£{fm(tot[0])} / {fm(tot[1])}**", f"£{fm(te4[0])} / {fm(te4[1])}")])}
- Coste de los 57 históricos: £53.455 / 42.845. Los 37 nuevos o sustituidos: £{fm(tot[0]-53455)} / {fm(tot[1]-42845)} [A].
- Cadena obligatoria de acceso continental completa (14 nodos históricos): £{fm(R['cadena_coste'][0])} / {fm(R['cadena_coste'][1])} [A]; no cambia.

## 4. Sensibilidad (para BAL-01E.5)

Aplicar ×0,7 y ×1,3 solo a los nodos recalculados (los nuevos y sustituidos, £{fm(sum(n['libras'] for n in N_ if n['clase'] in ('Sustituir','Nuevo','Ajustar coste')))}): totales £{fm(tot[0] - 0.3*sum(n['libras'] for n in N_ if n['clase'] in ('Sustituir','Nuevo','Ajustar coste')))} y £{fm(tot[0] + 0.3*sum(n['libras'] for n in N_ if n['clase'] in ('Sustituir','Nuevo','Ajustar coste')))} [A]. Los costes definitivos los evalúa Codex; esta propuesta no los fija.

## 5. Criterios de utilidad

Se valora la potencia, la frecuencia de aplicación, la duración del beneficio, las alternativas y los requisitos. Un efecto de coste o duración sobre una actividad frecuente (T3) vale más que una tirada en una modalidad ocasional (T2). Un beneficio que depende de una función aún inexistente (`n_exp_oc` depende de E.6) no debe comprarse antes de que exista.

## 6. Coordinación con BAL-01E.5

No se simulan costes (Codex lo hace en E.5). Si E.5 modifica la economía del Cuaderno, las investigaciones `n_metodo_1` y `n_series_1` deben revisarse junto con ella.
''')
# ---------------- 10 distribución ----------------

d4 = collections.Counter(r['etapa'] for r in E4 if not r.get('fake'))
d3 = collections.Counter(n['etapa'] for n in N_)
D3REF = {'Islas Británicas': 8, 'Europa': 19, 'Asia': 14, 'África': 15, 'Norteamérica': 12, 'Sudamérica': 9, 'Oceanía': 6, 'Polos': 3, 'Océanos': 6, 'Océanos profundos': 1, 'Fosas abisales': 1}
rows = [(e, D3REF[e], d4.get(e, 0), d3.get(e, 0), f"{100*d3.get(e,0)/R['nodos']:.1f} %", ', '.join(n['id'] for n in N_ if n['etapa'] == e and n['clase'] in ('Sustituir', 'Nuevo', 'Reubicar'))[:110]) for e in ETAPAS]
W('10-distribucion-continental.md', f'''# 10 · Distribución continental

{ETQ}Referencia del enunciado (columna «Ref.»): el reparto de E.4. La distribución puede ajustarse.

{T(['Etapa de compra', 'Ref. enunciado', 'E.4 matriz', 'D.3', 'Parte', 'Nodos nuevos, sustituidos o reubicados'], rows + [('**Total**', 94, sum(d4.values()), R['nodos'], '100 %', '')])}
**Nota.** La matriz de E.4 coincide con la tabla del enunciado en todas las filas. La columna D.3 refleja las retiradas, sustituciones, nuevos nodos y reubicaciones de este documento.

## Lectura

- Las dos primeras etapas reúnen {d3['Islas Británicas'] + d3['Europa']}/{R['nodos']} ({100*(d3['Islas Británicas'] + d3['Europa'])/R['nodos']:.1f} %), frente a 27/94 (28,7 %) en E.4 [A]: Europa **no concentra** las mejoras potentes; los métodos IV a VI, las capacitaciones y los ayudantes avanzados están en África y más allá.
- Cada etapa recibe al menos una mejora que introduce un objetivo propio: Europa (Cuaderno y Taller), Asia (conducta, logística, herbario), África (prospecciones, guardias nocturnas), Norteamérica (paleontología aplicada, series), Sudamérica (prospección dirigida), Oceanía (islas, provisiones de largo recorrido), Polos (campamento y provisiones), Océanos (muestreo), Profundos (draga) y Fosas (cámara y registro).
- Las etapas tardías tienen pocos nodos (1–5) porque los permisos de continente ya son nodos históricos.
''')
# ---------------- 11 grafo ----------------
chain = ['capacitacion_1', 'astillero', 'rutas_1', 'rutas_2', 'asia_1', 'africa_1', 'nuevo_mundo_1', 'norteamerica_1', 'sudamerica_1', 'oceania_1', 'polos_1', 'mares_superficiales_1', 'exploracion_profunda_1', 'exploracion_abisal_1']
rows = [(i, byid[i]['etapa'], f"{fm(byid[i]['libras'])} / {fm(byid[i]['conocimiento'])}", ';'.join(byid[i]['deps']) or '—', E4I[i].get('item') or '—') for i in chain]
W('11-grafo-dependencias.md', f'''# 11 · Grafo de dependencias

{ETQ}Datos: [grafo.csv](grafo.csv) ({R['aristas']} aristas entre {R['nodos']} nodos). Generado y validado por `herramientas/build_d3.py`.

## 1. Validaciones

{T(['Verificación', 'Resultado'], [
 ('Ausencia de ciclos', 'Sin ciclos [A]'),
 ('Dependencias de primera visita', 'Cada nodo declara la etapa de compra; ninguna dependencia apunta a un nodo de etapa posterior [A]'),
 ('Nodos obligatorios que dependan de una mecánica posterior', 'Ninguno: los 14 de la cadena de acceso son históricos y solo dependen de históricos [A]'),
 ('Objetos y mapas', 'asia_1 pide el mapa de Asia; africa_1 el de África; nuevo_mundo_1 el Cuadrante; norteamerica_1 el mapa de Norteamérica: todos se obtienen en la etapa anterior [C]'),
 ('Preparación continental', 'Las acreditaciones se compran en el continente anterior; no abren funciones hasta la primera visita'),
 ('Instalaciones', 'Los niveles se mantienen; ningún nodo vuelve a exigir una función que ya concede un nivel'),
 ('Requisitos institucionales', 'Prestigio de entrada: Asia 10, África 53, Norteamérica 125 [C]; no se modifican'),
 ('Requisitos económicos', 'Cadena de acceso: £' + fm(R['cadena_coste'][0]) + ' / ' + fm(R['cadena_coste'][1]) + ' [A]; el prestigio, no el dinero, limita las primeras transiciones'),
 ('Materiales y equipamiento', 'Abrigo, Equipo de sondeo y Cuadrante se fabrican con materiales de etapas anteriores; E.4 completó un recorrido dirigido hasta las fosas [E: un recorrido, no calendario]')])}
**La ausencia de ciclos no garantiza alcanzabilidad integral.** Se comprobó además: (1) que ningún obligatorio es un nodo nuevo; (2) la secuencia de etapas; (3) los materiales con el recorrido de E.4. No se comprobó la alcanzabilidad económica bajo política ordinaria más allá del día 90: queda para E.10.

## 2. Cadena de acceso (obligatoria)

{T(['Id', 'Etapa de compra', '£ / K', 'Dependencias', 'Objeto'], rows)}
## 3. Nodos optativos que dependen de una mecánica futura

- `n_exp_oc`: depende de las modalidades de BAL-01E.6; sin ellas no tiene efecto. No se compra antes de que existan.
- `n_museo_1`, `n_conducta_1`, `n_series_1`: necesitan verificar el parámetro actual del motor (VERIFICAR).
''')
# ---------------- 12 redundancias ----------------
rows = [(i, byid[i]['nombre'], byid[i]['redundancia']) for i in REDUNDANCIA if i in byid]
rows2 = [(i, 'Duplica ' + m) for i, (m, k) in ret]
W('12-matriz-redundancias.md', f'''# 12 · Matriz de redundancias

{ETQ}Principio (Bloque E): las instalaciones gestionan capacidad física, ranuras, ampliaciones, modalidades y operaciones simultáneas; las investigaciones aportan conocimiento, técnicas o beneficios científicos. No se exige una investigación para volver a desbloquear una función que ya concede un nivel.

## 1. Solapamientos conservados

{T(['Id', 'Nombre', 'Solapamiento'], rows)}
Los cinco primeros son **históricos** y se conservan por derechos adquiridos; su efecto de capacidad se podría absorber por los niveles de instalación si el propietario lo decide (D3-06).

## 2. Puertas redundantes retiradas

{T(['Id', 'Motivo'], rows2)}
## 3. Funciones que dan los niveles de instalación [C]

{T(['Instalación', 'Lo que concede el nivel', 'Lo que NO debe hacer la investigación'], [
 ('Astillero', 'Capacidad (+1 a +2), duración ×0,9, modalidad ampliada (nivel 5)', 'Más ranuras o abrir la modalidad ampliada'),
 ('Caravana', 'Rutas simultáneas 1–4, lote de mercado, intercambio de coleccionables por rareza', 'Abrir el intercambio o ampliar rutas'),
 ('Taller', 'Nivel de recetas 1–5, lotes de fabricación, componentes (nivel 4)', 'Volver a habilitar componentes'),
 ('Prospecciones', 'Capacidad, pistas adicionales, duración ×0,8 y recoger todo (nivel 4)', 'Más ranuras o la misma reducción'),
 ('Excavaciones', 'Capacidad, excavación profunda (nivel 3) y especial (nivel 5)', 'Abrir Excavaciones antes de Norteamérica')])}
## 4. Interacciones justificadas

`n_prosp_2` (duración) con el nivel de Prospecciones: multiplicativo con un tope total de 0,6. `n_logistica_1` (coste) con `casco_1` (tiempo) y el Astillero (duración): ejes distintos. `n_equip_1…4` (recetas) no coinciden con el nivel del Taller: se fija `recipeLevel` 1 para evitar un doble requisito.
''')
# ---------------- 13 desarrollo ----------------
cc = collections.Counter()
for n in N_:
    for c in n['complejidad']: cc[c] += 1
NOM = {1: 'Reutilizar un parámetro existente', 2: 'Ampliar una función existente', 3: 'Incorporar una función nueva', 4: 'Modificar persistencia', 5: 'Crear una interfaz', 6: 'Crear pruebas adicionales'}
lst = lambda c: ', '.join(n['id'] for n in N_ if c in n['complejidad'] and n['clase'] in ('Sustituir', 'Nuevo', 'Ajustar efecto'))
W('13-requisitos-desarrollo.md', f'''# 13 · Requisitos de desarrollo

{ETQ}No se implementa nada; esta tabla sirve para priorizar. Se prioriza la reutilización de funciones existentes.

{T(['Clase técnica', 'Nodos (entre los nuevos, sustituidos y ajustados)', 'Cantidad total en el catálogo'], [(f'{c}. {NOM[c]}', lst(c) or '—', cc[c]) for c in range(1, 7)])}
## Lo que se reutiliza

Los 57 históricos y los 11 de E.4 solo reutilizan parámetros (clase 1). La mayor parte de los nodos nuevos (reducciones de coste y de duración, tiradas adicionales, desbloqueos de receta) se apoyan en funciones que el motor ya aplica a expediciones, prospecciones, excavaciones y Taller.

## Costes de desarrollo por función nueva

{T(['Función nueva', 'Nodos', 'Coste de desarrollo', 'Justificación'], [
 ('Ahorro de ingredientes por fabricación', 'n_taller_1', 'Bajo', 'Una condición en el consumo de recetas'),
 ('Reserva de campo de fragmentos fósiles', 'n_paleo_cons', 'Medio (persistencia + migración)', 'Cumple la preparación y conservación (Bloque I); opcional'),
 ('Dependencia de modalidades de E.6', 'n_exp_oc', 'Depende de E.6', 'Sin E.6 no tiene efecto'),
 ('Elección de familia en prospección', 'n_prosp_3', 'Medio (interfaz)', 'Agrega una decisión; se puede simplificar a la familia pendiente más cercana'),
 ('Efectos de Torso', 'n_equip_1…4', 'Medio', 'Aplica la lógica ya usada en las otras tres ranuras; añade las exclusiones de [14](14-especificaciones-equipamiento.md)')])}
## Priorización sugerida

1. Parámetros que ya existen (clase 1).
2. Ampliaciones (clase 2).
3. Funciones nuevas por orden de beneficio: Torso, Taller, reserva de campo.
4. Persistencia solo para `n_paleo_cons`.
5. Interfaz solo para `n_prosp_3` (la elección de familia).
''')
# ---------------- 14 equipamiento ----------------
G = [
 ('naturalist_vest', 'Chaleco de naturalista', 'n_equip_1', 'Europa', '+8 % de unidades', {'op': 'mul', 'param': 'loot.units', 'value': 1.08, 'scope': 'materiales y coleccionables comunes del botín ordinario'},
  'Expediciones, excavaciones y prospecciones normales', 'Fragmentos de mapa, hallazgos extraordinarios, relictos, legendarios, recompensas únicas, objetos clave, búsqueda automática, Caravana', 'pressed_flower ×3, parchment_scrap ×2, river_pebble ×2'),
 ('exploration_jacket', 'Chaqueta de exploración', 'n_equip_2', 'Asia', '−8 % de duración', {'op': 'mul', 'param': 'activity.duration', 'value': 0.92, 'scope': ['voyage normal', 'excavacion normal']},
  'Expediciones y excavaciones en modo normal', 'Modos botánica, reconocimiento, oceanográfica, arqueológica y extraordinaria; prospecciones; Caravana; modalidades nocturna y largo recorrido', 'carved_wood ×2, parchment_scrap ×2, brass_shard ×1'),
 ('waterproof_coat', 'Impermeable', 'n_equip_3', 'África', '+10 % de recompensa', {'op': 'mul', 'param': 'voyage.prize', 'value': 1.10, 'scope': 'premio en libras del viaje; no el coste'},
  'Premio en libras de las expediciones', 'Excavaciones, venta de coleccionables, recompensas de monografía o rango, premios únicos', 'rain_hood ×1, carved_wood ×2, parchment_scrap ×2'),
 ('advanced_expedition_coat', 'Abrigo de expedición avanzado', 'n_equip_4', 'Norteamérica', 'Una tirada ordinaria adicional', {'op': 'add', 'param': 'loot.ordinaryRolls', 'value': 1, 'cap_total_rolls': 3},
  'Tabla de botín ordinaria de expediciones, excavaciones y prospecciones', 'Fuente cartográfica dirigida, hallazgos extraordinarios, relictos, legendarios, cráneos, recompensas únicas; tope de 3 tiradas ordinarias junto con la modalidad ampliada', 'sturdy_pack ×1, rain_hood ×1, carved_wood ×3, brass_shard ×2')]
W('14-especificaciones-equipamiento.md', f'''# 14 · Especificaciones de equipamiento

{ETQ}Se conservan las **cuatro prendas históricamente aprobadas** como piezas utilizables en la ranura de Torso. No se sustituyen por herramientas de comparación; las cuatro ranuras (Cabeza, Torso, Instrumento, Colgante), el Abrigo polar como objeto clave, la compatibilidad de partidas y la identidad artística no cambian. La implementación y la prueba definitiva corresponden a BAL-01E.8.

## 1. Las cuatro prendas

{T(['Id', 'Nombre', 'Se desbloquea con', 'Etapa', 'Efecto', 'Parámetros', 'Se aplica a', 'Excluido'], [(g[0], g[1], g[2], g[3], g[4], json.dumps(g[5], ensure_ascii=False), g[6], g[7]) for g in G])}
## 2. Recetas conceptuales

{T(['Prenda', 'Ingredientes (sugeridos)', 'Fuente'], [(g[0], g[8], 'Taller; materiales de la etapa y las anteriores') for g in G])}
Los ids de material proceden de las recetas y tablas de botín actuales [C: `motor.json`, tablas de E.4]; cantidades y fuentes son **valores sugeridos** que BAL-01E.8 ajustará con los precios del mercado y comprobará su disponibilidad.

## 3. Reglas comunes

1. Una sola prenda ocupa el Torso: no se apilan.
2. **Exclusiones comunes** (Bloque H): ninguna bonificación se aplica a fragmentos cartográficos, relictos, legendarios, recompensas únicas ni objetos clave.
3. Los bonos de unidades y tiradas se aplican **antes** de los modificadores de especialidad de ruta y no multiplican los hallazgos extraordinarios.
4. El Abrigo avanzado y la modalidad «ampliada» (2 tiradas) se limitan a 3 tiradas ordinarias en total.
5. El Chaleco no se aplica a la búsqueda automática, de modo que no interactúa con ayudantes, intervalos ni cupos.
6. El efecto de duración de la Chaqueta no se combina con el modo extraordinario (×1,5) ni con modalidades de 8 h o más.
7. Cada prenda se desbloquea por **receta** (nodo de investigación); `recipeLevel` = 1 para no exigir además un nivel de Taller.

## 4. Abrigo polar

Se mantiene como **objeto clave**, no ocupa el Torso. `n_polo_equip` y `n_hielo_1` mejoran las expediciones polares pero no sustituyen su receta.

## 5. Pruebas

AT-14 a AT-17 en [16](16-pruebas-aceptacion.md).
''')
# ---------------- 15 compatibilidad ----------------
W('15-compatibilidad.md', f'''# 15 · Compatibilidad y derechos adquiridos

{ETQ}Principio: no eliminar beneficios históricos sin alternativa; no quitar nada ya comprado; los ids históricos se preservan.

{T(['Cambio', 'Efecto anterior', 'Efecto nuevo', 'Compatibilidad / derechos adquiridos'], [
 ('`paleontologia_1` (ajustar efecto)', '24 % fragmento fósil o 2,5 % diente por viaje', '6 % y 0,5 %', 'Los perfiles que ya la compraron **conservan el efecto anterior hasta su primera visita a Norteamérica**; desde entonces rige el nuevo y el beneficio previo se sustituye por las Excavaciones. Alternativa para todos: `n_paleo_cons` (reserva de campo)'),
 ('`herpeto_1` Asia → África', 'Compra tras visitar Asia', 'Compra tras visitar África', 'Quien ya la compró la conserva; se recoloca solo para compras futuras'),
 ('`ictio_1` Norteamérica → Oceanía', 'Compra tras Norteamérica', 'Compra tras Oceanía', 'Igual'),
 ('`ictio_2` Oceanía → Océanos', 'Compra tras Oceanía', 'Compra tras Océanos', 'Igual'),
 ('Cinco `n_cart_*` (ajustar coste)', '£260–£1.890 por +2 puntos', '£140–£230', 'Los costes son de E.4 (rama experimental); sin partidas afectadas'),
 ('11 consultas retiradas y 15 sustituidas', 'Ids de E.4', 'Funciones gratuitas / efectos nuevos', 'No existen en producción; una partida de E.4 sin migrar conserva los ids de las 15 sustituidas')])}
## Reglas generales

- No se conceden tiradas retroactivas por una sustitución.
- La migración es idempotente: se reutiliza el mecanismo de E.4 (`e4Legacy`).
- Los 57 identificadores históricos se mantienen sin cambio de id (comprobado por `build_d3.py`).
- Las partidas anteriores al cambio de `n_taller_1`, `n_prosp_*`, etc. no tienen esos ids comprados en producción.
''')
# ---------------- 16 pruebas ----------------
AT = [('AT-01', 'Ids históricos', 'Los 57 ids existen y su coste no cambia'), ('AT-02', 'Catálogo', 'Hay 94 nodos; ninguno es solo informativo'), ('AT-03', 'Grafo', 'Sin ciclos; sin dependencias de etapa posterior'),
 ('AT-04', 'Cadena obligatoria', 'Los 14 nodos de acceso solo dependen de históricos; el viaje hasta las fosas es posible con las compras de la cadena'),
 ('AT-05', 'Primera visita', 'Comprar un nodo sin haber visitado su etapa no habilita su función'), ('AT-06', 'Persistencia', 'Un desbloqueo se conserva al volver a regiones anteriores y tras recargar'),
 ('AT-07', 'Cupo', 'El cupo de 100 por especie y hora no cambia con ningún nodo'), ('AT-08', 'Intervalos', 'Los seis intervalos coinciden con la tabla; el inicial sigue en 5 s'),
 ('AT-09', 'Relictos', 'Ningún nodo altera pistas, tasas ni la aparición de relictos'), ('AT-10', 'Probabilidades', 'Ningún nodo cambia una probabilidad efectiva fuera de las listadas en la matriz de efectos'),
 ('AT-11', 'Fragmentos', 'Ningún efecto de tirada o unidad actúa sobre fragmentos de mapa'), ('AT-12', 'Paleontología', 'Sin visita a Norteamérica no hay Excavaciones; `paleontologia_1` rinde 6 % y 0,5 % en perfiles nuevos y el efecto previo en perfiles antiguos hasta la visita'),
 ('AT-13', 'Reserva de campo', 'La reserva no supera 20 y se convierte 1:1 en la primera excavación recogida'), ('AT-14', 'Chaleco', 'Solo botín ordinario de actividades manuales'), ('AT-15', 'Chaqueta', 'Solo duración en modo normal'),
 ('AT-16', 'Impermeable', 'Solo el premio en libras de expediciones; no el coste'), ('AT-17', 'Abrigo avanzado', 'Una tirada ordinaria; tope de 3 con la modalidad ampliada; no actúa en lo excluido'),
 ('AT-18', 'Taller', 'La receta de 3 ingredientes comunes gasta una unidad menos; las de 2 no cambian'), ('AT-19', 'Prospecciones', 'Duración total no menor de 0,6 × base'), ('AT-20', 'Costes', 'Cada nodo se compra al coste indicado y una sola vez')]
W('16-pruebas-aceptacion.md', f'''# 16 · Pruebas de aceptación

{ETQ}Pruebas globales. Cada nodo tiene además su «prueba necesaria» y su «indicador de balance» en [CSV](catalogo-finalista.csv) y [JSON](catalogo-finalista.json).

{T(['Id', 'Ámbito', 'Criterio'], AT)}
## Pruebas por nodo

{T(['Id', 'Prueba necesaria', 'Indicador de balance'], [(n['id'], n['prueba'][:150], n['indic'][:80]) for n in N_ if n['clase'] in ('Sustituir', 'Nuevo', 'Ajustar efecto', 'Reubicar')])}
''')
# ---------------- 20 decisiones ----------------
DEC = [
 ('D3-01', 'Retirar las 11 consultas y pasarlas a funciones gratuitas de interfaz', 'Aprobar la lista o decidir una a una', 'Media'),
 ('D3-02', 'Aprobar las 15 sustituciones', 'Aprobar, ajustar o rechazar cada una', 'Alta'),
 ('D3-03', 'Aprobar los 11 nodos nuevos', 'Aprobar el conjunto o seleccionar (el catálogo no baja de 90 con ≥ 7)', 'Alta'),
 ('D3-04', 'Recetas de Torso por investigación (n_equip_1…4), con `recipeLevel` 1', 'O por nivel del Taller sin nodos', 'Media'),
 ('D3-05', '`paleontologia_1` baja a 6 % y 0,5 %; perfiles antiguos conservan el efecto hasta visitar Norteamérica', 'Aprobar o elegir otro corte', 'Alta'),
 ('D3-06', 'Solapamientos históricos (`flota_1`, `excavaciones_1`, `relictos_1`, `casco_1`) con los niveles de instalación', 'Mantener o absorber en los niveles', 'Media'),
 ('D3-07', 'Reubicar `herpeto_1`, `ictio_1` e `ictio_2`', 'Aprobar o mantener la posición de E.4', 'Baja'),
 ('D3-08', 'Niveles T1–T3 y factor de etapa 0,15 como punto de partida de costes', 'Aprobar; sensibilidad ×0,7 / ×1,3 en E.5', 'Alta'),
 ('D3-09', '`n_registro` concede +2 de prestigio una vez', 'Aprobar o dejarlo sin prestigio (coordinar con E.5)', 'Media'),
 ('D3-10', 'Nodos con parámetro por verificar: `n_museo_1`, `n_conducta_1`, `n_series_1`', 'Verificar el motor; retirar si ya existe el efecto', 'Media'),
 ('D3-11', 'Umbrales de nivel de instalación ligados a hitos continentales (heredado de D-24)', 'Decidir en E.4–E.6', 'Alta'),
 ('D3-12', 'Reserva de campo de fósiles (`n_paleo_cons`): persistencia nueva', 'Aprobar o retirar el nodo', 'Media'),
 ('D3-13', 'Cinco `n_cart_*` con +2 puntos porcentuales', 'Mantener, fusionar o convertirlas en mejoras mayores', 'Baja'),
 ('D3-14', 'Número final: 94 como referencia', 'Cualquier valor entre 90 y 100', 'Baja')]
W('20-decisiones-pendientes.md', f'''# 20 · Decisiones pendientes

{ETQ}Quedan reservadas al propietario. Las decisiones menores se resolvieron según utilidad, coherencia y eficiencia y se registran en los documentos.

{T(['Id', 'Tema', 'Alternativas', 'Prioridad', 'Decisión'], [d + ('',) for d in DEC])}
## Decisiones menores resueltas

- Las 11 consultas con función gratuita de interfaz se retiran (no hay derechos adquiridos).
- Los ids de las consultas sustituidas se conservan para facilitar la integración.
- Los nodos sustituidos y nuevos usan la escala T1–T3; ninguno usa T4.
- No se añadieron categorías de especies ni coleccionables.
''')
# ---------------- 21 integración ----------------
W('21-instrucciones-integracion-codex.md', f'''# 21 · Instrucciones de integración experimental para Codex

{ETQ}Codex trabaja en BAL-01E.5 (economía, prestigio y progresión avanzada). D.3 no simula ni interviene en su rama.

## 1. Archivos

| Archivo | Uso |
|---|---|
| `catalogo-finalista.json` | Entrada principal: 94 nodos con parámetros, eventos, predicados, dependencias, indicadores y pruebas; lista de retirados |
| `catalogo-finalista.csv` | Misma información plana (20 campos obligatorios + 7 de apoyo) |
| `catalogo-finalista.xlsx` | Hojas: Catálogo, Auditoría, Retirados, Costes, Distribución, Grafo |
| `grafo.csv` | Aristas con etapas de origen y destino |
| `auditoria-nodos.csv` | Auditoría de los 94 y de los 11 nuevos |
| `resumen.json` | Recuentos, totales y cadena obligatoria |

## 2. Qué es aprobado y qué es sugerido

- **Aprobado por el propietario** (enunciado): 90–100 investigaciones útiles, sin informativas; modelo híbrido; primera visita efectiva; costes individuales; Asia 7–10, África 21–30 y Norteamérica 40–60; Excavaciones desde Norteamérica; menos hallazgos fósiles antes.
- **Sugerido** (no aprobado): todos los costes, todas las magnitudes, las claves de parámetro, las recetas y las reubicaciones. Las decisiones pendientes están en [20](20-decisiones-pendientes.md).

## 3. Cómo incorporar

1. Cargar `catalogo-finalista.json`. Para cada nodo `magnitud.op` ∈ {{`unlock`, `add`, `mul`, `set`, `conservar`}}: `conservar` significa que el efecto es el histórico de E.4 y no se reinterpreta.
2. Aplicar solo los nodos de la configuración en prueba; mantener los ids históricos y sus costes.
3. Para cada nodo nuevo o sustituido registrar el evento indicado y comprobar la «prueba necesaria».
4. Los 57 históricos y los 11 de E.4 no cambian de definición salvo `paleontologia_1` y las reubicaciones.
5. Marcar como `VERIFICAR` los nodos con parámetro dependiente del motor (D3-10).

## 4. Orden de experimentos sugerido (sin duplicar E.5)

1. **Catálogo vs. E.4**: 30 semillas × 3 perfiles; objetivos Asia 7–10, África 21–30, Norteamérica 40–60. Los nodos nuevos no deberían mover estas fechas [H].
2. **Paleontología previa**: medir fragmentos de viaje antes y después de Norteamérica con `paleontologia_1` reducida (coordinar con E.7).
3. **Automatización**: medir cuántos avistamientos se pierden por el cupo de 100 por especie y hora en cada intervalo (H-D3-02).
4. **Equipamiento**: efectos y exclusiones de [14](14-especificaciones-equipamiento.md) (E.8).
5. **Costes**: sensibilidad ×0,7 / ×1,3 de los nodos recalculados (E.5).

## 5. Hipótesis para Codex

{T(['Id', 'Hipótesis', 'Métrica'], [
 ('H-D3-01', 'Sustituir 26 consultas por 15 efectos y 11 nodos no cambia el calendario de Asia, África y Norteamérica', 'Día de la primera visita por continente'),
 ('H-D3-02', 'El cupo de 100 por especie y hora limita el rendimiento de los intervalos 1,5 a 0,5 s en contextos con pocas especies', 'Avistamientos acreditados frente a los posibles, por intervalo'),
 ('H-D3-03', '`paleontologia_1` reducida mantiene un flujo de fragmentos pequeño pero perceptible antes de Norteamérica', 'Fragmentos fósiles por semana antes de la visita'),
 ('H-D3-04', 'Los nodos funcionales nuevos se compran en política ordinaria', 'Compras regulares por nodo (como `compras_regulares` de E.4)'),
 ('H-D3-05', 'Las especialidades zoológicas no crean una estrategia obligatoria', 'Reparto de compras por grupo y perfil')])}
## 6. Límites

No se modificó el motor ni la interfaz; no se implementó nada; no se alteraron probabilidades efectivas; no se amplió ningún catálogo; no se tocó la mecánica de relictos.
''')
W('00-indice.md', f'''# BAL-01D.3 · Rediseño de investigaciones funcionales y especialización científica

Rama `bal-01-diseno/experiencia-progresion`; commit auditado `ee8f43491fd90f9e4af20718cc08a853a48bd9c3`; E.4 de Codex `920aef03201a83879aacce1fcf57e78ea186787c` (leído sin modificar). Solo documentación; todo valor es una propuesta.

| # | Entregable | Archivo |
|---|---|---|
| 1 | Informe ejecutivo | [01](01-informe-ejecutivo.md) |
| 2 | Auditoría de las 94 investigaciones | [02](02-auditoria-94.md) |
| 3 | Revisión de las 26 consultas | [03](03-revision-26-consultas.md) |
| 4 | Investigaciones retiradas | [04](04-investigaciones-retiradas.md) |
| 5 | Investigaciones sustituidas | [05](05-investigaciones-sustituidas.md) |
| 6 | Investigaciones funcionales nuevas | [06](06-investigaciones-funcionales-nuevas.md) |
| 7 | Catálogo finalista de 94 nodos | [07](07-catalogo-finalista.md) |
| 8 | Matriz de efectos | [08](08-matriz-efectos.md) |
| 9 | Matriz de costes | [09](09-matriz-costes.md) |
| 10 | Distribución continental | [10](10-distribucion-continental.md) |
| 11 | Grafo de dependencias | [11](11-grafo-dependencias.md) |
| 12 | Matriz de redundancias | [12](12-matriz-redundancias.md) |
| 13 | Requisitos de desarrollo | [13](13-requisitos-desarrollo.md) |
| 14 | Especificaciones de equipamiento | [14](14-especificaciones-equipamiento.md) |
| 15 | Compatibilidad | [15](15-compatibilidad.md) |
| 16 | Pruebas de aceptación | [16](16-pruebas-aceptacion.md) |
| 17 | CSV | [catalogo-finalista.csv](catalogo-finalista.csv) |
| 18 | JSON | [catalogo-finalista.json](catalogo-finalista.json) |
| 19 | Excel consolidado | [catalogo-finalista.xlsx](catalogo-finalista.xlsx) |
| 20 | Decisiones pendientes | [20](20-decisiones-pendientes.md) |
| 21 | Instrucciones de integración para Codex | [21](21-instrucciones-integracion-codex.md) |

Datos de apoyo: `grafo.csv`, `auditoria-nodos.csv`, `resumen.json`, `datos-e4/` (copia de solo lectura de los archivos de E.4 usados) y `herramientas/`.
''')
print('docs ok')
