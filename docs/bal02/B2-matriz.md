# BAL-02 B2 · Matriz de las 97 investigaciones

Generada con `node scripts/bal02-b2-matrix.cjs`. 83 operativas, 14 pendientes de bloques posteriores; 39 incorporadas en B2. Para cada operativa: rechazo sin recursos o sin visita (sin cargo), cargo igual al publicado, efecto observado; la recompra y la recarga se comprueban en `tests/bal02-b2.test.cjs`.

## Requisitos, costes y compatibilidad

| ID | Nombre | Etapa (visita) | £ | K | Dependencias | Objeto | Estado | Partidas anteriores |
|---|---|---|---|---|---|---|---|---|
| prismaticos_1 | Prismáticos de latón | 0 Islas Británicas | 25 | 20 | — | — | Operativa | Conserva ID y compra |
| prismaticos_2 | Lentes calibrados | 1 Europa | 50 | 35 | prismaticos_1 | — | Operativa | Conserva ID y compra |
| cuaderno_1 | Cuaderno ilustrado | 0 Islas Británicas | 20 | 20 | — | — | Operativa | Conserva ID y compra |
| metodo_1 | Método de rastreo I | 0 Islas Británicas | 55 | 40 | — | — | Operativa | Conserva ID y compra |
| metodo_2 | Método de rastreo II | 1 Europa | 90 | 70 | metodo_1 | — | Operativa | Conserva ID y compra |
| metodo_3 | Método de rastreo III | 2 Asia | 650 | 2400 | metodo_2 | — | Operativa | Precio nuevo; la compra previa se conserva |
| metodo_4 | Método de rastreo IV | 3 África | 220 | 180 | metodo_3 | — | Operativa | Se acredita con autoTier 3 |
| novato | Contratar ayudante novato | 0 Islas Británicas | 45 | 10 | — | — | Operativa | Conserva ID y compra |
| capacitacion_1 | Capacitación profesional I | 0 Islas Británicas | 65 | 55 | — | — | Operativa | Conserva ID y compra |
| capacitacion_2 | Capacitación profesional II | 2 Asia | 110 | 90 | capacitacion_1 | — | Operativa | Conserva ID y compra |
| astillero | Astillero básico | 0 Islas Británicas | 150 | 90 | capacitacion_1 | — | Operativa | Conserva ID y compra |
| sociedad_1 | Gestión de subvenciones | 1 Europa | 130 | 110 | cuaderno_1 | — | Operativa | Conserva ID y compra |
| sociedad_2 | Catálogo de notas | 1 Europa | 220 | 180 | sociedad_1 | — | Operativa | Conserva ID y compra |
| rutas_1 | Cartografía naval I | 0 Islas Británicas | 180 | 150 | astillero | — | Operativa | Conserva ID y compra |
| rutas_2 | Cartografía naval II | 1 Europa | 320 | 260 | rutas_1 | — | Operativa | Conserva ID y compra |
| casco_1 | Casco aligerado | 1 Europa | 200 | 170 | astillero | — | Operativa | Conserva ID y compra |
| flota_1 | Segundo destacamento | 2 Asia | 500 | 900 | rutas_1 | — | Operativa | Precio nuevo; la compra previa se conserva |
| gabinete_1 | Gabinete de especímenes | 1 Europa | 520 | 460 | sociedad_1 | — | Operativa | Conserva ID y compra |
| asia_1 | Cartografía de Asia | 1 Europa | 800 | 650 | rutas_2 | asia_map | Operativa | Conserva ID y compra |
| fondos_x1 | Fondos científicos I · ×1 | 0 Islas Británicas | 0 | 0 | — | — | Operativa | Se acredita si la partida ya tenía descubrimientos |
| fondos_x10 | Fondos científicos II · ×10 | 2 Asia | 250 | 150 | fondos_x1 | — | Operativa | Conserva ID y compra |
| fondos_x100 | Fondos científicos III · ×100 | 3 África | 1200 | 650 | fondos_x10 | — | Operativa | Conserva ID y compra |
| fondos_x1000 | Fondos científicos IV · ×1000 | 8 Océanos | 6000 | 3000 | fondos_x100 | — | Operativa | Conserva ID y compra |
| africa_1 | Estudios cartográficos de África | 2 Asia | 1200 | 900 | asia_1 | africa_map | Operativa | Conserva ID y compra |
| nuevo_mundo_1 | Navegación al Nuevo Mundo | 3 África | 2200 | 1800 | africa_1 | oceanic_quadrant | Operativa | Conserva ID y compra |
| norteamerica_1 | Cartografía de Norteamérica | 3 África | 2800 | 2400 | nuevo_mundo_1 | north_america_map | Operativa | Conserva ID y compra |
| sudamerica_1 | Cartografía de Sudamérica | 4 Norteamérica | 3400 | 3000 | norteamerica_1 | — | Operativa | Conserva ID y compra |
| oceania_1 | Cartografía de Oceanía | 5 Sudamérica | 3800 | 3400 | sudamerica_1 | — | Operativa | Conserva ID y compra |
| grupos_1 | Observación en grupo I | 1 Europa | 90 | 70 | prismaticos_1 | — | Operativa | Conserva ID y compra |
| grupos_2 | Observación en grupo II | 2 Asia | 170 | 125 | grupos_1 | — | Operativa | Conserva ID y compra |
| grupos_3 | Observación en grupo III | 3 África | 300 | 240 | grupos_2 | — | Operativa | Conserva ID y compra |
| censo_campo_1 | Censo poblacional I | 1 Europa | 180 | 130 | cuaderno_1 | — | Operativa | Conserva ID y compra |
| censo_campo_2 | Censo poblacional II | 3 África | 430 | 340 | censo_campo_1 | — | Operativa | Conserva ID y compra |
| grupos_auto_1 | Patrullas de observación | 4 Norteamérica | 640 | 490 | grupos_3, metodo_2 | — | Operativa | Conserva ID y compra |
| censo_auto_1 | Censo automatizado | 5 Sudamérica | 780 | 590 | censo_campo_2, metodo_3 | — | Operativa | Conserva ID y compra |
| masto_1 | Mastozoología básica | 1 Europa | 85 | 65 | cuaderno_1 | — | Operativa | Conserva ID y compra |
| masto_2 | Mastozoología media | 3 África | 185 | 155 | masto_1 | — | Operativa | Conserva ID y compra |
| ornito_1 | Ornitología básica | 1 Europa | 85 | 65 | cuaderno_1 | — | Operativa | Conserva ID y compra |
| ornito_2 | Ornitología media | 5 Sudamérica | 185 | 155 | ornito_1 | — | Operativa | Conserva ID y compra |
| herpeto_1 | Herpetología básica | 3 África | 85 | 65 | cuaderno_1 | — | Operativa | Conserva ID y compra |
| herpeto_2 | Herpetología media | 5 Sudamérica | 185 | 155 | herpeto_1 | — | Operativa | Conserva ID y compra |
| ictio_1 | Ictiología básica | 6 Oceanía | 85 | 65 | cuaderno_1 | — | Operativa | Conserva ID y compra |
| ictio_2 | Ictiología media | 8 Océanos | 185 | 155 | ictio_1 | — | Operativa | Conserva ID y compra |
| etologia_1 | Etología básica | 2 Asia | 100 | 75 | cuaderno_1 | — | Operativa | Conserva ID y compra |
| etologia_2 | Etología media | 3 África | 235 | 185 | etologia_1 | — | Operativa | Conserva ID y compra |
| paleontologia_1 | Paleontología básica | 1 Europa | 100 | 70 | astillero | — | Operativa | Conserva ID y compra |
| paleontologia_2 | Paleontología media | 4 Norteamérica | 195 | 145 | paleontologia_1 | — | Operativa | Conserva ID y compra |
| paleontologia_3 | Paleontología avanzada | 5 Sudamérica | 370 | 280 | paleontologia_2 | — | Operativa | Conserva ID y compra |
| economia_museo_1 | Economía científica del Museo | 2 Asia | 420 | 1200 | gabinete_1 | — | Operativa | Precio nuevo; la compra previa se conserva |
| excavaciones_1 | Excavaciones coordinadas | 4 Norteamérica | 255 | 205 | paleontologia_1 | — | Operativa | Conserva ID y compra |
| preparacion_fosiles_1 | Laboratorio de fósiles | 4 Norteamérica | 430 | 340 | excavaciones_1, paleontologia_2 | — | Operativa | Conserva ID y compra |
| relictos_1 | Archivos de historia natural | 3 África | 340 | 250 | gabinete_1 | — | Operativa | Conserva ID y compra |
| relictos_2 | Rastreo de poblaciones singulares | 3 África | 550 | 420 | relictos_1, etologia_1 | — | Operativa | Conserva ID y compra |
| n_auxiliar_0 | Ayudantes de la Sociedad | 1 Europa | 300 | 230 | novato, sociedad_1 | — | Operativa | Se acredita según ayudantes ya contratados |
| n_auxiliar_1 | Auxiliares regionales | 2 Asia | 520 | 380 | capacitacion_2, n_auxiliar_0 | — | Operativa | Se acredita según ayudantes ya contratados |
| n_auxiliar_2 | Ayudantes de campo africanos | 3 África | 540 | 405 | n_auxiliar_1 | — | Operativa | Se acredita según ayudantes ya contratados |
| n_auxiliar_3 | Naturalistas de la frontera | 4 Norteamérica | 945 | 720 | n_auxiliar_2 | — | Operativa | Se acredita según ayudantes ya contratados |
| metodo_5 | Método de rastreo 5 | 4 Norteamérica | 480 | 360 | metodo_4 | — | Operativa | Se acredita con autoTier ≥4 |
| metodo_6 | Método de rastreo 6 | 5 Sudamérica | 850 | 640 | metodo_5 | — | Operativa | Se acredita con autoTier ≥4 |
| n_turnos_1 | Guardias nocturnas | 3 África | 940 | 705 | prismaticos_2 | — | Operativa | Nuevo |
| n_series_1 | Series de observación | 4 Norteamérica | 1040 | 780 | censo_campo_2 | — | Pendiente B8 | Nuevo |
| n_metodo_1 | Estudio comparado de campo | 1 Europa | 745 | 560 | cuaderno_1 | — | Operativa | Nuevo |
| n_conducta_1 | Registro de conducta | 2 Asia | 845 | 635 | etologia_1 | — | Operativa | Nuevo |
| d4_campanas | Campañas regionales | 1 Europa | 345 | 260 | astillero | — | Pendiente B4 | Nuevo |
| d4_largo | Travesías de largo recorrido | 4 Norteamérica | 1040 | 780 | n_logistica_1 | — | Pendiente B4 | Nuevo |
| d4_gran | Grandes expediciones científicas | 5 Sudamérica | 2100 | 1575 | d4_largo | — | Pendiente B4 | Nuevo |
| n_logistica_1 | Aprovisionamiento por mayor | 2 Asia | 845 | 635 | astillero, d4_campanas | — | Pendiente B4 | Nuevo |
| n_cart_as | Informes de viajeros del Oriente | 1 Europa | 140 | 105 | rutas_1 | — | Pendiente B4 | Nuevo |
| n_cart_af | Informes de las rutas caravaneras | 2 Asia | 155 | 115 | n_caravana_1, asia_1 | — | Pendiente B4 | Nuevo |
| n_cart_sa | Cartas del istmo | 4 Norteamérica | 190 | 140 | norteamerica_1 | — | Pendiente B4 | Nuevo |
| n_cart_oc | Cartas del Pacífico | 5 Sudamérica | 210 | 160 | sudamerica_1 | — | Pendiente B4 | Nuevo |
| n_cart_po | Cartas polares | 6 Oceanía | 230 | 170 | oceania_1 | — | Pendiente B4 | Nuevo |
| n_caravana_1 | Caravana regional | 2 Asia | 390 | 290 | — | — | Operativa | Nuevo |
| n_herbario_1 | Herbario de campo | 2 Asia | 390 | 290 | astillero | — | Operativa | Nuevo |
| n_exp_oc | Provisiones de largo recorrido | 6 Oceanía | 1235 | 925 | oceania_1 | — | Operativa | Nuevo |
| n_isla_1 | Estudio de islas | 6 Oceanía | 1235 | 925 | oceania_1 | — | Operativa | Nuevo |
| n_ocean_1 | Muestreo de superficie | 8 Océanos | 1430 | 1070 | mares_superficiales_1 | — | Operativa | Nuevo |
| n_polo_equip | Campamento polar | 7 Polos | 1330 | 1000 | polos_1 | — | Operativa | Nuevo |
| n_hielo_1 | Provisiones polares | 7 Polos | 1330 | 1000 | polos_1 | — | Operativa | Nuevo |
| n_dragado_1 | Draga de muestreo | 9 Océanos profundos | 1525 | 1145 | exploracion_profunda_1 | — | Operativa | Nuevo |
| n_hadal_1 | Cámara de presión | 10 Fosas abisales | 1625 | 1220 | exploracion_abisal_1 | — | Operativa | Nuevo |
| n_museo_1 | Catalogación de vitrinas | 1 Europa | 345 | 260 | gabinete_1 | — | Operativa | Nuevo |
| n_paleo_cons | Conservación de campo | 2 Asia | 390 | 290 | paleontologia_1 | — | Operativa | Nuevo |
| n_montaje_na | Piezas compartidas | 4 Norteamérica | 1040 | 780 | preparacion_fosiles_1 | — | Operativa | Nuevo |
| n_prosp_1 | Muestreo sistemático | 3 África | 435 | 325 | — | — | Operativa | Nuevo |
| n_prosp_2 | Perfilado geológico | 3 África | 940 | 705 | n_prosp_1 | — | Operativa | Nuevo |
| n_prosp_3 | Prospección dirigida | 5 Sudamérica | 1140 | 855 | n_prosp_2 | — | Operativa | Nuevo |
| n_taller_1 | Aprovechamiento de recortes | 1 Europa | 345 | 260 | cuaderno_1 | — | Operativa | Nuevo |
| n_registro | Registro científico final | 10 Fosas abisales | 1625 | 1220 | exploracion_abisal_1 | — | Operativa | Nuevo |
| n_equip_1 | Sastrería · Chaleco de campo | 1 Europa | 345 | 260 | n_taller_1 | — | Pendiente B7 | Nuevo |
| n_equip_2 | Sastrería · Chaqueta de expedición | 2 Asia | 390 | 290 | n_equip_1 | — | Pendiente B7 | Nuevo |
| n_equip_3 | Sastrería · Casaca de investigador | 3 África | 435 | 325 | n_equip_2 | — | Pendiente B7 | Nuevo |
| n_equip_4 | Sastrería · Abrigo de explorador | 4 Norteamérica | 1040 | 780 | n_equip_3 | — | Pendiente B7 | Nuevo |
| polos_1 | Exploración de las regiones polares | 6 Oceanía | 4500 | 4000 | oceania_1 | — | Operativa | Conserva ID y compra |
| mares_superficiales_1 | Navegación de mares superficiales | 7 Polos | 5200 | 4600 | polos_1 | — | Operativa | Conserva ID y compra |
| exploracion_profunda_1 | Sondeo y muestreo de océanos profundos | 8 Océanos | 6000 | 5200 | mares_superficiales_1 | — | Operativa | Conserva ID y compra |
| exploracion_abisal_1 | Sondeo extraordinario de fosas | 9 Océanos profundos | 6800 | 5800 | exploracion_profunda_1 | — | Operativa | Conserva ID y compra |

