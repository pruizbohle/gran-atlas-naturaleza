# -*- coding: utf-8 -*-
"""BAL-02-PRE · datos. Cada hecho cita su origen: [C] comprobado en código/Git de la base 6af842b4,
[E] evidencia Codex (E.4–E.9), [A] aritmética, [H] hipótesis a verificar en BAL-02.0, [P] decisión del propietario, [E10] depende de E.10."""
BASE='6af842b4'; BASE_LARGO='6af842b49f48068e3062a571d40c354d87a2e24f'; VAL='f999f694'

# ---------------- Ramas (§1) ----------------
RAMAS=[
 # rama, commit, relación con la base, www, motor igual, papel en BAL-02
 ('ux-02/revision-android','6af842b4','BASE (punta). Padre f999f694 = commit validado con 1.408 pruebas; la punta solo cambia 7 archivos de registro (ROADMAP.md y docs/ux02; sin código)','bb48083b9e','—','BASE RECOMENDADA'),
 ('bal-01/auditoria-cuantitativa','e0222d25','Nace de f999f694: 19 commits por delante, 2 por detrás de la punta (no desciende de ella)','bb48083b9e','Sí (árbol www idéntico)','Solo fuente de docs/herramientas; no fusionar'),
 ('bal-01e/experimentacion','cae506c1','Nace de f999f694: 60 por delante, 2 por detrás. Rama de Codex (experimental)','bb48083b9e','Sí (árbol www idéntico; el motor experimental se inyecta con parches en scripts/)','Fuente de datos y anclas; NO tocar, NO fusionar'),
 ('bal-01-diseno/experiencia-progresion','21063883','Desciende de la punta 6af842b4: 31 commits por delante, solo documentación','bb48083b9e','Sí','Rama de diseño; hereda BAL-02-PRE'),
 ('mec-09e/v5.7.0-beta · android/gm-test-v5.7.0','ad4078fb · f27b6398','Ancestros de la base (MEC-09E y canal GM 5.7.0)','5acaacca93','No: la base añade UX-01F/G y UX-02','Ya incorporadas; no se usan como base'),
 ('main','9006b53b','Ancestro. Versión pública 5.5.1; ≈2.400 archivos de www menos','—','No','Intacta; no se toca'),
 ('art-camp-03 · art-obj-13','9f310846 · ec84903d','NO son ancestros (merge-base d7cc4cb3). Sus archivos www están idénticos o superados en la base (0 ausentes de 2.336/2.269 comparados por hash de blob)','—','Superados','Arte ya incorporado por contenido; no fusionar'),
]
ANCESTROS=['main','integration/int-01','mec-09d/consolidation','mec-09e/v5.7.0-beta','android/gm-test-v5.7.0','ux-01g/consolidacion-movil-gm','ux-01f/inventario-equipo-taller','feat/relictos-5','feat/museo-avanzado-v3380','gm05/consolidacion-mundial','feat/v560-beta']

