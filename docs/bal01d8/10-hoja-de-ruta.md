> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.

**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.

# 10 · Hoja de ruta actualizada hasta la publicación
| Etapa | Contenido | Condición / estado | Salida |
|---|---|---|---|
| BAL-01D.8 | Consolidación y planes | Esta etapa | Documentación |
| BAL-01E.9 | Implementación experimental del Museo (Codex) | En curso | Resultados D7 / T01–T25 |
| Decisiones | DD8-01, DD8-02, DD8-03, D7-P1…P7, AT-26, umbrales de cierre | Propietario | Aprobación |
| BAL-01E.10 | Evaluación integral (3 perfiles) | Tras E.9 | Criterios K01–K20 |
| Cierre BAL-01 | Veredicto | Tras E.10 | Propietario |
| BAL-02 | Integración en 10 bloques sobre ux-02 | Tras cierre | Pruebas y reversión por bloque |
| BAL-03 | Preview PC → móvil → APK de prueba (autorización) | Tras BAL-02 | Defectos B0/B1 cerrados |
| RC-01 | Candidata a publicación | Tras BAL-03 | Cierre de defectos bloqueantes |
| Publicación | Despliegue de la versión pública | Tras RC-01 | Autorización expresa |

*Sin fechas: dependen de E.9 y de las decisiones del propietario. El ROADMAP vigente enumera MEC-09E, TEST-01, BAL-01, BAL-02, BAL-03 y RC-01; el estado de TEST-01 queda para confirmar (DD8-03).*

## Etapas reservadas (fuera de alcance)
| Etapa | Alcance | Dependencias que deben conservarse (sin implementar) |
|---|---|---|
| MON-01 | Coronas, plazas adicionales, cosméticos, comodidad, pagos | Capacidad de colas Q0; plazas adicionales como parámetro; ganchos cosméticos de D.5–D.7; contenido científico siempre gratuito; sin saldo ni mecanismo de adquisición |
| Introducción y tutorial definitivo | Primeras sesiones guiadas | Módulos futuros ocultos con pista (DA-E4-07); objetivos visibles; BAL-03 mide comprensión |
| Música y efectos | Audio | Sin dependencias del balance; mantener un punto de extensión de la interfaz |
| Eventos especiales | Calendario y recompensas | MEC-08: eventos de calendario desactivados [C]; ninguna pieza depende solo de un evento |
| Preparación comercial y publicación | Ficha, políticas, versión | Hashes e integridad (`atlas-release.json`); autorización expresa; certificado Android |
