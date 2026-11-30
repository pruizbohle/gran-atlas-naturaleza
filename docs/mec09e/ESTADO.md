# MEC-09E · Continuidad

Rama `mec-09e/v5.7.0-beta`, desde INT-01 `17a1e731`. Se verificó la punta remota antes de crearla. Línea base de 1.388 casos y 302 de release, 1.000 especies, 125 regiones, 431 piezas, 32 colecciones, 30 legendarios, 20 relictos y 30 etapas visuales.

| Bloque | Estado |
|---|---|
| A · Game Master | Motor de pruebas, diagnóstico y aislamiento implementados y probados. Commit `1017a8c2`. [Preview privada](https://gran-atlas-mec09e-gm.muddyroadrunner17.chatgpt.site) · [Game Master](GAME-MASTER.md) |
| B · Idiomas | Selector y cobertura parcial validados en dos tamaños. Commit `cbf6291d`. [Idiomas](IDIOMAS.md) |
| C · Beta web | V5.7.0 Beta desplegada en la preview GM privada. PWA, arte y recorridos Chromium verificados. 1.393 casos de suite y 302 de release verificados con el complemento Chromium (`d9a25c1c`, `37078ca0`, `a7385a3d`). Ajuste del control GM `fb5dd0f6`. [Validación](VALIDACION.md) |
| D · Android privado | Preflight completado. SDK y acceso a la firma permanente pendientes. Commit `67bf04ec`. [Android privado](ANDROID-PRIVADO.md) |
| E · Entrega | Preview privada V5.7.0 Beta disponible, con continuidad y protocolo Android. |

## Archivos y continuidad

- Game Master reside en `scripts/mec09e/`. El constructor comparte el aislamiento de `scripts/build-preview-mec09d.cjs`. El motor y el gestor ordinarios verifican el canal del guardado. Regresiones en `tests/mec09e-gm.test.cjs`.
- El selector de perfil usa `www/js/mec09e-i18n.js` y se verifica en `tests/mec09e-i18n.test.cjs`. La cobertura inglesa de descripciones y mensajes especializados sigue abierta.
- La versión se refleja en `package.json`, el lockfile, `www/index.html`, el exportador, el manifiesto web, `www/atlas-release.json`, `www/sw.js` y `www/atlas-integrity.json`. Se conservaron las comprobaciones históricas en sus revisiones y se añadió `tests/mec09e-release.test.cjs` para la versión vigente.
- Android queda pendiente de un entorno privado con SDK 35 y acceso a la firma permanente. El protocolo en dispositivo está en [Android privado](ANDROID-PRIVADO.md).

La entrega web queda disponible para revisión del propietario. TEST-01 y BAL-01 conservan sus etapas propias. Las reservas históricas de MEC-09D permanecen registradas en su cierre. [Rama de trabajo](https://github.com/pruizbohle/gran-atlas-naturaleza/tree/mec-09e/v5.7.0-beta) · [Cierre MEC-09D](../mec09d/CIERRE-MEC-09D.md)
