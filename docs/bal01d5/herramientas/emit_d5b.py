# -*- coding: utf-8 -*-
"""Documentos 11–28 y 00 de BAL-01D.5."""
import os, sys, math
sys.path.insert(0, os.path.dirname(__file__))
from emit_d5a import *   # reutiliza W, Tb, CAB, TOT, etc. (regenera 01–10 de forma idempotente)
RN = {m: nivel_requisitos(m) for m in MONTAJES}
INC = {m: incremental(RN[m]) for m in MONTAJES}
EXPA = {m: {n: expandir(RN[m][n]) for n in NIV} for m in MONTAJES}
EXPI = {m: {n: expandir(INC[m][n]) for n in NIV} for m in MONTAJES}
# 11 -----------------------------------------------------------------------------------------------
rows = []
for m in MONTAJES:
    for n in NIV:
        rows.append((f"{corto(m)}_{n}", NOM[m], n, NOMBRE_NIVEL[n], round(excav_limitante(EXPA[m][n]),1), round(excav_limitante(EXPI[m][n]),1), f"{100*K_PUNTO*PTS[n]*PESO[CR[m]]:.3f} %"))
W('11-matriz-150-hitos.md', "# 11 · Matriz de 150 hitos de desarrollo\n\n"+CAB+"""
30 reconstrucciones × 5 niveles = **150 hitos de nivel** (no son 150 especies). Cada fila lleva identificador, excavaciones limitantes acumuladas y del incremento, y el bono de ingreso del hito. Requisitos completos: docs 12–14 y `23-csv/niveles.csv`; el JSON los trae todos en `22-configuracion-d5.json`.

"""+Tb(['Id','Reconstrucción','Nivel','Nombre','Exc. limitantes acumuladas','Exc. limitantes del incremento','Bono de ingreso'],rows))
# 12 / 13 / 14 -------------------------------------------------------------------------------------
def tabla_niv(fuente, fn=fmtq):
    r = []
    for m in MONTAJES:
        r.append([corto(m), CR[m]] + [fn(fuente[m][n]) for n in NIV])
    return Tb(['Reconstrucción','Dificultad']+[f'Nivel {n}' for n in NIV], r)
