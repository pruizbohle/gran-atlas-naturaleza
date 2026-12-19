> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 03 · Matriz detallada de archivos, funciones y cambios

Números de línea medidos en `www/js/app.js` del commit `6af842b4` (11.130 líneas). Los anclajes marcados [E] provienen de los parches de Codex (`scripts/e4–e9`) y confirman dónde engancha el experimento, no son código de producción. **Si un ancla [H] no coincide al empezar, se corrige en BAL-02.0 antes de implementar.**

Resumen: 21 filas · parámetro simple/mixto 7 · funcionalidad experimental 11 · sin cambio 3. CSV: `csv/matriz-tecnica.csv`.

## 1 Economía y prestigio
**Subvención de la Sociedad** — `www/js/app.js`
- Identificador / ancla: sociedad_1 (RESEARCH_NODES L2111); grant=Math.round((35+discovered*5)*(1+upgrades.grantBonus+amuleto 0,05)) L2996
- Actual: Subvención fija por descubrimiento, +25 % con sociedad_1 [C]
- Cambio: Ajustar fórmula/parámetros según CE consolidada (D.8 doc 02) sin cambiar identificadores · **Tipo:** Parámetro
- Dependencias: Bloque 1 antes que 2 · Duplicación: Medio: dos lugares calculan grant (L2111 y L2996)
- UI: Sí: texto de la subvención
- Aceptación: Prueba de caracterización de grant antes/después; mismas entradas → misma salida si no cambia parámetro

**Conocimiento automático/manual** — `www/js/app.js`
- Identificador / ancla: encounter(): const k=Math.round((manual?3:1.5)*knowledgeBonus()) L2845 y const knowledgeGain=Math.round((manual?5:3)*knowledgeBonus()) L2864; knowledgeBonus L2629
- Actual: Cantidad fija por búsqueda; no hay escala automática ni por etapa [C]
- Cambio: Portar la escala de conocimiento automático (35 %; transición 60→45→35 %) como función propia y no como parche de cadena. Anclas de Codex: reemplazo de L2845/L2864 por window.b.pay(manual,…) [E] · **Tipo:** Funcionalidad experimental
- Dependencias: Ledger de bal02 (fracción acumulada bFraction) · Duplicación: Alto: no duplicar con knowledgeBonus; un solo punto de pago
- UI: Texto de ayuda de conocimiento
- Aceptación: Misma semilla: manual ×1; automático ×escala; fracción acumulada sin pérdida (suma en micro-K) · **E10-01**

**Rangos / umbrales de prestigio** — `www/js/mec04-society.js`
- Identificador / ancla: RANKS L68 (20 rangos, valores «provisionales, centralizados para BAL-01»)
- Actual: Umbrales y beneficios en una sola tabla [C]
- Cambio: Aplicar compuertas de prestigio 10/53/116/125 y fuentes de prestigio por ediciones (e5-prestige): son datos de la tabla + nuevas fuentes · **Tipo:** Parámetro + funcionalidad (fuentes nuevas)
- Dependencias: Bloque 1; fuentes dependen de museo (B8) · Duplicación: Medio: prestigio en state.prestige y en RANKS
- UI: Barra de rango
- Aceptación: Ningún rango se pierde; prestigio nunca disminuye (ver 05 §migración)

**Tope offline y tick** — `www/js/app.js`
- Identificador / ancla: MAX_OFFLINE_MS=8*60*60*1000 L4; tick() L5929; elapsed=Math.min(MAX_OFFLINE_MS,…) L5932
- Actual: 8 h vigentes [C]
- Cambio: No cambiar en producción. La sensibilidad de 12 h de E.6 es solo experimental (job.end-job.at>MAX_OFFLINE_MS→43200000) · **Tipo:** Sin cambio
- Dependencias: Colas (B4) · Duplicación: Bajo
- UI: —
- Aceptación: Offline 8 h/72 h intacto (prueba MEC-09D existente)

