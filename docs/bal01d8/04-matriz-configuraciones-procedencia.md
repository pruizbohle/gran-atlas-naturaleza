> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.

**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.

# 04 · Matriz de configuraciones y procedencia

## Parámetros
| Parámetro | Valor | Origen | Documento | Rama | Estado | ¿Está en el motor ux-02? | ¿Simulación integral? |
|---|---|---|---|---|---|---|---|
| Puertas de prestigio por continente | 10 / 53 / 116 / 125 | Propietario + E.5 | bal01e5 | bal-01e | DA | No verificado | Sí |
| Ventanas de primera visita | A 7–10 · Af 21–30 · NA 40–60 | Propietario | bal01e4, bal01e5 | bal-01e | DA | No (objetivo) | Sí |
| Árbol de investigaciones | 97 (catálogo E.6) | Propietario + E.6 | bal01e6/catalogo.json | bal-01e | CE | No | Sí |
| Política ECO-P2 | oportunidad flexible | E.5 | bal01e5/politica.md | bal-01e | CE | No | Sí |
| Subvención S2 | tramos E.5B | E.5B | bal01e5b | bal-01e | CE | No | Sí |
| Conocimiento automático | 35 % (ref.) · 60→45→35 (cand.) | E.5B / E.6 | bal01e5b, bal01e6 | bal-01e | CE | No | Sí |
| Modalidades y duraciones | 6 (Breve … Gran) | D.4 + E.6 | bal01d4, bal01e6 | D / E | CE | No | Sí |
| Colas | Q0; cola gratuita por instalación | E.6 | bal01e6/colas.md | bal-01e | CE | Parcial [C: vigente] | Sí |
| Ventanas offline | 8 h (10/12 h sensibilidad) | E.5B / E.7 | bal01e5b, bal01e7 | bal-01e | CE | No | Sí |
| Cartografía | 10 fragmentos/mapa; M3 | Propietario + E.1–3 | bal01e | bal-01e | DA/CE | No | Sí |
| Reconstrucciones I–V | curva progresiva, 150 hitos | D.5 + E.7 | bal01d5, bal01e7 | D / E | CE | Nivel I [C: 30 montajes únicos] | Sí (E.7) |
| Bono fósil histórico | 12,5 pp (3 conjuntos) | Motor | mec05 / app.js | ux-02 | DA | Sí [C] | Sí (M0) |
| Bono D.7 (BDM, series, réplicas) | ≤ 4,5 / 0,8 / 1,2 pp; bloque 10 pp | D.7 | bal01d7 | bal-01-diseno | CE | No | No (E.9) |
| Equipamiento: 4 prendas | S5 (E.8) / D.6 | E.8 / D.6 | bal01e8, bal01d6 | D / E | CE | Ids y arte vigentes [C] | Sí (75 min) |
| Gabinetes y colecciones | 5 / 32 / 431 | Motor | mec03-catalog.js | ux-02 | DA | Sí [C] | Sí |
| Recompensas de colección D.7 | K 10/25/60/150, sellos, familias | D.7 | bal01d7 | bal-01-diseno | CE | No | No (E.9) |
| Relictos y legendarios | 20 / 30 | Motor | app.js | ux-02 | DA | Sí [C] | Parcial |
| Clave de guardado y respaldo | `gran_atlas_v05`; `el-gran-atlas-save` v1 | Motor | README | ux-02 | DA | Sí [C] | Sí |

*«En el motor» solo es [C] donde se indica; el resto son valores que BAL-02 debe trasladar.*

## Ramas y relación entre ellas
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


**Método:** el clon es superficial, por lo que `merge-base` y los conteos ahead/behind no son fiables. La relación se estableció **por contenido**: para cada rama se tomaron los archivos `www` añadidos o modificados frente a `main` y se comprobó su identidad (hash) en `ux-02/revision-android`. Resultado: ninguno ausente. Los 15–17 «evolucionados» son los archivos que UX-01/UX-02 siguieron modificando.

## Rama de integración vigente y versión pública
- **Pública:** `main`, V5.5.1 (README: «Versión publicada: 5.5.1»).
- **Integración vigente:** `ux-02/revision-android`; el `ROADMAP.md` la describe como revisión acumulativa GM (V5.7.2) con APK privada pendiente de validación.
- `integration/int-01` (5.6.9) y `mec-09e/v5.7.0-beta` son estaciones previas ya contenidas.
