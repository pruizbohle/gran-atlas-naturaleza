# 03 · Propuesta integral de progresión continental (BAL-01D-GEO)

**Propuesta conceptual, no implementada.** La tabla de etapas del enunciado se trata como hipótesis de distribución, no como autorización. Etiquetas: [C] código · [A] aritmética · [E] evidencia preliminar · [H] hipótesis · [P] propietario.

## 1. Objetivo y criterio

Cada continente debe sentirse como una ampliación: **nuevas especies, nuevas posibilidades de desarrollo, investigación y especialización**. Dos riesgos opuestos: un inicio saturado (hoy) y un inicio vacío. El criterio para equilibrar ambos es: *el jugador nunca debe quedarse sin una decisión útil, y nunca debe ver un sistema sin saber cómo se llega a él*.

## 2. Comparación de modelos

| Modelo | Qué hace | Fortaleza | Riesgo | Veredicto |
|---|---|---|---|---|
| Conservador | Mantiene el arranque y concentra los cambios en capacidades y modalidades | Mínimo cambio y riesgo de bloqueo | El jugador sigue viendo demasiados sistemas a la vez (P-01) | Insuficiente para la observación del propietario |
| Gradual | Desbloqueos completos por continente | Novedad clara en cada paso | Puede retirar una fuente necesaria para llegar al continente que la libera (Codex) | Demasiado rígido |
| **Híbrido (adoptado)** | Fuentes y versiones básicas al inicio; sistemas avanzados, modalidades y especializaciones por continente | Mantiene el arranque y reserva la novedad | Hay que explicar cuándo una actividad es básica y cuándo especializada | **Preferente** |

## 3. Clasificación de actividades

| Clase | Actividad | Tratamiento propuesto |
|---|---|---|
| **A · Desde el inicio** | Campo, Cuaderno, Atlas, subvención «apoyo» | Sin cambios. Son el bucle del minuto 1 |
| **B · Versión básica inicial** | Astillero y expediciones (costa, norte, Alpes), excavación introductoria (Costa británica, 1 ranura, modalidad normal), suministros básicos (mercado y cabotaje) | Disponibles tras el Astillero temprano. Las fuentes de materiales para progresar se conservan |
| **C · Desbloqueo completo posterior** | Taller y Museo (Europa), Caravana (Asia), Prospecciones (África), Excavaciones coordinadas y reconstrucciones mayores (Norteamérica), coleccionismo científico (Sudamérica), equipo polar, oceanografía | Investigaciones nuevas de «habilitación» (doc. 05) |
| **D · Modalidades avanzadas** | Excavación profunda y especial, expedición ampliada, prospección geológica y especializada, expedición de largo recorrido | Ligadas a nivel de instalación y a un nodo continental |
| **E · Especialización continental** | Una por continente (sección 5) | Pesos de probabilidad diferenciados y objetivos propios |

**Comercio básico frente a Caravana** [P]: el *comercio básico* (compra en mercado y Cabotaje de suministros: £30–200 por material, cargamento 4 h por £120 [C]) es necesario para fabricar y permanece desde el Astillero. La *Caravana* es el sistema avanzado (rutas regionales por prestigio, lotes ×5, trueque ampliado) y se habilita en Asia. Hoy las cuatro rutas comerciales ya están ordenadas por prestigio 0/10/53/125 [C], lo que coincide con las entradas a Británicas, Asia, África y Norteamérica y se aprovecha tal cual.

## 4. Etapas, ritmo y prestigio

El prestigio abre las regiones y los continentes [C]: Asia 10, África 53, Norteamérica 125, Sudamérica 182, Oceanía 233, Polos 282, Océanos 332, Océanos profundos 429, Fosas abisales 475, rango 20 en 500. **El ritmo de prestigio es el ritmo geográfico.** Con unos 3 puntos de prestigio al día se alcanzaría el rango 20 en unos 167 días (≈ 5,5 meses) [A]. Los días de entrada siguientes son objetivos de diseño para el jugador regular, no resultados:

