# -*- coding: utf-8 -*-
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import d7_datos as d
OUT = os.path.join(d.R, 'docs/bal01d7')
CAB = '> **BAL-01D.7 · Museo y sistemas de progresión** — PROPUESTA de diseño. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www` ni la rama de Codex (BAL-01E.8). Sin precios reales ni tiendas.\n\n'
LEY = '**Etiquetas:** [C] confirmado en código · [A] aritmética · [E] evidencia de Codex (E.7) · [H] hipótesis de diseño · [S] pendiente de simulación · [P] decisión del propietario.\n\n'
def W(n, t): open(f'{OUT}/{n}', 'w', encoding='utf-8').write(CAB + LEY + t.strip() + '\n')
def Tb(h, rows): return '| ' + ' | '.join(h) + ' |\n|' + '|'.join('---' for _ in h) + '|\n' + '\n'.join('| ' + ' | '.join(str(c) for c in r) + ' |' for r in rows) + '\n'
f2 = lambda x: f'{x:.2f}'.replace('.', ',')

# ── 01 ────────────────────────────────────────────────────────────────────────
W('01-informe-ejecutivo.md', f'''
# 01 · Informe ejecutivo — BAL-01D.7

## Problema
E.7 midió que las configuraciones experimentales M1 y M2 **sustituyen** el término de conjuntos fósiles históricos (12,5 pp [C]) por un bono nuevo de {d.E7["M1"]} pp (M1) o {d.E7["M2"]} pp (M2) [E]. Un jugador que completa las 30 reconstrucciones en nivel V obtiene **menos** que quien solo tenía siete montajes históricos. Además sobran 394 huellas y 119 garras al cierre de la corrida [E] sin uso atractivo, y pasar T. rex de II a III suma apenas 0,051 pp [E].

## Propuesta en una página
1. **Conservar los 12,5 pp históricos** (comparativo 5 + acorazado 5 + cráneo/laboratorio 2,5) tal cual. No se tocan.
2. **Sumar aparte** un *bono de desarrollo de muestras* (BDM) de niveles II–V: hasta **{d.TOPE_BDM} pp**, ponderado por dificultad, tamaño y rareza. El nivel I no suma (ya está pagado por el histórico): no hay doble cobro.
3. Series anatómicas (+{d.SERIE_V * 100 / 100:.2f} pp por serie completa en V; tope {d.TOPE_SERIES} pp) y **réplicas didácticas** (duplicados controlados, máx. 2 por montaje, tope {d.TOPE_REPLICAS} pp, sin cráneos).
4. **Excedentes de huellas y garras:** 8 usos no obligatorios (salas temáticas, estudios comparativos, preparación de muestras, monografías, exposición especial, canje proporcional, réplicas, curaduría vigente). Sin venta indiscriminada.
5. **Coleccionables:** recompensas por primer descubrimiento, sello de colección, familias (11) y maestría de colección; se distinguen *descubierta / poseída / expuesta*. Duplicados siguen siendo útiles tras completar, con tope.
6. **Artefactos:** 20 con eje funcional propio (expediciones, cartografía, interpretación, investigaciones, exposiciones, paleontología); tres vigentes no se tocan.
7. **Relictos/legendarios/indicios:** solo reconocimiento del Museo (no cambia aparición ni probabilidades).
8. **Bloque D.7 con tope global de {d.TOPE_BLOQUE:.0f} pp** (coherente con la recomendación E.7 de conservar el 10 %).

## Resultado numérico [A][H]
{Tb(["Día","Montajes ≥I/≥III/≥V [E]","M0 (histórico)","M1","M2","D.7 nuevo","D.7 total"],[[c["dia"],c["montajes_I_III_V"],c["M0_hist"],c["M1"],c["M2"],c["D7_nuevo"],c["D7_total"]] for c in d.COMPARA])}
*M0/M1/M2 son máximos de galería completa de E.7; D.7 se estima con las medianas del régimen regular de E.7 y, por tanto, es conservador al inicio. Los 12,5 pp requieren siete montajes concretos en nivel I.* Con 30 montajes en V el total teórico es **{d.HIST + d.TOPE_BDM + d.TOPE_SERIES:.1f} pp** solo por paleontología, siempre **mayor** que M0.

## Efecto económico [A]
Sobre el ingreso base de E.7 (£0,552/min, día 60) cada pp equivale a ≈ £0,0055/min. El bloque nuevo completo (10 pp) agrega ≈ £0,055/min: es **un incentivo de colección, no un motor económico**. Techo total del multiplicador del Museo: 12,5 + 10 (medallón) + 20 (curaduría) + 10 (bloque D.7) = **52,5 pp** [A].

## Decisiones que requieren aprobación
Ver `12-riesgos-decisiones.md` (D7-P1 … D7-P7). Resueltas autónomamente: valores de K, nombres de salas, cooldowns y reparto de topes.
''')

