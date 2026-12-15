# 20 · Configuraciones conceptuales para BAL-01E

Diez paquetes y un orden de experimentación que aísla el efecto de cada uno. **Ninguna configuración se ejecuta ni se implementa en esta fase.** Para cada cambio: valor actual, valor propuesto, tres alternativas, justificación, efecto esperado, dependencias, indicador, riesgo, prioridad, reversibilidad y estado de la evidencia.

## Orden de experimentación

| Paso | Contenido | Qué se mide | Depende de |
|---|---|---|---|
| E0 | Calibración del simulador | Política que use Cuaderno; recuento de tiradas de mapa por modalidad; verificar si Compilar Atlas es repetible; total de especies. Sin cambios de balance. | — |
| E1 | Cuaderno y Sociedad (PK-04) | Se cambia solo coste y requisitos del Cuaderno y rangos. El cuello de botella observado es £. | E0 |
| E2 | Automatización (PK-05) | Se aísla el efecto de la curva sobre avistamientos e identificación. | E0 |
| E3 | Cartografía (PK-02) | Variación de tasas dirigidas y protección; con árbol actual. | E0 |
| E4 | Investigaciones (PK-03) + progresión geográfica (PK-01) | Deben ir juntas: el catálogo es el mecanismo de desbloqueo. | E1,E2,E3 |
| E5 | Economía (PK-06) | Con E4 aplicada, comparar las variantes de costes. | E4 |
| E6 | Actividades cronometradas (PK-07) | Con ranuras ya distribuidas. | E4 |
| E7 | Paleontología (PK-08) | Independiente; puede ir en paralelo con E6. | E4 |
| E8 | Equipamiento (PK-09) | Depende de las etapas de E4. | E4 |
| E9 | Coleccionismo y extraordinarios (PK-10) | Independiente; puede ir en paralelo. | E4 |
| E10 | Integración y curva global | Todos los paquetes aprobados; 30 semillas por perfil y horizonte de 90 días. | E1–E9 |

Reglas de diseño del experimento:

1. Cada paso compara contra la línea base actual con **las mismas semillas**; los cambios de un paquete no se mezclan con los de otro hasta E10.
2. Mínimo recomendado: **30 semillas por perfil y configuración** (casual, regular, intensivo); una sola semilla no se utiliza para conclusiones estadísticas.
3. Horizonte mínimo: 30 días para E1 a E3 y 90–180 días para E4 en adelante.
4. Cada configuración fija el cambio (`CH-xx`), la variante (conservadora / intermedia / ambiciosa) y el perfil.
5. Nombre sugerido: `BAL01E-<paso>-<CH>-<variante>-<perfil>`.

## PK-01 · Progresión geográfica

### CH-01 · Actividades básicas en Británicas

| Campo | Contenido |
|---|---|
| Valor actual | Astillero, expediciones, excavación y comercio figuran como «Europa» en la matriz de Codex |
| Valor propuesto | Versión básica desde Británicas con el Astillero (`astillero`, £150) |
| Alternativa conservadora | Se mantiene todo en Europa y solo se reordena la oferta |
| Alternativa intermedia | Versión básica en Británicas (propuesta) |
| Alternativa ambiciosa | Además Museo básico en Británicas |
| Justificación | Mantener fuentes tempranas de materiales y suministros sin saturar el inicio |
| Efecto esperado | Misma accesibilidad, relato más claro de lo que es básico |
| Dependencias | Ninguna |
| Indicador | Acciones disponibles en la primera sesión; tiempo hasta el Astillero |
| Riesgo | Bajo: ya existe en el motor |
| Prioridad | Alta |
| Reversibilidad | Alta |
| Estado de la evidencia | [C] matriz; [H] efecto |

### CH-02 · Caravana avanzada en Asia

| Campo | Contenido |
|---|---|
| Valor actual | Cuatro rutas por prestigio 0/10/53/125 desde Europa |
| Valor propuesto | Comercio básico (4 h y 8 h) permanece; Caravana avanzada (lotes ×5, trueque) en Asia con `n_caravana_1/2` |
| Alternativa conservadora | Solo lotes ×5 en Asia |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además rutas regionales propias de Asia |
| Justificación | Asia aporta una función nueva sin retirar el comercio necesario para fabricar |
| Efecto esperado | Novedad en Asia sin bloquear recetas |
| Dependencias | CH-13 |
| Indicador | Uso de la Caravana por continente |
| Riesgo | Medio: puede retrasar materiales de Taller |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-03 · Prospecciones en África

