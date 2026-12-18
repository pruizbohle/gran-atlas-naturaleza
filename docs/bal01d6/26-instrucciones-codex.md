# 26 · Instrucciones para Codex E.8

> BAL-01D.6 / E.8-DISEÑO · Solo documentación. No modifica el motor, `www`, la rama de Codex ni ninguna partida. Todo valor nuevo es una propuesta.

Etiquetas: **[C]** confirmado en el código · **[A]** aritmética · **[E]** evidencia de Codex (E.5B/E.6) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


## Orden recomendado

1. Leer `22-configuracion-d6.json` y `23-csv/`. Verificar que el volcado `datos-motor/objetos.json` coincide con el motor de la rama de Codex.
2. Implementar **por separado**: recetas y desbloqueos, efectos EF-01 a EF-07, instantáneas, topes. Cada efecto es desactivable.
3. Conciliar con E.6 (modalidades, recompensas, aceptacion.csv AT-44) y con la documentación de E.7 que esté disponible. **No asumir que las propuestas paleontológicas están aprobadas**; ver alternativas del doc 12.
4. No tocar objetos clave, relictos ni legendarios.

## Escenarios a comparar [S]

| Id | Escenario | Contenido |
|---|---|---|
| S1 | Equipo histórico | Solo los 12 equipables reales y sus efectos tal cual; Torso vacío; sin n_equip_1…4. |
| S2 | Equipo corregido | S1 + correcciones documentales (alcance real de gorro y morral) + equivalencia de textos; sin prendas. |
| S3 | Cuatro prendas nuevas | S2 + las cuatro prendas con un solo Torso equipado según actividad. |
| S4 | Especialización completa | S3 con la mejor carga por actividad (cambiando de equipo entre actividades). |
| S5 | Configuración equilibrada | S3 con topes comunes (doc 7) y el ajuste que indique S4. |

## Qué medir

- Adquisición por etapa
- Utilización real (tiempo equipado)
- Preferencia por objetos
- Objetos dominantes
- Materiales consumidos
- Ahorro de tiempo
- Ahorro de recursos
- Producción pasiva
- Rendimiento de expediciones
- Rendimiento paleontológico
- Efecto económico
- Impacto en la progresión territorial

## Hipótesis [H]

- Las cuatro prendas se fabrican por jugadores de cada perfil en su etapa, sin retrasar la progresión territorial.
- La Chaqueta ahorra ≈ 10 % del gasto de modalidades prolongadas (£50 a £200 por operación).
- El Abrigo ahorra ≈ 10 % del tiempo de excavación; el efecto en huellas y garras es pequeño.
- Ninguna carga domina todas las actividades (el Torso es único).
- No hay bloqueo por falta de ingredientes: 85–149 tiradas limitantes.

No se ejecutaron simulaciones integrales; corresponden a Codex.
