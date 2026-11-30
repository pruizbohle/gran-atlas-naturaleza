# MEC-09E · Game Master

El canal ordinario conserva sus claves y formato de respaldo y rechaza partidas marcadas como GM. Sus archivos de producción no contienen el panel, el reloj simulado ni las acciones de aceleración. Una construcción de pruebas explícita inserta las herramientas dentro del motor solo en una copia externa. Los parámetros de URL y el perfil ordinario carecen de un mecanismo de activación.

```sh
node scripts/mec09e/build-gm.cjs /tmp/atlas-mec09e-gm
PLAYWRIGHT=/ruta/a/playwright CHROME=/ruta/a/chromium node --test tests/mec09e-gm.test.cjs
```

El indicador PARTIDA GM acompaña todas las vistas. La copia usa `gran_atlas_v05_gm_mec09e`, respaldos `el-gran-atlas-gm-save` y punto de prueba propio. No existe conversión hacia el formato ordinario. Para recuperar un respaldo GM se requiere la envoltura GM y su marcador. El diagnóstico exporta contadores, actividades y acciones sin el perfil ni la partida completa.

| Herramienta | Comportamiento |
|---|---|
| GM-01 | Suma 500 registros artificiales a la cifra global de pruebas y a los requisitos que usan ese agregado. Los contadores por especie, avistamientos reales, hallazgos y récords permanecen independientes. |
| GM-02 | 500 intentos manuales del motor real, en lotes de diez con guardado transaccional y una pausa entre lotes. Detener conserva solo los lotes guardados. Se registran materiales, piezas, descubrimientos, relictos, legendarios y récords. Los sectores de sondeo conservan su protocolo temporizado y se prueban con GM-04. |
| GM-03 | Avanza el reloj del contexto de prueba 1, 8, 24, 72 o 168 horas y usa el tick normal. La recuperación usa el límite ordinario de ocho horas por ausencia. |
| GM-04 | Adelanta y liquida una actividad mediante su mecanismo real. Incluye expediciones, comercio, excavaciones, prospecciones y sondeos. Los estudios o recetas instantáneos siguen en Taller. |
| GM-05 | Antes de aplicar una cantidad se confirma el valor anterior y el nuevo. La operación rechaza negativos y cantidades que dejarían sin unidad al equipo o las vitrinas. |
| GM-06 | Escenarios inicial, intermedio, avanzado, final y casi completado. Los perfiles históricos proceden de las partidas de prueba MEC-09C y omiten los datos del perfil. «Casi completada» parte del escenario final y registra 430 piezas. Los accesos o mejoras individuales pasan por las compuertas y acciones del motor. |
| GM-07 | Contadores, verificación de integridad, errores recientes, historial GM, exportación de diagnóstico, reinicio y un punto local de restauración. |

La primera prueba detectó una referencia a un contador antes de inicializar el panel. Se convirtió el contador en función para respetar el orden de inicio y se repitieron los recorridos en Chromium.

La prueba del canal ordinario y los recorridos Chromium aprobaron 2/2. El despliegue privado del Bloque A se construyó desde `1017a8c2`. Sites confirmó acceso privado. Una visita sin sesión respondió HTTP 401. [Abrir Game Master](https://gran-atlas-mec09e-gm.muddyroadrunner17.chatgpt.site)
