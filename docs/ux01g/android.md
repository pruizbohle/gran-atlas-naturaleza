# UX-01G E · APK Game Master privada

**Estado.** Parámetros de compilación y verificación preparados. El preflight se detuvo porque el entorno no contiene el almacén de firma de la APK GM anterior. No se generó un archivo instalable, hash de APK ni enlace de descarga. Tampoco se verificó una instalación en emulador o teléfono.

| Campo | Preparado o comprobado |
| --- | --- |
| Identificación | V5.7.1 Beta GM · UX-01G |
| Paquete | `com.elgranatlas.naturaleza.gmtest`, la identidad GM de MEC-09E |
| VersionCode / VersionName | `50701` / `5.7.1`. El candidato anterior era `50700` / `5.7.0` |
| SDK | Android SDK 35 · Build Tools 35.0.0 · mínimo previsto API 23 |
| Herramientas | Capacitor 7.6.10, JDK 21 y Gradle 8.11.1 |
| WebView | HTTPS local de Capacitor, con `adjustMarginsForEdgeToEdge: auto` |
| Guardado | Canal GM independiente con los plugins nativos AtlasExport y AtlasImport. Copia automática de Android desactivada en el generador GM |
| Firma | Android Debug del almacén original. Huella registrada `1d7e322ea080008547d182a11570be4ae418354041cdb2c3943fe1a649a14b6d` |

El generador reutiliza el flujo de MEC-09E. La opción `--ux01g` coteja el certificado antes de iniciar Gradle y comprueba la firma del APK resultante. El verificador estructural comprueba paquete, versión, alineación, firma, recursos, aislamiento y plugins nativos. Los workflows públicos de firma y publicación conservan su configuración.

## Recuperación

Proveer el almacén original mediante una ubicación privada y autorizada. `ANDROID_USER_HOME` debe apuntar al directorio que contiene ese `debug.keystore`. Mantener el almacén fuera del repositorio. Con el JDK 21 y SDK activos, desde la rama de UX-01G:

```sh
node scripts/mec09e/build-android-gm.cjs /ruta/de/trabajo/atlas-ux01g-gm --ux01g
apk=/ruta/de/trabajo/atlas-ux01g-gm/android/app/build/outputs/apk/debug/app-debug.apk
python3 scripts/mec09e/verify-android-gm.py "$apk" /ruta/de/trabajo/atlas-ux01g-gm/gm-web --ux01g
python3 scripts/mec09e/smoke-android-gm.py "$apk"
```

El artefacto se distribuirá por un enlace de acceso privado con nombre, tamaño, commit y SHA-256 verificados. Con el mismo certificado y un código de versión superior, el paquete está preparado para actualizar la GM anterior. La instalación efectiva y la coexistencia con el paquete ordinario permanecen pendientes de verificación física. [Referencia de la APK anterior](../mec09e/ANDROID-GM-TEST.md) · [Pauta Android](android-revision.md)
