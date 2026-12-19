> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.

**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.

# 12 · Instrucciones finales para Codex

## Alcance y límites
1. Continuar BAL-01E.9 (Museo experimental) en `bal-01e/experimentacion`. **No** modificar `main`, `www` productivo, partidas reales ni generar APK.
2. Esta rama (`bal-01-diseno/experiencia-progresion`) es solo diseño y no se toca desde la rama experimental.

## Para E.9
3. Implementar M0 + términos D.7 como **aditivos**; el término histórico de conjuntos no se sustituye. Ejecutar T01–T25 de `bal01d7/11-pruebas-e-instrucciones-codex.md`.
4. Informar por separado: histórico, BDM, series, réplicas, maestría, reconocimiento, y el peso del bloque en el ingreso total.
5. Medir absorción real de huellas y garras por X1–X7.
6. Resolver AT-26 con una recomendación (congelar I–V o sustitución anatómica).
7. No cambiar probabilidades, capacidad de colas, relictos, legendarios ni indicios.

## Para E.10
8. Usar `05-protocolo-simulacion-e10.md`: tres perfiles, horizontes 7–540, 15 indicadores y criterios K01–K20; etiquetar cada cifra INT o AIS.
9. Conservar semillas 29, 31, 37, 41, 43, 47 y 53 como pares de continuidad; ampliar a 30/20/20.
10. Correr CAND-sin-paleo para K16 y las sensibilidades de 10/12 h por separado.
11. Registrar frecuencia de ofertas y compras por método, censura y corte `checkpointOnly`.

## Para el traspaso a BAL-02
12. Entregar, por bloque, los valores definitivos propuestos en una tabla `bloque, parámetro, valor, estado` con referencia al resultado que los respalda.
13. No proponer reemplazar el motor; proponer solo configuración aditiva y pruebas.
14. Documentar el hash del árbol `www` utilizado, para confirmar que sigue siendo el de `ux-02/revision-android`.

## Qué recoge D.8 de E.9 al terminar
Resultados de T01–T25, ingreso del Museo con D.7, absorción de excedentes, decisión AT-26, y cualquier contradicción con D.7 (se incorporan sin bloquear el resto: DD8-05).
