# 03 · Modelo de desbloqueo por primera visita

Propuesta conceptual; no se implementa. [C] código o tablas · [A] aritmética · [H] hipótesis · [P] propietario.

## 1. Cinco hitos que deben distinguirse siempre

El motor ya separa varios de ellos [C: `transiciones.csv` y `cartografia-prueba.json` de BAL-01B.3]. BAL-01D los mezclaba al rotular y al atar funciones a la acreditación.

| Hito | Qué es | Dónde ocurre | Qué lo cumple hoy [C] |
|---|---|---|---|
| 1 · Preparación | Reunir lo necesario para visitar el continente siguiente: fragmentos de mapa, objetos clave, investigaciones de navegación | En el continente **anterior** | Fragmentos, Brújula, Cuadrante y cadena `rutas_*` |
| 2 · Fabricación del mapa | Ensamblar el mapa en el Taller con sus partes | Continente anterior | `asia_map` (10 partes), `africa_map` (10), `north_america_map` (8)… |
| 3 · Acreditación científica | Comprar la investigación de acreditación (consume el mapa) | Continente anterior | `asia_1` (£800 y 650), `africa_1`… |
| 4 · Desbloqueo de región | Alcanzar el prestigio de entrada y reunir los requisitos de ruta | Continente anterior | Prestigio 10 (Asia), 53 (África), 125 (Norteamérica)… |
| 5 · Primera visita efectiva | Viajar por primera vez a una región del continente | En el continente nuevo | `regionsVisited` |

Ejemplo observado por Codex: con diez puntos de prestigio y el mapa de Asia, la política compró `asia_1` en la primera sesión, desbloqueó HX-03-13 y entró; fue el día 19 en la corrida desde cero (una semilla). Con prestigio 5 el ensayo compró las acreditaciones y siguió en Europa: **comprar la acreditación no es poder visitar** [C].

## 2. Regla propuesta

1. Las **funciones continentales principales** se desbloquean con el hito 5, la primera visita efectiva.
2. Las investigaciones, objetos y mapas necesarios para el hito 5 están **disponibles antes**, en el continente anterior (hitos 1 a 4).
3. La acreditación (hito 3) abre la **posibilidad de viajar**, nunca las funciones del continente.
4. Una vez obtenido el desbloqueo, **no se pierde** aunque el jugador vuelva a regiones anteriores: se guarda como marca permanente por continente (`firstVisit[continente]`), nunca derivada del lugar actual.
5. Qué cuenta como visita: el primer viaje de Campo a una región del continente. Los reconocimientos de expedición (p. ej. `ethiopia_survey`) **no** cuentan [P], porque no instalan al jugador en el continente.
6. Las partidas existentes reciben la marca de los continentes ya visitados (`regionsVisited`) sin pérdida.

## 3. Qué desbloquea cada primera visita

Combina el listado de BAL-01D con la auditoría del motor. Cuando la mecánica ya existe, la visita sustituye a un umbral, no añade una pantalla nueva.

| Primera visita | Funciones que se abren [H] | Ya existe en el motor [C] |
|---|---|---|
| Europa (incluye Británicas) | Taller, Museo, Sociedad, excavación básica, comercio básico | Disponibles desde el inicio salvo `astillero` |
| Asia | Caravana avanzada (niveles 3 a 5), yacimientos de Anatolia y Siwalik, excavación «especial» | Los yacimientos ya exigen `asia_1`; la Caravana sube por nivel |
| África | Prospecciones geológica y especializada, yacimiento del Namib, relictos de Etiopía y Namib, fabricación del Cuadrante | Tipos de prospección por nivel de instalación; `africa_1` abre el Namib |
| Norteamérica | Excavaciones coordinadas, montajes mayores, yacimiento de Columbia Británica | `excavaciones_1`, `norteamerica_1` |
| Sudamérica | Yacimientos andinos y de Punta Alta, coleccionismo regional, prospección especializada de la región | `sudamerica_1` |
| Oceanía | Yacimientos de Australia y Moa, modalidad de expedición de larga duración, Abrigo avanzado | `oceania_1` |
| Polos | Equipo polar, expediciones polares | `polar_coat` y `polos_1` |
| Océanos | Oceanografía de superficie y modificadores marinos | `mares_superficiales_1` |
| Océanos profundos | Sondeo profundo | `exploracion_profunda_1` más Equipo de sondeo |
| Fosas abisales | Sondeo hadal | `exploracion_abisal_1` |

