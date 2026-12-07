# UX-01G · Consolidación móvil

La revisión web privada incorpora UX-01A a UX-01F y las correcciones de UX-01G. El código de la última revisión visual es `300aa3f5`. La APK queda pendiente de recuperar el almacén de firma de la versión GM anterior. La aprobación final requiere el recorrido del propietario en Android.

[Game Master privado](https://gran-atlas-ux01g-gm.muddyroadrunner17.chatgpt.site/) · [Galería comparativa privada](https://gran-atlas-ux01g-gm.muddyroadrunner17.chatgpt.site/evidencia/) · [Pauta Android](android-revision.md)

- [G-A · Matriz de observaciones](auditoria.md).
- G-B · Campo conserva el aviso de Relicto abierto durante el pulso. Museo adelanta las vitrinas y los gabinetes. Caravana conserva los controles en primer plano y agrupa los detalles de requisitos y retorno.
- [G-C · Arte paleontológico](paleontologia.md). Doce láminas paleontológicas y colección de treinta Legendarios, con huecos neutros y ficha para los ejemplares descubiertos.
- [G-D · Equivalencia mecánica](equivalencia.md) · [Inventario de suites](inventario-suites.json) · [Pruebas E2 y F](suites-e2-f.json).
- [G-E · Preparación del paquete y estado de firma](android.md).

## Evidencia de espacio y rendimiento

Capturas de Chromium a 320 × 568, 360 × 780, 390 × 844, 412 × 915 y 1366 × 900. El recorrido web cubre estados iniciales y partidas de referencia intermedias y avanzadas. Se recorrieron Campo, Atlas, Cuaderno, Bestiario, Investigación, Infraestructura, Museo, Sociedad, Bolsa, Equipo y las instalaciones. Se comprobó el final desplazable de las secciones de Sociedad. Los recorridos del navegador usaron entrada táctil emulada en móvil.

| Medición en GM avanzado, 390 × 844 | UX-01F | UX-01G |
| --- | ---: | ---: |
| Inicio de vitrinas desde arriba del contenido | 750 px | 105 px |
| Inicio de la primera cuadrícula de Botánica | 4.631 px | 269 px |
| Primer control de ruta en Caravana | 344 px | 270 px |
| Altura de contenido en Caravana | 3.297 px | 3.076 px |

Altura de contenido de Taller en el mismo viewport: Fabricación 906 px, Instrumentos 652 px, Estudios 2.196 px y Preparaciones 690 px. Estudios concentra la lista larga pendiente de revisión en teléfono. La selección del resto de categorías conserva su acceso directo. [Mediciones y capturas](https://gran-atlas-ux01g-gm.muddyroadrunner17.chatgpt.site/evidencia/metricas.json)

La muestra de carga de portada GM a 390 × 844 fue 1,24 s hasta el evento de carga de Chromium. Incluye navegación e inicio del documento. Es una medición puntual del entorno local y no delimita el tiempo de JS, pintado ni decodificación por separado. La verificación offline midió 32,6 MB al entrar y 19,8 MB tras recorrer las 431 tarjetas. Son instantáneas del montón JS sujetas a recolección y no representan la memoria pico. Se verificaron 9.131 recursos de precaché, 9.132 entradas con su marca y los 20 recursos sensibles comprobados explícitamente, incluidas las doce ilustraciones nuevas. La PWA ordinaria recargó sin conexión con los recursos en caché.

## Resultados

| Ejecución | Pasaron | Fallaron | Omitidas |
| --- | ---: | ---: | ---: |
| `npm run release:verify` con Chromium y Playwright explícitos | 302 | 0 | 0 |
| Complementaria acumulativa, excluidos los archivos de la suite principal | 1.099 | 3 | 0 |
| Repetición de los tres casos anteriores y del caso UX-01G de Legendarios | 4 | 0 | 0 |
| Regresión de MEC-09C, Museo y Legendarios sobre `300aa3f5` | 17 | 0 | 0 |

La complementaria abarcó los archivos históricos aún vigentes, compatibilidad de guardado, aislamiento GM y UX. Los tres casos que requirieron nueva ejecución fueron dos guardas de trazabilidad y la comprobación del formato de dos láminas. Las guardas conservan los títulos originales y ahora documentan las expectativas aprobadas. La prueba conserva los pasos de ensamblaje y compara la ruta y la cabecera de cada WebP. El primer lote había identificado además expectativas de tres ranuras y de formatos anteriores, corregidas sin relajar la comparación de campos previos.

Los 1.169 casos de MEC-09D pertenecen a `fc047aa` y corresponden a 133 archivos, todos presentes en la rama actual. La complementaria actual incluye 140 archivos más los 20 de la principal, con anclajes históricos donde los contratos se refieren expresamente a su versión original. Los lotes E2 y F compartían 67 nombres de caso. E2 tenía otros 60 y F otros 23, tras descartar la repetición del fallo en el resumen del reportero. Estos totales tienen solapamientos y pertenecen a revisiones distintas.

## Pendientes

- **P1.** Firma y revisión en Android. El entorno web no verifica WebView real, Atrás nativo, teclado, orientación, insets o reapertura de la APK. La preparación de versión está lista y falta el almacén original.
- **P2.** Medir consumo real y tiempos de pintado de Atlas, Museo y Taller en un dispositivo. Estudios sigue siendo desplazable en perfiles avanzados.
- **BAL-01.** Mantener reservadas la obtención, recetas, costes y efectos de las cuatro prendas y las decisiones documentadas de equilibrio. Esta entrega corresponde al canal privado de revisión.
