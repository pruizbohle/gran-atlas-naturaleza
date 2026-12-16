# 07 · Propuesta cartográfica (BAL-01D-CART)

> **Nota BAL-01D.2.** Se retira «espera máxima acotada»: la protección no acota el máximo. Ver 06. Texto original conservado como historia; ver `docs/bal01d2/01-informe-correcciones.md`.

Propuesta conceptual: **no se modifican probabilidades, recetas ni requisitos**. Etiquetas: [C] tablas de Codex (`mapSources.csv`, `objects.csv`) · [A] aritmética · [H] hipótesis · [P] propietario.

## 1. Situación actual [C]

| Mapa | Partes | Canal actual | Probabilidad por tirada (base) | Compuerta |
|---|---|---|---|---|
| Asia | 10 | botín (`rollLoot`) | Costa 1,04 %, Norte 6,82 %, Alpes 5,68 %, Cárpatos 3,55 %, Balcanes 2,36 % | ninguna |
| África | 10 | botín | Cárpatos 3,04 %, Balcanes 5,68 %, prospecciones de Etiopía 8,33 % y Namib 8,95 % (requieren prestigio 92/95) | ninguna en Europa |
| Norteamérica | 8 | botín | prospección atlántica 10,77 % | `nuevo_mundo_1` |
| Sudamérica | 10 | tirada separada (`prepareCartography3400`) | 50 % | `norteamerica_1` |
| Oceanía | 10 | tirada separada | 50 % (norte, Alpes, atlántica) | `sudamerica_1` |
| Polos | 8 | tirada separada | 50 % | `oceania_1` |
| Mapamundi | 6 mapas, no destructivo | Taller | — | los seis mapas completos |

**Diagnóstico.** (1) Asia y África comparten la misma tirada de botín que los demás materiales: un fragmento africano puede salir antes que uno asiático, y varias rutas europeas dan más probabilidad a África que a Asia (Balcanes 5,68 % frente a 2,36 %) **[C]**. (2) Los tres mapas posteriores a Norteamérica ya usan una tirada independiente del 50 % con compuerta de investigación: el modelo existe, pero se aplica donde menos hace falta. (3) No hay cifras fiables de cuántas tiradas hace una expedición, por lo que la tasa real de bloqueo en Asia es **hipótesis pendiente** (H-B01).

## 2. Principios

1. **El siguiente mapa debe ser mucho más accesible que cualquiera posterior.**
2. Los fragmentos avanzados (dos o más etapas por delante) son **hallazgos extraordinarios**: tirada independiente, probabilidad muy baja, no acumulable en una cola.
3. La prioridad cartográfica depende de la **progresión global** (qué continente ha acreditado el jugador), no de la región visitada. Visitar los Balcanes no debe adelantar África.
4. Nunca hay un mapa garantizado e inmediato. Cada transición exige tiempo activo y tiempo de ranura.
5. Protección contra bloqueo: cota superior de espera, no garantía.

## 3. Tres modelos evaluados

| Modelo | Descripción | Ventajas | Inconvenientes | Evaluación |
|---|---|---|---|---|
| A · Conservador | Solo reordenar pesos de las tiradas de botín (Asia sobre África en cada ruta) | Mínimo cambio de motor | Mantiene la mezcla de materiales con mapas; no resuelve que haya dos Asias en la misma tirada | Insuficiente |
| **B · Dirigido + extraordinario (preferente)** | Tirada independiente del «mapa siguiente» por expedición terminada, más tirada propia, muy baja, para el avanzado | Uso del canal que ya existe para Sudamérica en adelante; separa claramente progreso y suerte | Requiere definir contadores y topes | Preferente |
| C · Cola por etapas | Pieza por pieza, secuencial, con garantía | Previsible | Elimina la sensación de hallazgo y se acerca a un mapa garantizado | Descartado salvo que el propietario lo pida |

## 4. Diseño del modelo B

### 4.1 Fuente dirigida

Cada expedición completada ejecuta una tirada independiente «Mapa de la etapa siguiente». Al acreditar un continente se activa el mapa de **su siguiente**. Hasta entonces, no hay tirada.

| Parámetro | Conservador | Intermedio (referencia) | Ambicioso |
|---|---|---|---|
| Probabilidad dirigida por expedición | 25 % | 35 % | 50 % |
| Cantidad por acierto | 1 | 1 (2 con la investigación de cartografía correspondiente) | 1–2 |
| Partes necesarias (Asia/África/NA/SA/OC/Polos) | 10/10/8/10/10/8 (actuales) | 8/8/8/8/8/8 | 6/6/6/6/6/6 |
| Efecto de la investigación `n_cart_*` | +5 puntos | +10 puntos | +15 puntos |

Los valores son entradas de partida para BAL-01E, no cifras recomendadas con evidencia.

### 4.2 Fuentes secundarias

- **Prospecciones y Caravana.** Cada prospección y cada Caravana terminadas hacen la misma tirada dirigida con la mitad de probabilidad. Ofrecen un segundo camino cuando la expedición está ocupada.
- **Intercambio** (Caravana y Taller). Se pueden trocar dos fragmentos del mapa de la etapa actual por uno del siguiente, con tope diario. No compra el mapa completo ni el hallazgo extraordinario.
- **Duplicados.** Un fragmento de un mapa ya completado no se pierde: se transforma en una pieza de Museo (doc. 17) o se trueca por materiales en la Caravana. El duplicado nunca cuenta para otro mapa.

### 4.3 Hallazgo extraordinario (avanzado)

Tirada propia por expedición, independiente de la dirigida:

