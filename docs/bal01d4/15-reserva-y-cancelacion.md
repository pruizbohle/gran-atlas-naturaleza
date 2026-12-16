# 15 · Reserva y cancelación

> BAL-01D.4 / E.6-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores son propuestas.

Etiquetas: **[C]** confirmado en el código o en las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Reserva anticipada frente a pago al comenzar

| Criterio | Reserva anticipada | Pago al comenzar |
|---|---|---|
| Coherencia | La cola solo contiene actividades pagables | La cola puede contener actividades que luego no se pueden pagar |
| Doble cobro | No (la reserva se convierte en coste comprometido) | No, pero hay riesgo de fallo al arrancar sin presencia |
| Financiación con recompensas futuras | Imposible | Posible si la liquidación anterior da libras: ambiguo |
| Capital bloqueado | Sí, hasta el inicio | No |
| Simplicidad con ausencia | Alta: arranque garantizado | Baja: puede quedar un hueco ocioso |

**Decisión D4-11: reserva anticipada**, porque garantiza arranque en ausencia y evita financiar actividades con recompensas que aún no existen. El coste es capital bloqueado temporalmente, mitigado porque la cola es corta (≤3).

## Reglas

1. Al programar se descuentan libras, conocimiento y materiales del inventario a una reserva (`reservationId`).
2. Al iniciar, la reserva pasa a coste comprometido **sin nuevo cargo**.
3. Si no hay recursos suficientes, se rechaza; **nunca** se usa un abono futuro (AT-09).
4. Las reservas no cuentan como inventario para fabricar, vender, comerciar ni exhibir.

## Cancelación

| Fase | Reembolso | Notas |
|---|---|---|
| Programada | 100 % de libras, conocimiento y materiales | Reordena la cola |
| En ejecución | Libras y conocimiento: proporcional al tiempo restante. Materiales: ⌊n × restante⌋. Recompensas: ninguna | Requiere confirmación; no hay tarifa fija |
| Liquidada / Cancelada | No procede | — |

Sin penalizaciones arbitrarias [P]: el reembolso proporcional elimina el incentivo de lanzar y cancelar (no hay recompensa), y el redondeo hacia abajo de materiales evita fabricar unidades fraccionarias. El abandono de contratos (MEC-08) ya es sin penalización [C].

Casos: cancelar la primera de la cola libera la reserva y mueve las demás; cancelar la actividad en curso libera el hueco y **arranca la siguiente** en ese instante; una Caravana con manifiesto devuelve sus materiales con la misma regla.
