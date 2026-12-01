# El Gran Atlas · UX-01A

Rama `ux-01a/estabilidad-movil`. Base y punto de recuperación `f27b6398`, rama `android/gm-test-v5.7.0`. La corrección de código está en `e06efa83` y la aserción de áreas seguras en `ae40a1f6`. El contenido, los catálogos, las reglas mecánicas, el sistema de guardado y el aislamiento GM conservan los contratos de V5.7.0 Beta. [Diagnóstico previo](diagnostico.md) · [Hoja de ruta](../../ROADMAP.md)

## Cambios

| Archivos | Cambio |
| --- | --- |
| `www/css/campamento-perfil-v3430.css` | Coordenadas de los puntos táctiles circunscritas al plano del Campamento. |
| `www/css/society-v3360.css`, `www/js/mobile-ux-v569c.js` | Sociedad aporta su altura al panel y el carril horizontal mantiene accesibles sus pestañas y su selección. |
| `www/css/frame-v550.css`, `www/css/mobile-v569c.css` | Marco móvil en flujo normal. Viewport dinámico y áreas seguras para cabecera, contenido, navegación y ventanas. El aviso de encargos deja de ocupar espacio en el marco. |
| `www/js/app.js`, `www/js/mobile-ui.js`, `www/js/commissions-ui-v3370.js` | Desplazamiento y restauración por vista en el contenedor correspondiente. Entradas explícitas desde Campamento al inicio de la instalación y conservación de la posición durante actualizaciones. |
| `scripts/mec09e/gm-panel.js`, `scripts/mec09e/gm-private.css` | Botón GM burdeos de 44 × 44 px junto al perfil. La versión y el diagnóstico están en el diálogo GM. |
| `www/atlas-release.json`, `www/atlas-integrity.json`, `www/sw.js` | Huellas y caché regeneradas para que el marco corregido se incluya en el arranque offline. |
| `tests/mec09e-gm.test.cjs`, `tests/mec09c.test.cjs` | Regresión del Taller y Sociedad en ambos modos, geometría del botón GM y comprobación del viewport y las áreas seguras compartidas. |

## Capturas y recorrido

