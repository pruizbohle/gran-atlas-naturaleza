# 11 · Propuestas preliminares para BAL-01D

**Son propuestas de diseño, no cambios.** No modifican valores, recetas, catálogos, motor ni interfaz. Se entregan como criterios que BAL-01D podrá concretar *después* de las simulaciones de BAL-01A y la medición de BAL-01B. Todas están sujetas a decisión del propietario **[P]**.

Ordenadas por impacto previsto en la experiencia del jugador regular. Cada una indica la evidencia, el riesgo atendido ([07](07-matriz-riesgos.md)), su dependencia de simulación y el alcance (pequeño, medio, grande).

## Prioridad 1 · Alto impacto

### P1. Cadencia de objetivos a corto plazo y ranuras útiles

- **Atiende**: R01, R10, R12.
- **Evidencia**: duraciones de 1,5–16 min [C]; ausencias típicas de 3–6 h [H].
- **Criterio**: asegurar en cada sesión del regular 2–4 decisiones reales, al menos un objetivo visible a ≤ 1 sesión y ranuras cuya duración y capacidad coincidan con las ventanas de ausencia. Valorar actividades de duración larga (horas) y reclamación diferida, y lotes más grandes por sesión.
- **Simulación**: H-19, H-22.
- **Alcance**: medio. **[P]** aceptar actividades de varias horas.

### P2. Capa de metas post-rango 20 y contenido real en rangos 13–20

- **Atiende**: R02, R03, R22.
- **Evidencia**: el rango 20 exige ≤ 50 % del catálogo [C]; los rangos 13, 15–20 no abren capacidades [C].
- **Criterio**: vincular hitos medios y altos con montajes, legendarios y relictos; ofrecer títulos honoríficos, encargos exclusivos o líneas de patronazgo que el jugador elija; mantener un horizonte de metas con decisión tras el rango 20.
- **Simulación**: H-04, H-06, H-26.
- **Alcance**: grande. **[P]** qué contenido nuevo se permite (el análisis actual no crea contenido).

### P3. Diferenciación de yacimientos y progreso de estrato

- **Atiende**: R07, R08, R09, R11.
- **Evidencia**: seis yacimientos dominados; Islas Británicas más baratas en todo [C]; 6 cráneos para 30 montajes [C].
- **Criterio**: ver [09](09-observaciones-especificas.md) §1.2: especialidades por yacimiento, progreso de estrato, garantías por yacimiento, encargos paleontológicos y tiers de montajes. El camino lento debe seguir completando los 30 montajes.
- **Simulación**: H-11, H-14 a H-18.
- **Alcance**: medio-grande. **[P]** si la especialidad es temática, mecánica o ambas.

### P4. Sumideros económicos con decisión en el tramo tardío

- **Atiende**: R04, R05, R06.
- **Evidencia**: requisitos `income` hasta 2.000.000 frente a costes máximos de 6.800 £ [C].
- **Criterio**: antes de proponer sumideros, definir `income` (H-08). Si la inflación se confirma: mejoras escalonadas y escalables del Campamento y el Museo, patrocinios con duración, subvenciones que consuman recursos, restauraciones y piezas de prestigio. Evitar sumideros que no ofrezcan nada visible.
- **Simulación**: H-07, H-08, H-12, H-13.
- **Alcance**: medio. Dependencia alta de BAL-01A.

## Prioridad 2 · Impacto medio-alto

### P5. Identidad funcional del equipamiento

- **Atiende**: R17.
- **Criterio**: aplicar las cuatro identidades (recolección, alcance, condiciones adversas, extremos) de [09](09-observaciones-especificas.md) §2, con decisión de ranura única o múltiple y sin escalones de una sola bonificación. No se proponen recetas ni valores.
- **Simulación**: medir decisiones reales y dominancia.
- **Alcance**: medio. **[P]** ranura y fuente de obtención.

### P6. Mecanismos de progreso para legendarios y relictos

