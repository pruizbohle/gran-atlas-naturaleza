# V5.7.0 Beta · APK privada Game Master

Candidato de depuración para revisión en teléfono. Se construyó con `:app:assembleDebug` en la rama `android/gm-test-v5.7.0`, desde `fee44680`, derivado de la beta verificada `ad4078fb`. El constructor genera un proyecto Capacitor en un directorio externo y le incorpora la variante GM. La configuración de la aplicación pública conserva su identidad `com.elgranatlas.naturaleza.beta314`.

| Campo | Verificado |
|---|---|
| Aplicación | El Gran Atlas — GM Test |
| Paquete | `com.elgranatlas.naturaleza.gmtest` |
| Versión | `5.7.0` (`versionCode` 50700) |
| Android | API mínima 23, objetivo API 35 |
| Firma | `Android Debug`, RSA 2048, esquemas APK v1 y v2 |
| Tamaño | 187.280.149 bytes (178,6 MiB) |
| SHA-256 del APK | `4f6a34e90240176920185dce721bcbcfda192505f9b7be8bcbb7a455307d09f4` |
| SHA-256 del certificado | `1d7e322ea080008547d182a11570be4ae418354041cdb2c3943fe1a649a14b6d` |

## Instalación privada

Descarga `El-Gran-Atlas-GM-Test-5.7.0-50700-debug.apk` desde el enlace del workspace y cópiala al teléfono. Abre el archivo desde Descargas. Si Android lo solicita, habilita **Instalar aplicaciones desconocidas** para el gestor que abrió el archivo. Conserva la versión pública instalada. Abre **El Gran Atlas — GM Test** y pulsa **PARTIDA GM · Game Master**. Una siguiente actualización sobre el mismo paquete requiere la misma clave de depuración.

## Verificación

- `aapt` confirmó el nombre, el paquete, la versión, el nivel SDK y que cada autoridad del proveedor de archivos pertenece al identificador de pruebas. `apksigner` verificó ambos esquemas de firma y `zipalign` verificó la alineación. El ZIP aprobó su comprobación CRC.
- Se cotejaron por SHA-256 10.574 recursos web y los 2.077 WebP del inventario de INT-01. Incluye las variantes de los 431 coleccionables, las 30 etapas del Campamento, su fondo y las ilustraciones zoológicas. El verificador lee los nombres de recursos en UTF-8, tal como los escribió Android.
- Chromium cargó directamente los recursos contenidos en el APK con la red externa bloqueada. Aprobó 500 búsquedas reales, persistencia GM, selección y persistencia Español / English y decodificación de láminas, incluida una ruta con acento. El puente Capacitor simulado aprobó exportación a la caché privada, importación de un respaldo GM y rechazo del formato ordinario.
- El DEX de `MainActivity` registra `AtlasImport` y `AtlasExport`. La suite focalizada de respaldo y metadatos pasó 18/18. La coexistencia se verificó por identidad, certificado y autoridades distintas. La instalación simultánea en el dispositivo, los selectores nativos de archivos y la prueba en modo avión del WebView real quedan pendientes. `adb devices -l` no encontró teléfonos conectados.

## Reproducción

Se usaron Temurin JDK 21.0.13.1, SDK 35, Build Tools 35.0.0, Gradle 8.11.1 y Capacitor 7.6.10. La instalación del SDK y Gradle usó distribuciones oficiales verificadas. El almacén debug vive en `ANDROID_USER_HOME`, fuera del repositorio. La instalación inicial de Java incluía solo el entorno de ejecución, por lo que se instaló el JDK completo en un directorio aislado.

```sh
export JAVA_HOME=/ruta/jdk-21 ANDROID_HOME=/ruta/android-sdk
export ANDROID_USER_HOME=/ruta/privada/android-user
export ATLAS_GM_GRADLE=/ruta/gradle-8.11.1/bin/gradle
node scripts/mec09e/build-android-gm.cjs /tmp/atlas-gm-android
apk=/tmp/atlas-gm-android/android/app/build/outputs/apk/debug/app-debug.apk
python scripts/mec09e/verify-android-gm.py "$apk" /tmp/atlas-gm-android/gm-web
python scripts/mec09e/smoke-android-gm.py "$apk"
node --test tests/and3420-save.test.cjs tests/mec09e-release.test.cjs
```
