# MEC-09D.8 · Cierre técnico

**Estado: técnicamente validado con reservas.** La validación final no reprodujo fallos bloqueantes. INT-01 queda preparado para una etapa independiente.

La rama `mec-09d/codex-closure` deriva de `e781cb5c`, punta remota verificada de MEC-09D.7. Los dos árboles de trabajo locales estaban limpios y el registro de stashes estaba vacío. La evidencia conservada de MEC-09D.7 confirma 1.373 casos y 302 comprobaciones de release, incluidos los complementos Chromium. Fuente web V5.6.9 Beta. [Continuidad](CONTINUIDAD-CODEX.md)

## §35 · Contratos para futuras etapas

| Sistema consolidado | Contrato que debe conservar la integración | Dependencia o evidencia |
|---|---|---|
| Guardado y transacciones | `AtlasSaveBridge`, clave `gran_atlas_v05`, respaldo `el-gran-atlas-save` formato 1. Una restauración actualiza el estado activo y acredita la escritura. Conservar comprobantes, reversión y cobro único al recargar. | [Guardado](auditoria-guardado-transacciones.md) · [Migraciones](migraciones.md) |
| Contenido y progreso | Identificadores de especies, regiones, piezas y colecciones, modelo de mapa y requisitos cartográficos. Conservar el orden de carga de datos de `www/index.html`. Las ilustraciones deben resolver las rutas existentes o declarar explícitamente su correspondencia. | [Fuente única](fuente-unica.md) · [Grafo](grafo-progresion.md) |
| Actividades, Sociedad y tiempo civil | Mantener las colas y liquidación idempotente de viajes, rutas y excavaciones, el tope sin conexión y las ediciones de eventos separadas de los encargos de perfil. | [Integración](integracion-sistemas.md) · [Calendario](encargos-calendario.md) |
| Fotografía | Placas vírgenes según regiones desbloqueadas. Placas expuestas con procedencia de expedición, consumo FIFO y recuperación tras fallo de escritura. | [Fotografía](fotografia.md) |
| Interfaz y entrega web | Conservar los enlaces contextuales y la navegación de MEC-09C/09D.6. Generar manifiesto y trabajador juntos con las fuentes de la rama candidata. El canal de preview conserva claves independientes. | [Interfaz](interfaz-22-31.md) · [Rendimiento](rendimiento-prolongado.md) |

El [ROADMAP](../../ROADMAP.md) reserva para MEC-09E la versión integral propuesta V5.7.0 Beta, la selección de idioma en el perfil, la APK privada y un modo Game Master exclusivo de pruebas con guardados identificados y separados. Las futuras verificaciones de esa etapa deben comprobar ausencia de ayudas en compilaciones ordinarias, compatibilidad de guardado en el canal normal y uso de acciones y transacciones reales en el canal de pruebas. La prueba física con lector de pantalla sigue en TEST-01. Los datos económicos y probabilísticos permanecen en [reserva de balance](reservado-bal.md). Los riesgos y la secuencia separada de integración gráfica se desarrollan en el Bloque D.

## §36 · Android, auditoría documental

| Componente | Estado de V5.6.9 Beta |
|---|---|
| Identidad | `capacitor.config.json` fija `com.elgranatlas.naturaleza.beta314`, **El Gran Atlas**, `webDir: www` y `bundledWebRuntime: false`. Capacitor core, Android y CLI son 7.6.10 según `package.json`. El cálculo de solo lectura indica `versionName=5.6.9`, `versionCode=50609`. |
| Proyecto y permisos | El árbol Gradle y el manifiesto Android se generan en la etapa autorizada. Los plugins propios usan el selector SAF con `ACTION_OPEN_DOCUMENT` y `ACTION_CREATE_DOCUMENT` para el documento que el usuario elija. No declaran acceso general al almacenamiento. Queda por inspeccionar el manifiesto fusionado, incluidos los permisos aportados por dependencias. |
| Persistencia y archivos | WebView conserva su almacenamiento local y el gestor comparte el formato 1 con la web mediante archivos, con 4 MiB como límite nativo de lectura/escritura. El script `install-atlas-export.py` registra `AtlasImport` y `AtlasExport`. El arnés confirma restauración, respaldo de emergencia y reintento. La compatibilidad de proveedores SAF y la persistencia real de WebView requieren dispositivo. |
| Uso sin conexión | El candidato debe empaquetar los recursos de `www/` bajo `assets/public` y comprobar que coinciden byte a byte. La ruta de instalación PWA del navegador y el paquete local Android tienen verificaciones distintas. |
| Cadena futura | El flujo manual existente declara JDK 21, plataforma Android 35 y build-tools 35.0.0. La política exige reutilizar el certificado permanente fijado en `docs/android/signing-certificate.json`, mismo ID para actualización en sitio, versionCode creciente y huella del candidato. No se comprobó acceso al material de firma ni se ejecutó un flujo Android. |

