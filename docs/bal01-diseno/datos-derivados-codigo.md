# Datos derivados del código (commit 6af842b)

Todas las cifras de este documento son **[C]**: valores literales del código o aritmética simple sobre ellos. Ningún valor procede de ejecutar el motor. Donde se calcula un coste «esperado» se asume **una tirada independiente por excavación** con las probabilidades declaradas; el motor real puede condicionar esas tiradas (ver la discrepancia con 2.497 excavaciones más abajo), por lo que estas cifras son **[S]** como estimación de juego real.

## 1. Constantes de ritmo

| Parámetro | Valor | Fuente |
|---|---|---|
| Tope de progresión offline | 8 h | `www/js/app.js:4` (`MAX_OFFLINE_MS`) |
| El tope se aplica en el tick | `Math.min(MAX_OFFLINE_MS, …)` | `app.js:5932` |
| El tope se aplica al ingreso de artefactos | idem | `app.js:9896` |
| Límite de avistamientos automáticos | 100 por especie y hora | `app.js:5` |
| Probabilidad manual base | 50 % | `app.js:2100` |
| Descubrimiento de relicto por tirada | 0,02 % / 0,05 % / 0,12 % / 0,3 % según indicios (0 a 3) | `app.js:3827`, `app.js:4081` |
| Indicios máximos de relicto | 3 | `mec02-camp.js` (Centro de estudios y superiores) |

## 2. Rangos (20) y sus requisitos

Fuente: `www/js/mec04-society.js:93-111`. Los requisitos son acumulativos entre columnas del mismo rango (`prestige`, `species`, `research`, `collectibles`, `collections`, `monographs`, `regions`, `voyages`, `income`). Recompensa: libras y conocimiento al ascender.

| Rango | Nombre | Requisitos | Recompensa £ / conoc. | Desbloquea |
|---|---|---|---|---|
| 1 | Aficionado | prestigio 0 | — | subvención «apoyo» |
| 2 | Corresponsal | prestigio 5, 10 especies | 150 / 60 | — |
| 3 | Aspirante | prestigio 12, 3 investigaciones, income 1.000 | 300 / 120 | subvención «campo» |
| 4 | Ayudante de campo | prestigio 25, 40 especies, 3 coleccionables | 450 / 180 | encargos de cancillería |
| 5 | Observador | prestigio 45, 10 monografías, 5 regiones | 600 / 240 | instalaciones nivel 4 |
| 6 | Colector | prestigio 70, 15 coleccionables, 3 expediciones | 800 / 300 | subv. expediciones, comercio subastas, encargos geográficos |
| 7 | Socio auxiliar | prestigio 100, 100 especies, 12 investigaciones, income 20.000 | 1.000 / 400 | — |
| 8 | Socio correspondiente | prestigio 135, 10 expediciones, 12 regiones | 1.300 / 500 | comercio especialistas, encargos de estudio |
| 9 | Naturalista | prestigio 175, 60 monografías, 40 coleccionables | 1.600 / 650 | instalaciones nivel 5 |
| 10 | Socio titular | prestigio 215, 20 investigaciones, 1 colección, income 100.000 | 2.000 / 800 | subv. proyectos, nivel 5b |
| 11 | Curador | prestigio 255, 250 especies, 70 coleccionables | 2.500 / 1.000 | ampliaciones del Museo |
| 12 | Académico | prestigio 295, 30 regiones, 25 expediciones | 3.000 / 1.200 | comercio extraordinario, encargos institucionales |
| 13 | Explorador mayor | prestigio 335, 150 monografías, 28 investigaciones | 3.500 / 1.400 | — |
| 14 | Miembro del Consejo | prestigio 375, 110 coleccionables, income 500.000 | 4.000 / 1.600 | subv. patrocinio, maravillas del Museo |
| 15 | Consejero honorario | prestigio 410, 400 especies, 3 colecciones | 4.500 / 1.800 | — |
| 16 | Catedrático | prestigio 440, 55 regiones, 50 expediciones | 5.000 / 2.000 | — |
| 17 | Director de sección | prestigio 465, 250 monografías, 36 investigaciones | 5.500 / 2.200 | — |
| 18 | Vicepresidente | prestigio 480, 160 coleccionables, income 2.000.000 | 6.000 / 2.400 | — |
| 19 | Presidente honorario | prestigio 485, 500 especies, 75 regiones | 7.000 / 2.800 | — |
| 20 | Gran Naturalista | prestigio 500, 300 monografías, 200 coleccionables, 6 colecciones | 10.000 / 4.000 | — |

