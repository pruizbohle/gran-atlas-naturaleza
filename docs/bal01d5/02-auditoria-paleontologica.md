# 02 · Auditoría paleontológica actual

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Método: lectura del código y de las tablas mediante el arnés de pruebas en modo lectura; los volcados están en `datos-motor/`.

## Inventario [C]

| Elemento | Estado en el motor | Referencia |
|---|---|---|
| Yacimientos | 10 con `seconds`, `money`, `knowledge`, `fragments[lo,hi]`, `tooth`, `track`, `claw`, `skull` | `MUSEUM_DIG_SITES` |
| Recetas | 44: 14 componentes y 30 reconstrucciones (`unique:true`) | `MUSEUM_FOSSIL_RECIPES`, `app.js:3765` |
| Materiales básicos | Fragmento, diente, cráneo, huella, garra, piedra de río (y ámbar, sin receta) | `ITEMS` |
| Fabricación | `craftMuseumFossil(id, qty)`: consume `requires`; si `unique`, marca `collections[id]=true` y rechaza repetir | `app.js:4028` |
| Exposición | `displays["collection:id"]`, por defecto expuesta (`!== false`) | `app.js:4190` |
| Ingreso del Museo | Solo por animales (`exhibitIncome`: 0,16–0,50) × (1 + economía + medallón + conjuntos fósiles + curaduría + …) | `app.js:4462` |
| Conjuntos fósiles | 3: Dinosaurios contrastados (+5 %), Galería de esqueletos (+5 %), Cráneos y defensas fósiles (+2,5 %) | `MUSEUM_FOSSIL_SETS` |
| Curaduría | 3 proyectos (1, 2 y 3 puntos; tope 20 puntos = +20 %) | `MUSEUM_CURATORIAL_PROJECTS` |
| Modalidades de excavación | Normal; Profunda (nivel III: ×2 coste y duración, +2 fragmentos, 2.ª tirada de diente); Especial (nivel V: ×1,5, huella garantizada) | `mec02-camp.js:60–62` |
| Investigaciones | `paleontologia_1–3` (tirada extra por viaje), `excavaciones_1` (2 yacimientos, +1 fragmento), `preparacion_fosiles_1` (+10 pp huellas, +5 pp garras) | `app.js:2159–2167` |
| Equipamiento | Ningún objeto equipable afecta a las excavaciones | `ITEMS` |
| Persistencia | `state.museum.collections` (mapa de booleanos), `excavations`, `excavationSettled`, `excavationHistory` (12), `excavationsCompleted` | `app.js:3900–3960` |
| Prestigio por reconstrucciones | **No existe**: solo aparece +1 por otras vías; BAL-01D.2 lo propuso pero no se implementó | búsqueda en `app.js` y `mec0*.js` |
| Plazas de exposición | Las reconstrucciones no consumen plazas de gabinete en el código revisado | `MUSEUM_LEVELS` |

## Hallazgos

1. **Los montajes son únicos** [C]: `craftMuseumFossil` rechaza una segunda copia, de modo que no existen reconstrucciones duplicadas en ninguna partida; solo pueden sobrar **componentes** (apilables).
2. **Las reconstrucciones no pagan por sí mismas**: su efecto en el ingreso es indirecto, vía tres conjuntos históricos. Un nivel I–V debe aportar beneficio por un canal nuevo y acotado.
3. **Seis reconstrucciones exigen cráneo**: Tyrannosaurus, Triceratops, Espinosaurio, Iguanodonte, Paquicefalosaurio y Carnotauro; las otras 24 no.
4. **Incoherencias heredadas** [C]: la cresta craneal (`fossil_cranial_crest`) exige un diente, y por eso Oviraptor, Pteranodon y Quetzalcoatlus (especies sin dientes) lo requieren de forma indirecta. Se conservan en el nivel I y los niveles II–V no añaden dientes a estas especies.
5. **Excavaciones**: la liquidación es manual; D.4 propone automatizarla (`docs/bal01d4/`).
6. Ocho yacimientos exigen la investigación de su continente (`africa_1`, `norteamerica_1`, `asia_1`, `sudamerica_1`, `oceania_1`); solo Islas Británicas y Alpes no exigen ninguna.

## Valores históricos frente a propuestas

Todo lo de esta sección es **histórico [C]**. Las propuestas empiezan en el doc 05.
