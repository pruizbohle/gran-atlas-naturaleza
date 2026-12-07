# UX-01G E2 · APK privada Game Master

La APK de UX-01G se compiló el 7 de diciembre de 2026. El almacén de la GM V5.7.0 no apareció en la búsqueda acotada de este entorno. Se firmó la APK con una clave nueva dedicada a GM, conservando el paquete existente. Android requiere desinstalar la GM anterior antes de instalar esta revisión. La validación física queda pendiente.

[APK privada](https://gran-atlas-gm-descarga.muddyroadrunner17.chatgpt.site/El-Gran-Atlas-V5.7.1-Beta-GM-UX-01G-50701.apk) · [Descarga alternativa](https://gran-atlas-gm-archivos.muddyroadrunner17.chatgpt.site/) · [Vista web GM](https://gran-atlas-ux01g-gm.muddyroadrunner17.chatgpt.site/)

| Campo | Valor comprobado |
| --- | --- |
| Identificación | El Gran Atlas — V5.7.1 Beta GM · UX-01G |
| Archivo | `El-Gran-Atlas-V5.7.1-Beta-GM-UX-01G-50701.apk` |
| Paquete | `com.elgranatlas.naturaleza.gmtest` |
| Versión / código | `5.7.1` / `50701` |
| Commit compilado | `7d4c827c378dbd90ea3763406ab4d5fc659a0cdd` |
| Tamaño | 188.048.653 bytes |
| SHA-256 | `5f7491c06ec7ed20e4f0afd4cfc27fc153ceeefe136cb9837b54fe5115bffdcc` |
| Certificado | `CN=El Gran Atlas Game Master, O=El Gran Atlas` · RSA 3072 · esquemas APK v1 y v2 |
| SHA-256 del certificado | `c2505873d0c4d9c93ee82527405d6f8a41e2a5826733e7d0cc953eeaab83455f` |
| Android | API mínima 23 (Android 6.0), SDK objetivo 35 |
| Herramientas | Capacitor 7.6.10, JDK 21, Gradle 8.11.1, Android SDK 35, Build Tools 35.0.0 |

## Instalación y respaldo de la partida

1. Abre la GM anterior. Desde Perfil exporta tu partida GM a Archivos y comprueba que guardaste el JSON fuera de la aplicación.
2. Desinstala únicamente **El Gran Atlas — GM Test**. La desinstalación borra sus datos internos.
3. Descarga y abre el APK en Android. Autoriza la instalación desde tu navegador o gestor de archivos si Android lo solicita.
4. Abre la nueva GM. Desde Perfil importa el JSON y comprueba que la partida se restauró. [Pauta de revisión física](android-revision.md)

## Conservar la misma firma para futuras APK

1. Descarga el almacén cifrado PKCS#12 desde el sitio privado del propietario. Recupera la contraseña desde la pantalla privada con tu sesión ChatGPT. [Almacén cifrado](https://gran-atlas-gm-archivos.muddyroadrunner17.chatgpt.site/El-Gran-Atlas-GM-respaldo-de-firma.p12) · [Contraseña](https://gran-atlas-gm-descarga.muddyroadrunner17.chatgpt.site/firma)
2. Guarda dos copias del archivo cifrado en ubicaciones privadas independientes, una fuera de este entorno. Guarda la contraseña separada del archivo en un gestor de contraseñas. El alias es `atlas-gm`. Conserva esta huella pública con el registro de versiones.
3. Para verificar una copia restaurada, ejecuta `keytool -list -v -storetype PKCS12 -keystore /ruta/privada/atlas-gm.p12 -alias atlas-gm`, introduce la contraseña cuando se solicite y coteja la huella SHA-256 con la tabla.
4. En una futura compilación, facilita la ruta del almacén mediante `ATLAS_GM_KEYSTORE` y la huella mediante `ATLAS_GM_CERT_SHA256`. Inyecta `ATLAS_GM_STORE_PASSWORD` desde tu gestor de secretos en tiempo de ejecución. El generador comprueba el certificado al leer el almacén y vuelve a comprobar la firma del APK generado.

Con el JDK y SDK activos, desde la rama de revisión:

```sh
node scripts/mec09e/build-android-gm.cjs /ruta/de/trabajo/atlas-ux01g-gm --ux01g
apk=/ruta/de/trabajo/atlas-ux01g-gm/android/app/build/outputs/apk/debug/app-debug.apk
python3 scripts/mec09e/verify-android-gm.py "$apk" /ruta/de/trabajo/atlas-ux01g-gm/gm-web --ux01g
python3 scripts/mec09e/smoke-android-gm.py "$apk" --ux01g
```

## Verificación

`aapt`, `apksigner` y `zipalign` verificaron metadatos, firma y alineación. Se comprobaron el CRC del APK, 10.592 recursos web frente a la compilación GM y 2.077 WebP frente al inventario de integración. Se confirmó la inclusión de los plugins nativos AtlasImport y AtlasExport y la separación del paquete, el formato de respaldos y las claves de guardado ordinarias.

Chromium cargó los bytes web extraídos directamente del APK con solicitudes externas bloqueadas. Completó 500 búsquedas de prueba, recargó el guardado, abrió el escenario avanzado, encontró las cuatro prendas, equipó el impermeable y comprobó su persistencia. Decodificó las láminas paleontológicas nuevas. La prueba de exportación e importación se ejecutó con el puente Capacitor simulado. También pasaron 37 casos focalizados de guardados históricos, GM y UX-01F. El entorno carecía de dispositivo y de emulador operativo.

La descarga alternativa comprueba el SHA-256 de cada una de las doce partes antes de crear el archivo. La prueba local de la ruta directa concatenó los mismos bytes y confirmó el hash completo. Sites confirmó el despliegue de acceso restringido. La política de red del entorno impidió descargar de nuevo el archivo a través de la URL hospedada desde Cloud.