CRITERIOS_BASE=[
 # criterio exigido, resultado, evidencia
 ('Historial y divergencias','Verificado con historial completo (fetch --unshallow)','evidencia/verificacion-base.txt §1–3'),
 ('Igualdad efectiva de los archivos del motor','Árbol www idéntico (bb48083b9e) en base, bal-01, bal-01e y bal-01-diseno; también package.json, package-lock, capacitor.config.json, android-native y .github','§2; no se dedujo por nombres de archivo'),
 ('Diferencias reales bal-01/bal-01e','Solo ROADMAP.md, docs, scripts, tests/paleo01.test.cjs (traza tras ATLAS_PALEO_METRICS==="1") y tests/helpers/mec01-game.cjs','§3 [C]; no cambian comportamiento de producción'),
 ('Avances MEC, UX, arte, integración','MEC-09D/E, UX-01F/G, UX-02, INT-01, GM05, relictos, museo avanzado: todos ancestros; arte de art-camp-03/art-obj-13 presente por contenido','§1'),
 ('Preservación del Game Master','Canal GM aislado: acceptsSaveChannel rechaza partidas con la clave gmTest (app.js L3, save-manager.js L8); módulos GM en www/js/gm06, gm07-*; constructores en scripts/mec09e/ (build-gm, build-android-gm, gm-panel, gm-clock)','[C]; lógica de panel GM no se tocó'),
 ('Compatibilidad del código Android','android-native/ (AtlasExportPlugin, AtlasImportPlugin, atlas-signing.gradle) y capacitor.config.json (webDir www) iguales en toda la familia; appId com.elgranatlas.naturaleza.beta314; paquete GM planificado com.elgranatlas.naturaleza.gmtest','[C]; compilación en dispositivo = pendiente de TEST-01'),
 ('Manifiestos, versiones y caché','atlas-integrity.json v5.7.0: 9.168 archivos, 0 faltantes, 0 con hash distinto; revision de atlas-release.json == CACHE de sw.js; digest del manifiesto == sw.js; package.json 5.7.0','§4 [C]'),
]
AVISOS_BASE=[
 'Los metadatos de versión (5.7.0 en package.json/atlas-release.json/sw.js) no cambiaron en UX-02; el APK GM planificado se llama 5.7.2 (código 50702). La coherencia versión/APK es un punto de cierre de BAL-02.10, no un bloqueo actual.',
 'El desfase de 2 commits «por detrás» de bal-01/bal-01e respecto a la punta son los 7 archivos de registro UX-02F E (ROADMAP.md y docs/ux02); no aportan código.',
 'Corrección de D.8 §1: D.8 afirmó que bal-01/bal-01e derivaban de ux-02 con base en un clon superficial. Con historial completo la relación es de hermanas del padre f999f694 (árbol www igual, ascendencia no). La conclusión práctica no cambia: la base es la misma para el motor.',
]
# ---------------- E.9 incorporado (§2) ----------------
E9=[
 # id, tema, valor/decisión, estado, fuente
 ('E9-01','Equipamiento','Candidato S5, variante «coste»; prendas n_equip_1..4; activar EF-01,02,03,06,07; sustituir EF-04/05 por −5 % £ de excavación (abrigo impermeable), tope −30 %; instantánea al reservar; sin cobros retroactivos; 0 ranuras extra','Recomendado experimentalmente (confirmación del propietario deseable por conflicto con D.6)','docs/bal01e8/configuracion.json [E]'),
 ('E9-02','Corrección anatómica AT26','8 mejoras (oviraptor y pteranodon II/IV y equivalentes): cada una cambia 1 fossil_cranial_crest por 3 fossil_hollow_bone (fragmentDelta +2, toothDelta −1)','Recomendado experimentalmente','docs/bal01e8/AT26.json [E]'),
 ('E9-03','Museo variante moderada','variants{historica:0, D7:1, moderada:0.5}; recomendada = moderada con S5 y AT26; bloque nuevo ≤10 pp','Recomendado experimentalmente; escala exacta [E10]','docs/bal01e9/configuracion.json [E]'),
 ('E9-04','Bonos históricos','Se conservan los conjuntos fósiles históricos (máx. 12,5 pp = 5+5+2,5) y los premios existentes; el nuevo ingreso zoológico no pasa de 10 pp (≈9,09 % del ingreso zoológico total)','Recomendado experimentalmente (conservación = decisión aprobada D.7)','D.7 + E.9 [E]'),
 ('E9-05','Réplicas didácticas corregidas','60 recetas; primera desde nivel III (Norteamérica), segunda desde V (Sudamérica); materiales 55 % huellas y 50 % garras de las recetas D.7; sin dientes, cráneos ni fragmentos; efecto 1,1896 pp (tope 1,2)','Recomendado experimentalmente; nivel de la segunda réplica [E10]','docs/bal01e9/replicas.json [E]'),
 ('E9-06','Recompensas científicas por coleccionar reducidas','K del primer hallazgo 10/25/60/150 una vez; mitad descubierta paga ¼ del sello; cada familia (11) paga ¼ de la suma de sus sellos; escala 0,5 solo sobre K nuevo (mediana al migrar 2.881 K vs 5.724 K en D.7 sobre 7 partidas regulares)','Recomendado experimentalmente; pago escalonado para casuales [E10]','README E.9 [E]'),
 ('E9-07','Reconocimiento sin prestigio extra','Familias y gabinetes dan reconocimiento (≤0,8 pp) sin P adicional; los 21 P potenciales de D.7 no se otorgan en moderada; monografías conservan hasta 5 P; hitos paleontológicos globales 7 P','Recomendado experimentalmente','README E.9 [E]'),
 ('E9-08','Funciones de artefactos verificadas','20 artefactos; poseer registra; exponer e instrumento/uso son excluyentes; MEC06 intacto; 7 extensiones con acciones existentes (astrolabio +3 % K al reservar; bobina −4 % duración desde Extendida; cámara expuesta +15 % K inicial de imágenes; autómata ave +0,10 pp con huevos; máquina electrostática −10 % £ X1; microscopio −20 % espera X4; linterna +1 h a X6)','Recomendado experimentalmente (T01–T25 y R1–R7: 32/32 OK)','docs/bal01e9/artefactos.json, pruebas.json [E]'),
 ('E9-09','Componentes y topes del bloque','Desarrollo ≤4,5 pp (PD 0/1/2,5/4,5/7); series ≤0,8; réplicas ≤1,2; salas ≤0,9 (6 salas); maestría 0,0125 pp/lámina ≤1,2; reconocimiento ≤0,8; autómata 0,1; ventana especial X6 12–13 h hasta 1,2 pp. Máx. permanente 9,4896 + X6 0,5104 = 10 pp','Recomendado experimentalmente','README E.9 [E][A]'),
 ('E9-10','Excedentes X1–X8 y exposición destacada','X1–X7 voluntarios desde Norteamérica con ≥1 montaje; X8 conserva proyectos curatoriales originales; donaciones hasta 5 por id al 25 % × [1;.5;.25;.1;.1]; exposición destacada de 7 días experimentales ×1,25 del tema activo hasta 12 %','Recomendado; duración de la exposición [E10]','README E.9 [E]'),
 ('E9-11','Gabinetes e indicios','Límite interno del gabinete 10/15/25 % con 50/75/100 % descubierto; hasta 3 indicios por reliquia; 5/10/20 reconocidos pagan 50/100/200 K una vez; sin indicios nuevos ni cambios de aspecto','Recomendado experimentalmente','README E.9 [E]'),
 ('E9-12','Evidencia','33 observaciones de 11 partidas sintéticas E6-INT (1 h por variante); prueba extrema catálogo completo: 25.392 K y 21 P (D.7) vs 12.755 K y 0 P (moderada); 21 ensayos de excedentes desde el día 540','Comprobado en simulación (no en jugadores reales)','README E.9 [E]'),
]
E10=[
 ('E10-01','Perfiles y semillas con y sin paleontología (S5 constante)','Sensibilidad del balance','Parámetro: ninguno fijo; define si 0,5 es la escala final'),
 ('E10-02','Juegos nuevos frente a migrados; escalonar el pago retroactivo (sobre todo casual)','Migración','bal02.retro.mode (inmediato|escalonado)'),
 ('E10-03','Elección entre reservar y gastar; liquidez de X1; escasez de garras; repeticiones de X3','Excedentes','tablas de coste X1–X8'),
 ('E10-04','Nivel de acceso a la segunda réplica y duración de la exposición destacada','Museo','replicas.nivel2 (V) · destacada.dias (7)'),
 ('E10-05','Ingreso desglosado base/histórico/permanente/temporal/atracción/puntual: objetivo 10 %, alerta 12 %','Museo','museo.topeBloque=10 pp'),
 ('E10-06','Caducidades y reservas offline con cambios de equipo/instrumento','Equipamiento/colas','—'),
 ('E10-07','Fuera de alcance: tasas, capacidades y decisiones de comercio','—','No se modifican'),
]
# ---------------- Matriz técnica (§3) ----------------
# prioridad, mecánica, archivo, función/constante/estructura, identificador, comportamiento actual, cambio, tipo, dependencias, riesgo duplicación, UI, prueba, E10
M=[
 # 1 Economía y prestigio
 (1,'Economía y prestigio','www/js/app.js','Subvención de la Sociedad','sociedad_1 (RESEARCH_NODES L2111); grant=Math.round((35+discovered*5)*(1+upgrades.grantBonus+amuleto 0,05)) L2996','Subvención fija por descubrimiento, +25 % con sociedad_1 [C]','Ajustar fórmula/parámetros según CE consolidada (D.8 doc 02) sin cambiar identificadores','Parámetro','Bloque 1 antes que 2','Medio: dos lugares calculan grant (L2111 y L2996)','Sí: texto de la subvención','Prueba de caracterización de grant antes/después; mismas entradas → misma salida si no cambia parámetro',''),
 (1,'Economía y prestigio','www/js/app.js','Conocimiento automático/manual','encounter(): const k=Math.round((manual?3:1.5)*knowledgeBonus()) L2845 y const knowledgeGain=Math.round((manual?5:3)*knowledgeBonus()) L2864; knowledgeBonus L2629','Cantidad fija por búsqueda; no hay escala automática ni por etapa [C]','Portar la escala de conocimiento automático (35 %; transición 60→45→35 %) como función propia y no como parche de cadena. Anclas de Codex: reemplazo de L2845/L2864 por window.b.pay(manual,…) [E]','Funcionalidad experimental','Ledger de bal02 (fracción acumulada bFraction)','Alto: no duplicar con knowledgeBonus; un solo punto de pago','Texto de ayuda de conocimiento','Misma semilla: manual ×1; automático ×escala; fracción acumulada sin pérdida (suma en micro-K)','E10-01'),
 (1,'Economía y prestigio','www/js/mec04-society.js','Rangos / umbrales de prestigio','RANKS L68 (20 rangos, valores «provisionales, centralizados para BAL-01»)','Umbrales y beneficios en una sola tabla [C]','Aplicar compuertas de prestigio 10/53/116/125 y fuentes de prestigio por ediciones (e5-prestige): son datos de la tabla + nuevas fuentes','Parámetro + funcionalidad (fuentes nuevas)','Bloque 1; fuentes dependen de museo (B8)','Medio: prestigio en state.prestige y en RANKS','Barra de rango','Ningún rango se pierde; prestigio nunca disminuye (ver 05 §migración)',''),
 (1,'Economía y prestigio','www/js/app.js','Tope offline y tick','MAX_OFFLINE_MS=8*60*60*1000 L4; tick() L5929; elapsed=Math.min(MAX_OFFLINE_MS,…) L5932','8 h vigentes [C]','No cambiar en producción. La sensibilidad de 12 h de E.6 es solo experimental (job.end-job.at>MAX_OFFLINE_MS→43200000)','Sin cambio','Colas (B4)','Bajo','—','Offline 8 h/72 h intacto (prueba MEC-09D existente)',''),
 # 2 Investigaciones
 (2,'Investigaciones','www/js/app.js','Catálogo de nodos de investigación','RESEARCH_NODES L2099; RESEARCH_V315_BALANCE L2141; RESEARCH_V315_NODES L2142; RESEARCH_V317_NODES L2165; formato {id,name,desc,branch,money,knowledge,req,once,effect(s)}','Nodos existentes; no contiene n_equip_*, n_exp_oc ni d4_campanas [C]','Añadir los nodos del catálogo experimental (97 nodos: catalogo.json + adenda.json) como datos nuevos con ids estables; portar el código de cada efecto','Funcionalidad experimental (datos + efecto)','Bloque 2 tras 1; efectos tocan B3–B8','Alto: ids nuevos no deben chocar con compras existentes; no renombrar ids vigentes','Árbol de investigaciones','Cada nodo: comprar → efecto observable mínimo; compras previas se conservan',''),
 (2,'Investigaciones','www/js/app.js','Precios y reembolsos','state.purchases / state.upgrades (merge en load L2432)','Compras guardadas por id [C]','Cambios de precio no reembolsan ni cobran retroactivo [P]','Regla','Migración (05)','Medio','—','Guardado V5.7.0 con compras → misma lista tras migrar',''),
 # 3 Instalaciones
 (3,'Instalaciones','www/js/mec02-camp.js','Niveles de instalaciones/campamento','FACILITIES L23; levels:[ … ] por instalación (L27, L37, L47)','Niveles con requisitos [C]','Aplicar el nivel/tabla de requisitos consolidado; las compuertas de etapa (e4 stage floors) entran en f.levels[lv] (ancla «const next=f.levels[lv],reasons=[];» [E])','Parámetro + funcionalidad (compuertas de etapa)','Prestigio/etapa (B1)','Medio','Panel de campamento','Ningún nivel comprado retrocede',''),
 (3,'Instalaciones','www/js/app.js · www/js/mec03-collect.js','Plazas de colas por instalación','g.maxVoyages() L2691; AtlasMEC03Actions.startProspection/collectProspection; startExcavation L3908/collectExcavation L3923; startRelictSurvey L4100; startTrade3300 L7259','Capacidades fijas por instalación [C]','Capacidades consolidadas (Caravana [1,2,2,3,4], Prospecciones [1,2,2,2,3], Excavaciones [1,2,2,3,3] en el harness [E]) como tabla única','Parámetro','Libro de contabilidad de instalaciones (e6-ledger) si se porta','Medio: cuatro rutas distintas de reserva','Contadores de plazas','Tests de reserva con el máximo de plazas por nivel',''),
 # 4 Expediciones
 (4,'Expediciones','www/js/app.js','Recompensa de expedición','resolveVoyageReward L5131; voyageKnowledgeReward L5130; state.voyages.push({id:state.voyageSeq… [E]','Resuelve recompensa al terminar [C]','Estampar reglas al reservar (instantánea e8Gear/“rules”) y resolver con ellas','Funcionalidad experimental','B7 equipamiento, B2 nodos','Alto: legado sin instantánea → reglas antiguas','Resumen de expedición','Reservas heredadas mantienen fórmula y hora de fin',''),
 (4,'Expediciones','www/js/app.js','Documentos cartográficos','addInventory(id,1);pushLog(\'Documento cartográfico: …\') L5170','Premio fijo [C]','Tabla de aparición consolidada','Parámetro','Cartografía (B4b)','Medio','Registro','Probabilidad/aparición reproducible por semilla',''),
 # 5 Cartografía
 (5,'Cartografía','www/js/app.js','Sistema de cartografía','CARTOGRAPHY3400 L7559; prepareCartography3400(newJob); job.cartography?.version===1','Trabajos con datos cartográficos versionados [C]','Sorteo/aparición experimental de e4: portar como función; no cambiar version===1 sin migrar','Funcionalidad experimental','Bloque 4','Medio','Panel cartográfico (cambios de UI diferidos en E.9)','Trabajos con cartography.version 1 se leen igual',''),
 # 6 Colas y offline
 (6,'Colas y liquidación offline','www/js/app.js','Cola de búsquedas automáticas','queueAutomaticSearches L5849; autoPending/autoRemainder (initialState L2268)','Cola con tope offline 8 h [C]','Ventanas de cola Q0 y 8/10/12 h solo como configuración experimental; en producción mantener 8 h salvo decisión','Parámetro','E10-06','Medio','—','Liquidación offline equivalente antes/después (misma entrada → mismo resultado)','E10-06'),
 (6,'Colas y liquidación offline','www/js/app.js','Reservas y liquidación unificada','tick() L5929 y rutas de cada instalación','Cada actividad liquida por su cuenta [C]','Un registro de «reglas al reservar» común (no reescribir tick)','Funcionalidad experimental','Bloques 3,4,5,6,7','Alto','—','Reserva→cierre de app→reabrir: cobra una sola vez',''),
 # 7 Comercio
 (7,'Comercio','www/js/app.js','Caravana / comercio','startTrade3300 L7259; settleTrade3300 L7270; normalizeCommerce3300; mergeLogistics3390','Contratos con liquidación [C]','Solo adaptar plazas y costes de los materiales consolidados; tasas y decisiones de comercio quedan fuera [E10-07]','Parámetro','B3','Medio','Panel de comercio','Mismas liquidaciones con configuración antigua',''),
 # 8 Paleontología
 (8,'Paleontología','www/js/app.js','Yacimientos y excavación','MUSEUM_DIG_SITES L3830; startExcavation L3908 (canStart: state.money>=site.money&&state.knowledge>=site.knowledge [E]); collectExcavation L3923; if(random()<site.tooth){addInventory… [E]','Precio fijo y aleatorio de dientes [C]','Precio con descuento (gancho único de precio); desarrollo de muestras I–V (E.7) como estructura nueva state.bal02.paleo; job.e7?.tooth','Funcionalidad experimental','B7 (descuento del abrigo), B2','Alto: dos puntos usan el precio (comprobación y cobro)','Panel de excavación','Precio mostrado == precio cobrado; descuento tope 30 %',''),
 (8,'Paleontología','www/js/paleo-science-ux02f.js · www/js/app.js','Montajes y AT26','mounts (oviraptor_mount, pteranodon_mount, quetzalcoatlus_mount…); fossil_cranial_crest, fossil_hollow_bone','Montajes existentes en inventario [H: ubicación exacta por confirmar en BAL-02.0]','Aplicar AT26 como receta de mejora II/IV; los montajes existentes quedan en nivel I','Funcionalidad experimental','Migración (05)','Medio','Ficha de montaje','8 mejoras: −1 cresta +3 hueso hueco; nunca consume lo ya montado',''),
 # 9 Equipamiento
 (9,'Equipamiento','www/js/inventory-ux01f.js','Prendas de torso','garments L72–75: naturalist_vest, exploration_jacket, waterproof_coat, advanced_expedition_coat; slot:\'torso\', bonus:\'Efectos pendientes de BAL-01.\', pendingBalance:true','Existen y se equipan pero no tienen efecto [C]','Retirar pendingBalance y dar los efectos S5 (EF-01,02,03,06,07 y −5 % £ excavación); sustituir el texto de «Efectos pendientes»','Funcionalidad experimental','B3 (hallazgo ambiental), B4, B8','Medio: efectos leídos en tres lugares (ambiental, alimentación, reserva)','Texto de prenda; taller muestra efectos (app.js L10897 «recetas y efectos pendientes de BAL-0…»)','Cada prenda: efecto aplicado una vez; sin efecto doble al reequipar',''),
 (9,'Equipamiento','www/js/app.js','Ranuras de equipo','equipment:{instrument,hat,necklace,torso} L2268; restoreGame L2555; limpieza L7803/L4971','4 ranuras [C]','Sin ranuras nuevas (0 extra, E.8)','Sin cambio','—','Bajo','—','El conjunto de ranuras no cambia',''),
 # 10 Museo
 (10,'Museo y colecciones','www/js/app.js','Ingreso del museo','museumFossilSetBonus L3895 (bonos históricos 12,5 pp), museumCurationBonus L3899, exhibitIncome L4461, museumRate L4462 (medallón museum_medallion)','Suma de bonos históricos + curaduría [C]','Añadir un único término museoBal() de ≤10 pp al ingreso, sin tocar el histórico','Funcionalidad experimental','Paleo (B6), equipamiento (B7)','Alto: museumRate se invoca en varias vistas (L4756/4795/4890) — usar una sola función','Panel de museo','Ingreso total = histórico + nuevo; nuevo ≤10 pp','E10-05'),
 (10,'Museo y colecciones','www/js/mec01-core.js · mec05-museum.js · museum-curation-v3380.js','Coleccionables y gabinetes','collectionRegistry; state.museum.cabinets; 431 coleccionables/32 colecciones/11 familias','Registro de coleccionables y gabinetes [C]','K del primer hallazgo (10/25/60/150), donaciones, maestría, gabinetes 10/15/25 %, exposición destacada','Funcionalidad experimental','Migración retroactiva (05)','Alto','Panel de colecciones','Sin K doble por id; escala 0,5 solo en K nuevo','E10-02, E10-04'),
 (10,'Museo y colecciones','www/js/mec06-workshop.js · mec08-recognition.js','Artefactos científicos y reconocimiento','20 artefactos; MEC06 (globo celeste −10 % duración clásica, estereoscopio +15 % fotografía)','Funciones MEC06 vigentes [C]','7 extensiones sobre acciones existentes; exposición/uso excluyentes; reconocimiento sin P extra','Funcionalidad experimental','B6, B7','Medio','Ficha del artefacto','32 pruebas E.9 reproducidas sobre producción',''),
]
EXTRA_PRIORIDAD=['1 Economía y prestigio','2 Investigaciones','3 Instalaciones','4 Expediciones','5 Cartografía','6 Colas y liquidación offline','7 Comercio','8 Paleontología','9 Equipamiento','10 Museo y colecciones']

