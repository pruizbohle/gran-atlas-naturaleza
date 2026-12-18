> **BAL-01D.7 · Museo y sistemas de progresión** — PROPUESTA de diseño. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www` ni la rama de Codex (BAL-01E.8). Sin precios reales ni tiendas.

**Etiquetas:** [C] confirmado en código · [A] aritmética · [E] evidencia de Codex (E.7) · [H] hipótesis de diseño · [S] pendiente de simulación · [P] decisión del propietario.

# 06 · Beneficios por gabinete y familia de colecciones
Respeta los 5 gabinetes, las 32 colecciones y las 431 piezas existentes, sus contenidos e ilustraciones [C]. La obtención híbrida (campo 117, expediciones 108, prospecciones 56, excavaciones 64, comercio 48, observación 38 piezas [C]) no cambia.

## Tres estados de una pieza (UI y reglas)
| Estado | Definición | Se pierde | Da |
|---|---|---|---|
| Descubierta | Obtenida alguna vez (registro permanente MEC-01 [C]) | Nunca | K de primer descubrimiento; progreso de sello, familia y gabinete |
| Poseída | Unidades en inventario | Al vender/intercambiar/donar | Material de intercambio, donación, láminas |
| Expuesta | Colocada en un gabinete (capacidad 4/8/12/16/20 [C]) | Al retirar | Beneficios de MEC-05 y temáticas 3/5/8/12 % (vigentes) |


## Recompensas nuevas [H]
| Evento | Recompensa | Notas |
|---|---|---|
| Primer descubrimiento de una pieza | K = 10 / 25 / 60 / 150 (rareza 0–3) | Total ≈ 14.490 K en todo el catálogo (≈ 11 % del gasto de K de E.7 [A]) |
| Colección parcial (50 %) | Etiqueta «en progreso» + 25 % del K del sello | Sin £ |
| Colección completa (descubierta) | **Sello de colección**: K = 50 % del K total de la colección; marco visual |  |
| Colección expuesta completa | Tema «completa» 12 % (vigente [C]) | Requiere capacidad: colecciones ≤ 20 piezas caben en el nivel 5 |
| Familia completa (11) | +1 prestigio (máx. 11) y K = suma de sellos × 0,25 | Verificar en E.9 que no desplaza visitas [S] |
| Gabinete completo (5) | +2 prestigio, **Maestría de gabinete**: sube en +10/15/25 % el `max` de los beneficios del gabinete al 50/75/100 % descubierto | Los topes de actividad de `ACTIVITIES` no cambian [C] |
| Maestría de colección | Ver 05 (láminas de estudio); tope {d.TOPE_MAESTRIA} pp |  |


## Familias (11) [H]
| Familia | Colecciones | Piezas | K descubrimiento |
|---|---|---|---|
| Flora viva | Herbario del mundo, Hojas y frondas del mundo, Pteridomanía | 44 | 1380 |
| Flora útil | Maderas del mundo, Semillas extraordinarias, Pigmentos del mundo | 36 | 1170 |
| Gemas y metales | Piedras preciosas, Minerales extraordinarios, Metales raros | 44 | 1380 |
| Cielo y suelo | Meteoritos, Ámbar y resinas fósiles, Rocas y formaciones geológicas | 36 | 1260 |
| Mares y rutas | Los siete mares, Curiosidades de marineros, Secretos de Atlántida | 24 | 840 |
| Vida marina | Conchas de los océanos, Corales del mundo, Algas del mundo | 52 | 1680 |
| Moneda y honor | Numismática, Medallas y condecoraciones históricas, Armería histórica | 44 | 1470 |
| Civilizaciones | Objetos de civilizaciones, Máscaras y figurillas, Siete maravillas antiguas | 39 | 1215 |
| Mapas e instrumentos | Cartografía antigua, Instrumentos de exploración, Imágenes daguerrotipadas | 44 | 1485 |
| Vida natural | Huevos de aves, Fósiles menores, Arquitecturas animales | 44 | 1470 |
| Maravillas | Gabinete de maravillas, Rarezas y mitos | 24 | 1140 |


## Colecciones y sellos
| Colección | Gabinete | Familia | Piezas | Rareza 0/1/2/3 | K total | K sello |
|---|---|---|---|---|---|---|
| Herbario del mundo | Botánica | Flora viva | 20 | 9/6/4/1 | 630 | 320 |
| Semillas extraordinarias | Botánica | Flora útil | 12 | 5/4/2/1 | 420 | 210 |
| Pigmentos del mundo | Botánica | Flora útil | 12 | 5/4/2/1 | 420 | 210 |
| Piedras preciosas | Geología | Gemas y metales | 20 | 9/6/4/1 | 630 | 320 |
| Minerales extraordinarios | Geología | Gemas y metales | 12 | 5/4/2/1 | 420 | 210 |
| Ámbar y resinas fósiles | Geología | Cielo y suelo | 12 | 5/4/2/1 | 420 | 210 |
| Meteoritos | Geología | Cielo y suelo | 12 | 5/4/2/1 | 420 | 210 |
| Los siete mares | Oceanografía | Mares y rutas | 7 | 5/2/0/0 | 100 | 50 |
| Secretos de Atlántida | Oceanografía | Mares y rutas | 5 | 0/2/2/1 | 320 | 160 |
| Conchas de los océanos | Oceanografía | Vida marina | 20 | 9/6/4/1 | 630 | 320 |
| Curiosidades de marineros | Oceanografía | Mares y rutas | 12 | 5/4/2/1 | 420 | 210 |
| Corales del mundo | Oceanografía | Vida marina | 20 | 9/6/4/1 | 630 | 320 |
| Numismática | Historia | Moneda y honor | 20 | 9/6/4/1 | 630 | 320 |
| Objetos de civilizaciones | Historia | Civilizaciones | 20 | 9/6/4/1 | 630 | 320 |
| Armería histórica | Historia | Moneda y honor | 12 | 5/4/2/1 | 420 | 210 |
| Máscaras y figurillas | Historia | Civilizaciones | 12 | 5/4/2/1 | 420 | 210 |
| Cartografía antigua | Historia | Mapas e instrumentos | 12 | 5/4/2/1 | 420 | 210 |
| Huevos de aves | Historia natural y exploración | Vida natural | 20 | 9/6/4/1 | 630 | 320 |
| Fósiles menores | Historia natural y exploración | Vida natural | 12 | 5/4/2/1 | 420 | 210 |
| Instrumentos de exploración | Historia natural y exploración | Mapas e instrumentos | 12 | 5/4/2/1 | 420 | 210 |
| Gabinete de maravillas | Historia natural y exploración | Maravillas | 12 | 5/4/2/1 | 420 | 210 |
| Hojas y frondas del mundo | Botánica | Flora viva | 12 | 5/4/2/1 | 420 | 210 |
| Rocas y formaciones geológicas | Geología | Cielo y suelo | 12 | 5/4/2/1 | 420 | 210 |
| Algas del mundo | Oceanografía | Vida marina | 12 | 5/4/2/1 | 420 | 210 |
| Medallas y condecoraciones históricas | Historia | Moneda y honor | 12 | 5/4/2/1 | 420 | 210 |
| Arquitecturas animales | Historia natural y exploración | Vida natural | 12 | 5/4/2/1 | 420 | 210 |
| Maderas del mundo | Botánica | Flora útil | 12 | 5/4/3/0 | 330 | 160 |
| Pteridomanía | Botánica | Flora viva | 12 | 5/4/3/0 | 330 | 160 |
| Metales raros | Geología | Gemas y metales | 12 | 5/4/3/0 | 330 | 160 |
| Siete maravillas antiguas | Historia | Civilizaciones | 7 | 3/3/1/0 | 165 | 80 |
| Imágenes daguerrotipadas | Historia natural y exploración | Mapas e instrumentos | 20 | 8/7/4/1 | 645 | 320 |
| Rarezas y mitos | Historia natural y exploración | Maravillas | 12 | 0/0/12/0 | 720 | 360 |


## Salas temáticas de paleontología (0.9 pp)
6 salas (Terópodos y carnívoros, Herbívoros y acorazados, Cielos del Mesozoico, Mares del Mesozoico, Rastros y pisadas, Garras y dentición): se **preparan** una vez (8 huellas + 3 garras, ver 08), cada una +0,15 pp mientras se expone al menos un montaje de la sala. No se suma a las temáticas de coleccionables.
