# 08 · Revisión paleontológica

Propuesta; no se implementa ni se cambian probabilidades. [C] código o tablas · [A] aritmética · [H] hipótesis · [P] propietario.

## 1. Lo que se conserva

Diez yacimientos y treinta reconstrucciones. **No se reduce automáticamente la probabilidad de cráneo en Europa**: BAL-01D proponía bajar la de las Islas Británicas (CH-31), y se retira esa propuesta. Las probabilidades de cráneo del motor quedan como están [C]:

| Yacimiento | Cráneo | Coste por cráneo |
|---|---|---|
| Islas Británicas | 0,4 % | £13.750 |
| Alpes | 0,9 % | (sin cifrar aquí) |
| Namib | 2,5 % | |
| Columbia Británica | 3,5 % | |
| Anatolia, Siwalik, Andes, Punta Alta, Moa | 2 % cada uno | hasta £37.500 (Andes) |
| Australia | 2,5 % | |

Con 0,4 % el cráneo británico exige ≈ 250 excavaciones, pero su coste (£13.750) es menor que el de los Andes (£37.500) porque cada excavación es más barata: la probabilidad baja no implica un coste alto, solo un tiempo largo [A]. Por eso no se reduce más.

## 2. Las tres opciones

| | A · Excavaciones solo en Norteamérica | B · Hallazgos fósiles ocasionales en Europa, sin instalación | C · Excavación básica europea + paleontología avanzada desde Norteamérica |
|---|---|---|---|
| Descripción | Todo el yacimiento se desbloquea con la visita a Norteamérica | Los fósiles europeos aparecen en expediciones (el Alpes ya da «fósil» [C]); no hay excavación hasta Norteamérica | Un yacimiento europeo básico (Británicas) con montajes de nivel bajo; los montajes avanzados exigen Norteamérica |
| Ventajas | Hito limpio; la paleontología es un contenido de etapa media | Mantiene el interés temprano sin mecánica nueva | Da una primera exposición al sistema; los 30 montajes se reparten |
| Desventajas | Los jugadores con ritmo alto ven la paleontología tarde (≈ semana 4–6 [H]) | El jugador no experimenta la excavación | Exige que el yacimiento europeo exista como funcionalidad (ya lo es [C]) |
| Efecto sobre prestigio | Los 30 montajes dan +1 cada uno: pospone los 30 a Norteamérica | Igual | 8 montajes de nivel bajo podrían contar desde Europa |
| Cambios de motor | Reubicar un desbloqueo (mínimo) | Ninguno | Reubicar dificultad por montaje (función nueva) |

**Recomendación a evaluar en BAL-01E.7:** opción **C**. Mantiene la excavación europea existente (los `dig_sites` británicos y alpinos están presentes [C]) y mueve los montajes mayores a Norteamérica, sin reducir probabilidades. La opción A es la más simple y la B la más conservadora. La decisión es del propietario (D-28).

## 3. Incentivar otros yacimientos, no solo penalizar los primeros

Penalizar los primeros yacimientos con una baja probabilidad no atrae al jugador a otros, solo lo retrasa. Se proponen cuatro incentivos [H]:

1. **Especialización de material.** Cada yacimiento aporta un material propio (por ejemplo resina del Siwalik, piedra volcánica de Andes), y las reconstrucciones lo exigen. El jugador se ve empujado a rotar.
2. **Proyectos.** Cada reconstrucción es un proyecto con requisitos de varios yacimientos. Un montaje mayor requiere 2–3 yacimientos.
3. **Recompensa creciente.** El montaje completo paga prestigio (+1, ver doc. 05 B.4) y un coleccionable raro, con escala por dificultad del montaje.
4. **Dificultad por montaje.** Un montaje de dificultad 1 a 3 pide más piezas; los de dificultad 3 piden un cráneo.

Estos puntos no cambian la probabilidad de cráneo; cambian **cuándo conviene** cada yacimiento.

## 4. Evaluación de materiales, proyectos y dificultad

| Elemento | Evaluar en BAL-01E | Métrica |
|---|---|---|
| Diez yacimientos | Distribución de visitas por yacimiento | Fracción de excavaciones por yacimiento; ninguna > 30 % [H] |
| Treinta reconstrucciones | Tiempo para completar | Percentiles; ninguna > 25 % del total |
| Cráneos | Excavaciones por cráneo (0,4 % → 250 intentos; 2 % → 50) | Mediana; cola p95 |
| Coste por cráneo | £ por cráneo por yacimiento | Aproximadamente similar entre yacimientos del mismo tramo |

## 5. Dependencias

La decisión afecta a CH-04 (excavación introductoria en Europa) y a CH-31, ahora **anulada**. Los nodos de dificultad por montaje (`n_montaje_na`, redefinido) entran en BAL-01E.7.