# ---------------- Conflictos y dependencias (§3/§6) ----------------
CONF=[
 ('CF-01','Estado nuevo bajo state.museum (E.9 usa state.museum.e9/e7) vs. espacio propio','restoreGame (L2543) rehace museum con …(imported.museum||{}) y sobrevive, pero otros módulos MEC reconstruyen museum','Usar state.bal02 de nivel superior; no escribir en state.museum.*','Alto','B0'),
 ('CF-02','Parches por cadena de texto (sub(a,b)) del harness no son portables','Fallan si la cadena cambia; no son código mantenible','Reimplementar como funciones con un solo punto de enganche por mecánica (ver matriz)','Alto','B1–B8'),
 ('CF-03','Efecto S5 del abrigo: D.6 (tiempo/huella/garra) vs E.8 (−5 % £ excavación)','Dos descripciones del mismo objeto','Adoptar E.8/S5; D.6 EF-04/05 queda sustituido (pendiente de confirmación del propietario [P])','Medio','B7'),
 ('CF-04','Texto «Efectos pendientes de BAL-01» en UI y pendingBalance:true','Prometen efectos que no existen hasta B7','Cambiar en el mismo commit que activa el efecto','Bajo','B7'),
 ('CF-05','museumRate se usa en 4 vistas','Un término nuevo mal enganchado se duplicaría o faltaría en el panel','Un solo museoBal() sumado dentro de museumRate','Alto','B8'),
 ('CF-06','Precio de excavación en dos puntos (comprobación y cobro)','Descuento podría mostrarse y no cobrarse (o al revés)','Función único precio(site) usada en ambos','Medio','B6/B7'),
 ('CF-07','Conocimiento: dos fórmulas (k y knowledgeGain)','Escala aplicada a una sola daría incoherencia manual/auto','Un solo pagador de K (con fracción acumulada)','Alto','B1'),
 ('CF-08','Canal GM: acceptsSaveChannel rechaza gmTest en la build pública; el GM se construye con scripts/mec09e','Si BAL-02 añade claves con ese nombre se rompe el aislamiento','No usar la clave gmTest; regenerar la build GM tras BAL-02; prueba de aislamiento','Alto','B0, B10'),
 ('CF-09','Caché/manifiesto','Cualquier cambio en www invalida atlas-integrity.json, atlas-release.json y CACHE de sw.js','Ejecutar scripts/build-naturalist-release.cjs y npm run release:verify tras cada bloque','Alto','todos'),
 ('CF-10','El harness usa estados de reloj experimental (días, 7 días «experimentales»)','No hay equivalente directo en producción','Definir reloj de producción (ms reales) y probar con reloj inyectable','Medio','B8'),
 ('CF-11','Importación: restoreGame solo normaliza claves conocidas','Estructuras nuevas anidadas necesitan normalización propia','normalizeBal02(state) llamado desde load() y restoreGame()','Alto','B0'),
 ('CF-12','Premio de prestigio en moderada','D.7 daba 21 P por familias/gabinetes; moderada no','Sin P extra; documentar para no reintroducir','Bajo','B8'),
]
DEP=[ # bloque, depende de
 ('B0','—'),('B1','B0'),('B2','B0, B1 (K automático)'),('B3','B0, B1'),('B4','B0, B2, B3'),('B5','B0, B3'),
 ('B6','B0, B2, B3'),('B7','B0, B4, B6'),('B8','B0, B6, B7'),('B9','B1–B8 (UI en paralelo por bloque)'),('B10','B1–B9')]