# ── 02 ────────────────────────────────────────────────────────────────────────
W('02-auditoria-museo.md', f'''
# 02 · Auditoría focalizada del Museo
No repite las auditorías generales de D.5/E.7; solo cruza los elementos del Museo.

## 1. Mapa de sistemas [C]
{Tb(["Sistema","Dónde vive","Qué da hoy","Hueco detectado"],[
["Exposiciones zoológicas","`state.museum.exhibits`, `exhibitIncome`","Ingreso por rareza (£0,16–0,50/min por gabinete de exposición)","—"],
["Gabinetes de coleccionables","MEC-01/MEC-05; 5 gabinetes, 32 colecciones, 431 piezas","Beneficios aditivos por actividad (caps 15–60 %) y temáticas 3/5/8/12 %","Solo cuenta lo **expuesto**; completar o descubrir no da nada; duplicados sin uso tras completar"],
["Muestras paleontológicas","`MUSEUM_FOSSIL_RECIPES` (30 únicos), `MUSEUM_FOSSIL_SETS`","+12,5 pp por 3 conjuntos históricos","Sin progreso útil II–V en producción; E.7 lo sustituye por bono menor"],
["Curaduría","`MUSEUM_CURATORIAL_PROJECTS` (3)","+1 pp por punto, tope 20","Absorbe solo ≈20 huellas hasta el tope"],
["Artefactos científicos","MEC-06 (20)","Solo 2 con función (`globo_celeste`, `estereoscopio_espejos`); el resto `attraction` 0,01–0,05","18 sin función diferenciada; poseer = exponer = usar"],
["Relictos (20), legendarios, indicios","`MUSEUM_RELICTS`, `legendaryFound`, MEC-07","Conjuntos de relictos 2–2,5 %; hitos de conocimiento","Sin registro ni reconocimiento propio de legendarios/indicios"],
["Descubrimientos extraordinarios","Mecánicas aprobadas","—","Sin vitrina; no se rediseña su aparición"]])}

## 2. Relaciones entre los sistemas
- **Todo converge en un ingreso porcentual** (`museumRate`, `app.js:4462` [C]): conjuntos fósiles + medallón 10 % + curaduría (≤20) + MEC-05 (aparte, sobre probabilidades/K). Hay riesgo de *apilar* sin un tope común: D.7 introduce el tope de bloque.
- **Tres estados de una pieza están mezclados** en la UI: descubierta (registro permanente de MEC-01, no se pierde al vender o intercambiar [C]), poseída (inventario) y expuesta (gabinete). Solo el último pesa económicamente.
- **Los duplicados** existen solo como mercancía de intercambio (`chooseGive`, protección de la última unidad [C]). No tienen uso científico.
- **Los montajes son únicos** (`craftMuseumFossil` rechaza la 2.ª copia [C]): no hay «fabricación ilimitada» y D.7 no la introduce.
- **Paleontología es sumidero de recursos** (gasto acumulado £455.930 y 136.000 K en 540 días [E]); el Museo no la compensa. El bono de D.7 no pretende hacerla rentable.

## 3. Hallazgos de E.7 reutilizados [E]
{Tb(["Dato E.7","Valor","Uso en D.7"],[["Excedente mediano al cierre","394 huellas · 119 garras · 43 dientes · 2 cráneos · 8 fragmentos","Los usos X1–X7 consumen huellas/garras/dientes, **nunca cráneos ni fragmentos**"],["Curva progresiva","7.045 fragmentos, 274 dientes, 22 cráneos, 32 huellas, 38 garras","Los niveles no cambian; D.7 no toca costes"],["Primer nivel V","día 26; 30 en V ≈ día 336–420","Define el horizonte del BDM"],["M1 / M2","8,171 / 9,882 pp","Se reemplazan por 12,5 + BDM"],["AT-26 anatomía incompatible","8 mejoras (crestas con dientes)","Fuera de alcance: D.7 hereda la decisión de D.5"],["Duplicados","«No hay duplicados rentables»","Réplicas no rentables por diseño: se pagan con excedentes"]])}

## 4. Conclusión de la auditoría
1. El defecto central es de **composición**, no de magnitud: se sustituye en vez de sumar.
2. El Museo premia exponer y no coleccionar; faltan hitos de descubrimiento y completación.
3. Los artefactos son casi cosméticos; las funciones propuestas deben vivir en mecánicas ya existentes (expediciones, prospecciones, MEC-07).
4. Los excedentes y duplicados necesitan sumideros **opcionales** con rendimiento decreciente.
''')

