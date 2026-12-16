# 04 · Catálogo de investigaciones revisado

Auditoría del catálogo de 104 nodos de BAL-01D contra el motor (`inventario-motor.json` de Codex, `www/js/app.js`, `mec02-camp.js`, `mec03-collect.js`) y reglas del modelo de primera visita ([03](03-modelo-primera-visita.md)). Se **preserva** el catálogo; cada nodo recibe una revisión. **No se impone un número exacto de nodos.** Todo es propuesta; no se implementa nada. Datos: `catalogo-investigaciones-revisado.csv`, `auditoria-catalogo.json`, `herramientas/`.

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [H] hipótesis · [P] decisión del propietario.

## 1. Qué se auditó y qué se encontró

| Aspecto | Resultado |
|---|---|
| Identificadores históricos | Los 57 ids originales están en el catálogo, sin cambios de id y sin choques con los 47 nuevos [C] |
| Costes históricos | Ningún coste histórico se modificó; el aumento total (£53.455 → £183.075) procede íntegramente de los 47 nodos nuevos (£129.620 y 106.580 de conocimiento) [A] |
| Dependencias | 28 nodos reubicados se habían atado a la **acreditación** del continente (p. ej. `metodo_4` ← `africa_1`). Eso contradice el modelo de primera visita y permitiría usar funciones africanas tras acreditar África desde Asia. Se sustituye por el requisito «primera visita efectiva» |
| Etapa de compra | Las diez acreditaciones de la cadena se **compran en el continente anterior** (preparación). BAL-01D las rotulaba con el continente que acreditan. Con la corrección, Europa tiene 20 nodos y Fosas abisales 2 |
| Mecánicas existentes | De los 47 nuevos, 19 son «puertas» de mecánicas que el motor ya tiene y 1 es una mejora sobre una existente; solo 27 son funciones que exigen desarrollo |
| Redundancias | 11 nodos duplican algo que ya existe y 1 contradice el diseño de relictos vigente; son candidatos a retirar |
| Grafo | Sin ciclos y sin dependencias de una etapa posterior [A]; la comprobación se repite en `build_revisado.py` |

## 2. Las tres palancas de desbloqueo

El catálogo mezclaba puertas de distinto tipo. El motor ofrece tres [C]:

1. **Nodos de investigación** (p. ej. `astillero`, que habilita Astillero y Caravana).
2. **Niveles de instalación**, que fijan modalidades y capacidad. Los 25 niveles exigen prestigio de 0 a 20 y rango de 5 a 10; la modalidad «ampliada», la excavación «profunda» y la «especial» están todas abiertas antes del prestigio 53 de África [C].
3. **Primer viaje efectivo** a una región del continente (`regionsVisited`), que el motor ya registra [C]; es la palanca que usa el modelo de primera visita.

Una puerta de investigación sobre una mecánica que ya se controla con niveles de instalación no añade decisiones, solo un paso. Por eso 19 nodos nuevos se marcan «P». La alternativa preferente (D-24) es **mover los umbrales de nivel de instalación a hitos continentales** y conservar los nodos solo donde añaden una elección.

## 3. Recuento

| Revisión | Nodos |
|---|---|
| Mantener | 76 |
| Candidato a retirar | 11 |
| Redefinir | 16 |
| Retirar | 1 |

Sin los 12 nodos en revisión de retirada quedan **92**. El árbol final depende de las decisiones D-17 y D-24 y de la variante de intervalos de automatización:

| Variante de intervalos ([P] D-02) | Nodos de método | Cambio de recuento |
|---|---|---|
| A · Conservadora: 3 / 2 / 1 / 0,5 s (los cuatro actuales, reubicados) | 4 | Ninguno |
| B · Compacta: 3 / 2,5 / 1,5 / 1 / 0,5 s | 5 (+`metodo_5` nuevo, 0,5 s en Norteamérica) | +1 |
| C · Intermedia: 3 / 2,5 / 1,5 / 1 / 0,75 / 0,5 s | 6 (+`metodo_5` 0,75 s en Norteamérica y +`metodo_6` 0,5 s en Sudamérica) | +2 |

