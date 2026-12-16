# -*- coding: utf-8 -*-
"""Documentos 00–10 de BAL-01D.5."""
import os, sys, math
sys.path.insert(0, os.path.dirname(__file__))
from d5_final import *
OUT = os.path.join(RAIZ, 'docs/bal01d5')
def W(n,t): open(os.path.join(OUT,n),'w',encoding='utf-8').write(t.strip()+'\n')
def Tb(head,rows):
    s='| '+' | '.join(head)+' |\n|'+'|'.join('---' for _ in head)+'|\n'
    for r in rows: s+='| '+' | '.join(str(x).replace('|','/').replace('\n',' ') for x in r)+' |\n'
    return s
LEY = "Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario."
CAB = "> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.\n\n"+LEY+"\n\n"
def fmtq(d, ab=True):
    AB = {'fossil_fragment':'frag','fossil_tooth':'dient','fossil_skull':'crán','fossil_track':'huel','fossil_claw':'garr','river_pebble':'pied'}
    return ', '.join('%s ×%s' % ((AB.get(k) if ab and k in AB else NOM.get(k,k)), v) for k, v in d.items()) or '—'
def n0(x): return ('%d' % round(x))
CR = {m: dificultad(m) for m in MONTAJES}
TOT = pool('progresiva'); TOTA = {c: pool(c) for c in CURVAS}
LIM = {n: excav_limitante(TOT[n]) for n in NIV}
PERF = {'Casual':1,'Regular':3,'Intensivo':6}   # excavaciones por día [H]
def meses(exc, porDia): return round(exc/porDia/30.4, 1)