| Campo | Contenido |
|---|---|
| Valor actual | Prospecciones disponibles en Europa (1 ranura) |
| Valor propuesto | Prospecciones completas desde África (`n_prosp_1/2`); `indicios` se mantiene antes |
| Alternativa conservadora | Solo la prospección geológica pasa a África |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además `especializada` pasa a Sudamérica |
| Justificación | La prospección geológica ya se asocia a siete colecciones (Codex), coherente con África |
| Efecto esperado | Novedad africana y compuerta natural de relictos |
| Dependencias | CH-13 |
| Indicador | Fracción de relictos hallados por continente |
| Riesgo | Medio: relictos europeos dejan de buscarse hasta África |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-04 · Excavaciones coordinadas y montajes mayores en Norteamérica

| Campo | Contenido |
|---|---|
| Valor actual | Excavaciones y reconstrucciones desde Europa |
| Valor propuesto | Excavación introductoria en Británicas; coordinadas y montajes mayores en Norteamérica (`n_montaje_na`) |
| Alternativa conservadora | Solo montajes nivel C-D en Norteamérica |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además excavación especial en Asia |
| Justificación | Evita completar 30 montajes en Europa |
| Efecto esperado | Paleontología como tema norteamericano |
| Dependencias | CH-33 |
| Indicador | Montajes completados por semana |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-05 · Coleccionismo, equipo polar y oceanografía por continente

| Campo | Contenido |
|---|---|
| Valor actual | Sin etapa propia |
| Valor propuesto | Sudamérica: coleccionismo (`n_colec_1`); Polos: equipo (`n_polo_equip`); Océanos: oceanografía (`n_ocean_1`) |
| Alternativa conservadora | Solo oceanografía |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además modalidades de Museo por continente |
| Justificación | Cada continente aporta una especialización |
| Efecto esperado | Identidad continental |
| Dependencias | CH-13 |
| Indicador | Número de decisiones nuevas por etapa |
| Riesgo | Bajo |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-06 · Capacidades por etapa

| Campo | Contenido |
|---|---|
| Valor actual | 2 expediciones, 1 excavación, 1 prospección, Museo 3 [C] |
| Valor propuesto | +1 expedición en Asia, Norteamérica y Oceanía; +1 excavación en NA y SA; +1 prospección en África y SA; Museo +2/+3/+4 |
| Alternativa conservadora | Solo +1 expedición en Norteamérica |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Todas, y capacidad también por rango |
| Justificación | Hacer que cada continente amplíe la capacidad en vez de una mejora única |
| Efecto esperado | Menos saturación inicial |
| Dependencias | CH-13 |
| Indicador | Horas de ranura ocupadas/disponibles |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H][P] |

## PK-02 · Cartografía

### CH-07 · Fuente dirigida del mapa siguiente

| Campo | Contenido |
|---|---|
| Valor actual | Mapas de Asia y África por tirada de botín (1,04–6,82 %), compartida con otros materiales; Sudamérica en adelante: 50 % independiente [C] |
| Valor propuesto | Tirada independiente por expedición del mapa de la etapa siguiente: 35 % (+10 puntos con `n_cart_*`) |
| Alternativa conservadora | 25 %; +5 puntos |
| Alternativa intermedia | 35 %; +10 puntos |
| Alternativa ambiciosa | 50 %; +15 puntos |
| Justificación | El siguiente mapa debe ser mucho más accesible que los posteriores |
| Efecto esperado | Asia en ≈ 3 días (regular) en vez de bloqueo posible |
| Dependencias | CH-13 |
| Indicador | Días hasta el mapa; expediciones por mapa |
| Riesgo | Medio: puede acelerar demasiado |
| Prioridad | Alta |
| Reversibilidad | Alta |
| Estado de la evidencia | [C] canal; [H] valores; [S] |

### CH-08 · Cuadrante transatlántico ligado a África

