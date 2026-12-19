# -*- coding: utf-8 -*-
import sys, os, csv, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import d8_datos as d
R = os.environ.get('BAL01_RAIZ', '.'); OUT = os.path.join(R, 'docs/bal01d8'); os.makedirs(OUT + '/csv', exist_ok=True)
CAB = '> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.\n\n'
LEY = '**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.\n\n'
def W(n, t): open(f'{OUT}/{n}', 'w', encoding='utf-8').write(CAB + LEY + t.strip() + '\n')
def Tb(h, rows): return '| ' + ' | '.join(h) + ' |\n|' + '|'.join('---' for _ in h) + '|\n' + '\n'.join('| ' + ' | '.join(str(c).replace('|', '/') for c in r) + ' |' for r in rows) + '\n'
cnt = collections.Counter(c[4] for c in d.CONS)
N = len(d.CONS)

# ───────── 01 ─────────
W('01-informe-ejecutivo.md', f'''
# 01 · Informe ejecutivo — BAL-01D.8

## Qué es esta etapa
Consolida lo decidido y medido en BAL-01 (D.1–D.7 y E.0–E.8), ordena su estado de validación y prepara las tres etapas siguientes: **BAL-01E.10** (evaluación integral), **BAL-02** (integración incremental) y **BAL-03** (validación jugable). No introduce mecánicas ni repite auditorías.

## Resultado en cinco puntos
1. **{N} elementos de balance** clasificados en 15 áreas: {cnt['DA']} decisiones aprobadas, {cnt['CE']} configuraciones experimentales recomendadas, {cnt['RC']} resultados comprobados, {cnt['PV']} pendientes de validación y {cnt['MF']} mejoras futuras. Ningún valor experimental se promueve a definitivo.
2. **Base recomendada para BAL-02: `ux-02/revision-android`** (V5.7.2 GM, `6af842b4`). Su árbol `www` es idéntico al de `bal-01`, `bal-01e` y `bal-01-diseno`, y contiene los archivos `www` de las ramas de integración, arte, MEC-09D/E, Android GM y UX-01G revisadas (0 ausentes en 2.336–2.365 archivos comparados). `main` (V5.5.1 pública) no sirve de base: le faltan ≈ 2.400 archivos.
3. **Divergencia a resolver antes del bloque de equipamiento:** D.6 (abrigo −10 % duración, +2 pp huella, +1 pp garra) frente a E.8 S5 (abrigo −5 % £ de excavación). Solo S5 tiene simulación.
4. **E.10** evalúa tres perfiles en 7, 30, 60, 90, 180, 365 y 540 días con 15 indicadores y criterios de cierre medibles; separa lo observado en campañas integrales de lo estimado en experimentos aislados. El casual **no** necesita completar contenidos para que el balance sea exitoso.
5. **BAL-02** se integra en 10 bloques reversibles sobre el motor vigente mediante configuración aditiva, etiquetas por bloque y migraciones idempotentes; ningún bloque reemplaza el motor.

## Lo que no está probado (resumen honesto)
- Las ventanas continentales se comprobaron con **7 semillas regulares**; no hay estimación poblacional (E.5 indicó 30 semillas pendientes).
- El casual no llegó a Asia al día 30 en 2 partidas; el acceso casual al equipo tampoco está validado.
- Más allá del día 60 casi todo procede de una trayectoria (día 77–90) o de E.7 (540 días, paleontología).
- Museo D.7 y su efecto en el ingreso dependen de **E9**.

## Decisiones que se piden al propietario
DD8-01 (base de BAL-02), DD8-02 (equipamiento D.6/S5), DD8-03 (estado de TEST-01), más las pendientes D7-P1…P7 y AT-26 del `03-registro-decisiones.md`.

## Fuera de alcance (reservado)
MON-01, introducción, tutorial definitivo, música y efectos, eventos especiales y preparación comercial: solo se documentan sus dependencias (ver `10-hoja-de-ruta.md`).
''')

# ───────── 02 ─────────
secs = ''
for a in d.AREAS:
    rows = [[c[0], c[2], c[3], d.EST[c[4]], c[5], c[6], c[7]] for c in d.CONS if c[1] == a]
    secs += f'\n## {a}\n' + Tb(['ID', 'Asunto', 'Contenido', 'Estado', 'Evid.', 'Fuente', 'Nota'], rows)
W('02-consolidado-balance.md', f'''
# 02 · Consolidado general del balance
Reúne las 15 áreas pedidas. «Aprobada» significa aprobada por el propietario; «experimental recomendada» es recomendación de Codex o de diseño que **autoriza experimentar, no publicar**.

## Recuento por estado
{Tb(["Estado","Elementos"],[[d.EST[k],cnt[k]] for k in ["DA","CE","RC","PV","MF"]])}
{secs}

## Lectura de la evidencia
- **Integral (INT):** campañas completas del simulador con el motor real y decisiones del controlador; con 7 regulares, 2 casuales y 2 intensivas como máximo hasta el día 30; 90 días en una semilla; 540 días en E.7.
- **Aislada (AIS):** pruebas sintéticas o de un mecanismo; no transferibles sin repetirlas en integral.
- **Diseño (DIS):** aritmética o propuesta sin simulación.
''')

# ───────── 03 ─────────
W('03-registro-decisiones.md', f'''
# 03 · Registro de decisiones aprobadas y pendientes

## A. Aprobadas por el propietario
{Tb(["ID","Etapa","Decisión"],d.APROBADAS)}
*Todas autorizan experimentación; ninguna autoriza publicación definitiva.*

## B. Pendientes
{Tb(["ID","Etapa","Asunto","Recomendación","Depende de E9"],d.PENDIENTES)}

## C. Propuestas de esta etapa
{Tb(["ID","Tema","Propuesta","Estado"],d.NUEVAS)}

## D. Reglas de gobierno
1. Una hipótesis o valor experimental no pasa a decisión sin aprobación expresa.
2. Cada decisión tiene ID, fuente y estado en el consolidado (`02`) y en el Excel (`11`).
3. Si E.9 contradice un valor de D.7, prevalece la medición y se registra la revisión.
''')

