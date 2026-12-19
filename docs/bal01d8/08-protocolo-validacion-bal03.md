> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.

**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.

# 08 · Protocolo de validación BAL-03

## 1. Objetivo
Comprobar con jugadores reales lo que la simulación no mide: comprensión, comodidad, claridad y rendimiento móvil. Se ejecuta tras BAL-02 y no cambia el balance salvo defectos bloqueantes.

## 2. Enfoques y medidas [H]
| Tema | Qué se observa | Medida | Umbral sugerido |
|---|---|---|---|
| Jugador nuevo | Primeras tres sesiones, sin guía | Tiempo a la 1.ª acción útil; abandonos | ≤ 2 min; 0 abandonos en la 1.ª sesión |
| Primeras sesiones | Objetivos visibles, qué hacer después | ¿Sabe qué hacer? (sí/no) por sesión | ≥ 80 % sí |
| Investigaciones | Entender qué desbloquea cada una y por qué no se puede comprar | Cuestionario de 5 preguntas | ≥ 4/5 correctas |
| Navegación | Llegar a una función pedida | Toques y tiempo por tarea | Ver tabla de acciones |
| Acciones por actividad | Iniciar, reclamar, relanzar | Toques por actividad | Reclamar y relanzar ≤ 3 |
| Equipamiento | Cambiar y entender el efecto | Errores; «cambios obligatorios» | ≤ 1 cambio/orden |
| Recompensas | ¿Entiende qué ganó y de dónde? | Preguntas a la salida | ≥ 80 % correctas |
| Museo | Exponer, completar, usar duplicados | Tareas guiadas | ≥ 80 % completadas |
| Rendimiento móvil | Fluidez, arranque, memoria | Tiempo de arranque, frames, consumo | Sin tirones perceptibles; arranque ≤ 5 s en gama media [H] |
| Offline | Cerrar la app y volver horas después | Informe al volver correcto | 100 % |

Participantes propuestos [H]: 5–8 jugadores nuevos, el propietario y 2 jugadores con experiencia, con diario de 7 días.

## 3. Acciones necesarias por actividad
| Actividad | Toques objetivo [H] |
|---|---|
| Reclamar producción | ≤ 2 |
| Relanzar una expedición | ≤ 3 |
| Comprar una investigación | ≤ 3 |
| Exponer una pieza | ≤ 4 |
| Preparar una réplica | ≤ 4 |

## 4. Secuencia de validación (cada paso exige autorización del siguiente)
1. **Preview web en PC** (privada): recorrido guiado + capturas.
2. **Validación móvil web:** Chrome Android y WebView; viewport pequeño; offline con modo avión.
3. **APK de prueba:** *sujeta a autorización expresa*; certificado permanente ya fijado; sin publicar.
4. **Decisión:** informe de defectos y de comprensión → BAL-03 cierra o reabre.

## 5. Clasificación de defectos
| Clase | Definición | Acción |
|---|---|---|
| Bloqueante (B0) | Pérdida o corrupción de partida, bloqueo de progreso continental, bloqueo de arranque, recompensa duplicada o perdida, crédito offline erróneo, cierre inesperado | Detiene RC-01; se corrige antes de continuar |
| Mayor (B1) | Función esencial confusa o inaccesible en móvil, desfase fuerte de balance en un perfil | Corrección antes de RC-01 |
| Menor (B2) | Texto, alineación, rendimiento aceptable | Puede continuar después de la integración |
| Mejora (M) | Sugerencia o ajuste fino | Backlog |