# ---------------- Migración (§4) ----------------
MIG=[
 # id, elemento, origen en V5.7.0, destino, regla, retroactivo, idempotencia, reversión
 ('MG-01','Investigaciones compradas','state.purchases{id:true}, state.upgrades{}','Sin cambio de claves; nodos nuevos quedan sin comprar','No se renombra ni elimina ningún id; precios nuevos no reembolsan ni cobran','Ninguno','Reaplicar no cambia purchases','Restaurar copia previa'),
 ('MG-02','Reconstrucciones paleontológicas existentes','Montajes en inventario/museo (ubicación por confirmar en BAL-02.0 [H])','bal02.paleo.nivel[id]=1 (I)','Las existentes quedan en nivel I; AT26 solo se ofrece al subir de nivel; no se consume nada ya montado','Ninguno; PD I = 0 pp (E.7)','Si nivel[id] existe no se toca','Restaurar copia previa'),
 ('MG-03','Niveles de desarrollo nuevos','—','bal02.paleo{nivel,serie,replicas}','Valores por defecto; el bono de desarrollo ≤4,5 pp se calcula, no se guarda','Ninguno','Crear solo claves ausentes','Eliminar bal02.paleo (aditivo)'),
 ('MG-04','Colecciones descubiertas y expuestas','state.museum.collections/displays/exhibits + registro MEC01 (431 ids)','bal02.museo.pagados{id:true}','K del primer hallazgo se paga una vez por id con escala 0,5 (moderada) a lo ya descubierto; 11 familias a ¼ de la suma de sellos','Sí, una vez: mediana 2.881 K (casual: considerar escalonado [E10-02])','Registro por id en bal02.retro; reaplicar no repaga','Restaurar copia previa (devuelve el K)'),
 ('MG-05','Equipamiento fabricado','state.craftedItems, state.inventory (4 prendas), state.equipment.torso','Sin cambio de claves','No hay cobros ni devoluciones; el efecto S5 aplica a reservas nuevas','Ninguno','—','Restaurar copia previa'),
 ('MG-06','Actividades y colas en curso','state.voyages[], museum.excavations, museum.relictSurveys, prospecciones, comercio, autoPending','Se añade reglas:0 implícito (ausente = legado)','Lo reservado antes conserva fórmula y hora de fin; reglas nuevas solo en reservas nuevas; liquidación offline usa las reglas del propio trabajo','Ninguno','Un trabajo con reglas ya estampadas no se reestampa','Restaurar copia previa; trabajos legado no se alteran'),
 ('MG-07','Recompensas retroactivas','—','bal02.retro{id:{at,valor}}','Una entrada por id de recompensa; modo inmediato o escalonado (ventanas de 1/n por sesión) [E10-02]','Sí, controlado','Clave primaria = id: segunda ejecución no hace nada','Restaurar copia; retro no se deshace sola'),
 ('MG-08','Artefactos científicos','state.inventory (20 ids), displays','Sin cambio de claves','Si un artefacto estuviera a la vez expuesto y en uso (excluyentes) se conserva el instrumento en uso y se retira de la exposición, se registra en bal02.log','Ninguno','Estado ya excluyente no se toca','Restaurar copia previa'),
 ('MG-09','Indicadores de prestigio y récords','state.prestige (número), records MEC07 (por confirmar)','bal02.prestigioPiso=max(actual)','El prestigio nunca baja; fuentes nuevas suman hacia adelante; no hay P retroactivo en moderada','Ninguno','max() es idempotente','Restaurar copia previa'),
]
MIG_PROC=[
 ('1','Detectar versión','Si state.bal02?.schema>=N no hacer nada (idempotente).'),
 ('2','Copia previa','Antes de migrar guardar la cadena original en localStorage con clave gran_atlas_backup_pre_bal02_v1 (mismo patrón que gran_atlas_backup_pre_import_v301 de save-manager.js) y ofrecer exportación en formato el-gran-atlas-save.'),
 ('3','Migrar en memoria','Aplicar pasos MG-xx en una copia profunda; validar invariantes (dinero, K, prestigio, compras no disminuyen salvo gasto declarado).'),
 ('4','Confirmar','Persistir con persist({verify:true}) y comprobar con verifySavedGame; si falla, no reemplazar la partida.'),
 ('5','Registro','Anotar en bal02.applied{paso:{at,desde}} y bal02.log (máx. 50 entradas).'),
 ('6','Reversión','Restaurar la cadena de la copia previa a gran_atlas_v05 (restoreSelected de save-manager.js ya revierte si la restauración falla). Las compilaciones anteriores ignoran claves desconocidas, por lo que bal02 no rompe una vuelta atrás de versión.'),
]
FIXT=['Partida nueva (sin respaldo)','Partida V5.5.1 pública','Partida V5.7.0 beta casual','Partida V5.7.0 regular con paleontología','Partida V5.7.0 intensiva','Partida con reservas en curso y offline de 8 h','Partida con coleccionables y gabinetes','Respaldo GM (clave gmTest) — debe rechazarse en la build pública']