## 2 Investigaciones
**Catálogo de nodos de investigación** — `www/js/app.js`
- Identificador / ancla: RESEARCH_NODES L2099; RESEARCH_V315_BALANCE L2141; RESEARCH_V315_NODES L2142; RESEARCH_V317_NODES L2165; formato {id,name,desc,branch,money,knowledge,req,once,effect(s)}
- Actual: Nodos existentes; no contiene n_equip_*, n_exp_oc ni d4_campanas [C]
- Cambio: Añadir los nodos del catálogo experimental (97 nodos: catalogo.json + adenda.json) como datos nuevos con ids estables; portar el código de cada efecto · **Tipo:** Funcionalidad experimental (datos + efecto)
- Dependencias: Bloque 2 tras 1; efectos tocan B3–B8 · Duplicación: Alto: ids nuevos no deben chocar con compras existentes; no renombrar ids vigentes
- UI: Árbol de investigaciones
- Aceptación: Cada nodo: comprar → efecto observable mínimo; compras previas se conservan

**Precios y reembolsos** — `www/js/app.js`
- Identificador / ancla: state.purchases / state.upgrades (merge en load L2432)
- Actual: Compras guardadas por id [C]
- Cambio: Cambios de precio no reembolsan ni cobran retroactivo [P] · **Tipo:** Regla
- Dependencias: Migración (05) · Duplicación: Medio
- UI: —
- Aceptación: Guardado V5.7.0 con compras → misma lista tras migrar

## 3 Instalaciones
**Niveles de instalaciones/campamento** — `www/js/mec02-camp.js`
- Identificador / ancla: FACILITIES L23; levels:[ … ] por instalación (L27, L37, L47)
- Actual: Niveles con requisitos [C]
- Cambio: Aplicar el nivel/tabla de requisitos consolidado; las compuertas de etapa (e4 stage floors) entran en f.levels[lv] (ancla «const next=f.levels[lv],reasons=[];» [E]) · **Tipo:** Parámetro + funcionalidad (compuertas de etapa)
- Dependencias: Prestigio/etapa (B1) · Duplicación: Medio
- UI: Panel de campamento
- Aceptación: Ningún nivel comprado retrocede

**Plazas de colas por instalación** — `www/js/app.js · www/js/mec03-collect.js`
- Identificador / ancla: g.maxVoyages() L2691; AtlasMEC03Actions.startProspection/collectProspection; startExcavation L3908/collectExcavation L3923; startRelictSurvey L4100; startTrade3300 L7259
- Actual: Capacidades fijas por instalación [C]
- Cambio: Capacidades consolidadas (Caravana [1,2,2,3,4], Prospecciones [1,2,2,2,3], Excavaciones [1,2,2,3,3] en el harness [E]) como tabla única · **Tipo:** Parámetro
- Dependencias: Libro de contabilidad de instalaciones (e6-ledger) si se porta · Duplicación: Medio: cuatro rutas distintas de reserva
- UI: Contadores de plazas
- Aceptación: Tests de reserva con el máximo de plazas por nivel