# 01 ----------------------------------------------------------------------------------------------
stock, inm = inmediatas()
stock_f = f"{E5B['fragmentos']/7:.0f} fragmentos y {E5B['dientes']/7:.0f} dientes"
W('01-informe-ejecutivo.md', "# 01 · Informe ejecutivo\n\n"+CAB+f"""
Base: último commit propio `41ddcd0f` (D.4) y referencia E.5B de Codex `b4a238ca` (leída sin tocar su rama).

## Qué se propone

1. **Diez yacimientos especializados** [H] por continente, periodo y tipo de fósil, con perfiles de probabilidad **neutros en valor de escasez** (no alteran el motor ni los valores efectivos): fragmentos y cráneo no cambian; dientes, huellas y garras se reponderan por yacimiento y un hallazgo particular (1,5 %) entrega un componente asociado.
2. **Treinta reconstrucciones clasificadas** por grupo, tamaño, dificultad y rareza: {sum(1 for m in MONTAJES if CR[m]=='Pequeña')} pequeñas, {sum(1 for m in MONTAJES if CR[m]=='Mediana')} medianas, {sum(1 for m in MONTAJES if CR[m]=='Grande')} grandes y {sum(1 for m in MONTAJES if CR[m]=='Excepcional')} excepcionales. El tamaño del animal no decide la dificultad (el Archaeopteryx mide 0,5 m y es mediano por sus tres impresiones de pluma).
3. **Niveles I–V** para las 30 muestras (**150 hitos**), con requisitos acumulados no decrecientes y coste incremental. El nivel I es la receta histórica sin encarecer. Curva recomendada: **progresiva modulada por dificultad** (×1 → ×4,2 en estructura, la mitad en piezas raras).
4. **Piezas existentes**: ningún componente nuevo. Los niveles III–V añaden componentes ya presentes (vértebras, costillas, cuernos, impresiones, cráneos) solo donde la anatomía lo permite.
5. **Excavaciones especializadas** por investigación: cinco orientaciones (dentición, huellas, garras, craneal, componentes). Ninguna es superior a la normal por coste; ninguna garantiza un hallazgo.
6. **Beneficio del Museo acotado**: bono aditivo con tope **+10 %** (puntos ponderados por dificultad + series anatómicas); no se multiplica entre muestras. Prestigio solo por **7 hitos globales** (máx. +7), nunca por material.
7. **Compatibilidad**: toda reconstrucción histórica se reconoce como nivel I sin cobrar de nuevo; los montajes son únicos, así que no existen duplicados que convertir.

## Cifras de referencia [A][H][S]

| Concepto | Valor |
|---|---|
| Recetas del motor | 44 = 14 componentes + 30 reconstrucciones |
| Coste expandido de las 30 reconstrucciones en nivel I | {TOT['I']['fossil_fragment']:.0f} fragmentos, {TOT['I']['fossil_tooth']:.0f} dientes, {TOT['I']['fossil_skull']:.0f} cráneos, {TOT['I']['fossil_track']:.0f} huellas, {TOT['I']['fossil_claw']:.0f} garras |
| Excavaciones limitantes (solo excavaciones, rendimiento medio) | I: {LIM['I']:.0f} · III: {LIM['III']:.0f} · V: {LIM['V']:.0f} |
| Meses para nivel I completo (3 excavaciones/día) | {meses(LIM['I'],3)} |
| Meses para nivel V completo (3 excavaciones/día) | {meses(LIM['V'],3)} (6/día: {meses(LIM['V'],6)}) |
| Reconstrucciones asequibles con la existencia media previa a Norteamérica | {len(inm)}: {', '.join(inm)} |
| Bono máximo paleontológico del Museo | +{100*TOPE_PALEO:.0f} % (aditivo, con tope) |

## Hallazgo clave

El ejemplo del propietario (×10 del nivel I al V) aplicado a las 30 especies exigiría **{TOTA['completismo']['V']['fossil_fragment']:.0f} fragmentos y {excav_limitante(TOTA['completismo']['V']):.0f} excavaciones** limitantes (≈{meses(excav_limitante(TOTA['completismo']['V']),3)} meses a 3 por día): incompatible con un completismo de 12–18 meses. Con la curva recomendada son {excav_limitante(TOT['V']):.0f} excavaciones (≈{meses(LIM['V'],3)} meses). Los cráneos del nivel V ({TOT['V']['fossil_skull']:.0f} en total) y los dientes ({TOT['V']['fossil_tooth']:.0f}) son los materiales limitantes en paralelo con los fragmentos.

## Restricciones respetadas

No se modificó el motor ni se implementaron reconstrucciones, no se alteraron probabilidades efectivas, no se amplió el catálogo, no se tocó la mecánica de relictos y no se diseñó monetización de contenido paleontológico.

## Decisiones D5 tomadas

D5-01 especialización neutra en escasez · D5-02 licencia de diseño documentada por yacimiento · D5-03 dificultad por excavaciones limitantes, no por tamaño · D5-04 nivel I = receta histórica · D5-05 requisitos acumulados con incremento · D5-06 curva progresiva modulada · D5-07 solo componentes existentes · D5-08 calidad = nivel, no crecimiento del animal · D5-09 una muestra principal por especie, sin duplicados · D5-10 bono aditivo con tope +10 % · D5-11 prestigio solo por 7 hitos globales · D5-12 orientaciones por investigación, sin garantía · D5-13 sobrantes hacia curaduría y componentes · D5-14 todo alcanzable jugando.
""")