## Descripción y efecto observado

| ID | Descripción | Sonda: antes → después |
|---|---|---|
| prismaticos_1 | +12 % relativo sobre probabilidad base manual (50 % → 56 %) | Probabilidad manual: 0.5 → 0.56 |
| prismaticos_2 | +24 % relativo acumulado (50 % → 62 %, sin equipo) | Probabilidad manual: 0.56 → 0.62 |
| cuaderno_1 | +25% conocimiento por observación | Multiplicador de conocimiento: 1 → 1.25 |
| metodo_1 | Búsqueda automática cada 3 s | Intervalo automático (s): 5 → 3 |
| metodo_2 | Búsqueda automática cada 2,5 s | Intervalo automático (s): 3 → 2.5 |
| metodo_3 | Búsqueda automática cada 1,5 s | Intervalo automático (s): 2.5 → 1.5 |
| metodo_4 | Búsqueda automática cada 1 s | Intervalo automático (s): 1.5 → 1 |
| novato | Añade 1 naturalista: +3 % relativo a encuentros automáticos por ayudante (tope según las investigaciones de ayudantes; bonificación combinada con capacitación limitada a +45 %) | Ayudantes: 1 → 2 |
| capacitacion_1 | +8 % relativo a probabilidad automática (se acumula con ayudantes hasta +45 %) | Probabilidad automática: 0.3914 → 0.42180000000000006 |
| capacitacion_2 | +16 % relativo total por capacitación; comparte límite +45 % con ayudantes | Probabilidad automática: 0.42180000000000006 → 0.4522 |
| astillero | Desbloquea expediciones | Astillero abierto: 0 → 1 |
| sociedad_1 | +25% libras al solicitar subvención | Importe de subvención: 60 → 75 |
| sociedad_2 | +50% libras al canjear notas de campo | Libras por canje de notas: 25 → 38 |
| rutas_1 | Desbloquea nuevas rutas de expedición | Nivel de rutas: 0 → 1 |
| rutas_2 | Desbloquea rutas avanzadas | Nivel de rutas: 1 → 2 |
| casco_1 | Reduce 15% el tiempo de viaje | Duración de viaje de 900 s: 900 → 765 |
| flota_1 | Permite una expedición adicional simultánea | Expediciones simultáneas base: 2 → 3 |
| gabinete_1 | Habilita muestras de especies elegibles: 2 % por encuentro manual y 0,5 % por automático | Muestras de especies: 0 → 1 |
| asia_1 | Desbloquea el acceso a Asia; cada región exige un prestigio mínimo acumulado, sin consumirlo | Acceso a Asia (indicador/región): false/false → true/true |
| fondos_x1 | Habilita el aporte básico £100 → 70 conocimiento en Sociedad | Conocimiento por aporte ×1: 0 → 70 |
| fondos_x10 | Permite aportes de £1.000 → 700 conocimiento en una operación | Conocimiento por aporte ×10: 0 → 700 |
| fondos_x100 | Permite aportes de £10.000 → 7.000 conocimiento en una operación | Conocimiento por aporte ×100: 0 → 7000 |
| fondos_x1000 | Permite aportes de £100.000 → 70.000 conocimiento en una operación | Conocimiento por aporte ×1000: 0 → 70000 |
| africa_1 | Investiga África; requiere conservar el Mapa de África. Preparación acumulativa fabricada (no se consume): Brújula de latón. | Acceso a África: false/false → true/true |
| nuevo_mundo_1 | Permite viajes atlánticos, exige Cuadrante transatlántico. | Navegación atlántica: false → 1 |
| norteamerica_1 | Habilita Norteamérica; requiere mapa completo y navegación atlántica. Preparación acumulativa fabricada (no se consume): Brújula de latón, Cuadrante transatlántico. | Acceso a Norteamérica: false/false → true/true |
| sudamerica_1 | Extiende la cartografía del Nuevo Mundo hacia el sur. Cada región exige prestigio acumulado, sin consumirlo. Preparación acumulativa fabricada (no se consume): Brújula de latón, Cuadrante transatlántico, Catalejo de precisión. Cartografía permanente: Mapa de Sudamérica. Los accesos históricos reconocidos se conservan; no se consumen mapas. | Acceso a Sudamérica: false/false → true/true |
| oceania_1 | Rutas del Pacífico; prestigio acumulado, sin consumirlo. Preparación acumulativa fabricada (no se consume): Brújula de latón, Cuadrante transatlántico, Catalejo de precisión, Sombrero académico. Cartografía permanente: Mapa de Oceanía. Los accesos históricos reconocidos se conservan; no se consumen mapas. | Acceso a Oceanía: false/false → true/true |
| grupos_1 | 10 % de registrar una segunda especie por búsqueda manual. | Especies por búsqueda manual: 1/1/1/1/1 → 2/1/1/1/1 |
| grupos_2 | 20 % de registrar una segunda especie por búsqueda manual. | Especies por búsqueda manual: 2/1/1/1/1 → 2/2/1/1/1 |
| grupos_3 | 25 % de dos especies y 5 % de tres especies por búsqueda manual. | Especies por búsqueda manual: 2/2/1/1/1 → 3/2/2/2/1 |
| censo_campo_1 | ×2 avistamientos de la misma especie en búsquedas manuales. | Censo manual: 1 → 2 |
| censo_campo_2 | ×3 avistamientos de la misma especie en búsquedas manuales. | Censo manual: 2 → 3 |
| grupos_auto_1 | Permite grupos automáticos: 12 % de dos especies y 2 % de tres (si hay suficientes). | Especies por búsqueda automática: 1/1/1 → 3/2/1 |
| censo_auto_1 | Autoriza censos automáticos ×2, con límite por especie y hora. | Censo automático: 1 → 2 |
| masto_1 | Peso relativo de mamíferos: poco común ×1,12, raro ×1,30 y muy raro ×1,10. | Peso de especie rara: 1.8 → 2.34 |
| masto_2 | Peso relativo de mamíferos: poco común ×1,25, raro ×1,65 y muy raro ×1,45. | Peso de especie rara: 2.34 → 2.97 |
| ornito_1 | Peso relativo de aves: poco común ×1,12, raro ×1,30 y muy raro ×1,10. | Peso de especie rara: 1.8 → 2.34 |
| ornito_2 | Peso relativo de aves: poco común ×1,25, raro ×1,65 y muy raro ×1,45. | Peso de especie rara: 2.34 → 2.97 |
| herpeto_1 | Peso relativo de reptiles y anfibios: poco común ×1,12, raro ×1,30 y muy raro ×1,10. | Peso de especie rara: 1.8 → 2.34 |
| herpeto_2 | Peso relativo de reptiles y anfibios: poco común ×1,25, raro ×1,65 y muy raro ×1,45. | Peso de especie rara: 2.34 → 2.97 |
| ictio_1 | Peso relativo de peces: poco común ×1,12, raro ×1,30 y muy raro ×1,10. | Peso de especie rara: 1.8 → 2.34 |
| ictio_2 | Peso relativo de peces: poco común ×1,25, raro ×1,65 y muy raro ×1,45. | Peso de especie rara: 2.34 → 2.97 |
| etologia_1 | Detección del sexo por encuentro: manual 18 % → 24 %; automático 12 % → 15 %. | Nivel de etología: 0 → 1 |
| etologia_2 | Detección de sexo: manual 27 %, automático 16,5 %; variantes especiales 1 % → 1,5 %. | Nivel de etología: 1 → 2 |
| paleontologia_1 | Por viaje, tirada extra: 24 % fragmento fósil o 2,5 % diente (además del botín habitual). | Botín de viaje con seis tiradas: map_fragment+1&fossil_skull+1&brass_shard+1&fossil_amber+1&BOT-01+1/map_fragment+1&brass_shard+1&fossil_tooth+1&PIG-05+1/fossil_tooth+1&parchment_scrap+1&carved_wood+1&CON-02+1/// → map_fragment+1&fossil_skull+1&fossil_tooth+1&brass_shard+1&fossil_amber+1&BOT-01+1/map_fragment+1&fossil_tooth+1&brass_shard+1&fossil_fragment+1&PIG-05+1/fossil_tooth+1&fossil_fragment+1&parchment_scrap+1&carved_wood+1&CON-02+1/// |
| paleontologia_2 | Por viaje, tirada extra: 38 % fragmento, 8 % diente o 1,2 % cráneo. | Botín de viaje con seis tiradas: map_fragment+1&fossil_skull+1&fossil_tooth+1&brass_shard+1&fossil_amber+1&BOT-01+1/map_fragment+1&fossil_tooth+1&brass_shard+1&fossil_fragment+1&PIG-05+1/fossil_tooth+1&fossil_fragment+1&parchment_scrap+1&carved_wood+1&CON-02+1/// → map_fragment+1&fossil_skull+2&brass_shard+1&fossil_amber+1&BOT-01+1/map_fragment+1&brass_shard+1&fossil_tooth+1&fossil_fragment+1&PIG-05+1/fossil_tooth+1&fossil_fragment+1&parchment_scrap+1&carved_wood+1&CON-02+1/fossil_fragment+1// |
| paleontologia_3 | Por viaje, tirada extra: 52 % fragmento, 12 % diente o 2,5 % cráneo. | Botín de viaje con seis tiradas: map_fragment+1&fossil_skull+2&brass_shard+1&fossil_amber+1&BOT-01+1/map_fragment+1&brass_shard+1&fossil_tooth+1&fossil_fragment+1&PIG-05+1/fossil_tooth+1&fossil_fragment+1&parchment_scrap+1&carved_wood+1&CON-02+1/fossil_fragment+1// → map_fragment+1&fossil_skull+2&brass_shard+1&fossil_amber+1&BOT-01+1/map_fragment+1&brass_shard+1&fossil_tooth+2&PIG-05+1/fossil_tooth+1&parchment_scrap+1&fossil_fragment+1&carved_wood+1&CON-02+1/fossil_fragment+1/fossil_fragment+1/ |
| economia_museo_1 | Aumenta en 15 % el ingreso periódico de exposiciones. | Ingreso animal £/min: 0.24 → 0.276 |
| excavaciones_1 | Permite 2 yacimientos simultáneos y añade 1 fragmento fósil garantizado en cada excavación. | Excavaciones base simultáneas: 1 → 2 |
| preparacion_fosiles_1 | Añade 10 puntos porcentuales a huellas fosilizadas y 5 puntos a garras fósiles en excavaciones. | Preparación de huellas y garras: 0 → 1 |
| relictos_1 | Permite dos prospecciones simultáneas y un indicio adicional al recogerlas. Al investigar, registra un indicio si hay un expediente accesible. | Prospecciones documentales base: 1 → 2 |
| relictos_2 | Duplica la probabilidad de hallar indicios en Campo. Al investigar, registra un indicio si hay un expediente accesible. | Indicios en Campo: 0 → 1 |
| n_auxiliar_0 | Permite contratar hasta 4 ayudantes (antes 2). | Tope de ayudantes: 2 → 4 |
| n_auxiliar_1 | Permite contratar hasta 6 ayudantes. | Tope de ayudantes: 4 → 6 |
| n_auxiliar_2 | Permite contratar hasta 8 ayudantes. | Tope de ayudantes: 6 → 8 |
| n_auxiliar_3 | Permite contratar hasta 10 ayudantes. | Tope de ayudantes: 8 → 10 |
| metodo_5 | Búsqueda automática cada 0,75 s. | Intervalo automático (s): 1 → 0.75 |
| metodo_6 | Búsqueda automática cada 0,5 s. | Intervalo automático (s): 0.75 → 0.5 |
| n_turnos_1 | +15 % relativo a la probabilidad de encuentro en búsquedas manuales nocturnas. | Probabilidad manual de noche: 0.62 → 0.713 |
| n_series_1 | Series de observación tras publicar. | No se cobra: En preparación: su función aún no está disponible |
| n_metodo_1 | −15 % del coste en libras de las etapas II y III del Cuaderno. | £ de etapa II/III: 50/100 → 43/85 |
| n_conducta_1 | +25 % relativo a la probabilidad de observar alimentación en encuentros manuales. | Alimentación observada con tirada 0,13: 0 → 1 |
| d4_campanas | Modalidad Estudio local en el Astillero. | No se cobra: En preparación: su función aún no está disponible |
| d4_largo | Modalidad Travesía de largo recorrido en el Astillero. | No se cobra: En preparación: su función aún no está disponible |
| d4_gran | Modalidad Gran expedición científica en el Astillero. | No se cobra: En preparación: su función aún no está disponible |
| n_logistica_1 | Aprovisionamiento por mayor y campaña extendida. | No se cobra: En preparación: su función aún no está disponible |
| n_cart_as | Ruta cartográfica dirigida hacia Asia. | No se cobra: En preparación: su función aún no está disponible |
| n_cart_af | Ruta cartográfica dirigida hacia África. | No se cobra: En preparación: su función aún no está disponible |
| n_cart_sa | Ruta cartográfica dirigida hacia Sudamérica. | No se cobra: En preparación: su función aún no está disponible |
| n_cart_oc | Ruta cartográfica dirigida hacia Oceanía. | No se cobra: En preparación: su función aún no está disponible |
| n_cart_po | Ruta cartográfica dirigida hacia las regiones polares. | No se cobra: En preparación: su función aún no está disponible |
| n_caravana_1 | −10 % del coste en libras de las rutas comerciales de 4 h y 8 h. | £ de rutas de 4 y 8 h: 120/280 → 108/252 |
| n_herbario_1 | Una flor prensada adicional al completar la Misión a los Alpes. | Botín de los Alpes: map_fragment+1&fossil_skull+1&brass_shard+1&fossil_amber+1&BOT-01+1/map_fragment+1&brass_shard+1&fossil_tooth+1&PIG-04+1/fossil_tooth+1&parchment_scrap+1&carved_wood+1&MET-14+1/// → map_fragment+1&fossil_skull+1&brass_shard+1&fossil_amber+1&pressed_flower+1&BOT-01+1/map_fragment+1&brass_shard+1&pressed_flower+1&fossil_tooth+1&PIG-04+1/pressed_flower+1&fossil_tooth+1&parchment_scrap+1&carved_wood+1&MET-14+1/pressed_flower+1/pressed_flower+1/pressed_flower+1 |
| n_exp_oc | −20 % del coste en libras de la expedición a Nueva Zelanda. | £ a Nueva Zelanda: 2200 → 1760 |
| n_isla_1 | Un fragmento de pergamino adicional en la ruta del Pacífico. | Botín del Pacífico: map_fragment+1&fossil_skull+1&brass_shard+1&fossil_amber+1&BOT-09+1/map_fragment+1&brass_shard+1&fossil_tooth+1&MAR-04+1/fossil_tooth+1&parchment_scrap+1&carved_wood+1&CON-03+1/// → map_fragment+1&fossil_skull+1&brass_shard+1&fossil_amber+1&parchment_scrap+1&BOT-09+1/map_fragment+1&brass_shard+1&parchment_scrap+1&fossil_tooth+1&MAR-04+1/parchment_scrap+2&fossil_tooth+1&carved_wood+1&CON-03+1/parchment_scrap+1/parchment_scrap+1/parchment_scrap+1 |
| n_ocean_1 | Una unidad de latón adicional en la ruta del Índico. | Botín del Índico: map_fragment+1&fossil_skull+1&brass_shard+1&fossil_amber+1&MAR-01+1/map_fragment+1&brass_shard+1&fossil_tooth+1&MAR-04+1/fossil_tooth+1&parchment_scrap+1&carved_wood+1&CON-02+1/// → map_fragment+1&fossil_skull+1&brass_shard+2&fossil_amber+1&MAR-01+1/map_fragment+1&brass_shard+2&fossil_tooth+1&MAR-04+1/brass_shard+1&fossil_tooth+1&parchment_scrap+1&carved_wood+1&CON-02+1/brass_shard+1/brass_shard+1/brass_shard+1 |
| n_polo_equip | −15 % de duración en las expediciones polares y antárticas. | Segundos polar/antártica: 960/1000 → 816/850 |
| n_hielo_1 | −15 % del coste en libras de las expediciones polares y antárticas. | £ polar/antártica: 2800/2900 → 2380/2465 |
| n_dragado_1 | −20 % de duración en los sondeos de océanos profundos (no en fosas). | Segundos de sondeo profundo: 180 → 144 |
| n_hadal_1 | Un pergamino adicional por cada sondeo abisal liquidado. | Pergaminos al liquidar un sondeo abisal: 0 → 1 |
| n_museo_1 | +10 % sobre el ingreso base de las vitrinas de especies de una región publicada por completo. | Ingreso animal £/min: 0.24 → 0.264 |
| n_paleo_cons | Preparar un hueso largo requiere un fragmento fósil menos. | Fragmentos del hueso largo: 4 → 3 |
| n_montaje_na | Las preparaciones de cinco o más fragmentos fósiles requieren uno menos. | Fragmentos de preparaciones grandes: 6/5/8 → 5/4/7 |
| n_prosp_1 | +1 tirada de material en prospecciones regionales y geológicas. | Tiradas regional/geológica: 2/2 → 3/3 |
| n_prosp_2 | −15 % de duración en prospecciones geológicas y especializadas. | Segundos geológica/especializada: 1000/1000 → 850/850 |
| n_prosp_3 | +1 tirada de material en prospecciones especializadas. | Tiradas especializada: 2 → 3 |
| n_taller_1 | Ahorra una unidad del material más abundante en recetas que combinan tres materiales de oficio (hoy, el Equipo de sondeo). | Materiales del Equipo de sondeo: 12 → 11 |
| n_registro | Concede 2 puntos de prestigio, una sola vez. | Prestigio: 0 → 20 |
| n_equip_1 | Sastrería: Chaleco de campo. | No se cobra: En preparación: su función aún no está disponible |
| n_equip_2 | Sastrería: Chaqueta de expedición. | No se cobra: En preparación: su función aún no está disponible |
| n_equip_3 | Sastrería: Casaca de investigador. | No se cobra: En preparación: su función aún no está disponible |
| n_equip_4 | Sastrería: Abrigo de explorador. | No se cobra: En preparación: su función aún no está disponible |
| polos_1 | Ártico y Antártida: sectores separados. Requiere las cinco preparaciones fabricadas, sin consumirlas. Cartografía permanente: Mapa de regiones polares. Los accesos históricos reconocidos se conservan; no se consumen mapas. | Acceso polar: false/false → true/true |
| mares_superficiales_1 | Doce sectores de superficie; requiere las cinco preparaciones acreditadas. Se reutiliza el Cuadrante transatlántico. No habilita mares profundos ni abisales. Cartografía permanente: Mapamundi. Los accesos históricos reconocidos se conservan; no se consumen mapas. | Mares superficiales: false → 1 |
| exploracion_profunda_1 | Red vertical, cabo graduado y examen de muestras; no observación directa desde cubierta. Requiere equipo de sondeo fabricado. Cartografía permanente: Mapamundi. Los accesos históricos reconocidos se conservan; no se consumen mapas. | Océanos profundos: false → 1 |
| exploracion_abisal_1 | Planicie abisal y sectores hadales separados. Reutiliza el equipo de sondeo. Las reconstrucciones hadales son una abstracción lúdica que excede las capacidades reales de 1842. Cartografía permanente: Mapamundi. Los accesos históricos reconocidos se conservan; no se consumen mapas. | Fosas abisales: false → 1 |
