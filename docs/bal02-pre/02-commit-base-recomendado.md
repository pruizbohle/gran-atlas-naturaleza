> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 02 · Commit base recomendado

| Dato | Valor |
|---|---|
| Rama | `ux-02/revision-android` |
| Commit | **`6af842b49f48068e3062a571d40c354d87a2e24f`** (`6af842b4`, 2026-12-14, «UX-02F E · registra la validación integral del candidato») |
| Equivalencia funcional con el commit validado | `f999f694` (UX-02F D, 1.408 pruebas): el diff son 7 archivos: `ROADMAP.md` y 6 en `docs/ux02`, sin código [C] |
| Árbol `www` | `bb48083b9e…` (idéntico en bal-01, bal-01e, bal-01-diseno) |
| Versión | 5.7.0 (package.json, atlas-release.json, sw.js) |
| Caché | `gran-atlas-v5.7.0-naturalist-1aca917516ac` == `revision` de atlas-release.json |
| Integridad | 9.168 archivos del manifiesto: 0 faltantes, 0 con hash distinto; 1.455 archivos fuera del manifiesto por diseño (p. ej. `sw.js`, `atlas-release.json`) |

## Cómo crear la rama
```
git fetch --all            # historial completo
git switch -c bal02/b0-fundaciones 6af842b4
```
Prohibido: fusionar `bal-01*`; tocar `main`. Para traer docs o herramientas: `git checkout <rama> -- <ruta_concreta>` solo en la rama bal02 (nunca en la de diseño; no usar comandos de descarte).

## Qué se importa de otras ramas
- De `bal-01-diseno/experiencia-progresion`: `docs/bal01d*/`, `docs/bal02-pre/` (solo docs).
- De `bal-01e/experimentacion`: **solo lectura** de `scripts/e*`, `docs/bal01e*/` y JSON de datos para consultar; el código no se copia, se reescribe (ver CF-02).
- Nada de `tests/paleo01.test.cjs` ni `tests/helpers/mec01-game.cjs` modificados por Codex, salvo que BAL-02 los necesite (diferencias no funcionales).

## Comprobación a repetir
`bash docs/bal02-pre/herramientas/verificar_base.sh` — salida guardada en `evidencia/verificacion-base.txt`.

## Riesgos de la base
| Riesgo | Gravedad | Mitigación |
|---|---|---|
| Versión 5.7.0 en metadatos mientras el APK GM se planifica como 5.7.2 | Baja | Decidir versión en B10 |
| Revisión física del propietario (TEST-01) no cerrada | Media | Preview privada; no bloquea desarrollo |
| Base distinta de la rama de Codex solo en pruebas/docs | Baja | Ya verificado; repetir con el script antes de B0 |
