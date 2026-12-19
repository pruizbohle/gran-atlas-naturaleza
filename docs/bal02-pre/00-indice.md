> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# BAL-02-PRE · Índice

| N.º | Documento |
|---|---|
| 01 | `01-informe-tecnico-preparacion.md` (+ `01b-actualizacion-d8-e9.md`) |
| 02 | `02-commit-base-recomendado.md` |
| 03 | `03-matriz-archivos-funciones-cambios.md` |
| 04 | `04-conflictos-dependencias.md` |
| 05 | `05-esquema-migracion-recuperacion.md` |
| 06 | `06-estado-test01.md` |
| 07 | `07-orden-implementacion-checkpoints.md` |
| 08 | `08-plan-pruebas-por-bloque.md` |
| 09 | `09-consolidado-excel.md` y `09-consolidado.xlsx` |
| 10 | `10-prompt-ejecucion-bal02.md` |

Herramientas: `herramientas/verificar_base.sh`, `b02_datos.py`, `b02_emit.py`. Evidencia: `evidencia/verificacion-base.txt`. CSV en `csv/`.
Regeneración: `BAL01_RAIZ=. python3 -I docs/bal02-pre/herramientas/b02_emit.py`.