[Vista previa privada GM](https://gran-atlas-ux01a-gm.muddyroadrunner17.chatgpt.site) · [Galería privada](https://gran-atlas-ux01a-gm.muddyroadrunner17.chatgpt.site/evidencia/) · [Capturas en el repositorio](capturas.md)

El despliegue privado en Sites se generó desde `e06efa83` y requiere la sesión del propietario. La compilación de vista previa conserva su canal de guardado GM.

Las medidas siguientes son posiciones verticales en píxeles CSS en partida GM. Se midieron al entrar al Taller. En el cambio se recuperaron los 48 px de la antigua cabecera GM y el banner verde conservó sus 52 px.

| Viewport | Cabecera antes → después | Borde superior de navegación antes → después | Panel visible en Campamento antes → después |
| --- | ---: | ---: | ---: |
| 360 × 780 | 352 → 0 | 1.026 → 722 | 532 → 580 |
| 390 × 844 | 377 → 0 | 1.115 → 786 | 596 → 644 |
| 412 × 915 | 405 → 0 | 1.214 → 857 | 667 → 715 |

En las tres medidas y a 1366 × 900 se recorrieron los módulos en ambos modos, las cinco instalaciones por navegación directa, la ventana de Tienda en móvil, el retorno a Campamento, tres reentradas al Taller, el perfil, el diálogo GM con la versión y las ventanas de recursos donde corresponde. Se comprobó la navegación horizontal de Sociedad y el desplazamiento vertical de las vistas con contenido excedente. No hubo desbordamiento horizontal del marco ni errores de página en esos recorridos.

| Sociedad | Comprobación |
| --- | --- |
| Subvenciones | Controles y fondo del panel alcanzables. Si la vista cabe, no requiere desplazamiento. |
| Publicaciones | Monografías, Códex y Atlas total accesibles. Se verificaron las tres selecciones y el cierre de la lista donde excede el viewport. |
| Encargos | Se recorrió el contenido hasta el final y se volvió a la fila de pestañas. |
| Logros | Se alcanzaron las tarjetas inferiores y los botones de paginación. Se verificó la recuperación de la posición al volver de Campo. |
| Rango | Se alcanzó el final del registro de rangos. |
| Eventos | Vista completa y acceso desde el extremo derecho del carril horizontal. |

## Pruebas

- `npm run release:verify` con Playwright y Chromium aprobó 302 de 302 casos, sin omisiones, en la repetición completa.
- 29 casos de respaldo, identidad de release, GM, idiomas y recorridos de integración con Chromium. El caso GM verifica aislamiento, 500 búsquedas reales, cancelación, reloj, cobro único, restauración y recuperación ante fallo de guardado.
- 15 casos MEC-09C en una repetición focalizada con Chromium. La primera ejecución general detectó que una aserción de presencia esperaba encontrar `env()` y `100dvh` en `mobile-v569c.css`. Se actualizó la aserción para comprobar que `frame-v550.css` los define y que el CSS móvil consume ambas variables.
- Ocho recorridos visuales de UX-01A en los tamaños solicitados, en modo normal y GM. En seis recorridos móviles adicionales se alcanzó el final de cada subvista de Publicaciones y se abrió y cerró Tienda.
- Inyección de cuatro áreas seguras mediante Chromium DevTools. En un escenario GM avanzado se abrió y cerró una ficha del Taller y se realizó el estudio osteológico conservando la posición. También se comprobó el marco después de reducir el viewport a 320 × 568.
- El verificador de integridad confirma 9.113 recursos offline y la revisión `gran-atlas-v5.7.0-naturalist-25cd3865cb70`.

Para reproducir las pruebas, configura `PLAYWRIGHT` con la ruta al módulo y `CHROME` con la ruta al ejecutable Chromium.

```sh
npm run release:verify
node --test --test-concurrency=1 tests/mec09e-gm.test.cjs tests/mec09e-i18n.test.cjs tests/mec09e-release.test.cjs tests/and3420-save.test.cjs tests/mec09d-interface.test.cjs
```

## Android y lo que sigue pendiente

Los recorridos y capturas corresponden a Chromium 156 con viewports CSS y entrada táctil emulada. El entorno carece de dispositivo Android conectado, SDK/emulador operativo y aceleración disponible. Sigue pendiente repetir los recorridos en el WebView de Android con los insets nativos, teclado, giro del teléfono y gestos de sistema. La APK instalada corresponde a la base auditada. La etapa queda en revisión del propietario.

## Observaciones para etapas posteriores

- **Museo, UX-01C.** Reducir ingredientes y materiales de reconstrucción, evitar solapamientos de imagen y texto y reducir las imágenes de coleccionables y artefactos. Usar tres objetos por fila en catálogos y dos ejemplares por fila en Bestiario. Trasladar detalles a ventanas y registrar las ilustraciones paleontológicas antiguas que requieran recambio.
- **Atlas, UX-01D.** Calcular el encuadre según el viewport y las dimensiones del continente. Usar como referencia visual el encuadre observado cerca de 89 %, conservando la estructura geográfica y las conexiones.
- **Campo, UX-01D.** Reposicionar los binoculares, destacar los animales y corregir escalas o posiciones accidentales, conservando tamaños intencionales por especie. Cotejar el indicador de progreso con las etapas reales.
- **Campamento, UX-01E.** Dar mayor escala a las edificaciones iniciales y conservar coherencia entre instalaciones y niveles I–V. Priorizar actividades y acciones disponibles. Trasladar las mejoras estructurales a Investigación con sus requisitos, efectos y progresión. Mantener el fondo existente durante la evaluación.
- **Inventario, UX-01F.** Esperar la especificación del propietario para intervenir su estructura o funcionalidad.

### Propuestas para UX-01B

1. Usar 360 × 780 como referencia inicial. Medir desde el título hasta la primera acción útil y los estados de tarea, manteniendo los 44 px táctiles del perfil y GM.
2. Colocar al inicio de las vistas temporizadas los botones disponibles, resultados reclamables, estado en curso y cuenta regresiva. Cotejar el orden con partidas iniciales y avanzadas.
3. Conservar requisitos, costes y recompensas junto a la acción. Plegar orientación extensa y descripción histórica en los mecanismos ya existentes y revisar el foco al abrir y cerrar.
4. Repetir las tres medidas móviles, comprobar las vistas largas de Sociedad y retener esta matriz para verificar que la compactación conserva los recorridos.