| Etapa | Prestigio de entrada [C] | Día objetivo regular [H] | Duración aproximada de la etapa [H] |
|---|---|---|---|
| Islas Británicas | 0 | 0 | 3–4 días |
| Europa | 1 | 3–4 | 3–4 días |
| Asia | 10 | 7 | 10–12 días |
| África | 53 | 18 | 22–25 días |
| Norteamérica | 125 | 42 | 18–20 días |
| Sudamérica | 182 | 61 | 16–18 días |
| Oceanía | 233 | 78 | 14–18 días |
| Polos | 282 | 94 | 14–18 días |
| Océanos | 332 | 111 | 28–32 días |
| Océanos profundos | 429 | 143 | 13–16 días |
| Fosas abisales | 475 | 158 | hasta rango 20 (≈ día 167) y cola larga |

La pendiente cae en el tramo 332–429 (97 puntos en ≈ 32 días) porque Océanos es el continente más amplio en regiones (19) [C]. Las etapas se solapan con el jugador intensivo y con el casual: ver doc. 18.

## 5. Las once etapas

Estructura de cada una: **(1)** qué aprende el jugador, **(2)** decisiones nuevas, **(3)** qué puede fabricar, **(4)** actividades que desbloquea, **(5)** qué puede mejorar, **(6)** cómo se prepara para el siguiente, **(7)** por qué sigue siendo útil volver. Los ids `n_*` y los demás son los del catálogo (doc. 05).

### Islas Británicas (1 región, 33 especies) [C]

1. Observación manual, estaciones y hábitats; Cuaderno por etapas; mapa del Atlas.
2. Dónde y cuándo observar; qué investigar primero entre seis raíces; qué ruta de costa tomar.
3. Nada. Solo compra de suministros del cabotaje.
4. Astillero (`astillero`), expediciones de costa, norte y Alpes, excavación introductoria, subvención de apoyo.
5. `prismaticos_1`, `metodo_1` (3 s), `novato`, `capacitacion_1`, `fondos_x1`.
6. `rutas_1` y 1 punto de prestigio abren la región siguiente.
7. Costa británica es el yacimiento más barato en libras de todos los materiales [A]; el Cabotaje sigue dando suministros por £120.

### Europa (9 regiones restantes) [C]

1. Taller, Sociedad, Museo inicial y cartografía de rutas.
2. Taxón a favorecer (`masto_1`, `ornito_1`), qué fabricar, qué exhibir, cuándo invertir en `n_cart_as`.
3. Componentes, estudios y el **Chaleco de naturalista** (`n_equip_1`).
4. Taller (`n_taller_1`), Museo (`n_museo_1`), Sociedad (`sociedad_1/2`), Proveedores del taller.
5. `metodo_2` (2 s), `prismaticos_2`, `n_auxiliar_0` (4 ayudantes), `grupos_1`, `censo_campo_1`.
6. `rutas_2` + `n_cart_as` (fuente dirigida del Mapa de Asia).
7. Alpes: segundo yacimiento y botín de materiales; reservas de duplicados.

### Asia (23 regiones) [C]

1. Comercio regional y especialización de herpetología y etología.
2. Qué rutas de Caravana emplear; si dedicar investigación a auxiliares o a conocimiento.
3. **Chaqueta de exploración** (`n_equip_2`).
4. Caravana (`n_caravana_1/2`), Proveedores y Caravana de cartógrafos, lotes ×5.
5. `metodo_3` (1 s), `capacitacion_2`, `flota_1`, `grupos_2`, `n_auxiliar_1`, `n_censo_as`.
6. `n_cart_af`: fuente dirigida del Mapa de África.
7. Regiones europeas aportan fragmentos, diente y piezas más baratas; la Caravana ofrece trueque de duplicados.

### África (25 regiones, es el continente con más) [C]

1. Prospecciones, preparación transatlántica y relictos.
2. Qué modo de prospección usar (regional, geológico); si preparar el Cuadrante (ingredientes) por adelantado.
3. Ingredientes del Cuadrante; **permiso para fabricarlo** con `n_nav_af` [P].
4. Prospecciones (`n_prosp_1/2`), `relictos_1/2`, `nuevo_mundo_1`.
5. `metodo_4` (0,5 s), `grupos_3`, `censo_campo_2`, `n_auxiliar_2`, `n_censo_af`, `masto_2`, `etologia_2`.
6. Cuadrante + `n_nav_af` → `nuevo_mundo_1` → `norteamerica_1`.
7. Los 20 relictos incluyen regiones de Europa y Asia que sólo pueden prospectarse desde aquí en adelante [H].

### Norteamérica (18 regiones) [C]

