# 07 · Matriz de riesgos de diseño

Etiquetas de evidencia: **[C]** confirmada en código · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.

Impacto y probabilidad son juicios de diseño (Alto, Medio, Bajo), no medidas. Prioridad = impacto en la experiencia del jugador regular. Las mitigaciones son criterios para BAL-01D; no hay cambios implementados.

## Matriz

| ID | Riesgo | Evidencia | Estado | Impacto | Prob. | Criterio de mitigación | Indicador |
|---|---|---|---|---|---|---|---|
| R01 | **Ranuras ociosas.** Actividades de 1,5–16 min frente a ausencias de 4–6 h | Duraciones en `app.js:3831+`, `4696+`; perfil regular en [06](06-perfiles-jugador.md) | [C] duraciones, [H] efecto | Alto | Alta | Capacidades y duraciones coherentes con ventanas de ausencia; actividades de varias horas o de lotes grandes; recompensa por reclamar que no caduque | I-06 |
| R02 | **Mitad del contenido sin incentivo institucional.** El rango 20 exige ≤50 % del catálogo | `mec04-society.js:93-111` | [C] | Alto | Alta | Vincular hitos medios y altos a montajes, legendarios o relictos (decisión [P]); metas propias post-rango 20 | I-17, I-20 |
| R03 | **Ascensos sin novedad (rangos 13–20).** Solo el 14 abre capacidades | Tabla de rangos | [C] | Alto | Alta | Dotar a rangos altos de capacidades, estilos de juego o encargos exclusivos | I-02, I-03 |
| R04 | **Inflación de libras.** Requisitos `income` hasta 2.000.000 frente a costes ≤ 6.800 £ | `mec04-society.js`, `app.js:2222` | [C] datos; interpretación [S] | Alto | Media-alta | Sumideros de peso con decisiones (mejoras escalonadas, patrocinios, subvenciones que se gastan, restauración de piezas) | I-07, I-10 |
| R05 | **Crecimiento exponencial.** Multiplicadores acumulables y ayudantes (tope +45 % de probabilidad automática [C]) | `app.js:2100+` | [C] topes parciales; resto [S] | Medio | Media | Verificar topes totales en simulación; evitar multiplicadores multiplicativos sin tope | I-10 |
| R06 | **Recursos sin utilidad.** Libras tras completar árbol; duplicados; materiales de nivel inferior | Sin evidencia directa | [H] | Medio | Media | Cada recurso con al menos un uso en cada fase; conversión de excedentes | I-07, I-11 |
| R07 | **Actividades claramente inferiores.** Seis yacimientos dominados; destinos MEC-04 casi iguales | `datos-derivados-codigo.md` §3, §5 | [C] aritmética | Medio-alto | Alta | Dar a cada yacimiento y destino una ventaja distintiva (materiales, riesgos, bonos, especies) | I-10, I-18 |
| R08 | **Estrategia dominante en excavaciones.** Islas Británicas más baratas para todos los materiales | `datos-derivados-codigo.md` §3 | [C] aritmética | Alto | Alta | Reasignar materiales exclusivos por yacimiento (criterio en [09](09-observaciones-especificas.md)) | I-18 |
| R09 | **Cuellos de botella de cráneos, huellas, garras.** 6 cráneos, 9 huellas y 9 garras para 30 montajes | `datos-derivados-codigo.md` §4 | [C] cantidades | Alto | Alta | Mecanismos de progreso (indicios, prospecciones, encargos) para materiales raros | I-14, I-18 |
| R10 | **Esperas improductivas.** Tiempo con ranuras vacías o sin objetivo | R01 + ciclo diario | [H] | Alto | Alta | Siempre al menos una acción útil por sesión; previsualizar cuándo habrá algo | I-06 |
| R11 | **Repetición excesiva.** 2.497 excavaciones simuladas en PALEO-01 | `docs/ux02/pendientes-bal-01.md` | [C] | Alto | Alta | Diferenciar yacimientos; excavación especial más valiosa; encargos de piezas dirigidas | I-14, I-18 |
| R12 | **Desbloqueos demasiado rápidos al inicio.** Primeras investigaciones de 20–65 £ | `app.js:2100+` | [C] costes; ritmo [S] | Medio | Media | Verificar que el ritmo del día 1 no consuma lo principal de semana 1; no ofrecer tantos nodos de golpe | I-02, I-03 |
| R13 | **Contenido obsoleto.** Nodos de precisión y yacimiento británico tras mes 2–3 | Árbol y tabla de yacimientos | [H] | Medio | Media | Conservar utilidad marginal (cuota mínima, bono de colecciones) o integrar en la identidad de la fase | I-05, I-09 |
| R14 | **Tope offline sin cubrir la noche.** 8 h frente a 9,5 h del perfil regular | `app.js:4`; [06](06-perfiles-jugador.md) | [C] valor; efecto [S] | Medio | Media | Valorar mecanismos (ver [09](09-observaciones-especificas.md)); decisión [P] | I-06 |
| R15 | **Presión por conectarse.** Eventos y encargos con caducidad | Existencia de eventos [C] | [H] | Medio-alto | Media | Ventanas ≥ 48–72 h; reclamación diferida; sin pérdida irrecuperable | I-03, I-06 |
| R16 | **Legendarios y relictos como lotería.** Relictos 0,02–0,3 % por tirada [C] sin otro progreso aparente | `app.js:3827`; `mec02-camp.js` | [C] tasas; efecto [S] | Medio | Media | Indicios con progreso acumulable; búsqueda activa; límite de mala suerte | I-16 |
| R17 | **Equipamiento escalonado.** Cuatro prendas sin identidad definida | `docs/ux02/pendientes-bal-01.md` | [C] pendiente | Medio | Media | Diseñar cada prenda como un estilo (ver [09](09-observaciones-especificas.md)) | I-10, I-15 |
| R18 | **Automatización que sustituye al Campo.** Método IV y ayudantes | `app.js:2103-2106` | [C] nodos | Medio | Media | Preservar valor al observar a mano; incentivos activos; especies solo observables manualmente | I-12, I-14 |
| R19 | **Rendimiento de expediciones casi plano.** 29–33 £/min en MEC-04; Etiopía 45 | `datos-derivados-codigo.md` §5 | [C] aritmética | Medio | Alta | Diferenciar por especies, notas, coleccionables o riesgos en lugar de libras | I-10 |
| R20 | **Fondos científicos sin decisión.** Conversión fija £100 → 70 en las cuatro escalas | `app.js:2120-2123` | [C] | Bajo | Alta | Tratarlos como comodidad; integrar un coste de oportunidad si se quiere que haya decisión | I-04 |
| R21 | **Instalaciones provisionales.** Efectos marcados «provisional» o «preparado» | `mec02-camp.js:23-74` | [C] | Medio | Alta | Resolver en BAL-01D con datos de BAL-01A | I-15 |
| R22 | **Hito final institucional corto de decisiones.** Los rangos 16–20 dependen de contadores | Tabla de rangos | [C]+[H] | Medio | Media | Hitos con decisión (elegir línea de patronazgo, por ejemplo) | I-04 |
| R23 | **Diferencia excesiva entre casual e intensivo.** | Sin evidencia directa | [S] | Medio | Media | Verificar el cociente de velocidades; tope aspiracional ×2–3 | I-19 |
| R24 | **Atractivo del Museo con tope.** Ingreso por artefactos limitado (`ATTRACTION.cap`) | `app.js:9896` | [C] existe tope; valor [S] | Bajo-medio | Media | Verificar que el tope se alcanza pronto y qué incentivo queda después | I-10 |

## Los diez riesgos de mayor impacto previsto

Ordenados por impacto sobre la experiencia del jugador regular:

1. R01 Ranuras ociosas
2. R02 Mitad del contenido sin incentivo institucional
3. R08 Estrategia dominante en excavaciones
4. R03 Ascensos sin novedad
5. R04 Inflación de libras
6. R09 Cuellos de botella de materiales raros
7. R11 Repetición excesiva en paleontología
8. R10 Esperas improductivas
9. R07 Actividades claramente inferiores
10. R15 Presión por conectarse

## Riesgos que dependen de la simulación

R04, R05, R12, R14, R16, R23 y R24 no pueden cerrarse sin BAL-01A. Se listan con los experimentos requeridos en [10](10-hipotesis-simulacion.md).
