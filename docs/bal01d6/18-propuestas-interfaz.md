# 18 · Propuestas de interfaz

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Interfaz móvil compacta. Se conserva la composición de UX-01F (cuatro ranuras alrededor del naturalista) y la separación Bolsa/Equipo.

## Ficha de pieza

La ficha muestra **el efecto concreto con números**, no descripciones ambiguas:

```
┌────────────────────────────────────────┐
│ [ilustración]  Chaqueta de expedición  │
│ Torso · D2 · Poco común  [Equipar]    │
│ Efecto: −10 % del coste en libras de m│
│ Se aplica a: Reserva de Campaña extendi│
│ No afecta: Salida breve; Estudio local;│
│ Receta: Madera tallada ×3, Fragmento d│
│ Falta: (según inventario)              │
└────────────────────────────────────────┘
```

## Funciones

| Función | Diseño |
|---|---|
| Equipar / Desequipar | Un botón en la ficha; la ranura ocupada se reemplaza |
| Comparar dos objetos de la misma ranura | Ficha doble: efecto, magnitud y diferencia ante el activo (hoy solo texto) |
| Consultar beneficios | Pulsar la ranura; consultar es gratis |
| Fabricar | Desde la ficha de una pieza no poseída: receta, existencias y faltantes |
| Materiales faltantes | «Faltan N» con la fuente habitual del material |
| Efecto activo | Resumen «Bonificaciones · n/4» con una línea por efecto y su alcance |

## Conjuntos guardados

Posibilidad **futura** de comodidad: guardar dos o tres cargas para cambiar entre actividades. No se implementa ahora: ni cambio automático de equipo, ni ranuras nuevas, ni inventario premium, ni conjuntos pagados, ni equipo exclusivo superior.