W('12-costes-acumulados.md', "# 12 · Costes acumulados\n\n"+CAB+"""
Requisitos **acumulados** de cada nivel (lo que contiene la muestra en total). El nivel I coincide exactamente con la receta histórica (comprobado en la generación). Cantidades de componentes, no de materiales básicos (doc 14).

"""+tabla_niv(RN, lambda d: fmtq(d, False)))
W('13-costes-incrementales.md', "# 13 · Costes incrementales\n\n"+CAB+"""
Coste de **subir** de nivel = acumulado − acumulado previo. El nivel I es la receta histórica completa; los niveles II–V solo cobran la diferencia.

"""+tabla_niv(INC, lambda d: fmtq(d, False)))
W('14-costes-expandidos.md', "# 14 · Costes expandidos a materiales básicos\n\n"+CAB+"""
Acumulado expandido por nivel: frag = fragmento, dient = diente, crán = cráneo, huel = huella, garr = garra, pied = piedra de río. Los componentes fabricados se reducen a materiales básicos.

"""+tabla_niv(EXPA)+"""
## Totales de las 30 por nivel y curva [A]

"""+Tb(['Curva','Nivel','Fragm.','Dientes','Cráneos','Huellas','Garras','Exc. limitantes'],[(c,n,n0(TOTA[c][n].get('fossil_fragment',0)),n0(TOTA[c][n].get('fossil_tooth',0)),n0(TOTA[c][n].get('fossil_skull',0)),n0(TOTA[c][n].get('fossil_track',0)),n0(TOTA[c][n].get('fossil_claw',0)),n0(excav_limitante(TOTA[c][n]))) for c in CURVAS for n in NIV]))
# 15 beneficios -----------------------------------------------------------------------------------
tot, nser = resumen_beneficios()
W('15-beneficios-museisticos.md', "# 15 · Beneficios museísticos\n\n"+CAB+f"""
Referencia que se conserva: la tarifa por minuto del Museo (E.5B no la altera). Las reconstrucciones hoy no pagan por sí mismas [C] (doc 02).

## Tres modelos comparados

| Modelo | Fórmula | Techo con 30 en nivel V | Riesgo | Dictamen |
|---|---|---|---|---|
| A. Incremento aditivo con tope (recomendado) | Σ puntos(nivel) × peso(dificultad) × k, suma al multiplicador del Museo | +{100*tot['V']:.1f} % antes de series; tope **+{100*TOPE_PALEO:.0f} %** | Bajo | **Adoptar** |
| B. Multiplicador moderado por muestra | ×(1 + 0,5 %·nivel) por muestra | ×(1,025)³⁰ ≈ ×2,1 | Se acumula de forma exponencial entre 30 muestras | Descartar |
| C. Bono diferenciado por categoría | +x % según Pequeña/Mediana/Grande/Excepcional | Similar a A | Más reglas, mismo resultado | Cubierto por los pesos del modelo A |

El multiplicador de B se descarta explícitamente: 30 muestras de nivel V multiplicarían ×2,1 el ingreso y revertirían la reducción económica de E.5B.

## Modelo A en detalle [H][S]

- Puntos de exposición por nivel: {', '.join(f'{n} = {PTS[n]}' for n in NIV)}.
- Peso por dificultad: {', '.join(f'{k} {v}' for k,v in PESO.items())}.
- Constante: **k = {K_PUNTO}** por punto ponderado (fracción del ingreso base).
- Series anatómicas ({len(SERIES)} series, doc 16): +{100*K_SERIE:.1f} % cuando todas sus reconstrucciones alcanzan el nivel III y otro +{100*K_SERIE:.1f} % en el V (suma máxima {100*K_SERIE*2*len(SERIES):.0f} %).
- Se **suma** a las bonificaciones históricas (economía, medallón, conjuntos fósiles, curaduría); el bono paleontológico total nunca supera +{100*TOPE_PALEO:.0f} %.

| Nivel | Puntos | Bono si las 30 están en ese nivel |
|---|---|---|
"""+'\n'.join(f"| {n} | {PTS[n]} | +{100*tot[n]:.2f} % |" for n in NIV)+"""

**Lectura**: las 30 en nivel I suman un +0,56 %; las 30 en nivel V, +6,2 % antes de series, +10 % con ellas (tope). Es una mejora de acabado, no un salto económico. El valor exacto de k lo calibra Codex en E.7 [S].

## Ejemplos

"""+Tb(['Reconstrucción','I','II','III','IV','V'],[(corto(m),*[f"+{100*K_PUNTO*PTS[n]*PESO[CR[m]]:.3f} %" for n in NIV]) for m in ('compsognathus_mount','triceratops_mount','spinosaurus_mount')])+"""
## Reconocimiento institucional

Las exposiciones de mayor nivel también aportan valor de **calidad de exhibición** (placa, marco, base: doc 21), que no cuesta ni rinde moneda.
""")
# 16 recompensas ------------------------------------------------------------------------------------
W('16-recompensas-cientificas.md', "# 16 · Recompensas científicas\n\n"+CAB+"""
## Principios

- La primera reconstrucción **conserva** su reconocimiento histórico; no se reconoce de nuevo en niveles posteriores (sin doble pago).
- Se comparó prestigio solo en el nivel I, en I/III/V y por hitos globales:

| Alternativa | Resultado | Dictamen |
|---|---|---|
| Prestigio por reconstrucción en nivel I | 30 puntos fáciles; abarata la meta de Prestigio | Descartar |
| Prestigio en I/III/V | 90 puntos; paleontología pasa a ser obligatoria de hecho | Descartar |
| **Hitos globales** | Máx. +"""+str(PRESTIGIO_MAX)+""" en total | **Adoptar** |

El motor no concede prestigio por reconstrucciones [C]; D.2 lo propuso y no se implementó. Los hitos son opcionales y **ninguna ruta de continente los exige**. Frente a los umbrales de 53, 116 y 125 puntos de prestigio, +"""+str(PRESTIGIO_MAX)+""" no sustituye otras vías.

## Hitos globales [H]

"""+Tb(['Id','Nombre','Condición','Prestigio','Nota'],HITOS_GLOBALES)+"""
Registro de hitos: se acreditan **una sola vez** (idempotentes, doc 19).

## Series anatómicas [H]

"""+Tb(['Serie','Reconstrucciones','Bono nivel III','Bono nivel V'],[(s, ', '.join(corto(m) for m in serie_miembros(s)), f"+{100*K_SERIE:.1f} %", f"+{100*K_SERIE:.1f} %") for s in SERIES])+"""
Los bonos de serie se suman dentro del tope +10 % (doc 15). Series con una sola reconstrucción no se cuentan.
""")
# 17 excavaciones -----------------------------------------------------------------------------------
to = tabla_orientaciones()
W('17-excavaciones-especializadas.md', "# 17 · Excavaciones especializadas\n\n"+CAB+"""
Objetivo: orientar la búsqueda hacia dientes, huellas, garras, cráneos o piezas sin **garantizar** nada y sin que la modalidad especializada sea siempre superior.

## Reglas

1. Se desbloquean con las excavaciones de Norteamérica [P] y con una investigación concreta (columna «Investigación»).
2. Son una **orientación** del yacimiento, independiente de la modalidad (normal, profunda, especial): multiplican la tabla del yacimiento, no la sustituyen.
3. Todas **sacrifican** algo (fragmentos, otros materiales) y cuestan más tiempo y libras.
4. Ninguna garantiza cráneo, ámbar ni hallazgo: la tasa de cráneo sube como máximo ×2 y siempre es una probabilidad.
5. Valor esperado por unidad de coste **inferior** al de la excavación estándar: nunca es una opción dominante.

"""+Tb(['Orientación','Investigación','Coste y duración','Fragm.','Diente','Huella','Garra','Cráneo','Hallazgo particular','Sacrifica'],[(o['nombre'],o['inv'],f"×{o['coste']}",f"×{o['frag']}",f"×{o['diente']}",f"×{o['huella']}",f"×{o['garra']}",f"×{o['craneo']}",f"×{o['part']}",o['sacrifica']) for o in ORIENT.values()])+"""
## Comparación de valor esperado por coste [A]

Unidad: «excavaciones-equivalentes» (cada material se mide frente a su rendimiento medio, de modo que la excavación estándar vale 5).

"""+Tb(['Orientación','Valor esperado','Coste','Valor por coste'],[(r['nombre'],r['ev'],f"×{r['coste']}",r['ev_por_coste']) for r in to])+f"""
Referencias: normal = 5,0 por coste 1; profunda ≈ {ev_modo('profunda')['ev']:.2f} por ×2 ≈ {ev_modo('profunda')['ev']/2:.2f}; especial ≈ {ev_modo('especial')['ev']:.2f} por ×1,5 ≈ {ev_modo('especial')['ev']/1.5:.2f}. Todas las orientaciones rinden menos por coste que la estándar, de modo que son una **elección de objetivo**, no un ascenso de eficiencia.

## Combinación con investigaciones y equipo

- `paleontologia_2` y `_3` ya dan tiradas extra por viaje (cráneo 1,2–2,5 %); las orientaciones **no se suman** a esas tiradas.
- `preparacion_fosiles_1` (+10 pp huellas, +5 pp garras): se aplica sobre la tasa del yacimiento antes de la orientación.
- `n_montaje_na` (−15 % de fragmentos por reconstrucción): reduce la necesidad de fragmentos y hace más valiosa la orientación a dientes y cráneos.
- **Equipo**: ninguno afecta a las excavaciones hoy [C]; no se crea.

## Qué sacrifica el jugador

Una Prospección craneal da el doble de oportunidades de cráneo, pero el 50 % de fragmentos y dientes y 1,6× coste: para mantener un nivel V de cuarenta fragmentos hay que volver a la estándar. La emoción del hallazgo extraordinario se mantiene porque sigue siendo una probabilidad.

## Hallazgos extraordinarios tempranos

Se conservan los de D.4 (0,5 % en Extendida o Nocturna) sin alterar. Antes de Norteamérica no hay excavaciones especializadas.
""")
# 18 sobrantes --------------------------------------------------------------------------------------
W('18-materiales-sobrantes.md', "# 18 · Materiales sobrantes\n\n"+CAB+"""
## Prioridad [P]

1. Una **muestra principal por especie**.
2. Desarrollo acumulativo con materiales (niveles I–V).
3. Mejoras permanentes.
4. Máximo nivel V.

## Opciones para el excedente después del nivel V

"""+Tb(['Opción','Descripción','Estado','Nota'],SOBRANTES)+"""
**Decisión D5-09**: no se admiten reconstrucciones idénticas ilimitadas con ingresos ilimitados. Los componentes no se pierden: se reutilizan en otras especies. Los sobrantes sensibles (cráneos, garras, huellas) se conservan para otras reconstrucciones de nivel alto; hay 22 cráneos exigidos al llegar al nivel V de las 30 (6 por recetas históricas).

## Materiales limitantes [A]

"""+Tb(['Material','Total nivel I','Total nivel V (progresiva)','Observación'],[(CORTO.get(k,k),n0(TOT['I'].get(k,0)),n0(TOT['V'].get(k,0)),o) for k,o in [('fossil_fragment','Abundante; con n_montaje_na baja un 15 %'),('fossil_tooth','Segunda limitante; la Cata de dentición la acelera'),('fossil_skull','Limitante absoluto; la Prospección craneal ayuda sin garantizar'),('fossil_track','Escaso; Alpes y Levantamiento de huellas'),('fossil_claw','Escaso; Islas Británicas, Andes, Siwalik, Nueva Zelanda'),('river_pebble','Material común')]])+"""
""")
# 19 compat ----------------------------------------------------------------------------------------
W('19-compatibilidad.md', "# 19 · Compatibilidad con guardados existentes\n\n"+CAB+"""
No se modifica ningún guardado real. Reglas de migración para una futura implementación [H]:

"""+Tb(['Caso','Origen','Tratamiento','Nota'],MIGRACION)+"""
## Equivalencia para ejemplares «idénticos»

En el motor los montajes son únicos: `craftMuseumFossil` rechaza una segunda copia [C]. No pueden existir partidas con montajes duplicados. Si una versión futura los permitiera, la equivalencia sería: el primero ocupa el nivel I; los demás se convierten en los componentes recuperables correspondientes a un 50 % del coste expandido (sin ingresos duplicados).

## Compensación: tres alternativas

| Alternativa | Ventaja | Inconveniente | Dictamen |
|---|---|---|---|
| Materiales | Concreta | Crea un inventario repentino; riesgo de inflación | Descartar |
| **Progreso acumulado** (`contributed` ya incorpora los materiales del nivel I) | El jugador no pierde ni gana: mejora cobra solo el incremento | Ninguno | **Adoptar** |
| Registro histórico («Legado») | Conserva el origen del montaje | Solo informativo | **Adoptar junto con la anterior** |

Recomendación: progreso acumulado + registro histórico.

## Estado persistente propuesto

`state.museum.paleo = { version, levels:{id:1..5}, contributed:{id:{material:cantidad}}, milestones:{id:true}, legacy:{id:true} }`. `collections[id]` se conserva como nivel ≥ I y sigue siendo la fuente de verdad de la reconstrucción (retrocompatible).
""")
# 20 interfaz ---------------------------------------------------------------------------------------
def ficha(m, stock):
    k = corto(m); lv = 'II'; nx = 'III'; falt = {c:q-stock.get(c,0) for c,q in INC[m][nx].items() if q>stock.get(c,0)}
    return f"""```
┌──────────────────────────────────────────────┐
│ [Ilustración]  {NOM[m]:<22} ★★☆☆☆  Nivel II     │
│ {CR[m]} · {tamano(m)} · rareza {rareza(exp_receta(m))}
│ Siguiente: Nivel III · «{NOMBRE_NIVEL['III']}»
│ Requiere (incremento): {fmtq(INC[m]['III'],False)}
│ En inventario: {fmtq(stock,False)}
│ Faltan: {fmtq(falt,False) if falt else 'nada'}
│ Beneficio actual: +{100*K_PUNTO*PTS['II']*PESO[CR[m]]:.3f} %  →  siguiente: +{100*K_PUNTO*PTS['III']*PESO[CR[m]]:.3f} %
│ Yacimientos: {', '.join(yacimientos_relevantes(m)[:3])}
│ Exposición: ● expuesta               [Mejorar]
└──────────────────────────────────────────────┘
```"""
def stk(m): 
    inc = INC[m]['III']; return {c:max(0,q-1) if i%2==0 else q for i,(c,q) in enumerate(inc.items())}
