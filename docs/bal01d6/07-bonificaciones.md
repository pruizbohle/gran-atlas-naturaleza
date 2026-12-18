# 07 · Bonificaciones actuales y propuestas

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Actuales [C]

| Pieza | Magnitud | Tipo | Acción | Función |
|---|---|---|---|---|
| Prismáticos de viaje | +0,12 al multiplicador (se suma a prism×0,12) | relativo (suma al multiplicador) | Búsqueda manual | app.js:2628 |
| Catalejo de precisión | +0,24 (sustituye a prismáticos) | relativo | Búsqueda manual | app.js:2628 |
| Brújula de latón | +round(notas×0,04) | relativo redondeado | Recompensa de conocimiento de expediciones clásicas | app.js:5130 |
| Morral reforzado | +0,03 a la probabilidad de botín (0,35→0,38) | pp | Botín de expediciones clásicas | app.js:4816 |
| Sombrero de naturalista | +0,10 | relativo | Conocimiento por búsqueda (manual y automática) | app.js:2629 |
| Sombrero académico | +0,20 (sustituye a field_hat) | relativo | Conocimiento por búsqueda | app.js:2629 |
| Gorro emplumado | +0,06 a la probabilidad de botín | pp | Botín de expediciones clásicas | app.js:4816 |
| Capucha impermeable | +0,05 | relativo | Probabilidad de encuentro automático | app.js:2630 |
| Colgante del explorador | +0,08 | relativo | Probabilidad de encuentro automático | app.js:2630 |
| Amuleto de ámbar | +0,05 sobre la subvención base | relativo | Subvención manual de la Sociedad | app.js:2996 |
| Collar de conchas | +5 % del premio en libras | relativo | Premio de expediciones clásicas; E.6 aplica ×1,05 una vez [E: AT-44] | app.js:5129 |
| Medallón de ámbar | +0,10 dentro del multiplicador del Museo | relativo aditivo | Ingresos del Museo por animales expuestos | app.js:4462, 9605 |

## Propuestas por pieza [H]

| Id | Pieza | Efecto | Magnitud | Unidad | Acción | Exclusiones | Momento | Acumulación | Tope | Redondeo | Dependencias |
|---|---|---|---|---|---|---|---|---|---|---|---|
| EF-01 | Chaleco de campo | Hallazgo ambiental manual +1 pp | +0.01 | puntos porcentuales | Búsqueda manual: tirada de hallazgo ambiental (0,03 → 0,04) | Búsqueda automática; relictos; coleccionables extraordinarios; hallazgos de expedición | En cada búsqueda manual, al calcular la probabilidad | Suma en pp con otros bonos del mismo parámetro | Probabilidad ambiental ≤ 0,08 | Ninguno (probabilidad) | Ninguna |
| EF-02 | Chaleco de campo | Registro de alimentación manual +2 pp | +0.02 | puntos porcentuales | Tirada manual de alimentación (12 → 14 %; con «Conducta» de E.5B 15 → 17 %) | Búsqueda automática; evidencias ya registradas | En cada búsqueda manual | Suma en pp con la investigación Conducta | ≤ 20 % | Ninguno | Especie con registro de alimentación pendiente |
| EF-03 | Chaqueta de expedición | −10 % del coste en libras de modalidades prolongadas | -0.1 | descuento relativo | Reserva de Campaña extendida, Expedición nocturna, Travesía de largo recorrido y Gran expedición científica | Salida breve; Estudio local; costes en conocimiento; materiales; Caravana; excavaciones | Al reservar recursos (se fija; no se reajusta) | Los descuentos de coste se suman entre sí (equipo + investigación) y no se multiplican | Descuento total de coste ≤ 30 % | Hacia arriba al penique | Modalidad habilitada |
| EF-04 | Abrigo de explorador | −10 % de duración de excavaciones y prospecciones | -0.1 | reducción de duración | startExcavation(): duración en cualquier modalidad y orientación; prospecciones documentales | Expediciones; Estudio local; Caravana; Taller; la duración ya fijada de actividades en curso | Al iniciar o programar la actividad (instantánea) | Las reducciones de duración se suman; las ya existentes del juego no se tocan | Reducción total de duración ≤ 30 % | Hacia arriba al segundo, mínimo 30 s | Excavaciones habilitadas (Norteamérica) |
| EF-05 | Abrigo de explorador | Huella +2 pp y garra +1 pp en excavaciones | +0.02 | puntos porcentuales | Probabilidad de huella y de garra en collectExcavation() antes de la orientación | Cráneo (nunca); diente; ámbar; hallazgos previos a Norteamérica; expediciones y búsquedas | Al liquidar la excavación, sobre la instantánea tomada al iniciarla | Suma en pp con preparacion_fosiles_1 (+10/+5 pp) antes de multiplicar por la orientación | Huella ≤ 0,85; garra ≤ 0,35 tras la orientación | Ninguno (probabilidad) | Excavación |
| EF-06 | Casaca de investigador | +10 pp en la tirada de evidencia de modalidades científicas | +0.1 | puntos porcentuales | Tirada de evidencia de Estudio local y Gran expedición (60 → 70 % en la variante L3 de E.6) | Máximo de evidencias por especie; relictos; hallazgos extraordinarios | Instantánea al programar la actividad | Suma en pp con investigaciones de evidencia | Tirada ≤ 80 % | Ninguno | Modalidad científica; la variante L3 no está decidida |
| EF-07 | Medallón de ámbar | Sin cambio: +10 % ingreso del Museo (conserva) | +0.1 | relativo aditivo | museumRate() | — | Continuo | Aditivo dentro del multiplicador del Museo | El del Museo | — | — |

## Distinciones

Cada efecto declara su tipo: **porcentaje relativo** (EF-07), **puntos porcentuales** (EF-01, 02, 05, 06), **descuento** (EF-03), **reducción de duración** (EF-04). No hay cantidades fijas nuevas ni probabilidad adicional de hallazgo extraordinario. Los efectos de hallazgos son pp sobre una probabilidad existente, no tiradas nuevas.

## Correcciones sobre el equipo histórico [H]

- **Gorro y morral**: documentar que sus +6 y +3 pp valen solo para el botín de expediciones clásicas (D6-07). Cambiarlo es una decisión de E.8.
- **Sin buffs** a los objetos débiles: el objetivo es la especialización, no la escalada.