# ── 03 ────────────────────────────────────────────────────────────────────────
W('03-propuesta-progresion.md', f'''
# 03 · Propuesta de progresión del Museo
Seis etapas desde las Islas Británicas hasta el nivel avanzado, alineadas con los niveles de Museo [C] (1–5; 4 y 5 beta con rango 11 y 14).

{Tb(["Etapa","Museo","Actividades","Sistemas nuevos","Metas"],[list(e) for e in d.ETAPAS])}

## Condiciones de desbloqueo [H]
- Los sistemas nuevos **no bloquean** el avance continental: son opcionales y se activan al alcanzar el nivel de Museo indicado, nunca una condición de ruta.
- Réplicas: montaje en nivel ≥III. Salas temáticas: Museo nivel 3. X6 (exposición especial): nivel 4 beta. Maestría III y Sala completa: nivel 5.

## Beneficios por etapa (acumulado pp, tope bloque 10) [H][A]
{Tb(["Etapa","BDM+series","Réplicas","Salas","Maestría","Reconocimiento","Subtotal"],[["E1","0","0","0","0","0","0"],["E2","≈0,3","0","0","≈0,1","0","≈0,4"],["E3","≈1,0","≈0,3","0,3","≈0,3","0,1","≈2,0"],["E4","≈2,0","≈0,5","0,5","≈0,5","0,2","≈3,7"],["E5","≈3,5","≈0,8","0,7","≈0,8","0,4","≈6,2"],["E6","5,3 (4,5+0,8)","1,2","0,9","1,2","0,8","9,4"]])}
El BDM completo coincide con el horizonte de 30 montajes en V (≈ día 336–420 [E]); los últimos 3 pp del bloque exigen la mayor parte del esfuerzo (PD creciente en coste) [H][S].

## Mantenimiento (solo si añade decisión) [H]
No hay coste recurrente obligatorio. Se propone una única decisión: **{d.CONSERVACION_OPCIONAL}** El Museo tiene 5 gabinetes de hasta 20 piezas y 76–100 piezas por gabinete: la rotación es un problema real, no artificial.

## Relación con investigaciones, expediciones y excavaciones
- **Excavaciones:** las réplicas y X3–X7 consumen excedentes de huellas/garras; no cambian probabilidades ni el rendimiento de los 10 yacimientos.
- **Expediciones/prospecciones:** maestría de gabinete (ver 06) y artefactos de expedición (ver 07).
- **Investigaciones:** artefactos con K de investigación (telescopio, pila de Volta).

## Metas
**Corto (días 1–30):** primera pieza expuesta, primera reconstrucción, sello de una colección pequeña (7 piezas). **Medio (meses 2–6):** 10 montajes ≥III, 3 salas temáticas, primera familia completa, 2 monografías. **Largo (≥ mes 9):** 30 en V, maestría III en ≥10 colecciones, Sala de supervivientes y Gran exposición especial.

## Rendimientos decrecientes
PD acumulado 1; 2,5; 4,5; 7 (incrementos 1; 1,5; 2; 2,5) mientras el coste acumulado crece ×[1,5; 2,3; 3,2; 4,2] [E]: el bono por unidad de esfuerzo baja; X3 decrece ×0,8; réplicas R2 < R1; maestría con 3 niveles; tope de bloque 10 pp.
''')

