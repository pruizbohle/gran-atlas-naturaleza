# 09 · Observaciones específicas

Etiquetas: **[C]** código · **[H]** hipótesis de diseño · **[S]** simulación pendiente (BAL-01A/B) · **[P]** decisión del propietario. Las cifras de código están detalladas en [datos-derivados-codigo.md](datos-derivados-codigo.md). No se propone aquí ningún cambio de valores, recetas ni contenido.

---

## 1. Paleontología

### 1.1 Diagnóstico

| Hecho | Estado |
|---|---|
| La prueba PALEO-01 completó los 30 montajes con 2.497 excavaciones simuladas en un único yacimiento | [C] `docs/ux02/pendientes-bal-01.md` |
| El código define 10 yacimientos; ninguno entrega un material que los demás no entreguen | [C] `app.js:3831-3834`, `mec04-society.js:21-23`, `mec09b-geography.js:35-37` |
| Las Islas Británicas son las más baratas en libras para fragmentos, dientes, huellas, garras y cráneos | [C] aritmética, `datos-derivados-codigo.md` §3 |
| Solo Namib y Columbia Británica mejoran el tiempo de ranura por cráneo (6,0 y 5,2 h frente a 12,5 h) | [C] aritmética |
| Los seis yacimientos de Asia, Sudamérica y Oceanía son peores que Namib y Columbia Británica en libras y en tiempo por cráneo | [C] aritmética |
| 6 de 30 montajes exigen cráneo; solo hay 6 cráneos en total en todas las recetas; huellas 9; garras 9 | [C] `datos-derivados-codigo.md` §4 |
| Los guijarros de río (20 unidades en dos montajes) no provienen de los yacimientos analizados | [C]; su fuente [S] |
| La cifra exacta de excavaciones depende de condiciones del motor no leídas (el cálculo con una tirada independiente da ~1.500 en vez de 2.497) | [S] |

**Lectura [H]:** el jugador no tiene razón de salir de Gran Bretaña; y si sale, solo gana tiempo (y solo en dos yacimientos) a costa de libras. Con miles de excavaciones iguales para llegar a la cola de los montajes con cráneo, la actividad se convierte en repetición.

Nota de coherencia temática **[H]**: los 30 montajes son dinosaurios, pterosaurios y reptiles marinos del Mesozoico. Siwalik, Punta Alta y los depósitos de moa son, por época geológica (Neógeno, Pleistoceno y Holoceno), poco adecuados a esos montajes; cualquier rediseño debería decidir si la «especialidad» de cada yacimiento es temática, mecánica o ambas **[P]**.

### 1.2 Criterios de diseño propuestos [H]

Objetivo: que cada yacimiento tenga un papel propio, que la dificultad esté repartida y que ningún montaje pase a ser inalcanzable.

**A. Incentivar excavaciones en distintos continentes.** Cada yacimiento debería ofrecer una ventaja que el británico no tenga y que sea valiosa en alguna fase. Las ventajas propuestas son de cuatro tipos:

| Tipo de ventaja | Cómo se manifiesta (criterio, sin valores) | Ejemplo de uso |
|---|---|---|
| Especialidad de material | Mayor probabilidad relativa de un material concreto (cráneo, garra, huella, diente) sin suprimir los demás | Un yacimiento «de cráneos», otro «de huellas» |
| Especialidad de familia | Mayor probabilidad de componentes de un grupo (terópodos, saurópodos, pterosaurios, marinos) | Facilita montajes de ese grupo |
| Conocimiento de estrato | Los hallazgos suman progreso acumulable por yacimiento que desbloquea modalidades o documentación | Reduce la repetición ciega |
| Valor secundario | Notas, conocimiento, coleccionables o prestigio específicos | Recompensa diferente a las libras |

**B. Diferenciar la dificultad por reconstrucción.** Propuesta de cuatro tiers, derivados únicamente de las cantidades de las recetas [C] (los tiers son [H]):