# ───────── 04 ─────────
W('04-matriz-configuraciones-procedencia.md', f'''
# 04 · Matriz de configuraciones y procedencia

## Parámetros
{Tb(["Parámetro","Valor","Origen","Documento","Rama","Estado","¿Está en el motor ux-02?","¿Simulación integral?"],d.PROC)}
*«En el motor» solo es [C] donde se indica; el resto son valores que BAL-02 debe trasladar.*

## Ramas y relación entre ellas
{Tb(["Rama","Commit","Fecha","Versión","Contenido frente a ux-02","Situación"],d.RAMAS)}

**Método:** el clon es superficial, por lo que `merge-base` y los conteos ahead/behind no son fiables. La relación se estableció **por contenido**: para cada rama se tomaron los archivos `www` añadidos o modificados frente a `main` y se comprobó su identidad (hash) en `ux-02/revision-android`. Resultado: ninguno ausente. Los 15–17 «evolucionados» son los archivos que UX-01/UX-02 siguieron modificando.

## Rama de integración vigente y versión pública
- **Pública:** `main`, V5.5.1 (README: «Versión publicada: 5.5.1»).
- **Integración vigente:** `ux-02/revision-android`; el `ROADMAP.md` la describe como revisión acumulativa GM (V5.7.2) con APK privada pendiente de validación.
- `integration/int-01` (5.6.9) y `mec-09e/v5.7.0-beta` son estaciones previas ya contenidas.
''')

# ───────── 05 ─────────
IND = [
 ('I01', 'Primer logro relevante', 'Día de la 1.ª monografía; del 1.er ascenso de rango; de la salida de las Islas Británicas', 'INT', 'Hitos de trazas'),
 ('I02', 'Progresión continental', 'Día de la primera visita efectiva (mapa + acreditación + desplazamiento) a Asia, África, Norteamérica y Sudamérica', 'INT', 'Visitas, censura'),
 ('I03', 'Desbloqueo de instalaciones', 'Día en que cada instalación y nivel de Campamento queda disponible y se compra', 'INT', 'Instalaciones'),
 ('I04', 'Disponibilidad de investigaciones', 'Investigaciones disponibles, compradas y bloqueadas por falta de K, £, rango o materiales', 'INT', 'Bloqueos'),
 ('I05', 'Libras y conocimiento', 'Ingreso, gasto útil, saldo y relación saldo/gasto; fuente por procedencia (libro de ingresos)', 'INT', 'Libro de ingresos'),
 ('I06', 'Acceso a equipamiento', 'Día de la 1.ª y de la 4.ª prenda; faltantes (p. ej. pluma de garza); cambios de equipo por sesión', 'INT', 'Equipo'),
 ('I07', 'Expediciones y colas', 'Horas de ranura ocupadas / disponibles; operaciones por modalidad; reclamaciones tardías; colas vacías entre sesiones', 'INT', 'Colas'),
 ('I08', 'Coleccionismo', 'Piezas descubiertas, poseídas y expuestas; colecciones con sello; duplicados', 'INT', 'Registro MEC-01'),
 ('I09', 'Paleontología I–V', 'Montajes ≥I/III/V; primer V; consumo y excedente de fragmentos, dientes, cráneos, huellas, garras', 'INT', 'Reconstrucciones'),
 ('I10', 'Beneficios del Museo', 'pp por término (histórico, BDM, series, réplicas, maestría, reconocimiento) y peso en el ingreso total', 'INT', 'museumRate'),
 ('I11', 'Hallazgos extraordinarios', 'Relictos, legendarios e indicios hallados/expuestos; **sin alterar** probabilidades', 'INT', 'Registros'),
 ('I12', 'Acumulación y escasez', 'Stock por material al corte; días de stock; cuellos de botella', 'INT', 'Inventario'),
 ('I13', 'Funcionamiento offline', 'Producción acreditada tras 8/10/12 h; coincidencia tras recarga; segmentos pendientes', 'INT', 'Reloj simulado'),
 ('I14', 'Decisiones por sesión', 'Número de decisiones útiles por sesión y tiempo de ocupación', 'INT', 'Sesiones'),
 ('I15', 'Integridad', 'Stocks negativos, duplicación de recompensas, desajustes de guardado', 'INT', 'Pruebas'),
]
PERF = [
 ('Casual', '1–2 sesiones/día, 3–6 min; reclama, relanza una o dos actividades', '20 semillas', '30, 60, 90, 180, 365', 'Asia no exigida; el balance se juzga por progreso sin culpa, no por completar contenido'),
 ('Regular (referencia)', '3–4 sesiones/día (07:30, 12:30, 18:00, 22:00 con variación), 8–12 min', '30 semillas', '7, 30, 60, 90, 180, 365, 540', 'Eje del balance; mantiene las ventanas continentales'),
 ('Intensivo', '6–10 sesiones/día, 10–20 min, optimiza', '20 semillas', '7, 14, 30, 60, 90, 180', 'No debe agotar el contenido en semanas'),
]
W('05-protocolo-simulacion-e10.md', f'''
# 05 · Protocolo de simulación BAL-01E.10

## 1. Objetivo y reglas
Evaluar integralmente la configuración candidata de BAL-01 (con los resultados de E.9 incorporados) en tres perfiles. Cada resultado se etiqueta **observado en integral (INT)** o **estimado de un experimento aislado (AIS)**; no se mezclan en una misma celda. Los perfiles se definieron en D.1 [H]; no describen jugadores reales.

## 2. Perfiles, muestra y horizontes
{Tb(["Perfil","Patrón de sesiones [H]","Semillas propuestas [H]","Horizontes (días)","Expectativa"],PERF)}
- El **horizonte 540** se corre solo para regular (y para 3 semillas de cada otro perfil como control de cola).
- Semillas ya usadas (29, 31, 37, 41, 43, 47, 53) se **conservan** como pares de continuidad; el resto, nuevas.
- Se informan mediana, p10, p90 y n; con n < 10 solo se describe, no se infiere. Las corridas censuradas se declaran como tal.

## 3. Configuraciones
| ID | Contenido |
|---|---|
| CTRL-V5.7.2 | Motor vigente sin cambios (control común) |
| CAND-E9 | Configuración candidata: P3 progresiva, S2, SCI, 15 min, 8/10/12 h, Q0, equipo S5/D.6 según DD8-02, Museo D.7 con los resultados de E.9 |
| CAND-sin-paleo | CAND-E9 sin paleontología (mide si el prestigio paleontológico desplaza visitas) |
Las sensibilidades de 10 h y 12 h y las plazas adicionales se corren **aparte** y no forman parte del veredicto.

## 4. Puntos de control
Cortes en 7, 30, 60, 90, 180, 365 y 540 días (según perfil), guardando el estado completo y un CSV de indicadores. Un corte interrumpido se marca `checkpointOnly`.

## 5. Indicadores
{Tb(["ID","Indicador","Definición","Evid.","Fuente"],IND)}

## 6. Diferenciar observado de estimado
- Todo indicador de la tabla anterior se calcula **solo** a partir de campañas integrales.
- Las cifras de experimentos aislados (E.1–E.3 intervalo y cartografía, E.8 75 min, E.7 modelos de Museo con galería impuesta) se citan como **referencia**, con su etiqueta AIS, y no cierran criterios.

## 7. Registro y reproducción
Entrada: commit del motor, hash del árbol `www`, configuración, semilla, perfil, calendario. Salida: CSV + JSON de trazas + libro Excel. Reglas de integridad: sin avanzar el reloj fuera de las sesiones; RNG aislado por semilla; ninguna partida real.

## 8. Dependencias
E.9 entrega la implementación experimental del Museo; E.10 no comienza sin: (a) E9 con prueba T01–T25 de D.7 en verde, (b) DD8-02 resuelta, (c) decisiones D7-P1…P4.
''')