# 02 ----------------------------------------------------------------------------------------------
W('02-auditoria-paleontologica.md', "# 02 · Auditoría paleontológica actual\n\n"+CAB+"""
Método: lectura del código y de las tablas mediante el arnés de pruebas en modo lectura; los volcados están en `datos-motor/`.

## Inventario [C]

"""+Tb(['Elemento','Estado en el motor','Referencia'],[
 ('Yacimientos','10 con `seconds`, `money`, `knowledge`, `fragments[lo,hi]`, `tooth`, `track`, `claw`, `skull`','`MUSEUM_DIG_SITES`'),
 ('Recetas','44: 14 componentes y 30 reconstrucciones (`unique:true`)','`MUSEUM_FOSSIL_RECIPES`, `app.js:3765`'),
 ('Materiales básicos','Fragmento, diente, cráneo, huella, garra, piedra de río (y ámbar, sin receta)','`ITEMS`'),
 ('Fabricación','`craftMuseumFossil(id, qty)`: consume `requires`; si `unique`, marca `collections[id]=true` y rechaza repetir','`app.js:4028`'),
 ('Exposición','`displays["collection:id"]`, por defecto expuesta (`!== false`)','`app.js:4190`'),
 ('Ingreso del Museo','Solo por animales (`exhibitIncome`: 0,16–0,50) × (1 + economía + medallón + conjuntos fósiles + curaduría + …)','`app.js:4462`'),
 ('Conjuntos fósiles','3: Dinosaurios contrastados (+5 %), Galería de esqueletos (+5 %), Cráneos y defensas fósiles (+2,5 %)','`MUSEUM_FOSSIL_SETS`'),
 ('Curaduría','3 proyectos (1, 2 y 3 puntos; tope 20 puntos = +20 %)','`MUSEUM_CURATORIAL_PROJECTS`'),
 ('Modalidades de excavación','Normal; Profunda (nivel III: ×2 coste y duración, +2 fragmentos, 2.ª tirada de diente); Especial (nivel V: ×1,5, huella garantizada)','`mec02-camp.js:60–62`'),
 ('Investigaciones','`paleontologia_1–3` (tirada extra por viaje), `excavaciones_1` (2 yacimientos, +1 fragmento), `preparacion_fosiles_1` (+10 pp huellas, +5 pp garras)','`app.js:2159–2167`'),
 ('Equipamiento','Ningún objeto equipable afecta a las excavaciones','`ITEMS`'),
 ('Persistencia','`state.museum.collections` (mapa de booleanos), `excavations`, `excavationSettled`, `excavationHistory` (12), `excavationsCompleted`','`app.js:3900–3960`'),
 ('Prestigio por reconstrucciones','**No existe**: solo aparece +1 por otras vías; BAL-01D.2 lo propuso pero no se implementó','búsqueda en `app.js` y `mec0*.js`'),
 ('Plazas de exposición','Las reconstrucciones no consumen plazas de gabinete en el código revisado','`MUSEUM_LEVELS`'),
])+f"""
## Hallazgos

1. **Los montajes son únicos** [C]: `craftMuseumFossil` rechaza una segunda copia, de modo que no existen reconstrucciones duplicadas en ninguna partida; solo pueden sobrar **componentes** (apilables).
2. **Las reconstrucciones no pagan por sí mismas**: su efecto en el ingreso es indirecto, vía tres conjuntos históricos. Un nivel I–V debe aportar beneficio por un canal nuevo y acotado.
3. **Seis reconstrucciones exigen cráneo**: Tyrannosaurus, Triceratops, Espinosaurio, Iguanodonte, Paquicefalosaurio y Carnotauro; las otras 24 no.
4. **Incoherencias heredadas** [C]: la cresta craneal (`fossil_cranial_crest`) exige un diente, y por eso Oviraptor, Pteranodon y Quetzalcoatlus (especies sin dientes) lo requieren de forma indirecta. Se conservan en el nivel I y los niveles II–V no añaden dientes a estas especies.
5. **Excavaciones**: la liquidación es manual; D.4 propone automatizarla (`docs/bal01d4/`).
6. Ocho yacimientos exigen la investigación de su continente (`africa_1`, `norteamerica_1`, `asia_1`, `sudamerica_1`, `oceania_1`); solo Islas Británicas y Alpes no exigen ninguna.

## Valores históricos frente a propuestas

Todo lo de esta sección es **histórico [C]**. Las propuestas empiezan en el doc 05.
""")

# 03 ----------------------------------------------------------------------------------------------
ing_rows = []
for b in ['fossil_fragment','fossil_tooth','fossil_skull','fossil_track','fossil_claw','river_pebble']:
    ing_rows.append((NOM[b],'Material básico', f"{RENDIMIENTO[b]:.4f}" if b in RENDIMIENTO else '—', f"{1/RENDIMIENTO[b]:.1f}" if b in RENDIMIENTO else '—', sum(1 for r in RECETAS if b in expandir(r['requires']))))
