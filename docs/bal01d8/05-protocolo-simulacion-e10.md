> **BAL-01D.8 · Consolidación, BAL-01E.10, BAL-02 y BAL-03** — solo planificación y documentación. Rama `bal-01-diseno/experiencia-progresion`. No modifica motor, `main`, `www`, partidas reales ni genera APK. Codex desarrolla BAL-01E.9 en paralelo.

**Estados:** DA decisión aprobada · CE configuración experimental recomendada · RC resultado comprobado · PV pendiente de validación · MF mejora futura. **Evidencia:** INT simulación integral · AIS aislado/sintético · DIS diseño o aritmética · COD código · PRO propietario. **Umbrales marcados [H]** son propuestas de diseño que el propietario debe aprobar. **E9** = depende de los resultados de BAL-01E.9.

# 05 · Protocolo de simulación BAL-01E.10

## 1. Objetivo y reglas
Evaluar integralmente la configuración candidata de BAL-01 (con los resultados de E.9 incorporados) en tres perfiles. Cada resultado se etiqueta **observado en integral (INT)** o **estimado de un experimento aislado (AIS)**; no se mezclan en una misma celda. Los perfiles se definieron en D.1 [H]; no describen jugadores reales.

## 2. Perfiles, muestra y horizontes
| Perfil | Patrón de sesiones [H] | Semillas propuestas [H] | Horizontes (días) | Expectativa |
|---|---|---|---|---|
| Casual | 1–2 sesiones/día, 3–6 min; reclama, relanza una o dos actividades | 20 semillas | 30, 60, 90, 180, 365 | Asia no exigida; el balance se juzga por progreso sin culpa, no por completar contenido |
| Regular (referencia) | 3–4 sesiones/día (07:30, 12:30, 18:00, 22:00 con variación), 8–12 min | 30 semillas | 7, 30, 60, 90, 180, 365, 540 | Eje del balance; mantiene las ventanas continentales |
| Intensivo | 6–10 sesiones/día, 10–20 min, optimiza | 20 semillas | 7, 14, 30, 60, 90, 180 | No debe agotar el contenido en semanas |

- El **horizonte 540** se corre solo para regular (y para 3 semillas de cada otro perfil como control de cola).
- Semillas ya usadas (29, 31, 37, 41, 43, 47, 53) se **conservan** como pares de continuidad; el resto, nuevas.
- Se informan mediana, p10, p90 y n; con n < 10 solo se describe, no se infiere. Las corridas censuradas se declaran como tal.

## 3. Configuraciones
| ID | Contenido |
|---|---|
| CTRL-V5.7.2 | Motor vigente sin cambios (control común) |
| CAND-E9 | Configuración candidata: P3 progresiva, S2, SCI, 15 min, 8/10/12 h, Q0, equipo S5/D.6 según DD8-02, Museo D.7 con los resultados de E.9 |
| CAND-sin-paleo | CAND-E9 sin paleontología (mide si el prestigio paleontológico desplaza visitas) |
Las sensibilidades de 10 h y 12 h y las plazas adicionales se corren **aparte** y no forman parte del veredicto.

## 4. Puntos de control
Cortes en 7, 30, 60, 90, 180, 365 y 540 días (según perfil), guardando el estado completo y un CSV de indicadores. Un corte interrumpido se marca `checkpointOnly`.

## 5. Indicadores
| ID | Indicador | Definición | Evid. | Fuente |
|---|---|---|---|---|
| I01 | Primer logro relevante | Día de la 1.ª monografía; del 1.er ascenso de rango; de la salida de las Islas Británicas | INT | Hitos de trazas |
| I02 | Progresión continental | Día de la primera visita efectiva (mapa + acreditación + desplazamiento) a Asia, África, Norteamérica y Sudamérica | INT | Visitas, censura |
| I03 | Desbloqueo de instalaciones | Día en que cada instalación y nivel de Campamento queda disponible y se compra | INT | Instalaciones |
| I04 | Disponibilidad de investigaciones | Investigaciones disponibles, compradas y bloqueadas por falta de K, £, rango o materiales | INT | Bloqueos |
| I05 | Libras y conocimiento | Ingreso, gasto útil, saldo y relación saldo/gasto; fuente por procedencia (libro de ingresos) | INT | Libro de ingresos |
| I06 | Acceso a equipamiento | Día de la 1.ª y de la 4.ª prenda; faltantes (p. ej. pluma de garza); cambios de equipo por sesión | INT | Equipo |
| I07 | Expediciones y colas | Horas de ranura ocupadas / disponibles; operaciones por modalidad; reclamaciones tardías; colas vacías entre sesiones | INT | Colas |
| I08 | Coleccionismo | Piezas descubiertas, poseídas y expuestas; colecciones con sello; duplicados | INT | Registro MEC-01 |
| I09 | Paleontología I–V | Montajes ≥I/III/V; primer V; consumo y excedente de fragmentos, dientes, cráneos, huellas, garras | INT | Reconstrucciones |
| I10 | Beneficios del Museo | pp por término (histórico, BDM, series, réplicas, maestría, reconocimiento) y peso en el ingreso total | INT | museumRate |
| I11 | Hallazgos extraordinarios | Relictos, legendarios e indicios hallados/expuestos; **sin alterar** probabilidades | INT | Registros |
| I12 | Acumulación y escasez | Stock por material al corte; días de stock; cuellos de botella | INT | Inventario |
| I13 | Funcionamiento offline | Producción acreditada tras 8/10/12 h; coincidencia tras recarga; segmentos pendientes | INT | Reloj simulado |
| I14 | Decisiones por sesión | Número de decisiones útiles por sesión y tiempo de ocupación | INT | Sesiones |
| I15 | Integridad | Stocks negativos, duplicación de recompensas, desajustes de guardado | INT | Pruebas |


## 6. Diferenciar observado de estimado
- Todo indicador de la tabla anterior se calcula **solo** a partir de campañas integrales.
- Las cifras de experimentos aislados (E.1–E.3 intervalo y cartografía, E.8 75 min, E.7 modelos de Museo con galería impuesta) se citan como **referencia**, con su etiqueta AIS, y no cierran criterios.

## 7. Registro y reproducción
Entrada: commit del motor, hash del árbol `www`, configuración, semilla, perfil, calendario. Salida: CSV + JSON de trazas + libro Excel. Reglas de integridad: sin avanzar el reloj fuera de las sesiones; RNG aislado por semilla; ninguna partida real.

## 8. Dependencias
E.9 entrega la implementación experimental del Museo; E.10 no comienza sin: (a) E9 con prueba T01–T25 de D.7 en verde, (b) DD8-02 resuelta, (c) decisiones D7-P1…P4.
