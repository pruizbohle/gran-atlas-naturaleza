# 25 · Pruebas de aceptación

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.

| Id | Área | Dado | Cuando | Entonces |
|---|---|---|---|---|
| AT6-01 | EF-01 | Chaleco equipado | Búsqueda manual | Probabilidad ambiental 0,04; en automática 0,0075 |
| AT6-02 | EF-02 | Chaleco equipado | Búsqueda manual con alimentación pendiente | Tirada de alimentación +2 pp; sin cambio en automática |
| AT6-03 | EF-03 | Chaqueta equipada | Reservar Campaña extendida | Coste £450; Estudio local y Salida breve sin cambio |
| AT6-04 | EF-04 | Abrigo equipado | Iniciar excavación profunda de 1 h | Duración 54 min; la duración queda fijada |
| AT6-05 | EF-05 | Abrigo equipado y orientación de huellas | Liquidar 10.000 excavaciones sintéticas | Huella ≤ 0,85; cráneo idéntico al sin abrigo |
| AT6-06 | EF-06 | Casaca equipada | Programar un Estudio local científico | Tirada de evidencia +10 pp; nunca se supera el máximo por especie |
| AT6-07 | EF-07 | Medallón equipado | Calcular museumRate | Sin cambio respecto al motor |
| AT6-08 | Ranuras | Cualquier estado | Abrir el equipo | Cuatro ranuras: Cabeza, Torso, Instrumento, Colgante |
| AT6-09 | Ranuras | Ranura Torso vacía | Pulsar la ranura | Muestra las prendas en posesión o el mensaje de que no se posee ninguna |
| AT6-10 | Ranuras | Prenda sin posesión | Intentar equipar | Rechazado; sin cambios |
| AT6-11 | Bolsa/Equipo | Pestañas Bolsa y Equipo | Navegar | Siguen separadas |
| AT6-12 | Instantánea | Chaqueta equipada y actividad reservada | Cambiar de prenda a mitad | El coste comprometido no cambia |
| AT6-13 | Instantánea | Abrigo equipado al iniciar excavación | Quitar el abrigo antes de recoger | La duración y las probabilidades capturadas se mantienen |
| AT6-14 | Instantánea | Actividad terminada sin informe procesado | Cambiar equipo y procesar | El informe usa la instantánea; no hay repetición de tirada |
| AT6-15 | Desconexión | Jugador ausente con actividad programada | Volver | Se liquida con la instantánea; no con el equipo actual |
| AT6-16 | Desconexión | Actividad en cola | Cambiar equipo | Las programadas conservan su instantánea; las nuevas toman el equipo nuevo |
| AT6-17 | Topes | Descuento de investigación −20 % + chaqueta −10 % | Reservar | Descuento total 30 % (suma aditiva) |
| AT6-18 | Topes | Reducción de duración de investigaciones −25 % + abrigo −10 % | Iniciar excavación | Reducción total 30 %; mínimo 30 s |
| AT6-19 | Paleontología | Cualquier combinación de D.5 y equipo | Liquidar excavaciones | Cráneo sin bono de equipo y ≤ 0,08 |
| AT6-20 | Paleontología | Antes de Norteamérica | Obtener hallazgos tempranos | Tasas de E.5B intactas; el abrigo no está disponible |
| AT6-21 | Paleontología | Abrigo equipado | Liquidar excavación | Ningún cambio en fragmentos, dientes ni ámbar |
| AT6-22 | Recetas | Cada prenda | Fabricar con inventario justo | Consume exactamente la receta; no consume equipables |
| AT6-23 | Recetas | Casaca | Fabricar | Consume Carta estelar y Espejo ya fabricados |
| AT6-24 | Recetas | Cualquier prenda | Verificar | No exige cráneos, ámbar, garras ni piedras de ranura clave |
| AT6-25 | Dependencias | Ingredientes de prendas | Revisar | Ninguno requiere equipo para obtenerlo |
| AT6-26 | Objetos clave | Abrigo polar y preparaciones | Fabricar una prenda | No se modifica ninguno; polos_1 sin cambio |
| AT6-27 | Migración | Partida anterior sin prendas | Cargar | Sin errores; torso null |
| AT6-28 | Migración | n_equip_1…4 comprados en la rama experimental | Cargar | Se hereda la compra; sin cobro ni pago |
| AT6-29 | Interfaz | Ficha de prenda | Abrir | Efecto concreto, magnitud, alcance y faltantes |
| AT6-30 | Interfaz | Ficha de dos objetos de la misma ranura | Comparar | Muestra ambos efectos y la diferencia |
| AT6-31 | Interfaz | Móvil | Abrir ficha | Cabe en una pantalla sin desplazamiento horizontal |
| AT6-32 | Cosmética | Apariencia alternativa | Equipar | Atributos idénticos |
| AT6-33 | Monetización | Cualquier prenda | Revisar | Ninguna exclusiva de pago; sin tienda ni precios |
| AT6-34 | Regresión | Sin prendas fabricadas | Jugar | Idéntico al motor actual |
| AT6-35 | Efectos | Prismáticos y catalejo | Equipar | El catalejo sustituye, no suma |
| AT6-36 | Efectos | Gorro y morral | Botín clásico | +0,09 de probabilidad en total; sin cambios en E.6 hasta decidir D6-07 |