W('20-propuestas-interfaz.md', "# 20 · Propuestas conceptuales de interfaz\n\n"+CAB+"""
Ficha compacta de muestra, legible en móvil: una sola pantalla con ilustración, nombre, nivel actual y siguiente, componentes del incremento, existencias, faltantes, beneficio actual y siguiente, coste incremental, yacimientos recomendados y estado de exposición. **Consultar es gratis**; no se carga nada al abrir ni comparar.

Ejemplos conceptuales (existencias ilustrativas, no medidas):

### Pequeña
"""+ficha('compsognathus_mount',stk('compsognathus_mount'))+"""

### Mediana
"""+ficha('archaeopteryx_mount',stk('archaeopteryx_mount'))+"""

### Excepcional
"""+ficha('spinosaurus_mount',stk('spinosaurus_mount'))+"""

## Reglas

1. Los faltantes se muestran como «necesita N más» con el yacimiento sugerido, nunca con una compra.
2. Botón **Mejorar** inactivo mientras falte material; no hay confirmaciones con moneda.
3. Panel de colección: rejilla de 30 con numeral romano; filtro por dificultad y por falta de material.
4. Reducción de movimiento: sin animación obligatoria.
""")
# 21 visual ----------------------------------------------------------------------------------------
W('21-representacion-visual.md', "# 21 · Representación visual de los niveles\n\n"+CAB+"""
Se **conservan las 30 ilustraciones principales** y no se crean cinco por reconstrucción. El nivel se comunica con acabados discretos, coherentes con el estilo científico-naturalista de 1842:

"""+Tb(['Nivel','Numeral','Estrellas','Placa','Base','Marco'],[('I','I','★','Papel marfil','Madera lisa','Filete fino'),('II','II','★★','Latón mate','Madera con moldura','Filete doble'),('III','III','★★★','Latón pulido','Madera oscura','Marco bronce'),('IV','IV','★★★★','Latón grabado','Zócalo con inscripción','Marco dorado'),('V','V','★★★★★','Placa con sello de cera','Zócalo de caoba','Marco dorado y sello')])+"""
- Cambios con **tintes CSS** sobre una misma ilustración (sin imágenes nuevas).
- Legibilidad móvil: el numeral y las estrellas ocupan la esquina superior; contraste mínimo 4,5:1.
- Daltonismo: los niveles no dependen del color; siempre numeral y estrellas.
- Ejemplos conceptuales; no se generaron imágenes.
""")
# 22/23/24 -----------------------------------------------------------------------------------------
W('22-configuraciones-json.md', "# 22 · Configuraciones JSON\n\nArchivo: [`22-configuracion-d5.json`](22-configuracion-d5.json). Secciones: `niveles` (nombres, puntos, pesos, curvas, modulación), `reconstrucciones` (30), `hitos_150` (150 con requisitos acumulados, incrementales, expandidos, beneficio y dependencias), `yacimientos`, `probabilidades`, `orientaciones`, `evaluacion_orientaciones`, `curvas`, `beneficios`, `series`, `hitos_globales`, `persistencia`, `migracion`, `pruebas` y `e5b_hitos_tempranos`.\n\n"+CAB+"Configuración simulable sin reinterpretación: todos los multiplicadores y umbrales están en el JSON.")
W('23-configuraciones-csv.md', "# 23 · Configuraciones CSV\n\n"+CAB+"Directorio [`23-csv/`](23-csv/):\n\n"+'\n'.join(f"- `{f}`" for f in sorted(os.listdir(os.path.join(OUT,'23-csv'))))+"\n\nCodificación UTF-8 con BOM; los campos compuestos son JSON.")
W('24-excel-consolidado.md', "# 24 · Excel consolidado\n\nArchivo: [`24-consolidado.xlsx`](24-consolidado.xlsx). Hojas: Recetas históricas, Ingredientes, Reconstrucciones, 150 hitos, Yacimientos, Probabilidades, Orientaciones, Costes yacimiento, Curvas, Beneficios, Hitos globales, Migración, Sobrantes y Pruebas.\n\n"+CAB)
# 25 pruebas ---------------------------------------------------------------------------------------
W('25-pruebas-aceptacion.md', "# 25 · Pruebas de aceptación\n\n"+CAB+Tb(['Id','Área','Dado','Cuando','Entonces'],[(p['id'],p['area'],p['dado'],p['cuando'],p['entonces']) for p in PRUEBAS]))
# 26 Codex ------------------------------------------------------------------------------------------
W('26-instrucciones-codex.md', "# 26 · Instrucciones para Codex (E.7)\n\n"+CAB+f"""
## Orden recomendado

1. Leer `22-configuracion-d5.json` y `23-csv/`. Nivel I = receta histórica (verificar contra `MUSEUM_FOSSIL_RECIPES`).
2. Simular con las probabilidades efectivas de E.5B como línea base (`b4a238ca`), sin los perfiles propuestos; luego, con ellos.
3. Comparar las tres curvas de doc 10 y los tres modelos de beneficio de doc 15.
4. No cambiar nada en la rama de Codex fuera de su propio trabajo; esta rama solo aporta documentación.

## Hipótesis para E.7 [S] (objetivos orientativos, no resultados validados)

"""+Tb(['Variable','Hipótesis','Referencia'],[
 ('Tiempo hasta el primer montaje','Pocos días tras desbloquear Excavaciones; 3 reconstrucciones pequeñas con el inventario medio previo','Doc 07'),
 ('Tiempo hasta una muestra en nivel III','Pequeñas en semanas; excepcionales en meses','Doc 10'),
 ('Tiempo hasta el primer nivel V','Una pequeña en 1–2 meses tras Norteamérica; excepcionales en 4–8 meses','Doc 10'),
 ('Coste de las 30 en nivel I y en V',f"I ≈ {excav_limitante(TOT['I']):.0f} excavaciones, V ≈ {excav_limitante(TOT['V']):.0f} (rendimiento medio, solo excavaciones)",'Doc 14'),
 ('Utilidad de yacimientos','Los tempranos siguen siendo útiles por coste y por huellas y garras','Doc 06'),
 ('Sobrantes y limitantes','Cráneos y dientes limitan; el resto sobra','Doc 18'),
 ('Rentabilidad del Museo','El bono paleontológico ≤ +10 % y no revierte E.5B','Doc 15'),
 ('Distribución de prestigio','≤ +7 en total; opcional','Doc 16'),
 ('Tiempo por perfil','Casual 1/día, regular 3/día, intensivo 6/día','Doc 10'),
 ('Dependencia de hallazgos extraordinarios','Ninguna reconstrucción exige un hallazgo no garantizado salvo los 6 cráneos históricos','Doc 09'),
 ('Riesgo de bloqueo','Revisar cráneos (22 al nivel V)','Doc 28'),
 ('Compatibilidad con 5–6 meses y 12–18 meses','Progresión principal sin paleontología; completismo en 12–18 meses con la curva progresiva','Doc 10')])+"""
## Qué medir

Distribución de cráneos por partida, tasa de bloqueo por material, excavaciones por perfil hasta cada nivel, bono de ingreso real frente al tope y proporción de jugadores que usan orientaciones.
""")
# 27 cosméticos ------------------------------------------------------------------------------------
W('27-posibilidades-cosmeticas.md', "# 27 · Posibilidades cosméticas reservadas\n\n"+CAB+"""
**No se implementa ninguna tienda, precio ni pago.** Todo el contenido de los niveles I–V se obtiene jugando.

## Podría reservarse (solo cosmético)

Bases decorativas, placas alternativas del Museo, temas de exposición, vitrinas cosméticas y apariencias del Museo.

## No se vende nunca

Un nivel VI exclusivo de pago, los cráneos, las reconstrucciones magistrales, el acceso a yacimientos, las orientaciones ni los materiales.

## Consumibles

Cualquier consumible que afecte a las actividades se evalúa en MON-01, no aquí.
""")
# 28 riesgos ----------------------------------------------------------------------------------------
W('28-riesgos-y-decisiones.md', "# 28 · Riesgos y decisiones pendientes\n\n"+CAB+"""
## Riesgos

"""+Tb(['Id','Riesgo','Mitigación'],[
 ('R1','Cráneos: 22 al nivel V frente a ≈2 % por excavación','Prospección craneal no garantizada; niveles IV–V son proyectos largos; Codex mide el bloqueo'),
 ('R2','Bono del Museo revierte E.5B','Tope +10 % y k bajo; sin multiplicadores exponenciales'),
 ('R3','Prestigio regalado','Solo 7 hitos globales, opcionales'),
 ('R4','Asociaciones geológicas inventadas','Licencia documentada por yacimiento'),
 ('R5','Incoherencia del Oviraptor y otros por la cresta craneal','Se conserva el nivel I; no se añaden dientes en II–V'),
 ('R6','Migración de partidas antiguas','Nivel I automático; sin cobros; reintento idempotente'),
 ('R7','Orientaciones mal equilibradas','Valor por coste inferior a la estándar; Codex las simula'),
 ('R8','Completismo demasiado largo','Curva progresiva; moderada como alternativa')])+"""
## Decisiones del propietario

| Id | Decisión | Recomendación |
|---|---|---|
| P1 | Curva: moderada, progresiva o completismo | Progresiva |
| P2 | Tope del bono paleontológico | +10 % |
| P3 | Prestigio por hitos globales | Sí, máx. +7 |
| P4 | Compensación de la migración | Progreso acumulado + registro histórico |
| P5 | Ejemplo ×10 del propietario | No aprobar para las 30; solo para especies sueltas |
| P6 | Incoherencias heredadas de la cresta | Documentadas; corregir en otra tarea |
| P7 | Donación científica | Aplazar a E.8 |
""")
# 00 -----------------------------------------------------------------------------------------------
fs = sorted(f for f in os.listdir(OUT) if f.endswith('.md') and f[0].isdigit() and f!='00-indice.md')
W('00-indice.md', "# BAL-01D.5 / E.7-DISEÑO · Índice\n\n"+CAB+"\n".join(f"- [{f}]({f})" for f in fs)+"\n- [22-configuracion-d5.json](22-configuracion-d5.json) · [23-csv/](23-csv/) · [24-consolidado.xlsx](24-consolidado.xlsx)\n- Herramientas: `herramientas/` (se ejecutan con `BAL01_RAIZ=.`); volcados: `datos-motor/`.\n")
print('B OK', len(fs))