W('03-inventario-ingredientes.md', "# 03 · Inventario de ingredientes\n\n"+CAB+"""
**Materiales básicos**: se obtienen del mundo. **Componentes fabricados**: se hacen en el Taller del Museo a partir de básicos u otros componentes. No se deben confundir al calcular costes.

## Materiales básicos [C][A]

"""+Tb(['Material','Tipo','Rendimiento medio por excavación normal','Excavaciones por unidad','Recetas que lo usan (expandido)'],ing_rows)+"""
El rendimiento es la media de los diez yacimientos (fragmentos: punto medio del rango). El ámbar fósil no interviene en ninguna receta.

Otras fuentes sin cambios: expediciones (investigaciones Paleontología I–III), búsqueda manual y automática (tasas efectivas de E.5B, ver `docs/bal01e5b/probabilidades.csv`) y recompensas.

## Componentes fabricados [C]

"""+Tb(['Componente','Receta','Expandido','Usado por (reconstrucciones)'],[(NOM[c], fmtq(REC[c]['requires'],False), fmtq(expandir(REC[c]['requires'])), sum(1 for m in MONTAJES if c in expandir(REC[m]['requires']) and c in REC[m]['requires']) ) for c in COMPONENTES])+"""
«Usado por» cuenta las reconstrucciones que lo piden de forma directa. Los componentes más compartidos son el hueso corto y el hueso largo: son los que justifican «componentes compartidos» (decisión 3 del propietario) sin crear ingredientes por especie.
""")

# 04 ----------------------------------------------------------------------------------------------
rows = []
for r in RECETAS:
    e = expandir(r['requires'])
    rows.append((r['id'], r['name'], 'reconstrucción' if r.get('unique') else 'componente', fmtq(r['requires'], False), fmtq(e)))
W('04-recetas-historicas.md', "# 04 · Recetas históricas exactas\n\n"+CAB+"""
Tabla íntegra de `MUSEUM_FOSSIL_RECIPES` [C]. «Directa» lista los ingredientes de primer orden (pueden ser componentes). «Expandida» los reduce a materiales básicos (frag = fragmento, dient = diente, crán = cráneo, huel = huella, garr = garra, pied = piedra de río).

"""+Tb(['Id','Nombre','Tipo','Receta directa','Expandida'],rows))

# 05 ----------------------------------------------------------------------------------------------
W('05-matriz-diez-yacimientos.md', "# 05 · Matriz de los diez yacimientos\n\n"+CAB+"\n## Valores históricos [C]\n\n"+Tb(['Yacimiento','Región','Continente','£','K','Segundos','Fragmentos','Diente','Huella','Garra','Cráneo','Investigación'],[(s['name'],s['regionName'],s['continent'],s['money'],s['knowledge'],s['seconds'],'%d–%d'%tuple(s['fragments']),s['tooth'],s['track'],s['claw'],s['skull'],s.get('reqResearch','(base)')) for s in SITIOS])+"""
Desde Norteamérica [P]: las Excavaciones se desbloquean al visitar Norteamérica; a partir de entonces **todos los yacimientos de los continentes visitados** están disponibles, incluidos los tempranos de Europa, Asia y África.

## Especialización propuesta [H]

"""+Tb(['Yacimiento','Periodos','Predominante','Secundario','Raros','Hallazgo particular','Reconstrucciones relevantes'],[(s['name'],YAC[s['id']]['periodos'],YAC[s['id']]['pred'],YAC[s['id']]['sec'],YAC[s['id']]['raro'],YAC[s['id']]['part'][1],', '.join(corto(x) for x in MONTAJES if corto(x) in YAC[s['id']]['rel'])) for s in SITIOS])+"""
## Modalidades, coste, duración e investigaciones

"""+Tb(['Yacimiento','Normal','Profunda (III)','Especial (V)','Orientaciones','Investigaciones relacionadas'],[(s['name'],f"£{s['money']} · {s['seconds']//60} min","×2 coste y duración","×1,5 coste y duración","Todas, según investigación",', '.join(filter(None,[s.get('reqResearch'),'excavaciones_1','paleontologia_1–3']))) for s in SITIOS])+"""
Costes y duraciones **no cambian** (valores históricos). Las orientaciones aplican los multiplicadores del doc 17 sobre ellos.
""")

