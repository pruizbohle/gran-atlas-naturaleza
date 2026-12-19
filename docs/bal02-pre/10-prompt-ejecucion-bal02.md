> **BAL-02-PRE · Preparación de la integración** — solo documentación y herramientas de comprobación no destructivas. Rama `bal-01-diseno/experiencia-progresion`. No modifica `main`, `www`, Android ni el motor experimental; sin APK ni monetización.

**Etiquetas:** [C] comprobado en código/Git de la base `6af842b4` · [E] evidencia de Codex (E.4–E.9) · [A] aritmética · [H] hipótesis a verificar en BAL-02.0 · [P] decisión del propietario · [E10] depende de BAL-01E.10.

# 10 · Prompt de ejecución preparado para BAL-02

> Usar cuando BAL-01E.10 termine. Pegar completo.

```
BAL-02 · Integración de BAL-01 en el motor de producción

Rol: agente de implementación. Idioma de los mensajes finales: español.

BASE
- Rama base: ux-02/revision-android, commit 6af842b4 (6af842b49f48068e3062a571d40c354d87a2e24f).
- Crear bal02/b0-fundaciones desde ese commit. No fusionar ramas completas. No tocar main.
- No tocar la rama de Codex (bal-01e/experimentacion). La información de E.10 se lee desde esa rama o desde docs/bal01e10/.

ANTES DE EMPEZAR (BAL-02.0)
1. Ejecutar docs/bal02-pre/herramientas/verificar_base.sh y comparar con evidencia/verificacion-base.txt. Si cambió el árbol www, detenerse y avisar.
2. Leer docs/bal02-pre/ (01–09) y docs/bal01d8/ + 01b-actualizacion-d8-e9.md.
3. Incorporar los resultados de E.10 en los parámetros marcados [E10] (ver 01 §3). Los que sigan sin resultado se implementan con el valor recomendado y una bandera.
4. Confirmar las anclas [H] de la matriz (03). Corregir el documento si alguna no coincide.

EJECUCIÓN
- Seguir el orden de 07: B0 → B10. Una rama por bloque, commit por unidad lógica, tag bal02-cpN al cerrar, push en cada checkpoint.
- Portar la funcionalidad experimental como funciones de producción con un solo punto de enganche por mecánica; no copiar parches de cadena del harness.
- Nueva información de estado solo en state.bal02; migración aditiva e idempotente (05) con copia previa gran_atlas_backup_pre_bal02_v1.
- Reservas en curso conservan sus reglas (MG-06). Sin cobros retroactivos salvo MG-07.
- Tras cada cambio en www: node scripts/build-naturalist-release.cjs y npm run release:verify.
- Pruebas por bloque: 08. Bloqueantes: 06 (BL-01..BL-08). No marcar un bloque cerrado con pruebas bloqueantes rojas.

RESTRICCIONES
- No generar APK sin autorización explícita del propietario. No implementar monetización. No tocar partidas reales. No usar la clave gmTest. No ejecutar comandos de descarte (checkout -- ., reset --hard).
- Preservar los avances visuales y funcionales; no reemplazar el motor.
- Mantener separados el canal GM y el público.

ENTREGA
- Al cerrar cada bloque: resumen corto en español con commit, tag, pruebas y desviaciones.
- Al terminar B10: preview privada (PC y móvil), informe de cierre y lista de pendientes (TEST-01: lector de pantalla, recorrido Android, revisión del propietario).
- Detenerse antes de generar APK o publicar.
```