| Tier | Montajes | Criterio |
|---|---|---|
| A · Iniciales (9) | Compsognathus 16, Pterodactylus 18, Velociraptor 18, Archaeopteryx 20, Oviraptor 20, Deinonychus 26, Utahraptor 28, Ichthyosaurus 32, Gallimimus 32 | ≤ 32 fragmentos; sin cráneo |
| B · Intermedios (10) | Pteranodon 36, Therizinosaurus 36, Baryonyx 37, Mosasaurus 40, Allosaurus 41, Plesiosaurus 46, Parasaurolophus 49, Styracosaurus 52, Quetzalcoatlus 52, Elasmosaurus 55 | 33–60 fragmentos; sin cráneo |
| C · Mayores (7) | Apatosaurus 70, Brachiosaurus 75, Diplodocus 76, Carnotaurus 74, Triceratops 80, Iguanodon 81, T. rex 90 | 70–90 fragmentos; los cuatro últimos exigen cráneo |
| D · Cumbre (4) | Pachycephalosaurus 99, Stegosaurus 113, Spinosaurus 116, Ankylosaurus 122 | ≥ 99 fragmentos o materiales no fósiles |

La recompensa debería escalar con el tier (por ejemplo, prestigio, hitos de conjunto, piezas de exhibición propias). Qué recompensa tiene hoy cada montaje no se auditó **[S]**.

**C. Dar utilidad a cada yacimiento.** Cada yacimiento debería ser la mejor opción para al menos una necesidad en alguna fase: p. ej. el más barato para fragmentos en bloque (las Islas Británicas, ya lo son), el más rápido para cráneos, el mejor para huellas.

**D. Objetivos paleontológicos progresivos.** Cadena propuesta: (1) primeros montajes del tier A en la semana 1; (2) conjuntos por familia (terópodos, herbívoros, voladores, marinos) como hitos de colección; (3) «Campañas de yacimiento» con metas acumulables por continente; (4) el tier D como cierre del Museo. Ligar las campañas a la apertura de los continentes (Atlas) aprovecha estructuras ya existentes [C] (`reqResearch` por continente).

**E. Evitar miles de excavaciones idénticas.** Mecanismos candidatos (criterio):

- **Progreso de estrato**: cada excavación suma un marcador por yacimiento que, al llenarse, garantiza un hallazgo raro (cráneo, garra, huella). Elimina la cola de mala suerte.
- **Excavación especial** (nivel 5 del Campamento, huella garantizada [C]) ampliada a garantías de otros materiales por tipo de yacimiento.
- **Encargos paleontológicos** que paguen una pieza concreta con tiempo y dinero conocidos.
- **Trueque de duplicados** en Caravana para materiales raros.

**F. Mantener la alcanzabilidad de todos los montajes.** Criterio: *el camino lento* (excavaciones sin atajos) debe seguir permitiendo completar los 30 montajes, de modo que el progreso de estrato y los encargos sean aceleradores, no requisitos. Si algún material pasa a ser exclusivo de un yacimiento, ese yacimiento debe ser accesible dentro de la progresión principal (rango ≤ 20) **[P]**.

### 1.3 Para BAL-01A

- Número real de excavaciones para cada montaje y para el conjunto, por yacimiento y por perfil.
- Explicar la diferencia entre ~1.500 (una tirada por excavación) y 2.497.
- Fuente de los guijarros de río.
- Cuánto aporta cada recompensa (prestigio, ingreso, hitos) por montaje.
- Distribución de las excavaciones entre yacimientos con un jugador racional frente a otro con política de yacimiento fijo.

---

## 2. Equipamiento: identidades funcionales preliminares

**No se proponen efectos numéricos, recetas ni fuentes de obtención.** Solo identidad funcional, es decir, qué papel juega cada prenda y qué decisión impone. Contexto: el código aún no define efectos, recetas ni fuentes [C] `docs/ux02/pendientes-bal-01.md`.