# ---------------- TEST-01 (§5) ----------------
T01=[
 # id, prueba, estado, evidencia, bloquea integración?, nota
 ('C','T01-01','Suite automática completa (1.408 pruebas)','Comprobada','UX-02F: 1.408/1.408 en f999f694; la punta solo añade docs','No',''),
 ('C','T01-02','release:verify (302 casos) y manifiesto PWA','Comprobada','UX-02F 302/302; BAL-02-PRE: 9.168/9.168 archivos íntegros','No','Repetir tras cada bloque'),
 ('C','T01-03','Integridad de 1.000 especies/125 regiones, grafo de progresión','Comprobada','MEC-09D matriz final','No',''),
 ('C','T01-04','Guardado, transacciones y fallo de escritura','Comprobada','MEC-09D','No',''),
 ('C','T01-05','Actividades y offline 8 h/72 h','Comprobada','MEC-09D','No','Base de referencia para colas'),
 ('C','T01-06','8 recorridos transversales entre sistemas','Comprobada','MEC-09D','No',''),
 ('C','T01-07','Actualización PWA desde V5.6.9 y offline es/en','Comprobada','MEC-09E VALIDACION.md','No',''),
 ('C','T01-08','431 piezas × 4 variantes, 30 etapas, 2.077 WebP','Comprobada','MEC-09E','No',''),
 ('C','T01-09','Rendimiento: 500 búsquedas GM 2,887 s (390×844) / 2,595 s (1280×800), 0 errores','Comprobada','MEC-09E','No','Medido en navegador emulado'),
 ('C','T01-10','Capturas en 5 viewports (320×568 a 1366×900) sin desbordamiento; arranque 1,78–3,09 s','Comprobada','UX-02F','No','Automática; no sustituye la revisión humana'),
 ('C','T01-11','Complemento Chromium 26/26','Comprobada','MEC-09E','No',''),
 ('P','T01-12','Migración de respaldos (21 archivos)','Parcialmente comprobada','MEC-09D; falta el respaldo original V4.x','No','Para BAL-02 se usan fixtures V5.x; V4.x queda declarado'),
 ('P','T01-13','Navegación contextual (coleccionable→colección→gabinete, récord→especie, evidencia→receta)','Parcialmente comprobada','MEC-09C/D: 4 enlaces hechos','No','Resto de enlaces diferido'),
 ('P','T01-14','Foco, teclado e interfaz','Parcialmente comprobada','MEC-09D; la numeración «1–26» original no se encontró','No','Sustituida por pruebas automáticas actuales'),
 ('P','T01-15','Compilación Android y permisos del manifiesto fusionado','Parcialmente comprobada','Documentación MEC-09D/E; android-native igual en toda la familia','No','Teléfono físico pendiente'),
 ('P','T01-16','APK GM V5.7.1 (firmado) y plan V5.7.2','Parcialmente comprobada','ROADMAP/UX-01G/UX-02F','No','Recorrido físico pendiente'),
 ('X','T01-17','Lector de pantalla físico (TalkBack/VoiceOver)','Pendiente de ejecución','No hay dispositivo; «queda pendiente (TEST-01)»','No para BAL-02; sí para versión pública','Requiere al propietario'),
 ('X','T01-18','Recorrido físico del propietario en Android','Pendiente de ejecución','UX-01G / UX-02F','No para BAL-02; sí para aprobar la versión GM','Requiere al propietario'),
 ('X','T01-19','Revisión personal del propietario y correcciones','Pendiente de ejecución','ROADMAP: «Tras MEC-09E»; solo el propietario puede cerrarla','No (se solapa con la preview de BAL-02)','No puede darse por completada con pruebas automáticas'),
 ('X','T01-20','Iconos pendientes y marco apaisado de teléfono','Pendiente de ejecución','MEC-09C','No','Cosmético/opcional'),
 ('O','T01-21','Línea base INT-01 de 1.388 pruebas','Obsoleta y sustituida','Sustituida por 1.393 (MEC-09E) y 1.408 (UX-02F)','No','Justificada: el conjunto creció'),
 ('O','T01-22','Especificación numerada «1–26» de interfaz','Obsoleta y sustituida','No se encontró el original; cubierta por pruebas de interfaz y capturas vigentes','No','Justificada: sin fuente recuperable'),
]
BLOQUEANTES=[
 ('BL-01','Línea base verde en la rama bal02 antes del primer cambio','1.408 pruebas + release:verify 302/302 sobre 6af842b4 (ya existe evidencia; repetir solo si el árbol cambia)'),
 ('BL-02','Arnés de migración idempotente','Migrar dos veces == migrar una; fixtures sin pérdida de dinero/K/prestigio/compras'),
 ('BL-03','Aislamiento del canal GM','La build pública rechaza partidas con gmTest; la GM no las mezcla'),
 ('BL-04','Manifiesto y caché regenerados','build-naturalist-release.cjs + release:verify tras cada bloque'),
 ('BL-05','Offline 8 h sin regresión','Pruebas MEC-09D de liquidación con reservas legado'),
 ('BL-06','Importación/restauración','restoreGame conserva bal02 y la copia previa revierte'),
 ('BL-07','Un solo cobro por reserva','Reservar→cerrar→reabrir no cobra dos veces ni deja reglas a medias'),
 ('BL-08','Efectos no duplicados','Precio mostrado == precio cobrado; K pagado por un solo pagador'),
]
POSTERIORES=[
 ('PO-01','Lector de pantalla físico (TalkBack/VoiceOver)','T01-17','Antes de versión pública'),
 ('PO-02','Recorrido físico Android con APK GM','T01-18','Cuando se autorice generar APK'),
 ('PO-03','Revisión personal del propietario en la preview privada','T01-19','Tras B9'),
 ('PO-04','E.10: perfiles × semillas con y sin paleontología','E10-01','Resultado fija parámetros marcados E10'),
 ('PO-05','Juegos nuevos vs. migrados (casual con pago escalonado)','E10-02','Tras B8'),
 ('PO-06','Ingreso desglosado (objetivo 10 %, alerta 12 %)','E10-05','Tras B8'),
 ('PO-07','Iconos pendientes y marco apaisado','T01-20','Opcional'),
]

