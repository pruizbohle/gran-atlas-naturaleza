> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 01 · Informe técnico de preparación de BAL-02

## 1. Conclusión
- **Base recomendada:** `ux-02/revision-android`, commit **`6af842b4`** (`6af842b49f48068e3062a571d40c354d87a2e24f`). Es la punta de la rama; su único cambio frente a `f999f694` (el commit validado con 1.408 pruebas) son 7 archivos de registro (ROADMAP.md y docs/ux02), sin código. Ver `02-commit-base-recomendado.md`.
- BAL-02 se hará en ramas nuevas `bal02/*` creadas desde ese commit, **sin fusionar ramas completas**: de `bal-01`, `bal-01e` y `bal-01-diseno` solo se importan documentos y herramientas elegidos.
- El motor de producción **no contiene** los efectos experimentales (nodos `n_equip_*`, `n_exp_oc`, `d4_campanas`, bloque de museo `e9`, etc.): Codex los inyecta con parches de cadena sobre `app.js`. Por tanto casi todo el contenido de BAL-02 es **funcionalidad experimental que hay que portar como código**, y solo una parte son cambios de parámetros (ver matriz, columna «Tipo»).
- Dependencia de E.10: **7 puntos** quedan marcados `[E10]`; no bloquean ningún bloque (se implementan con el valor recomendado y marca).

## 2. Verificación de la base (§1 del encargo)
| Criterio | Resultado | Evidencia |
|---|---|---|
| Historial y divergencias | Verificado con historial completo (fetch --unshallow) | evidencia/verificacion-base.txt §1–3 |
| Igualdad efectiva de los archivos del motor | Árbol www idéntico (bb48083b9e) en base, bal-01, bal-01e y bal-01-diseno; también package.json, package-lock, capacitor.config.json, android-native y .github | §2; no se dedujo por nombres de archivo |
| Diferencias reales bal-01/bal-01e | Solo ROADMAP.md, docs, scripts, tests/paleo01.test.cjs (traza tras ATLAS_PALEO_METRICS==="1") y tests/helpers/mec01-game.cjs | §3 [C]; no cambian comportamiento de producción |
| Avances MEC, UX, arte, integración | MEC-09D/E, UX-01F/G, UX-02, INT-01, GM05, relictos, museo avanzado: todos ancestros; arte de art-camp-03/art-obj-13 presente por contenido | §1 |
| Preservación del Game Master | Canal GM aislado: acceptsSaveChannel rechaza partidas con la clave gmTest (app.js L3, save-manager.js L8); módulos GM en www/js/gm06, gm07-*; constructores en scripts/mec09e/ (build-gm, build-android-gm, gm-panel, gm-clock) | [C]; lógica de panel GM no se tocó |
| Compatibilidad del código Android | android-native/ (AtlasExportPlugin, AtlasImportPlugin, atlas-signing.gradle) y capacitor.config.json (webDir www) iguales en toda la familia; appId com.elgranatlas.naturaleza.beta314; paquete GM planificado com.elgranatlas.naturaleza.gmtest | [C]; compilación en dispositivo = pendiente de TEST-01 |
| Manifiestos, versiones y caché | atlas-integrity.json v5.7.0: 9.168 archivos, 0 faltantes, 0 con hash distinto; revision de atlas-release.json == CACHE de sw.js; digest del manifiesto == sw.js; package.json 5.7.0 | §4 [C] |


**Ramas y ascendencia**
| Rama | Commit | Relación | www (árbol) | Motor igual | Papel |
|---|---|---|---|---|---|
| ux-02/revision-android | 6af842b4 | BASE (punta). Padre f999f694 = commit validado con 1.408 pruebas; la punta solo cambia 7 archivos de registro (ROADMAP.md y docs/ux02; sin código) | bb48083b9e | — | BASE RECOMENDADA |
| bal-01/auditoria-cuantitativa | e0222d25 | Nace de f999f694: 19 commits por delante, 2 por detrás de la punta (no desciende de ella) | bb48083b9e | Sí (árbol www idéntico) | Solo fuente de docs/herramientas; no fusionar |
| bal-01e/experimentacion | cae506c1 | Nace de f999f694: 60 por delante, 2 por detrás. Rama de Codex (experimental) | bb48083b9e | Sí (árbol www idéntico; el motor experimental se inyecta con parches en scripts/) | Fuente de datos y anclas; NO tocar, NO fusionar |
| bal-01-diseno/experiencia-progresion | 21063883 | Desciende de la punta 6af842b4: 31 commits por delante, solo documentación | bb48083b9e | Sí | Rama de diseño; hereda BAL-02-PRE |
| mec-09e/v5.7.0-beta · android/gm-test-v5.7.0 | ad4078fb · f27b6398 | Ancestros de la base (MEC-09E y canal GM 5.7.0) | 5acaacca93 | No: la base añade UX-01F/G y UX-02 | Ya incorporadas; no se usan como base |
| main | 9006b53b | Ancestro. Versión pública 5.5.1; ≈2.400 archivos de www menos | — | No | Intacta; no se toca |
| art-camp-03 · art-obj-13 | 9f310846 · ec84903d | NO son ancestros (merge-base d7cc4cb3). Sus archivos www están idénticos o superados en la base (0 ausentes de 2.336/2.269 comparados por hash de blob) | — | Superados | Arte ya incorporado por contenido; no fusionar |