Los valores 2,5 y 1,5 s modifican la magnitud de dos nodos históricos (`metodo_2` y `metodo_3`); las partidas existentes los conservan por derecho adquirido. El nodo adicional **no** estaba en el catálogo de BAL-01D (que usaba la variante A) y la variante intermedia del doc. 09 de BAL-01D lo omitía: el catálogo con la variante C tiene **106 nodos** (104 − 0 + 2), con la B **105**, y con todas las retiradas aceptadas y la variante C, **94**. No se fija un número como objetivo.

## 4. Preparación del continente siguiente y alcanzabilidad

La ausencia de ciclos no garantiza alcanzabilidad económica y material. Para cada transición se comprueba qué hay que comprar y fabricar antes de la primera visita. Costes de investigación de la cadena [A]; materiales del Cuadrante según mercado (latón £200, lente £160, pergamino £45) [C].

| Transición | Cadena de investigación | £ / K de la cadena | Objetos y fragmentos | Prestigio de entrada [C] |
|---|---|---|---|---|
| Europa → Asia | `capacitacion_1`, `astillero`, `rutas_1`, `rutas_2`, `asia_1` | £1.515 / 1.205 | 10 fragmentos y mapa de Asia | 10 |
| Asia → África | + `africa_1` | £2.715 / 2.105 | 10 fragmentos de África y Brújula de latón | 53 |
| África → Nuevo Mundo | + `nuevo_mundo_1` (y `n_nav_af`, £1.300) | £4.915 / 3.905 (+£1.300) | Cuadrante (≈ £965 y 2 fragmentos genéricos) | 116 para el reconocimiento del Atlántico |
| Nuevo Mundo → Norteamérica | + `norteamerica_1` | £7.715 / 6.305 | 8 partes del Atlántico | 125 |
| Norteamérica → Sudamérica | + `sudamerica_1` | £11.115 / 9.305 | Mapa de Sudamérica | 182 |
| Sudamérica → Oceanía | + `oceania_1` | £14.915 / 12.705 | Mapa de Oceanía | 233 |
| Oceanía → Polos | + `polos_1` | £19.415 / 16.705 | Mapa polar y Abrigo polar | 282 |
| Polos → Océanos | + `mares_superficiales_1` (exige las cinco preparaciones acreditadas; reutiliza el Cuadrante [C]) | £24.615 / 21.305 | Cuadrante ya fabricado; el Mapamundi se pide para el reconocimiento del Índico [C] | 332 |
| Océanos → profundos | + `exploracion_profunda_1` | £30.615 / 26.505 | Equipo de sondeo | 429 |
| profundos → Fosas | + `exploracion_abisal_1` | £37.415 / 32.305 | Equipo de sondeo | 475 |

**Lectura [A].** Lo único obligatorio es la cadena (acumulada); los nodos nuevos son opcionales respecto del acceso, de modo que el catálogo ampliado no bloquea la progresión por coste. El riesgo real está en el **prestigio**: la cadena de Asia cuesta £1.515, pero llegar a 10 de prestigio exige 10 monografías o sus equivalentes (≈ £16.600 a coste actual, o menos con las alternativas del doc. 05). Por eso el cuello de botella de las primeras transiciones no es la investigación, sino el Cuaderno. La prueba de Codex confirma que la política con objetivos llega a Asia hacia el día 19, en una semilla [C].

Comprobaciones materiales: los ingredientes de cada objeto clave proceden de fuentes de etapas anteriores (cabotaje, Proveedores del taller, caravanas, botín). El único objeto sin fuente comprobada de una etapa previa es el Equipo de sondeo (latón ×4, madera ×4, pergamino ×3, morral reforzado): sus materiales están en las rutas de Caravana de 12 y 24 h (prestigio 53 y 125) y en el mercado [C].

## 5. Coste por etapa de compra y escalas

