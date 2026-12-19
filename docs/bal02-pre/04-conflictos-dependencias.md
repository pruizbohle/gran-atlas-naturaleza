> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 04 · Conflictos y dependencias

## Conflictos
| Id | Conflicto | Detalle | Resolución | Gravedad | Bloque |
|---|---|---|---|---|---|
| CF-01 | Estado nuevo bajo state.museum (E.9 usa state.museum.e9/e7) vs. espacio propio | restoreGame (L2543) rehace museum con …(imported.museum//{}) y sobrevive, pero otros módulos MEC reconstruyen museum | Usar state.bal02 de nivel superior; no escribir en state.museum.* | Alto | B0 |
| CF-02 | Parches por cadena de texto (sub(a,b)) del harness no son portables | Fallan si la cadena cambia; no son código mantenible | Reimplementar como funciones con un solo punto de enganche por mecánica (ver matriz) | Alto | B1–B8 |
| CF-03 | Efecto S5 del abrigo: D.6 (tiempo/huella/garra) vs E.8 (−5 % £ excavación) | Dos descripciones del mismo objeto | Adoptar E.8/S5; D.6 EF-04/05 queda sustituido (pendiente de confirmación del propietario [P]) | Medio | B7 |
| CF-04 | Texto «Efectos pendientes de BAL-01» en UI y pendingBalance:true | Prometen efectos que no existen hasta B7 | Cambiar en el mismo commit que activa el efecto | Bajo | B7 |
| CF-05 | museumRate se usa en 4 vistas | Un término nuevo mal enganchado se duplicaría o faltaría en el panel | Un solo museoBal() sumado dentro de museumRate | Alto | B8 |
| CF-06 | Precio de excavación en dos puntos (comprobación y cobro) | Descuento podría mostrarse y no cobrarse (o al revés) | Función único precio(site) usada en ambos | Medio | B6/B7 |
| CF-07 | Conocimiento: dos fórmulas (k y knowledgeGain) | Escala aplicada a una sola daría incoherencia manual/auto | Un solo pagador de K (con fracción acumulada) | Alto | B1 |
| CF-08 | Canal GM: acceptsSaveChannel rechaza gmTest en la build pública; el GM se construye con scripts/mec09e | Si BAL-02 añade claves con ese nombre se rompe el aislamiento | No usar la clave gmTest; regenerar la build GM tras BAL-02; prueba de aislamiento | Alto | B0, B10 |
| CF-09 | Caché/manifiesto | Cualquier cambio en www invalida atlas-integrity.json, atlas-release.json y CACHE de sw.js | Ejecutar scripts/build-naturalist-release.cjs y npm run release:verify tras cada bloque | Alto | todos |
| CF-10 | El harness usa estados de reloj experimental (días, 7 días «experimentales») | No hay equivalente directo en producción | Definir reloj de producción (ms reales) y probar con reloj inyectable | Medio | B8 |
| CF-11 | Importación: restoreGame solo normaliza claves conocidas | Estructuras nuevas anidadas necesitan normalización propia | normalizeBal02(state) llamado desde load() y restoreGame() | Alto | B0 |
| CF-12 | Premio de prestigio en moderada | D.7 daba 21 P por familias/gabinetes; moderada no | Sin P extra; documentar para no reintroducir | Bajo | B8 |


## Dependencias entre bloques
| Bloque | Depende de |
|---|---|
| B0 | — |
| B1 | B0 |
| B2 | B0, B1 (K automático) |
| B3 | B0, B1 |
| B4 | B0, B2, B3 |
| B5 | B0, B3 |
| B6 | B0, B2, B3 |
| B7 | B0, B4, B6 |
| B8 | B0, B6, B7 |
| B9 | B1–B8 (UI en paralelo por bloque) |
| B10 | B1–B9 |


## Qué se puede hacer en paralelo
B2 y B3 tras B1; B5 junto a B4; la UI (B9) por bloque. B6→B7→B8 es una cadena rígida (precio de excavación → equipo → ingreso del museo).
