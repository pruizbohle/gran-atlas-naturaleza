# UX-02F y cierre paleontológico

El candidato web parte de `a7018716` y se validó en la revisión `f999f694`. La rama de trabajo es `ux-02/revision-android`.

- Campo presenta el aviso de Relicto después de «Observar fauna». Se midieron el área visible del animal y los puntos táctiles de los tres controles en cinco tamaños.
- Investigación muestra un acceso a los proyectos comprables en todas las ramas. Abre la ficha del mismo nodo y devuelve el foco al árbol. Las ramas profundas se apilan en pantallas estrechas para conservar legibilidad. Se preservaron 57 investigaciones, 55 dependencias y 25 niveles de infraestructura.
- Bolsa distribuye cuatro objetos por fila en escritorio y móvil. La revisión dirigida cubrió también Cuaderno, Bestiario, Equipo, Sociedad, Taller y Astillero.
- Museo incorpora las fichas científicas desplegables para los 30 géneros, cinco componentes ilustrados, y cuatro correcciones anatómicas documentadas. [Auditoría individual](auditoria-laminas.md)
- El registro para BAL-01 incluye la interpretación de las 2.497 excavaciones simuladas y las observaciones de equipamiento e investigación. [Pendientes BAL-01](pendientes-bal-01.md)

## APK privada y revisión física

La compilación prevista es **El Gran Atlas — V5.7.2 Beta GM**, versión `5.7.2`, código `50702` y paquete `com.elgranatlas.naturaleza.gmtest`. La actualización sobre V5.7.1 requiere el almacén GM permanente, con SHA-256 de certificado `c2505873d0c4d9c93ee82527405d6f8a41e2a5826733e7d0cc953eeaab83455f`. El acceso desde el ejecutor a los dos sitios privados documentados para recuperar el almacén se bloqueó en la revisión automática. La APK y las pruebas Android quedan pendientes. [Procedimiento de recuperación](../ux01g/android.md)

Cuando esté disponible la APK verificada, exporta primero una partida GM en V5.7.1. Instala la APK por encima de esa app, conserva una copia del respaldo y comprueba lo siguiente en el dispositivo:

1. Abre la partida anterior y compara rango, Bolsa, montajes y actividades en curso. Exporta e importa un respaldo GM y comprueba que la app normal conserva su partida por separado.
2. En modo avión abre Campo, activa los tres controles ambientales, abre y cierra el aviso de Relicto. Comprueba el encuadre y la función Atrás.
3. Revisa el embudo y la restauración de desplazamiento en Cuaderno y Bestiario, las cuatro columnas de Bolsa y las cuatro ranuras de Equipo.
4. Reclama una fabricación y un viaje de prueba. Consulta costes, selecciona un lote y un modo de viaje. Abre una investigación disponible y una dependencia de otra rama.
5. Comprueba los 30 montajes, abre una ficha científica y revisa los cinco componentes y ocho iconos con conexión desactivada. Abre Game Master y valida que la partida se guarda al cerrar y reabrir.

## Chromium y modo sin conexión

Se capturaron 60 vistas en 320 × 568, 360 × 780, 390 × 844, 412 × 915 y 1366 × 900. No se observaron errores de recursos ni desbordamiento horizontal en esas capturas. El tiempo de arranque observado fue de 1,78–3,09 s durante una ejecución con suites concurrentes. Al final del recorrido de Investigación, Chromium registró unos 15,1 MB de heap JS en los cinco tamaños. Es una medición puntual.

La instalación PWA verificó un manifiesto de 9.168 archivos. Tras pasar Chromium a modo sin conexión, se recargó la partida y se verificaron 45 recursos por tamaño, incluidas las 30 láminas, los cinco componentes, los ocho iconos, la ficha científica y la hoja de estilos. La región guardada se conservó. [Mediciones y resultados por resolución](mediciones-ux02f.json)

Las 30 fichas incluyen referencias a catálogos de museos, bases paleontológicas y publicaciones. Se pudieron contrastar registros taxonómicos en GBIF. El proxy bloqueó la comprobación directa de algunos enlaces del Natural History Museum, Paleobiology Database y DOI. Los enlaces permanecen en las fichas para su consulta.

## Validación integral

Ambas suites se ejecutaron una vez sobre `f999f6940f81a8542f16db43f3864d4bf54d383e`. Se aprobaron las 1.408 pruebas, sin fallos, cancelaciones, omisiones ni regresiones detectadas. Los tiempos de pared incluyen el inicio de cada comando.

| Suite | Aprobadas | Fallidas | Omitidas | Tiempo |
| --- | ---: | ---: | ---: | --- |
| `npm run release:verify` | 302 | 0 | 0 | 10 min 52 s |
| Complementaria completa | 1.106 | 0 | 0 | 8 min 6 s |

[Resultados por caso de release](pruebas-ux02f-release.txt) · [Resultados por caso de la complementaria](pruebas-ux02f-complement.txt) · [Resumen estructurado](pruebas-ux02f.json)

En Chromium se comprobó también el orden de Astillero, el cobro de una salida ampliada y la fabricación por lote de cinco prismáticos tras cancelar un intento previo. Cuaderno y Bestiario conservaron el revelado ambiental por etapas. Se verificaron las cuatro columnas de Bolsa, las cuatro ranuras de Equipo y el retorno al desplazamiento anterior al cerrar el filtro.
