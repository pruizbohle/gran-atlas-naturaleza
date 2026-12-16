# 06 · Propuesta de rutas cartográficas

Propuesta; **no se fijan probabilidades definitivas antes de BAL-01E.3**. [C] código o tablas · [A] aritmética · [E] evidencia de una semilla · [H] hipótesis · [P] propietario.

## 1. Modelo que se conserva

Una **fuente dirigida** (la expedición elegida aporta el fragmento del siguiente mapa con probabilidad `p` por salida) más un **hallazgo extraordinario independiente** (puede dar un fragmento en cualquier ruta, sin dirección). Lo que se refina: rutas elegibles, duraciones, cantidades, recompensas, especialidades, fragmentos adelantados y duplicados.

## 2. Hechos del motor [C]

Tabla de botín de expediciones (peso por entrada; fragmento del mapa de Asia o África):

| Ruta | Duración | Asia | África | Otros |
|---|---|---|---|---|
| Costa (`coast`) | 90 s | 2 de 15 | 0 | flor, guijarro, fragmento genérico |
| Norte | 180 s | 15 de 25 | 0 | lente, fragmento genérico |
| Alpes | 300 s | 12 de 22 | 0 | fósil, guijarro |
| Cárpatos | 420 s | 7 de 18 | 6 de 18 | rastro |
| Balcanes | 520 s | 5 de 22 | 12 de 22 | fragmento genérico |
| Etiopía (reconocimiento) | 600 s | 0 | 20 de 32 | rastro, fósil |
| Namib (reconocimiento) | 600–1.000 s | 0 | 22 de 34 | fósil, latón |
| Atlántico (reconocimiento) | 720 s | 0 | 0 | 28 de 39 de Norteamérica |

Resultados de la prueba de Codex [E: una semilla]: mediana y p95 de **salidas para 10 piezas de Asia**: Costa 926 / 1.500; Norte 142 / 227; Alpes 171 / 274. Con la política de prioridad corregida el mapa de Asia se fabricó en la sesión 63 (≈ día 19).

## 3. Una duración, un rendimiento

Una ruta larga no debe ser estrictamente peor que una corta para el mapa. Se normaliza el rendimiento por **tiempo de ranura** con un factor `f = duración / 300 s`, de modo que la probabilidad dirigida `p` por salida sea `p₀ × f` con tope de 0,6 [H]:

| Ruta | Factor `f` | `p` con `p₀ = 0,30` | Salidas esperadas para 10 piezas | Tiempo de ranura esperado |
|---|---|---|---|---|
| Costa | 0,3 (tutorial; sin fuente dirigida) | — | — | — |
| Norte | 0,60 | 0,18 | 55,6 | 2,8 h |
| Alpes | 1,00 | 0,30 | 33,3 | 2,8 h |
| Cárpatos | 1,40 | 0,42 | 23,8 | 2,8 h |
| Balcanes | 1,73 | 0,52 | 19,2 | 2,8 h |

Resultado [A]: el tiempo esperado de ranura (≈ 2,8 h con una ranura) **no depende de la ruta**, y el jugador elige por ritmo de sesión (rutas cortas para jugar activamente; largas para dejar corriendo), nunca por rendimiento. Costa se mantiene fuera de la fuente dirigida, para que **no sea la expedición dominante** (hoy: 90 s, el coste más bajo y el neto de cabotaje; con el valor actual su ventaja por tiempo es del 3,3 %).

## 4. Cuántas salidas hacen falta: distribuciones

Distribución binomial negativa exacta del número de salidas para reunir `k` fragmentos con probabilidad dirigida `p` (`distribuciones_mapas.py`) [A]:

| Fragmentos `k` | `p` | Media | p05 | p50 | p95 | p99 |
|---|---|---|---|---|---|---|
| 10 | 25 % | 40,0 | 24 | 39 | 60 | 70 |
| **10** | **30 % (escenario nuevo)** | **33,3** | 21 | 32 | 49 | 58 |
| 10 | 35 % | 28,6 | 18 | 28 | 42 | 49 |
| 10 | 45 % | 22,2 | 15 | 22 | 32 | 37 |
| 10 | 50 % | 20,0 | 14 | 19 | 28 | 33 |
| 8 | 35 % | 22,9 | 14 | 22 | 35 | 41 |
| 8 | 45 % | 17,8 | 11 | 17 | 26 | 31 |
| 6 | 35 % | 17,1 | 9 | 16 | 28 | 34 |
| 6 | 45 % | 13,3 | 8 | 13 | 21 | 25 |