| Campo | Contenido |
|---|---|
| Valor actual | Receta sin compuerta africana [C] |
| Valor propuesto | Fabricación permitida con `n_nav_af` (África); ingredientes adelantables |
| Alternativa conservadora | Solo fabricación |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además uso (`nuevo_mundo_1`) ligado al mapa de África |
| Justificación | Corrige la observación del propietario |
| Efecto esperado | El Cuadrante llega después de África |
| Dependencias | CH-13 |
| Indicador | Días entre Cuadrante y entrada a África |
| Riesgo | Bajo (derecho adquirido para partidas existentes) |
| Prioridad | Alta |
| Reversibilidad | Alta |
| Estado de la evidencia | [C] |

### CH-09 · Hallazgo extraordinario de mapa avanzado

| Campo | Contenido |
|---|---|
| Valor actual | Partes avanzadas pueden salir en la misma tirada de botín |
| Valor propuesto | Tirada propia por expedición, mapa de 2 etapas por delante: 0,5 % |
| Alternativa conservadora | 0,2 % |
| Alternativa intermedia | 0,5 % |
| Alternativa ambiciosa | 1 % |
| Justificación | Fragmentos avanzados como hallazgo extraordinario |
| Efecto esperado | Baja la competencia entre mapas |
| Dependencias | CH-07 |
| Indicador | Fragmentos avanzados por 100 expediciones |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-10 · Protección contra bloqueo cartográfico

| Campo | Contenido |
|---|---|
| Valor actual | Ninguna |
| Valor propuesto | Tras 25 expediciones sin fragmento dirigido, +2 puntos por expedición hasta +20 |
| Alternativa conservadora | Umbral 40, tope +10 |
| Alternativa intermedia | Umbral 25, tope +20 |
| Alternativa ambiciosa | Umbral 15, tope +30 |
| Justificación | Cota superior de espera sin garantizar mapa |
| Efecto esperado | Espera máxima acotada |
| Dependencias | CH-07 |
| Indicador | Percentil 95 de expediciones por mapa |
| Riesgo | Bajo |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H][P] |

### CH-11 · Partes necesarias por mapa

| Campo | Contenido |
|---|---|
| Valor actual | Asia 10, África 10, NA 8, SA 10, OC 10, Polos 8 [C] |
| Valor propuesto | 8 en todos (intermedio) |
| Alternativa conservadora | Sin cambio |
| Alternativa intermedia | 8 |
| Alternativa ambiciosa | 6 |
| Justificación | Reducir bloqueos sin eliminar el esfuerzo |
| Efecto esperado | Menos expediciones por mapa |
| Dependencias | CH-07 |
| Indicador | Expediciones por mapa |
| Riesgo | Medio (cambia requisito) |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H][P] |

### CH-12 · Intercambio y duplicados de fragmentos

| Campo | Contenido |
|---|---|
| Valor actual | Sin intercambio |
| Valor propuesto | 2 fragmentos del mapa actual por 1 del siguiente en la Caravana, con tope diario; duplicados a Museo |
| Alternativa conservadora | Solo conversión a Museo |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Intercambio sin tope diario |
| Justificación | Segundo camino en caso de mala suerte |
| Efecto esperado | Menos frustración |
| Dependencias | CH-02 |
| Indicador | Uso del intercambio |
| Riesgo | Medio: puede esquivar la fuente dirigida |
| Prioridad | Baja |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

## PK-03 · Investigaciones

### CH-13 · Catálogo de investigaciones

| Campo | Contenido |
|---|---|
| Valor actual | 57 nodos; 47 sin acreditación posterior [C] |
| Valor propuesto | 104 nodos (29 conservados, 27 reubicados, 1 dividido, 47 nuevos) |
| Alternativa conservadora | 57 reorganizados |
| Alternativa intermedia | ~104 |
| Alternativa ambiciosa | ~150 |
| Justificación | Más nodos con menor impacto individual; Europa ≈ 26 % del árbol |
| Efecto esperado | Menos potencia europea y más decisiones |
| Dependencias | Ninguna |
| Indicador | Proporción del árbol alcanzable en Europa |
| Riesgo | Medio |
| Prioridad | Alta |
| Reversibilidad | Media |
| Estado de la evidencia | [C] estructura; [H] |

### CH-14 · Distribución por continente

