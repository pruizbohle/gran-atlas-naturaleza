> **BAL-01D.7 · Museo y sistemas de progresión** — PROPUESTA de diseño. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www` ni la rama de Codex (BAL-01E.8). Sin precios reales ni tiendas.

**Etiquetas:** [C] confirmado en código · [A] aritmética · [E] evidencia de Codex (E.7) · [H] hipótesis de diseño · [S] pendiente de simulación · [P] decisión del propietario.

# 09 · Configuración estructurada
- `09-configuracion-d7.json`: parámetros, topes, 30 montajes, series, réplicas, excedentes, colecciones, familias, artefactos, reconocimiento, etapas, comparación E.7.
- `09-csv/`: `montajes-bdm`, `series`, `replicas`, `excedentes`, `colecciones`, `artefactos`, `reconocimiento`, `etapas`, `comparacion-e7`.
- `datos-motor/`: volcados de solo lectura del motor (`museo-motor.json`, `colecciones-motor.json`); `datos-e7/`: `museo.json` y `tasas.json` de E.7.
- Reproducción: `BAL01_RAIZ=. python3 -I docs/bal01d7/herramientas/build_d7.py` y `emit_d7.py`.

## Topes (pp)
| Concepto | Tope |
|---|---|
| Conjuntos históricos [C] | 12.5 |
| BDM montajes II–V | 4.5 |
| Series | 0.8 |
| Réplicas | 1.2 |
| Salas temáticas | 0.9 |
| Maestría de colección | 1.2 |
| Reconocimiento (relictos+legendarios) | 0.8 |
| Exposición especial temporal | 2.0 |
| **Bloque D.7** | 10.0 |