# ───────── 06 ─────────
CRI = [
 ('K01', 'Primer logro', 'Regular: 1.ª monografía ≤ día 3', '≥ 90 % de semillas', 'I01'),
 ('K02', 'Primer logro', 'Casual: 1.ª monografía ≤ día 7', '≥ 80 %', 'I01'),
 ('K03', 'Asia', 'Regular: primera visita efectiva en días 7–10', '≥ 80 % (7–12 el p90)', 'I02'),
 ('K04', 'África', 'Regular: días 21–30', '≥ 80 %', 'I02'),
 ('K05', 'Norteamérica', 'Regular: días 40–60', '≥ 80 %', 'I02'),
 ('K06', 'Casual', 'Asia visitada ≤ día 30', '≥ 70 % (no se exige completar contenido)', 'I02'),
 ('K07', 'Intensivo', 'Sin llegar a Norteamérica antes del día 25 ni completar la progresión continental antes del día 90', '≥ 80 %', 'I02'),
 ('K08', 'Economía', 'Saldo de £ al día 60 ≤ 1,0 × gasto útil acumulado de ese periodo (regular)', 'mediana', 'I05'),
 ('K09', 'Conocimiento', 'Saldo de K al día 60 en el orden de E.5B (≈ 0,3 M) sin déficit sostenido', 'mediana ±50 %', 'I05'),
 ('K10', 'Investigaciones', 'Ninguna investigación necesaria para avanzar bloqueada > 7 días solo por K', '100 % de semillas regulares', 'I04'),
 ('K11', 'Colas', 'Utilización efectiva de ranuras ≥ 60 % de las horas disponibles con 3 sesiones/día', 'regular; mediana', 'I07'),
 ('K12', 'Coleccionismo', 'Regular: ≥ 1 colección con sello al día 90; casual no se exige', 'mediana', 'I08'),
 ('K13', 'Paleontología', 'Regular: primer V ≤ día 45; 30 en V entre los días 300 y 540', 'mediana', 'I09'),
 ('K14', 'Excedentes', 'Huellas y garras al cierre ≤ 50 % de las producidas', 'mediana', 'I09, I12'),
 ('K15', 'Museo', 'Bloque D.7 ≤ 10 pp y ≤ 12 % del ingreso total; museo no supera 35 % del £ total [H]', 'todas las semillas', 'I10'),
 ('K16', 'Prestigio', 'CAND-E9 no retrasa las visitas respecto de CAND-sin-paleo en > 2 días (mediana)', 'par por semilla', 'I02, I10'),
 ('K17', 'Hallazgos', 'Probabilidades y tasas de relictos, legendarios, indicios y fósiles iguales al control', '100 %', 'I11'),
 ('K18', 'Equipo', 'Cambios de equipo ≤ 1 por orden de media; 1.ª prenda ≤ día 20 (regular)', 'mediana', 'I06'),
 ('K19', 'Offline', 'Producción acreditada = esperada ±1 %; coincidencia tras recarga 100 %', '100 %', 'I13'),
 ('K20', 'Integridad', '0 stocks negativos, 0 recompensas duplicadas, 0 pérdidas de guardado', '100 %', 'I15'),
]
W('06-criterios-cierre-bal01.md', f'''
# 06 · Criterios de cierre de BAL-01

## Regla general
BAL-01 se cierra cuando **todos los criterios críticos (marcados ★) se cumplen** en E.10 y los demás se cumplen o quedan justificados y aceptados por el propietario. Los umbrales son **propuestas [H]** sobre los valores observados hasta ahora; el propietario los aprueba antes de E.10.

{Tb(["ID","Dimensión","Criterio medible","Umbral de aceptación","Indicador"],[[("★ " if c[0] in ("K03","K04","K05","K06","K10","K17","K19","K20") else "") + c[0], c[1], c[2], c[3], c[4]] for c in CRI])}

## Qué no se exige
- Que el casual complete todos los contenidos, o llegue a la paleontología nivel V, o a Sudamérica.
- Que todos los perfiles cumplan las ventanas del regular.
- Un valor exacto de £ o K: se juzgan relaciones saldo/gasto y ausencia de déficit sostenido.

## Resultados posibles
| Veredicto | Condición | Siguiente paso |
|---|---|---|
| Cierre | Todos los ★ y ≥ 80 % de los restantes | BAL-02 |
| Cierre con reservas | Todos los ★; incumple algún no crítico con plan de corrección | BAL-02 y corrección en el bloque correspondiente |
| Reabrir | Falla un ★ | Una ronda E.11 acotada al bloque afectado |

## Referencias observadas que motivan los umbrales
Asia 7–8 · África 26–27 · Norteamérica 55–56 (regular, 7 semillas); casual sin Asia al día 30 (2 partidas); intensivo Asia días 3–6 (2 partidas); primer V paleontología día 26; 30 en V entre los días 336 y 420.
''')

