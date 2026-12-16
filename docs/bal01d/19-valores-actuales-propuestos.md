# 19 · Matriz de valores actuales y propuestos

> **Nota BAL-01D.2.** CH-10, CH-17, CH-28, CH-29, CH-31 y CH-36 están afectados; ver la matriz 02 de BAL-01D.2. Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Cada fila es un cambio individual (`CH-xx`) que el propietario puede aprobar, rechazar o modificar. Valores actuales: [C] código o tablas de Codex. Propuestos: hipótesis [H] para BAL-01E. «Evidencia»: [C] confirmado, [A] aritmética, [E] simulación preliminar, [H] hipótesis, [S] pendiente de simulación, [P] decisión del propietario. **Nada se implementa.**

| Id | Paquete | Parámetro | Valor actual | Valor propuesto | Evidencia | Reversibilidad |
|---|---|---|---|---|---|---|
| CH-01 | PK-01 | Actividades básicas en Británicas | Astillero, expediciones, excavación y comercio figuran como «Europa» en la matriz de Codex | Versión básica desde Británicas con el Astillero (`astillero`, £150) | [C] matriz; [H] efecto | Alta |
| CH-02 | PK-01 | Caravana avanzada en Asia | Cuatro rutas por prestigio 0/10/53/125 desde Europa | Comercio básico (4 h y 8 h) permanece; Caravana avanzada (lotes ×5, trueque) en Asia con `n_caravana_1/2` | [H] | Alta |
| CH-03 | PK-01 | Prospecciones en África | Prospecciones disponibles en Europa (1 ranura) | Prospecciones completas desde África (`n_prosp_1/2`); `indicios` se mantiene antes | [H] | Alta |
| CH-04 | PK-01 | Excavaciones coordinadas y montajes mayores en Norteamérica | Excavaciones y reconstrucciones desde Europa | Excavación introductoria en Británicas; coordinadas y montajes mayores en Norteamérica (`n_montaje_na`) | [H] | Alta |
| CH-05 | PK-01 | Coleccionismo, equipo polar y oceanografía por continente | Sin etapa propia | Sudamérica: coleccionismo (`n_colec_1`); Polos: equipo (`n_polo_equip`); Océanos: oceanografía (`n_ocean_1`) | [H] | Alta |
| CH-06 | PK-01 | Capacidades por etapa | 2 expediciones, 1 excavación, 1 prospección, Museo 3 [C] | +1 expedición en Asia, Norteamérica y Oceanía; +1 excavación en NA y SA; +1 prospección en África y SA; Museo +2/+3/+4 | [H][P] | Alta |
| CH-07 | PK-02 | Fuente dirigida del mapa siguiente | Mapas de Asia y África por tirada de botín (1,04–6,82 %), compartida con otros materiales; Sudamérica en adelante: 50 % independiente [C] | Tirada independiente por expedición del mapa de la etapa siguiente: 35 % (+10 puntos con `n_cart_*`) | [C] canal; [H] valores; [S] | Alta |
| CH-08 | PK-02 | Cuadrante transatlántico ligado a África | Receta sin compuerta africana [C] | Fabricación permitida con `n_nav_af` (África); ingredientes adelantables | [C] | Alta |
| CH-09 | PK-02 | Hallazgo extraordinario de mapa avanzado | Partes avanzadas pueden salir en la misma tirada de botín | Tirada propia por expedición, mapa de 2 etapas por delante: 0,5 % | [H] | Alta |
| CH-10 | PK-02 | Protección contra bloqueo cartográfico | Ninguna | Tras 25 expediciones sin fragmento dirigido, +2 puntos por expedición hasta +20 | [H][P] | Alta |
| CH-11 | PK-02 | Partes necesarias por mapa | Asia 10, África 10, NA 8, SA 10, OC 10, Polos 8 [C] | 8 en todos (intermedio) | [H][P] | Alta |
| CH-12 | PK-02 | Intercambio y duplicados de fragmentos | Sin intercambio | 2 fragmentos del mapa actual por 1 del siguiente en la Caravana, con tope diario; duplicados a Museo | [H] | Alta |
| CH-13 | PK-03 | Catálogo de investigaciones | 57 nodos; 47 sin acreditación posterior [C] | 104 nodos (29 conservados, 27 reubicados, 1 dividido, 47 nuevos) | [C] estructura; [H] | Media |
| CH-14 | PK-03 | Distribución por continente | Casi todo en Europa y Británicas | Europa 26 %; resto repartido (BR 8, EU 19, AS 15, AF 16, NA 12, SA 11, OC 7, PO 4, MA 6, PR 3, AB 3) | [H] | Media |
| CH-15 | PK-03 | Coste del catálogo | £53.455 y 42.845 K | £183.075 y 149.425 K | [A]; [S] | Alta |
| CH-16 | PK-04 | Primeras monografías baratas | Todas £1.660 / K16.600 [C] | Las 3 primeras al 25 % | [A]; [S] | Alta |
| CH-17 | PK-04 | Coste por continente de origen | Uniforme | Europa ×0,5; Asia ×0,7; África ×0,85; NA ×1; SA ×1,1; OC ×1,2; PO y MA ×1,5 | [A]; [S]; [P] | Media |
| CH-18 | PK-04 | Desplazar libras a conocimiento en etapas 4–5 (Europa y Asia) | Etapa 4: £500/K5.000; etapa 5: £1.000/K10.000 | Etapa 4: £350/K7.000; etapa 5: £700/K14.000 | [E][A]; [P] | Alta |
| CH-19 | PK-04 | Prestigio del rango 2 | 5 | 4 (intermedio) | [H] | Alta |
| CH-20 | PK-04 | Nuevas fuentes de prestigio | Monografía, Atlas, registros [C] | Relicto +2, legendario +1, montaje +1, colección +1, mapa +2 | [H][P] | Media |
| CH-21 | PK-04 | Rangos 13–20 | Casi sin beneficios salvo rango 14 | Un beneficio por rango; 18 y 19 prestigio 475/490; sin investigaciones en el 20 | [C][H] | Alta |
| CH-22 | PK-04 | Reescalado de investigaciones en rangos 3, 7, 10, 13, 17 | 3, 12, 20, 28, 36 [C] | 5, 22, 36, 51, 66 | [A] | Alta |
| CH-23 | PK-05 | Tope de ayudantes por continente | 0–10 en Europa [C] | 2 / 4 / 6 / 8 / 10 (BR / EU / AS / AF / NA) | [H] | Alta |
| CH-24 | PK-05 | Cupo automático por especie y hora | 100 [C] | 40 (EU) / 60 (AS) / 80 (AF) / 100 (NA) | [H][P] | Alta |
| CH-25 | PK-05 | Escalera de intervalos | 5→3→2→1→0,5 s, todo en Europa [C] | 3 / 2,5 / 1,5 / 1 / 0,75 / 0,5 s (BR…SA) | [A]; [S] | Media |
| CH-26 | PK-06 | Fuentes y sumideros de libras por continente | Subvenciones, expediciones, comercio | Una fuente y un sumidero específicos por continente | [H] | Media |
| CH-27 | PK-06 | Reducir un 25 % el coste del catálogo | £183.075 (catálogo propuesto) | £137.300 | [A] | Alta |
| CH-28 | PK-07 | Modalidad intermedia (×4) | Normal y ampliada/profunda (×2) [C] | Modalidad ×4 para expediciones y excavaciones | [H] | Alta |
| CH-29 | PK-07 | Largo recorrido nocturno (×12) | No existe | Expedición de largo recorrido en Oceanía (`n_exp_oc`) | [H] | Alta |
| CH-30 | PK-07 | Ausencia máxima computada | 8 h [C] | Sin cambio; evaluar 10–12 h | [H][P] | Alta |
| CH-31 | PK-08 | Probabilidad de cráneo en yacimientos europeos | Británicas 0,4 %, Alpes 0,9 % [C] | Británicas 0,2 %, Alpes 0,6 % | [C][A]; [P] | Alta |
| CH-32 | PK-08 | Medidor acumulable de yacimiento | Sin protección | Progreso por excavación; cráneo garantizado a 150 puntos | [A]; [P] | Media |
| CH-33 | PK-08 | Especialidades por yacimiento | Mismos cinco materiales con probabilidades distintas [C] | Reparto de pesos por especialidad (garras, huellas, cráneos) | [H] | Alta |
| CH-34 | PK-09 | Efectos de las cuatro prendas de Torso | Sin efecto [C] | Chaleco +8 % unidades; Chaqueta −8 % duración; Abrigo impermeable +10 % en ≥ 4 h; Abrigo avanzado −10 % coste y +1 tirada | [H] | Alta |
| CH-35 | PK-09 | Recetas y etapas de las prendas | Sin receta ni fuente [C] | Una receta con materiales existentes por prenda; EU / AS / SA / OC | [H] | Alta |
| CH-36 | PK-10 | Protección de relictos | Sin verificar | Contador por relicto, +pequeño por fallo, tope ×3 | [H][P] | Alta |
| CH-37 | PK-10 | Tres niveles de información de relictos | Una sola información | Hexágono, bioma y horario por nivel de prospección | [H] | Alta |
| CH-38 | PK-10 | Duplicados de coleccionables | No verificado | Conversión en libras o materiales; intercambio en Caravana | [H] | Alta |
| CH-39 | PK-10 | Bonificación por colección completa | No verificada | +1 % de ingresos del Museo por colección | [H] | Alta |