Se cotejaron la configuración, los dos plugins Java, el instalador, los verificadores y los workflows. El delta de Android respecto de MEC-09C está vacío. Se preservan tanto el APK público V4.9.6 indicado como GitHub Pages. [Guía de respaldos](../../README_RESPALDOS_ANDROID.md) · [Flujo de candidato](../../.github/workflows/android-signed.yml)

La futura prueba física debe registrar dispositivo, versión Android y WebView, ID, versión y certificado del candidato. Debe exportar desde la instalación anterior, importar una copia con selección, previsualización y cancelación, comprobar avistamientos, recursos, equipo, Museo y actividades pendientes, forzar cierre y reabrir en modo avión, y reexportar. También debe verificar un JSON dañado, el respaldo de emergencia, el comportamiento del selector y una actualización en sitio con el mismo certificado cuando corresponda. La partida de origen se conserva como evidencia. [Protocolo físico histórico](../and3420/prueba-fisica.md)

## §37 · Versión, manifiesto y PWA

- Coinciden `package.json`, `package-lock.json`, `atlas-release.json`, la meta `atlas-version`, el trabajador y el manifiesto de huellas en 5.6.9. La interfaz y el manifiesto de aplicación señalan el canal Beta y conservan la etiqueta de implementación MEC-09C. El cierre MEC-09D se identifica mediante el commit y la preview, sin cambiar la identidad del ejecutable. El manifiesto web conserva ámbito relativo, inicio relativo e iconos 192×192 y 512×512.
- `node scripts/build-naturalist-release.cjs` verificó la existencia de 7.246 recursos offline y 1.000 recursos de revisión, sus bytes y las huellas de la revisión. El SHA-256 de `atlas-integrity.json`, `8917fadca3a4a466121d03fd1b15569f8e85a15508d2d72af3718cef4ce95374`, coincide con el trabajador. Revisión `gran-atlas-v5.6.9-naturalist-d691fd2feb51`.
- La ejecución focalizada de `mec09d-worker`, `pwa-update-v3212` y `mec09d-migrations` aprobó **13/13**. Se verificaron el rechazo sin autorización, el bloqueo de actualización con otra pestaña, el respaldo exacto, el fallo de almacenamiento, el recurso corrupto y la conservación de la revisión anterior.
- Chromium a 390×844, en perfil desechable y origen local, realizó la instalación real desde el actualizador. La caché tenía los 7.246 recursos y el marcador de descarga completa. Con la red desactivada, la navegación respondió desde el trabajador, conservó el avistamiento previo y guardó otro. Esta prueba es de la PWA normal. La preview se verifica por separado con registro PWA bloqueado.

Los archivos web y metadatos de versión coinciden con MEC-09D.7. La compatibilidad de los respaldos disponibles y el alcance V4.x están en la [matriz de migraciones](migraciones.md).

## §38 · Evidencia visual

Las capturas corresponden a Chromium 156. Se usó una partida nueva y una copia de C-avanzada de MEC-09C en perfiles desechables. Las cuatro combinaciones recorrieron las pestañas con clic real y Expediciones desde el Astillero. En las dos vistas móviles se comprobó que el diálogo de recursos cabe, se cierra y devuelve el foco.