## 4 Expediciones
**Recompensa de expedición** — `www/js/app.js`
- Identificador / ancla: resolveVoyageReward L5131; voyageKnowledgeReward L5130; state.voyages.push({id:state.voyageSeq… [E]
- Actual: Resuelve recompensa al terminar [C]
- Cambio: Estampar reglas al reservar (instantánea e8Gear/“rules”) y resolver con ellas · **Tipo:** Funcionalidad experimental
- Dependencias: B7 equipamiento, B2 nodos · Duplicación: Alto: legado sin instantánea → reglas antiguas
- UI: Resumen de expedición
- Aceptación: Reservas heredadas mantienen fórmula y hora de fin

**Documentos cartográficos** — `www/js/app.js`
- Identificador / ancla: addInventory(id,1);pushLog('Documento cartográfico: …') L5170
- Actual: Premio fijo [C]
- Cambio: Tabla de aparición consolidada · **Tipo:** Parámetro
- Dependencias: Cartografía (B4b) · Duplicación: Medio
- UI: Registro
- Aceptación: Probabilidad/aparición reproducible por semilla

## 5 Cartografía
**Sistema de cartografía** — `www/js/app.js`
- Identificador / ancla: CARTOGRAPHY3400 L7559; prepareCartography3400(newJob); job.cartography?.version===1
- Actual: Trabajos con datos cartográficos versionados [C]
- Cambio: Sorteo/aparición experimental de e4: portar como función; no cambiar version===1 sin migrar · **Tipo:** Funcionalidad experimental
- Dependencias: Bloque 4 · Duplicación: Medio
- UI: Panel cartográfico (cambios de UI diferidos en E.9)
- Aceptación: Trabajos con cartography.version 1 se leen igual

## 6 Colas y liquidación offline
**Cola de búsquedas automáticas** — `www/js/app.js`
- Identificador / ancla: queueAutomaticSearches L5849; autoPending/autoRemainder (initialState L2268)
- Actual: Cola con tope offline 8 h [C]
- Cambio: Ventanas de cola Q0 y 8/10/12 h solo como configuración experimental; en producción mantener 8 h salvo decisión · **Tipo:** Parámetro
- Dependencias: E10-06 · Duplicación: Medio
- UI: —
- Aceptación: Liquidación offline equivalente antes/después (misma entrada → mismo resultado) · **E10-06**

**Reservas y liquidación unificada** — `www/js/app.js`
- Identificador / ancla: tick() L5929 y rutas de cada instalación
- Actual: Cada actividad liquida por su cuenta [C]
- Cambio: Un registro de «reglas al reservar» común (no reescribir tick) · **Tipo:** Funcionalidad experimental
- Dependencias: Bloques 3,4,5,6,7 · Duplicación: Alto
- UI: —
- Aceptación: Reserva→cierre de app→reabrir: cobra una sola vez

## 7 Comercio
**Caravana / comercio** — `www/js/app.js`
- Identificador / ancla: startTrade3300 L7259; settleTrade3300 L7270; normalizeCommerce3300; mergeLogistics3390
- Actual: Contratos con liquidación [C]
- Cambio: Solo adaptar plazas y costes de los materiales consolidados; tasas y decisiones de comercio quedan fuera [E10-07] · **Tipo:** Parámetro
- Dependencias: B3 · Duplicación: Medio
- UI: Panel de comercio
- Aceptación: Mismas liquidaciones con configuración antigua

## 8 Paleontología
**Yacimientos y excavación** — `www/js/app.js`
- Identificador / ancla: MUSEUM_DIG_SITES L3830; startExcavation L3908 (canStart: state.money>=site.money&&state.knowledge>=site.knowledge [E]); collectExcavation L3923; if(random()<site.tooth){addInventory… [E]
- Actual: Precio fijo y aleatorio de dientes [C]
- Cambio: Precio con descuento (gancho único de precio); desarrollo de muestras I–V (E.7) como estructura nueva state.bal02.paleo; job.e7?.tooth · **Tipo:** Funcionalidad experimental
- Dependencias: B7 (descuento del abrigo), B2 · Duplicación: Alto: dos puntos usan el precio (comprobación y cobro)
- UI: Panel de excavación
- Aceptación: Precio mostrado == precio cobrado; descuento tope 30 %

**Montajes y AT26** — `www/js/paleo-science-ux02f.js · www/js/app.js`
- Identificador / ancla: mounts (oviraptor_mount, pteranodon_mount, quetzalcoatlus_mount…); fossil_cranial_crest, fossil_hollow_bone
- Actual: Montajes existentes en inventario [H: ubicación exacta por confirmar en BAL-02.0]
- Cambio: Aplicar AT26 como receta de mejora II/IV; los montajes existentes quedan en nivel I · **Tipo:** Funcionalidad experimental
- Dependencias: Migración (05) · Duplicación: Medio
- UI: Ficha de montaje
- Aceptación: 8 mejoras: −1 cresta +3 hueso hueco; nunca consume lo ya montado

## 9 Equipamiento
**Prendas de torso** — `www/js/inventory-ux01f.js`
- Identificador / ancla: garments L72–75: naturalist_vest, exploration_jacket, waterproof_coat, advanced_expedition_coat; slot:'torso', bonus:'Efectos pendientes de BAL-01.', pendingBalance:true
- Actual: Existen y se equipan pero no tienen efecto [C]
- Cambio: Retirar pendingBalance y dar los efectos S5 (EF-01,02,03,06,07 y −5 % £ excavación); sustituir el texto de «Efectos pendientes» · **Tipo:** Funcionalidad experimental
- Dependencias: B3 (hallazgo ambiental), B4, B8 · Duplicación: Medio: efectos leídos en tres lugares (ambiental, alimentación, reserva)
- UI: Texto de prenda; taller muestra efectos (app.js L10897 «recetas y efectos pendientes de BAL-0…»)
- Aceptación: Cada prenda: efecto aplicado una vez; sin efecto doble al reequipar

**Ranuras de equipo** — `www/js/app.js`
- Identificador / ancla: equipment:{instrument,hat,necklace,torso} L2268; restoreGame L2555; limpieza L7803/L4971
- Actual: 4 ranuras [C]
- Cambio: Sin ranuras nuevas (0 extra, E.8) · **Tipo:** Sin cambio
- Dependencias: — · Duplicación: Bajo
- UI: —
- Aceptación: El conjunto de ranuras no cambia

## 10 Museo y colecciones
**Ingreso del museo** — `www/js/app.js`
- Identificador / ancla: museumFossilSetBonus L3895 (bonos históricos 12,5 pp), museumCurationBonus L3899, exhibitIncome L4461, museumRate L4462 (medallón museum_medallion)
- Actual: Suma de bonos históricos + curaduría [C]
- Cambio: Añadir un único término museoBal() de ≤10 pp al ingreso, sin tocar el histórico · **Tipo:** Funcionalidad experimental
- Dependencias: Paleo (B6), equipamiento (B7) · Duplicación: Alto: museumRate se invoca en varias vistas (L4756/4795/4890) — usar una sola función
- UI: Panel de museo
- Aceptación: Ingreso total = histórico + nuevo; nuevo ≤10 pp · **E10-05**

**Coleccionables y gabinetes** — `www/js/mec01-core.js · mec05-museum.js · museum-curation-v3380.js`
- Identificador / ancla: collectionRegistry; state.museum.cabinets; 431 coleccionables/32 colecciones/11 familias
- Actual: Registro de coleccionables y gabinetes [C]
- Cambio: K del primer hallazgo (10/25/60/150), donaciones, maestría, gabinetes 10/15/25 %, exposición destacada · **Tipo:** Funcionalidad experimental
- Dependencias: Migración retroactiva (05) · Duplicación: Alto
- UI: Panel de colecciones
- Aceptación: Sin K doble por id; escala 0,5 solo en K nuevo · **E10-02, E10-04**

**Artefactos científicos y reconocimiento** — `www/js/mec06-workshop.js · mec08-recognition.js`
- Identificador / ancla: 20 artefactos; MEC06 (globo celeste −10 % duración clásica, estereoscopio +15 % fotografía)
- Actual: Funciones MEC06 vigentes [C]
- Cambio: 7 extensiones sobre acciones existentes; exposición/uso excluyentes; reconocimiento sin P extra · **Tipo:** Funcionalidad experimental
- Dependencias: B6, B7 · Duplicación: Medio
- UI: Ficha del artefacto
- Aceptación: 32 pruebas E.9 reproducidas sobre producción