# ───────── 07 ─────────
BLQ = [
 ('1', 'Economía, conocimiento y progresión', 'app.js (constantes y bucles de ingreso), mec01-core.js, mec04-society.js (rangos, prestigio), beta-v560-data.js', 'Ninguna previa; base de todas', 'ECO-P2, S2, K 35 % / 60→45→35, puertas de prestigio 10/53/116/125, ediciones únicas, tarifa de Museo', 'Desajuste de ingresos con los demás bloques; efecto de arranque intensivo', 'Replay de semillas 29, 31, 37 con CTRL y CAND; pruebas `mec04`, `ach3360`', 'Etiqueta `bal02-b1-pre`; configuración aditiva con interruptor; revertir el rango de commits', 'K03–K05, K08, K09'),
 ('2', 'Investigaciones e instalaciones', 'app.js (árbol), mec02-camp.js, mec02-camp-ui.js, expeditions-research-ui-v3280.js, campamento-perfil-ui-v3430.js', 'Bloque 1', 'Catálogo de 97 investigaciones, costes individuales, desbloqueo híbrido y pista, módulos futuros ocultos', 'Investigaciones compradas en partidas viejas; ids repetidos', 'Pruebas de catálogo y bloqueos; `cp3430`, `mec02`', '`bal02-b2-pre`; ids estables; nuevos nodos con migración de «comprado»', 'K10, K03'),
 ('3', 'Expediciones, cartografía y colas', 'expeditions-research-ui-v3280.js, app.js (jobs), mec09b-geography.js, atlas-map-v3211.js, inventory-v3400', 'Bloques 1–2', 'Seis modalidades, M3, 10 fragmentos/mapa, cola gratuita por instalación, 8 h offline', 'Capacidad de colas vigente no debe cambiar (DA-D7-02); reclamaciones y reloj', 'Pruebas de colas, offline (`aud02`), mapas; replay con 7/10/12 h', '`bal02-b3-pre`; trabajos en curso conservan su duración original (instantánea)', 'K11, K19'),
 ('4', 'Comercio y materiales', 'mec03-collect.js (Caravana), mec03-catalog.js, commerce-v3300', 'Bloques 1, 3', 'Ofertas, protección de la última unidad, materiales tempranos, canje X7', 'Inflación de £ por venta; ofertas no deterministas', 'Pruebas `commerce-v3300`; determinismo por semilla', '`bal02-b4-pre`; ofertas persistentes por periodo', 'K08, K20'),
 ('5', 'Paleontología', 'paleo-science-ux02f.js, app.js (MUSEUM_FOSSIL_RECIPES, excavaciones), mec05-museum.js', 'Bloques 1, 4', '30 montajes × I–V, curva P3, seis materiales, AT-26, yacimientos', 'Doble cobro del avance; 30 montajes únicos; anatomía', 'Pruebas de recetas y niveles; D.5 y D.7 T01–T10', '`bal02-b5-pre`; niveles aditivos; nivel I intacto', 'K13, K14'),
 ('6', 'Equipamiento', 'inventory-ux01f.js, mec06-workshop.js, css/inventory-v3400.css', 'Bloques 2, 5', 'DD8-02: S5 o D.6; 12 equipables; 4 prendas con ids y arte vigentes', 'Divergencia D.6/S5; rutina de cambio; acceso casual', 'Pruebas de equipo y de snapshot; 75 min con perfiles', '`bal02-b6-pre`; prendas con interruptor; arte intacto', 'K18'),
 ('7', 'Museo, colecciones y artefactos', 'mec05-museum.js, mec03-collect.js, mec06-workshop.js, museum-ui-v3270.js, museum-curation-v3380.js, museum-curation-ui-v3380.js', 'Bloques 4–6 y E9', 'M0 + D.7 (BDM, series, réplicas, sellos, familias, maestría, reconocimiento); tope bloque 10 pp', 'Apilar bonos; ingreso inflado; tres estados de pieza', 'D.7 T01–T25; replay del Museo', '`bal02-b7-pre`; bloque D.7 con interruptor y tope', 'K15, K16'),
 ('8', 'Persistencia y migración', 'save-manager.js, app.js (migraciones `migrate*`), atlas-pwa-update.js', 'Todos', 'Namespace aditivo; migraciones idempotentes; recompensas retroactivas una vez (D7-P4)', 'Pérdida de partida; clave `gran_atlas_v05`; respaldo v1', 'Cargar guardados V5.5.1, V5.7.0 y V5.7.2; exportar/importar; `and3420-save`, `cp3430-migrations`', 'Cada migración con versión y reversa documentada; copias de seguridad', 'K20'),
 ('9', 'Interfaz y compatibilidad móvil', 'mobile-ux-v569c.js, frame-v550.js, css/ux02.css, mec01-ui.js, mec09e-i18n.js, sw.js', 'Bloques 2–7', 'Fichas de beneficios, estados de pieza, pistas, informe offline; textos ES/EN', 'Cifras recortadas; cache del Service Worker desactualizada', 'Capturas móviles; `aud05-render`; verificación de `sw.js`', '`bal02-b9-pre`; CSS aislado; versión del SW', 'BAL-03'),
 ('10', 'Consolidación final', 'atlas-release.json, atlas-integrity.json, docs/, ROADMAP.md', 'Todos', 'Versión, integridad, informes, pruebas completas', 'Hashes y manifiestos obsoletos', '`release:verify`; suite completa; replay E.10 final', 'Etiqueta `bal02-final`; ramas de bloque conservadas', 'Cierre de BAL-02'),
]
W('07-plan-integracion-bal02.md', f'''
# 07 · Plan técnico de integración BAL-02

## 1. Base y coherencia entre ramas
{Tb(["Rama","Commit","Fecha","Versión","Contenido frente a ux-02","Situación"],d.RAMAS)}

**Base recomendada: `ux-02/revision-android` (`6af842b4`).** Razones: (1) contiene, por contenido, todos los archivos `www` de las ramas de arte, integración, MEC-09D/E, Android GM y UX-01G; (2) es el motor sobre el que se midió E.1–E.8 (el árbol `www` de `bal-01`, `bal-01e` y `bal-01-diseno` es idéntico); (3) es la rama de interfaz móvil más reciente. `bal-01e` se usa **solo como fuente de documentos y scripts de evidencia**: no cambia `www`.

### Riesgos de divergencia
{Tb(["Riesgo","Detalle","Mitigación"],[
["Pérdida de contenido","`main` (pública 5.5.1) carece de ≈ 2.400 archivos; fusionar desde main perdería MEC/UX","Partir de ux-02; **no** rebasar sobre main"],
["Conflictos","BAL-02 y Codex (E.9) tocarán `mec05-museum.js`, `mec06-workshop.js` y `app.js`","Un bloque a la vez; E.9 permanece en `bal-01e`; integrar su resultado solo en el bloque 7"],
["Duplicación de funciones","Equipamiento: D.6 y E.8 definen la misma prenda de forma distinta; Museo: M1/M2 (E.7) y D.7 compiten","DD8-02; D.7 conserva M0 + términos aditivos"],
["Incompatibilidad de partidas","Clave `gran_atlas_v05`; respaldo `el-gran-atlas-save` v1; partidas de V5.5.1 públicas","Bloque 8 con migraciones idempotentes y pruebas con guardados de tres versiones"],
["Clon superficial","El historial no permite verificar ancestros","Verificación por contenido repetida con clon completo antes de abrir BAL-02"],
["Rama de Codex en curso","E.9 modifica la evidencia del Museo","No tocar `bal-01e`; recoger su commit final como entrada"]])}

## 2. Principios de integración
1. **Incremental y reversible:** un bloque por rama `bal02/bN-…`, commits pequeños, etiquetas `bal02-bN-pre/post`.
2. **Configuración aditiva** (módulo de configuración propuesto, p. ej. `www/js/bal02-config.js`), sin reescribir `app.js`; cada término con interruptor.
3. **Sin reemplazar el motor**: solo se trasladan valores y se añaden términos.
4. **Pruebas antes de pasar de bloque:** replay con semillas conocidas (29, 31, 37) y suite del módulo.
5. **Guardado:** campos nuevos aditivos bajo un namespace; nunca se renombran claves existentes.

## 3. Bloques
{chr(10).join(f"""### Bloque {b[0]} · {b[1]}
{Tb(["Aspecto","Detalle"],[["Archivos potencialmente afectados",b[2]],["Dependencias",b[3]],["Configuraciones a trasladar",b[4]],["Riesgos de integración",b[5]],["Pruebas necesarias",b[6]],["Método de reversión",b[7]],["Criterios de aceptación",b[8]+" (ver `06`)"]])}""" for b in BLQ)}

## 4. Preservación de avances (§5 del encargo)
{Tb(["Capacidad","Archivos de apoyo","Verificación"],d.PRESERVA)}
Regla: ningún bloque modifica ilustraciones, ids de objetos, el marco móvil ni el canal GM. Un test de inventario (hashes de WebP y de catálogo) corre al cerrar cada bloque.

## 5. Orden y paralelismo
Bloques 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10; 8 se prepara desde el bloque 1 (esquema) y se prueba al final de cada uno. El bloque 7 espera a **E9** y a DD8-02 el 6.
''')

