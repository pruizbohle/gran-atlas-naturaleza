# MEC-09E · Android privado

## Preflight

| Requisito | Resultado |
|---|---|
| Identidad de referencia | `com.elgranatlas.naturaleza.beta314`, según `capacitor.config.json` |
| Versión del candidato | `versionName=5.7.0`, `versionCode=50700`, calculados con `python scripts/configure-android-version.py --print` |
| Capacitor | Core, Android y CLI `7.6.10` fijados en el lockfile. `webDir=www` en el canal ordinario |
| Certificado permanente esperado | SHA-256 `04c1b5008cc2ff7f0275e448cc1618d43964db7892e731e0c9c17234f03ae96e` |
| Recursos web | Validación 5.7.0, integridad visual y caché documentadas por separado. La compilación GM se genera fuera de `www` |
| Plugins de respaldo | `AtlasImportPlugin` y `AtlasExportPlugin` usan el selector de documentos de Android y limitan cada respaldo a 4 MiB |
| Proyecto y permisos efectivos | Sin candidato para inspeccionar el manifiesto fusionado ni los permisos efectivos. El código de respaldo usa el acceso concedido a cada documento |

[Configuración de Capacitor](../../capacitor.config.json) · [Huella permanente](../android/signing-certificate.json) · [Validación web](VALIDACION.md)

## Bloqueo comprobado

El entorno tiene OpenJDK 21.0.13. No expone el SDK Android 35, `sdkmanager`, `adb`, `apksigner` ni Gradle. Tampoco hay proyecto Android generado ni entradas autorizadas del almacén o sus contraseñas en la sesión. La identidad GitHub de la sesión carece de permiso para consultar el inventario de secretos del repositorio. Por estas razones el preflight terminó sin compilar ni firmar. La firma real y los permisos efectivos del manifiesto quedan para el candidato y la instalación física queda pendiente.

## Candidato y firma

El flujo firmado del repositorio solo ejecuta su trabajo en `refs/heads/main`. La revisión privada requiere un entorno separado con JDK 21, SDK Android 35 y build-tools 35.0.0, además de acceso autorizado al almacén permanente y su alias y contraseñas. El almacén debe cotejarse con la huella antes de compilar. Si se requiere instalar el candidato junto a la versión pública, se debe acordar un identificador privado distinto y verificarlo en la APK.

En ese entorno se fija el commit de la beta y se instala el lockfile con `npm ci`. Se comprueban los recursos antes de sincronizar Capacitor, se registran ambos plugins y se inspecciona el manifiesto fusionado. Para una variante GM se integra explícitamente el artefacto GM, se verifica su aislamiento de paquete y guardado y se conserva la identificación visual. Antes de una entrega privada se cotejan el paquete y la versión con `aapt`, la huella con `apksigner verify --print-certs`, el SHA-256 y el commit de origen. El APK V4.9.6 queda fuera de este flujo. [Flujo existente](../../.github/workflows/android-signed.yml)

## Protocolo pendiente en dispositivo

1. Instalar el candidato en el canal privado. Verificar el paquete, versión, firma, inicio desde el lanzador y coexistencia con la instalación pública.
2. Cerrar por completo, pasar a modo avión y volver a abrir. En una partida de prueba registrar un avistamiento, cambiar de región y comprobar inventario, Campamento y láminas.
3. Cerrar y reabrir mientras una actividad esté pendiente. Comprobar el progreso offline, el cobro único y la persistencia después de otro reinicio.
4. Exportar con el selector de documentos a una ubicación elegida y reimportar una copia. Probar cancelación, archivo inválido y reimportación tras cerrar la aplicación.
5. Cambiar Español / English desde el perfil. Reabrir y verificar idioma, recursos y progresión.
6. En una compilación GM verificar el indicador, las 500 búsquedas y la cancelación. Cerrar, reabrir y comprobar reloj, partida y respaldo de ese canal. Intentar importar ese archivo en la variante ordinaria y comprobar el rechazo.
7. Medir inicio en frío, tiempo de búsquedas, memoria y respuesta de los controles con un perfil avanzado. Registrar modelo y versión de Android, commit, firma y resultado por recorrido.
