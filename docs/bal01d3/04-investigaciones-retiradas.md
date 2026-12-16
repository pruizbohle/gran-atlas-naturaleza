# 04 · Investigaciones retiradas

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Los 11 nodos retirados son consultas de E.4 (ids no históricos): **no hay derechos adquiridos** que conservar en producción, puesto que existen solo en la rama experimental. Otros candidatos de BAL-01D.2 (`n_comercio_1`, `n_caravana_2`, `n_conserv_2`, `n_yac_*`, `n_colec_1`, `n_sociedad_po`, `n_ocean_3–5`) ya no figuran en E.4, y `n_etno_sa` se retiró aquí por contradecir los relictos; este último sí se cuenta entre los retirados en BAL-01D.2.

| Id | Nombre en E.4 | Etapa | Motivo | Alternativa (función gratuita o cobertura) |
|---|---|---|---|---|
| n_conserv_1 | Reserva de especímenes | Europa | Listar duplicados es información que ya muestra el inventario | Función gratuita de interfaz: lista de duplicados por colección |
| n_censo_as | Censo regional de Asia | Asia | Solo muestra especies por bioma; ya está en el Cuaderno | Función gratuita: filtro por hábitat en el Cuaderno |
| n_censo_af | Censo de sabana | África | Solo muestra especies por horario; ya está en el Cuaderno | Función gratuita: filtro por turno |
| n_censo_na | Censo de praderas | Norteamérica | Solo muestra especies por estación; ya está en el Cuaderno | Función gratuita: filtro por estación |
| n_nav_af | Tablas náuticas transatlánticas | África | Compara costes de reconocimientos: información esencial; el Cuadrante lo regula la primera visita a África | Función gratuita: tabla de reconocimientos con coste y margen |
| n_museo_2 | Ala de paleontología | Norteamérica | Muestra huecos de series fósiles; el motor ya tiene `museumFossilSetBonus` y `MUSEUM_FOSSIL_SETS` | Función gratuita: huecos de series en el Museo |
| n_museo_3 | Colecciones del Pacífico | Oceanía | Agrupa series por procedencia: puramente informativo | Función gratuita: agrupación en el Museo |
| n_cart_ma | Preparación oceanográfica | Polos | Localiza mapas pendientes del Mapamundi: información | Función gratuita: indicador de piezas pendientes |
| n_cart_pr | Preparación del sondeo | Océanos | Localiza insumos de sondeo: información | Función gratuita: ingredientes pendientes en la receta |
| n_ocean_2 | Corrientes y mareas | Océanos | Compara cobertura marina por región: informativo | Función gratuita: cobertura en el Atlas |
| n_ictio_ma | Ictiología marina | Océanos | Solo hay 51 especies no comunes de peces y las especialidades ya cubren los grupos; no aporta una función distinta | Cubierto por `ictio_1` (reubicada) e `ictio_2` |


## Dependencias afectadas

Solo `n_cart_af` dependía de una consulta (`n_caravana_1`), que se mantiene como nodo funcional; ningún nodo obligatorio depende de un retirado [A].

## Sobre el retiro de beneficios históricos

Ningún nodo histórico se retira. Los tres nodos históricos reubicados y el ajuste de `paleontologia_1` se tratan en [15](15-compatibilidad.md).