# ───────── 08 ─────────
W('08-protocolo-validacion-bal03.md', f'''
# 08 · Protocolo de validación BAL-03

## 1. Objetivo
Comprobar con jugadores reales lo que la simulación no mide: comprensión, comodidad, claridad y rendimiento móvil. Se ejecuta tras BAL-02 y no cambia el balance salvo defectos bloqueantes.

## 2. Enfoques y medidas [H]
{Tb(["Tema","Qué se observa","Medida","Umbral sugerido"],[
["Jugador nuevo","Primeras tres sesiones, sin guía","Tiempo a la 1.ª acción útil; abandonos","≤ 2 min; 0 abandonos en la 1.ª sesión"],
["Primeras sesiones","Objetivos visibles, qué hacer después","¿Sabe qué hacer? (sí/no) por sesión","≥ 80 % sí"],
["Investigaciones","Entender qué desbloquea cada una y por qué no se puede comprar","Cuestionario de 5 preguntas","≥ 4/5 correctas"],
["Navegación","Llegar a una función pedida","Toques y tiempo por tarea","Ver tabla de acciones"],
["Acciones por actividad","Iniciar, reclamar, relanzar","Toques por actividad","Reclamar y relanzar ≤ 3"],
["Equipamiento","Cambiar y entender el efecto","Errores; «cambios obligatorios»","≤ 1 cambio/orden"],
["Recompensas","¿Entiende qué ganó y de dónde?","Preguntas a la salida","≥ 80 % correctas"],
["Museo","Exponer, completar, usar duplicados","Tareas guiadas","≥ 80 % completadas"],
["Rendimiento móvil","Fluidez, arranque, memoria","Tiempo de arranque, frames, consumo","Sin tirones perceptibles; arranque ≤ 5 s en gama media [H]"],
["Offline","Cerrar la app y volver horas después","Informe al volver correcto","100 %"]])}
Participantes propuestos [H]: 5–8 jugadores nuevos, el propietario y 2 jugadores con experiencia, con diario de 7 días.

## 3. Acciones necesarias por actividad
| Actividad | Toques objetivo [H] |
|---|---|
| Reclamar producción | ≤ 2 |
| Relanzar una expedición | ≤ 3 |
| Comprar una investigación | ≤ 3 |
| Exponer una pieza | ≤ 4 |
| Preparar una réplica | ≤ 4 |

## 4. Secuencia de validación (cada paso exige autorización del siguiente)
1. **Preview web en PC** (privada): recorrido guiado + capturas.
2. **Validación móvil web:** Chrome Android y WebView; viewport pequeño; offline con modo avión.
3. **APK de prueba:** *sujeta a autorización expresa*; certificado permanente ya fijado; sin publicar.
4. **Decisión:** informe de defectos y de comprensión → BAL-03 cierra o reabre.

## 5. Clasificación de defectos
{Tb(["Clase","Definición","Acción"],[
["Bloqueante (B0)","Pérdida o corrupción de partida, bloqueo de progreso continental, bloqueo de arranque, recompensa duplicada o perdida, crédito offline erróneo, cierre inesperado","Detiene RC-01; se corrige antes de continuar"],
["Mayor (B1)","Función esencial confusa o inaccesible en móvil, desfase fuerte de balance en un perfil","Corrección antes de RC-01"],
["Menor (B2)","Texto, alineación, rendimiento aceptable","Puede continuar después de la integración"],
["Mejora (M)","Sugerencia o ajuste fino","Backlog"]])}
''')

