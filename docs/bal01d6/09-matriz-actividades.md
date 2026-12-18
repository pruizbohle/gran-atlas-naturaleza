# 09 · Matriz de actividades afectadas

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


E.6 incorpora seis modalidades de expedición [E]. No todas las prendas afectan a todas las actividades; las celdas vacías no se ven afectadas. «Búsqueda manual» y «automática» no son actividades temporizadas y se tratan en el doc 8.

| Pieza | Expedición breve | Estudio local | Campaña extendida | Expedición nocturna | Travesía de largo recorrido | Gran expedición científica | Caravana | Excavaciones | Prospecciones | Taller |
|---|---|---|---|---|---|---|---|---|---|---|
| Prismáticos de viaje |  |  |  |  |  |  |  |  |  |  |
| Catalejo de precisión |  |  |  |  |  |  |  |  |  |  |
| Brújula de latón | K +4 % (clásicas) |  |  |  |  |  |  |  |  |  |
| Morral reforzado | Botín +3 pp |  |  |  |  |  |  |  |  |  |
| Sombrero de naturalista |  |  |  |  |  |  |  |  |  |  |
| Sombrero académico |  |  |  |  |  |  |  |  |  |  |
| Gorro emplumado | Botín +6 pp |  |  |  |  |  |  |  |  |  |
| Capucha impermeable |  |  |  |  |  |  |  |  |  |  |
| Colgante del explorador |  |  |  |  |  |  |  |  |  |  |
| Amuleto de ámbar |  |  |  |  |  |  |  |  |  |  |
| Collar de conchas | Premio +5 % | Retorno £ ×1,05 (E.6) | Retorno £ ×1,05 (E.6) | Retorno £ ×1,05 (E.6) | Retorno £ ×1,05 (E.6) | Retorno £ ×1,05 (E.6) |  |  |  |  |
| Medallón de ámbar |  |  |  |  |  |  |  |  |  |  |
| Chaleco de campo |  |  |  |  |  |  |  |  |  |  |
| Chaqueta de expedición |  |  | Coste £ −10 % | Coste £ −10 % | Coste £ −10 % | Coste £ −10 % |  |  |  |  |
| Casaca de investigador |  | Evidencia +10 pp |  |  |  | Evidencia +10 pp |  |  |  |  |
| Abrigo de explorador |  |  |  |  |  |  |  | Duración −10 %; huella +2 pp, garra +1 pp | Duración −10 % |  |

Notas: **Taller** y **Caravana** no reciben ningún efecto de equipo (el Taller es el destino de las recetas; la Caravana tiene sus propias investigaciones). Los efectos de búsqueda manual y automática (Prismáticos, Catalejo, Sombreros, Capucha, Amuleto, Chaleco) y del Museo (Medallón) no pertenecen a actividades temporizadas y por eso aparecen vacíos.

## Cambio de equipo durante una actividad [H]

Recomendación del propietario, adoptada: **los descuentos se fijan al reservar**; **los beneficios de resultado se capturan en una instantánea al iniciar o programar**; cambiar equipo no modifica un coste comprometido ni permite repetir una tirada.

| Situación | Qué ocurre | Función afectada |
|---|---|---|
| Actividad en curso | Conserva el coste, la duración y la instantánea; cambiar equipo no tiene efecto | Reserva y liquidación |
| Actividad programada (en cola) | La instantánea se toma al **programar**; las nuevas usan el equipo actual | Programación de E.4 |
| Terminada, informe sin procesar | El informe usa la instantánea del inicio; el equipo actual no interviene | Informe de expedición |
| Jugador desconectado | La liquidación usa la instantánea; no hay cambios retroactivos | Cálculo fuera de línea |

**Instantánea** = `{pieza, efectos, valores}` guardada en el registro de la actividad. Evita cambios de equipo de último segundo con bonificaciones retroactivas.
