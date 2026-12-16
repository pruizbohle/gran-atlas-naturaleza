# 20 · Propuestas conceptuales de interfaz

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Ficha compacta de muestra, legible en móvil: una sola pantalla con ilustración, nombre, nivel actual y siguiente, componentes del incremento, existencias, faltantes, beneficio actual y siguiente, coste incremental, yacimientos recomendados y estado de exposición. **Consultar es gratis**; no se carga nada al abrir ni comparar.

Ejemplos conceptuales (existencias ilustrativas, no medidas):

### Pequeña
```
┌──────────────────────────────────────────────┐
│ [Ilustración]  Reconstrucción de Compsognathus ★★☆☆☆  Nivel II     │
│ Pequeña · Pequeño · rareza Poco común
│ Siguiente: Nivel III · «Reconstrucción detallada»
│ Requiere (incremento): Hueso corto ×6, Hueso hueco ×2, Vértebra fósil ×2
│ En inventario: Hueso corto ×5, Hueso hueco ×2, Vértebra fósil ×1
│ Faltan: Hueso corto ×1, Vértebra fósil ×1
│ Beneficio actual: +0.027 %  →  siguiente: +0.054 %
│ Yacimientos: alpine_basin
│ Exposición: ● expuesta               [Mejorar]
└──────────────────────────────────────────────┘
```

### Mediana
```
┌──────────────────────────────────────────────┐
│ [Ilustración]  Reconstrucción de Archaeopteryx ★★☆☆☆  Nivel II     │
│ Mediana · Pequeño · rareza Poco común
│ Siguiente: Nivel III · «Reconstrucción detallada»
│ Requiere (incremento): Hueso corto ×4, Hueso hueco ×2, Impresión de pluma fósil ×1
│ En inventario: Hueso corto ×3, Hueso hueco ×2, Impresión de pluma fósil ×0
│ Faltan: Hueso corto ×1, Impresión de pluma fósil ×1
│ Beneficio actual: +0.034 %  →  siguiente: +0.068 %
│ Yacimientos: alpine_basin, moa_deposits
│ Exposición: ● expuesta               [Mejorar]
└──────────────────────────────────────────────┘
```

### Excepcional
```
┌──────────────────────────────────────────────┐
│ [Ilustración]  Reconstrucción de Espinosaurio ★★☆☆☆  Nivel II     │
│ Excepcional · Grande · rareza Muy rara
│ Siguiente: Nivel III · «Reconstrucción detallada»
│ Requiere (incremento): Hueso largo ×9, Hueso corto ×11, Espina de vela fósil ×1, Vértebra fósil ×6
│ En inventario: Hueso largo ×8, Hueso corto ×11, Espina de vela fósil ×0, Vértebra fósil ×6
│ Faltan: Hueso largo ×1, Espina de vela fósil ×1
│ Beneficio actual: +0.051 %  →  siguiente: +0.102 %
│ Yacimientos: namib_rocks
│ Exposición: ● expuesta               [Mejorar]
└──────────────────────────────────────────────┘
```

## Reglas

1. Los faltantes se muestran como «necesita N más» con el yacimiento sugerido, nunca con una compra.
2. Botón **Mejorar** inactivo mientras falte material; no hay confirmaciones con moneda.
3. Panel de colección: rejilla de 30 con numeral romano; filtro por dificultad y por falta de material.
4. Reducción de movimiento: sin animación obligatoria.
