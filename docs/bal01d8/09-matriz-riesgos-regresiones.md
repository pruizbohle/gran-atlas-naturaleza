> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.

**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.

# 09 · Matriz de riesgos y regresiones

## Riesgos
| ID | Riesgo | Detalle | Prob. | Impacto | Mitigación | Fase |
|---|---|---|---|---|---|---|
| R01 | Promover hipótesis a definitivo | Valores sin validación integral se aplican como finales | Media | Alto | Estados DA/CE/PV visibles en el consolidado; aprobación expresa | BAL-01D.8 |
| R02 | Base equivocada | Partir de main o de una rama anterior pierde MEC/UX | Baja | Crítico | Base ux-02; verificación por contenido; clon completo | BAL-02 |
| R03 | Divergencia D.6 / E.8 | Dos definiciones de la misma prenda | Alta | Medio | DD8-02 antes del bloque 6 | BAL-02 |
| R04 | Museo sustituye el histórico | M1/M2 de E.7 reducen 12,5 pp | Media | Alto | D.7: M0 + términos aditivos; T02 | BAL-02 bloque 7 |
| R05 | Inflación de £ | Techo 52,5 pp del Museo | Media | Medio | Tope de bloque; K15 | E.10 |
| R06 | Muestra pequeña | 7 regulares, 2 casuales, 2 intensivas | Alta | Medio | E.10 con 30/20/20 semillas | E.10 |
| R07 | Casual rezagado | Sin Asia al día 30 (2 partidas); demora de procesamiento | Media | Alto | K06; E6-DRAIN; pistas | E.10 |
| R08 | Pérdida de partidas | Migraciones mal hechas | Baja | Crítico | Bloque 8; guardados de 3 versiones; copias | BAL-02 |
| R09 | Regresión de arte o interfaz | Se reemplaza arte o se rompe UX-01 | Media | Alto | Inventario por hash; capturas móviles | BAL-02 |
| R10 | Offline erróneo | Créditos duplicados o perdidos | Media | Alto | K19; pruebas con reloj simulado | E.10/BAL-03 |
| R11 | Prestigio desplaza visitas | Paleontología cambia la ruta continental | Media | Medio | K16 (CAND-sin-paleo) | E.10 |
| R12 | Colas alteradas | D.7/D.8 no deben cambiar capacidad | Baja | Alto | DA-D7-02; prueba T23 | BAL-02 |
| R13 | Service Worker obsoleto | Caché desactualizada tras cambiar versión | Media | Medio | Versionado de `sw.js`; prueba de actualización | BAL-02 bloque 9 |
| R14 | Ritmo del Museo desmedido | Completismo agota al intensivo | Media | Medio | Topes y rendimientos decrecientes de D.7 | E.10 |
| R15 | Dependencia de E.9 | Resultados de E.9 contradicen D.7 | Media | Medio | DD8-05; revisión documentada | E.9/E.10 |
| R16 | Clon superficial | Historial incompleto | Media | Bajo | Clon completo antes de BAL-02 | BAL-02 |


## Matriz de regresión (qué no debe cambiar)
| Área | Invariante | Verificación |
|---|---|---|
| Guardado | Clave `gran_atlas_v05` y respaldo `el-gran-atlas-save` v1 cargan en partidas de 5.5.1, 5.7.0 y 5.7.2 | Ida y vuelta; hashes de estado |
| Probabilidades | Fósiles, cráneos, relictos, legendarios e indicios idénticos al control | Pruebas de tasas |
| Colas | Capacidad vigente igual | T23 de D.7 |
| Catálogos | 30 legendarios, 20 relictos, 431 coleccionables, 30 montajes, 1.000 especies, 125 regiones | Pruebas de catálogo |
| Arte | Hashes de ilustraciones y de iconos | Inventarios `art0N` |
| Interfaz | Marco móvil y barra de 9 iconos | Capturas |
| Android | Certificado; sin APK no autorizada | Auditoría de preparación |
| Evidencia | `docs/bal01e*` y `docs/bal01d*` intactos | `git diff` vacío |