1. Excavaciones coordinadas y reconstrucciones paleontológicas mayores.
2. Qué montaje abordar (tiers A–D); qué yacimiento por material (doc. 14).
3. Montajes de nivel C; conjuntos fósiles.
4. `excavaciones_1`, `paleontologia_2`, `preparacion_fosiles_1`, `n_yac_na`, `n_montaje_na`, `n_museo_2`.
5. `grupos_auto_1`, `ictio_1`, `n_censo_na`, `n_auxiliar_3`.
6. `n_cart_sa`: fuente dirigida del Mapa de Sudamérica.
7. La Costa británica y los Alpes siguen dando fragmentos y dientes baratos para los montajes de nivel A y B.

### Sudamérica (14 regiones) [C]

1. Especialización científica, coleccionismo y paleontología avanzada.
2. Qué especialidad sudamericana seguir (garras/huellas, coleccionismo, horario de legendarios).
3. **Abrigo impermeable** (`n_equip_3`); montajes con garra y huella.
4. `n_colec_1`, `n_yac_sa`, `n_prosp_3` (prospección especializada), `n_etno_sa`.
5. `paleontologia_3`, `ornito_2`, `herpeto_2`, `censo_auto_1`.
6. `n_cart_oc`: fuente dirigida del Mapa de Oceanía.
7. Norteamérica da los cráneos; Sudamérica, garras y huellas: los montajes del nivel D piden ambos.

### Oceanía (9 regiones) [C]

1. Expediciones especializadas y preparación polar.
2. Cuándo emplear expediciones de largo recorrido y qué abrigo equipar.
3. **Abrigo avanzado de expedición** (`n_equip_4`).
4. `n_exp_oc` (modalidad largo recorrido), `n_yac_oc`, `n_museo_3`.
5. `ictio_2`, rutas del Pacífico.
6. `n_cart_po`: fuente del Mapa polar; `oceania_1` → `polos_1`.
7. Las expediciones largas sirven en cualquier continente anterior para recoger materiales y notas.

### Polos (7 regiones) [C]

1. Equipamiento y exploración extrema.
2. Cuándo arriesgar una expedición extrema y qué equipo llevar.
3. Mejora del Abrigo polar (objeto clave).
4. `n_polo_equip`, `n_sociedad_po`.
5. Equipamiento polar, expediciones de 960–1.000 s.
6. `n_cart_ma`: Mapamundi y preparación oceanográfica.
7. Los polos devuelven notas de campo y piezas de colección que completan colecciones de continentes anteriores.

### Océanos (19 regiones) [C]

1. Oceanografía superficial.
2. Qué instrumento y qué corriente utilizar.
3. Instrumental de muestreo (redes, botellas).
4. `n_ocean_1/2`, `n_ictio_ma`, `fondos_x1000`.
5. `mares_superficiales_1`, peces marinos.
6. `n_cart_pr`: preparación del Equipo de sondeo.
7. Costas visitadas ahora admiten nuevas observaciones marinas.

### Océanos profundos [C]

1. Operaciones especializadas desde sondeo.
2. Cuándo ir a profundidad media o alta.
3. Equipo de sondeo y muestreo (objeto clave).
4. `n_ocean_3/4`.
5. Perfiles y red de columna.
6. `exploracion_abisal_1`.
7. Colecciones marinas incompletas de etapas anteriores.

### Fosas abisales [C]

1. Exploración científica extrema.
2. Qué sector hadal priorizar.
3. —
4. `n_ocean_5`, `n_registro`.
5. Instrumental hadal.
6. Cola larga y completismo.
7. Todas las regiones: la cola larga (legendarios, relictos, coleccionables) se persigue con las herramientas del final.

## 6. Dependencias circulares

El grafo (doc. 06) se validó con `herramientas/build_catalog.py`: sin ciclos, todos los nodos alcanzables y ningún nodo depende de un continente posterior. Para el Cuadrante se comprueba además que sus materiales (latón £200, lentes £160, pergamino £45 en mercado; fragmentos genéricos) estén en fuentes de etapas previas (Británicas y Europa) [C] antes de añadir la compuerta; el permiso `n_nav_af` se compra en África con materiales de África, y los ingredientes pueden adelantarse (doc. 08).

## 7. Compatibilidad con partidas existentes

Se aplica el modelo de derechos adquiridos (doc. 19, sección «Migración»): las compras, mapas y acreditaciones históricas se conservan; solo las nuevas adquisiciones siguen la regla vigente. Los trabajos en curso conservan su modalidad.
