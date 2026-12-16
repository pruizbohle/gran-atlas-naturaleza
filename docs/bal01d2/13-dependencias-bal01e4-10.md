# 13 · Dependencias para BAL-01E.4–10

Orden y fases de `docs/bal01d/20-configuraciones-bal01e.md` (E4 investigaciones y progresión geográfica; E5 economía; E6 actividades cronometradas; E7 paleontología; E8 equipamiento; E9 coleccionismo y extraordinarios; E10 integración). Codex ejecuta E0–E3; D.2 no duplica sus simulaciones.

## 1. Qué debe resolver el propietario antes de cada fase

| Fase | Decisiones previas | Insumos de D.2 |
|---|---|---|
| E4 | D-23, D-24, D-32, D-33 | `catalogo-investigaciones-revisado.csv`; modelo de primera visita |
| E5 | D-25, D-29, D-31, D-35 | Escalas de coste; alternativas del Cuaderno |
| E6 | D-27 | Cinco modalidades |
| E7 | D-28 | Tres opciones |
| E8 | D-36, D-34 | Cuatro definiciones |
| E9 | (ninguna nueva) | Relictos: sin cambios de diseño; reserva del contador |
| E10 | Todas | Curva revisada |

## 2. Desarrollo de motor que implica (27 nodos «N»)

| Función | Fase | Dependencia |
|---|---|---|
| Marca permanente de primera visita por continente | E4 | `regionsVisited` existente |
| Requisito de visita en nodo de investigación | E4 | Marca anterior |
| Tope por etapa (ayudantes, cupo) | E4 | Variante D-33 |
| Fuente dirigida y su modificador por ruta | E4 | Resultados de E3 |
| Receta con requisito de investigación (Cuadrante) | E4 | `reqItem` existente |
| Nuevas rutas de preparación | E4 | E3 |
| Tres modalidades de Campo | E6 | D-27 |
| Dificultad y proyectos por montaje | E7 | D-28 |
| Efectos y recetas de Torso | E8 | D-36 |
| Modificadores marinos | E4 | Rutas de Océanos |

## 3. Hipótesis para Codex (añadidas a `docs/bal01d/23-hipotesis-codex.md`)

| Id | Hipótesis | Métrica | Muestra | Fase |
|---|---|---|---|---|
| H-B19 | Con la curva distribuida el conocimiento puede ser escaso en Europa y Asia | Conocimiento semanal frente a la demanda de monografías | 30 semillas | E4–E5 |
| H-B20 | La entrada a Asia, África y Norteamérica cae en rangos amplios | Día de entrada (distribución) | 30 semillas, 3 perfiles | E4 |
| H-B21 | Cuaderno U, R, G y UR cambian el día de la primera monografía y de Asia | Días y £ por monografía | 30 semillas | E5 |
| H-B22 | «Compilar Atlas» es repetible por operación y alimenta prestigio | Prestigio del Atlas por operación | 10 semillas | E5 |
| H-B23 | Una ruta de factor `f = duración/300 s` es neutra por tiempo de ranura | Tiempo de ranura por 10 fragmentos | 30 semillas | E3 |
| H-B24 | Las tres bandas nuevas no producen un exceso de relictos nocturnos | Relictos por noche | 10 semillas | E6, E9 |

## 4. Riesgos conocidos

- Todo resultado cuantitativo de B.3 procede de **una semilla**; las decisiones que lo usan están marcadas.
- La producción de conocimiento bajo la curva distribuida es un punto sin medir.
- La compatibilidad de las partidas existentes (derecho adquirido) con la marca de visita exige una conversión simple por `regionsVisited`.