# 06 ----------------------------------------------------------------------------------------------
cv = costes_yacimiento()
W('06-especializacion-geologica.md', "# 06 · Especialización geológica\n\n"+CAB+"""
Los nombres históricos de los yacimientos designan **regiones amplias**, no excavaciones reales concretas. Este documento separa los **datos científicos** (periodo, localidades reales según las fichas del motor) de la **licencia de diseño** (qué región sirve a qué reconstrucción). No se afirma ninguna asociación geológica que no exista.

## Identidad y licencias

"""+Tb(['Yacimiento','Identidad geológica','Periodos','Licencia de diseño'],[(s['name'],YAC[s['id']]['ident'],YAC[s['id']]['periodos'],YAC[s['id']]['licencia']) for s in SITIOS])+"""
## Asociaciones sólidas frente a licencias

| Reconstrucción | Localidad real (ficha del motor) | Yacimiento del juego | Calidad de la asociación |
|---|---|---|---|
| Plesiosaurus, Ichthyosaurus, Iguanodon, Baryonyx | Sur de Inglaterra, Reino Unido | Islas Británicas | Sólida |
| Archaeopteryx, Pterodactylus, Compsognathus | Calizas de Baviera y sureste de Francia | Alpes | Sólida con licencia de nombre |
| Spinosaurus | Egipto y Marruecos | Namib | Solo continental |
| Dinosaurios del Gobi (Velociraptor, Gallimimus, Oviraptor, Therizinosaurus) | Mongolia y norte de China | Anatolia, Siwalik | Solo continental |
| Carnotaurus | Chubut (Patagonia) | Andes, Punta Alta | Solo continental |
| 17 reconstrucciones norteamericanas | Formación Morrison, Alberta, Montana, Texas, Kansas… | Columbia Británica | Solo continental |

Oceanía no tiene ninguna reconstrucción asociada: sus dos yacimientos aportan materiales genéricos y perfiles marinos o aviares.

## Razones para volver a los yacimientos tempranos (B2)

Las investigaciones y las rutas tempranas **no se penalizan**. El coste por unidad de valor de escasez [A] es mucho menor en los yacimientos tempranos:

"""+Tb(['Yacimiento','£ por excavación','Valor de escasez por excavación','£ por unidad de valor','Segundos por unidad'],[(c['id'],c['libras'],c['valor'],c['libras_por_valor'],c['segundos_por_valor']) for c in cv])+"""
Las Islas Británicas y los Alpes cuestan una cuarta parte por unidad de valor que Columbia Británica y rinden casi lo mismo por unidad de tiempo; además:

1. **Garras marinas y de ornitópodos** se favorecen en Islas Británicas (+30 % del reparto de garras).
2. **Impresiones de pluma** y huellas en los Alpes (+50 % de huellas dentro del presupuesto neutro) para Archaeopteryx, Compsognathus y los dromeosáuridos.
3. **Hallazgos particulares** (aletas óseas en Islas Británicas, impresiones de pluma en los Alpes, vela fósil en el Namib).
4. Los yacimientos tempranos son **más baratos**: sirven al jugador con pocas libras o con pocas sesiones.

El jugador tiene razones para volver; los más recientes ofrecen mayor volumen por excavación, no mayor eficiencia.
""")