# ── 04 ────────────────────────────────────────────────────────────────────────
W('04-beneficios-reconstrucciones.md', f'''
# 04 · Tabla de beneficios de reconstrucciones I a V

## Regla
`bono_museo_fósil = 12,5 pp (conjuntos históricos, sin cambios) + min({d.TOPE_BDM}, Σ BDM) + min({d.TOPE_SERIES}, Σ series) + min({d.TOPE_REPLICAS}, Σ réplicas)`
- `BDM(montaje, nivel) = {d.U} pp × PD(nivel) × factor`, con PD = I 0 · II 1 · III 2,5 · IV 4,5 · V 7.
- `factor = dificultad × tamaño × rareza`: dificultad Pequeña 0,8 / Mediana 1 / Grande 1,2 / Excepcional 1,5; tamaño Pequeño 0,9 / Mediano 1 / Grande 1,05 / Gigante 1,1; rareza Común 1 / Poco común 1,03 / Rara 1,06 / Muy rara 1,10.
- Σ factor de los 30 montajes = {d.SUMA_F:.3f}; con todos en V, Σ BDM = {d.BDM_V} pp = tope {d.TOPE_BDM} (calibrado para que el tope no morda antes del final).
- **Nivel I no suma** (la receta histórica ya cuenta en conjuntos): evita cobrar dos veces. Los hitos y prestigio globales G01–G07 de D.5 se conservan (máx. +7 prestigio).

## Qué cambia respecto de M1/M2 (E.7)
{Tb(["Aspecto","M1 / M2 (E.7)","D.7"],[["Conjuntos históricos 12,5 pp","Sustituidos","**Conservados**"],["Bono nivel V (30 montajes)","8,171 / 9,882 pp","12,5 + 5,3 = **17,8 pp**"],["T. rex II→III","+0,051 pp","+0,0478 pp BDM (+prestigio y K de hito D.5): pequeño pero sin reemplazar nada"],["Reconoce dificultad/tamaño/rareza","Solo puntos ponderados","Factor explícito 0,58–1,73"],["Duplica avance","—","No: nivel I no suma; series y réplicas son términos distintos"]])}

## Tabla por reconstrucción (pp acumulados)
{Tb(["Montaje","Anatomía","Dif.","Tam.","Rareza","Factor","I","II","III","IV","V"],[[m["id"].replace("_mount",""),m["grupo"],m["dificultad"],m["tamano"],m["rareza"],m["factor"],0,m["bdm_II"],m["bdm_III"],m["bdm_IV"],m["bdm_V"]] for m in d.MONTAJES])}
Incrementos por nivel y las 150 combinaciones (30×5): `09-csv/montajes-bdm.csv`.

## Series anatómicas (+{d.SERIE_III} pp en III y +{d.SERIE_V} pp en V, todos los miembros)
{Tb(["Serie","Miembros","III","V"],[[s["serie"],", ".join(s["miembros"]),s["bono_III"],s["bono_V"]] for s in d.SERIES])}
Total ≈ {d.NS * d.SERIE_V:.2f} pp = tope {d.TOPE_SERIES}. Se cobra solo el escalón más alto alcanzado por serie (III *o* V). *El término de serie ya existía en M1 (0,2 pp por familia en III): aquí **no se duplica**, se reemplaza por esta versión de dos escalones.*

## Efecto por tramos [A][H]
{Tb(["Hito","pp nuevos"],[["Primer montaje en V (T. rex)",f2(d.MONTAJES[0]["bdm_V"])],["10 montajes en III (promedio)",f2(10 * d.U * 2.5 * d.FMED)],["Todos en III",f2(30 * d.U * 2.5 * d.FMED)],["Todos en V",f2(d.BDM_V)]])}
''')