| Pantalla | Nueva móvil | Nueva escritorio | Avanzada móvil | Avanzada escritorio |
|---|---|---|---|---|
| Campo | [Abrir](capturas-cierre/nueva-390x844-field.jpg) | [Abrir](capturas-cierre/nueva-1280x800-field.jpg) | [Abrir](capturas-cierre/avanzada-390x844-field.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-field.jpg) |
| Atlas | [Abrir](capturas-cierre/nueva-390x844-atlas.jpg) | [Abrir](capturas-cierre/nueva-1280x800-atlas.jpg) | [Abrir](capturas-cierre/avanzada-390x844-atlas.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-atlas.jpg) |
| Cuaderno | [Abrir](capturas-cierre/nueva-390x844-journal.jpg) | [Abrir](capturas-cierre/nueva-1280x800-journal.jpg) | [Abrir](capturas-cierre/avanzada-390x844-journal.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-journal.jpg) |
| Bestiario | [Abrir](capturas-cierre/nueva-390x844-bestiary.jpg) | [Abrir](capturas-cierre/nueva-1280x800-bestiary.jpg) | [Abrir](capturas-cierre/avanzada-390x844-bestiary.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-bestiary.jpg) |
| Inventario | [Abrir](capturas-cierre/nueva-390x844-objects.jpg) | [Abrir](capturas-cierre/nueva-1280x800-objects.jpg) | [Abrir](capturas-cierre/avanzada-390x844-objects.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-objects.jpg) |
| Campamento | [Abrir](capturas-cierre/nueva-390x844-campamento.jpg) | [Abrir](capturas-cierre/nueva-1280x800-campamento.jpg) | [Abrir](capturas-cierre/avanzada-390x844-campamento.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-campamento.jpg) |
| Museo | [Abrir](capturas-cierre/nueva-390x844-museum.jpg) | [Abrir](capturas-cierre/nueva-1280x800-museum.jpg) | [Abrir](capturas-cierre/avanzada-390x844-museum.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-museum.jpg) |
| Sociedad | [Abrir](capturas-cierre/nueva-390x844-society.jpg) | [Abrir](capturas-cierre/nueva-1280x800-society.jpg) | [Abrir](capturas-cierre/avanzada-390x844-society.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-society.jpg) |
| Investigación | [Abrir](capturas-cierre/nueva-390x844-research.jpg) | [Abrir](capturas-cierre/nueva-1280x800-research.jpg) | [Abrir](capturas-cierre/avanzada-390x844-research.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-research.jpg) |
| Expediciones | [Abrir](capturas-cierre/nueva-390x844-expeditions.jpg) | [Abrir](capturas-cierre/nueva-1280x800-expeditions.jpg) | [Abrir](capturas-cierre/avanzada-390x844-expeditions.jpg) | [Abrir](capturas-cierre/avanzada-1280x800-expeditions.jpg) |
| Ventana de recursos | [Abrir](capturas-cierre/nueva-390x844-ventana.jpg) | — | [Abrir](capturas-cierre/avanzada-390x844-ventana.jpg) | — |

Las 42 capturas tienen acciones visibles, cero desbordamientos horizontales de página y cero recortes horizontales fuera de contenedores desplazables según la medición de MEC-09C. Se revisó visualmente el encuadre y los estados de ambos perfiles. Las subpestañas de Sociedad se desplazan dentro de su carril móvil. En el Cuaderno avanzado, «Investigación pendiente · 5/5» se refiere al objetivo de etapa, mientras que la ficha muestra el progreso real 4/5 y el conocimiento pendiente. Se conserva como ambigüedad menor del rótulo. Ninguna visita registró error de JavaScript ni respuesta HTTP de error. [Mediciones](capturas-cierre/mediciones.json)

Para reproducir, configura `PLAYWRIGHT` y `CHROME` y ejecuta `node scripts/mec09d-closure-capture.cjs` desde la raíz. Las medidas corresponden al primer encuadre de cada visita. El cotejo con tecnologías de asistencia y toda la cobertura de MEC-09D.6 se mantienen en sus informes.

## §39 · Matriz final

La [matriz de evidencias](MATRIZ-FINAL-MEC-09D.md) indica requisito, prueba, evidencia, resultado y reserva para los requisitos recuperables. El documento original numerado 1–26 no apareció en la búsqueda acotada de repositorio e historial. La equivalencia individual queda como pendiente documental.

## Bloque D · Consolidación y reservas heredadas

Las cuatro envolturas de rótulos de hábitat pasan a una con el mismo orden de incorporación. El cotejo compara resultados después de cada una de las cuatro capas regionales. La ejecución de consolidación y trabajador pasó **8/8** y se regeneraron manifiesto y caché. El alcance de §7 queda parcial con aplazamiento justificado para las cadenas de acceso, normalización y presentación con efectos de estado. [Detalle de §7](funciones-redefinidas.md)