- **Atiende**: R16.
- **Criterio**: pistas visibles, garantía por mala suerte, búsqueda activa; primer legendario guiado en la semana 2; cadencias objetivo de [09](09-observaciones-especificas.md) §3.2.
- **Simulación**: H-27.
- **Alcance**: medio.

### P7. Cobertura de la ausencia y reclamación

- **Atiende**: R14, R15, R01.
- **Criterio**: asegurar que una noche de hasta 10 h no pierda producción; valorar una curva decreciente más allá del tope en vez de un corte; garantizar reclamación diferida de eventos y encargos sin pérdida irreversible.
- **Simulación**: H-20, H-21.
- **Alcance**: pequeño-medio. **[P]** valor del tope y curva.

### P8. Diferenciación de expediciones y destinos

- **Atiende**: R07, R19.
- **Criterio**: que cada destino aporte algo distinto (especies, notas, coleccionables, riesgos o bonos) más allá de las libras, para que la jerarquía no sea plana.
- **Simulación**: H-09, H-10.
- **Alcance**: medio.

## Prioridad 3 · Impacto medio

### P9. Utilidad de duplicados, exhibición y rareza

- **Atiende**: R06.
- **Criterio**: ver [09](09-observaciones-especificas.md) §6. Al menos tres destinos viables por categoría; topes saludables de exhibición; intercambio con propósito.
- **Simulación**: H-28.
- **Alcance**: medio.

### P10. Revisión de la relevancia de la investigación

- **Atiende**: R12, R13, R20.
- **Criterio**: una decisión relevante por rama y fase; ritmo de desbloqueo medido; nodos tardíos como hitos con novedad; mantener dependencias y valores existentes hasta que BAL-01A los valide.
- **Simulación**: H-25.
- **Alcance**: pequeño-medio.

### P11. Protección frente a la automatización

- **Atiende**: R18.
- **Criterio**: conservar valor en la observación manual (condiciones activas, apariciones solo manuales, indicios), de modo que la automatización asista pero no sustituya.
- **Simulación**: H-24.
- **Alcance**: medio.

### P12. Resolución de instalaciones «provisionales»

- **Atiende**: R21.
- **Criterio**: con datos de BAL-01A, decidir el balance de los efectos provisionales del Campamento (reducciones de duración, tiradas extra, recetas por nivel).
- **Alcance**: pequeño.

## Cómo se secuencia

1. BAL-01A entrega la extracción y el simulador.
2. BAL-01B calcula los indicadores de [08](08-indicadores.md) y refuta o confirma las hipótesis de [10](10-hipotesis-simulacion.md).
3. Se revisa esta lista: se descartan las propuestas basadas en hipótesis refutadas.
4. El propietario decide las cuestiones [P].
5. BAL-01D concreta valores y cambios.

## Decisiones reservadas al propietario [P]

| # | Decisión | Opciones principales |
|---|---|---|
| 1 | Alcance de la progresión principal | Mantener «rango 20 sin completismo» o vincular hitos medios a contenido opcional |
| 2 | Duración objetivo de progresión principal y completismo | 5–6 y 12–18 meses (propuesta) u otra |
| 3 | Capa post-rango 20 | Sí/no; si sí, con qué contenido |
| 4 | Naturaleza de la especialidad de yacimientos | Temática, mecánica o mixta |
| 5 | Actividades de varias horas y reclamación diferida | Aceptar o mantener duraciones cortas |
| 6 | Tope offline | Mantener 8 h, subir a 10–12 h o curva decreciente |
| 7 | Estructura de ranuras de equipamiento | Una o varias |
| 8 | Garantía contra la mala suerte en piezas extraordinarias | Aceptar con coste o mantener azar puro |
| 9 | Límite a la ventaja del jugador intensivo | ×2, ×3 o sin límite |
| 10 | Monetización | Fuera de alcance; se analizará solo tras una experiencia satisfactoria sin pagos |

## Fuera de alcance de este análisis

- Cambios de valores de balance, recetas, catálogos, motor o interfaz.
- Generación de APK y firma Android.
- Monetización y contenido de pago.
- Cualquier decisión que requiera simulación.
