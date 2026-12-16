# 02 · Auditoría de las 94 investigaciones

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Fuente: `docs/bal01e4/matriz.csv` y `arbol.json` (E.4). Datos completos: [auditoria-nodos.csv](auditoria-nodos.csv) (incluye también los 11 nodos nuevos de D.3).

## 1. Resultado por clasificación

| Clasificación | Nodos |
|---|---|
| Mantener | 59 |
| Ajustar efecto | 1 |
| Ajustar coste | 5 |
| Reubicar | 3 |
| Sustituir | 15 |
| Retirar | 11 |

Total 94 = 94. Utilidad 1 a 5: 5 = decisiva o permiso de continente; 1 = informativa sin efecto.

## 2. Auditoría nodo por nodo

| Id | Nombre | Etapa | Coste | Util. | Relev. | Clase | Función real | Equivalente / redundancia | Desarrollo |
|---|---|---|---|---|---|---|---|---|---|
| metodo_1 | Método de rastreo I | Islas Británicas | £55 / 40 | 5 | Alta | Mantener | Intervalo (s) 3 | Ninguna conocida | Reutiliza el motor |
| capacitacion_1 | Capacitación profesional I | Islas Británicas | £65 / 55 | 4 | Alta | Mantener | +8 % relativo a probabilidad automática (se acumula con ayudantes hasta +45 %) | Ninguna conocida | Reutiliza el motor |
| novato | Contratar ayudante novato | Islas Británicas | £45 / 10 | 5 | Alta | Mantener | Añade 1 naturalista: +3 % relativo a encuentros automáticos por ayudante (máx. 10, bonific | Ninguna conocida | Reutiliza el motor |
| astillero | Astillero básico | Islas Británicas | £150 / 90 | 5 | Alta | Mantener | Desbloquea expediciones | Parcial: el nodo abre expediciones y Caravana; el nivel 1 de Astillero | Reutiliza el motor |
| cuaderno_1 | Cuaderno ilustrado | Islas Británicas | £20 / 20 | 5 | Alta | Mantener | +25% conocimiento por observación | Ninguna conocida | Reutiliza el motor |
| rutas_1 | Cartografía naval I | Islas Británicas | £180 / 150 | 5 | Alta | Mantener | Desbloquea nuevas rutas de expedición | Ninguna conocida | Reutiliza el motor |
| prismaticos_1 | Prismáticos de latón | Islas Británicas | £25 / 20 | 4 | Alta | Mantener | +12 % relativo sobre probabilidad base manual (50 % → 56 %) | Ninguna conocida | Reutiliza el motor |
| fondos_x1 | Fondos científicos I · ×1 | Islas Británicas | £0 / 0 | 3 | Media | Mantener | Habilita el aporte básico £100 → 70 conocimiento en Sociedad | Ninguna conocida | Reutiliza el motor |
| metodo_2 | Método de rastreo II | Europa | £90 / 70 | 5 | Alta | Mantener | Intervalo (s) 2.5 | Ninguna conocida | Reutiliza el motor |
| n_auxiliar_0 | Ayudantes de la Sociedad | Europa | £300 / 230 | 5 | Alta | Mantener | Sube el tope de ayudantes de 2 a 4 | Ninguna conocida | Reutiliza el motor |
| n_cart_as | Informes de viajeros del Oriente | Europa | £140 / 105 | 2 | Media | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales | Ninguna conocida | Reutiliza el motor |
| censo_campo_1 | Censo poblacional I | Europa | £180 / 130 | 4 | Alta | Mantener | ×2 avistamientos de la misma especie en búsquedas manuales. | Ninguna conocida | Reutiliza el motor |
| n_conserv_1 | Reserva de especímenes | Europa | £300 / 220 | 1 | Baja | Retirar | Listar duplicados por colección (consulta de análisis sin interfaz) | Listar duplicados es información que ya muestra el inventario | Ninguno si es función de interfaz gratuita |
| n_equip_1 | Sastrería de campo · chaleco | Europa | £345 / 260 | 3 | Media | Sustituir | Habilita la receta `naturalist_vest` (ranura Torso) en el Taller. | Ninguna conocida | Ampliar función |
| casco_1 | Casco aligerado | Europa | £200 / 170 | 3 | Media | Mantener | Reduce 15% el tiempo de viaje | Parcial: el Astillero nivel 3 aplica ×0,9 de duración; se multiplican  | Reutiliza el motor |
| n_taller_1 | Aprovechamiento de recortes | Europa | £345 / 260 | 3 | Media | Sustituir | Al fabricar una receta con 3 o más ingredientes comunes distintos se ahorra 1 unidad del i | Ninguna conocida | Nuevo desarrollo |
| masto_1 | Mastozoología básica | Europa | £85 / 65 | 4 | Alta | Mantener | Peso relativo de mamíferos: poco común ×1,12, raro ×1,30 y muy raro ×1,10. | Ninguna conocida | Reutiliza el motor |
| gabinete_1 | Gabinete de especímenes | Europa | £520 / 460 | 3 | Media | Mantener | Habilita muestras de especies elegibles: 2 % por encuentro manual y 0,5 % por automático | Ninguna conocida | Reutiliza el motor |
| n_museo_1 | Catalogación de vitrinas | Europa | £345 / 260 | 3 | Media | Sustituir | +10 % del ingreso periódico de exposición de los conjuntos regionales completos expuestos. | Ninguna conocida | Ampliar función |
| rutas_2 | Cartografía naval II | Europa | £320 / 260 | 5 | Alta | Mantener | Desbloquea rutas avanzadas | Ninguna conocida | Reutiliza el motor |
| prismaticos_2 | Lentes calibrados | Europa | £50 / 35 | 3 | Media | Mantener | +24 % relativo acumulado (50 % → 62 %, sin equipo) | Ninguna conocida | Reutiliza el motor |
| ornito_1 | Ornitología básica | Europa | £85 / 65 | 3 | Media | Mantener | Peso relativo de aves: poco común ×1,12, raro ×1,30 y muy raro ×1,10. | Ninguna conocida | Reutiliza el motor |
| paleontologia_1 | Paleontología básica | Europa | £100 / 70 | 2 | Baja | Ajustar efecto | Por viaje, tirada extra: 6 % fragmento fósil o 0,5 % diente (antes 24 % y 2,5 %). Propieta | Ninguna conocida | Reutiliza el motor |
| grupos_1 | Observación en grupo I | Europa | £90 / 70 | 4 | Alta | Mantener | 10 % de registrar una segunda especie por búsqueda manual. | Ninguna conocida | Reutiliza el motor |
| sociedad_1 | Gestión de subvenciones | Europa | £130 / 110 | 4 | Alta | Mantener | +25% libras al solicitar subvención | Ninguna conocida | Reutiliza el motor |
| sociedad_2 | Catálogo de notas | Europa | £220 / 180 | 3 | Media | Mantener | +50% libras al canjear notas de campo | Ninguna conocida | Reutiliza el motor |
| metodo_3 | Método de rastreo III | Asia | £140 / 120 | 5 | Alta | Mantener | Intervalo (s) 1.5 | Ninguna conocida | Reutiliza el motor |
| capacitacion_2 | Capacitación profesional II | Asia | £110 / 90 | 4 | Alta | Mantener | +16 % relativo total por capacitación; comparte límite +45 % con ayudantes | Ninguna conocida | Reutiliza el motor |
| n_auxiliar_1 | Auxiliares regionales | Asia | £520 / 380 | 5 | Alta | Mantener | Sube el tope de ayudantes de 4 a 6 | Ninguna conocida | Reutiliza el motor |
| asia_1 | Cartografía de Asia | Europa | £800 / 650 | 5 | Alta | Mantener | Desbloquea el acceso a Asia; cada región exige un prestigio mínimo acumulado, sin consumir | Ninguna conocida | Reutiliza el motor |
| n_cart_af | Informes de las rutas caravaneras | Asia | £155 / 115 | 2 | Media | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales | Ninguna conocida | Reutiliza el motor |
| n_censo_as | Censo regional de Asia | Asia | £560 / 420 | 1 | Baja | Retirar | Especies observadas en Asia por bioma compatible (consulta de análisis sin interfaz) | Solo muestra especies por bioma; ya está en el Cuaderno | Ninguno si es función de interfaz gratuita |
| n_caravana_1 | Caravana regional | Asia | £390 / 290 | 3 | Media | Sustituir | −10 % del coste en libras de las rutas comerciales de 4 h y 8 h. | Ninguna conocida | Reutiliza el motor |
| n_equip_2 | Sastrería de viaje · chaqueta | Asia | £390 / 290 | 3 | Media | Sustituir | Habilita la receta `exploration_jacket`. | Ninguna conocida | Ampliar función |
| etologia_1 | Etología básica | Asia | £100 / 75 | 3 | Media | Mantener | Detección del sexo por encuentro: manual 18 % → 24 %; automático 12 % → 15 %. | Ninguna conocida | Reutiliza el motor |
| herpeto_1 | Herpetología básica | África | £85 / 65 | 3 | Media | Reubicar | Peso relativo de reptiles y anfibios: poco común ×1,12, raro ×1,30 y muy raro ×1,10. | Ninguna conocida | Reutiliza el motor |
| flota_1 | Segundo destacamento | Asia | £260 / 220 | 4 | Alta | Mantener | Permite una expedición adicional simultánea | Parcial: el nivel del Astillero ya concede +1 expedición simultánea (c | Reutiliza el motor |
| economia_museo_1 | Economía científica del Museo | Asia | £260 / 180 | 3 | Media | Mantener | Aumenta en 15 % el ingreso periódico de exposiciones. | Ninguna conocida | Reutiliza el motor |
| grupos_2 | Observación en grupo II | Asia | £170 / 125 | 4 | Alta | Mantener | 20 % de registrar una segunda especie por búsqueda manual. | Ninguna conocida | Reutiliza el motor |
| fondos_x10 | Fondos científicos II · ×10 | Asia | £250 / 150 | 3 | Media | Mantener | Permite aportes de £1.000 → 700 conocimiento en una operación | Ninguna conocida | Reutiliza el motor |
| metodo_4 | Método de rastreo IV | África | £220 / 180 | 5 | Alta | Mantener | Intervalo (s) 1 | Ninguna conocida | Reutiliza el motor |
| n_auxiliar_2 | Ayudantes de campo africanos | África | £540 / 405 | 5 | Alta | Mantener | Sube el tope de ayudantes de 6 a 8 | Ninguna conocida | Reutiliza el motor |
| africa_1 | Estudios cartográficos de África | Asia | £1.200 / 900 | 5 | Alta | Mantener | Investiga África; requiere conservar el Mapa de África. Preparación acumulativa fabricada  | Ninguna conocida | Reutiliza el motor |
| censo_campo_2 | Censo poblacional II | África | £430 / 340 | 4 | Alta | Mantener | ×3 avistamientos de la misma especie en búsquedas manuales. | Ninguna conocida | Reutiliza el motor |
| n_censo_af | Censo de sabana | África | £585 / 440 | 1 | Baja | Retirar | Especies observadas en África por horario compatible (consulta de análisis sin interfaz) | Solo muestra especies por horario; ya está en el Cuaderno | Ninguno si es función de interfaz gratuita |
| etologia_2 | Etología media | África | £235 / 185 | 3 | Media | Mantener | Detección de sexo: manual 27 %, automático 16,5 %; variantes especiales 1 % → 1,5 %. | Ninguna conocida | Reutiliza el motor |
| masto_2 | Mastozoología media | África | £185 / 155 | 4 | Alta | Mantener | Peso relativo de mamíferos: poco común ×1,25, raro ×1,65 y muy raro ×1,45. | Ninguna conocida | Reutiliza el motor |
| n_nav_af | Tablas náuticas transatlánticas | África | £585 / 450 | 1 | Baja | Retirar | Comparar costes y margen de reconocimientos (consulta de análisis sin interfaz) | Compara costes de reconocimientos: información esencial; el Cuadrante  | Ninguno si es función de interfaz gratuita |
| nuevo_mundo_1 | Navegación al Nuevo Mundo | África | £2.200 / 1.800 | 5 | Alta | Mantener | Permite viajes atlánticos, exige Cuadrante transatlántico. | Ninguna conocida | Reutiliza el motor |
| grupos_3 | Observación en grupo III | África | £300 / 240 | 4 | Alta | Mantener | 25 % de dos especies y 5 % de tres especies por búsqueda manual. | Ninguna conocida | Reutiliza el motor |
| n_prosp_1 | Muestreo sistemático | África | £435 / 325 | 3 | Media | Sustituir | +1 tirada de material en las prospecciones regional y geológica. | Ninguna conocida | Reutiliza el motor |
| relictos_1 | Archivos de historia natural | África | £340 / 250 | 4 | Alta | Mantener | Permite dos prospecciones simultáneas y un indicio adicional al recogerlas. Al investigar, | Parcial: el nivel de Prospecciones ya da capacidad; el nodo añade el i | Reutiliza el motor |
| n_prosp_2 | Perfilado geológico | África | £940 / 705 | 3 | Media | Sustituir | −15 % de duración en prospecciones geológica y especializada. | Interacción con el nivel de Prospecciones (×0,8): factor total no meno | Reutiliza el motor |
| relictos_2 | Rastreo de poblaciones singulares | África | £550 / 420 | 4 | Alta | Mantener | Duplica la probabilidad de hallar indicios en Campo. Al investigar, registra un indicio si | Ninguna conocida | Reutiliza el motor |
| fondos_x100 | Fondos científicos III · ×100 | África | £1.200 / 650 | 3 | Media | Mantener | Permite aportes de £10.000 → 7.000 conocimiento en una operación | Ninguna conocida | Reutiliza el motor |
| grupos_auto_1 | Patrullas de observación | Norteamérica | £640 / 490 | 4 | Alta | Mantener | Permite grupos automáticos: 12 % de dos especies y 2 % de tres (si hay suficientes). | Ninguna conocida | Reutiliza el motor |
| n_auxiliar_3 | Naturalistas de la frontera | Norteamérica | £945 / 720 | 5 | Alta | Mantener | Tope de ayudantes de 8 a 10 | Ninguna conocida | Reutiliza el motor |
| norteamerica_1 | Cartografía de Norteamérica | África | £2.800 / 2.400 | 5 | Alta | Mantener | Habilita Norteamérica; requiere mapa completo y navegación atlántica. Preparación acumulat | Ninguna conocida | Reutiliza el motor |
| n_cart_sa | Cartas del istmo | Norteamérica | £190 / 140 | 2 | Media | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales | Ninguna conocida | Reutiliza el motor |
| n_censo_na | Censo de praderas | Norteamérica | £1.035 / 810 | 1 | Baja | Retirar | Especies observadas en Norteamérica por estación compatible (consulta de análisis sin inte | Solo muestra especies por estación; ya está en el Cuaderno | Ninguno si es función de interfaz gratuita |
| ictio_1 | Ictiología básica | Oceanía | £85 / 65 | 2 | Baja | Reubicar | Peso relativo de peces: poco común ×1,12, raro ×1,30 y muy raro ×1,10. | Ninguna conocida | Reutiliza el motor |
| n_museo_2 | Ala de paleontología | Norteamérica | £1.125 / 855 | 1 | Baja | Retirar | Mostrar huecos de series fósiles (consulta de análisis sin interfaz) | Muestra huecos de series fósiles; el motor ya tiene `museumFossilSetBo | Ninguno si es función de interfaz gratuita |
| excavaciones_1 | Excavaciones coordinadas | Norteamérica | £255 / 205 | 4 | Alta | Mantener | Permite 2 yacimientos simultáneos y añade 1 fragmento fósil garantizado en cada excavación | Parcial: el nivel de Excavaciones ya da capacidad; el nodo añade el fr | Reutiliza el motor |
| paleontologia_2 | Paleontología media | Norteamérica | £195 / 145 | 2 | Media | Mantener | Por viaje, tirada extra: 38 % fragmento, 8 % diente o 1,2 % cráneo. | Ninguna conocida | Reutiliza el motor |
| preparacion_fosiles_1 | Laboratorio de fósiles | Norteamérica | £430 / 340 | 3 | Media | Mantener | Añade 10 puntos porcentuales a huellas fosilizadas y 5 puntos a garras fósiles en excavaci | Ninguna conocida | Reutiliza el motor |
| n_montaje_na | Piezas compartidas | Norteamérica | £1.040 / 780 | 3 | Media | Sustituir | −15 % de fragmentos fósiles necesarios por reconstrucción (redondeo hacia arriba, mínimo 1 | Ninguna conocida | Ampliar función |
| censo_auto_1 | Censo automatizado | Sudamérica | £780 / 590 | 4 | Alta | Mantener | Autoriza censos automáticos ×2, con límite por especie y hora. | Ninguna conocida | Reutiliza el motor |
| sudamerica_1 | Cartografía de Sudamérica | Norteamérica | £3.400 / 3.000 | 5 | Alta | Mantener | Extiende la cartografía del Nuevo Mundo hacia el sur. Cada región exige prestigio acumulad | Ninguna conocida | Reutiliza el motor |
| n_cart_oc | Cartas del Pacífico | Sudamérica | £210 / 160 | 2 | Media | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales | Ninguna conocida | Reutiliza el motor |
| n_equip_3 | Sastrería impermeable | África | £435 / 325 | 3 | Media | Sustituir | Habilita la receta `waterproof_coat`. | Ninguna conocida | Ampliar función |
| herpeto_2 | Herpetología media | Sudamérica | £185 / 155 | 3 | Media | Mantener | Peso relativo de reptiles y anfibios: poco común ×1,25, raro ×1,65 y muy raro ×1,45. | Ninguna conocida | Reutiliza el motor |
| ornito_2 | Ornitología media | Sudamérica | £185 / 155 | 3 | Media | Mantener | Peso relativo de aves: poco común ×1,25, raro ×1,65 y muy raro ×1,45. | Ninguna conocida | Reutiliza el motor |
| paleontologia_3 | Paleontología avanzada | Sudamérica | £370 / 280 | 2 | Media | Mantener | Por viaje, tirada extra: 52 % fragmento, 12 % diente o 2,5 % cráneo. | Ninguna conocida | Reutiliza el motor |
| n_prosp_3 | Prospección dirigida | Sudamérica | £1.140 / 855 | 3 | Media | Sustituir | En la prospección especializada se elige una familia de coleccionables; la primera tirada  | Ninguna conocida | Ampliar función |
| oceania_1 | Cartografía de Oceanía | Sudamérica | £3.800 / 3.400 | 5 | Alta | Mantener | Rutas del Pacífico; prestigio acumulado, sin consumirlo. Preparación acumulativa fabricada | Ninguna conocida | Reutiliza el motor |
| n_cart_po | Cartas polares | Oceanía | £230 / 170 | 2 | Media | Ajustar coste | Mejora opcional de ruta dirigida en 2 puntos porcentuales | Ninguna conocida | Reutiliza el motor |
| n_equip_4 | Equipo de expedición avanzada | Norteamérica | £1.040 / 780 | 3 | Media | Sustituir | Habilita la receta `advanced_expedition_coat`. | Ninguna conocida | Ampliar función |
| n_exp_oc | Provisiones de largo recorrido | Oceanía | £1.235 / 925 | 3 | Media | Sustituir | −20 % del coste en libras de las modalidades Nocturna y Largo recorrido (BAL-01E.6). | Ninguna conocida | Nuevo desarrollo |
| ictio_2 | Ictiología media | Océanos | £185 / 155 | 3 | Media | Reubicar | Peso relativo de peces: poco común ×1,25, raro ×1,65 y muy raro ×1,45. | Ninguna conocida | Reutiliza el motor |
| n_museo_3 | Colecciones del Pacífico | Oceanía | £1.800 / 1.395 | 1 | Baja | Retirar | Agrupar series completas por procedencia (consulta de análisis sin interfaz) | Agrupa series por procedencia: puramente informativo | Ninguno si es función de interfaz gratuita |
| n_cart_ma | Preparación oceanográfica | Polos | £2.250 / 1.980 | 1 | Baja | Retirar | Localizar mapas físicos pendientes del Mapamundi (consulta de análisis sin interfaz) | Localiza mapas pendientes del Mapamundi: información | Ninguno si es función de interfaz gratuita |
| n_polo_equip | Campamento polar | Polos | £1.330 / 1.000 | 3 | Media | Sustituir | −15 % de duración en las expediciones polares (`polar`, `antarctic`). | Ninguna conocida | Reutiliza el motor |
| polos_1 | Exploración de las regiones polares | Oceanía | £4.500 / 4.000 | 5 | Alta | Mantener | Ártico y Antártida: sectores separados. Requiere las cinco preparaciones fabricadas, sin c | Ninguna conocida | Reutiliza el motor |
| n_cart_pr | Preparación del sondeo | Océanos | £2.520 / 2.205 | 1 | Baja | Retirar | Localizar insumos de sondeo (consulta de análisis sin interfaz) | Localiza insumos de sondeo: información | Ninguno si es función de interfaz gratuita |
| n_ictio_ma | Ictiología marina | Océanos | £2.430 / 2.140 | 1 | Baja | Retirar | Consultar pesos de observación en superficie (consulta de análisis sin interfaz) | Solo hay 51 especies no comunes de peces y las especialidades ya cubre | Ninguno si es función de interfaz gratuita |
| mares_superficiales_1 | Navegación de mares superficiales | Polos | £5.200 / 4.600 | 5 | Alta | Mantener | Doce sectores de superficie; requiere las cinco preparaciones acreditadas. Se reutiliza el | Ninguna conocida | Reutiliza el motor |
| n_ocean_1 | Muestreo de superficie | Océanos | £1.430 / 1.070 | 3 | Media | Sustituir | +1 tirada de muestra en las expediciones oceanográficas de superficie. | Ninguna conocida | Reutiliza el motor |
| n_ocean_2 | Corrientes y mareas | Océanos | £2.475 / 2.160 | 1 | Baja | Retirar | Comparar hábitats y cobertura del inventario marino por región (consulta de análisis sin i | Compara cobertura marina por región: informativo | Ninguno si es función de interfaz gratuita |
| fondos_x1000 | Fondos científicos IV · ×1000 | Océanos | £6.000 / 3.000 | 2 | Baja | Mantener | Permite aportes de £100.000 → 70.000 conocimiento en una operación | Ninguna conocida | Reutiliza el motor |
| exploracion_profunda_1 | Sondeo y muestreo de océanos profundos | Océanos | £6.000 / 5.200 | 5 | Alta | Mantener | Red vertical, cabo graduado y examen de muestras; no observación directa desde cubierta. R | Ninguna conocida | Reutiliza el motor |
| exploracion_abisal_1 | Sondeo extraordinario de fosas | Océanos profundos | £6.800 / 5.800 | 5 | Alta | Mantener | Planicie abisal y sectores hadales separados. Reutiliza el equipo de sondeo. Las reconstru | Ninguna conocida | Reutiliza el motor |
| n_registro | Registro científico final | Fosas abisales | £1.625 / 1.220 | 3 | Media | Sustituir | Hito único: publica el registro abisal; +2 de prestigio una sola vez. | Ninguna conocida | Reutiliza el motor |
| metodo_5 | Método de rastreo 5 | Norteamérica | £480 / 360 | 4 | Alta | Mantener | Intervalo (s) 0.75 | Ninguna conocida | Reutiliza el motor |
| metodo_6 | Método de rastreo 6 | Sudamérica | £850 / 640 | 4 | Alta | Mantener | Intervalo (s) 0.5 | Ninguna conocida | Reutiliza el motor |


## 3. Especialización zoológica (Bloque C)

Cálculo propio sobre el catálogo real de 1.000 especies [C]. Las especialidades cambian el **peso** de las especies no comunes, nunca la presencia; las 384 comunes no se ven afectadas (`researchRarityWeight`).

| Grupo | Especies no comunes (616) | Nodos | Observación |
|---|---|---|---|
| Mamíferos | 301 | masto_1, masto_2 | La más potente: casi la mitad de las no comunes; 92 aparecen primero en África |
| Aves | 174 | ornito_1, ornito_2 | 35 en Sudamérica y 37 en África |
| Reptiles y anfibios | 78 | herpeto_1, herpeto_2 | 7 en Asia pero 26 en África: `herpeto_1` pasa a África |
| Peces | 51 | ictio_1, ictio_2 | Solo 21 en continentes terrestres; 29 en Océanos: `ictio_1` pasa a Oceanía e `ictio_2` a Océanos |
| Otros | 12 | — | Fuera de los cuatro grupos |


- **Etología** (sexo y variantes) es transversal pero solo afecta a **59 especies dimórficas** (6 %) y a un requisito de la etapa IV: no sustituye a ninguna especialidad [C].
- **No hay una especialidad general** que reúna a las cuatro; por tanto ninguna hace innecesarias las demás.
- **Mejoras propuestas sin crear estrategias obligatorias:** no se añade ninguna mejora específica por grupo; solo se reubican tres nodos y se añade `n_conducta_1` (alimentación, vinculada a etología). No se crean nuevas categorías ni se modifican distribuciones.
- Las especialidades son **opcionales**: ninguna es requisito de acceso a un continente.

## 4. Hallazgos principales

1. **Consultas (26)**: ninguna aporta un beneficio, y se pagaban con libras y conocimiento. Ver [03](03-revision-26-consultas.md).
2. **Solapamientos con instalaciones** (`flota_1`, `excavaciones_1`, `relictos_1`, `casco_1`): se conservan por derecho adquirido y se documentan en [12](12-matriz-redundancias.md).
3. **`paleontologia_1`** concede 24 % de fragmento fósil y 2,5 % de diente por viaje desde Europa, contra la decisión aprobada de reducir considerablemente esos hallazgos.
4. **Efectos pequeños y caros**: las cinco `n_cart_*` dan +2 puntos porcentuales por £260–£1.890; se abaratan al nivel T1.