| Etapa de compra | Conservadora (nodos · £ / K) | Intermedia | Avanzada (= BAL-01D) |
|---|---|---|---|
| Islas Británicas | 8 · £540 / 385 | 8 · £540 / 385 | 8 · £540 / 385 |
| Europa | 20 · £4.360 / 3.445 | 20 · £4.360 / 3.445 | 20 · £4.360 / 3.445 |
| Asia | 15 · £5.905 / 4.385 | 15 · £5.905 / 4.385 | 15 · £5.905 / 4.385 |
| África | 16 · £11.790 / 9.165 | 16 · £13.640 / 10.580 | 16 · £15.860 / 12.280 |
| Norteamérica | 12 · £11.350 / 9.150 | 12 · £14.875 / 11.875 | 12 · £19.105 / 15.145 |
| Sudamérica | 11 · £14.050 / 11.350 | 11 · £18.900 / 15.115 | 11 · £24.720 / 19.630 |
| Oceanía | 7 · £13.955 / 11.465 | 7 · £19.105 / 15.530 | 7 · £25.285 / 20.405 |
| Polos | 4 · £11.815 / 10.405 | 4 · £15.490 / 13.630 | 4 · £19.900 / 17.500 |
| Océanos | 6 · £21.810 / 16.820 | 6 · £27.260 / 21.605 | 6 · £33.800 / 27.350 |
| Océanos profundos | 3 · £12.470 / 10.705 | 3 · £15.620 / 13.430 | 3 · £19.400 / 16.700 |
| Fosas abisales | 2 · £6.390 / 5.490 | 2 · £9.940 / 8.540 | 2 · £14.200 / 12.200 |
| **Total** | **104 · £114.435 / 92.765** | **104 · £145.635 / 118.520** | **104 · £183.075 / 149.425** |

Definición de las escalas y análisis de alternativas: [05](05-alternativas-costes.md).

## 6. Catálogo por nodo

Columnas: etapa de compra · visita requerida · clase funcional · revisión · dependencias revisadas · coste £ / K en la escala intermedia. El detalle completo (14 campos de BAL-01D más las columnas nuevas y las tres escalas) está en el CSV.

### Islas Británicas (8)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| metodo_1 | Método de rastreo I | — | C | Mantener | — | £55 / 40 | Función ya implementada en el motor |
| capacitacion_1 | Capacitación profesional I | — | C | Mantener | — | £65 / 55 | Función ya implementada en el motor |
| novato | Contratar ayudante novato | — | R | Mantener | — | £45 / 10 | Función ya implementada en el motor |
| astillero | Astillero básico | — | C | Mantener | capacitacion_1 | £150 / 90 | Función ya implementada en el motor |
| cuaderno_1 | Cuaderno ilustrado | — | C | Mantener | — | £20 / 20 | Función ya implementada en el motor |
| rutas_1 | Cartografía naval I | — | C | Mantener | astillero | £180 / 150 | Función ya implementada en el motor |
| prismaticos_1 | Prismáticos de latón | — | C | Mantener | — | £25 / 20 | Función ya implementada en el motor |
| fondos_x1 | Fondos científicos I · ×1 | — | C | Mantener | — | £0 / 0 | Función ya implementada en el motor |

### Europa (20)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| metodo_2 | Método de rastreo II | — | C | Mantener | metodo_1 | £90 / 70 | Función ya implementada en el motor |
| n_auxiliar_0 | Ayudantes de la Sociedad | — | N | Mantener | novato; sociedad_1 | £300 / 230 | Tope por etapa es función nueva. Hoy `novato` es repetible hasta 10; no hay tope por etapa |
| n_cart_as | Informes de viajeros del Oriente | — | N | Mantener | rutas_1 | £260 / 200 | Modificador de la fuente dirigida. No existe fuente dirigida; hoy tirada de botín compartida |
| censo_campo_1 | Censo poblacional I | — | C | Mantener | cuaderno_1 | £180 / 130 | Función ya implementada en el motor |
| n_comercio_1 | Corresponsales de suministros | — | P | Candidato a retirar | astillero | £130 / 90 | Doble puerta sin función propia. `workshop_trade` ya exige prestigio 10; el comercio lo habilita `astillero` |
| n_conserv_1 | Reserva de especímenes | — | N | Redefinir | gabinete_1 | £300 / 220 | Depende de H-B06. El tratamiento de duplicados no está verificado (H-B06) |
| n_equip_1 | Sastrería de campo | — | N | Mantener | n_taller_1 | £240 / 180 | Las cuatro prendas de Torso son marcadores sin receta ni efecto |
| casco_1 | Casco aligerado | — | C | Mantener | astillero | £200 / 170 | Función ya implementada en el motor |
| n_taller_1 | Banco de trabajo del naturalista | — | P | Redefinir | cuaderno_1 | £110 / 80 | Decidir entre puerta de investigación o umbral de nivel. El Taller no tiene puerta de investigación hoy (`unlock` nulo) |
| masto_1 | Mastozoología básica | — | C | Mantener | cuaderno_1 | £85 / 65 | Función ya implementada en el motor |
| gabinete_1 | Gabinete de especímenes | — | C | Mantener | sociedad_1 | £520 / 460 | Función ya implementada en el motor |
| n_museo_1 | Sala de exposiciones | — | P | Redefinir | gabinete_1 | £150 / 110 | Idem. El Museo no tiene puerta de investigación hoy |
| rutas_2 | Cartografía naval II | — | C | Mantener | rutas_1 | £320 / 260 | Función ya implementada en el motor |
| prismaticos_2 | Lentes calibrados | — | C | Mantener | prismaticos_1 | £50 / 35 | Función ya implementada en el motor |
| ornito_1 | Ornitología básica | — | C | Mantener | cuaderno_1 | £85 / 65 | Función ya implementada en el motor |
| paleontologia_1 | Paleontología básica | — | C | Mantener | astillero | £100 / 70 | Función ya implementada en el motor |
| grupos_1 | Observación en grupo I | — | C | Mantener | prismaticos_1 | £90 / 70 | Función ya implementada en el motor |
| sociedad_1 | Gestión de subvenciones | — | C | Mantener | cuaderno_1 | £130 / 110 | Función ya implementada en el motor |
| sociedad_2 | Catálogo de notas | — | C | Mantener | sociedad_1 | £220 / 180 | Función ya implementada en el motor |
| asia_1 | Cartografía de Asia | — | C | Mantener | rutas_2 | £800 / 650 | Acreditación continental (consume el mapa); no es visita |