# ---------------- Bloques (§6) ----------------
# id, nombre, rama, deps, alcance, configuración de entrada, pruebas funcionales, cierre, checkpoint, rollback
B=[
 ('B0','Fundaciones: rama, estado bal02, migración y arnés','bal02/b0-fundaciones','—','Crear state.bal02{schema,applied,log,retro}; normalizeBal02 en load() y restoreGame(); copia previa; reloj inyectable; fixtures; indicadores de función (flags) apagados','Ninguna (sin cambios de balance)','BL-01..BL-06; migrar×2 idéntico; GM rechazado','Todo verde y comportamiento idéntico a la base','tag bal02-cp0','Descartar la rama (no toca main)'),
 ('B1','Economía, conocimiento y prestigio','bal02/b1-economia','B0','Un pagador de K con fracción acumulada; escala de conocimiento automático; subvención; compuertas de prestigio','D.8 doc 02 (CE), knowledge 35 % [E10-01 sensibilidad]','Caracterización de grant; manual×1/auto×escala; prestigio no baja','BL-07/08; rangos conservados','tag bal02-cp1','git revert del merge del bloque'),
 ('B2','Investigaciones (catálogo de 97 nodos)','bal02/b2-investigaciones','B0,B1','Datos de nodos con ids estables y efectos como funciones; sin tocar compras previas','catalogo.json + adenda.json (E.5B/E.6)','Cada nodo: comprar→efecto; compras V5.7.0 intactas','Los 97 nodos comprables sin error','tag bal02-cp2','Revertir; nodos sin comprar no dejan estado'),
 ('B3','Instalaciones y plazas','bal02/b3-instalaciones','B0,B1','Tabla única de plazas; compuertas de etapa; contabilidad común','Plazas Caravana/Prospecciones/Excavaciones del harness [E]','Reserva al máximo de plazas por nivel','Ningún nivel retrocede','tag bal02-cp3','Revertir'),
 ('B4','Expediciones, cartografía y colas offline','bal02/b4-expediciones','B0,B2,B3','Reglas estampadas al reservar; recompensa y sorteo cartográfico; ventana de cola','Q0 y 8 h (12 h solo sensibilidad)','Reservas legado intactas; offline 8 h','BL-05/07','tag bal02-cp4','Revertir; trabajos con reglas ausentes siguen legado'),
 ('B5','Comercio y materiales','bal02/b5-comercio','B0,B3','Plazas y costes de materiales; sin tocar tasas ni decisiones','Solo materiales consolidados','Liquidaciones iguales con config antigua','Sin cambio de tasas','tag bal02-cp5','Revertir'),
 ('B6','Paleontología y desarrollo de muestras I–V','bal02/b6-paleo','B0,B2,B3','Estructura bal02.paleo; AT26; precio único de excavación (gancho); réplicas','AT26.json, replicas.json','Precio==cobro; 8 mejoras AT26; nivel I migrado','BL-08','tag bal02-cp6','Revertir; bal02.paleo aditivo'),
 ('B7','Equipamiento S5','bal02/b7-equipo','B0,B4,B6','Efectos EF-01,02,03,06,07 y −5 % excavación; instantánea al reservar; quitar pendingBalance','configuracion E.8 (S5 «coste»)','Efecto una vez; sin cobros retroactivos','CF-03 confirmado por el propietario','tag bal02-cp7','Revertir'),
 ('B8','Museo, colecciones y artefactos (moderada)','bal02/b8-museo','B0,B6,B7','museoBal() ≤10 pp dentro de museumRate; K de primer hallazgo; gabinetes; destacada; artefactos; retroactivo','variants.moderada=0,5; marcados E10: escala, nivel 2.ª réplica, duración destacada','32 pruebas E.9 (T01–T25, R1–R7) sobre producción','Ingreso nuevo ≤10 pp; sin K doble','tag bal02-cp8','Revertir; retro solo se deshace con copia previa'),
 ('B9','Interfaz y móvil','bal02/b9-ui','B1..B8 (en paralelo por bloque)','Textos, paneles, accesibilidad; sin rediseño','—','Capturas 5 viewports; foco/teclado','Sin desbordes ni recursos rotos','tag bal02-cp9','Revertir'),
 ('B10','Consolidación y release','bal02/b10-release','B1..B9','Regenerar manifiesto/caché; versión; build GM; preview','Versión decidida por el propietario','Suite completa + release:verify + fixtures','Todos los BL verdes; E.10 aplicado','tag bal02-rc1','Volver a tag bal02-cp9; main no se toca'),
]
CAMBIOS_ORDEN=[
 ('Migración antes, no al final','D.8 ubicaba «Persistencia y migración» como bloque 8; cada bloque que añade estado necesita migrar al nacer → B0 la crea y cada bloque añade su paso'),
 ('Comercio sube de 4 a 5 y se separa de Instalaciones','La prioridad del encargo es Eco → Inv → Inst → Exp → Cart → Colas → Com → Paleo → Equip → Museo; Cartografía y Colas viajan con Expediciones (misma ruta de reserva)'),
 ('Equipamiento después de Paleontología y Expediciones','El descuento del abrigo toca el precio de excavación (B6) y la instantánea de reserva (B4)'),
 ('Interfaz en paralelo','D.8 la dejaba como bloque 9 serial; aquí cada bloque lleva su UI y B9 solo consolida'),
 ('Parámetros E10','Se implementan con valor recomendado y marca E10; no bloquean ningún bloque'),
]
PRUEBAS=[ # bloque, id, descripción, tipo, automática
 ('B0','P0-1','Migrar dos veces produce el mismo estado','bloqueante'),('B0','P0-2','Partida nueva: bal02.schema creado, sin efectos de balance','bloqueante'),
 ('B0','P0-3','Respaldo GM (gmTest) rechazado en build pública','bloqueante'),('B0','P0-4','restoreGame conserva bal02','bloqueante'),
 ('B1','P1-1','Mismo entrada→misma subvención con parámetros antiguos','bloqueante'),('B1','P1-2','K manual×1, automático×escala, fracción sin pérdida','bloqueante'),('B1','P1-3','Prestigio no baja tras migrar','bloqueante'),
 ('B2','P2-1','Cada uno de los 97 nodos: comprar y observar efecto','bloqueante'),('B2','P2-2','Compras V5.7.0 conservadas','bloqueante'),
 ('B3','P3-1','Reserva con máximo de plazas por nivel','bloqueante'),('B3','P3-2','Compuerta de etapa bloquea y desbloquea','funcional'),
 ('B4','P4-1','Reserva legado liquida con fórmula antigua','bloqueante'),('B4','P4-2','Offline 8 h/72 h sin regresión','bloqueante'),('B4','P4-3','Reservar→cerrar→reabrir: un solo cobro','bloqueante'),('B4','P4-4','Cartografía version 1 se lee','funcional'),
 ('B5','P5-1','Liquidaciones iguales con configuración antigua','funcional'),
 ('B6','P6-1','Precio mostrado == precio cobrado con descuento','bloqueante'),('B6','P6-2','AT26: −1 cresta, +3 hueso hueco, +2 fragmentos, −1 diente','funcional'),('B6','P6-3','Montajes existentes quedan en nivel I','bloqueante'),
 ('B7','P7-1','Efectos S5 aplicados una vez; reequipar no duplica','bloqueante'),('B7','P7-2','Reservas con instantánea mantienen el equipo reservado','bloqueante'),
 ('B8','P8-1','Ingreso nuevo ≤10 pp (objetivo 10 %, alerta 12 %)','bloqueante'),('B8','P8-2','K de primer hallazgo una vez por id; escala solo en K nuevo','bloqueante'),('B8','P8-3','Reproducir T01–T25 y R1–R7 de E.9','funcional'),('B8','P8-4','Exponer e instrumento excluyentes','funcional'),
 ('B9','P9-1','Capturas en 5 viewports sin desbordamiento','funcional'),('B9','P9-2','Foco y teclado en paneles nuevos','funcional'),
 ('B10','P10-1','Suite completa + release:verify','bloqueante'),('B10','P10-2','Fixtures nuevo/migrado/GM','bloqueante'),('B10','P10-3','Preview PC y móvil, APK GM solo con autorización','posterior'),
]
PREVIEW=[
 ('Preview privada en PC','Servidor estático local o preview privada de la rama bal02/*; no publica nada en main/GitHub Pages','Cada checkpoint'),
 ('Preview adaptada a móvil','Mismos archivos con viewports 320×568, 360×780, 390×844, 412×915; revisión por el propietario','B9 y B10'),
 ('APK de prueba con Game Master','Solo con autorización explícita; paquete com.elgranatlas.naturaleza.gmtest; certificado GM SHA-256 c2505873…455f; build-android-gm.cjs; no se genera en BAL-02-PRE','Autorización del propietario'),
 ('Separación de canales','Canal GM (gmChannel:"private-build", partidas con gmTest, paquete gmtest) distinto del canal público (appId com.elgranatlas.naturaleza.beta314); nunca mezclar ahorros','Siempre'),
 ('Juego nuevo y juegos migrados','Fixtures de §05: nuevo, V5.5.1, V5.7.0 casual/regular/intensivo, con reservas en curso','B10'),
]