| Campo | Contenido |
|---|---|
| Valor actual | Casi todo en Europa y Británicas |
| Valor propuesto | Europa 26 %; resto repartido (BR 8, EU 19, AS 15, AF 16, NA 12, SA 11, OC 7, PO 4, MA 6, PR 3, AB 3) |
| Alternativa conservadora | Europa ≈ 40 % |
| Alternativa intermedia | Europa ≈ 26 % |
| Alternativa ambiciosa | Europa ≈ 20 % |
| Justificación | Observación del propietario |
| Efecto esperado | Europa deja de cerrar el árbol |
| Dependencias | CH-13 |
| Indicador | Investigaciones completadas antes de Asia |
| Riesgo | Medio |
| Prioridad | Alta |
| Reversibilidad | Media |
| Estado de la evidencia | [H] |

### CH-15 · Coste del catálogo

| Campo | Contenido |
|---|---|
| Valor actual | £53.455 y 42.845 K |
| Valor propuesto | £183.075 y 149.425 K |
| Alternativa conservadora | Todo ×0,6 |
| Alternativa intermedia | Todo ×0,75 o ×1 |
| Alternativa ambiciosa | Todo ×1,2 |
| Justificación | Mantener una proporción razonable frente a los sumideros |
| Efecto esperado | Absorbe parte del exceso de conocimiento |
| Dependencias | CH-13 |
| Indicador | Gasto en investigación sobre gasto total |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [A]; [S] |

## PK-04 · Cuaderno y Sociedad

### CH-16 · Primeras monografías baratas

| Campo | Contenido |
|---|---|
| Valor actual | Todas £1.660 / K16.600 [C] |
| Valor propuesto | Las 3 primeras al 25 % |
| Alternativa conservadora | 3 primeras al 50 % |
| Alternativa intermedia | 3 primeras al 25 % |
| Alternativa ambiciosa | 5 primeras al 25 % |
| Justificación | Evitar coste excesivo del primer ascenso (£8.300) |
| Efecto esperado | Rango 2 ≈ £2.905 en vez de £8.300 (intermedia) |
| Dependencias | Ninguna |
| Indicador | Días hasta rango 2 |
| Riesgo | Bajo |
| Prioridad | Alta |
| Reversibilidad | Alta |
| Estado de la evidencia | [A]; [S] |

### CH-17 · Coste por continente de origen

| Campo | Contenido |
|---|---|
| Valor actual | Uniforme |
| Valor propuesto | Europa ×0,5; Asia ×0,7; África ×0,85; NA ×1; SA ×1,1; OC ×1,2; PO y MA ×1,5 |
| Alternativa conservadora | Rango 0,75–1,2 |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Rango 0,35–1,7 |
| Justificación | Mismo coste total y curva más suave |
| Efecto esperado | Monografías tempranas más accesibles |
| Dependencias | Ninguna |
| Indicador | Monografías por mes |
| Riesgo | Medio: la especie puede aparecer en varios continentes |
| Prioridad | Media |
| Reversibilidad | Media |
| Estado de la evidencia | [A]; [S]; [P] |

### CH-18 · Desplazar libras a conocimiento en etapas 4–5 (Europa y Asia)

| Campo | Contenido |
|---|---|
| Valor actual | Etapa 4: £500/K5.000; etapa 5: £1.000/K10.000 |
| Valor propuesto | Etapa 4: £350/K7.000; etapa 5: £700/K14.000 |
| Alternativa conservadora | Sin cambio |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | £250/K8.000 y £500/K16.000 |
| Justificación | El juego es rico en conocimiento y pobre en libras |
| Efecto esperado | −27 % en libras por monografía |
| Dependencias | CH-17 |
| Indicador | Libras en Cuaderno/libras totales |
| Riesgo | Medio (cambia costes efectivos) |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [E][A]; [P] |

### CH-19 · Prestigio del rango 2

| Campo | Contenido |
|---|---|
| Valor actual | 5 |
| Valor propuesto | 4 (intermedio) |
| Alternativa conservadora | 5 |
| Alternativa intermedia | 4 |
| Alternativa ambiciosa | 3 |
| Justificación | Facilitar el primer ascenso |
| Efecto esperado | Rango 2 antes |
| Dependencias | CH-16 |
| Indicador | Días hasta rango 2 |
| Riesgo | Bajo |
| Prioridad | Baja |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-20 · Nuevas fuentes de prestigio