## 4. Efecto de los niveles de instalación

Hoy los 25 niveles de Campamento exigen prestigio de 0 a 20 y rango de 5 a 10 [C]. Con el ritmo previsto, todos los niveles de modalidad (Astillero «ampliada», excavaciones «profunda» y «especial») están abiertos antes de que el prestigio llegue a 53. Un jugador puede por tanto usar **todas las modalidades** sin haber entrado a África. Se propone (D-24) trasladar los umbrales de los niveles 3 a 5 a hitos continentales **en vez de** crear nodos de puerta:

| Nivel | Prestigio actual [C] | Propuesta de referencia [H] | Modalidades que abre |
|---|---|---|---|
| 1 | 0 | 0 | Normal |
| 2 | 2 | 2 | Especializadas ×1,25 de expedición (botánica y reconocimiento) |
| 3 | 5 | 10 (Asia) | Excavación profunda; oceanográfica |
| 4 | 10 (rango 5–6) | 53 (África) | Arqueológica; prospección especializada |
| 5 | 20 (rango 9–10) | 125 (Norteamérica) | Ampliada; excavación especial; exploración extraordinaria |

Se trata solo de una propuesta de umbral; las partidas existentes conservan los niveles ya comprados.

## 5. Evitar el acceso anticipado

Caso del enunciado: acreditar África desde Europa. En el motor, `africa_1` se compra con el mapa de África y £1.200 y 900 de conocimiento (BAL-01D) [C]; con la regla del apartado 2 comprarlo **no** habilita Prospecciones, el yacimiento del Namib ni los relictos africanos hasta la primera visita. Si el prestigio de 53 exige varias semanas, la acreditación temprana queda como inversión previa, sin efecto funcional. El catálogo revisado ([04](04-catalogo-investigaciones-revisado.md)) aplica la regla a los 28 nodos reubicados y a los nuevos.

## 6. Preparar sin completar etapas futuras

| Se permite adelantar | No se permite adelantar |
|---|---|
| Reunir ingredientes de objetos clave | Fabricar un objeto cuyo uso abre una etapa futura (el Cuadrante exige `n_nav_af`) |
| Reunir fragmentos del mapa siguiente | Ensamblar un mapa sin el anterior |
| Comprar nodos de preparación (`n_cart_*`) | Usar funciones del continente por solo acreditarlo |

## 7. Las siete preguntas por continente

Las respuestas de BAL-01D ([03](../bal01d/03-progresion-continental.md)) siguen vigentes en lo sustancial. Cambios de BAL-01D.2:

| Continente | Cambio respecto de BAL-01D |
|---|---|
| Asia | La Caravana avanzada y las rutas regionales se abren con la visita; `asia_1` se compra en Europa |
| África | Las prospecciones y la fabricación del Cuadrante se abren con la visita; `africa_1` se compra en Asia. Los relictos africanos (6) se vuelven un objetivo propio |
| Norteamérica | Las excavaciones coordinadas y los montajes mayores dependen de la visita, no de comprar `norteamerica_1` en África |
| Sudamérica a Fosas | Igual: cada función espera a su visita |

## 8. Dependencias circulares

La comprobación de `build_revisado.py` sobre las dependencias revisadas da: 0 ciclos; 0 dependencias de un nodo con etapa de compra posterior; y ninguna acreditación exige la visita del continente que acredita. No hay circularidad porque la visita al continente N exige solo hitos 1 a 4, comprados en N − 1.
