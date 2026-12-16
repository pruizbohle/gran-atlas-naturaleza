# 01 · Informe de correcciones (BAL-01D.2)

Punto de partida: commit `61467868f774bf3900ae60194f42937f3c7e2c86`. Evidencia: diagnóstico de Codex `e0222d25c1b67e9ec7795bc203da26ffa88a8bdb` (BAL-01B.3 y BAL-01-GEO), más la auditoría de solo lectura del motor. [C] código o tablas · [A] aritmética · [E] evidencia de una semilla · [H] hipótesis · [P] propietario. No se modificó el motor.

## 1. Errores míos corregidos

| # | Afirmación de BAL-01D | Hecho verificado | Corrección |
|---|---|---|---|
| 1 | Total de especies «desconocido» (doc. 02, 18; H-B04) | **1.000 especies únicas en 125 regiones**; 63 en más de un continente; rareza Común 384, Poco común 274, Raro 268, Muy rara 74 [C] | Se usa 1.000; ver doc. 05 B.1 |
| 2 | 860 avistamientos por especie (doc. 11) | **500 acumulados** (10, 50, 100, 200 y 500), con evidencia extra en las etapas IV y V [C] | Doc. 05 |
| 3 | Redistribuir pistas de relictos y nodo `n_etno_sa` (doc. 16) | El motor ya implementa las tres pistas (hexágono, hábitat, turno) y Sudamérica no tiene relictos [C] | Retirado; doc. 09 |
| 4 | «Espera máxima acotada» por el contador antibloqueo (doc. 07, CH-10) | Un contador con tope no llega al 100 %; la simulación (100.000 mundos) deja el p99 casi igual [A] | Se retira el texto; doc. 06 §5 |
| 5 | Modalidades ×4 y ×12 (doc. 13) | Una expedición de 17 min ×12 dura 3 h 24 min y no cubre una noche [A] | Cinco modalidades con identidad propia; doc. 07 |
| 6 | Bajar la probabilidad de cráneo británico (CH-31) | No es necesario para incentivar otros yacimientos | Retirado; doc. 08 |
| 7 | 28 nodos reubicados atados a la acreditación | La acreditación se compra en el continente anterior; ata el acceso anticipado | Reemplazado por «primera visita»; doc. 03 |
| 8 | Acreditaciones rotuladas con el continente acreditado | Se compran en el continente anterior | Nueva columna `etapa_compra`; doc. 04 |
| 9 | Nodos nuevos que duplican mecánicas existentes | 19 «puertas» sobre niveles ya existentes; 11 son candidatos a retirar | Doc. 04 |
| 10 | Duraciones de expedición de 30–40 min | Reales: 90–1.000 s [C] | Corregido en el turno anterior |
| 11 | Los niveles de instalación no se mencionaban como palanca | Los 25 niveles abren antes de 53 de prestigio [C] | Doc. 03 §4, D-24 |
| 12 | Costes y curva fijados a la trayectoria simulada | Una semilla no es una distribución | Rangos y H-B20; doc. 11 |

## 2. Evidencia nueva incorporada (BAL-01B.3)

- Primera entrada efectiva a Asia ≈ día 19 (mapa en la sesión 63, visita en la 64); día 30: 176 especies, 27 monografías, 21 regiones, rango 4 [E: una semilla].
- La acreditación es independiente de la visita efectiva: con prestigio 5 se compraron acreditaciones y el jugador siguió en Europa [C].
- Existen otras fuentes de prestigio además de la monografía: hitos de récord (+2), conductas (+1), Atlas general (+1 por operación) [C].
- Control: 99,7 % de los avistamientos fueron automáticos y el 98 % del conocimiento acreditado fue de tiempo de ausencia: **99,7 % automático no significa juego activo** [C].
- Las expediciones y la Caravana se liquidan por reloj; las excavaciones y prospecciones conservan su reclamo; el límite de 8 h solo afecta a la producción pasiva [C].
- Distribuciones de salidas para diez fragmentos de Asia: Costa 926 / 1.500, Norte 142 / 227, Alpes 171 / 274 (mediana / p95) [E].

## 3. Afirmaciones superadas (histórico)

Los documentos de BAL-01D no se borran: cada uno recibe una nota «BAL-01D.2» al comienzo que enumera lo superado y remite a esta carpeta. Ver [02](02-matriz-cambios-respecto-bal01d.md).

## 4. Incertidumbres que se mantienen

- Resultados cuantitativos de largo plazo procedentes de una semilla.
- Producción de conocimiento bajo la curva distribuida (H-B19).
- Efectos de colección existentes sin enumerar (D-34).
- Alcance real de las rutas «survey» nuevas.