## Migración y derechos adquiridos

Principio: **nada de lo ya adquirido se retira ni se cobra de nuevo**. Detalle propuesto [H][P]:

| Elemento | Qué ocurre en una partida existente |
|---|---|
| Investigaciones ya completadas | Se conservan; las reubicadas cuentan como completadas |
| Nuevas investigaciones del catálogo | Aparecen disponibles según su continente; sin retroactivos |
| Mapas ya ensamblados y partes acumuladas | Se conservan; las partes por encima del nuevo requisito se convierten en piezas de Museo |
| Cuadrante ya fabricado | Se conserva; `nuevo_mundo_1` sigue completado |
| Costes del Cuaderno | Lo ya pagado no se devuelve; las monografías futuras usan el coste nuevo |
| Rangos ya alcanzados | Se conservan aunque cambien requisitos |
| Prestigio acumulado | Se conserva; las fuentes nuevas solo suman hacia adelante |
| Ayudantes ya contratados | Se conservan aunque superen el tope de la etapa |
| Cupo por especie y hora | Solo se aplica en partidas nuevas [P] |
| Actividades en curso | Terminan con sus reglas actuales |
| Prendas del Torso | Sin efecto previo, por lo que no hay migración |

Los valores de la tabla son todos hipótesis; si una fila se rechaza, el resto permanece coherente salvo las dependencias indicadas en el documento 20.