# ── 05 ────────────────────────────────────────────────────────────────────────
W('05-duplicados.md', f'''
# 05 · Utilidad de duplicados

## Principios
1. **Los montajes siguen siendo únicos** [C]. No se permite fabricar esqueletos idénticos ni exponer dos copias.
2. Los duplicados se tratan como **mecánica complementaria con beneficios acumulativos controlados**.

## A. Réplicas didácticas de paleontología (desde nivel III)
- Máximo **2 por montaje** (60 en total). No exponen un segundo esqueleto: se «prestan» a centros educativos, por lo que **no ocupan gabinete**.
- Coste: huellas, garras y dientes (**sin cráneos ni fragmentos**) más £, escalados por tamaño (u = Pequeño 1 … Gigante 4): R1 = {3}+2u huellas, 1+⌊u/2⌋ garras, 1+⌊u/2⌋ dientes, £150u; R2 = ×1,5 materiales y £220u.
- Bono: R1 = {d.REP_R1} pp × factor, R2 = {d.REP_R2} pp × factor; **tope total {d.TOPE_REPLICAS} pp** (nominal {d.REP_TOT} pp).
- Totales a completar todo: {d.REP_HUE} huellas, {d.REP_GAR} garras, {d.REP_DIE} dientes. El excedente mediano de E.7 (394 huellas, 119 garras, 43 dientes) cubre ≈ 68 % de las huellas y 83 % de las garras: es una **meta larga opcional**, no un requisito [A].

{Tb(["Montaje","R1 huellas","R1 garras","R1 dientes","R1 £","R1 pp","R2 huellas","R2 pp"],[[x["id"].replace("_mount",""),x["r1_huellas"],x["r1_garras"],x["r1_dientes"],x["r1_libras"],x["r1_bono"],x["r2_huellas"],x["r2_bono"]] for x in d.REPLICAS])}

## B. Duplicados de coleccionables
- **Estado:** `sobrante = poseídas − expuestas − 1 (protección de la última unidad [C])`.
- **Donación didáctica:** 1 sobrante → K = 25 % del K de primer descubrimiento de su rareza × [1; 0,5; 0,25; 0,1; 0,1] según el orden de donación de **esa pieza**; máximo 5 por pieza. Sin £.
- **Lámina de estudio:** 4 sobrantes de la misma colección → 1 punto de **maestría de colección** (3 niveles, +{d.MAESTRIA_POR_NIVEL} pp cada uno; 32 colecciones → tope {d.TOPE_MAESTRIA} pp).
- **Intercambio** de la Caravana: sin cambios [C].
- Tras completar una colección los sobrantes **siguen siendo útiles** (donación, láminas, intercambio) pero con techo: no existe conversión repetible en £.

## C. Qué no se hace
Venta general, bono por unidad extra, escalado exponencial, fabricación ilimitada. E.7 también los descarta [E].
''')

# ── 06 ────────────────────────────────────────────────────────────────────────
fams = [[fam, ', '.join(lst), sum(c['n'] for c in d.COLS if c['coleccion'] in lst), sum(d.K_PRIMERA[x] for x in lst)] for fam, lst in d.FAMILIAS.items()]
W('06-gabinetes-familias.md', f'''
# 06 · Beneficios por gabinete y familia de colecciones
Respeta los 5 gabinetes, las 32 colecciones y las 431 piezas existentes, sus contenidos e ilustraciones [C]. La obtención híbrida (campo 117, expediciones 108, prospecciones 56, excavaciones 64, comercio 48, observación 38 piezas [C]) no cambia.

## Tres estados de una pieza (UI y reglas)
{Tb(["Estado","Definición","Se pierde","Da"],[["Descubierta","Obtenida alguna vez (registro permanente MEC-01 [C])","Nunca","K de primer descubrimiento; progreso de sello, familia y gabinete"],["Poseída","Unidades en inventario","Al vender/intercambiar/donar","Material de intercambio, donación, láminas"],["Expuesta","Colocada en un gabinete (capacidad 4/8/12/16/20 [C])","Al retirar","Beneficios de MEC-05 y temáticas 3/5/8/12 % (vigentes)"]])}

## Recompensas nuevas [H]
{Tb(["Evento","Recompensa","Notas"],[["Primer descubrimiento de una pieza","K = 10 / 25 / 60 / 150 (rareza 0–3)","Total ≈ "+f"{d.K_PRIMERA_TOTAL:,}".replace(",",".")+" K en todo el catálogo (≈ 11 % del gasto de K de E.7 [A])"],["Colección parcial (50 %)","Etiqueta «en progreso» + 25 % del K del sello","Sin £"],["Colección completa (descubierta)","**Sello de colección**: K = 50 % del K total de la colección; marco visual",""],["Colección expuesta completa","Tema «completa» 12 % (vigente [C])","Requiere capacidad: colecciones ≤ 20 piezas caben en el nivel 5"],["Familia completa (11)","+1 prestigio (máx. 11) y K = suma de sellos × 0,25","Verificar en E.9 que no desplaza visitas [S]"],["Gabinete completo (5)","+2 prestigio, **Maestría de gabinete**: sube en +10/15/25 % el `max` de los beneficios del gabinete al 50/75/100 % descubierto","Los topes de actividad de `ACTIVITIES` no cambian [C]"],["Maestría de colección","Ver 05 (láminas de estudio); tope {d.TOPE_MAESTRIA} pp",""]])}

## Familias (11) [H]
{Tb(["Familia","Colecciones","Piezas","K descubrimiento"],fams)}

## Colecciones y sellos
{Tb(["Colección","Gabinete","Familia","Piezas","Rareza 0/1/2/3","K total","K sello"],[[c["coleccion"],c["gabinete"],d.FAM_DE[c["coleccion"]],c["n"],"/".join(map(str,c["rareza"])),d.K_PRIMERA[c["coleccion"]],d.K_SELLO[c["coleccion"]]] for c in d.COLS])}

## Salas temáticas de paleontología ({d.TOPE_SALAS} pp)
6 salas ({", ".join(d.SALAS)}): se **preparan** una vez (8 huellas + 3 garras, ver 08), cada una +0,15 pp mientras se expone al menos un montaje de la sala. No se suma a las temáticas de coleccionables.
''')

