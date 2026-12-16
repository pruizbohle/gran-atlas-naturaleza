# 03 · Catálogo de modalidades

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Identidad de cada modalidad (decisión D4-01): **no son la breve multiplicada por una constante**. Cada una tiene su propia tabla de recompensas, sus objetivos, su preparación y su coste; las tablas están en el doc 09 y los CSV de `20-csv/`.

| Modalidad | Identidad | Banda |
|---|---|---|
| Breve | Dentro de una sesión; útil toda la partida | 2–15 min |
| Estudio local | Estudios locales de regiones ya conocidas | 30–60 min |
| Campaña extendida | Campañas regionales con objetivo | 2–4 h |
| Expedición nocturna | Hábitats y fauna nocturnos (no sustituye a Campo) | 8 h |
| Travesía de largo recorrido | Operaciones de alta preparación | 12 h |
| Gran expedición científica | Proyectos científicos, logísticos o cartográficos avanzados | 24 h |

**Alcance** (D4-01): las modalidades nuevas existen **solo en el Astillero**. No se crean variantes de Excavaciones, Prospecciones ni Taller, porque no añadirían decisiones distintas: las prospecciones de colección ya cubren 20–90 min y las excavaciones tienen sus modos propios (normal, profunda, especial). La Caravana mantiene 4/8/12/24 h como actividad comercial determinista: no compite con Largo ni Gran porque estas dan materiales y evidencias, no un premio fijo.

## 1. Salida breve (`mod_breve`)

Lo que ya existe: dentro de una sesión y útil toda la partida. No cambia ningún valor.

| Campo | Valor |
|---|---|
| Investigación habilitante | `(módulo base)` — Sin investigación: disponible desde el inicio |
| Etapa de disponibilidad | Islas Británicas |
| Instalación | Astillero (expediciones), Excavaciones, Prospecciones documentales, Sondeo |
| Duración | 2 min–15 min |
| Coste en libras | Vigente por ruta |
| Coste en conocimiento | Vigente por ruta |
| Recursos | — |
| Huecos | 1 |
| Objetivos | Modos vigentes (normal, botánica, reconocimiento, oceanográfica, arqueológica, extraordinaria) |
| Tiradas de material | Vigentes |
| Retorno | Vigente |
| Condiciones | Requisitos vigentes de cada ruta (prestigio, mapas, investigación) |
| Especialización | Sin especialización añadida |
| Informe | Una entrada en el informe consolidado |


## 2. Estudio local (`mod_intermedia`)

Estudio de una región ya conocida de 30–60 min: un hallazgo especializado, sin tiempo de espera en sesión.

| Campo | Valor |
|---|---|
| Investigación habilitante | `d4_campanas` — Campañas regionales |
| Etapa de disponibilidad | Europa |
| Instalación | Astillero |
| Duración | 30 min–60 min (referencia 45 min) |
| Coste en libras | 120 |
| Coste en conocimiento | 0 |
| Recursos | Fragmento de pergamino ×2 |
| Huecos | 1 |
| Objetivos | Flora local (Botánica); Fauna local (Zoología); Levantamiento topográfico (Cartografía) |
| Tiradas de material | 3 |
| Retorno | £100 · 15 de conocimiento |
| Condiciones | Región del objetivo ya visitada; una por tipo de objetivo no es obligatoria |
| Especialización | Botánica · Zoología · Cartografía |
| Informe | Una entrada en el informe consolidado |

| Objetivo | Valor esperado £ | Coste total £ | Neto £ | Valor/coste | Neto por hora | Piezas de mapa (esp./máx.) |
|---|---|---|---|---|---|---|
| Flora local | 236 | 210 | 26 | 1.13 | 35 | 0.0 / 0 |
| Fauna local | 248 | 210 | 38 | 1.18 | 51 | 0.0 / 0 |
| Levantamiento topográfico | 294 | 210 | 84 | 1.4 | 112 | 0.35 / 1 |


## 3. Campaña extendida (`mod_extendida`)

Campaña regional de 2–4 h: dirige un objetivo (mapa, abastecimiento o geología) y deja un informe al volver.

| Campo | Valor |
|---|---|
| Investigación habilitante | `n_logistica_1` — Aprovisionamiento por mayor (reutilizado como «Logística de campo») |
| Etapa de disponibilidad | Asia |
| Instalación | Astillero |
| Duración | 2 h–4 h (referencia 3 h) |
| Coste en libras | 500 |
| Coste en conocimiento | 0 |
| Recursos | Fragmento de pergamino ×3, Guijarro de río ×2 |
| Huecos | 1 |
| Objetivos | Exploración regional (Exploración regional); Abastecimiento comercial (Comercio); Campaña geológica (Geología) |
| Tiradas de material | 6 |
| Retorno | £400 · 30 de conocimiento |
| Condiciones | Continente del objetivo visitado; requiere Campañas regionales (cadena de dependencias) |
| Especialización | Exploración regional · Comercio · Geología |
| Informe | Una entrada en el informe consolidado |

