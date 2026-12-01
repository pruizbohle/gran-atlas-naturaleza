# El Gran Atlas · UX-01B

Rama `ux-01b/compactacion-movil`. El punto de recuperación es `83ba2481`, la revisión consolidada de UX-01A. La vista privada GM se compila desde `eae13afc`. [Auditoría](auditoria.md) · [Mediciones](mediciones.md) · [Capturas en el repositorio](capturas.md) · [Hoja de ruta](../../ROADMAP.md)

| Bloque | Commit | Entrega |
| --- | --- | --- |
| B1 | `6067ee63` | Marco de 192 px fijos sin insets, superficies táctiles en recursos y herramientas, encabezados compactos y carril horizontal de instalaciones. |
| B2 | `69fc77d1` | Desplegables nativos para hallazgos, retorno, mejoras de instalación y contexto de operación. La ventana de Tienda devuelve el foco al acceso. |
| B3 | `3e5f197a` | Operaciones, resultados y acciones primero. `eed67ef5` corrige el carril del Museo y `eae13afc` adelanta los estudios del Taller y los cobros de Eventos. |

La vista privada de UX-01B conserva UX-01A como punto de comparación y requiere la sesión del propietario. [Juego GM](https://gran-atlas-ux01b-gm.muddyroadrunner17.chatgpt.site) · [Galería privada](https://gran-atlas-ux01b-gm.muddyroadrunner17.chatgpt.site/evidencia/)

## Cambios por vista

| Vista | Permanece visible al entrar | Consulta o desplazamiento |
| --- | --- | --- |
| Campo | «Observar fauna» antes del escenario. En sondeos se muestran primero las operaciones activas y el protocolo con coste y duración. | El contexto de muestreo se despliega si se necesita. Se preservan las proporciones y elementos de cada escena. |
| Campamento y Atlas | Plano y accesos existentes, con menos separación alrededor. El Atlas mantiene la selección de continente. | Detalle contextual por los controles existentes. El encuadre, las áreas del mapa y el fondo del Campamento conservan su comportamiento. |
| Astillero | Nivel, capacidad, próximos regresos y expediciones en curso antes del selector de ruta. El coste, duración, bloqueo y botón de envío están en la misma ficha. | Libro de regresos, mecanismo de cobro automático, requisitos detallados, modalidades, funciones y mejoras. |
| Caravana | Rutas en curso con contador, seguida de las rutas de salida. Las disponibles aparecen primero al entrar. | Mercancías del retorno y manifiesto opcional. Mercado, trueques, contratos y registros conservan sus accesos. Las rutas se liquidan por el motor al regresar. |
| Taller | Selector de receta, materiales, advertencia de reserva y fabricación en la parte superior. En la vista inicial se propone una receta fabricable cuando existe. | Accesos a estudios y preparaciones inmediatamente después de fabricación, antes de la lista de objetos. Plan completo y ficha de la instalación bajo demanda. Se conserva la clasificación y navegación del Inventario. |
| Excavaciones | Resultados reclamables antes que yacimientos. Los yacimientos habilitados se ofrecen primero. | Historial, modalidades y mejoras bajo los controles principales. |
| Prospecciones | Resultados listos, actividades en curso, contador, región, costes, tiempos y nivel. | Los hallazgos posibles se consultan por modalidad. El contador cambia sin reconstruir la vista. |
| Investigación y Sociedad | Controles de proyecto, requisitos esenciales, coste y compra. Sociedad ordena proyectos listos para cobrar antes de los aceptados y muestra cobros pendientes de Eventos antes del calendario. | Índices, historiales, vistas extensas y detalles conservan su desplazamiento. Las mejoras de instalaciones siguen en cada instalación. |
| Bestiario, Cuaderno, Inventario y Museo | Marco más compacto y navegación existente. El carril móvil del Museo conserva 44 px de alto por botón. | Desplazamiento de listas y registros. Se preservan las áreas internas del Cuaderno, tarjetas, grillas y clasificación existentes. |

## Validación

- `npm run release:verify` aprobó 302 de 302 casos, sin omisiones, sobre la revisión final.
- Quince recorridos en Chromium. Se probaron 320 × 568, 360 × 780, 390 × 844, 412 × 915 y escritorio a 1366 × 900 en partida normal, GM inicial y GM avanzada.
- Las comparativas muestran los módulos en los tres tamaños de referencia y seis vistas de operación en GM avanzada. La matriz registra la altura, primera acción habilitada, primer control, cantidad visible y recorrido de scroll por vista.
- El complemento de regresión aprobó 28 casos de Campamento, GM, idioma e integración. El caso adicional de UX-01B fabricó una receta, arrancó dos expediciones y verificó dos prospecciones simultáneas, incluida la transición a resultado reclamable y el cobro. Comprobó también el scroll de Sociedad y la cabecera al entrar en Taller.
- En Chromium también se cobró una excavación, se observó la cuenta regresiva de una ruta de Caravana y se comprobó que Escape devuelve el foco a la Tienda. [Evidencia de operaciones](capturas.md#operaciones-verificadas--gm-avanzada-390--844)
- Se conserva el aislamiento GM y se cotejó la integridad de los 9.113 recursos offline con el verificador del repositorio.
- Estas pruebas corresponden a Chromium con entrada táctil emulada. Queda pendiente la validación en WebView y dispositivo físico. La siguiente APK GM privada se reserva a UX-01G, después de integrar todas las etapas previas, incluido el rediseño de Inventario. Las revisiones intermedias se entregan con vistas privadas web.

Para repetir las pruebas con navegador, configura `PLAYWRIGHT` con la ruta al módulo y `CHROME` con la ruta al ejecutable Chromium.

```sh
npm run release:verify
node --test --test-concurrency=1 tests/cp3430-ui.test.cjs tests/mec09e-gm.test.cjs tests/mec09e-i18n.test.cjs tests/mec09d-interface.test.cjs tests/mec09e-release.test.cjs
```

## Recomendaciones para UX-01C

1. Probar tres columnas de coleccionables y artefactos a 360 × 780, con el nombre y la cantidad siempre visibles. Conservar dos columnas en Bestiario. Cotejar títulos largos y primeras filas a 320 px.
2. Medir el espacio real de las imágenes de ingredientes y ajustar su caja para evitar solapamientos. Mantener cantidades, requisitos y acción disponible junto a la lista de ingredientes.
3. Abrir el detalle con el diálogo existente del Museo. Comprobar cierre táctil, scroll interno y restauración del foco y la posición desde una fila inferior.
4. Evaluar variantes y muestras paleontológicas con las láminas existentes y registrar las que requieran revisión artística. Conservar la prioridad de las actividades del Campamento.

UX-01C queda pendiente de autorización.
