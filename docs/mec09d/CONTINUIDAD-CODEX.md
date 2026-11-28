# MEC-09D · Continuidad Codex

El bloque §19–§21 se completó en la rama `mec-09d/codex-continuation`. Para retomar, usar la punta de esa rama. El commit `a278839e` contiene los cambios de juego y las pruebas nuevas. Su padre `d7cc4cb3` es la entrega parcial de Claude y añade 15 pruebas a la línea histórica de 1.333 de MEC-09D.4 (`39c4e25b`).

| Sección | Evidencia |
|---|---|
| §19 · AVAIL y encargos | 36 encargos permanentes y seis perfiles en diez periodos, con aceptación, abandono, cobro único y conservación tras recarga. |
| §20 · Calendario y progreso sin conexión | Diez eventos, cinco zonas horarias, cambio de año, ediciones y progreso offline. La prueba de reglas exige los dos tipos admitidos. |
| §21 · Placas y fotografía | Cinco pruebas nuevas sobre fabricación, consumo FIFO, fallo de guardado, revelado en Campamento o Taller tras una ausencia, recarga y referencias de las 20 imágenes. |

[Encargos y calendario](encargos-calendario.md) · [Fotografía e historia](fotografia.md)

## Verificación

| Verificación | Estado |
|---|---|
| MEC-09D.4, referencia histórica | 1.333/1.333 y `release:verify` 302/302, según el informe anterior |
| Línea de partida `d7cc4cb3` | Suite completa y `release:verify` en ejecución |
| Continuación `a278839e` | Cinco pruebas de fotografía aprobadas. Suite completa y `release:verify` en ejecución |

Las pruebas se ejecutaron con Node.js 24.22.3. La configuración inicial del sandbox devolvía `spawnSync git EPERM` al recuperar ciertas revisiones históricas. Se repitió la verificación con el acceso de ejecución necesario para Git. Se conservó el inventario de pruebas históricas y se excluyeron de los commits los JSON de evidencia que algunas pruebas heredadas vuelven a generar.

## Preview web

[Abrir MEC-09D Preview 02](https://rawcdn.githack.com/pruizbohle/gran-atlas-naturaleza/45912709d9bac35fc10e0228b1b9b345170727bc/index.html). En el aviso inicial de Githack, elegir **Open the page**.

La rama de despliegue `preview-mec09d-02` fija el commit `45912709`, generado desde `a278839e` con `scripts/build-preview-mec09d.cjs`. El manifiesto de preview identifica 8.264 archivos del juego. V5.6.9 Beta usa las claves de guardado de preview y desactiva la instalación PWA en esa copia. La verificación PWA corresponde a `www/`.

Chromium verificó el enlace remoto y la copia local con ventanas de 1366×900 y 390×844. En ambos casos se abrieron Sociedad y Campo, se registró un avistamiento con la tirada controlada, se conservó tras recargar y siguió ausente la clave de guardado pública `gran_atlas_v05`. Las pruebas de navegador terminaron sin errores de página ni respuestas HTTP de error.

## Integración artística posterior

- La base común verificada es `d7cc4cb3`. `art-obj-13` termina en `ec84903d`, 15 commits después de esa base. `art-camp-03` termina en `9f310846`, 17 commits después de `art-obj-13` y 32 después de la base.
- Para la integración posterior, partir del cierre mecánico en una rama separada y revisar primero el delta de ART-OBJ-13 sobre la base común y después el delta de ART-CAMP-03 sobre ART-OBJ-13. Esta secuencia evita contabilizar dos veces los cambios de coleccionables.
- `www/js/app.js`, el generador de release y los archivos derivados de integridad y caché requieren revisión conjunta. Conservar las rutas y los archivos de arte aprobados. Regenerar la integridad y la revisión del trabajador offline sobre el árbol integrado y verificar 431 ilustraciones, 30 etapas, fondo y laboratorio, carga en navegador y suite completa. La integración sigue pendiente para después del cierre mecánico.

## Pendientes

- Próximo bloque, §22–§31, pendiente de iniciar. Después quedan §32–§39 y la validación final. §7 conserva la consolidación parcial documentada en el índice.
- El propietario tiene pendiente la decisión histórica sobre DAG-13 a DAG-16 y la discrepancia entre el catálogo y el revelado de DAG-20.
- Los legendarios, rendimiento y duración de expediciones, rotación de la Caravana, fuentes únicas de coleccionables, economía y tiempos de progresión siguen en [reservado-bal.md](reservado-bal.md). O1 (relicto del cocodrilo enano africano) y O2 (Arco del mar Rojo con siete especies) esperan decisión del propietario. [Informe MEC-09D.3](README.md#8-mec-09d3--integridad-zoológica-y-grafo-de-progresión)