# ───────── 09 ─────────
RIE = [
 ('R01', 'Promover hipótesis a definitivo', 'Valores sin validación integral se aplican como finales', 'Media', 'Alto', 'Estados DA/CE/PV visibles en el consolidado; aprobación expresa', 'BAL-01D.8'),
 ('R02', 'Base equivocada', 'Partir de main o de una rama anterior pierde MEC/UX', 'Baja', 'Crítico', 'Base ux-02; verificación por contenido; clon completo', 'BAL-02'),
 ('R03', 'Divergencia D.6 / E.8', 'Dos definiciones de la misma prenda', 'Alta', 'Medio', 'DD8-02 antes del bloque 6', 'BAL-02'),
 ('R04', 'Museo sustituye el histórico', 'M1/M2 de E.7 reducen 12,5 pp', 'Media', 'Alto', 'D.7: M0 + términos aditivos; T02', 'BAL-02 bloque 7'),
 ('R05', 'Inflación de £', 'Techo 52,5 pp del Museo', 'Media', 'Medio', 'Tope de bloque; K15', 'E.10'),
 ('R06', 'Muestra pequeña', '7 regulares, 2 casuales, 2 intensivas', 'Alta', 'Medio', 'E.10 con 30/20/20 semillas', 'E.10'),
 ('R07', 'Casual rezagado', 'Sin Asia al día 30 (2 partidas); demora de procesamiento', 'Media', 'Alto', 'K06; E6-DRAIN; pistas', 'E.10'),
 ('R08', 'Pérdida de partidas', 'Migraciones mal hechas', 'Baja', 'Crítico', 'Bloque 8; guardados de 3 versiones; copias', 'BAL-02'),
 ('R09', 'Regresión de arte o interfaz', 'Se reemplaza arte o se rompe UX-01', 'Media', 'Alto', 'Inventario por hash; capturas móviles', 'BAL-02'),
 ('R10', 'Offline erróneo', 'Créditos duplicados o perdidos', 'Media', 'Alto', 'K19; pruebas con reloj simulado', 'E.10/BAL-03'),
 ('R11', 'Prestigio desplaza visitas', 'Paleontología cambia la ruta continental', 'Media', 'Medio', 'K16 (CAND-sin-paleo)', 'E.10'),
 ('R12', 'Colas alteradas', 'D.7/D.8 no deben cambiar capacidad', 'Baja', 'Alto', 'DA-D7-02; prueba T23', 'BAL-02'),
 ('R13', 'Service Worker obsoleto', 'Caché desactualizada tras cambiar versión', 'Media', 'Medio', 'Versionado de `sw.js`; prueba de actualización', 'BAL-02 bloque 9'),
 ('R14', 'Ritmo del Museo desmedido', 'Completismo agota al intensivo', 'Media', 'Medio', 'Topes y rendimientos decrecientes de D.7', 'E.10'),
 ('R15', 'Dependencia de E.9', 'Resultados de E.9 contradicen D.7', 'Media', 'Medio', 'DD8-05; revisión documentada', 'E.9/E.10'),
 ('R16', 'Clon superficial', 'Historial incompleto', 'Media', 'Bajo', 'Clon completo antes de BAL-02', 'BAL-02'),
]
W('09-matriz-riesgos-regresiones.md', f'''
# 09 · Matriz de riesgos y regresiones

## Riesgos
{Tb(["ID","Riesgo","Detalle","Prob.","Impacto","Mitigación","Fase"],RIE)}

## Matriz de regresión (qué no debe cambiar)
{Tb(["Área","Invariante","Verificación"],[
["Guardado","Clave `gran_atlas_v05` y respaldo `el-gran-atlas-save` v1 cargan en partidas de 5.5.1, 5.7.0 y 5.7.2","Ida y vuelta; hashes de estado"],
["Probabilidades","Fósiles, cráneos, relictos, legendarios e indicios idénticos al control","Pruebas de tasas"],
["Colas","Capacidad vigente igual","T23 de D.7"],
["Catálogos","30 legendarios, 20 relictos, 431 coleccionables, 30 montajes, 1.000 especies, 125 regiones","Pruebas de catálogo"],
["Arte","Hashes de ilustraciones y de iconos","Inventarios `art0N`"],
["Interfaz","Marco móvil y barra de 9 iconos","Capturas"],
["Android","Certificado; sin APK no autorizada","Auditoría de preparación"],
["Evidencia","`docs/bal01e*` y `docs/bal01d*` intactos","`git diff` vacío"]])}
''')

