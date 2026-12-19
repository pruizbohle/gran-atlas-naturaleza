> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.

**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.

# 07 · Plan técnico de integración BAL-02

## 1. Base y coherencia entre ramas
| Rama | Commit | Fecha | Versión | Contenido frente a ux-02 | Situación |
|---|---|---|---|---|---|
| main (= versión pública) | 9006b53b | 2026-11-24 | 5.5.1 | Referencia pública. Sin 2.400 archivos `www` de MEC/UX/BAL | No es base |
| integration/int-01 | 17a1e731 | 2026-11-30 | 5.6.9 | 2.336 archivos nuevos frente a main; 2.321 idénticos en ux-02 y 15 evolucionados; 0 ausentes | Contenida |
| art-camp-03 / art-obj-13 | 9f31084 / ec84903 | 2026-11-26/28 | — | Arte de Campamento y objetos: 2.320 de 2.336 y 2.254 de 2.269 archivos idénticos; el resto evolucionó; 0 ausentes | Contenidas |
| mec-09d/consolidation | d7cc4cb3 | 2026-11-25 | 5.6.9 | 31 archivos; 14 idénticos, 17 evolucionados, 0 ausentes | Contenida |
| mec-09e/v5.7.0-beta · android/gm-test-v5.7.0 | ad4078fb · f27b6398 | 2026-11-30 | 5.7.0 | Árbol `www` igual entre sí; 15 archivos evolucionaron en ux-02; 0 ausentes | Contenidas |
| ux-01g/consolidacion-movil-gm | a91a7379 | 2026-12-07 | 5.7.0 (APK GM V5.7.1) | 2.350 de 2.365 idénticos; 15 evolucionados; 0 ausentes | Contenida |
| ux-02/revision-android | 6af842b4 | 2026-12-14 | 5.7.0 (candidato V5.7.2 GM) | Añade 56 archivos sobre ux-01g (p. ej. `paleo-science-ux02f.js`, `css/ux02.css`) | Última rama de mecánicas y UX |
| bal-01/auditoria-cuantitativa | e0222d25 | 2026-12-15 | 5.7.0 | Diferencia de `www`, `android` y `package.json` con ux-02: ninguna | Mismo motor |
| bal-01e/experimentacion | 24b9a313 | 2026-12-18 | 5.7.0 | Frente a bal-01: 432 archivos, solo `docs/bal01e*` y 2 scripts (`bal01-geo-probe`, `bal01-sessions`); sin cambios en `www` | Mismo motor + evidencia |
| bal-01-diseno/experiencia-progresion | 50b2dc3f | 2026-12-18 | 5.7.0 | Solo `docs/bal01*`; sin cambios en `www` | Mismo motor + diseño |


**Base recomendada: `ux-02/revision-android` (`6af842b4`).** Razones: (1) contiene, por contenido, todos los archivos `www` de las ramas de arte, integración, MEC-09D/E, Android GM y UX-01G; (2) es el motor sobre el que se midió E.1–E.8 (el árbol `www` de `bal-01`, `bal-01e` y `bal-01-diseno` es idéntico); (3) es la rama de interfaz móvil más reciente. `bal-01e` se usa **solo como fuente de documentos y scripts de evidencia**: no cambia `www`.

### Riesgos de divergencia
| Riesgo | Detalle | Mitigación |
|---|---|---|
| Pérdida de contenido | `main` (pública 5.5.1) carece de ≈ 2.400 archivos; fusionar desde main perdería MEC/UX | Partir de ux-02; **no** rebasar sobre main |
| Conflictos | BAL-02 y Codex (E.9) tocarán `mec05-museum.js`, `mec06-workshop.js` y `app.js` | Un bloque a la vez; E.9 permanece en `bal-01e`; integrar su resultado solo en el bloque 7 |
| Duplicación de funciones | Equipamiento: D.6 y E.8 definen la misma prenda de forma distinta; Museo: M1/M2 (E.7) y D.7 compiten | DD8-02; D.7 conserva M0 + términos aditivos |
| Incompatibilidad de partidas | Clave `gran_atlas_v05`; respaldo `el-gran-atlas-save` v1; partidas de V5.5.1 públicas | Bloque 8 con migraciones idempotentes y pruebas con guardados de tres versiones |
| Clon superficial | El historial no permite verificar ancestros | Verificación por contenido repetida con clon completo antes de abrir BAL-02 |
| Rama de Codex en curso | E.9 modifica la evidencia del Museo | No tocar `bal-01e`; recoger su commit final como entrada |


## 2. Principios de integración
1. **Incremental y reversible:** un bloque por rama `bal02/bN-…`, commits pequeños, etiquetas `bal02-bN-pre/post`.
2. **Configuración aditiva** (módulo de configuración propuesto, p. ej. `www/js/bal02-config.js`), sin reescribir `app.js`; cada término con interruptor.
3. **Sin reemplazar el motor**: solo se trasladan valores y se añaden términos.
4. **Pruebas antes de pasar de bloque:** replay con semillas conocidas (29, 31, 37) y suite del módulo.
5. **Guardado:** campos nuevos aditivos bajo un namespace; nunca se renombran claves existentes.