# 07 ----------------------------------------------------------------------------------------------
pr = []
for s in SITIOS:
    b, n = probs_propuestas(s); y = YAC[s['id']]
    pr.append((s['name'], f"{b['tooth']} → {n['tooth']}", f"{b['track']} → {n['track']}", f"{b['claw']} → {n['claw']}", s['skull'], f"{PART_PROB*100:.1f} % · {y['part'][1]}"))
W('07-matriz-probabilidades.md', "# 07 · Matriz de probabilidades propuestas\n\n"+CAB+f"""
**No se alteran probabilidades efectivas**: esta matriz es una propuesta que Codex simula antes de cualquier integración.

## Regla de neutralidad [A]

Para cada yacimiento: fragmentos y cráneo **no cambian**. Dientes, huellas y garras se multiplican por un perfil y luego se reescalan para conservar la suma de sus valores de escasez (cada tasa dividida por la tasa media de los diez yacimientos). Un yacimiento no se vuelve más generoso en total; solo cambia **qué** entrega.

"""+Tb(['Yacimiento','Diente','Huella','Garra','Cráneo (sin cambio)','Hallazgo particular'],pr)+f"""
Hallazgo particular [H]: una tirada del {PART_PROB*100:.1f} % por excavación normal entrega un componente ya fabricado de los existentes (aleta, impresión de pluma, hueso hueco, vela, cuerno, costilla, garra). Valor esperado ≈ {PART_PROB*3:.2f} fragmentos-equivalentes por excavación frente a 5,45 de rendimiento: **no altera el ritmo**; solo añade emoción.

## Hallazgos tempranos (referencia E.5B) [E]

Siete partidas regulares, día 45, antes de la primera visita a Norteamérica:

"""+Tb(['Material','Total','Por partida'],[('Fragmentos',E5B['fragmentos'],round(E5B['fragmentos']/7,1)),('Dientes',E5B['dientes'],round(E5B['dientes']/7,1)),('Huellas',E5B['huellas'],round(E5B['huellas']/7,1)),('Ámbares',E5B['ambares'],round(E5B['ambares']/7,2)),('Garras',E5B['garras'],round(E5B['garras']/7,2)),('Cráneos',E5B['craneos'],0)])+f"""
- **No se concluye que la probabilidad de cráneo previa sea cero**: con {E5B['encuentros_auto']:,} encuentros automáticos, {E5B['manuales']:,} manuales y {E5B['viajes']:,} viajes, E.5B estima ≈{E5B['craneos_esperados']} cráneos esperados y comprueba mediante una prueba dirigida que un cráneo se acredita antes de viajar. Cero observados es poco probable pero posible (≈{math.exp(-E5B['craneos_esperados'])*100:.1f} % bajo independencia con ese esperado [A]).
- **¿Anticipan la paleontología sin completar demasiados montajes?** Con la existencia media por partida ({stock_f}) alcanza para **{len(inm)} reconstrucciones pequeñas de nivel I** al desbloquear Excavaciones: {', '.join(inm)} [A]. El resto exige excavar. Es un comienzo suave y no un salto de contenido.
- No se aplica ningún filtro histórico adicional ni límite de inventario: se respeta el trabajo de Codex.
- La visita a Norteamérica restaura las tasas completas (E.5B).

## Los cráneos tras Norteamérica

Con la tasa media de 1,98 % por excavación, un cráneo requiere en media 50,5 excavaciones; el percentil 90 de la geometría es ≈{math.log(10)/RENDIMIENTO['fossil_skull']:.0f} excavaciones [A]. Los cráneos **no están garantizados** en ninguna modalidad (doc 17).
""")

# 08 ----------------------------------------------------------------------------------------------
rows = []
for m in MONTAJES:
    k = corto(m); e = exp_receta(m)
    rows.append((m, FICHAS[m]['scientificName'], grupo(m), ANAT[k], PERIODO[m], CONT[k], TAM[k], tamano(m), CR[m], rareza(e), fmtq(REC[m]['requires'],False), fmtq(e), ', '.join(yacimientos_relevantes(m))))