| Parámetro | Conservador | Intermedio | Ambicioso |
|---|---|---|---|
| Probabilidad por expedición, mapa de **2 etapas** adelante | 0,2 % | 0,5 % | 1 % |
| 3 o más etapas | 0 % | 0,1 % | 0,25 % |
| Pieza por acierto | 1 fragmento | 1 fragmento | 1 fragmento |
| Protección contra mala suerte | Contador de «sin hallazgo»: +10 % relativo cada 100 expediciones sin acierto, con tope ×3 | Igual | Igual |

Con 0,5 % por expedición, 8 fragmentos avanzados exigirían en media 1.600 expediciones: un hallazgo extraordinario no sustituye el camino ordinario **[A]**. El fragmento extraordinario no se usa para mapas más allá de dos etapas en la propuesta de referencia.

### 4.4 Protección contra bloqueo

Contador de expediciones desde el último fragmento dirigido. Pasado un umbral (intermedio: 25 expediciones), la probabilidad dirigida sube +2 puntos por expedición adicional hasta un tope de +20 puntos. **No hay mapa garantizado**, pero la espera máxima queda acotada por diseño **[H]**. [P] Aprobar o no el contador.

## 5. Tiempos objetivo por transición

**Son hipótesis de diseño derivadas de aritmética, no resultados de simulación.** Se distinguen tres tiempos:

- **Calendario**: días desde que el jugador tiene la fuente activa hasta reunir las partes del mapa siguiente.
- **Activo**: minutos reales de atención (lanzar, recoger, fabricar).
- **Ocupación de ranura**: tiempo de ranura de expedición ocupada.

**Duraciones reales de expedición** (`inventario-motor.json`, tabla `expeditions`) [C]: costa 90 s, norte 180 s, Alpes 300 s, Cárpatos 420 s, Balcanes 520 s; reconocimientos 600–780 s (Etiopía, Namib, Atlántico, Mesoamérica, Asia), 840–960 s (Andes, Pacífico, Polar, Malasia, Amazonas, Nueva Zelanda), 1.000 s (Antártida). Una expedición dura, pues, entre 1,5 y 17 minutos, y cuesta entre £35 y £2.900 con premio superior al coste [C]. Hay 2 ranuras iniciales [C].

**Modelo.** Expediciones necesarias = partes ÷ probabilidad efectiva. Con 8 partes y probabilidad efectiva 0,45 (35 % dirigida + 10 puntos por investigación): 8 ÷ 0,45 ≈ 18 expediciones. Con las 10 partes actuales y 35 %: ≈ 29. Lanzamientos por día supuestos: casual 2 (una sesión corta, dos ranuras); regular 6 (tres sesiones de 8–12 min, dos ranuras, expediciones de 5–9 min); intensivo 10 más las ausencias [H].

| Perfil | Lanzamientos/día [H] | Días con 8 partes y 45 % (18 exp.) [A] | Días con 10 partes y 35 % (29 exp.) [A] |
|---|---|---|---|
| Casual | 2 | ≈ 9 | ≈ 15 |
| Regular | 6 | ≈ 3 | ≈ 5 |
| Intensivo | 10 | ≈ 2 | ≈ 3 |

Objetivos por transición (modelo intermedio; calendario regular), todos hipótesis:

| Transición | Calendario regular | Casual | Intensivo | Ocupación de ranura (regular) |
|---|---|---|---|---|
| Europa → Asia | 3 días | 9 | 2 | ≈ 2–3 h acumuladas |
| Asia → África | 4–5 días | 12 | 2–3 | ≈ 3–4 h |
| África → Norteamérica | 4–5 días | 12 | 2–3 | ≈ 4–5 h (reconocimiento atlántico de 12 min) |
| Norteamérica → Sudamérica | 3–4 días | 9–10 | 2 | ≈ 4 h |
| Sudamérica → Oceanía | 3–4 días | 9–10 | 2 | ≈ 4–5 h |
| Oceanía → Polos | 3–4 días | 9–10 | 2 | ≈ 4–5 h |
| Polos → Océanos | 3 días | 8–9 | 2 | ≈ 4–5 h |

Estos plazos son el **tramo cartográfico** de cada etapa (doc. 03), no la etapa completa. El resto (prestigio, fabricación del objeto clave, investigaciones) corre en paralelo. Las expediciones tienen coste en libras, de modo que el ritmo real depende también de la economía (doc. 10): con el saldo mediano de £680 al cierre del día 1 [E], las de £35–£340 de Europa son asequibles y las de £1.300–£2.900 exigen planificar.

**Traducción a BAL-01E.** Cada fila se convierte en una configuración que varía solo la probabilidad dirigida, el número de partes, la bonificación de la investigación y los topes de protección. Perfiles: casual 1×5 min/día; regular 3×10 min/día; intensivo 2×45 min/día con ausencia de 12 h. Indicadores: días hasta tener el mapa, expediciones lanzadas, tiempo de ranura, libras gastadas en expediciones, fragmentos extraordinarios obtenidos. Mínimo recomendado: 30 semillas por perfil y configuración.

## 6. Objetos clave

El Cuadrante transatlántico, la Brújula, el Telescopio, el Sombrero, el Abrigo polar, el Equipo de sondeo y el Mapamundi se tratan en el doc. 08. Resumen: el Cuadrante pasa a requerir `n_nav_af` (África); sus ingredientes pueden prepararse antes; los mapas nunca se obtienen por fabricación temprana.

## 7. Compatibilidad

Los mapas ya fabricados y las partes acumuladas se conservan. Si una partida ya tiene más partes de las que necesita el nuevo requisito, el excedente se convierte en piezas de Museo. Si tiene un Cuadrante, se respeta como derecho adquirido (doc. 19).