# ───────── 10 ─────────
FAS = [
 ('BAL-01D.8', 'Consolidación y planes', 'Esta etapa', 'Documentación'),
 ('BAL-01E.9', 'Implementación experimental del Museo (Codex)', 'En curso', 'Resultados D7 / T01–T25'),
 ('Decisiones', 'DD8-01, DD8-02, DD8-03, D7-P1…P7, AT-26, umbrales de cierre', 'Propietario', 'Aprobación'),
 ('BAL-01E.10', 'Evaluación integral (3 perfiles)', 'Tras E.9', 'Criterios K01–K20'),
 ('Cierre BAL-01', 'Veredicto', 'Tras E.10', 'Propietario'),
 ('BAL-02', 'Integración en 10 bloques sobre ux-02', 'Tras cierre', 'Pruebas y reversión por bloque'),
 ('BAL-03', 'Preview PC → móvil → APK de prueba (autorización)', 'Tras BAL-02', 'Defectos B0/B1 cerrados'),
 ('RC-01', 'Candidata a publicación', 'Tras BAL-03', 'Cierre de defectos bloqueantes'),
 ('Publicación', 'Despliegue de la versión pública', 'Tras RC-01', 'Autorización expresa'),
]
W('10-hoja-de-ruta.md', f'''
# 10 · Hoja de ruta actualizada hasta la publicación
{Tb(["Etapa","Contenido","Condición / estado","Salida"],FAS)}
*Sin fechas: dependen de E.9 y de las decisiones del propietario. El ROADMAP vigente enumera MEC-09E, TEST-01, BAL-01, BAL-02, BAL-03 y RC-01; el estado de TEST-01 queda para confirmar (DD8-03).*

## Etapas reservadas (fuera de alcance)
{Tb(["Etapa","Alcance","Dependencias que deben conservarse (sin implementar)"],[
["MON-01","Coronas, plazas adicionales, cosméticos, comodidad, pagos","Capacidad de colas Q0; plazas adicionales como parámetro; ganchos cosméticos de D.5–D.7; contenido científico siempre gratuito; sin saldo ni mecanismo de adquisición"],
["Introducción y tutorial definitivo","Primeras sesiones guiadas","Módulos futuros ocultos con pista (DA-E4-07); objetivos visibles; BAL-03 mide comprensión"],
["Música y efectos","Audio","Sin dependencias del balance; mantener un punto de extensión de la interfaz"],
["Eventos especiales","Calendario y recompensas","MEC-08: eventos de calendario desactivados [C]; ninguna pieza depende solo de un evento"],
["Preparación comercial y publicación","Ficha, políticas, versión","Hashes e integridad (`atlas-release.json`); autorización expresa; certificado Android"]])}
''')

# ───────── 11 ─────────
W('11-consolidado-excel.md', '''
# 11 · Consolidado Excel
`11-consolidado.xlsx`. Hojas: Resumen, Consolidado (filtros por área, estado y evidencia), Aprobadas, Pendientes, Propuestas, Procedencia, Ramas, Indicadores E10, Criterios, Bloques BAL02, Preservacion, Riesgos, Hoja de ruta.
Los estados y la evidencia usan listas desplegables para poder reclasificar sin romper el recuento del Resumen (fórmulas COUNTIF).
CSV equivalentes en `csv/`.
''')

# ───────── 12 ─────────
W('12-instrucciones-codex.md', '''
# 12 · Instrucciones finales para Codex

## Alcance y límites
1. Continuar BAL-01E.9 (Museo experimental) en `bal-01e/experimentacion`. **No** modificar `main`, `www` productivo, partidas reales ni generar APK.
2. Esta rama (`bal-01-diseno/experiencia-progresion`) es solo diseño y no se toca desde la rama experimental.

## Para E.9
3. Implementar M0 + términos D.7 como **aditivos**; el término histórico de conjuntos no se sustituye. Ejecutar T01–T25 de `bal01d7/11-pruebas-e-instrucciones-codex.md`.
4. Informar por separado: histórico, BDM, series, réplicas, maestría, reconocimiento, y el peso del bloque en el ingreso total.
5. Medir absorción real de huellas y garras por X1–X7.
6. Resolver AT-26 con una recomendación (congelar I–V o sustitución anatómica).
7. No cambiar probabilidades, capacidad de colas, relictos, legendarios ni indicios.

## Para E.10
8. Usar `05-protocolo-simulacion-e10.md`: tres perfiles, horizontes 7–540, 15 indicadores y criterios K01–K20; etiquetar cada cifra INT o AIS.
9. Conservar semillas 29, 31, 37, 41, 43, 47 y 53 como pares de continuidad; ampliar a 30/20/20.
10. Correr CAND-sin-paleo para K16 y las sensibilidades de 10/12 h por separado.
11. Registrar frecuencia de ofertas y compras por método, censura y corte `checkpointOnly`.

## Para el traspaso a BAL-02
12. Entregar, por bloque, los valores definitivos propuestos en una tabla `bloque, parámetro, valor, estado` con referencia al resultado que los respalda.
13. No proponer reemplazar el motor; proponer solo configuración aditiva y pruebas.
14. Documentar el hash del árbol `www` utilizado, para confirmar que sigue siendo el de `ux-02/revision-android`.

## Qué recoge D.8 de E.9 al terminar
Resultados de T01–T25, ingreso del Museo con D.7, absorción de excedentes, decisión AT-26, y cualquier contradicción con D.7 (se incorporan sin bloquear el resto: DD8-05).
''')