Ancestros de la base verificados con `merge-base --is-ancestor`: main, integration/int-01, mec-09d/consolidation, mec-09e/v5.7.0-beta, android/gm-test-v5.7.0, ux-01g/consolidacion-movil-gm, ux-01f/inventario-equipo-taller, feat/relictos-5, feat/museo-avanzado-v3380, gm05/consolidacion-mundial, feat/v560-beta.

**Avisos**
- Los metadatos de versión (5.7.0 en package.json/atlas-release.json/sw.js) no cambiaron en UX-02; el APK GM planificado se llama 5.7.2 (código 50702). La coherencia versión/APK es un punto de cierre de BAL-02.10, no un bloqueo actual.
- El desfase de 2 commits «por detrás» de bal-01/bal-01e respecto a la punta son los 7 archivos de registro UX-02F E (ROADMAP.md y docs/ux02); no aportan código.
- Corrección de D.8 §1: D.8 afirmó que bal-01/bal-01e derivaban de ux-02 con base en un clon superficial. Con historial completo la relación es de hermanas del padre f999f694 (árbol www igual, ascendencia no). La conclusión práctica no cambia: la base es la misma para el motor.

Los resultados reproducibles están en `evidencia/verificacion-base.txt`, generado por `herramientas/verificar_base.sh` (solo lectura de objetos Git; extrae a `/tmp`).

## 3. Incorporación de los resultados de BAL-01E.9 (§2)
| Id | Tema | Valor o decisión | Estado | Fuente |
|---|---|---|---|---|
| E9-01 | Equipamiento | Candidato S5, variante «coste»; prendas n_equip_1..4; activar EF-01,02,03,06,07; sustituir EF-04/05 por −5 % £ de excavación (abrigo impermeable), tope −30 %; instantánea al reservar; sin cobros retroactivos; 0 ranuras extra | Recomendado experimentalmente (confirmación del propietario deseable por conflicto con D.6) | docs/bal01e8/configuracion.json [E] |
| E9-02 | Corrección anatómica AT26 | 8 mejoras (oviraptor y pteranodon II/IV y equivalentes): cada una cambia 1 fossil_cranial_crest por 3 fossil_hollow_bone (fragmentDelta +2, toothDelta −1) | Recomendado experimentalmente | docs/bal01e8/AT26.json [E] |
| E9-03 | Museo variante moderada | variants{historica:0, D7:1, moderada:0.5}; recomendada = moderada con S5 y AT26; bloque nuevo ≤10 pp | Recomendado experimentalmente; escala exacta [E10] | docs/bal01e9/configuracion.json [E] |
| E9-04 | Bonos históricos | Se conservan los conjuntos fósiles históricos (máx. 12,5 pp = 5+5+2,5) y los premios existentes; el nuevo ingreso zoológico no pasa de 10 pp (≈9,09 % del ingreso zoológico total) | Recomendado experimentalmente (conservación = decisión aprobada D.7) | D.7 + E.9 [E] |
| E9-05 | Réplicas didácticas corregidas | 60 recetas; primera desde nivel III (Norteamérica), segunda desde V (Sudamérica); materiales 55 % huellas y 50 % garras de las recetas D.7; sin dientes, cráneos ni fragmentos; efecto 1,1896 pp (tope 1,2) | Recomendado experimentalmente; nivel de la segunda réplica [E10] | docs/bal01e9/replicas.json [E] |
| E9-06 | Recompensas científicas por coleccionar reducidas | K del primer hallazgo 10/25/60/150 una vez; mitad descubierta paga ¼ del sello; cada familia (11) paga ¼ de la suma de sus sellos; escala 0,5 solo sobre K nuevo (mediana al migrar 2.881 K vs 5.724 K en D.7 sobre 7 partidas regulares) | Recomendado experimentalmente; pago escalonado para casuales [E10] | README E.9 [E] |
| E9-07 | Reconocimiento sin prestigio extra | Familias y gabinetes dan reconocimiento (≤0,8 pp) sin P adicional; los 21 P potenciales de D.7 no se otorgan en moderada; monografías conservan hasta 5 P; hitos paleontológicos globales 7 P | Recomendado experimentalmente | README E.9 [E] |
| E9-08 | Funciones de artefactos verificadas | 20 artefactos; poseer registra; exponer e instrumento/uso son excluyentes; MEC06 intacto; 7 extensiones con acciones existentes (astrolabio +3 % K al reservar; bobina −4 % duración desde Extendida; cámara expuesta +15 % K inicial de imágenes; autómata ave +0,10 pp con huevos; máquina electrostática −10 % £ X1; microscopio −20 % espera X4; linterna +1 h a X6) | Recomendado experimentalmente (T01–T25 y R1–R7: 32/32 OK) | docs/bal01e9/artefactos.json, pruebas.json [E] |
| E9-09 | Componentes y topes del bloque | Desarrollo ≤4,5 pp (PD 0/1/2,5/4,5/7); series ≤0,8; réplicas ≤1,2; salas ≤0,9 (6 salas); maestría 0,0125 pp/lámina ≤1,2; reconocimiento ≤0,8; autómata 0,1; ventana especial X6 12–13 h hasta 1,2 pp. Máx. permanente 9,4896 + X6 0,5104 = 10 pp | Recomendado experimentalmente | README E.9 [E][A] |
| E9-10 | Excedentes X1–X8 y exposición destacada | X1–X7 voluntarios desde Norteamérica con ≥1 montaje; X8 conserva proyectos curatoriales originales; donaciones hasta 5 por id al 25 % × [1;.5;.25;.1;.1]; exposición destacada de 7 días experimentales ×1,25 del tema activo hasta 12 % | Recomendado; duración de la exposición [E10] | README E.9 [E] |
| E9-11 | Gabinetes e indicios | Límite interno del gabinete 10/15/25 % con 50/75/100 % descubierto; hasta 3 indicios por reliquia; 5/10/20 reconocidos pagan 50/100/200 K una vez; sin indicios nuevos ni cambios de aspecto | Recomendado experimentalmente | README E.9 [E] |
| E9-12 | Evidencia | 33 observaciones de 11 partidas sintéticas E6-INT (1 h por variante); prueba extrema catálogo completo: 25.392 K y 21 P (D.7) vs 12.755 K y 0 P (moderada); 21 ensayos de excedentes desde el día 540 | Comprobado en simulación (no en jugadores reales) | README E.9 [E] |