W('08-catalogo-30-reconstrucciones.md', "# 08 · Catálogo de las treinta reconstrucciones\n\n"+CAB+"""
Se preservan los 30 identificadores y la receta de nivel I [C]. Periodo, grupo y continente proceden de las fichas del motor; el tamaño en metros es el punto medio redondeado de la ficha (envergadura para pterosaurios). **No se añade ninguna especie.**

"""+Tb(['Id','Género','Grupo','Anatomía','Periodo','Continente','m','Tamaño','Dificultad','Rareza','Receta I','Expandida I','Yacimientos relevantes'],rows)+"""
Anatomía = clase usada para decidir qué piezas especializadas admite cada especie (doc 10). Continente: NA Norteamérica, EU Europa, AS Asia, AF África, SA Sudamérica.
""")

# 09 ----------------------------------------------------------------------------------------------
orden = sorted(MONTAJES, key=lambda m: excav_limitante(exp_receta(m)))
W('09-clasificacion-dificultad.md', "# 09 · Clasificación por dificultad\n\n"+CAB+"""
**Criterio [A][H]**: excavaciones limitantes del nivel I = máximo, entre los materiales, de «cantidad ÷ rendimiento medio por excavación». Refleja disponibilidad, rareza y número de excavaciones, no el tamaño.

| Categoría | Excavaciones limitantes (nivel I) |
|---|---|
| Pequeña | ≤ 6 |
| Mediana | 6–15 |
| Grande | 15–30 |
| Excepcional | ≥ 30 (exige un cráneo) |

"""+Tb(['Reconstrucción','Tamaño','Dificultad','Excavaciones limitantes I','Material limitante','Rareza'],[(corto(m), tamano(m)+' ('+str(TAM[corto(m)])+' m)', CR[m], round(excav_limitante(exp_receta(m)),1), CORTO[max(((k,q/RENDIMIENTO[k]) for k,q in exp_receta(m).items() if k in RENDIMIENTO), key=lambda x:x[1])[0]], rareza(exp_receta(m))) for m in orden])+"""
## Ejemplos de que el tamaño no decide

- **Archaeopteryx** (0,5 m, el más pequeño): *Mediana*, porque exige tres impresiones de pluma (huellas).
- **Therizinosaurus** (9–10 m): *Grande* por dos garras, no por su tamaño.
- **Brachiosaurus** (≈20 m): *Mediana*: solo requiere fragmentos (abundantes).
- **Pachycephalosaurus** (4–5 m): *Excepcional* por llevar cráneo.

## Reglas anatómicas de coherencia

Las piezas añadidas en los niveles II–V se limitan a la anatomía de cada clase (doc 10): ningún cuerno a especies sin cuernos, ninguna pluma a las que no la tuvieron, ninguna aleta a las terrestres y ningún diente a las especies que carecían de ellos (Gallimimus, Oviraptor, Therizinosaurus, Pteranodon, Quetzalcoatlus).
""")

# 10 ----------------------------------------------------------------------------------------------
cmp_rows = []
for cv_ in CURVAS:
    t = TOTA[cv_]
    cmp_rows.append((cv_, ' / '.join(str(x) for x in CURVAS[cv_]), n0(t['III']['fossil_fragment']), n0(t['V']['fossil_fragment']), n0(excav_limitante(t['III'])), n0(excav_limitante(t['V'])), meses(excav_limitante(t['V']),3), meses(excav_limitante(t['V']),6)))