W('00-indice.md', '''
# 00 · Índice BAL-01D.8
1 `01-informe-ejecutivo` · 2 `02-consolidado-balance` · 3 `03-registro-decisiones` · 4 `04-matriz-configuraciones-procedencia` · 5 `05-protocolo-simulacion-e10` · 6 `06-criterios-cierre-bal01` · 7 `07-plan-integracion-bal02` · 8 `08-protocolo-validacion-bal03` · 9 `09-matriz-riesgos-regresiones` · 10 `10-hoja-de-ruta` · 11 `11-consolidado-excel` (+ `11-consolidado.xlsx`) · 12 `12-instrucciones-codex`.
Apoyo: `csv/`, `herramientas/` (generadores). Reproducir: `BAL01_RAIZ=. python3 -I docs/bal01d8/herramientas/d8_emit.py`.
''')

# ───────── CSV + XLSX ─────────
def C(n, head, rows):
    with open(f'{OUT}/csv/{n}.csv', 'w', encoding='utf-8-sig', newline='') as f:
        w = csv.writer(f); w.writerow(head); w.writerows(rows)
C('consolidado', ['id', 'area', 'asunto', 'contenido', 'estado', 'evidencia', 'fuente', 'nota'], [[c[0], c[1], c[2], c[3], d.EST[c[4]], c[5], c[6], c[7]] for c in d.CONS])
C('aprobadas', ['id', 'etapa', 'decision'], d.APROBADAS); C('pendientes', ['id', 'etapa', 'asunto', 'recomendacion', 'depende_E9'], d.PENDIENTES)
C('procedencia', ['parametro', 'valor', 'origen', 'documento', 'rama', 'estado', 'en_motor', 'simulacion_integral'], d.PROC)
C('ramas', ['rama', 'commit', 'fecha', 'version', 'contenido', 'situacion'], d.RAMAS); C('indicadores-e10', ['id', 'indicador', 'definicion', 'evidencia', 'fuente'], IND)
C('criterios', ['id', 'dimension', 'criterio', 'umbral', 'indicador'], CRI); C('riesgos', ['id', 'riesgo', 'detalle', 'prob', 'impacto', 'mitigacion', 'fase'], RIE)
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
wb = Workbook(); wb.remove(wb.active); HF = Font(bold=True, color='FFFFFF'); FL = PatternFill('solid', fgColor='355C7D')
def sh(n, head, rows, widths=None):
    ws = wb.create_sheet(n); ws.append(head)
    for c in ws[1]: c.font = HF; c.fill = FL; c.alignment = Alignment(wrap_text=True, vertical='top')
    for r in rows: ws.append(list(r))
    ws.freeze_panes = 'A2'; ws.auto_filter.ref = ws.dimensions
    for i, col in enumerate(ws.columns): ws.column_dimensions[col[0].column_letter].width = (widths or {}).get(i, min(60, max(10, max(len(str(c.value or '')) for c in col[:60]) + 2)))
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment = Alignment(wrap_text=True, vertical='top')
    return ws
ws = sh('Consolidado', ['id', 'área', 'asunto', 'contenido', 'estado', 'evidencia', 'fuente', 'nota'], [[c[0], c[1], c[2], c[3], d.EST[c[4]], c[5], c[6], c[7]] for c in d.CONS], {3: 70, 7: 40})
dv = DataValidation(type='list', formula1='"' + ','.join(d.EST.values()) + '"'); ws.add_data_validation(dv); dv.add(f'E2:E{len(d.CONS) + 1}')
dv2 = DataValidation(type='list', formula1='"INT,AIS,DIS,COD,PRO"'); ws.add_data_validation(dv2); dv2.add(f'F2:F{len(d.CONS) + 1}')
rs = wb.create_sheet('Resumen', 0); rs.append(['Estado', 'Elementos', 'Fórmula'])
for i, v in enumerate(d.EST.values(), start=2): rs.append([v, f'=COUNTIF(Consolidado!$E$2:$E${len(d.CONS) + 1},A{i})', 'COUNTIF'])
rs.append(['Total', '=SUM(B2:B6)', '']); rs.append([]); rs.append(['Área', 'Elementos'])
for i, a in enumerate(d.AREAS, start=10): rs.append([a, f'=COUNTIF(Consolidado!$B$2:$B${len(d.CONS) + 1},A{i})'])
for c in rs[1]: c.font = HF; c.fill = FL
rs.column_dimensions['A'].width = 42
sh('Aprobadas', ['id', 'etapa', 'decisión'], d.APROBADAS); sh('Pendientes', ['id', 'etapa', 'asunto', 'recomendación', 'depende E9'], d.PENDIENTES); sh('Propuestas', ['id', 'tema', 'propuesta', 'estado'], d.NUEVAS, {2: 90})
sh('Procedencia', ['parámetro', 'valor', 'origen', 'documento', 'rama', 'estado', 'en motor', 'simulación integral'], d.PROC); sh('Ramas', ['rama', 'commit', 'fecha', 'versión', 'contenido', 'situación'], d.RAMAS, {4: 80})
sh('Indicadores E10', ['id', 'indicador', 'definición', 'evidencia', 'fuente'], IND, {2: 80}); sh('Criterios', ['id', 'dimensión', 'criterio', 'umbral', 'indicador'], CRI, {2: 80})
sh('Bloques BAL02', ['bloque', 'nombre', 'archivos', 'dependencias', 'configuraciones', 'riesgos', 'pruebas', 'reversión', 'aceptación'], BLQ, {2: 50, 4: 50, 5: 40, 6: 40, 7: 40})
sh('Preservacion', ['capacidad', 'archivos', 'verificación'], d.PRESERVA, {1: 80}); sh('Riesgos', ['id', 'riesgo', 'detalle', 'prob', 'impacto', 'mitigación', 'fase'], RIE); sh('Hoja de ruta', ['etapa', 'contenido', 'condición', 'salida'], FAS)
wb.save(OUT + '/11-consolidado.xlsx'); print('ok', N, dict(cnt))
