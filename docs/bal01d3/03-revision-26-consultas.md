# 03 · Revisión de las 26 consultas

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Las consultas son los 26 nodos de E.4 con estado «consulta experimental sin interfaz». Codex las probó solo en estados preparados y no demostraron utilidad en partidas ordinarias (`consultas.json`: 10 de ellas devolvieron 0 filas).

## 1. Criterio

Una consulta no es una investigación si: muestra una lista ya disponible, consulta datos básicos, compara información que debería ser gratuita, muestra especies compatibles sin otro efecto, muestra una receta conocida, informa de existencias, muestra porcentajes o abre una pantalla estadística. Si la herramienta es útil, pasa a ser una **función gratuita de interfaz** (se anota en [04](04-investigaciones-retiradas.md); la interfaz no se modifica aquí).

## 2. Resultado

| Id | Nombre | Función E.4 | Decisión | Motivo o nuevo nodo | Efecto nuevo / alternativa |
|---|---|---|---|---|---|
| n_conserv_1 | Reserva de especímenes | Listar duplicados por colección | Retirar | Listar duplicados es información que ya muestra el inventario | Función gratuita de interfaz: lista de duplicados por colección |
| n_equip_1 | Sastrería de campo | Comparar sombreros de campo | Sustituir | → Sastrería de campo · chaleco (Europa) | Habilita la receta `naturalist_vest` (ranura Torso) en el Taller. |
| n_taller_1 | Banco de trabajo del naturalista | Comparar ingredientes de dos recetas | Sustituir | → Aprovechamiento de recortes (Europa) | Al fabricar una receta con 3 o más ingredientes comunes distintos se ahorra 1 unidad del i |
| n_museo_1 | Sala de exposiciones | Ordenar vitrinas por conjuntos incompletos | Sustituir | → Catalogación de vitrinas (Europa) | +10 % del ingreso periódico de exposición de los conjuntos regionales completos expuestos. |
| n_censo_as | Censo regional de Asia | Especies observadas en Asia por bioma compatible | Retirar | Solo muestra especies por bioma; ya está en el Cuaderno | Función gratuita: filtro por hábitat en el Cuaderno |
| n_caravana_1 | Caravana regional | Comparar rendimientos regionales | Sustituir | → Caravana regional (Asia) | −10 % del coste en libras de las rutas comerciales de 4 h y 8 h. |
| n_equip_2 | Sastrería de viaje | Comparar prismáticos y brújula | Sustituir | → Sastrería de viaje · chaqueta (Asia) | Habilita la receta `exploration_jacket`. |
| n_censo_af | Censo de sabana | Especies observadas en África por horario compatible | Retirar | Solo muestra especies por horario; ya está en el Cuaderno | Función gratuita: filtro por turno |
| n_nav_af | Tablas náuticas transatlánticas | Comparar costes y margen de reconocimientos | Retirar | Compara costes de reconocimientos: información esencial; el Cuadrante lo regula la primera | Función gratuita: tabla de reconocimientos con coste y margen |
| n_prosp_1 | Reconocimiento regional | Filtrar familias regionales | Sustituir | → Muestreo sistemático (África) | +1 tirada de material en las prospecciones regional y geológica. |
| n_prosp_2 | Prospección geológica | Filtrar minerales pendientes | Sustituir | → Perfilado geológico (África) | −15 % de duración en prospecciones geológica y especializada. |
| n_censo_na | Censo de praderas | Especies observadas en Norteamérica por estación compatible | Retirar | Solo muestra especies por estación; ya está en el Cuaderno | Función gratuita: filtro por estación |
| n_museo_2 | Ala de paleontología | Mostrar huecos de series fósiles | Retirar | Muestra huecos de series fósiles; el motor ya tiene `museumFossilSetBonus` y `MUSEUM_FOSSI | Función gratuita: huecos de series en el Museo |
| n_montaje_na | Montaje de ejemplares mayores | Planificar montajes con piezas compartidas | Sustituir | → Piezas compartidas (Norteamérica) | −15 % de fragmentos fósiles necesarios por reconstrucción (redondeo hacia arriba, mínimo 1 |
| n_equip_3 | Impermeables de selva | Comparar capucha y morral | Sustituir | → Sastrería impermeable (África) | Habilita la receta `waterproof_coat`. |
| n_prosp_3 | Prospección especializada | Seleccionar familia de colección pendiente | Sustituir | → Prospección dirigida (Sudamérica) | En la prospección especializada se elige una familia de coleccionables; la primera tirada  |
| n_equip_4 | Equipo de expedición avanzada | Comparar sombrero académico y telescopio | Sustituir | → Equipo de expedición avanzada (Norteamérica) | Habilita la receta `advanced_expedition_coat`. |
| n_exp_oc | Expediciones de largo recorrido | Planificar rutas de 12–24 h | Sustituir | → Provisiones de largo recorrido (Oceanía) | −20 % del coste en libras de las modalidades Nocturna y Largo recorrido (BAL-01E.6). |
| n_museo_3 | Colecciones del Pacífico | Agrupar series completas por procedencia | Retirar | Agrupa series por procedencia: puramente informativo | Función gratuita: agrupación en el Museo |
| n_cart_ma | Preparación oceanográfica | Localizar mapas físicos pendientes del Mapamundi | Retirar | Localiza mapas pendientes del Mapamundi: información | Función gratuita: indicador de piezas pendientes |
| n_polo_equip | Técnicas de campamento polar | Prever insumos conjuntos de abrigo y sondeo | Sustituir | → Campamento polar (Polos) | −15 % de duración en las expediciones polares (`polar`, `antarctic`). |
| n_cart_pr | Preparación del sondeo | Localizar insumos de sondeo | Retirar | Localiza insumos de sondeo: información | Función gratuita: ingredientes pendientes en la receta |
| n_ictio_ma | Ictiología marina | Consultar pesos de observación en superficie | Retirar | Solo hay 51 especies no comunes de peces y las especialidades ya cubren los grupos; no apo | Cubierto por `ictio_1` (reubicada) e `ictio_2` |
| n_ocean_1 | Muestreo de superficie | Comparar especies registradas por profundidad | Sustituir | → Muestreo de superficie (Océanos) | +1 tirada de muestra en las expediciones oceanográficas de superficie. |
| n_ocean_2 | Corrientes y mareas | Comparar hábitats y cobertura del inventario marino por regi | Retirar | Compara cobertura marina por región: informativo | Función gratuita: cobertura en el Atlas |
| n_registro | Registro científico final | Exportar registro de expediciones abisales | Sustituir | → Registro científico final (Fosas abisales) | Hito único: publica el registro abisal; +2 de prestigio una sola vez. |


Retiradas: 11. Sustituidas: 15. Total 26.

## 3. Lo que no se hizo

- No se conservó ninguna consulta solo por mantener una cifra de nodos: el catálogo final de 94 se alcanza con 11 nodos funcionales nuevos.
- No se cobra por información esencial.