### Asia (15)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| metodo_3 | Método de rastreo III | Asia | R | Mantener | metodo_2 | £140 / 120 | Función ya implementada en el motor |
| capacitacion_2 | Capacitación profesional II | Asia | R | Mantener | capacitacion_1 | £110 / 90 | Función ya implementada en el motor |
| n_auxiliar_1 | Auxiliares regionales | Asia | N | Mantener | capacitacion_2; n_auxiliar_0 | £520 / 380 | Idem |
| n_cart_af | Informes de las rutas caravaneras | Asia | N | Mantener | n_caravana_1; asia_1 | £480 / 360 | Idem |
| n_censo_as | Censo regional de Asia | Asia | N | Mantener | censo_campo_1 | £560 / 420 | Cupo por etapa es función nueva; puede percibirse como recorte. El cupo por especie y hora es una constante (100) |
| n_caravana_1 | Caravana regional | Asia | P | Redefinir | — | £420 / 300 | Equivale a mover los umbrales de los niveles 3–5 de Caravana. Niveles de Caravana 2–5 por prestigio 2–20 y rango |
| n_caravana_2 | Rutas de volumen | Asia | P | Candidato a retirar | n_caravana_1 | £700 / 520 | Duplica el nivel 3 de Caravana. Lotes ×5 ya existen en el nivel 3 (prestigio 5) |
| n_equip_2 | Sastrería de viaje | Asia | N | Mantener | n_equip_1 | £650 / 480 | Idem |
| etologia_1 | Etología básica | Asia | R | Mantener | cuaderno_1 | £100 / 75 | Función ya implementada en el motor |
| herpeto_1 | Herpetología básica | Asia | R | Mantener | cuaderno_1 | £85 / 65 | Función ya implementada en el motor |
| flota_1 | Segundo destacamento | Asia | R | Mantener | rutas_1 | £260 / 220 | Función ya implementada en el motor |
| economia_museo_1 | Economía científica del Museo | Asia | R | Mantener | gabinete_1 | £260 / 180 | Función ya implementada en el motor |
| grupos_2 | Observación en grupo II | Asia | R | Mantener | grupos_1 | £170 / 125 | Función ya implementada en el motor |
| fondos_x10 | Fondos científicos II · ×10 | Asia | R | Mantener | fondos_x1 | £250 / 150 | Función ya implementada en el motor |
| africa_1 | Estudios cartográficos de África | Asia | C | Mantener | asia_1 | £1.200 / 900 | Acreditación continental (consume el mapa); no es visita |

