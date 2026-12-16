# 01 · Informe ejecutivo

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Base: último commit de D.3 `75c7c7e3` y auditoría de la rama de Codex `01dd785b` (E.5), leída sin tocarla.

## Qué se propone

1. **Cinco modalidades temporizadas en un solo contenedor, el Astillero** [H]: la **Breve** que ya existe (sin cambios) y cuatro nuevas — **Estudio local** (30–60 min), **Campaña extendida** (2–4 h), **Expedición nocturna** (8 h), **Travesía de largo recorrido** (12 h) — más la **Gran expedición científica** (24 h). Son seis bandas, pero **no seis variantes de cada actividad**: Caravana, Excavaciones, Prospecciones y Taller conservan su modelo temporal propio (doc 02).
2. **Desbloqueo solo por investigación** [P]. Tres nodos nuevos (`d4_campanas`, `d4_largo`, `d4_gran`) y dos reutilizados (`n_logistica_1` → Extendida, `n_turnos_1` → Nocturna). El catálogo D.3 pasa de 94 a **97 nodos** en la adenda; D.3 no se sobrescribe.
3. **Recompensas con identidad propia** [H]: cada modalidad y objetivo tiene su tabla, sus tiradas y su especialización; ninguna es «la breve × constante». Las modalidades largas son **casi neutras en libras** (valor/coste de 0.96 a 1.52) porque E.5 señala exceso de ingresos; su atractivo está en materiales especializados, piezas de mapa acotadas y menos interacción.
4. **Liquidación automática** con estado separado de informe: la lectura del informe no condiciona el abono (doc 11–12). Excavaciones y prospecciones, hoy manuales, pasan a automáticas con migración sin pérdida ni duplicados.
5. **Informe consolidado único** al volver, sin ventanas en serie (doc 13).
6. **Colas limitadas por instalación** (0/0/1/2/3), con reserva anticipada y cancelación sin penalización arbitraria (docs 14–15).
7. **Producción pasiva sin conexión**: 8 h inicial, 10 h (`n_auxiliar_1`), 12 h (`n_auxiliar_3`). Reloj de actividades independiente: una expedición de 24 h termina con límite pasivo de 8 h (doc 16).

## Estado frente al motor

| Aspecto | Hoy [C] | Propuesta |
|---|---|---|
| Expediciones, Caravana, Sondeo | Liquidan solas por reloj | Sin cambios de mecánica |
| Excavaciones, prospecciones (ambas) | Cobro manual | Liquidación automática |
| Cancelación | No existe (solo contratos) | Nueva, con reembolso |
| Colas | No existen | Nuevas, por instalación |
| Límite offline | 8 h fijo (`MAX_OFFLINE_MS`) | 8/10/12 h derivado de compras |

## Decisiones tomadas (D4)

D4-01 contenedor único Astillero · D4-02 desbloqueo solo por investigación · D4-03 reutilizar nodos · D4-04 tablas propias · D4-05 neutralidad en libras · D4-06 presupuesto cartográfico · D4-07 extraordinarios previos a Norteamérica al 0,5 % por operación · D4-08 liquidación sin condicionar al informe · D4-09 informe consolidado · D4-10 cola por instalación · D4-11 reserva anticipada · D4-12 offline 8/10/12 con relojes separados · D4-13 conocimiento con rendimientos decrecientes por especie y estudios especializados · D4-14 migración de manuales a automáticas · D4-15 la nocturna no entrega relictos · D4-16 el equipo afecta libras y conocimiento, no el botín.

## Qué no se ha hecho

No se ejecutaron simulaciones (corresponden a Codex, E.6 y E.5B). Las cifras de valor son **aritmética de tablas** [A], no resultados simulados. Con 30 semillas aún pendientes en E.5, las referencias de ritmo por perfil son orientativas [E].

## Riesgos principales (doc 24)

Exceso de libras si se modifican los retornos; solape de capacidad entre nodos históricos y niveles; coordinación con E.5B sobre conocimiento; migración de trabajos heredados; reloj del dispositivo.