Observaciones directas sobre la tabla **[C]**:

- El rango 20 declara no exigir completar todo el contenido (texto del propio rango). Sus umbrales máximos son 500 de 1.000 especies, 75 de 125 regiones, 200 de 431 coleccionables, 6 de 32 colecciones y 36 de 57 investigaciones (rango 17).
- Los rangos 16 a 20 no desbloquean ninguna capacidad nueva; solo cambian el título y entregan libras y conocimiento.
- El ritmo de requisitos de `income` va de 1.000 a 2.000.000 (×2.000). Su definición exacta es **[S]**.

## 3. Yacimientos paleontológicos (10)

Fuentes: `app.js:3831-3834` (Británicas, Alpes, Namib, Columbia Británica), `mec04-society.js:21-23` (Anatolia, Andes, Australia), `mec09b-geography.js:35-37` (Siwalik, Punta Alta, Moa). Probabilidades por excavación declaradas: diente, huella, garra, cráneo.

| Yacimiento | Req. investigación | s | £ | Conoc. | Fragmentos | Diente | Huella | Garra | Cráneo |
|---|---|---|---|---|---|---|---|---|---|
| Islas Británicas | — | 180 | 55 | 15 | 2–3 | 0,12 | 0,24 | 0,03 | 0,004 |
| Cuenca alpina | — | 300 | 135 | 45 | 3–5 | 0,20 | 0,32 | 0,075 | 0,009 |
| Namib | `africa_1` | 540 | 550 | 160 | 5–8 | 0,30 | 0,43 | 0,13 | 0,025 |
| Columbia Británica | `norteamerica_1` | 660 | 750 | 225 | 6–9 | 0,32 | 0,50 | 0,16 | 0,035 |
| Anatolia | `asia_1` | 600 | 600 | 180 | 4–7 | 0,25 | 0,35 | 0,10 | 0,02 |
| Siwalik | `asia_1` | 640 | 680 | 200 | 4–7 | 0,26 | 0,36 | 0,10 | 0,02 |
| Andes | `sudamerica_1` | 660 | 750 | 220 | 4–7 | 0,25 | 0,40 | 0,12 | 0,02 |
| Punta Alta (Pampas) | `sudamerica_1` | 660 | 720 | 210 | 4–7 | 0,25 | 0,38 | 0,12 | 0,02 |
| Desierto australiano | `oceania_1` | 720 | 850 | 260 | 5–8 | 0,28 | 0,42 | 0,12 | 0,025 |
| Moa (Nueva Zelanda) | `oceania_1` | 700 | 800 | 240 | 4–7 | 0,18 | 0,30 | 0,14 | 0,02 |

### Coste esperado por material (aritmética, una tirada por excavación)

| Yacimiento | £/fragmento | £/diente | £/huella | £/garra | £/cráneo | h de ranura por cráneo |
|---|---|---|---|---|---|---|
| Islas Británicas | 22 | 458 | 229 | 1.833 | 13.750 | 12,5 |
| Cuenca alpina | 34 | 675 | 422 | 1.800 | 15.000 | 9,3 |
| Namib | 85 | 1.833 | 1.279 | 4.231 | 22.000 | 6,0 |
| Columbia Británica | 100 | 2.344 | 1.500 | 4.688 | 21.429 | 5,2 |
| Anatolia | 109 | 2.400 | 1.714 | 6.000 | 30.000 | 8,3 |
| Siwalik | 124 | 2.615 | 1.889 | 6.800 | 34.000 | 8,9 |
| Punta Alta | 131 | 2.880 | 1.895 | 6.000 | 36.000 | 9,2 |
| Desierto australiano | 131 | 3.036 | 2.024 | 7.083 | 34.000 | 8,0 |
| Andes | 136 | 3.000 | 1.875 | 6.250 | 37.500 | 9,2 |
| Moa | 145 | 4.444 | 2.667 | 5.714 | 40.000 | 9,7 |