### África (16)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| metodo_4 | Método de rastreo IV | África | R | Mantener | metodo_3 | £220 / 180 | Función ya implementada en el motor |
| n_auxiliar_2 | Ayudantes de campo africanos | África | N | Mantener | n_auxiliar_1 | £840 / 630 | Idem |
| censo_campo_2 | Censo poblacional II | África | R | Mantener | censo_campo_1 | £430 / 340 | Función ya implementada en el motor |
| n_censo_af | Censo de sabana | África | N | Mantener | n_censo_as | £910 / 685 | Idem |
| n_conserv_2 | Conservación de campo | África | P | Candidato a retirar | n_conserv_1 | £700 / 545 | Duplica el intercambio por nivel. `collectibleExchange` ya sube con el nivel de Caravana (comunes, regionales, raras, especializados) |
| etologia_2 | Etología media | África | R | Mantener | etologia_1 | £235 / 185 | Función ya implementada en el motor |
| masto_2 | Mastozoología media | África | R | Mantener | masto_1 | £185 / 155 | Función ya implementada en el motor |
| n_nav_af | Tablas náuticas transatlánticas | África | N | Mantener | africa_1 | £910 / 700 | Añade un requisito de investigación a la receta. La receta del Cuadrante no exige investigación |
| nuevo_mundo_1 | Navegación al Nuevo Mundo | África | C | Mantener | africa_1 | £2.200 / 1.800 | Acreditación continental (consume el mapa); no es visita |
| grupos_3 | Observación en grupo III | África | R | Mantener | grupos_2 | £300 / 240 | Función ya implementada en el motor |
| n_prosp_1 | Reconocimiento regional | África | P | Redefinir | — | £770 / 595 | Nodo o umbral de nivel (decisión). Tipo `regional` de prospección: nivel 1 de instalación |
| relictos_1 | Archivos de historia natural | África | R | Mantener | gabinete_1 | £340 / 250 | Función ya implementada en el motor |
| n_prosp_2 | Prospección geológica | África | P | Redefinir | n_prosp_1 | £1.050 / 805 | Idem. Tipo `geologica`: nivel 2 de instalación |
| relictos_2 | Rastreo de poblaciones singulares | África | R | Mantener | relictos_1; etologia_1 | £550 / 420 | Función ya implementada en el motor |
| fondos_x100 | Fondos científicos III · ×100 | África | R | Mantener | fondos_x10 | £1.200 / 650 | Función ya implementada en el motor |
| norteamerica_1 | Cartografía de Norteamérica | África | C | Mantener | nuevo_mundo_1 | £2.800 / 2.400 | Acreditación continental (consume el mapa); no es visita |

### Norteamérica (12)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| grupos_auto_1 | Patrullas de observación | Norteamérica | R | Mantener | grupos_3; metodo_2 | £640 / 490 | Función ya implementada en el motor |
| n_auxiliar_3 | Naturalistas de la frontera | Norteamérica | N | Mantener | n_auxiliar_2 | £1.470 / 1.120 | Idem |
| n_cart_sa | Cartas del istmo | Norteamérica | N | Mantener | norteamerica_1 | £1.680 / 1.330 | Modifica una fuente ya independiente. Hoy tirada separada del 50 % (`prepareCartography3400`) |
| n_censo_na | Censo de praderas | Norteamérica | N | Mantener | n_censo_af | £1.610 / 1.260 | Idem |
| ictio_1 | Ictiología básica | Norteamérica | R | Mantener | cuaderno_1 | £85 / 65 | Función ya implementada en el motor |
| n_museo_2 | Ala de paleontología | Norteamérica | P | Redefinir | n_museo_1; paleontologia_2 | £1.750 / 1.330 | Verificar qué añade. Conjuntos fósiles y exhibición ya existen |
| excavaciones_1 | Excavaciones coordinadas | Norteamérica | R | Mantener | paleontologia_1 | £255 / 205 | Función ya implementada en el motor |
| paleontologia_2 | Paleontología media | Norteamérica | R | Mantener | paleontologia_1 | £195 / 145 | Función ya implementada en el motor |
| n_yac_na | Yacimientos de las Rocosas | Norteamérica | P | Candidato a retirar | excavaciones_1 | £1.540 / 1.190 | Duplica la puerta existente; la especialidad es un parámetro del yacimiento. Los yacimientos ya exigen la acreditación del continente (`reqResearch`) |
| preparacion_fosiles_1 | Laboratorio de fósiles | Norteamérica | R | Mantener | excavaciones_1; paleontologia_2 | £430 / 340 | Función ya implementada en el motor |
| n_montaje_na | Montaje de ejemplares mayores | Norteamérica | N | Redefinir | preparacion_fosiles_1 | £1.820 / 1.400 | Nivel de dificultad por montaje: función nueva. Los 30 montajes se pueden fabricar por receta |
| sudamerica_1 | Cartografía de Sudamérica | Norteamérica | C | Mantener | norteamerica_1 | £3.400 / 3.000 | Acreditación continental (consume el mapa); no es visita |

