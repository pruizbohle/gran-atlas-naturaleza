# 21 · Instrucciones de integración experimental para Codex

Etiquetas: [C] confirmado en código o tablas · [A] aritmética · [E] evidencia preliminar de Codex (muestra pequeña) · [H] hipótesis de diseño · [P] decisión del propietario. **Todo valor es una propuesta; no se modifica el motor.**

Codex trabaja en BAL-01E.5 (economía, prestigio y progresión avanzada). D.3 no simula ni interviene en su rama.

## 1. Archivos

| Archivo | Uso |
|---|---|
| `catalogo-finalista.json` | Entrada principal: 94 nodos con parámetros, eventos, predicados, dependencias, indicadores y pruebas; lista de retirados |
| `catalogo-finalista.csv` | Misma información plana (20 campos obligatorios + 7 de apoyo) |
| `catalogo-finalista.xlsx` | Hojas: Catálogo, Auditoría, Retirados, Costes, Distribución, Grafo |
| `grafo.csv` | Aristas con etapas de origen y destino |
| `auditoria-nodos.csv` | Auditoría de los 94 y de los 11 nuevos |
| `resumen.json` | Recuentos, totales y cadena obligatoria |

## 2. Qué es aprobado y qué es sugerido

- **Aprobado por el propietario** (enunciado): 90–100 investigaciones útiles, sin informativas; modelo híbrido; primera visita efectiva; costes individuales; Asia 7–10, África 21–30 y Norteamérica 40–60; Excavaciones desde Norteamérica; menos hallazgos fósiles antes.
- **Sugerido** (no aprobado): todos los costes, todas las magnitudes, las claves de parámetro, las recetas y las reubicaciones. Las decisiones pendientes están en [20](20-decisiones-pendientes.md).

## 3. Cómo incorporar

1. Cargar `catalogo-finalista.json`. Para cada nodo `magnitud.op` ∈ {`unlock`, `add`, `mul`, `set`, `conservar`}: `conservar` significa que el efecto es el histórico de E.4 y no se reinterpreta.
2. Aplicar solo los nodos de la configuración en prueba; mantener los ids históricos y sus costes.
3. Para cada nodo nuevo o sustituido registrar el evento indicado y comprobar la «prueba necesaria».
4. Los 57 históricos y los 11 de E.4 no cambian de definición salvo `paleontologia_1` y las reubicaciones.
5. Marcar como `VERIFICAR` los nodos con parámetro dependiente del motor (D3-10).

## 4. Orden de experimentos sugerido (sin duplicar E.5)

1. **Catálogo vs. E.4**: 30 semillas × 3 perfiles; objetivos Asia 7–10, África 21–30, Norteamérica 40–60. Los nodos nuevos no deberían mover estas fechas [H].
2. **Paleontología previa**: medir fragmentos de viaje antes y después de Norteamérica con `paleontologia_1` reducida (coordinar con E.7).
3. **Automatización**: medir cuántos avistamientos se pierden por el cupo de 100 por especie y hora en cada intervalo (H-D3-02).
4. **Equipamiento**: efectos y exclusiones de [14](14-especificaciones-equipamiento.md) (E.8).
5. **Costes**: sensibilidad ×0,7 / ×1,3 de los nodos recalculados (E.5).

## 5. Hipótesis para Codex

| Id | Hipótesis | Métrica |
|---|---|---|
| H-D3-01 | Sustituir 26 consultas por 15 efectos y 11 nodos no cambia el calendario de Asia, África y Norteamérica | Día de la primera visita por continente |
| H-D3-02 | El cupo de 100 por especie y hora limita el rendimiento de los intervalos 1,5 a 0,5 s en contextos con pocas especies | Avistamientos acreditados frente a los posibles, por intervalo |
| H-D3-03 | `paleontologia_1` reducida mantiene un flujo de fragmentos pequeño pero perceptible antes de Norteamérica | Fragmentos fósiles por semana antes de la visita |
| H-D3-04 | Los nodos funcionales nuevos se compran en política ordinaria | Compras regulares por nodo (como `compras_regulares` de E.4) |
| H-D3-05 | Las especialidades zoológicas no crean una estrategia obligatoria | Reparto de compras por grupo y perfil |


## 6. Límites

No se modificó el motor ni la interfaz; no se implementó nada; no se alteraron probabilidades efectivas; no se amplió ningún catálogo; no se tocó la mecánica de relictos.
