> **BAL-01D.7 · Museo y sistemas de progresión** — PROPUESTA de diseño. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www` ni la rama de Codex (BAL-01E.8). Sin precios reales ni tiendas.

**Etiquetas:** [C] confirmado en código · [A] aritmética · [E] evidencia de Codex (E.7) · [H] hipótesis de diseño · [S] pendiente de simulación · [P] decisión del propietario.

# 02 · Auditoría focalizada del Museo
No repite las auditorías generales de D.5/E.7; solo cruza los elementos del Museo.

## 1. Mapa de sistemas [C]
| Sistema | Dónde vive | Qué da hoy | Hueco detectado |
|---|---|---|---|
| Exposiciones zoológicas | `state.museum.exhibits`, `exhibitIncome` | Ingreso por rareza (£0,16–0,50/min por gabinete de exposición) | — |
| Gabinetes de coleccionables | MEC-01/MEC-05; 5 gabinetes, 32 colecciones, 431 piezas | Beneficios aditivos por actividad (caps 15–60 %) y temáticas 3/5/8/12 % | Solo cuenta lo **expuesto**; completar o descubrir no da nada; duplicados sin uso tras completar |
| Muestras paleontológicas | `MUSEUM_FOSSIL_RECIPES` (30 únicos), `MUSEUM_FOSSIL_SETS` | +12,5 pp por 3 conjuntos históricos | Sin progreso útil II–V en producción; E.7 lo sustituye por bono menor |
| Curaduría | `MUSEUM_CURATORIAL_PROJECTS` (3) | +1 pp por punto, tope 20 | Absorbe solo ≈20 huellas hasta el tope |
| Artefactos científicos | MEC-06 (20) | Solo 2 con función (`globo_celeste`, `estereoscopio_espejos`); el resto `attraction` 0,01–0,05 | 18 sin función diferenciada; poseer = exponer = usar |
| Relictos (20), legendarios, indicios | `MUSEUM_RELICTS`, `legendaryFound`, MEC-07 | Conjuntos de relictos 2–2,5 %; hitos de conocimiento | Sin registro ni reconocimiento propio de legendarios/indicios |
| Descubrimientos extraordinarios | Mecánicas aprobadas | — | Sin vitrina; no se rediseña su aparición |


## 2. Relaciones entre los sistemas
- **Todo converge en un ingreso porcentual** (`museumRate`, `app.js:4462` [C]): conjuntos fósiles + medallón 10 % + curaduría (≤20) + MEC-05 (aparte, sobre probabilidades/K). Hay riesgo de *apilar* sin un tope común: D.7 introduce el tope de bloque.
- **Tres estados de una pieza están mezclados** en la UI: descubierta (registro permanente de MEC-01, no se pierde al vender o intercambiar [C]), poseída (inventario) y expuesta (gabinete). Solo el último pesa económicamente.
- **Los duplicados** existen solo como mercancía de intercambio (`chooseGive`, protección de la última unidad [C]). No tienen uso científico.
- **Los montajes son únicos** (`craftMuseumFossil` rechaza la 2.ª copia [C]): no hay «fabricación ilimitada» y D.7 no la introduce.
- **Paleontología es sumidero de recursos** (gasto acumulado £455.930 y 136.000 K en 540 días [E]); el Museo no la compensa. El bono de D.7 no pretende hacerla rentable.

## 3. Hallazgos de E.7 reutilizados [E]
| Dato E.7 | Valor | Uso en D.7 |
|---|---|---|
| Excedente mediano al cierre | 394 huellas · 119 garras · 43 dientes · 2 cráneos · 8 fragmentos | Los usos X1–X7 consumen huellas/garras/dientes, **nunca cráneos ni fragmentos** |
| Curva progresiva | 7.045 fragmentos, 274 dientes, 22 cráneos, 32 huellas, 38 garras | Los niveles no cambian; D.7 no toca costes |
| Primer nivel V | día 26; 30 en V ≈ día 336–420 | Define el horizonte del BDM |
| M1 / M2 | 8,171 / 9,882 pp | Se reemplazan por 12,5 + BDM |
| AT-26 anatomía incompatible | 8 mejoras (crestas con dientes) | Fuera de alcance: D.7 hereda la decisión de D.5 |
| Duplicados | «No hay duplicados rentables» | Réplicas no rentables por diseño: se pagan con excedentes |


## 4. Conclusión de la auditoría
1. El defecto central es de **composición**, no de magnitud: se sustituye en vez de sumar.
2. El Museo premia exponer y no coleccionar; faltan hitos de descubrimiento y completación.
3. Los artefactos son casi cosméticos; las funciones propuestas deben vivir en mecánicas ya existentes (expediciones, prospecciones, MEC-07).
4. Los excedentes y duplicados necesitan sumideros **opcionales** con rendimiento decreciente.
