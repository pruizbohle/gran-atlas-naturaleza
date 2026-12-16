# 09 · Matriz de costes

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Los costes de los 57 históricos **no cambian**. Los 11 nodos de E.4 de automatización y ayudantes y los de rutas conservan los de E.4, salvo las cinco mejoras de ruta (se abaratan). Solo los sustituidos y nuevos se recalculan.

## 1. Fórmula

`coste £ = nivel × (1 + 0,15 × índice de etapa)`; conocimiento = 0,75 × libras. Niveles: **T1 £120** (efecto pequeño u ocasional), **T2 £300** (útil), **T3 £650** (frecuente o fuerte), **T4 £1.200** (estructural; no se usó). El factor de etapa llega solo a ×1,6 en Norteamérica y ×2,5 en Fosas: una investigación posterior **no** es automáticamente mucho más cara. Ningún nodo se diseñó para absorber excedentes.

## 2. Costes de los nodos recalculados

| Id | Nombre | Etapa | Nivel | D.3 £ / K | E.4 £ / K |
|---|---|---|---|---|---|
| n_cart_as | Informes de viajeros del Oriente | Europa | T1 | 140 / 105 | 260 / 200 |
| n_equip_1 | Sastrería de campo · chaleco | Europa | T2 | 345 / 260 | 240 / 180 |
| n_taller_1 | Aprovechamiento de recortes | Europa | T2 | 345 / 260 | 110 / 80 |
| n_museo_1 | Catalogación de vitrinas | Europa | T2 | 345 / 260 | 150 / 110 |
| n_metodo_1 | Estudio comparado de campo | Europa | T3 | 745 / 560 | — |
| n_cart_af | Informes de las rutas caravaneras | Asia | T1 | 155 / 115 | 480 / 360 |
| n_caravana_1 | Caravana regional | Asia | T2 | 390 / 290 | 420 / 300 |
| n_equip_2 | Sastrería de viaje · chaqueta | Asia | T2 | 390 / 290 | 650 / 480 |
| n_conducta_1 | Registro de conducta | Asia | T3 | 845 / 635 | — |
| n_herbario_1 | Herbario de campo | Asia | T2 | 390 / 290 | — |
| n_logistica_1 | Aprovisionamiento por mayor | Asia | T3 | 845 / 635 | — |
| n_paleo_cons | Conservación de campo | Asia | T2 | 390 / 290 | — |
| n_equip_3 | Sastrería impermeable | África | T2 | 435 / 325 | 1440 / 1125 |
| herpeto_1 | Herpetología básica | África | histórico/E.4 | 85 / 65 | 85 / 65 |
| n_turnos_1 | Guardias nocturnas | África | T3 | 940 / 705 | — |
| n_prosp_1 | Muestreo sistemático | África | T2 | 435 / 325 | 495 / 380 |
| n_prosp_2 | Perfilado geológico | África | T3 | 940 / 705 | 675 / 520 |
| n_cart_sa | Cartas del istmo | Norteamérica | T1 | 190 / 140 | 1080 / 855 |
| n_equip_4 | Equipo de expedición avanzada | Norteamérica | T3 | 1.040 / 780 | 1935 / 1530 |
| n_series_1 | Series de observación | Norteamérica | T3 | 1.040 / 780 | — |
| n_montaje_na | Piezas compartidas | Norteamérica | T3 | 1.040 / 780 | 1170 / 900 |
| n_cart_oc | Cartas del Pacífico | Sudamérica | T1 | 210 / 160 | 1575 / 1215 |
| n_prosp_3 | Prospección dirigida | Sudamérica | T3 | 1.140 / 855 | 1530 / 1190 |
| n_cart_po | Cartas polares | Oceanía | T1 | 230 / 170 | 1890 / 1485 |
| n_exp_oc | Provisiones de largo recorrido | Oceanía | T3 | 1.235 / 925 | 1800 / 1440 |
| n_isla_1 | Estudio de islas | Oceanía | T3 | 1.235 / 925 | — |
| ictio_1 | Ictiología básica | Oceanía | histórico/E.4 | 85 / 65 | 85 / 65 |
| n_polo_equip | Campamento polar | Polos | T3 | 1.330 / 1.000 | 2160 / 1890 |
| n_hielo_1 | Provisiones polares | Polos | T3 | 1.330 / 1.000 | — |
| ictio_2 | Ictiología media | Océanos | histórico/E.4 | 185 / 155 | 185 / 155 |
| n_ocean_1 | Muestreo de superficie | Océanos | T3 | 1.430 / 1.070 | 2385 / 2115 |
| n_dragado_1 | Draga de muestreo | Océanos profundos | T3 | 1.525 / 1.145 | — |
| n_hadal_1 | Cámara de presión | Fosas abisales | T3 | 1.625 / 1.220 | — |
| n_registro | Registro científico final | Fosas abisales | T3 | 1.625 / 1.220 | 3240 / 2790 |


## 3. Por etapa

| Etapa | Nodos D.3 | D.3 £ / K | E.4 £ / K |
|---|---|---|---|
| Islas Británicas | 8 | £540 / 385 | £540 / 385 |
| Europa | 19 | £5.090 / 4.010 | £4.230 / 3.355 |
| Asia | 16 | £6.415 / 4.785 | £5.205 / 3.865 |
| África | 16 | £11.835 / 9.150 | £11.340 / 8.815 |
| Norteamérica | 11 | £9.655 / 7.740 | £10.840 / 8.745 |
| Sudamérica | 8 | £7.520 / 6.235 | £10.715 / 8.750 |
| Oceanía | 5 | £7.285 / 6.085 | £12.110 / 10.005 |
| Polos | 3 | £7.860 / 6.600 | £9.610 / 8.470 |
| Océanos | 4 | £13.615 / 9.425 | £21.810 / 16.820 |
| Océanos profundos | 2 | £8.325 / 6.945 | £6.800 / 5.800 |
| Fosas abisales | 2 | £3.250 / 2.440 | £3.240 / 2.790 |
| **Total** | 94 | **£81.390 / 63.800** | £96.440 / 77.800 |


- Coste de los 57 históricos: £53.455 / 42.845. Los 37 nuevos o sustituidos: £27.935 / 20.955 [A].
- Cadena obligatoria de acceso continental completa (14 nodos históricos): £37.415 / 32.305 [A]; no cambia.

## 4. Sensibilidad (para BAL-01E.5)

Aplicar ×0,7 y ×1,3 solo a los nodos recalculados (los nuevos y sustituidos, £24.300): totales £74.100 y £88.680 [A]. Los costes definitivos los evalúa Codex; esta propuesta no los fija.

## 5. Criterios de utilidad

Se valora la potencia, la frecuencia de aplicación, la duración del beneficio, las alternativas y los requisitos. Un efecto de coste o duración sobre una actividad frecuente (T3) vale más que una tirada en una modalidad ocasional (T2). Un beneficio que depende de una función aún inexistente (`n_exp_oc` depende de E.6) no debe comprarse antes de que exista.

## 6. Coordinación con BAL-01E.5

No se simulan costes (Codex lo hace en E.5). Si E.5 modifica la economía del Cuaderno, las investigaciones `n_metodo_1` y `n_series_1` deben revisarse junto con ella.