### Sudamérica (11)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| censo_auto_1 | Censo automatizado | Sudamérica | R | Mantener | censo_campo_2; metodo_3 | £780 / 590 | Función ya implementada en el motor |
| n_cart_oc | Cartas del Pacífico | Sudamérica | N | Mantener | sudamerica_1 | £2.450 / 1.890 | Idem |
| n_equip_3 | Impermeables de selva | Sudamérica | N | Mantener | n_equip_2 | £2.240 / 1.750 | Idem |
| n_etno_sa | Observación de comportamiento avanzada | Sudamérica | N | Retirar | etologia_2 | £2.100 / 1.610 | Contradice el diseño de relictos vigente. Los tres indicios de relicto ya revelan hexágono, bioma y horario |
| herpeto_2 | Herpetología media | Sudamérica | R | Mantener | herpeto_1 | £185 / 155 | Función ya implementada en el motor |
| n_colec_1 | Catálogo del coleccionista | Sudamérica | P | Candidato a retirar | n_conserv_2 | £2.100 / 1.610 | Duplica el intercambio por nivel. Intercambio de coleccionables raros ya existe en Caravana 4 |
| ornito_2 | Ornitología media | Sudamérica | R | Mantener | ornito_1 | £185 / 155 | Función ya implementada en el motor |
| paleontologia_3 | Paleontología avanzada | Sudamérica | R | Mantener | paleontologia_2 | £370 / 280 | Función ya implementada en el motor |
| n_yac_sa | Estratos sudamericanos | Sudamérica | P | Candidato a retirar | paleontologia_3 | £2.310 / 1.820 | Idem |
| n_prosp_3 | Prospección especializada | Sudamérica | P | Redefinir | n_prosp_2 | £2.380 / 1.855 | Idem. Tipo `especializada`: nivel 4 de instalación |
| oceania_1 | Cartografía de Oceanía | Sudamérica | C | Mantener | sudamerica_1 | £3.800 / 3.400 | Acreditación continental (consume el mapa); no es visita |

### Oceanía (7)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| n_cart_po | Cartas polares | Oceanía | N | Mantener | oceania_1 | £2.940 / 2.310 | Idem |
| n_equip_4 | Equipo de expedición avanzada | Oceanía | N | Mantener | n_equip_3 | £3.010 / 2.380 | Idem |
| n_exp_oc | Expediciones de largo recorrido | Oceanía | N | Redefinir | — | £2.800 / 2.240 | Ver modalidades temporizadas. Modalidades de expedición dependen del nivel de Astillero |
| ictio_2 | Ictiología media | Oceanía | R | Mantener | ictio_1 | £185 / 155 | Función ya implementada en el motor |
| n_museo_3 | Colecciones del Pacífico | Oceanía | Q | Redefinir | n_museo_2 | £2.800 / 2.170 | Comprobar duplicidad de bonificaciones. Existen bonificaciones de Museo y colecciones (MEC-05, MEC-08) |
| n_yac_oc | Yacimientos australes | Oceanía | P | Candidato a retirar | n_yac_sa | £2.870 / 2.275 | Idem |
| polos_1 | Exploración de las regiones polares | Oceanía | C | Mantener | oceania_1 | £4.500 / 4.000 | Acreditación continental (consume el mapa); no es visita |