**Principio de diseño [H]:** las cuatro prendas deben diferir en *qué problema resuelven*, no en cuánto mejoran lo mismo. Una escalera de «+X %, +2X %, +3X %, +4X %» daría una única decisión (comprar la siguiente) y volvería obsoletas a las anteriores.

| Prenda | Identidad | Qué problema resuelve | Cuándo brilla | Decisión que impone |
|---|---|---|---|---|
| Chaleco de naturalista | **Recolección y orden** | Aprovechar mejor cada observación y excavación; llevar más y mejor | Fases de expansión y consolidación; sesiones de Campo y Excavaciones | Equiparlo al maximizar piezas por salida, frente a las otras |
| Chaqueta de exploración | **Alcance y movilidad** | Llegar a más sitios con menos fricción: rutas, regiones nuevas, tiempos | Apertura de continentes, expediciones normales | Equiparla al abrir territorio o al lanzar expediciones |
| Abrigo impermeable | **Condiciones adversas** | Operar con lluvia, tormenta y climas duros; acceder a ventanas de observación y hábitats que otras prendas penalizan | Hábitats húmedos, marinos y estacionales; apariciones ligadas a condiciones | Equiparlo cuando la condición del lugar lo premia |
| Abrigo avanzado de expedición | **Extremos y apuesta** | Expediciones largas y entornos extremos (polares, abisales); modalidades especiales (ampliada, profunda, especial) | Maestría y cola larga; Puerto científico, polos y abismos | Equiparlo cuando se apuesta por una salida cara y de mayor riesgo/recompensa |

Criterios adicionales **[H]**:

1. **Contexto, no jerarquía.** Cada prenda debe ser la mejor en algún contexto y no mejor en todos, de modo que se alternen. Esto exige que el juego tenga contextos diferenciables (hábitat, estación, modalidad), lo cual [C] ya existe en Campo (estación, hábitat, hora, método) y en Campamento (modalidades).
2. **Ranura y combinación [P].** Si hay una sola ranura de torso, la decisión es de contexto; si hay varias, hay que evitar combinaciones triviales (todas a la vez). Decidirlo antes de implementar.
3. **Fuente coherente con la fase.** El chaleco y la chaqueta deberían estar al alcance en semanas 1–4, el impermeable en el mes 2–3 y el abrigo avanzado en la maestría. El abrigo avanzado no debe ser prerrequisito de la progresión principal **[P]**.
4. **Narrativa.** Cada prenda debe vincularse a una historia de época (el chaleco de bolsillos del colector, la chaqueta de viaje, el impermeable de marino, el abrigo de grandes expediciones) para sostener el valor aunque se supere su utilidad mecánica.
5. **Pendiente [S]:** medir con el simulador cuántas decisiones reales induce el conjunto, para evitar que una prenda domine.

---

## 3. Legendarios y relictos

### 3.1 Estado en el código

- **Legendarios**: 30 ejemplares con identidad propia (`app.js:1828`, p. ej. Silverback, Ámbar, Niebla, Fenrir). El mecanismo de aparición y su probabilidad **no se auditó en este análisis [S]**.
- **Relictos**: 20. Probabilidad por tirada de 0,02 %, 0,05 %, 0,12 % o 0,3 % según los indicios acumulados (0 a 3) [C] `app.js:3827`, `app.js:4081`. Los indicios se obtienen con Prospecciones; nunca entregan por sí solos un relicto (`mec02-camp.js`).
- La unidad de la tirada (por encuentro, por prospección u otra) es **[S]**.

### 3.2 Frecuencia deseable [H]

Para el jugador regular:

| Tipo | Primer hallazgo | Cadencia posterior | Mes 6 | Año 1 |
|---|---|---|---|---|
| Legendarios (30) | Semana 2, guiado | 1 cada 10–14 días al inicio; acelera con conocimiento y preparación | 12–15 | 25–30 |
| Relictos (20) | Mes 1–2 con indicios | 1 cada 3–4 semanas | 6–8 | 12–16 |

Objetivo de experiencia: que cada hallazgo sea un acontecimiento memorable pero no inalcanzable ni trivial. El percentil 95 de espera debería ser como mucho el doble de la mediana (I-16).