**Diez fragmentos con 30 %** se incorpora como escenario de evaluación junto a las variantes anteriores de BAL-01D (6, 8 y 10 piezas; 25 a 50 %).

## 5. La protección no acota la espera máxima

BAL-01D hablaba de «espera máxima acotada». Es incorrecto: un contador de mala suerte que suma puntos hasta un tope **no llega al 100 %**, por lo que la cola sigue existiendo. Simulación (semilla 7, 100.000 mundos) para 10 piezas y `p` = 30 %: sin protección, p99 = 58 y máximo observado = 93; con +2 puntos por salida y tope de +20, p99 = 58 y máximo 95; con +3 y tope de +30, p99 = 57 y máximo 85. **La protección reduce la cola solo marginalmente.** Texto corregido: «el contador reduce algo la mala racha, sin garantizar un máximo». Un tope garantizado exigiría un contador que sube hasta 100 %, algo distinto y más intervencionista; se reserva como opción [P] (D-26).

## 6. Rutas de preparación específicas

Para cada transición, una ruta con identidad propia y fuente dirigida modesta, que complementa a las rutas generales [H]:

| Transición | Ruta de preparación | Rendimiento |
|---|---|---|
| Europa → Asia | Norte, Alpes (existentes) | Dirigida a `asia_map_piece` |
| Asia → África | Cárpatos y Balcanes (existentes); Etiopía como reconocimiento | Dirigida a `africa_map_piece` |
| África → Nuevo Mundo / Norteamérica | Atlántico (reconocimiento; ≥ 116 de prestigio); 8 partes | Ya existe [C] |
| Norteamérica → Sudamérica | Ruta de preparación nueva en el continente (p. ej. `andes_survey`) | Dirigida a `south_america_map_piece`; coste ≈ el neto de Atlántico |
| Sudamérica → Oceanía | `pacific_survey` | Dirigida a `oceania_map_piece` |
| Oceanía → Polos | `polar_survey` | Dirigida a `polar_map_piece` |

Las rutas «survey» de las tres últimas filas **no existen hoy** como tales (hay viajes con el mismo nombre en la tabla de rutas de red: andes, pacific, polar con prestigios 190, 240 y 285 [C]); su alcance es una función nueva y se entrega a BAL-01E.4.

## 7. Cantidades, recompensas y especialidades

- Cantidades de referencia: Asia 10, África 10, Norteamérica 8, Sudamérica 10, Oceanía 10, Polos 8 (sin cambios) [C]. Se evalúa 6, 8 y 10 como variantes, nunca se fija el valor final [P].
- Recompensa del viaje: el neto actual (£60 en Norte hasta £500 en polares) queda sin cambios. Una ruta dirigida **no** debe dar más premio que otra del mismo tramo.
- Especialidad: cada ruta puede favorecer un material (Alpes: fósil; Cárpatos: rastro; Balcanes: fragmento) de modo que elegir ruta sea elegir qué más se recoge, sin aumentar el fragmento dirigido.
- Hasta 2 tiradas en el modo «ampliada» (Astillero nivel 5 [C]): el modificador dirigido se evalúa por tirada, no por salida (a evaluar en BAL-01E.3).

## 8. Fragmentos adelantados y duplicados

- **Adelantados.** Un fragmento de un mapa de etapa posterior (p. ej. África desde Cárpatos: 8,57 piezas africanas por cada 10 de Asia, subproducto [E]) se guarda en el inventario. Se permite acumular hasta el tope del mapa; no se pueden **ensamblar** mapas fuera de orden (se mantiene la regla del doc. 03 §6).
- **Duplicados.** Los fragmentos sobrantes después de cerrar un mapa (o los de un mapa ya ensamblado) pasan a una moneda de intercambio: un fragmento sobrante equivale a 1/10 de un fragmento de cualquier mapa pendiente, hasta 2 por mapa [H]. Se evita así que el subproducto sea inútil sin acelerar demasiado.

## 9. Escenarios para BAL-01E.3

| Escenario | `k` | `p` | Rutas | Objetivo de medida |
|---|---|---|---|---|
| Ae | 10 | 30 % | Norte, Alpes, Cárpatos | Mediana y p95 de salidas; tiempo activo |
| Be | 10 | 25 / 35 / 45 / 50 % | Todas | Sensibilidad de `p` |
| Ce | 6 / 8 | 35 / 45 % | Todas | Efecto de reducir `k` |
| De | 10 | 30 % | Factor `f` por duración | Verifica la neutralidad de ranura |
| Ee | 10 | 30 % + protección U25 / U15 | Todas | Verifica la cola (apartado 5) |

Ninguna cifra de esta propuesta se convierte en probabilidad efectiva.