### Polos (4)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| n_cart_ma | Preparación oceanográfica | Polos | N | Redefinir | polos_1 | £3.500 / 3.080 | Debe ser una fuente de los dos últimos mapas, no del Mapamundi. Mapamundi se ensambla en Taller con seis mapas |
| n_polo_equip | Técnicas de campamento polar | Polos | N | Redefinir | — | £3.360 / 2.940 | No sustituir ni mejorar el objeto clave. El Abrigo polar es objeto clave con receta propia |
| n_sociedad_po | Patrocinio de expediciones extremas | Polos | P | Candidato a retirar | — | £3.430 / 3.010 | Duplica un desbloqueo de rango. `grant:patrocinio` se desbloquea con el rango 14 |
| mares_superficiales_1 | Navegación de mares superficiales | Polos | C | Mantener | polos_1 | £5.200 / 4.600 | Acreditación continental (consume el mapa); no es visita |

### Océanos (6)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| n_cart_pr | Preparación del sondeo | Océanos | N | Redefinir | n_ocean_1; mares_superficiales_1 | £3.920 / 3.430 | Fuente de ingredientes; sin cambiar la receta. El Equipo de sondeo tiene receta propia |
| n_ictio_ma | Ictiología marina | Océanos | N | Mantener | ictio_2 | £3.780 / 3.325 | Modificador de pesos. Pesos de encuentro marinos son datos de región |
| n_ocean_1 | Muestreo de superficie | Océanos | P | Redefinir | — | £3.710 / 3.290 | Sin nuevas fichas de peces (no se amplía catálogo). Los mares superficiales ya se abren con `mares_superficiales_1` |
| n_ocean_2 | Corrientes y mareas | Océanos | N | Mantener | n_ocean_1 | £3.850 / 3.360 | Modificador. Condiciones marinas visibles no existen |
| fondos_x1000 | Fondos científicos IV · ×1000 | Océanos | R | Mantener | fondos_x100 | £6.000 / 3.000 | Función ya implementada en el motor |
| exploracion_profunda_1 | Sondeo y muestreo de océanos profundos | Océanos | C | Mantener | mares_superficiales_1 | £6.000 / 5.200 | Acreditación continental (consume el mapa); no es visita |

### Océanos profundos (3)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| n_ocean_3 | Perfiles de profundidad | Océanos profundos | P | Candidato a retirar | — | £4.340 / 3.780 | Duplica la puerta existente. `exploracion_profunda_1` más Equipo de sondeo ya abren el sondeo profundo |
| n_ocean_4 | Redes de columna | Océanos profundos | P | Candidato a retirar | n_ocean_3 | £4.480 / 3.850 | Duplica el objeto clave. Red de columna y draga ya los habilita el Equipo de sondeo |
| exploracion_abisal_1 | Sondeo extraordinario de fosas | Océanos profundos | C | Mantener | exploracion_profunda_1 | £6.800 / 5.800 | Acreditación continental (consume el mapa); no es visita |

### Fosas abisales (2)

| Id | Nodo | Visita | Clase | Revisión | Dependencias revisadas | Coste (interm.) | Correspondencia con el motor / motivo |
|---|---|---|---|---|---|---|---|
| n_ocean_5 | Instrumental hadal | Fosas abisales | P | Candidato a retirar | — | £4.900 / 4.200 | Duplica la puerta existente. `exploracion_abisal_1` ya separa planicie abisal y sectores hadales |
| n_registro | Registro científico final | Fosas abisales | N | Redefinir | — | £5.040 / 4.340 | Hito de rango o logro, no investigación. No existe un hito de cierre |

## 7. Nodos que reubican y nodos que desarrollan una función nueva

| Clase | Nodos | Qué implica |
|---|---|---|
| C · Conserva | 29 | Sin cambios |
| R · Reubica | 28 | Función existente; cambia la etapa (y la dependencia, de acreditación a visita). Sin desarrollo de motor |
| P · Puerta de mecánica existente | 19 | Solo mueve una disponibilidad; 11 son candidatos a retirar por duplicar niveles o desbloqueos |
| Q · Mejora sobre existente | 1 | Parámetro |
| N · Función nueva | 27 | Exige motor: topes por etapa (ayudantes, cupo), fuente dirigida y su modificador, receta con requisito de investigación (Cuadrante), efectos y recetas de Torso, dificultad de montajes, modificadores marinos |

Los 27 nodos «N» son el verdadero coste de desarrollo de BAL-01E.4 en adelante y se agrupan en seis funciones: **tope por etapa**, **fuente dirigida y hallazgo extraordinario**, **requisito de investigación en receta**, **efectos de Torso**, **dificultad por montaje** y **modificadores marinos**.