| Campo | Contenido |
|---|---|
| Valor actual | Monografía, Atlas, registros [C] |
| Valor propuesto | Relicto +2, legendario +1, montaje +1, colección +1, mapa +2 |
| Alternativa conservadora | Solo montajes y colecciones |
| Alternativa intermedia | Propuesta (sin legendarios) |
| Alternativa ambiciosa | Todas |
| Justificación | No depender solo de monografías; sin ellas 300+50 = 350 < 500 |
| Efecto esperado | Prestigio más variado |
| Dependencias | CH-13 |
| Indicador | Prestigio por fuente |
| Riesgo | Medio: cambia el motor |
| Prioridad | Alta |
| Reversibilidad | Media |
| Estado de la evidencia | [H][P] |

### CH-21 · Rangos 13–20

| Campo | Contenido |
|---|---|
| Valor actual | Casi sin beneficios salvo rango 14 |
| Valor propuesto | Un beneficio por rango; 18 y 19 prestigio 475/490; sin investigaciones en el 20 |
| Alternativa conservadora | Solo reescalar investigaciones |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además requisitos de relictos/montajes |
| Justificación | Dar sentido a la parte alta del camino |
| Efecto esperado | Rangos con contenido |
| Dependencias | CH-20 |
| Indicador | Tiempo entre rangos 13–20 |
| Riesgo | Medio: requisitos pueden no existir |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [C][H] |

### CH-22 · Reescalado de investigaciones en rangos 3, 7, 10, 13, 17

| Campo | Contenido |
|---|---|
| Valor actual | 3, 12, 20, 28, 36 [C] |
| Valor propuesto | 5, 22, 36, 51, 66 |
| Alternativa conservadora | Sin reescalar |
| Alternativa intermedia | ×1,82 |
| Alternativa ambiciosa | ×1,5 |
| Justificación | El catálogo pasa de 57 a 104 |
| Efecto esperado | Mantiene la proporción |
| Dependencias | CH-13 |
| Indicador | Atascos por requisito |
| Riesgo | Bajo |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [A] |

## PK-05 · Automatización

### CH-23 · Tope de ayudantes por continente

| Campo | Contenido |
|---|---|
| Valor actual | 0–10 en Europa [C] |
| Valor propuesto | 2 / 4 / 6 / 8 / 10 (BR / EU / AS / AF / NA) |
| Alternativa conservadora | 2/6/8/10/10 |
| Alternativa intermedia | 2/4/6/8/10 |
| Alternativa ambiciosa | 2/4/5/6/8/10 |
| Justificación | Europa no debe agotar la potencia |
| Efecto esperado | Índice de automatización europeo ≈ 17–22 % |
| Dependencias | CH-13 |
| Indicador | Índice por continente |
| Riesgo | Medio |
| Prioridad | Alta |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-24 · Cupo automático por especie y hora

| Campo | Contenido |
|---|---|
| Valor actual | 100 [C] |
| Valor propuesto | 40 (EU) / 60 (AS) / 80 (AF) / 100 (NA) |
| Alternativa conservadora | 60/80/100 |
| Alternativa intermedia | 40/60/80/100 |
| Alternativa ambiciosa | 30/50/70/100 |
| Justificación | Evitar que la automatización sature pocas especies al inicio |
| Efecto esperado | Reparte el avistamiento |
| Dependencias | CH-23 |
| Indicador | Avistamientos por especie |
| Riesgo | Alto: puede percibirse como recorte |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H][P] |

### CH-25 · Escalera de intervalos

| Campo | Contenido |
|---|---|
| Valor actual | 5→3→2→1→0,5 s, todo en Europa [C] |
| Valor propuesto | 3 / 2,5 / 1,5 / 1 / 0,75 / 0,5 s (BR…SA) |
| Alternativa conservadora | 3/2/1/0,5 (reubicado) |
| Alternativa intermedia | 3/2,5/1,5/1/0,75/0,5 |
| Alternativa ambiciosa | Igual con más ayudantes |
| Justificación | Distribuir la automatización |
| Efecto esperado | Índice al final de África 48 % en vez de 95 % |
| Dependencias | CH-13 |
| Indicador | Índice por semana |
| Riesgo | Medio |
| Prioridad | Alta |
| Reversibilidad | Media |
| Estado de la evidencia | [A]; [S] |

## PK-06 · Economía

### CH-26 · Fuentes y sumideros de libras por continente