Las evidencias de §22–31 se conservan con sus seis arreglos, 180 visitas comparadas y 312 observaciones de subpantallas. El original numerado sigue pendiente. La búsqueda ampliada de V4.x encontró informes y esquema, con la importación directa reservada hasta obtener el respaldo auténtico. [Interfaz](interfaz-22-31.md) · [Procedimiento de migración](migraciones.md#reserva-v4x-al-cierre)

Se mantienen bajo decisión del propietario la atribución histórica de DAG-13 a DAG-16, la documentación de DAG-20, el duplicado del cocodrilo enano africano y las siete especies del Arco del mar Rojo. Los valores de balance se conservan en su registro. [Fotografía](fotografia.md) · [Contenido](integridad-contenido.md) · [Balance](reservado-bal.md)

Se verificaron la base común y las puntas de arte. El plan registra la secuencia OBJ → CAMP, los archivos compartidos, las pruebas por etapa y el requisito de regenerar las huellas desde el resultado. [Plan INT-01](PLAN-INT-01.md)

## Bloque E · Validación final y Preview 05

La nueva revisión `gran-atlas-v5.6.9-naturalist-959d5aa76914` fijó la huella SHA-256 `68e291f1eea3f3305a2446e149e803559be509a064f8808bf97c56e5a4754fe5`. Chromium volvió a autorizar la descarga en localhost y comprobó 7.246 recursos en caché, la navegación servida por el trabajador y el paso de uno a dos avistamientos con la red desactivada. La medición visual del Bloque C se tomó antes del ajuste de §7. La prueba de equivalencia de D y el complemento de navegador E cubren la revisión consolidada.

[Preview 05](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/549664034f3bfc9f897cea4bb2e4b3201282c31e/index.html) · `preview-mec09d-05` en `54966403`, construida desde `5af155a1`. Si se muestra el aviso de Githack, elegir **Open the page**. La copia tiene 8.264 archivos, conserva las claves `_preview_mec09d` y desactiva el manifiesto instalable, el registro del trabajador y las páginas del actualizador. El bloqueo solo retira registros del ámbito propio. En Chromium, las dos resoluciones guardaron un avistamiento en Preview 04, abrieron la misma partida en Preview 05, navegaron por Sociedad y Campo y recuperaron el avistamiento al volver a iniciar el navegador. El actualizador vigente y una entrada histórica quedaron desactivados en ambas resoluciones.

| Verificación | MEC-09D.7 | MEC-09D.8 |
|---|---:|---:|
| Suite completa, casos únicos | 1.373/1.373 | **1.374/1.374** |
| `release:verify`, casos únicos | 302/302 | **302/302** |

La corrida principal aprobó 1.359 casos y omitió 15 por las rutas predeterminadas de navegador. `release:verify` aprobó 293 y omitió nueve. El complemento Chromium aprobó **21/21**, incluidos por nombre todos los casos omitidos. El cotejo con MEC-09D.7 conserva los 1.373 títulos anteriores y suma una prueba de etiquetas de hábitat. Sin fallos ni casos pendientes de las corridas. Los tres informes ajenos al bloque que la suite regeneró se restauraron.

En la revisión consolidada pasaron la persistencia y las pruebas de fallo de escritura, los ocho recorridos integrados y las actividades simultáneas de 8 h y 72 h, el corpus de 21 respaldos y los casos históricos de importación disponibles. Se comprobaron también el catálogo, las tablas de progreso y la caché final. [Matriz de evidencias](MATRIZ-FINAL-MEC-09D.md)

### Reproducción

Desde la raíz de la rama de cierre, en Node.js 24 con los objetos del historial Git accesibles:

```sh
node --test --test-reporter=tap --test-concurrency=2 tests/*.test.cjs
npm run release:verify
PLAYWRIGHT=/ruta/a/playwright CHROME=/ruta/a/chromium node --test --test-concurrency=1 tests/mec09c.test.cjs tests/mec09d-interface.test.cjs
node scripts/build-preview-mec09d.cjs /tmp/atlas-mec09d-preview-05 --label 'MEC-09D Preview 05'
```

Para repetir la prueba offline, servir `www/` en localhost en un perfil desechable, guardar un avistamiento en Campo y abrir `actualizar-atlas.html`. Autorizar descarga y activación con las demás pestañas cerradas. Comprobar la caché y el marcador de descarga completa, poner el contexto sin red, volver a Campo y comprobar los avistamientos anterior y nuevo. Para la continuidad de preview, hacer la observación inicial en Preview 04 y abrir 05 en el mismo perfil y origen. Verificar el mismo registro y la ausencia de las claves de producción, del enlace al manifiesto y de un trabajador activo.

### Reservas de cierre

| Categoría | Pendiente |
|---|---|
| Documental | Texto original numerado de §22–31 y de las pruebas §39, 1–26. La auditoría funcional de interfaz y la matriz transcrita desde los requisitos disponibles conservan su evidencia. |
| Cobertura de migración | Respaldo original V4.x para el recorrido de importación directa. Hay comparación de esquemas y evidencia histórica, junto con 21 respaldos de otros periodos que sí pasaron el ciclo actual. |
| Cobertura física | Validación Android en dispositivo y lector de pantalla, reservada a las etapas con candidato autorizado. |
| Consolidación diferida | §7 conserva las cadenas con efectos de carga, guardado o interfaz. `taxonomyInfo` y las etiquetas de hábitat ya quedaron consolidadas con equivalencia. |
| Menor | Etiqueta de etapa objetivo en Cuaderno y rótulo repetido «Ruta habilitada» que figura en MEC-09D.6. Los controles y estados auditados permanecen operativos. |
| Propietario | DAG-13 a DAG-16, documentación de DAG-20, cocodrilo enano africano y Arco del mar Rojo. |
| Balance | Tasas, costes, recompensas, duraciones y economía permanecen reservados en [BAL](reservado-bal.md). |