**Pendiente de E.10 (no bloquea)**
| Id | Qué comprobar | Área | Parámetro afectado |
|---|---|---|---|
| E10-01 | Perfiles y semillas con y sin paleontología (S5 constante) | Sensibilidad del balance | Parámetro: ninguno fijo; define si 0,5 es la escala final |
| E10-02 | Juegos nuevos frente a migrados; escalonar el pago retroactivo (sobre todo casual) | Migración | bal02.retro.mode (inmediato/escalonado) |
| E10-03 | Elección entre reservar y gastar; liquidez de X1; escasez de garras; repeticiones de X3 | Excedentes | tablas de coste X1–X8 |
| E10-04 | Nivel de acceso a la segunda réplica y duración de la exposición destacada | Museo | replicas.nivel2 (V) · destacada.dias (7) |
| E10-05 | Ingreso desglosado base/histórico/permanente/temporal/atracción/puntual: objetivo 10 %, alerta 12 % | Museo | museo.topeBloque=10 pp |
| E10-06 | Caducidades y reservas offline con cambios de equipo/instrumento | Equipamiento/colas | — |
| E10-07 | Fuera de alcance: tasas, capacidades y decisiones de comercio | — | No se modifican |


Los documentos de D.8 **no se reescribieron**; las correcciones y los datos de E.9 que los sustituyen figuran en `01b-actualizacion-d8-e9.md` y prevalecen sobre D.8 en esos puntos.

## 4. Diferencia entre parámetro y funcionalidad
- **Parámetro simple:** subvención, topes, plazas, precios, ventanas de cola, escala de K (valor que ya existe en una tabla o fórmula del motor).
- **Funcionalidad experimental:** catálogo de 97 nodos con efectos, instantánea de equipo al reservar, pagador único de K con fracción, desarrollo de muestras I–V, réplicas, salas, maestría, donaciones, exposición destacada, extensiones de artefactos, retroactivo.
- Reparto en la matriz: ver `03` y la hoja «Resumen» del Excel.

## 5. Lo que no se hace
No se modifica el motor, `main`, `www`, Android, la rama de Codex ni partidas reales; no se genera APK; no se implementa monetización. BAL-02-PRE se detiene aquí.