## 3. Bloques
### Bloque 1 · Economía, conocimiento y progresión
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | app.js (constantes y bucles de ingreso), mec01-core.js, mec04-society.js (rangos, prestigio), beta-v560-data.js |
| Dependencias | Ninguna previa; base de todas |
| Configuraciones a trasladar | ECO-P2, S2, K 35 % / 60→45→35, puertas de prestigio 10/53/116/125, ediciones únicas, tarifa de Museo |
| Riesgos de integración | Desajuste de ingresos con los demás bloques; efecto de arranque intensivo |
| Pruebas necesarias | Replay de semillas 29, 31, 37 con CTRL y CAND; pruebas `mec04`, `ach3360` |
| Método de reversión | Etiqueta `bal02-b1-pre`; configuración aditiva con interruptor; revertir el rango de commits |
| Criterios de aceptación | K03–K05, K08, K09 (ver `06`) |

### Bloque 2 · Investigaciones e instalaciones
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | app.js (árbol), mec02-camp.js, mec02-camp-ui.js, expeditions-research-ui-v3280.js, campamento-perfil-ui-v3430.js |
| Dependencias | Bloque 1 |
| Configuraciones a trasladar | Catálogo de 97 investigaciones, costes individuales, desbloqueo híbrido y pista, módulos futuros ocultos |
| Riesgos de integración | Investigaciones compradas en partidas viejas; ids repetidos |
| Pruebas necesarias | Pruebas de catálogo y bloqueos; `cp3430`, `mec02` |
| Método de reversión | `bal02-b2-pre`; ids estables; nuevos nodos con migración de «comprado» |
| Criterios de aceptación | K10, K03 (ver `06`) |

### Bloque 3 · Expediciones, cartografía y colas
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | expeditions-research-ui-v3280.js, app.js (jobs), mec09b-geography.js, atlas-map-v3211.js, inventory-v3400 |
| Dependencias | Bloques 1–2 |
| Configuraciones a trasladar | Seis modalidades, M3, 10 fragmentos/mapa, cola gratuita por instalación, 8 h offline |
| Riesgos de integración | Capacidad de colas vigente no debe cambiar (DA-D7-02); reclamaciones y reloj |
| Pruebas necesarias | Pruebas de colas, offline (`aud02`), mapas; replay con 7/10/12 h |
| Método de reversión | `bal02-b3-pre`; trabajos en curso conservan su duración original (instantánea) |
| Criterios de aceptación | K11, K19 (ver `06`) |

### Bloque 4 · Comercio y materiales
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | mec03-collect.js (Caravana), mec03-catalog.js, commerce-v3300 |
| Dependencias | Bloques 1, 3 |
| Configuraciones a trasladar | Ofertas, protección de la última unidad, materiales tempranos, canje X7 |
| Riesgos de integración | Inflación de £ por venta; ofertas no deterministas |
| Pruebas necesarias | Pruebas `commerce-v3300`; determinismo por semilla |
| Método de reversión | `bal02-b4-pre`; ofertas persistentes por periodo |
| Criterios de aceptación | K08, K20 (ver `06`) |

### Bloque 5 · Paleontología
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | paleo-science-ux02f.js, app.js (MUSEUM_FOSSIL_RECIPES, excavaciones), mec05-museum.js |
| Dependencias | Bloques 1, 4 |
| Configuraciones a trasladar | 30 montajes × I–V, curva P3, seis materiales, AT-26, yacimientos |
| Riesgos de integración | Doble cobro del avance; 30 montajes únicos; anatomía |
| Pruebas necesarias | Pruebas de recetas y niveles; D.5 y D.7 T01–T10 |
| Método de reversión | `bal02-b5-pre`; niveles aditivos; nivel I intacto |
| Criterios de aceptación | K13, K14 (ver `06`) |

### Bloque 6 · Equipamiento
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | inventory-ux01f.js, mec06-workshop.js, css/inventory-v3400.css |
| Dependencias | Bloques 2, 5 |
| Configuraciones a trasladar | DD8-02: S5 o D.6; 12 equipables; 4 prendas con ids y arte vigentes |
| Riesgos de integración | Divergencia D.6/S5; rutina de cambio; acceso casual |
| Pruebas necesarias | Pruebas de equipo y de snapshot; 75 min con perfiles |
| Método de reversión | `bal02-b6-pre`; prendas con interruptor; arte intacto |
| Criterios de aceptación | K18 (ver `06`) |

### Bloque 7 · Museo, colecciones y artefactos
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | mec05-museum.js, mec03-collect.js, mec06-workshop.js, museum-ui-v3270.js, museum-curation-v3380.js, museum-curation-ui-v3380.js |
| Dependencias | Bloques 4–6 y E9 |
| Configuraciones a trasladar | M0 + D.7 (BDM, series, réplicas, sellos, familias, maestría, reconocimiento); tope bloque 10 pp |
| Riesgos de integración | Apilar bonos; ingreso inflado; tres estados de pieza |
| Pruebas necesarias | D.7 T01–T25; replay del Museo |
| Método de reversión | `bal02-b7-pre`; bloque D.7 con interruptor y tope |
| Criterios de aceptación | K15, K16 (ver `06`) |

