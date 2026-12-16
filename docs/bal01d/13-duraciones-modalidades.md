# 13 · Duraciones y modalidades (BAL-01D-ECO · E4)

> **Nota BAL-01D.2.** Las modalidades ×4 y ×12 se sustituyen por cinco modalidades. Ver 07. Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Conceptual. Duraciones y modos actuales de `inventario-motor.json` [C]; el resto son hipótesis [H]. Decisiones del propietario [P]. **No se cambian duraciones ni costes.**

## 1. Lo que existe [C]

| Actividad | Duraciones | Modalidades |
|---|---|---|
| Expediciones (Astillero) | 90 s (costa) a 1.000 s (Antártida); Europa 90–520 s; reconocimientos 600–1.000 s | `normal` y `ampliada` (nivel 5, coste ×2, duración ×2, +1 tirada de botín) |
| Excavaciones | 180 s (Costa británica), 300 s (Alpes), 540–720 s en continentes | `normal`, `profunda` (nivel 3, ×2/×2, +2 fragmentos, +1 tirada de diente) y `especial` (nivel 5, ×1,5/×1,5, 1 huella garantizada) |
| Prospecciones | modos `indicios`, `regional`, `geologica` (nivel 2), `especializada` (nivel 4); `extraordinarios` inactivo (nivel 5, «MEC-08 o posterior») | por nivel de Campamento |
| Caravana/comercio | 4 h (£120), 8 h (£280), 12 h (£500), 24 h (£900) | una por ruta; prestigio 0/10/53/125 |
| Ausencia máxima computada | 8 h (28.800 s) | — |

Un hecho relevante [A]: **las actividades «normales» duran entre 1,5 y 17 minutos**, es decir, caben en una sesión de 8–12 min, y las modalidades largas multiplican la duración por 2. La Caravana ocupa de 4 a 24 h. Entre los 17 min y las 4 h no hay oferta [C], y es justo el hueco de una sesión intermedia o de una tarde.

## 2. Sesiones y ausencias de referencia

| Situación | Duración | Qué debería ofrecerse [H] |
|---|---|---|
| Sesión corta | 1–2 min | Recoger y relanzar lo mínimo |
| Sesión regular | 8–12 min | Actividades «normales» completas |
| Sesión intensiva | 30–60 min | Modalidades «ampliada», «profunda» |
| Ausencia corta | 1–3 h | Modalidad de media duración |
| Ausencia intermedia | 4–8 h | Caravana de 4–8 h, excavación larga |
| Ausencia larga (noche, trabajo) | 8–12 h | Caravana de 12 h, expedición de largo recorrido |

No se penaliza dormir ni trabajar: ninguna actividad larga rinde menos por hora que la corta; rinde distinto.

## 3. Principio: largo ≠ misma recompensa esperando más

Cada modalidad larga debe diferir en **cuatro ejes**: coste, cantidad, capacidad y tipo de recompensa. Ejemplo de descripción por modalidad:

| Modalidad | Duración [H] | Coste | Cantidad | Capacidad | Recompensa distinta |
|---|---|---|---|---|---|
| Corta (normal) | actual | actual | actual | 1 ranura | Material básico |
| Intermedia | ×4 | ×3 | ×4 (rendimiento ×1,33) | 1 ranura | Una tirada de material poco frecuente |
| Larga (nocturna) | ×12 | ×8 | ×12 (rendimiento ×1,5) | 1 ranura, ocupa durante la ausencia | Una tirada de material de la etapa **siguiente** y notas de campo |

Las proporciones son **puntos de partida para BAL-01E**, no cifras recomendadas con evidencia. La idea común: cuanto más larga, más rendimiento por hora, pero solo si el jugador no puede aprovechar esas horas de otro modo.

## 4. Propuesta por actividad

### Astillero (expediciones)
- Hoy: `normal` y `ampliada` (×2).
- Propuesta: `intermedia` (×4, nivel 3 del Astillero) y `largo recorrido` (×12, `n_exp_oc`, Oceanía) con una tirada del mapa dirigido (doc. 07) y más notas de campo. Se añade como modalidad, no como nueva expedición.

### Caravana
- Hoy: 4 rutas, una por prestigio.
- Propuesta: las 4 h y 8 h se conservan como comercio básico; la Caravana avanzada (Asia) añade «lotes ×5» y trueque. La ruta de 24 h queda como «travesía» para ausencias largas. [P]

### Excavaciones
- Hoy: `profunda` (×2) y `especial`.
- Propuesta: `intermedia` en Norteamérica (×4, +4 fragmentos, +2 tiradas de diente), y excavación **acumulable** para ausencias largas: cada hora de ausencia añade progreso a un medidor del yacimiento (doc. 14), no un resultado único.

### Prospecciones
- Hoy: cuatro modos activos y `extraordinarios` inactivo.
- Propuesta: no activar `extraordinarios` sin aprobación; reservarlo para Sudamérica en adelante. [P]

## 5. Ocho horas frente a 10–12

El enunciado pide evaluar, no aprobar. Elementos para decidir:

| Aspecto | 8 h (actual) | 10–12 h |
|---|---|---|
| Cubre una noche de 7–9 h | Sí, sin margen | Sí, con margen |
| Cubre una jornada laboral de 8–10 h | Justo | Sí |
| Efecto sobre el avistamiento total | Referencia | +25 % a +50 % de horas computadas [A] |
| Riesgo | — | Más avistamientos sin interacción; interacción con el cupo horario por especie, que limita el efecto [C] |
| Dependencias | — | Cupo por especie (doc. 09) |

Con el cupo de 100 por especie y hora [C] y 5 s de intervalo, el techo del cupo ya se alcanza con pocas especies, de modo que **la extensión del offline tendría efecto marginal en el avistamiento total** y mayor efecto en actividades cronometradas **[H]**. Hipótesis para Codex: H-B13 (efecto marginal) y H-B14 (efecto sobre la ocupación de ranuras). [P] No hay recomendación de cambio.

## 6. Indicadores

Horas de ranura ocupadas / horas de ranura disponibles; proporción de ausencias sin actividad lanzada; proporción de sesiones con al menos una modalidad intermedia; rendimiento por hora de cada modalidad.

## 7. Riesgos

- Una modalidad larga mal calibrada se convierte en la única que conviene usar.
- Las modalidades nuevas aumentan la superficie de interfaz: el enunciado prohíbe modificar la interfaz, así que su uso en BAL-01E se limita a configuraciones del motor.
- Reversibilidad alta: se desactiva una modalidad sin migrar partidas.