Lectura **[C]** (aritmética): las Islas Británicas son el yacimiento más barato en libras para **todos** los materiales. Solo Namib y Columbia Británica ganan en tiempo de ranura por cráneo. Los seis yacimientos de Asia, Sudamérica y Oceanía son peores que Columbia Británica y Namib tanto en libras como en horas de ranura por cráneo, es decir, quedan dominados en este modelo. Ningún yacimiento entrega un material exclusivo.

## 4. Las 30 reconstrucciones expandidas a materiales base

Fuente: recetas `app.js:3700-3770` (`HISTORICAL_FOSSIL_RECIPES`, `PALEO01_COMPONENTS`, `PALEO01_MOUNTS`), expandidas recursivamente a fragmentos, dientes, huellas, garras, cráneos y guijarros.

| Montaje | Fragmentos | Dientes | Huellas | Garras | Cráneos | Guijarros |
|---|---|---|---|---|---|---|
| Ankylosaurus | 122 | 0 | 0 | 0 | 0 | 8 |
| Spinosaurus | 116 | 16 | 0 | 0 | 1 | 0 |
| Stegosaurus | 113 | 0 | 0 | 0 | 0 | 0 |
| Pachycephalosaurus | 99 | 4 | 0 | 0 | 1 | 12 |
| T. rex | 90 | 10 | 0 | 0 | 1 | 0 |
| Iguanodon | 81 | 4 | 0 | 2 | 1 | 0 |
| Triceratops | 80 | 10 | 0 | 0 | 1 | 0 |
| Diplodocus | 76 | 0 | 0 | 0 | 0 | 0 |
| Brachiosaurus | 75 | 0 | 0 | 0 | 0 | 0 |
| Carnotaurus | 74 | 14 | 0 | 3 | 1 | 0 |
| Apatosaurus | 70 | 0 | 0 | 0 | 0 | 0 |
| Elasmosaurus | 55 | 0 | 0 | 0 | 0 | 0 |
| Styracosaurus | 52 | 6 | 0 | 0 | 0 | 0 |
| Quetzalcoatlus | 52 | 1 | 0 | 0 | 0 | 0 |
| Parasaurolophus | 49 | 3 | 0 | 0 | 0 | 0 |
| Plesiosaurus | 46 | 0 | 0 | 0 | 0 | 0 |
| Allosaurus | 41 | 4 | 0 | 0 | 0 | 0 |
| Mosasaurus | 40 | 4 | 0 | 0 | 0 | 0 |
| Baryonyx | 37 | 0 | 0 | 1 | 0 | 0 |
| Therizinosaurus | 36 | 0 | 0 | 2 | 0 | 0 |
| Pteranodon | 36 | 2 | 0 | 0 | 0 | 0 |
| Gallimimus | 32 | 0 | 1 | 0 | 0 | 0 |
| Ichthyosaurus | 32 | 2 | 0 | 0 | 0 | 0 |
| Utahraptor | 28 | 0 | 0 | 1 | 0 | 0 |
| Deinonychus | 26 | 0 | 2 | 0 | 0 | 0 |
| Archaeopteryx | 20 | 0 | 3 | 0 | 0 | 0 |
| Oviraptor | 20 | 1 | 2 | 0 | 0 | 0 |
| Velociraptor | 18 | 0 | 1 | 0 | 0 | 0 |
| Pterodactylus | 18 | 1 | 0 | 0 | 0 | 0 |
| Compsognathus | 16 | 1 | 0 | 0 | 0 | 0 |
| **Total de los 30** | **1.650** | **83** | **9** | **9** | **6** | **20** |

Hechos **[C]**: solo 6 montajes exigen cráneo (T. rex, Triceratops, Spinosaurus, Iguanodon, Pachycephalosaurus, Carnotaurus). Los guijarros de río (`river_pebble`) los exigen Ankylosaurus y Pachycephalosaurus y no provienen de los yacimientos analizados; su fuente es **[S]**. El montaje más barato en fragmentos (Compsognathus, 16) es unas ocho veces más barato que el más caro (Ankylosaurus, 122).

### Discrepancia con la prueba PALEO-01

Con una tirada por excavación, el cuello de botella en las Islas Británicas serían los 6 cráneos: 6 / 0,004 = 1.500 excavaciones. La prueba PALEO-01 del repositorio reporta **2.497** (`docs/ux02/pendientes-bal-01.md`). La diferencia indica que el motor real impone condiciones que esta lectura no capta (otro orden de tiradas, límites, exclusiones entre materiales u otro). **[S]**: el orden de magnitud (miles de excavaciones) es consistente; la cifra exacta debe tomarse de BAL-01A.