| Campo | Contenido |
|---|---|
| Valor actual | Subvenciones, expediciones, comercio |
| Valor propuesto | Una fuente y un sumidero específicos por continente |
| Alternativa conservadora | Solo sumideros |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además subvenciones por continente |
| Justificación | Cada continente añade libras y gasto propios |
| Efecto esperado | Libras no saturadas |
| Dependencias | CH-13 |
| Indicador | Libras/hora por fuente |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Media |
| Estado de la evidencia | [H] |

### CH-27 · Reducir un 25 % el coste del catálogo

| Campo | Contenido |
|---|---|
| Valor actual | £183.075 (catálogo propuesto) |
| Valor propuesto | £137.300 |
| Alternativa conservadora | £137.300 |
| Alternativa intermedia | £183.075 |
| Alternativa ambiciosa | £220.000 |
| Justificación | Contener el sumidero nuevo |
| Efecto esperado | Menos presión sobre £ |
| Dependencias | CH-15 |
| Indicador | Gasto en investigación |
| Riesgo | Bajo |
| Prioridad | Baja |
| Reversibilidad | Alta |
| Estado de la evidencia | [A] |

## PK-07 · Actividades cronometradas

### CH-28 · Modalidad intermedia (×4)

| Campo | Contenido |
|---|---|
| Valor actual | Normal y ampliada/profunda (×2) [C] |
| Valor propuesto | Modalidad ×4 para expediciones y excavaciones |
| Alternativa conservadora | Solo expediciones |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además prospecciones |
| Justificación | Hueco entre 17 min y 4 h |
| Efecto esperado | Sesiones de 30–60 min con oferta |
| Dependencias | CH-06 |
| Indicador | Uso por modalidad |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-29 · Largo recorrido nocturno (×12)

| Campo | Contenido |
|---|---|
| Valor actual | No existe |
| Valor propuesto | Expedición de largo recorrido en Oceanía (`n_exp_oc`) |
| Alternativa conservadora | Solo con equipo avanzado |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Disponible desde Asia |
| Justificación | Ausencias largas con recompensa distinta, no solo más espera |
| Efecto esperado | Ausencias útiles |
| Dependencias | CH-28 |
| Indicador | Ocupación de ranura en ausencias |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-30 · Ausencia máxima computada

| Campo | Contenido |
|---|---|
| Valor actual | 8 h [C] |
| Valor propuesto | Sin cambio; evaluar 10–12 h |
| Alternativa conservadora | 8 h |
| Alternativa intermedia | 8 h |
| Alternativa ambiciosa | 10–12 h (solo evaluación) |
| Justificación | El enunciado pide evaluar, no aprobar |
| Efecto esperado | Efecto marginal esperado en avistamiento |
| Dependencias | Ninguna |
| Indicador | Ocupación de ranuras y avistamiento |
| Riesgo | Medio |
| Prioridad | Baja |
| Reversibilidad | Alta |
| Estado de la evidencia | [H][P] |

## PK-08 · Paleontología

### CH-31 · Probabilidad de cráneo en yacimientos europeos

| Campo | Contenido |
|---|---|
| Valor actual | Británicas 0,4 %, Alpes 0,9 % [C] |
| Valor propuesto | Británicas 0,2 %, Alpes 0,6 % |
| Alternativa conservadora | 0,3 % y 0,9 % |
| Alternativa intermedia | 0,2 % y 0,6 % |
| Alternativa ambiciosa | 0,1 % y 0,5 % |
| Justificación | Los yacimientos europeos dominan en coste por cráneo |
| Efecto esperado | Cráneo en Británicas pasa de £13.750 a £27.500 |
| Dependencias | CH-32 |
| Indicador | Excavaciones por montaje |
| Riesgo | Alto sin protección |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [C][A]; [P] |

### CH-32 · Medidor acumulable de yacimiento

| Campo | Contenido |
|---|---|
| Valor actual | Sin protección |
| Valor propuesto | Progreso por excavación; cráneo garantizado a 150 puntos |
| Alternativa conservadora | Umbral 250 |
| Alternativa intermedia | Umbral 150 |
| Alternativa ambiciosa | Umbral 100 |
| Justificación | Evitar que la compleción dependa de miles de excavaciones |
| Efecto esperado | Percentil 95 acotado |
| Dependencias | CH-31 |
| Indicador | Percentil 95 de excavaciones |
| Riesgo | Medio: requiere motor |
| Prioridad | Alta |
| Reversibilidad | Media |
| Estado de la evidencia | [A]; [P] |

