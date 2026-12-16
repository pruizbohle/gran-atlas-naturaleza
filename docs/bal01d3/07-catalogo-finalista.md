# 07 · Catálogo finalista de 94 investigaciones

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Formato completo (20 campos obligatorios): [CSV](catalogo-finalista.csv) · [JSON](catalogo-finalista.json) · [Excel](catalogo-finalista.xlsx). La etapa es la de **compra**: se exige la primera visita efectiva a esa etapa.

Estado: 57 históricos (53 sin cambios de definición, 1 con el efecto ajustado y 3 reubicados; ver [02](02-auditoria-94.md)), 11 mejoras de E.4 (seis de automatización, cinco de rutas), 15 sustituidos y 11 nuevos.

### Islas Británicas (8)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| metodo_1 | Método de rastreo I | Automatización | 55 / 40 | — | Mantener | Intervalo (s) 3 |
| capacitacion_1 | Capacitación profesional I | Ayudantes | 65 / 55 | — | Mantener | +8 % relativo a probabilidad automática (se acumula con ayudantes hasta +45 %) |
| novato | Contratar ayudante novato | Ayudantes | 45 / 10 | — | Mantener | Añade 1 naturalista: +3 % relativo a encuentros automáticos por ayudante (máx. 10, bonificación combinada con  |
| astillero | Astillero básico | Expediciones | 150 / 90 | capacitacion_1 | Mantener | Desbloquea expediciones |
| cuaderno_1 | Cuaderno ilustrado | Métodos científicos | 20 / 20 | — | Mantener | +25% conocimiento por observación |
| rutas_1 | Cartografía naval I | Navegación | 180 / 150 | astillero | Mantener | Desbloquea nuevas rutas de expedición |
| prismaticos_1 | Prismáticos de latón | Observación | 25 / 20 | — | Mantener | +12 % relativo sobre probabilidad base manual (50 % → 56 %) |
| fondos_x1 | Fondos científicos I · ×1 | Sociedad | 0 / 0 | — | Mantener | Habilita el aporte básico £100 → 70 conocimiento en Sociedad |


### Europa (19)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| metodo_2 | Método de rastreo II | Automatización | 90 / 70 | metodo_1 | Mantener | Intervalo (s) 2.5 |
| n_auxiliar_0 | Ayudantes de la Sociedad | Ayudantes | 300 / 230 | novato;sociedad_1 | Mantener | Sube el tope de ayudantes de 2 a 4 |
| asia_1 | Cartografía de Asia | Cartografía | 800 / 650 | rutas_2 | Mantener | Desbloquea el acceso a Asia; cada región exige un prestigio mínimo acumulado, sin consumirlo |
| n_cart_as | Informes de viajeros del Oriente | Cartografía | 140 / 105 | rutas_1 | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales |
| censo_campo_1 | Censo poblacional I | Censos | 180 / 130 | cuaderno_1 | Mantener | ×2 avistamientos de la misma especie en búsquedas manuales. |
| n_equip_1 | Sastrería de campo · chaleco | Equipamiento | 345 / 260 | n_taller_1 | Sustituir | Habilita la receta `naturalist_vest` (ranura Torso) en el Taller. |
| casco_1 | Casco aligerado | Logística | 200 / 170 | astillero | Mantener | Reduce 15% el tiempo de viaje |
| n_taller_1 | Aprovechamiento de recortes | Logística | 345 / 260 | cuaderno_1 | Sustituir | Al fabricar una receta con 3 o más ingredientes comunes distintos se ahorra 1 unidad del ingrediente común de  |
| masto_1 | Mastozoología básica | Mastozoología | 85 / 65 | cuaderno_1 | Mantener | Peso relativo de mamíferos: poco común ×1,12, raro ×1,30 y muy raro ×1,10. |
| gabinete_1 | Gabinete de especímenes | Museología | 520 / 460 | sociedad_1 | Mantener | Habilita muestras de especies elegibles: 2 % por encuentro manual y 0,5 % por automático |
| n_museo_1 | Catalogación de vitrinas | Museología | 345 / 260 | gabinete_1 | Sustituir | +10 % del ingreso periódico de exposición de los conjuntos regionales completos expuestos. |
| n_metodo_1 | Estudio comparado de campo | Métodos científicos | 745 / 560 | cuaderno_1 | Nuevo | −15 % del coste en libras de las etapas II y III del Cuaderno. |
| rutas_2 | Cartografía naval II | Navegación | 320 / 260 | rutas_1 | Mantener | Desbloquea rutas avanzadas |
| prismaticos_2 | Lentes calibrados | Observación | 50 / 35 | prismaticos_1 | Mantener | +24 % relativo acumulado (50 % → 62 %, sin equipo) |
| ornito_1 | Ornitología básica | Ornitología | 85 / 65 | cuaderno_1 | Mantener | Peso relativo de aves: poco común ×1,12, raro ×1,30 y muy raro ×1,10. |
| paleontologia_1 | Paleontología básica | Paleontología | 100 / 70 | astillero | Ajustar efecto | Por viaje, tirada extra: 6 % fragmento fósil o 0,5 % diente (antes 24 % y 2,5 %). Propietarios previos conserv |
| grupos_1 | Observación en grupo I | Precisión | 90 / 70 | prismaticos_1 | Mantener | 10 % de registrar una segunda especie por búsqueda manual. |
| sociedad_1 | Gestión de subvenciones | Sociedad | 130 / 110 | cuaderno_1 | Mantener | +25% libras al solicitar subvención |
| sociedad_2 | Catálogo de notas | Sociedad | 220 / 180 | sociedad_1 | Mantener | +50% libras al canjear notas de campo |


### Asia (16)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| metodo_3 | Método de rastreo III | Automatización | 140 / 120 | metodo_2 | Mantener | Intervalo (s) 1.5 |
| capacitacion_2 | Capacitación profesional II | Ayudantes | 110 / 90 | capacitacion_1 | Mantener | +16 % relativo total por capacitación; comparte límite +45 % con ayudantes |
| n_auxiliar_1 | Auxiliares regionales | Ayudantes | 520 / 380 | capacitacion_2;n_auxiliar_0 | Mantener | Sube el tope de ayudantes de 4 a 6 |
| africa_1 | Estudios cartográficos de África | Cartografía | 1.200 / 900 | asia_1 | Mantener | Investiga África; requiere conservar el Mapa de África. Preparación acumulativa fabricada (no se consume): Brú |
| n_cart_af | Informes de las rutas caravaneras | Cartografía | 155 / 115 | n_caravana_1;asia_1 | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales |
| n_caravana_1 | Caravana regional | Comercio | 390 / 290 | — | Sustituir | −10 % del coste en libras de las rutas comerciales de 4 h y 8 h. |
| n_equip_2 | Sastrería de viaje · chaqueta | Equipamiento | 390 / 290 | n_equip_1 | Sustituir | Habilita la receta `exploration_jacket`. |
| etologia_1 | Etología básica | Etología | 100 / 75 | cuaderno_1 | Mantener | Detección del sexo por encuentro: manual 18 % → 24 %; automático 12 % → 15 %. |
| n_conducta_1 | Registro de conducta | Etología | 845 / 635 | etologia_1 | Nuevo | +25 % relativo a la probabilidad de registrar una observación de alimentación en encuentros manuales. |
| n_herbario_1 | Herbario de campo | Expediciones | 390 / 290 | astillero | Nuevo | +1 tirada de material vegetal en las expediciones de modo botánica. |
| flota_1 | Segundo destacamento | Logística | 260 / 220 | rutas_1 | Mantener | Permite una expedición adicional simultánea |
| n_logistica_1 | Aprovisionamiento por mayor | Logística | 845 / 635 | astillero | Nuevo | −10 % del coste en libras de las expediciones en modo normal. |
| economia_museo_1 | Economía científica del Museo | Museología | 260 / 180 | gabinete_1 | Mantener | Aumenta en 15 % el ingreso periódico de exposiciones. |
| n_paleo_cons | Conservación de campo | Paleontología | 390 / 290 | paleontologia_1 | Nuevo | Los fragmentos fósiles hallados antes de visitar Norteamérica se guardan en una reserva (hasta 20) y se entreg |
| grupos_2 | Observación en grupo II | Precisión | 170 / 125 | grupos_1 | Mantener | 20 % de registrar una segunda especie por búsqueda manual. |
| fondos_x10 | Fondos científicos II · ×10 | Sociedad | 250 / 150 | fondos_x1 | Mantener | Permite aportes de £1.000 → 700 conocimiento en una operación |


### África (16)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| metodo_4 | Método de rastreo IV | Automatización | 220 / 180 | metodo_3 | Mantener | Intervalo (s) 1 |
| n_auxiliar_2 | Ayudantes de campo africanos | Ayudantes | 540 / 405 | n_auxiliar_1 | Mantener | Sube el tope de ayudantes de 6 a 8 |
| norteamerica_1 | Cartografía de Norteamérica | Cartografía | 2.800 / 2.400 | nuevo_mundo_1 | Mantener | Habilita Norteamérica; requiere mapa completo y navegación atlántica. Preparación acumulativa fabricada (no se |
| censo_campo_2 | Censo poblacional II | Censos | 430 / 340 | censo_campo_1 | Mantener | ×3 avistamientos de la misma especie en búsquedas manuales. |
| n_equip_3 | Sastrería impermeable | Equipamiento | 435 / 325 | n_equip_2 | Sustituir | Habilita la receta `waterproof_coat`. |
| etologia_2 | Etología media | Etología | 235 / 185 | etologia_1 | Mantener | Detección de sexo: manual 27 %, automático 16,5 %; variantes especiales 1 % → 1,5 %. |
| herpeto_1 | Herpetología básica | Herpetología | 85 / 65 | cuaderno_1 | Reubicar | Peso relativo de reptiles y anfibios: poco común ×1,12, raro ×1,30 y muy raro ×1,10. |
| masto_2 | Mastozoología media | Mastozoología | 185 / 155 | masto_1 | Mantener | Peso relativo de mamíferos: poco común ×1,25, raro ×1,65 y muy raro ×1,45. |
| nuevo_mundo_1 | Navegación al Nuevo Mundo | Navegación | 2.200 / 1.800 | africa_1 | Mantener | Permite viajes atlánticos, exige Cuadrante transatlántico. |
| n_turnos_1 | Guardias nocturnas | Observación | 940 / 705 | prismaticos_2 | Nuevo | +15 % relativo a la probabilidad de encuentro en búsquedas manuales del turno nocturno. |
| grupos_3 | Observación en grupo III | Precisión | 300 / 240 | grupos_2 | Mantener | 25 % de dos especies y 5 % de tres especies por búsqueda manual. |
| n_prosp_1 | Muestreo sistemático | Prospecciones | 435 / 325 | — | Sustituir | +1 tirada de material en las prospecciones regional y geológica. |
| n_prosp_2 | Perfilado geológico | Prospecciones | 940 / 705 | n_prosp_1 | Sustituir | −15 % de duración en prospecciones geológica y especializada. |
| relictos_1 | Archivos de historia natural | Prospecciones | 340 / 250 | gabinete_1 | Mantener | Permite dos prospecciones simultáneas y un indicio adicional al recogerlas. Al investigar, registra un indicio |
| relictos_2 | Rastreo de poblaciones singulares | Prospecciones | 550 / 420 | relictos_1;etologia_1 | Mantener | Duplica la probabilidad de hallar indicios en Campo. Al investigar, registra un indicio si hay un expediente a |
| fondos_x100 | Fondos científicos III · ×100 | Sociedad | 1.200 / 650 | fondos_x10 | Mantener | Permite aportes de £10.000 → 7.000 conocimiento en una operación |


### Norteamérica (11)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| grupos_auto_1 | Patrullas de observación | Automatización | 640 / 490 | grupos_3;metodo_2 | Mantener | Permite grupos automáticos: 12 % de dos especies y 2 % de tres (si hay suficientes). |
| metodo_5 | Método de rastreo 5 | Automatización | 480 / 360 | metodo_4 | Mantener | Intervalo (s) 0.75 |
| n_auxiliar_3 | Naturalistas de la frontera | Ayudantes | 945 / 720 | n_auxiliar_2 | Mantener | Tope de ayudantes de 8 a 10 |
| n_cart_sa | Cartas del istmo | Cartografía | 190 / 140 | norteamerica_1 | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales |
| sudamerica_1 | Cartografía de Sudamérica | Cartografía | 3.400 / 3.000 | norteamerica_1 | Mantener | Extiende la cartografía del Nuevo Mundo hacia el sur. Cada región exige prestigio acumulado, sin consumirlo. P |
| n_equip_4 | Equipo de expedición avanzada | Equipamiento | 1.040 / 780 | n_equip_3 | Sustituir | Habilita la receta `advanced_expedition_coat`. |
| n_series_1 | Series de observación | Métodos científicos | 1.040 / 780 | censo_campo_2 | Nuevo | Los avistamientos de especies ya publicadas (etapa V) otorgan +25 % de conocimiento. |
| excavaciones_1 | Excavaciones coordinadas | Paleontología | 255 / 205 | paleontologia_1 | Mantener | Permite 2 yacimientos simultáneos y añade 1 fragmento fósil garantizado en cada excavación. |
| n_montaje_na | Piezas compartidas | Paleontología | 1.040 / 780 | preparacion_fosiles_1 | Sustituir | −15 % de fragmentos fósiles necesarios por reconstrucción (redondeo hacia arriba, mínimo 1 por pieza). |
| paleontologia_2 | Paleontología media | Paleontología | 195 / 145 | paleontologia_1 | Mantener | Por viaje, tirada extra: 38 % fragmento, 8 % diente o 1,2 % cráneo. |
| preparacion_fosiles_1 | Laboratorio de fósiles | Paleontología | 430 / 340 | excavaciones_1;paleontologia_2 | Mantener | Añade 10 puntos porcentuales a huellas fosilizadas y 5 puntos a garras fósiles en excavaciones. |


### Sudamérica (8)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| censo_auto_1 | Censo automatizado | Automatización | 780 / 590 | censo_campo_2;metodo_3 | Mantener | Autoriza censos automáticos ×2, con límite por especie y hora. |
| metodo_6 | Método de rastreo 6 | Automatización | 850 / 640 | metodo_5 | Mantener | Intervalo (s) 0.5 |
| n_cart_oc | Cartas del Pacífico | Cartografía | 210 / 160 | sudamerica_1 | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales |
| oceania_1 | Cartografía de Oceanía | Cartografía | 3.800 / 3.400 | sudamerica_1 | Mantener | Rutas del Pacífico; prestigio acumulado, sin consumirlo. Preparación acumulativa fabricada (no se consume): Br |
| herpeto_2 | Herpetología media | Herpetología | 185 / 155 | herpeto_1 | Mantener | Peso relativo de reptiles y anfibios: poco común ×1,25, raro ×1,65 y muy raro ×1,45. |
| ornito_2 | Ornitología media | Ornitología | 185 / 155 | ornito_1 | Mantener | Peso relativo de aves: poco común ×1,25, raro ×1,65 y muy raro ×1,45. |
| paleontologia_3 | Paleontología avanzada | Paleontología | 370 / 280 | paleontologia_2 | Mantener | Por viaje, tirada extra: 52 % fragmento, 12 % diente o 2,5 % cráneo. |
| n_prosp_3 | Prospección dirigida | Prospecciones | 1.140 / 855 | n_prosp_2 | Sustituir | En la prospección especializada se elige una familia de coleccionables; la primera tirada usa peso ×2 para esa |


### Oceanía (5)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| n_cart_po | Cartas polares | Cartografía | 230 / 170 | oceania_1 | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales |
| n_exp_oc | Provisiones de largo recorrido | Expediciones | 1.235 / 925 | oceania_1 | Sustituir | −20 % del coste en libras de las modalidades Nocturna y Largo recorrido (BAL-01E.6). |
| n_isla_1 | Estudio de islas | Expediciones | 1.235 / 925 | oceania_1 | Nuevo | +1 tirada de material en las expediciones a las rutas del Pacífico. |
| polos_1 | Exploración de las regiones polares | Expediciones | 4.500 / 4.000 | oceania_1 | Mantener | Ártico y Antártida: sectores separados. Requiere las cinco preparaciones fabricadas, sin consumirlas. Cartogra |
| ictio_1 | Ictiología básica | Ictiología | 85 / 65 | cuaderno_1 | Reubicar | Peso relativo de peces: poco común ×1,12, raro ×1,30 y muy raro ×1,10. |


### Polos (3)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| n_polo_equip | Campamento polar | Equipamiento | 1.330 / 1.000 | polos_1 | Sustituir | −15 % de duración en las expediciones polares (`polar`, `antarctic`). |
| n_hielo_1 | Provisiones polares | Logística | 1.330 / 1.000 | polos_1 | Nuevo | −15 % del coste en libras de las expediciones polares (`polar`, `antarctic`). |
| mares_superficiales_1 | Navegación de mares superficiales | Oceanografía | 5.200 / 4.600 | polos_1 | Mantener | Doce sectores de superficie; requiere las cinco preparaciones acreditadas. Se reutiliza el Cuadrante transatlá |


### Océanos (4)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| ictio_2 | Ictiología media | Ictiología | 185 / 155 | ictio_1 | Reubicar | Peso relativo de peces: poco común ×1,25, raro ×1,65 y muy raro ×1,45. |
| exploracion_profunda_1 | Sondeo y muestreo de océanos profundos | Oceanografía | 6.000 / 5.200 | mares_superficiales_1 | Mantener | Red vertical, cabo graduado y examen de muestras; no observación directa desde cubierta. Requiere equipo de so |
| n_ocean_1 | Muestreo de superficie | Oceanografía | 1.430 / 1.070 | mares_superficiales_1 | Sustituir | +1 tirada de muestra en las expediciones oceanográficas de superficie. |
| fondos_x1000 | Fondos científicos IV · ×1000 | Sociedad | 6.000 / 3.000 | fondos_x100 | Mantener | Permite aportes de £100.000 → 70.000 conocimiento en una operación |


### Océanos profundos (2)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| exploracion_abisal_1 | Sondeo extraordinario de fosas | Oceanografía | 6.800 / 5.800 | exploracion_profunda_1 | Mantener | Planicie abisal y sectores hadales separados. Reutiliza el equipo de sondeo. Las reconstrucciones hadales son  |
| n_dragado_1 | Draga de muestreo | Oceanografía | 1.525 / 1.145 | exploracion_profunda_1 | Nuevo | −20 % de duración en operaciones de sondeo profundo. |


### Fosas abisales (2)

| Id | Nombre | Familia | Coste £ / K | Dependencias | Clase | Efecto |
|---|---|---|---|---|---|---|
| n_hadal_1 | Cámara de presión | Oceanografía | 1.625 / 1.220 | exploracion_abisal_1 | Nuevo | +1 tirada de muestra en los sondeos hadales. |
| n_registro | Registro científico final | Sociedad | 1.625 / 1.220 | exploracion_abisal_1 | Sustituir | Hito único: publica el registro abisal; +2 de prestigio una sola vez. |

