# MEC-09E · Validación web

Línea base INT-01 `17a1e731`, 1.388/1.388 casos y 302/302 de release. MEC-09E mantiene los catálogos, identificadores, paquetes Capacitor y formatos ordinarios. V5.7.0 se coteja en package, lockfile, HTML, respaldo, PWA y release. Las etiquetas literales de V5.6.9 se vuelven a comprobar sobre la revisión que las utilizaba. Los contratos que verifican coherencia de la beta incorporan la transición autorizada a V5.7.0 y conservan las aserciones de contenido y guardado.

## Reproducción

```sh
node scripts/build-naturalist-release.cjs
node --test --test-reporter=tap --test-concurrency=2 tests/*.test.cjs
npm run release:verify
PLAYWRIGHT=/ruta/a/playwright CHROME=/ruta/a/chromium node --test --test-concurrency=1 tests/mec09c.test.cjs tests/mec09d-interface.test.cjs tests/mec09e-gm.test.cjs tests/mec09e-i18n.test.cjs
node scripts/mec09e/build-gm.cjs /tmp/atlas-mec09e-gm
```