# ── 07 ────────────────────────────────────────────────────────────────────────
W('07-artefactos.md', f'''
# 07 · Matriz de artefactos y funciones
20 artefactos [C] (MEC-06). **Poseer** da registro (K una vez). **Exponer** da la ventaja pasiva. **Usar** solo existe si hay mecánica que lo permita (campo `instrument`/`futureFunction` de MEC-05 [C]).

{Tb(["Artefacto","Eje","Poseer","Exponer","Usar","Estado"],[[a[1],a[2],a[3],a[4],a[5],a[6]] for a in d.ART])}

## Reglas
- Ejes: expediciones, cartografía, interpretación, investigaciones, exposiciones, paleontología; museo y fotografía solo los vigentes.
- **Tope por eje al exponer: ≤ 15 %**; no son multiplicadores económicos equivalentes: cada uno actúa sobre un eje distinto (tiempo, K, probabilidad de validación, capacidad de exposición, coste de réplicas).
- **Ninguno es requisito** de progreso continental ni de otra mecánica; sin objetos obligatorios nuevos.
- Los 3 vigentes (medallón, globo celeste, estereoscopio) no cambian.
- Los efectos «Nueva (E.9)» son **hipótesis** y entran solo si Codex confirma que la mecánica de apoyo existe sin cambiar motor; si no, quedan como etiqueta de registro.
''')

# ── 08 ────────────────────────────────────────────────────────────────────────
W('08-excedentes-paleontologicos.md', f'''
# 08 · Usos de materiales paleontológicos excedentes
Excedente mediano al cierre de la corrida candidata: **{d.EXCED_E7["huellas"]} huellas y {d.EXCED_E7["garras"]} garras** [E]. Los usos son **opcionales**, no alteran probabilidades de fósiles ni garantizan hallazgos raros.

{Tb(["ID","Uso","Tipo","Huellas (máx.)","Garras (máx.)","Recompensa","Repetible"],[[e["id"],e["uso"],e["tipo"],e["huellas"],e["garras"],e["recompensa"],e["repetible"]] for e in d.EXCEDENTES])}

## Absorción [A]
Capacidad de sumidero finito: X1 {d.REP_HUE} huellas + X2 48 + X5 50 + curaduría ≈ {d.REP_HUE + 48 + 50} huellas, **{d.REP_GAR + 18 + 20} garras**; frente a 394/119 de excedente: un jugador no puede completar todo, **elige** (eso es la decisión interesante). X3, X4, X6, X7 son repetibles con cooldown o rendimiento decreciente, así que ningún stock queda «muerto» sin ser obligación.

## Descartado
- Venta general de huellas/garras (inflación de £, pérdida de escasez, E.7).
- Compra de fósiles raros o conversión garantizada a cráneos.
- Cualquier cambio en tasas de excavación o drop de cráneos (aprobadas, inamovibles).
''')