## 5. Expediciones (13 destinos leídos)

Fuentes: `app.js:4696+` (8 base), `mec04-society.js:15-19` (4 reconocimientos), `mec09b` (Índico). Beneficio neto = premio − coste en libras, sin contar conocimiento, notas, coleccionables ni especies, que no se evaluaron.

| Destino | s | Coste £ | Premio £ | Neto £ | £/min netos |
|---|---|---|---|---|---|
| coast | 90 | 35 | 65 | 30 | 20 |
| north | 180 | 90 | 150 | 60 | 20 |
| alps | 300 | 180 | 260 | 80 | 16 |
| carpathians | 420 | 260 | 380 | 120 | 17 |
| balkans | 520 | 340 | 500 | 160 | 18 |
| ethiopia_survey | 600 | 950 | 1.400 | 450 | 45 |
| namib_survey | 720 | 1.250 | 1.750 | 500 | 42 |
| atlantic_survey | 720 | 1.700 | 2.050 | 350 | 29 |
| asia_survey | 780 | 1.300 | 1.700 | 400 | 31 |
| andes_survey | 840 | 1.900 | 2.300 | 400 | 29 |
| pacific_survey | 900 | 2.300 | 2.800 | 500 | 33 |
| polar_survey | 960 | 2.800 | 3.300 | 500 | 31 |
| indian_ocean_survey | 960 | 2.600 | 3.100 | 500 | 31 |

Los reconocimientos de MEC-04 declaran además conocimiento gastado de 520 a 900 y notas de 850 a 1.300. Duraciones de 1,5 a 16 minutos.

## 6. Investigaciones: costes literales

Fuente: `app.js:2099-2222` y `docs/ux02/grafo-investigacion.json` (57 nodos, 55 aristas, 6 raíces; ramas: exploración 16, naturalismo 11, expediciones 15, museología 9, sociedad 6).

| Tramo | Rango de coste (£ / conocimiento) | Ejemplos |
|---|---|---|
| Inicial | 20–65 / 10–55 | Cuaderno ilustrado 20/20, Prismáticos 25/20, Ayudante novato 45/10 |
| Medio | 90–800 / 70–650 | Cartografía naval II 320/260, Gabinete de especímenes 520/460, Cartografía de Asia 800/650 |
| Tardío | 4.500–6.800 / 4.000–5.800 | Polos 4.500/4.000; Mares superficiales 5.200/4.600; Océanos profundos 6.000/5.200; Fosas 6.800/5.800 |
| Fondos científicos | 0 → 250/150 → 1.200/650 → 6.000/3.000 | Conversión constante: £100 → 70 conocimiento |

El conocimiento aportado desde la Sociedad se convierte a razón fija £100 → 70 en las cuatro escalas (×1, ×10, ×100, ×1000).

## 7. Campamento (5 instalaciones × 5 niveles)

Fuente: `www/js/mec02-camp.js:23-74`. Los textos marcan varios efectos como «provisional» o «preparado».

| Instalación | Efecto principal por nivel | Desbloqueo |
|---|---|---|
| Astillero | Expediciones simultáneas 0/+1/+1/+2/+2; −10 % de duración desde nivel 3; «Expedición ampliada» (×2 duración y coste, tirada extra) en nivel 5 | Investigación `astillero` |
| Caravana | Rutas comerciales 1/2/2/3/4; lote ×5 desde nivel 3; intercambio de coleccionables comunes → regionales → raros → especializados | Investigación `astillero` |
| Taller | Fabricación ×1, ×5, ×10; estudios ×1/5/10/25; subcomponentes en nivel 4 | Libre |
| Excavaciones | Simultáneas +0/+1/+1/+2/+2; excavación profunda (×2, +2 fragmentos, 2ª tirada de diente) en nivel 3; especial (×1,5, huella garantizada) en nivel 5 | Libre |
| Prospecciones | Simultáneas +0/+1/+1/+1/+2; +1 indicio desde nivel 3; −20 % duración desde nivel 4 | Libre |

Los niveles 4 y 5 están ligados a rangos (nivel 4: rango 5; nivel 5: rango 9; niveles 5b y 4b: rangos 10 y 6) **[C]** `mec04-society.js:93-111`.
