# 05 · Investigaciones sustituidas

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Las 15 sustituciones conservan el id de E.4 para facilitar la integración (los ids no son históricos). Cada una pasa de informar a conceder un beneficio verificable.

| Id | Nombre E.4 | Efecto E.4 | Nombre nuevo | Etapa de compra | Efecto nuevo | Operaciones afectadas | Operaciones excluidas |
|---|---|---|---|---|---|---|---|
| n_equip_1 | Sastrería de campo | Comparar sombreros de campo | Sastrería de campo · chaleco | Europa | Habilita la receta `naturalist_vest` (ranura Torso) en el Taller. | Fabricación de la prenda | Recetas de objetos clave y mapas |
| n_equip_2 | Sastrería de viaje | Comparar prismáticos y brújula | Sastrería de viaje · chaqueta | Asia | Habilita la receta `exploration_jacket`. | Fabricación de la prenda | Objetos clave |
| n_equip_3 | Impermeables de selva | Comparar capucha y morral | Sastrería impermeable | África | Habilita la receta `waterproof_coat`. | Fabricación de la prenda | Objetos clave |
| n_equip_4 | Equipo de expedición avanzada | Comparar sombrero académico y telescopio | Equipo de expedición avanzada | Norteamérica | Habilita la receta `advanced_expedition_coat`. | Fabricación de la prenda | Objetos clave |
| n_taller_1 | Banco de trabajo del naturalista | Comparar ingredientes de dos recetas | Aprovechamiento de recortes | Europa | Al fabricar una receta con 3 o más ingredientes comunes distintos se ahorra 1 unidad del ingrediente común de mayor cantidad (queda al menos 1). | Fabricaciones del Taller | Objetos clave, mapas, prendas de Torso, componentes |
| n_museo_1 | Sala de exposiciones | Ordenar vitrinas por conjuntos incompletos | Catalogación de vitrinas | Europa | +10 % del ingreso periódico de exposición de los conjuntos regionales completos expuestos. | Ingreso periódico del Museo | Relictos, reconstrucciones, legendarios |
| n_caravana_1 | Caravana regional | Comparar rendimientos regionales | Caravana regional | Asia | −10 % del coste en libras de las rutas comerciales de 4 h y 8 h. | Rutas comerciales de 4 h y 8 h | Rutas de 12 h y 24 h; mercado; trueques |
| n_prosp_1 | Reconocimiento regional | Filtrar familias regionales | Muestreo sistemático | África | +1 tirada de material en las prospecciones regional y geológica. | Prospecciones regional y geológica | Especializada; pistas de relictos (se mantienen) |
| n_prosp_2 | Prospección geológica | Filtrar minerales pendientes | Perfilado geológico | África | −15 % de duración en prospecciones geológica y especializada. | Prospecciones geológica y especializada | Regional; prospecciones de relictos |
| n_prosp_3 | Prospección especializada | Seleccionar familia de colección pendiente | Prospección dirigida | Sudamérica | En la prospección especializada se elige una familia de coleccionables; la primera tirada usa peso ×2 para esa familia. | Prospección especializada | Pistas de relictos; tiradas adicionales |
| n_montaje_na | Montaje de ejemplares mayores | Planificar montajes con piezas compartidas | Piezas compartidas | Norteamérica | −15 % de fragmentos fósiles necesarios por reconstrucción (redondeo hacia arriba, mínimo 1 por pieza). | Reconstrucciones | Cráneos, dientes, huellas y garras; reconstrucciones únicas |
| n_exp_oc | Expediciones de largo recorrido | Planificar rutas de 12–24 h | Provisiones de largo recorrido | Oceanía | −20 % del coste en libras de las modalidades Nocturna y Largo recorrido (BAL-01E.6). | Modalidades Nocturna y Largo recorrido | Breve, intermedia y extendida; Caravana |
| n_polo_equip | Técnicas de campamento polar | Prever insumos conjuntos de abrigo y sondeo | Campamento polar | Polos | −15 % de duración en las expediciones polares (`polar`, `antarctic`). | Expediciones polares | Otras rutas; el Abrigo polar sigue siendo objeto clave |
| n_ocean_1 | Muestreo de superficie | Comparar especies registradas por profundidad | Muestreo de superficie | Océanos | +1 tirada de muestra en las expediciones oceanográficas de superficie. | Expediciones oceanográficas de superficie | Sondeo profundo y hadal |
| n_registro | Registro científico final | Exportar registro de expediciones abisales | Registro científico final | Fosas abisales | Hito único: publica el registro abisal; +2 de prestigio una sola vez. | Prestigio | Cualquier fuente repetible |


## Parámetros

Los parámetros (operador, clave, valor, ámbito, tope) están en [08](08-matriz-efectos.md) y en el JSON. Las claves como `workshop.saveUnit` o `survey.materialRolls` son **nombres propuestos**: no existen en el motor ni en E.4.