# ── 09 ────────────────────────────────────────────────────────────────────────
W('09-configuracion-estructurada.md', f'''
# 09 · Configuración estructurada
- `09-configuracion-d7.json`: parámetros, topes, 30 montajes, series, réplicas, excedentes, colecciones, familias, artefactos, reconocimiento, etapas, comparación E.7.
- `09-csv/`: `montajes-bdm`, `series`, `replicas`, `excedentes`, `colecciones`, `artefactos`, `reconocimiento`, `etapas`, `comparacion-e7`.
- `datos-motor/`: volcados de solo lectura del motor (`museo-motor.json`, `colecciones-motor.json`); `datos-e7/`: `museo.json` y `tasas.json` de E.7.
- Reproducción: `BAL01_RAIZ=. python3 -I docs/bal01d7/herramientas/build_d7.py` y `emit_d7.py`.

## Topes (pp)
{Tb(["Concepto","Tope"],[["Conjuntos históricos [C]",d.HIST],["BDM montajes II–V",d.TOPE_BDM],["Series",d.TOPE_SERIES],["Réplicas",d.TOPE_REPLICAS],["Salas temáticas",d.TOPE_SALAS],["Maestría de colección",d.TOPE_MAESTRIA],["Reconocimiento (relictos+legendarios)",d.TOPE_RECONOC],["Exposición especial temporal",d.TOPE_TEMPORAL],["**Bloque D.7**",d.TOPE_BLOQUE]])}
''')

W('10-consolidado-excel.md', '''
# 10 · Consolidado Excel
`10-consolidado.xlsx` — hojas: Parametros, Montajes_BDM (fórmulas con lista desplegable de nivel I–V), Series, Replicas, Excedentes, Colecciones, Artefactos, Reconocimiento, Etapas, Comparacion_E7.
En `Montajes_BDM` la columna G se cambia a I–V y la H–I recalculan el BDM con la unidad de `Parametros`; la fila final aplica el tope.
''')

# ── 11 ────────────────────────────────────────────────────────────────────────
W('11-pruebas-e-instrucciones-codex.md', '''
# 11 · Pruebas de aceptación e instrucciones para Codex (BAL-01E.9)

## Pruebas [S]
| ID | Prueba | Criterio |
|---|---|---|
| T01 | Conjuntos históricos | Con montajes de los 3 conjuntos en nivel I el Museo recibe exactamente +12,5 pp |
| T02 | Sin sustitución | Activar el BDM no reduce nunca el total histórico (total ≥ 12,5 pp) |
| T03 | Nivel I no suma al BDM | BDM(I) = 0 para los 30 montajes |
| T04 | Cálculo BDM | 30 montajes en V → 4,5 pp (±0,001) |
| T05 | Tope BDM | Ningún estado supera 4,5 pp |
| T06 | Tope bloque | Con todo activo el bloque D.7 ≤ 10 pp |
| T07 | Series | Un solo escalón por serie, tope 0,8 pp |
| T08 | Réplicas | Máx. 2 por montaje; exige nivel ≥III; no consume cráneos ni fragmentos |
| T09 | Réplica no ocupa gabinete | La capacidad del gabinete no cambia |
| T10 | Unicidad de montajes | Un 2.º montaje sigue rechazado |
| T11 | Excedentes opcionales | Ninguna acción X1–X7 es requisito de otra mecánica |
| T12 | X3 decrece | Recompensa K = 150·0,8ⁿ con mínimo 40 |
| T13 | X7 limitado | 1 por periodo; nunca Raro/Muy raro |
| T14 | Probabilidades | Tasas de fósiles y de cráneos idénticas a la configuración vigente |
| T15 | Primer descubrimiento | K una sola vez por pieza; vender/intercambiar no lo repite |
| T16 | Estados | descubierta/poseída/expuesta se calculan por separado |
| T17 | Sello | Se otorga una vez por colección |
| T18 | Maestría | 3 niveles por colección; tope 1,2 pp |
| T19 | Donación | Máx. 5 por pieza; K decrece |
| T20 | Protección | Nunca se consume la última unidad protegida |
| T21 | Artefactos | Los 3 vigentes no cambian; ninguno bloquea progreso |
| T22 | Reconocimiento | Relictos/legendarios/indicios: aparición y probabilidades idénticas |
| T23 | Colas | Capacidad de colas sin cambios |
| T24 | Migración | Partidas con colecciones antiguas conservan su estado y reciben recompensas retroactivas una vez [P] |
| T25 | Exposición del mes | Cambiarla es gratis; el bono no supera el tope temático |

## Instrucciones para Codex en E.9
1. Implementar M0 + BDM + series + réplicas como **términos aditivos** sobre `museumRate`; no tocar el término de conjuntos.
2. Medir en campañas integrales *con y sin* paleontología si el prestigio global desplaza visitas.
3. Medir absorción real de huellas/garras por X1–X7 en la corrida regular (meta: ≤ 50 % excedente al cierre).
4. Validar que el bloque 10 pp aporta ≤ 12 % del ingreso total (E.7 recomienda no superar el 10 %).
5. Decidir AT-26 (crestas con dientes) antes de activar réplicas de esos 8 montajes.
6. Confirmar mecánicas de apoyo de los artefactos «Nueva (E.9)» antes de implementar; si no existen, dejar solo registro.
7. No usar estos valores como definitivos: son propuestas [S].
''')

