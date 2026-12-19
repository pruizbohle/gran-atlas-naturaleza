> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.

**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.

# 03 · Registro de decisiones aprobadas y pendientes

## A. Aprobadas por el propietario
| ID | Etapa | Decisión |
|---|---|---|
| DA-E4-01 | E.4 | Árbol de 90–100 investigaciones útiles |
| DA-E4-02 | E.4 | Desbloqueo híbrido: módulos completos y progresivos |
| DA-E4-03 | E.4 | Hallazgos fósiles ocasionales desde Europa; Excavaciones desde Norteamérica |
| DA-E4-04 | E.4 | Primera visita efectiva a Asia entre los días 7 y 10 (regular) |
| DA-E4-05 | E.4 | Ayudantes e intervalos de automatización por continente |
| DA-E4-06 | E.4 | Reducción uniforme de costes de las etapas IV y V del Cuaderno |
| DA-E4-07 | E.4 | Ocultar módulos futuros y anticipar el próximo con una pista |
| DA-E4-08 | E.4 | Costes de investigaciones ajustados individualmente |
| DA-E4-09 | E.4 | Diez fragmentos por mapa continental |
| DA-E4-10 | E.4 | Máximo diez unidades por tipo de fragmento |
| DA-E4-11 | E.4 | Fragmentos cartográficos como objetos clave |
| DA-E5-01 | E.5 | Primera visita a África entre los días 21 y 30 |
| DA-E5-02 | E.5 | Primera visita a Norteamérica entre los días 40 y 60 |
| DA-E5-03 | E.5 | Economía equilibrada con decisiones relevantes |
| DA-E5-04 | E.5 | Prestigio diversificado entre ciencia y exploración |
| DA-E5-05 | E.5 | Atlas por ediciones importantes con requisitos científicos progresivos |
| DA-E5-06 | E.5 | Eliminar investigaciones exclusivamente informativas |
| DA-E5-07 | E.5 | Reducir considerablemente los hallazgos fósiles antes de Norteamérica |
| DA-E5-08 | E.5 | Diversificar inversiones entre investigaciones, instalaciones, equipamiento y Museo |
| DA-E5-09 | E.5 | Sin bloqueos por días de partida; las ventanas son objetivos estadísticos |
| DA-E6-01 | E.6 | Salidas largas con recursos de especialidad, colecciones y evidencia |
| DA-E6-02 | E.6 | Presupuesto 4/4/3 excluido |
| DA-E6-03 | E.6 | Cola gratuita común a cada instalación, creciente con sus niveles |
| DA-E6-04 | E.6 | Dos plazas adicionales solo como sensibilidad; Q0 principal |
| DA-E6-05 | E.6 | Coronas futuras: jugando o pagando; sin saldo ni mecanismo |
| DA-E6-06 | E.6 | Cosméticos, comodidad y consumibles en reserva MON-01 |
| DA-E6-07 | E.6 | Muestras paleontológicas I–V con diseño de Claudio |
| DA-E6-08 | E.6 | Curva de conocimiento alternativa de D.4 no incorporada |
| DA-D7-01 | D.7 | No rediseñar relictos, legendarios e indicios |
| DA-D7-02 | D.7 | No modificar la capacidad vigente de colas |
| DA-D7-03 | D.7 | Contenido científico, colecciones y reconstrucciones accesibles gratis; sin precios ni tiendas |

*Todas autorizan experimentación; ninguna autoriza publicación definitiva.*

## B. Pendientes
| ID | Etapa | Asunto | Recomendación | Depende de E9 |
|---|---|---|---|---|
| P-D6-1…5 | D.6 | Cinco decisiones de diseño de equipamiento (p. ej. permuta de etapas de n_equip_3/n_equip_4, variante artística sin pelaje) | Ver bal01d6/27 | No |
| D7-P1 | D.7 | Topes: bloque 10 pp y BDM 4,5 pp | Aprobar; BDM 3,5 si el ingreso crece más de lo esperado | Sí |
| D7-P2 | D.7 | Réplicas didácticas (duplicados controlados) | Aprobar con tope 1,2 pp | Sí |
| D7-P3 | D.7 | Prestigio por familias y gabinetes | Solo si E.9 confirma que no desplaza visitas | Sí |
| D7-P4 | D.7 | Recompensas retroactivas para partidas existentes | Una vez, en la primera carga | Sí |
| D7-P5 | D.7 | Funciones nuevas de artefactos | Solo si la mecánica de apoyo existe | Sí |
| D7-P6 | D.7 | Exposición del mes (×1,25 temático) | Aprobar | Sí |
| D7-P7 / AT-26 | D.7 / E.7 | Anatomía incompatible de 8 mejoras | Congelar I–V o sustituir anatómicamente | Sí |
| E7-01 | E.7 | Mantener la curva progresiva y el tope del 10 %; probar M2 con jugadores | Decidir tras E.9/E.10 | Sí |
| E6-01 | E.6 | Resolver la demora casual y contrastar el rendimiento de ampliar la ausencia | Antes de aprobar el equilibrio | No |
| E8-01 | E.8 | Acceso temprano casual al equipo; rutina de cambio de equipo | Mostrar origen y faltantes | No |


## C. Propuestas de esta etapa
| ID | Tema | Propuesta | Estado |
|---|---|---|---|
| DD8-01 | Base de BAL-02 | Tomar `ux-02/revision-android` (V5.7.2 GM, `6af842b4`) como base: su árbol `www` es idéntico al de `bal-01`, `bal-01e` y `bal-01-diseno` y contiene todos los archivos `www` de las ramas de mecánicas, arte e integración revisadas. | Recomendada · requiere aprobación |
| DD8-02 | Equipamiento: D.6 frente a S5 | Reconciliar el abrigo (D.6: −10 % duración, +2 pp huella, +1 pp garra; E.8 S5: −5 % £ de excavación) con una única configuración antes de BAL-02 bloque 6. Hasta entonces S5 es la referencia experimental porque tiene simulación. | Decisión pendiente del propietario |
| DD8-03 | Estado de TEST-01 | La hoja de ruta condiciona BAL-01 a MEC-09E y TEST-01. Confirmar que UX-01/UX-02 cubrieron TEST-01 o registrar lo que falta. | Decisión pendiente del propietario |
| DD8-04 | Reversión por bloque | Cada bloque de BAL-02 se integra con configuración aditiva, etiquetas `bal02-bN-pre/post` y migración idempotente. | Resuelta autónomamente (técnica menor) |
| DD8-05 | Resultados de E.9 | Los elementos que dependen de E.9 se marcan «E9» y se incorporan sin bloquear el resto. | Resuelta autónomamente |


## D. Reglas de gobierno
1. Una hipótesis o valor experimental no pasa a decisión sin aprobación expresa.
2. Cada decisión tiene ID, fuente y estado en el consolidado (`02`) y en el Excel (`11`).
3. Si E.9 contradice un valor de D.7, prevalece la medición y se registra la revisión.
