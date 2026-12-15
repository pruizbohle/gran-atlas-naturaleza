# 02 · Ciclos de juego y economía

Etiquetas: **[C]** código · **[H]** hipótesis · **[S]** pendiente de simulación · **[P]** propietario.

## 1. Auditoría de ciclos

Para cada ciclo: qué aporta, si tiene suficientes decisiones, variedad y recompensas, y su fragilidad principal.

### Ciclo inmediato (segundos a un minuto)

Observar fauna, identificar especies, obtener materiales, completar etapas de conocimiento, consultar descubrimientos.

- **Aporta**: gratificación inmediata y el núcleo de coleccionismo.
- **Decisiones [H]**: bajas. Lo único con elección es dónde y cuándo observar; la probabilidad base manual es 50 % (`app.js:2100`) y mejora con prismáticos.
- **Variedad [H]**: depende del catálogo regional; hay 125 regiones y 1.000 especies, pero el ciclo repite el mismo gesto.
- **Recompensa**: especies, materiales, conocimiento.
- **Riesgo [H]**: rendimientos decrecientes cuando las especies de la región se agotan. La automatización (Método de rastreo I–IV, ayudantes, capacitación) reduce aún más la participación manual. El límite automático es 100 avistamientos por especie y hora (`app.js:5`), un tope poco probable de alcanzar, **[S]**.
- **Evaluación**: suficiente al inicio; necesita refuerzo de variedad a partir de la segunda semana.

### Ciclo de sesión (5–15 minutos)

Investigar, fabricar, iniciar y reclamar actividades, gestionar equipamiento, intercambiar, publicar monografías.

- **Aporta**: planificación y conversión de recursos en progreso.
- **Decisiones [H]**: las más ricas del juego (qué investigar, qué fabricar, qué iniciar). Es el ciclo que más define la sensación de agencia.
- **Recompensa**: desbloqueos, mejoras, ingresos.
- **Riesgo [H]**: la lista de actividades disponibles crece por acumulación y el jugador puede sentir obligación de «recorrer la lista» en cada visita.
- **Evaluación**: es el ciclo central para la experiencia; las propuestas de BAL-01D se concentran aquí.

### Ciclo diario (3–4 sesiones al día)

Expediciones, excavaciones, prospecciones, subvenciones, comercio, ingresos del Museo, encargos, progresión offline.

- **Aporta**: sensación de recompensa por volver.
- **Decisiones [H]**: moderadas. Hay varias fuentes de ingreso pero su rentabilidad es parecida entre sí (ver §3), lo que reduce la importancia de elegir.
- **Recompensa**: libras, conocimiento, materiales y piezas.
- **Riesgo clave [C][H]**: las actividades duran entre 1,5 y 16 minutos (`app.js:4696+`, `3831+`) y el jugador de referencia regresa cada 4–6 horas. La mayoría del tiempo entre sesiones hay ranuras terminadas sin reclamar. El tope offline de 8 horas **no** es el cuello de botella para estas actividades, solo para ingresos pasivos y búsquedas automáticas. El factor limitante pasa a ser el número de ranuras: capacidad histórica (1–2 excavaciones y prospecciones según investigación; 2 expediciones más «Segundo destacamento») más el bono del Campamento (hasta +2 por instalación en nivel 5) y 1 a 4 rutas comerciales (`mec02-camp.js:23-74`). El total exacto por combinación es **[S]**.
- **Evaluación**: el ciclo diario es correcto en forma pero potencialmente plano en recompensa por sesión. **[S]**

### Ciclo de largo plazo (semanas a meses)

Desbloqueo territorial, colecciones, Campamento, ascenso, reconstrucciones, artefactos, legendarios y relictos, logros.

- **Aporta**: sentido de dirección y completismo.
- **Decisiones [H]**: dónde invertir primero (qué instalación, qué región, qué colección).
- **Riesgo [C][H]**: la progresión principal solo requiere la mitad del catálogo; los rangos 13 a 20 no abren capacidades, salvo el 14. Hay metas largas (legendarios, relictos, 30 montajes) sin hito institucional que las marque.
- **Evaluación**: el tramo 1–3 meses está bien estructurado por rangos; el tramo 4–12 meses queda sostenido solo por completismo voluntario.

