# 15 · Beneficios museísticos

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Referencia que se conserva: la tarifa por minuto del Museo (E.5B no la altera). Las reconstrucciones hoy no pagan por sí mismas [C] (doc 02).

## Tres modelos comparados

| Modelo | Fórmula | Techo con 30 en nivel V | Riesgo | Dictamen |
|---|---|---|---|---|
| A. Incremento aditivo con tope (recomendado) | Σ puntos(nivel) × peso(dificultad) × k, suma al multiplicador del Museo | +6.2 % antes de series; tope **+10 %** | Bajo | **Adoptar** |
| B. Multiplicador moderado por muestra | ×(1 + 0,5 %·nivel) por muestra | ×(1,025)³⁰ ≈ ×2,1 | Se acumula de forma exponencial entre 30 muestras | Descartar |
| C. Bono diferenciado por categoría | +x % según Pequeña/Mediana/Grande/Excepcional | Similar a A | Más reglas, mismo resultado | Cubierto por los pesos del modelo A |

El multiplicador de B se descarta explícitamente: 30 muestras de nivel V multiplicarían ×2,1 el ingreso y revertirían la reducción económica de E.5B.

## Modelo A en detalle [H][S]

- Puntos de exposición por nivel: I = 1, II = 2, III = 4, IV = 7, V = 11.
- Peso por dificultad: Pequeña 0.8, Mediana 1.0, Grande 1.2, Excepcional 1.5.
- Constante: **k = 0.00017** por punto ponderado (fracción del ingreso base).
- Series anatómicas (10 series, doc 16): +0.2 % cuando todas sus reconstrucciones alcanzan el nivel III y otro +0.2 % en el V (suma máxima 4 %).
- Se **suma** a las bonificaciones históricas (economía, medallón, conjuntos fósiles, curaduría); el bono paleontológico total nunca supera +10 %.

| Nivel | Puntos | Bono si las 30 están en ese nivel |
|---|---|---|
| I | 1 | +0.56 % |
| II | 2 | +1.12 % |
| III | 4 | +2.24 % |
| IV | 7 | +3.93 % |
| V | 11 | +6.17 % |

**Lectura**: las 30 en nivel I suman un +0,56 %; las 30 en nivel V, +6,2 % antes de series, +10 % con ellas (tope). Es una mejora de acabado, no un salto económico. El valor exacto de k lo calibra Codex en E.7 [S].

## Ejemplos

| Reconstrucción | I | II | III | IV | V |
|---|---|---|---|---|---|
| compsognathus | +0.014 % | +0.027 % | +0.054 % | +0.095 % | +0.150 % |
| triceratops | +0.026 % | +0.051 % | +0.102 % | +0.179 % | +0.280 % |
| spinosaurus | +0.026 % | +0.051 % | +0.102 % | +0.179 % | +0.280 % |

## Reconocimiento institucional

Las exposiciones de mayor nivel también aportan valor de **calidad de exhibición** (placa, marco, base: doc 21), que no cuesta ni rinde moneda.
