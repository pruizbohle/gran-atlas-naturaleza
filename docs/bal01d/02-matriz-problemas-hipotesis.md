# 02 · Matriz de problemas confirmados e hipótesis

> **Nota BAL-01D.2.** El total de especies es **1.000** en 125 regiones (H-B04 resuelta). Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Clases: **PC** problema confirmado · **RE** riesgo respaldado por evidencia preliminar · **LS** limitación del simulador · **HP** hipótesis pendiente · **DD** decisión de diseño. Evidencia: [C] código/tablas · [A] aritmética · [E] simulación preliminar (n pequeño) · [H] hipótesis. **Ninguna conclusión estadística se extrae de una única semilla.**

| ID | Hallazgo | Evidencia y fuente | Clase | n / alcance | Acción en la propuesta |
|---|---|---|---|---|---|
| P-01 | La partida nueva abre casi todas las mecánicas | `bal01geo/desbloqueos.csv`: 3 Británicas, 15 Europa, 9 por verificar; `effectiveInitial`: 2 expediciones, 1 excavación, 1 prospección, Museo 3 [C] | PC | Estructural | Modelo híbrido (docs. 03, 04) |
| P-02 | 47 de 57 investigaciones sin acreditación continental posterior | `researchFloors.csv` [C]; coste £16.755 / 11.095 conoc. [A] | PC (estructura) / RE (alcance efectivo) | Estructural | Catálogo de 104 (doc. 05) |
| P-03 | Toda la automatización cabe en Europa (0,5 s, 10 ayudantes, grupos y censos automáticos) | `research.csv`: ningún nodo de automatización tiene `gateway` [C] | PC | Estructural | Curva distribuida (doc. 09) |
| P-04 | 99,7 % de los avistamientos son automáticos | `bal01geo/informe.md` [E] | RE | 1 semilla | Curva de automatización, relevancia manual (doc. 09) |
| P-05 | 786.904 de conocimiento en una semana frente a sumideros que suman 130.345 en todo el juego (investigación + Campamento) | [E] frente a [A] | RE | 1 semilla | Reequilibrio £/conocimiento (docs. 10, 11) |
| P-06 | Una región, rango 1, 1 especie identificada y 0 monografías al día 7 | `bal01b/informe.md` [E] | LS | 1 semilla | Registrar política que persiga Cuaderno (doc. 23) |
| P-07 | El primer ascenso cuesta unas £8.300 y 83.000 de conocimiento | Rango 2 = prestigio 5; +1 por monografía [C]; £1.660 y 16.600 por monografía [A]. Saldo mediano día 1 £680 [E] | PC (coste) | Aritmética | Primer ascenso accesible (docs. 11, 12) |
| P-08 | Las políticas alternativas mejoran la identificación y no el territorio | `bal01geo/informe.md`: 12 y 6 identificadas frente a 1 [E] | HP | 1 semilla por política | Nuevos ensayos (doc. 23) |
| P-09 | Asia exige 10 partes con probabilidad por tirada de 1,04–6,82 % | `mapSources.csv` [C] | PC (tablas) / HP (tasa real) | Se desconocen las tiradas por viaje | Fuentes dirigidas (doc. 07) |
| P-10 | En Balcanes África pesa más que Asia (5,68 % frente a 2,36 %) | `mapSources.csv` [C] | PC | Estructural | Prioridad por etapa global (doc. 07) |
| P-11 | El Cuadrante no exige África | `objects.csv`: receta sin compuerta [C] | PC | Estructural | Objetos clave (doc. 08) |
| P-12 | Los mapas Sudamérica–Polos ya usan tirada separada del 50 % con compuerta de investigación | `mapSources.csv`: canal `prepareCartography3400` [C] | DD | Estructural | Extender el principio a Asia y África (doc. 07) |
| P-13 | La mediana regular al día 1 es 29,5 especies y al cierre de la primera sesión 8 | `bal01b/informe.md`, 30 partidas [E] | LS + DD | Sesiones de 8–12 min, no 15–20 | Revisar objetivos (doc. 18) |
| P-14 | Los guijarros se compran por £30 tras el Astillero | `diagnostico-a.md` [C] | Corrección | — | Retira H-17 |
| P-15 | `income` es el acumulado de libras ganadas | `diagnostico-a.md` [C] | Corrección | — | Resuelve H-08 (definición) |
| P-16 | PALEO-01: 2.497 excavaciones; 6 cráneos a 0,4 % dan 1.500 de media y ≈ 6,7 % de superar 2.496 | `diagnostico-a.md` [C][A] | HP (cerrada en parte) | 1 semilla | Retira la sospecha de regla extra |
| P-17 | Fuentes de prestigio: monografía, Atlas general, hitos y conductas de registros | `app.js`, `mec07-natural-records.js` [C] | PC (información) | — | Doc. 11 y 12 |
| P-18 | «Compilar Atlas» no limita repeticiones en la función | `app.js:3287` [C]; interfaz no verificada | HP | Código | H-B03 de Codex |
| P-19 | Monografía: coste £1.660 + 16.600 conoc.; recompensa £90 + 1 prestigio | [C][A] | PC (aritmética) / DD | — | Doc. 11 |
| P-20 | Los requisitos de avistamientos del Cuaderno (10 a 500) son triviales con automatización | 135.067 avistamientos en una semana [E] frente a 860 por especie [C] | RE | 1 semilla | Doc. 11 |
| P-21 | Costes de Campamento: £177.500 y 87.500 de conocimiento en total | `installations` [C][A] | PC (información) | — | Doc. 10 |
| P-22 | La mayor parte de las ausencias deja capacidad de excavación sin trabajo | `bal01b/informe.md`: duraciones breves; el denominador incluye cupo bloqueado [E] | RE | Solo excavaciones | Doc. 13 |
| P-23 | Los efectos de varias instalaciones están marcados provisionales | `installations.provisional` [C] | DD | — | Doc. 13 |
| P-24 | Tope offline 8 h; cupo automático 100 por especie y hora | `effectiveInitial` [C] | PC (información) | — | Docs. 09, 13 |
| P-25 | Las expediciones MEC-04 son casi planas en £/min, sin contar drops | [A] BAL-01 diseño | HP | — | Doc. 13 |
| P-26 | La obtención de Asia y de África puede depender de hallazgos adelantados mezclados en la misma tirada | `rollLoot` elige por equipo y tabla, no por mapa pendiente [C] (`diagnostico.md`) | PC | Estructural | Doc. 07 |
| P-27 | Hay 10 yacimientos sin material exclusivo; 6 dominados en coste y tiempo | `siteEconomics` [C]; [A] | PC | Estructural | Doc. 14 |
| P-28 | Equipamiento: 12 piezas con efecto en 3 ranuras más 4 prendas de Torso sin efecto, receta ni fuente; objetos clave sin ranura | `items`, `inventory-ux01f.js` [C] | PC (información) | — | Doc. 15 |

## Nota sobre las ranuras de equipamiento

Corrección tras revisar `www/js/inventory-ux01f.js`: la interfaz define **cuatro** ranuras (Cabeza, Torso, Instrumento, Colgante) [C]. El inventario de Codex (`items`) muestra 4 piezas con efecto en cada una de `instrument`, `hat` y `necklace` (12 en total) [C]. La ranura Torso contiene las cuatro prendas de UX-01F (Chaleco de naturalista, Chaqueta de exploración, Abrigo impermeable, Abrigo de expedición avanzado), que hoy son marcadores **sin efecto, receta ni fuente** («Efectos pendientes de BAL-01») [C]. El doc. 15 las trata con esa base.

## Resumen por clase

Cuenta por clase principal (la primera que aparece en cada fila). Las filas P-14 y P-15 son correcciones a BAL-01-DISEÑO y no se cuentan.

| Clase | Filas |
|---|---|
| Problema confirmado (PC) | 14 |
| Riesgo respaldado por evidencia preliminar (RE) | 4 |
| Limitación del simulador (LS) | 2 |
| Hipótesis pendiente (HP) | 4 |
| Decisión de diseño (DD) | 2 |
