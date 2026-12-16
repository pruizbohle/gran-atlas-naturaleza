# 07 · Matriz de probabilidades propuestas

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


**No se alteran probabilidades efectivas**: esta matriz es una propuesta que Codex simula antes de cualquier integración.

## Regla de neutralidad [A]

Para cada yacimiento: fragmentos y cráneo **no cambian**. Dientes, huellas y garras se multiplican por un perfil y luego se reescalan para conservar la suma de sus valores de escasez (cada tasa dividida por la tasa media de los diez yacimientos). Un yacimiento no se vuelve más generoso en total; solo cambia **qué** entrega.

| Yacimiento | Diente | Huella | Garra | Cráneo (sin cambio) | Hallazgo particular |
|---|---|---|---|---|---|
| Estratos de las Islas Británicas | 0.12 → 0.1277 | 0.24 → 0.2128 | 0.03 → 0.0346 | 0.004 | 1.5 % · Aleta ósea fósil |
| Cuenca sedimentaria alpina | 0.2 → 0.1517 | 0.32 → 0.4552 | 0.075 → 0.0569 | 0.009 | 1.5 % · Impresión de pluma fósil |
| Estratos del desierto del Namib | 0.3 → 0.3635 | 0.43 → 0.2805 | 0.13 → 0.1454 | 0.025 | 1.5 % · Espina de vela fósil |
| Sedimentos de Columbia Británica | 0.32 → 0.4178 | 0.5 → 0.4018 | 0.16 → 0.1446 | 0.035 | 1.5 % · Cuerno fósil |
| Estratos de Anatolia | 0.25 → 0.2181 | 0.35 → 0.4749 | 0.1 → 0.0775 | 0.02 | 1.5 % · Hueso hueco |
| Estratos andinos | 0.25 → 0.2414 | 0.4 → 0.2704 | 0.12 → 0.1622 | 0.02 | 1.5 % · Cuerno fósil |
| Estratos del desierto australiano | 0.28 → 0.3355 | 0.42 → 0.3355 | 0.12 → 0.1198 | 0.025 | 1.5 % · Aleta ósea fósil |
| Colinas de Siwalik | 0.26 → 0.198 | 0.36 → 0.3427 | 0.1 → 0.1333 | 0.02 | 1.5 % · Garra fósil (pieza suelta) |
| Barrancas de Punta Alta | 0.25 → 0.3261 | 0.38 → 0.3432 | 0.12 → 0.0963 | 0.02 | 1.5 % · Costilla fósil |
| Depósitos de moa de Nueva Zelanda | 0.18 → 0.0993 | 0.3 → 0.3312 | 0.14 → 0.1674 | 0.02 | 1.5 % · Hueso hueco |

Hallazgo particular [H]: una tirada del 1.5 % por excavación normal entrega un componente ya fabricado de los existentes (aleta, impresión de pluma, hueso hueco, vela, cuerno, costilla, garra). Valor esperado ≈ 0.04 fragmentos-equivalentes por excavación frente a 5,45 de rendimiento: **no altera el ritmo**; solo añade emoción.

## Hallazgos tempranos (referencia E.5B) [E]

Siete partidas regulares, día 45, antes de la primera visita a Norteamérica:

| Material | Total | Por partida |
|---|---|---|
| Fragmentos | 473 | 67.6 |
| Dientes | 111 | 15.9 |
| Huellas | 8 | 1.1 |
| Ámbares | 3 | 0.43 |
| Garras | 2 | 0.29 |
| Cráneos | 0 | 0 |

- **No se concluye que la probabilidad de cráneo previa sea cero**: con 7,376,164 encuentros automáticos, 13,415 manuales y 3,152 viajes, E.5B estima ≈3.58 cráneos esperados y comprueba mediante una prueba dirigida que un cráneo se acredita antes de viajar. Cero observados es poco probable pero posible (≈2.8 % bajo independencia con ese esperado [A]).
- **¿Anticipan la paleontología sin completar demasiados montajes?** Con la existencia media por partida (68 fragmentos y 16 dientes) alcanza para **3 reconstrucciones pequeñas de nivel I** al desbloquear Excavaciones: compsognathus, velociraptor, pterodactylus [A]. El resto exige excavar. Es un comienzo suave y no un salto de contenido.
- No se aplica ningún filtro histórico adicional ni límite de inventario: se respeta el trabajo de Codex.
- La visita a Norteamérica restaura las tasas completas (E.5B).

## Los cráneos tras Norteamérica

Con la tasa media de 1,98 % por excavación, un cráneo requiere en media 50,5 excavaciones; el percentil 90 de la geometría es ≈116 excavaciones [A]. Los cráneos **no están garantizados** en ninguna modalidad (doc 17).
