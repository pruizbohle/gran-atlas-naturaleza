# MEC-09D.8 · Cierre técnico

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