### Bloque 8 · Persistencia y migración
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | save-manager.js, app.js (migraciones `migrate*`), atlas-pwa-update.js |
| Dependencias | Todos |
| Configuraciones a trasladar | Namespace aditivo; migraciones idempotentes; recompensas retroactivas una vez (D7-P4) |
| Riesgos de integración | Pérdida de partida; clave `gran_atlas_v05`; respaldo v1 |
| Pruebas necesarias | Cargar guardados V5.5.1, V5.7.0 y V5.7.2; exportar/importar; `and3420-save`, `cp3430-migrations` |
| Método de reversión | Cada migración con versión y reversa documentada; copias de seguridad |
| Criterios de aceptación | K20 (ver `06`) |

### Bloque 9 · Interfaz y compatibilidad móvil
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | mobile-ux-v569c.js, frame-v550.js, css/ux02.css, mec01-ui.js, mec09e-i18n.js, sw.js |
| Dependencias | Bloques 2–7 |
| Configuraciones a trasladar | Fichas de beneficios, estados de pieza, pistas, informe offline; textos ES/EN |
| Riesgos de integración | Cifras recortadas; cache del Service Worker desactualizada |
| Pruebas necesarias | Capturas móviles; `aud05-render`; verificación de `sw.js` |
| Método de reversión | `bal02-b9-pre`; CSS aislado; versión del SW |
| Criterios de aceptación | BAL-03 (ver `06`) |

### Bloque 10 · Consolidación final
| Aspecto | Detalle |
|---|---|
| Archivos potencialmente afectados | atlas-release.json, atlas-integrity.json, docs/, ROADMAP.md |
| Dependencias | Todos |
| Configuraciones a trasladar | Versión, integridad, informes, pruebas completas |
| Riesgos de integración | Hashes y manifiestos obsoletos |
| Pruebas necesarias | `release:verify`; suite completa; replay E.10 final |
| Método de reversión | Etiqueta `bal02-final`; ramas de bloque conservadas |
| Criterios de aceptación | Cierre de BAL-02 (ver `06`) |


## 4. Preservación de avances (§5 del encargo)
| Capacidad | Archivos de apoyo | Verificación |
|---|---|---|
| Interfaz móvil UX-01 | mobile-ux-v569c.js, mobile-ui.js, frame-v550.js; css/mobile-v569c.css, ux02.css, frame-v550.css | Capturas móviles de referencia; sin recorte de cifras; barra de 9 iconos |
| Inventario y equipamiento | inventory-ux01f.js, css/inventory-v3400.css, mec06-workshop.js | Bolsa visual y Equipo de cuatro ranuras; ids de prendas inalterados |
| Ilustraciones científicas | naturalist-assets-v400.js, iconoteca/, naturalist-art/, art-obj-12/, art-camp-02/ | Inventarios de arte (scripts art0N-inventory) y WebP idénticos por hash |
| Coleccionables y biblioteca de objetos | mec03-catalog.js, mec03-collect.js, iconoteca/library-data.js | 431 piezas, 32 colecciones, ilustraciones por id |
| Campamento ilustrado | campamento-perfil-ui-v3430.js, mec02-camp-ui.js, css/campamento-*.css, img/campamento-art-camp-03.webp | 30 etapas, 60 WebP, fondo |
| Mapa mundial y regiones | atlas-map-v3211.js, atlas-ui-v3211.js, atlas-geography-v3211b.js, mec09b-geography.js, *-geography-*.js | 125 regiones, 1.000 especies activas |
| Legendarios y relictos | legendary-art-v3197.js, relict-art-v3199.js, app.js (legendaryFound, MUSEUM_RELICTS) | 30 legendarios, 20 relictos; mecánica de aparición idéntica |
| Game Master | js/gm06, js/gm07-a04, js/gm07-m01, js/gm07-p04; canal privado | Aislado de la preview pública |
| Guardado y respaldo | save-manager.js; clave `gran_atlas_v05`; formato `el-gran-atlas-save` v1 | Ida y vuelta exportar/importar; migraciones idempotentes |
| Compatibilidad Android | android/, capacitor config, scripts/android_release.py, scripts/mec09e/* | Sin APK sin autorización; huella del certificado fijada |

Regla: ningún bloque modifica ilustraciones, ids de objetos, el marco móvil ni el canal GM. Un test de inventario (hashes de WebP y de catálogo) corre al cerrar cada bloque.

## 5. Orden y paralelismo
Bloques 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10; 8 se prepara desde el bloque 1 (esquema) y se prueba al final de cada uno. El bloque 7 espera a **E9** y a DD8-02 el 6.
