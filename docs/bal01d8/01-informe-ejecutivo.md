> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.

**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.

# 01 · Informe ejecutivo — BAL-01D.8

## Qué es esta etapa
Consolida lo decidido y medido en BAL-01 (D.1–D.7 y E.0–E.8), ordena su estado de validación y prepara las tres etapas siguientes: **BAL-01E.10** (evaluación integral), **BAL-02** (integración incremental) y **BAL-03** (validación jugable). No introduce mecánicas ni repite auditorías.

## Resultado en cinco puntos
1. **69 elementos de balance** clasificados en 15 áreas: 22 decisiones aprobadas, 19 configuraciones experimentales recomendadas, 11 resultados comprobados, 15 pendientes de validación y 2 mejoras futuras. Ningún valor experimental se promueve a definitivo.
2. **Base recomendada para BAL-02: `ux-02/revision-android`** (V5.7.2 GM, `6af842b4`). Su árbol `www` es idéntico al de `bal-01`, `bal-01e` y `bal-01-diseno`, y contiene los archivos `www` de las ramas de integración, arte, MEC-09D/E, Android GM y UX-01G revisadas (0 ausentes en 2.336–2.365 archivos comparados). `main` (V5.5.1 pública) no sirve de base: le faltan ≈ 2.400 archivos.
3. **Divergencia a resolver antes del bloque de equipamiento:** D.6 (abrigo −10 % duración, +2 pp huella, +1 pp garra) frente a E.8 S5 (abrigo −5 % £ de excavación). Solo S5 tiene simulación.
4. **E.10** evalúa tres perfiles en 7, 30, 60, 90, 180, 365 y 540 días con 15 indicadores y criterios de cierre medibles; separa lo observado en campañas integrales de lo estimado en experimentos aislados. El casual **no** necesita completar contenidos para que el balance sea exitoso.
5. **BAL-02** se integra en 10 bloques reversibles sobre el motor vigente mediante configuración aditiva, etiquetas por bloque y migraciones idempotentes; ningún bloque reemplaza el motor.

## Lo que no está probado (resumen honesto)
- Las ventanas continentales se comprobaron con **7 semillas regulares**; no hay estimación poblacional (E.5 indicó 30 semillas pendientes).
- El casual no llegó a Asia al día 30 en 2 partidas; el acceso casual al equipo tampoco está validado.
- Más allá del día 60 casi todo procede de una trayectoria (día 77–90) o de E.7 (540 días, paleontología).
- Museo D.7 y su efecto en el ingreso dependen de **E9**.

## Decisiones que se piden al propietario
DD8-01 (base de BAL-02), DD8-02 (equipamiento D.6/S5), DD8-03 (estado de TEST-01), más las pendientes D7-P1…P7 y AT-26 del `03-registro-decisiones.md`.

## Fuera de alcance (reservado)
MON-01, introducción, tutorial definitivo, música y efectos, eventos especiales y preparación comercial: solo se documentan sus dependencias (ver `10-hoja-de-ruta.md`).