### 3.3 Equilibrio entre azar, preparación, indicios y búsqueda activa [H]

| Componente | Función |
|---|---|
| Azar | Mantiene la emoción y la sorpresa |
| Preparación | Convierte decisiones (hábitat, hora, estación, método, equipamiento) en probabilidad |
| Indicios | Dan progreso visible y acumulable; el relicto ya lo usa (0–3 indicios) |
| Búsqueda activa | Permite gastar tiempo y recursos para aumentar la certeza |

Criterios:

1. **Ninguna pieza debe depender solo de una probabilidad muy baja.** El valor de 0,02 % sin indicios [C] convierte el relicto en una lotería si no se ha prospectado; es razonable solo si el sistema de indicios es el camino normal. Confirmar en simulación qué porcentaje de relictos se obtiene con 3 indicios frente a 0 **[S]**.
2. **Garantía de mala suerte.** Un contador acumulativo (por prospección o por región) que fuerce el hallazgo tras un máximo razonable de intentos.
3. **Pistas antes que premios.** Cada legendario debería poder anunciarse mediante rastros, rumores o descripciones (Cuaderno, Atlas) para convertir la espera en búsqueda.
4. **No triviales.** El primer legendario puede ser guiado; los demás deben exigir condiciones (hábitat, hora, estación, equipamiento).
5. **Escalado.** Los de las regiones tardías pueden exigir mayor preparación.

### 3.4 Simulaciones necesarias

- Número de tiradas necesarias por relicto con 0, 1, 2 y 3 indicios, por perfil.
- Distribución (mediana, percentil 95) del tiempo hasta cada legendario, con el mecanismo actual.
- Proporción de relictos obtenidos con 3 indicios.

---

## 4. Investigación

### 4.1 Hechos [C]

- 57 nodos, 55 aristas, 6 raíces, 5 ramas (exploración 16, naturalismo 11, expediciones 15, museología 9, sociedad 6) `docs/ux02/grafo-investigacion.json`.
- Costes de 20–65 £ al inicio, 90–800 £ en el medio y 4.500–6.800 £ al final (`app.js:2099-2222`).
- Hay nodos de capacidad (Astillero, Excavaciones coordinadas, Laboratorio de fósiles, Gabinete), de mejora porcentual (Prismáticos, Capacitación), de automatización (Método I–IV), de acceso geográfico (cartografías) y de conversión (Fondos ×1–×1000).

### 4.2 ¿Ofrecen decisiones significativas?

| Fase | Decisión real | Observación [H] |
|---|---|---|
| Día 1 | Alta: seis raíces, varias opciones asequibles | Buena: cada elección cambia el estilo |
| Semanas 2–8 | Media: varias ramas con pocas dependencias | Conviene que cada rama tenga al menos un nodo de interés por mes |
| Meses 3–6 | Baja: lo que queda son nodos caros de acceso (polos, mares, abismos 4.500–6.800 £) | Es una cola de compra, no de decisión |
| Mes 6+ | Ninguna | Se completa el árbol |

### 4.3 ¿Mantienen utilidad durante las fases? [H]

- **Obsolescencia probable:** Prismáticos, Cuaderno, Método I–III, Novato. Una vez comprados, no se vuelven a pensar.
- **Utilidad sostenida:** capacidad (Astillero, Excavaciones coordinadas, Segundo destacamento) y acceso territorial.
- **Cuestión [P]:** si los nodos de mejora porcentual deben seguir siendo relevantes después del mes 2 (por ejemplo, por sinergias con colecciones o equipamiento).

### 4.4 Criterios de revisión [H]

1. Cada rama debe ofrecer al menos una decisión significativa por fase.
2. El ritmo de desbloqueo debe medirse con I-02: no más de 2–3 nodos relevantes por sesión en la primera semana; después, 1–2 por semana.
3. Los nodos tardíos de acceso deben ser hitos celebrables, con novedad visible (región, tipo de actividad) y no solo un coste alto.
4. Las dependencias existentes **no se alteran** sin acuerdo [P] (el árbol UX-02F conserva los valores previos).