## 2. Mapa de motivación por ciclo [H]

| Ciclo | Motor principal | Motor secundario | Si falla |
|---|---|---|---|
| Inmediato | Curiosidad, novedad | Juego táctil | Se percibe tedio y se abandona |
| Sesión | Agencia, eficiencia | Orden y planificación | Se siente lista de tareas |
| Diario | Hábito, recompensa por volver | Progreso garantizado | Se siente obligación de conectar |
| Largo plazo | Dominio, completismo | Identidad (el título de rango) | No hay razón para seguir tras el rango 20 |

## 3. Economía conceptual

### Fuentes y sumideros

| Elemento | Fuentes | Sumideros | Estado |
|---|---|---|---|
| Libras | Expediciones (premio), subvenciones, comercio, Museo, encargos, ascenso de rango, ingreso de artefactos | Costes de investigación, expediciones, excavaciones, fabricación, mejoras del Campamento, aportes a la Sociedad | [C] parcial; balance neto **[S]** |
| Conocimiento | Observación, ascensos, aportes (£100 → 70), notas | Investigaciones, expediciones, yacimientos | [C] parcial |
| Notas de campo | Expediciones MEC-04 (850–1.300) | Catálogo de notas (+50 %) | [C] parcial |
| Materiales | Observaciones, excavaciones, comercio | Taller, montajes, colecciones | [S] |

### Rentabilidad de actividades [C][H]

- Expediciones: neto de 16 a 45 £/min según destino (tabla en `datos-derivados-codigo.md`). El destino con mayor rentabilidad neta en libras es Etiopía (45 £/min), no el más tardío. A partir de MEC-04 los destinos rinden 29–33 £/min, casi iguales. Esto es una señal débil porque no incluye drops, notas, conocimiento ni especies descubiertas. **[S]**
- Excavaciones: el coste en libras por material crece entre 4 y 10 veces entre el yacimiento británico y los lejanos, sin diferencia de contenido. Solo se mejora el tiempo por cráneo en dos casos (Namib, Columbia Británica).
- Aportes a la Sociedad: conversión fija £100 → 70 conocimiento en las cuatro escalas. No hay incentivo económico para elegir entre ×1 y ×1000; la escala es solo comodidad.

### Decisiones de consumo frente a conservación [H]

- **Libras**: gastar en investigaciones y mejoras es dominante hasta que se completa el árbol relevante; después no hay un uso claro. Se necesita un sumidero con decisiones.
- **Materiales y duplicados**: no hay evidencia en el código revisado de que los duplicados tengan un destino uniforme (comercio, intercambio de coleccionables, exhibición). Auditar su utilidad real es **[S]**.
- **Piezas únicas**: los montajes son `unique:true` (una sola copia por montaje), lo que fija una meta cerrada: bien para completismo, pero no hay recompensa por repetir.

## 4. Riesgos económicos

| Riesgo | Indicio | Clasificación |
|---|---|---|
| Inflación de libras | Umbrales `income` hasta 2.000.000 frente a costes máximos de ~6.800 £ | [C] datos, **[S]** interpretación |
| Crecimiento exponencial | Multiplicadores y atractivo de artefactos con tope (`ATTRACTION.cap`) | [C] hay tope; efecto total **[S]** |
| Recursos sin utilidad | Libras tras completar el árbol; aportes ×1000 | [H] |
| Actividades inferiores | Yacimientos lejanos, destinos MEC-04 vs Etiopía | [C] aritmética |
| Estrategias dominantes | Excavar solo en Islas Británicas; reclamar siempre las rutas más rentables | [C] aritmética |
| Cuellos de botella | Cráneos (6 de 30 montajes), huellas y garras | [C] aritmética, **[S]** tiempos |
| Esperas improductivas | Duraciones de 1,5–16 min con ausencias de 4–6 h | [C][H] |
| Repetición excesiva | Miles de excavaciones iguales para completar montajes | [C] (2.497 en PALEO-01) |
| Desbloqueos muy rápidos | Investigaciones iniciales de 20–65 £; la curva del primer día debe medirse | [S] |
| Contenido obsoleto | Investigaciones iniciales (métodos de rastreo) y yacimiento británico | [H] |