W('10-modelo-desarrollo.md', "# 10 · Modelo de desarrollo I–V\n\n"+CAB+"""
## Concepto [P]

Cada una de las 30 reconstrucciones tiene una **muestra principal** que sube de nivel con materiales:

"""+Tb(['Nivel','Nombre orientativo','Significado'],[(n,NOMBRE_NIVEL[n],t) for n,t in zip(NIV,['Receta histórica','Más piezas estructurales','Se incorporan piezas especializadas','Más piezas y una pieza de gran rareza si procede','Nivel máximo; incluye cráneo cuando la anatomía lo permite'])])+"""
La mejora representa **calidad, integridad y valor científico** de la exposición; **no** el crecimiento del animal. Nivel máximo V; sin nivel VI.

## Reglas

1. **Nivel I = receta histórica** sin encarecer; si una receta tuviera un fallo, se documenta y se conserva (doc 02).
2. **Requisitos acumulados**: por componente son crecientes o iguales; nunca se reducen cantidades ya aportadas.
3. **Coste incremental** = acumulado del nivel − acumulado del nivel previo; no se vuelve a cobrar lo ya incorporado.
4. **Escalado diferenciado** [H]: las piezas estructurales (huesos, vértebras, costillas, placas) usan el multiplicador de la curva; las piezas de materiales raros (cuernos, crestas, velas, impresiones, garras y dientes sueltos) usan la mitad del incremento; **los cráneos nunca se multiplican** (siguen siendo uno).
5. **Piezas nuevas** entre III y V solo si la anatomía de la clase las admite; no se crean ingredientes nuevos.
6. **Modulación por dificultad**: las pequeñas ×1,2 sobre el incremento, las medianas ×1,0, las grandes ×0,9 y las excepcionales ×0,8, de modo que las ya costosas no se vuelvan inalcanzables.

## Comparación de curvas (30 reconstrucciones, excavaciones limitantes) [A][S]

"""+Tb(['Curva','Multiplicadores I–V','Fragmentos III','Fragmentos V','Exc. limitantes III','Exc. limitantes V','Meses V (3/día)','Meses V (6/día)'],cmp_rows)+"""
- **Moderada** (×3): alcanzable, pero poco «proyecto»: el nivel V es un 3,2× el nivel I.
- **Progresiva** (×4,2, modulada): I y II relativamente alcanzables; IV y V son proyectos de medio y largo plazo. **Recomendada.**
- **Completismo avanzado** (×10, el ejemplo del propietario): exige ≈{:.0f} fragmentos y ≈{:.0f} excavaciones solo para la estructura; inviable para las 30 en 12–18 meses.

Sensibilidad: con `n_montaje_na` (−15 % de fragmentos) los fragmentos del nivel V bajarían a ≈{:.0f}.
""".format(TOTA['completismo']['V']['fossil_fragment'], excav_limitante(TOTA['completismo']['V']), TOT['V']['fossil_fragment']*0.85)+"""
## Totales de la curva recomendada

"""+Tb(['Nivel','Fragm.','Dientes','Cráneos','Huellas','Garras','Piedras','Excavaciones limitantes','Excavaciones totales'],[(n,n0(TOT[n].get('fossil_fragment',0)),n0(TOT[n].get('fossil_tooth',0)),n0(TOT[n].get('fossil_skull',0)),n0(TOT[n].get('fossil_track',0)),n0(TOT[n].get('fossil_claw',0)),n0(TOT[n].get('river_pebble',0)),n0(excav_limitante(TOT[n])),n0(excav_total(TOT[n]))) for n in NIV])+"""
## Dificultad por reconstrucción

La dificultad de cada nivel combina disponibilidad (qué material limita), rareza, número de yacimientos relevantes, tiempo de excavación, coste de fabricación y utilidad museística. El detalle por reconstrucción y nivel está en el doc 11 y en `23-csv/niveles.csv`.

## Especialistas añadidos (ejemplo: Velociraptor, curva progresiva)

"""+Tb(['Nivel','Acumulado','Incremento'],[(n, fmtq(nivel_requisitos('velociraptor_mount')[n],False), fmtq(incremental(nivel_requisitos('velociraptor_mount'))[n],False)) for n in NIV])+"""
Compárese con el ejemplo hipotético del propietario (10/10/1/2 → 100/100/10/10/10/1): ilustra la intención, no es una receta aprobada. La receta real de nivel I del Velociraptor es mucho menor (5 huesos cortos, 3 huesos huecos, 1 impresión de pluma).
""")
print('A OK')