### CH-33 · Especialidades por yacimiento

| Campo | Contenido |
|---|---|
| Valor actual | Mismos cinco materiales con probabilidades distintas [C] |
| Valor propuesto | Reparto de pesos por especialidad (garras, huellas, cráneos) |
| Alternativa conservadora | Solo cráneo |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además desbloqueos por montaje |
| Justificación | Utilidad propia para cada yacimiento |
| Efecto esperado | Los 10 yacimientos tienen uso |
| Dependencias | CH-31 |
| Indicador | Reparto de excavaciones por yacimiento |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

## PK-09 · Equipamiento

### CH-34 · Efectos de las cuatro prendas de Torso

| Campo | Contenido |
|---|---|
| Valor actual | Sin efecto [C] |
| Valor propuesto | Chaleco +8 % unidades; Chaqueta −8 % duración; Abrigo impermeable +10 % en ≥ 4 h; Abrigo avanzado −10 % coste y +1 tirada |
| Alternativa conservadora | Mitad de magnitud |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Magnitudes ×1,25 |
| Justificación | Identidad funcional sin prenda dominante |
| Efecto esperado | Elección real en Torso |
| Dependencias | Ninguna |
| Indicador | Reparto de uso por prenda |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-35 · Recetas y etapas de las prendas

| Campo | Contenido |
|---|---|
| Valor actual | Sin receta ni fuente [C] |
| Valor propuesto | Una receta con materiales existentes por prenda; EU / AS / SA / OC |
| Alternativa conservadora | Todas en Europa y Asia |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Distribuidas en más etapas |
| Justificación | Obtención coherente con la fase |
| Efecto esperado | Prendas por etapa |
| Dependencias | CH-34 |
| Indicador | Fecha de obtención |
| Riesgo | Bajo |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

## PK-10 · Coleccionismo y hallazgos extraordinarios

### CH-36 · Protección de relictos

| Campo | Contenido |
|---|---|
| Valor actual | Sin verificar |
| Valor propuesto | Contador por relicto, +pequeño por fallo, tope ×3 |
| Alternativa conservadora | Solo relictos |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Además legendarios [P] |
| Justificación | Acortar la cola larga sin garantizar |
| Efecto esperado | Percentil 95 menor |
| Dependencias | Ninguna |
| Indicador | Percentil 95 de intentos |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H][P] |

### CH-37 · Tres niveles de información de relictos

| Campo | Contenido |
|---|---|
| Valor actual | Una sola información |
| Valor propuesto | Hexágono, bioma y horario por nivel de prospección |
| Alternativa conservadora | Solo dos niveles |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Con bonificación mayor |
| Justificación | Pistas que favorecen sin sustituir |
| Efecto esperado | Búsqueda dirigida |
| Dependencias | CH-03 |
| Indicador | Relictos por hora de búsqueda |
| Riesgo | Medio |
| Prioridad | Media |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-38 · Duplicados de coleccionables

| Campo | Contenido |
|---|---|
| Valor actual | No verificado |
| Valor propuesto | Conversión en libras o materiales; intercambio en Caravana |
| Alternativa conservadora | Solo conversión |
| Alternativa intermedia | Propuesta |
| Alternativa ambiciosa | Con tope diario |
| Justificación | Evitar pérdida de valor |
| Efecto esperado | Menos frustración |
| Dependencias | CH-02 |
| Indicador | Duplicados convertidos |
| Riesgo | Bajo |
| Prioridad | Baja |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

### CH-39 · Bonificación por colección completa

| Campo | Contenido |
|---|---|
| Valor actual | No verificada |
| Valor propuesto | +1 % de ingresos del Museo por colección |
| Alternativa conservadora | 0,5 % |
| Alternativa intermedia | 1 % |
| Alternativa ambiciosa | 2 % |
| Justificación | Metas a largo plazo |
| Efecto esperado | Metas continuas |
| Dependencias | CH-38 |
| Indicador | Ingresos del Museo |
| Riesgo | Bajo |
| Prioridad | Baja |
| Reversibilidad | Alta |
| Estado de la evidencia | [H] |