# ── 12 ────────────────────────────────────────────────────────────────────────
W('12-riesgos-decisiones.md', '''
# 12 · Riesgos, decisiones pendientes y recomendaciones

## Decisiones del propietario [P]
| ID | Decisión | Recomendación |
|---|---|---|
| D7-P1 | Tope del bloque D.7 (10 pp) y de BDM (4,5 pp) | Aprobar 10 / 4,5; reducir BDM a 3,5 si el ingreso crece más de lo esperado |
| D7-P2 | Réplicas didácticas (duplicados) | Aprobar con tope 1,2 pp; alternativa: omitir y dejar solo X3–X7 |
| D7-P3 | Prestigio por familias (+1 ×11) y gabinetes (+2 ×5) | Aprobar solo si E.9 confirma que no desplaza visitas; si no, sustituir por K |
| D7-P4 | Recompensas retroactivas para partidas existentes | Una vez, en la primera carga; sin pérdida |
| D7-P5 | Funciones «Nueva (E.9)» de artefactos | Implementar solo si la mecánica existe |
| D7-P6 | Exposición del mes (×1,25 temático) | Aprobar; es la única «decisión de mantenimiento» |
| D7-P7 | AT-26: anatomía incompatible | Congelar I–V para 8 montajes o aprobar sustitución anatómica |

## Riesgos
| Riesgo | Impacto | Mitigación |
|---|---|---|
| Exceso de ingreso (techo 52,5 pp) | Inflación de £ | Tope de bloque; medir en E.9 |
| Presión de completismo (30 en V, 32 sellos) | Fatiga | Todo opcional; hitos de corto/medio plazo |
| Réplicas como obligación | Retención negativa | Sin impacto en progreso continental; solo ≈ 1,2 pp |
| Prestigio global desplaza visitas | Desbalance | D7-P3 |
| Artefactos nuevos sin mecánica | Texto vacío | Etiqueta «registro» |
| Complejidad de UI (3 estados + familias) | Comprensibilidad | E.10 de E.7: validar ficha |

## Monetización futura (MON-01)
Se **reserva** sin definir precios, tiendas ni pagos: decoraciones del Museo, diseños alternativos de vitrina, apariencias de gabinete, personalización de exposiciones y comodidades moderadas (p. ej., ordenar/rotar exposiciones). Todo contenido científico, colecciones, reconstrucciones y beneficios D.7 siguen **accesibles gratis**. No se modifica la capacidad de colas vigente.

## Fuera de alcance
Relictos, legendarios e indicios (aparición/probabilidad/localización); tasas de fósiles; costes de niveles; motor; `main`; `www`; APK.

## Recomendaciones
1. Aprobar D7-P1/P2/P4. 2. E.9 implementa M0+BDM con feature flag. 3. Resolver D7-P3 con datos.
''')

W('00-indice.md', '''
# 00 · Índice BAL-01D.7 — El Museo y sus sistemas de progresión
Entregables 1–12 (nombres de archivo equivalentes):
1 `01-informe-ejecutivo` · 2 `02-auditoria-museo` · 3 `03-propuesta-progresion` · 4 `04-beneficios-reconstrucciones` · 5 `05-duplicados` · 6 `06-gabinetes-familias` · 7 `07-artefactos` · 8 `08-excedentes-paleontologicos` · 9 `09-configuracion-estructurada` (+ `09-configuracion-d7.json`, `09-csv/`) · 10 `10-consolidado-excel` (+ `10-consolidado.xlsx`) · 11 `11-pruebas-e-instrucciones-codex` · 12 `12-riesgos-decisiones`.
Apoyo: `herramientas/` (generadores), `datos-motor/`, `datos-e7/`.
''')
print('docs ok')
