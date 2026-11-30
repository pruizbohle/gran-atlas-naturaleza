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

## Vista privada y comprobaciones de navegador

[Abrir V5.7.0 Beta · Game Master](https://gran-atlas-mec09e-gm.muddyroadrunner17.chatgpt.site). La sesión del propietario es necesaria. Sites confirmó el despliegue privado `appgdep_6b0d84e55c888191a701c1ff80adf04d` del árbol de preview `4c787eac3102f8d363be48cf368b229f42c26d66`, generado desde `fb5dd0f6`. Una petición sin sesión devolvió HTTP 401. Las pruebas Chromium usaron una copia local del mismo recurso web. La primera captura de V5.7.0 mostraba que el botón GM cubría parte del encabezado. El control de 44 px pasó a una fila propia. Chromium verificó la separación del encabezado en los dos tamaños y la captura del despliegue confirmó la corrección.

| Tamaño | Búsquedas reales | Tiempo observado | Errores de página o consola |
|---|---:|---:|---:|
| 390 × 844 | 500 | 2,887 s | 0 |
| 1280 × 800 | 500 | 2,595 s | 0 |

Cada medición comprende el clic, los lotes, los guardados y la confirmación visible. Son mediciones puntuales en Chromium, con un perfil nuevo. El navegador también verificó cancelación, preservación de la partida ordinaria, reloj tras saltos de 8 h y 72 h, cobro único al volver tras recargar, restauración, fallo de escritura y persistencia del idioma. El límite histórico de cambio de pestaña (250 ms) dio 251 ms en Cuaderno con dos suites paralelas y pasó al repetir la misma aserción con las suites pausadas.

Se cotejaron las 431 piezas con sus cuatro variantes y las 30 etapas. Los 2.077 WebP del inventario integrado se decodificaron y conservaron sus dimensiones, canal alfa y SHA-256 de INT-01. [Inventario de huellas](../int-01/recursos-sha256.csv)

La PWA ordinaria pasó en Chromium la actualización real desde V5.6.9 de INT-01. Solicitó autorización, guardó un respaldo exacto y conservó el avistamiento previo. La preferencia de inglés se conservó tras volver a cargar sin red. El trabajador sirvió la portada, Campo, Campamento y cuatro WebP sin red. La caché `gran-atlas-v5.7.0-naturalist-c2eae39a2962` tenía 9.113 recursos de precarga y marcador de instalación completa. El manifiesto conserva 430 ampliaciones opcionales. La preview GM abrió sin registro de trabajador y mantiene un almacenamiento independiente.

## Resultados por caso

| Comprobación | INT-01 | MEC-09E |
|---|---:|---:|
| Suite, casos únicos | 1.388/1.388 | 1.393/1.393 |
| `npm run release:verify` | 302/302 | 302/302 |
| Complemento con Chromium | 22/22 | 26/26 |

Se conservaron por título los 1.388 casos y se añadieron cinco, dos de GM, dos de idioma y uno de identidad de release. La repetición completa terminó con 1.375 aprobados y cero fallos en Node. `npm run release:verify` terminó con 293 aprobados y cero fallos. Los 18 y nueve omitidos por la ruta predeterminada de Chromium se cotejaron por título con el complemento de navegador. La revisión final del control GM volvió a pasar sus dos pruebas. La primera ejecución de Node dio 1.374 aprobados, un fallo de identidad histórica del gestor de guardado y 18 casos omitidos por ruta de Chromium. Release dio 290 aprobados, tres fallos de aserciones de versión anteriores y nueve omitidos por la misma ruta. El gestor de guardado, las tres aserciones y los casos omitidos aprobaron al repetirlos en las revisiones y entornos correspondientes. El único fallo inicial de Chromium fue la medición de 251 ms. La aserción se repitió con el mismo límite. Los tres informes de auditoría que la suite regenera se devolvieron a su estado previo.