| Objetivo | Valor esperado £ | Coste total £ | Neto £ | Valor/coste | Neto por hora | Piezas de mapa (esp./máx.) |
|---|---|---|---|---|---|---|
| Exploración regional | 898 | 695 | 203 | 1.29 | 68 | 0.7 / 2 |
| Abastecimiento comercial | 1054 | 695 | 359 | 1.52 | 120 | 0.0 / 0 |
| Campaña geológica | 1009 | 695 | 314 | 1.45 | 105 | 0.0 / 0 |


## 4. Expedición nocturna (`mod_nocturna`)

Ocho horas de observación de hábitats y fauna nocturnos: pensada para dejarla de noche; no sustituye la búsqueda de relictos en Campo.

| Campo | Valor |
|---|---|
| Investigación habilitante | `n_turnos_1` — Guardias nocturnas (reutilizado como «Métodos de observación nocturna») |
| Etapa de disponibilidad | África |
| Instalación | Astillero |
| Duración | 8 h |
| Coste en libras | 700 |
| Coste en conocimiento | 0 |
| Recursos | Lente pulida ×1, Fragmento de pergamino ×2 |
| Huecos | 1 |
| Objetivos | Censo nocturno (Zoología); Estudio de conducta (Estudios de conducta) |
| Tiradas de material | 8 |
| Retorno | £450 · 40 de conocimiento |
| Condiciones | Continente del objetivo visitado; nunca entrega relictos ni indicios |
| Especialización | Zoología nocturna · Estudios de conducta |
| Informe | Una entrada en el informe consolidado |

| Objetivo | Valor esperado £ | Coste total £ | Neto £ | Valor/coste | Neto por hora | Piezas de mapa (esp./máx.) |
|---|---|---|---|---|---|---|
| Censo nocturno | 1202 | 950 | 252 | 1.27 | 32 | 0.0 / 0 |
| Estudio de conducta | 1380 | 950 | 430 | 1.45 | 54 | 0.0 / 0 |


## 5. Travesía de largo recorrido (`mod_largo`)

Operación de 12 h con preparación alta (provisiones y libras). No es una expedición breve multiplicada: tiene tablas propias.

| Campo | Valor |
|---|---|
| Investigación habilitante | `d4_largo` — Travesías de largo recorrido |
| Etapa de disponibilidad | Norteamérica |
| Instalación | Astillero |
| Duración | 12 h |
| Coste en libras | 1400 |
| Coste en conocimiento | 40 |
| Recursos | Esquirla de latón ×1, Madera tallada ×2 |
| Huecos | 1 |
| Objetivos | Campaña oceanográfica (Oceanografía); Paleontología de superficie (Paleontología) |
| Tiradas de material | 11 |
| Retorno | £900 · 60 de conocimiento |
| Condiciones | Alta preparación: consume provisiones; requiere Norteamérica visitada |
| Especialización | Oceanografía · Paleontología de superficie |
| Informe | Una entrada en el informe consolidado |

| Objetivo | Valor esperado £ | Coste total £ | Neto £ | Valor/coste | Neto por hora | Piezas de mapa (esp./máx.) |
|---|---|---|---|---|---|---|
| Campaña oceanográfica | 2374 | 1760 | 614 | 1.35 | 51 | 0.0 / 0 |
| Paleontología de superficie | 1749 | 1760 | -11 | 0.99 | -1 | 0.0 / 0 |


## 6. Gran expedición científica (`mod_gran`)

Proyecto de 24 h, cartográfico o científico. Aporta como máximo 3 de las 10 piezas de un mapa y evidencias para estudios especializados.

| Campo | Valor |
|---|---|
| Investigación habilitante | `d4_gran` — Grandes expediciones científicas |
| Etapa de disponibilidad | Sudamérica |
| Instalación | Astillero |
| Duración | 24 h |
| Coste en libras | 2000 |
| Coste en conocimiento | 100 |
| Recursos | Lente pulida ×2, Tinta antigua ×2, Esquirla de latón ×1 |
| Huecos | 1 |
| Objetivos | Proyecto cartográfico (Cartografía); Proyecto científico (Proyecto científico) |
| Tiradas de material | 14 |
| Retorno | £1300 · 120 de conocimiento |
| Condiciones | Proyecto: un único proyecto Gran por mapa pendiente; sin hallazgos extraordinarios garantizados |
| Especialización | Cartografía · Proyecto científico |
| Informe | Una entrada en el informe consolidado |

| Objetivo | Valor esperado £ | Coste total £ | Neto £ | Valor/coste | Neto por hora | Piezas de mapa (esp./máx.) |
|---|---|---|---|---|---|---|
| Proyecto cartográfico | 2763 | 2880 | -117 | 0.96 | -5 | 1.05 / 3 |
| Proyecto científico | 2994 | 2880 | 114 | 1.04 | 5 | 0.0 / 0 |