---

## 5. Offline

### 5.1 Hechos [C]

- Tope: 8 horas (`app.js:4`).
- Se aplica al tick (`app.js:5932`), al ingreso de artefactos (`app.js:9896`) y valida que ningún trabajo supere 8 h (`app.js:5842`).
- Límite automático: 100 avistamientos por especie y hora (`app.js:5`).

### 5.2 ¿Permite progresar sin obligar a conectarse de noche? [H]

El jugador regular con ausencia nocturna de 22:00 a 07:30 (9,5 h) pierde 1,5 h de producción pasiva por noche. Contra un total de ~22 h de ausencia por día, eso es ≈ 7 % del tiempo ausente. Por lo tanto **el tope no obliga a conectarse de noche para el perfil regular**.

Para el perfil casual (una sesión al día, ausencia de 24 h) solo se contabilizan 8 h de 24: **se pierde el 67 % del tiempo ausente**, lo que penaliza de forma desproporcionada a quien entra menos. Es un riesgo de diseño respecto al objetivo «ausencia de presión excesiva por conectarse».

### 5.3 Qué hace falta saber [S]

- Qué fracción de la progresión total proviene de ingresos pasivos y automáticos frente a acciones activas, por perfil.
- Cuánto se pierde con 9,5 h, 12 h y 24 h de ausencia.
- Si las actividades con ranura (excavaciones, expediciones, prospecciones) quedan reclamables sin límite temporal o están afectadas por el tope.

### 5.4 Criterios [H][P]

1. Que una noche normal (hasta 10 h) quede cubierta sin pérdida; valorar 10–12 h **[P]**.
2. Que la ausencia de más de un día no castigue más de lo razonable: una curva decreciente (cobertura plena hasta 8–10 h y fracción después) en vez de un corte brusco puede ser más amable que el tope plano.
3. Que ninguna actividad ni evento de pérdida irreversible requiera conexión nocturna.

---

## 6. Coleccionables

### 6.1 Hechos [C]

431 piezas en 32 colecciones. Caravana permite intercambiar comunes (nivel 2), regionales (3), raras (4) y especializados/muy raras (5) (`mec02-camp.js`). Las ampliaciones del Museo se abren con el rango 11 y las maravillas con el 14 (`mec04-society.js`). Las excavaciones de nivel 5 incluyen las siete maravillas y piezas muy raras de yacimiento (`mec02-camp.js`).

### 6.2 Completar una colección frente a acumular sin límite [H]

| Concepto | Qué debe ofrecer |
|---|---|
| Completar una colección | Un hito finito con recompensa (prestigio, ventaja o desbloqueo) |
| Acumular piezas | Utilidad limitada: no debe haber crecimiento infinito sin función |
| Duplicados | Un destino activo y con decisión (intercambio, exhibición alternativa, encargo, conversión) |
| Rareza | Escasez que comunique valor, sin cuello extremo |
| Exhibición | Visibilidad con sentido: qué se muestra, cuánto cuenta, por qué |

### 6.3 Criterios [H]

1. **Utilidad de duplicados:** al menos tres destinos viables por tipo (Caravana, encargos, exhibición rotativa o conversión).
2. **Límite saludable:** que existan topes de exhibición y de ingreso asociado, de modo que acumular copias adicionales no aporte más allá de cierto punto.
3. **Intercambio con propósito:** que el intercambio sea una vía de completar la cola de una colección, no solo de venta.
4. **Rareza coherente:** las piezas raras deben tener una vía activa (encargo, comercio, expedición dirigida), además del azar.
5. **Colecciones completas como hito de cierre:** de las 32 colecciones, solo 6 se exigen para el rango 20 [C]; el resto debe tener recompensa propia **[P]**.

### 6.4 Indicadores [S]

I-11 (utilidad de duplicados), I-07 (recursos sin destino), I-17 (completismo parcial).
