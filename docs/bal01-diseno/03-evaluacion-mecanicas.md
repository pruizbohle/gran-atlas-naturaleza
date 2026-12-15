# 03 · Evaluación individual de mecánicas

Cada sistema responde las siete preguntas: (1) motivación, (2) decisiones, (3) recompensa, (4) interacción con otros módulos, (5) pérdida de relevancia, (6) riesgo de repetición, (7) indicadores. Etiquetas: **[C]** código · **[H]** hipótesis · **[S]** simulación · **[P]** propietario. Los indicadores remiten a los códigos `I-xx` de [08-indicadores](08-indicadores.md).

Salvo cuando se cita código, todos los juicios son **[H]**.

## 1. Campo

1. **Motivación**: descubrir especies y obtener materiales; es el gesto más inmediato.
2. **Decisiones**: región, estación, método y momento. Bajas una vez automatizado.
3. **Recompensa**: especies, materiales, conocimiento. Probabilidad manual base 50 % [C] `app.js:2100`.
4. **Interacciones**: alimenta Cuaderno, Atlas, Taller, Comercio y Museo.
5. **Pérdida de relevancia**: sí, cuando la automatización cubre el rastreo (Método IV: búsqueda cada 0,5 s [C]) y las especies fáciles están completadas.
6. **Repetición**: alta si no cambian las condiciones ambientales.
7. **Indicadores**: I-01, I-03, I-12, I-14.

## 2. Cuaderno

1. Motivación: orden, seguimiento de etapas de conocimiento.
2. Decisiones: pocas; es principalmente consulta y seguimiento.
3. Recompensa: conocimiento por etapas y satisfacción de completar fichas.
4. Interacciones: alimenta Investigación y monografías.
5. Pérdida de relevancia: baja; es la memoria del juego.
6. Repetición: baja.
7. Indicadores: I-09, I-12.

## 3. Atlas

1. Motivación: exploración geográfica; sentido de dominio del mundo.
2. Decisiones: qué región abrir y cuándo (prestigio, cartografía, mapas) [C] `app.js:3339+`.
3. Recompensa: acceso a nuevas especies y yacimientos.
4. Interacciones: determina Campo, Expediciones, Paleontología y Comercio.
5. Pérdida de relevancia: no, siempre que las regiones nuevas sigan aportando algo distinto.
6. Repetición: media; muchas regiones comparten estructura.
7. Indicadores: I-03, I-08, I-13.

## 4. Investigación

1. Motivación: desbloquear capacidades y reducir fricción.
2. Decisiones: 57 nodos en 5 ramas con 6 raíces [C]. Las elecciones del inicio son reales (qué raíz primero); las del final son lineales.
3. Recompensa: capacidades nuevas o mejoras porcentuales.
4. Interacciones: abre Expediciones, Comercio, Museo, Paleontología.
5. Pérdida de relevancia: los nodos de automatización y precisión (Método I–IV, Prismáticos, Capacitación) quedan obsoletos al completarse; los nodos tardíos (4.500–6.800 £) son muros de costes más que decisiones [C] costes.
6. Repetición: baja.
7. Indicadores: I-02, I-04, I-07, I-10. Ver §Investigación en [09](09-observaciones-especificas.md).

## 5. Campamento

1. Motivación: construir un centro de operaciones y ver crecer instalaciones.
2. Decisiones: cuál de cinco instalaciones subir y en qué orden. Los niveles 4–5 están ligados a rangos (L4: rango 5; L5: rango 9) [C], lo que limita el orden.
3. Recompensa: ranuras adicionales, modalidades especiales (ampliada, profunda, especial).
4. Interacciones: multiplica Expediciones, Comercio, Taller, Excavaciones, Prospecciones.
5. Pérdida de relevancia: baja; es la capa de crecimiento principal.
6. Repetición: baja.
7. Estado del balance: varios efectos están marcados «provisional» o «preparado» [C] `mec02-camp.js`. Indicadores I-02, I-06, I-15.

## 6. Sociedad

1. Motivación: títulos, estatus, logros institucionales.
2. Decisiones: qué requisitos atacar primero; qué subvención solicitar.
3. Recompensa: libras, conocimiento y desbloqueos [C] tabla de rangos.
4. Interacciones: gobierna casi todos los otros sistemas por prestigio y rango.
5. Pérdida de relevancia: los rangos 13 a 20 abren pocas capacidades (solo el 14) [C]; el rango 20 es el final institucional sin exigir completismo [C].
6. Repetición: media; el prestigio es un contador.
7. Indicadores: I-02, I-03, I-20.

## 7. Museo

1. Motivación: exhibir, coleccionar, generar ingreso pasivo (atractivo con tope).
2. Decisiones: qué exhibir, qué reconstruir.
3. Recompensa: ingreso y prestigio.
4. Interacciones: recibe de Excavaciones, Taller, Coleccionables, Comercio.
5. Pérdida de relevancia: si el ingreso pasivo se vuelve irrelevante frente al resto de fuentes **[S]**.
6. Repetición: baja mientras haya piezas nuevas que montar.
7. Indicadores: I-09, I-11, I-17.

## 8. Comercio

1. Motivación: obtener lo que falta y convertir excedentes.
2. Decisiones: rutas, mercado, trueques, contratos.
3. Recompensa: libras y piezas.
4. Interacciones: conecta Campamento (Caravana), Coleccionables y Taller.
5. Pérdida de relevancia: **[S]** si las libras se vuelven abundantes; el valor pasa a ser el acceso a piezas.
6. Repetición: media.
7. Indicadores: I-10, I-11, I-14.

## 9. Expediciones

1. Motivación: novedad por destino y recompensas mayores.
2. Decisiones: destino, modalidad (ampliada en Puerto científico), cuándo salir.
3. Recompensa: libras, notas, especies, coleccionables. Rentabilidad neta en libras casi plana entre MEC-04 (29–33 £/min) [C] aritmética.
4. Interacciones: dependen de Atlas e Investigación.
5. Pérdida de relevancia: **[H]** los destinos intermedios quedan obsoletos si los lejanos pagan igual o más por minuto.
6. Repetición: media-alta; mismo gesto con distinto destino.
7. Indicadores: I-03, I-06, I-10, I-14.

## 10. Taller

1. Motivación: transformar materiales en ventajas.
2. Decisiones: qué fabricar, cuándo, en qué lotes (×1, ×5, ×10; estudios hasta ×25) [C].
3. Recompensa: componentes, equipamiento, montajes, mejoras.
4. Interacciones: nodo central de materiales; cruza con Paleontología, Equipamiento y Coleccionables.
5. Pérdida de relevancia: si sus recetas no mantienen necesidades nuevas **[S]**.
6. Repetición: el lote ×10 reduce fricción pero también reduce decisiones.
7. Indicadores: I-10, I-11, I-14.

## 11. Coleccionables

1. Motivación: completismo, rareza, exhibición. 431 piezas en 32 colecciones [C].
2. Decisiones: qué perseguir, qué intercambiar (Caravana por nivel: comunes → especializados) [C].
3. Recompensa: hitos de colección y prestigio.
4. Interacciones: Comercio, Museo, Expediciones.
5. Pérdida de relevancia: si los duplicados no tienen destino útil **[S]**.
6. Repetición: media; depende de tablas de aparición.
7. Indicadores: I-07, I-11, I-17.

## 12. Paleontología

1. Motivación: reconstruir 30 montajes; fuerte atractivo visual.
2. Decisiones: **débiles hoy**. Las Islas Británicas bastan para todo [C], aunque pueden tardar miles de excavaciones [C].
3. Recompensa: montaje único con prestigio.
4. Interacciones: depende de Atlas (yacimientos), Taller (componentes), Museo (exhibición).
5. Pérdida de relevancia: no, pero se convierte en repetición.
6. Repetición: **alta**, con 2.497 excavaciones simuladas en PALEO-01 [C] `docs/ux02/pendientes-bal-01.md`.
7. Indicadores: I-10, I-14, I-18. Ver [09](09-observaciones-especificas.md).

## 13. Legendarios

1. Motivación: asombro y rareza; 30 ejemplares [C] `app.js:1828`.
2. Decisiones: dónde y cuándo buscar; preparación.
3. Recompensa: ejemplar único con arte propio.
4. Interacciones: Campo, Atlas, Equipamiento potencialmente.
5. Pérdida de relevancia: no, si el descubrimiento mantiene misterio.
6. Repetición: alta si solo depende de la probabilidad por tirada.
7. Indicadores: I-03, I-16, I-17.

## 14. Relictos

1. Motivación: hallazgos extraordinarios que se «construyen» con indicios.
2. Decisiones: prospectar, acumular indicios, elegir lugar. Probabilidades por indicios 0,02 %, 0,05 %, 0,12 %, 0,3 % [C] `app.js:3827`.
3. Recompensa: relicto (20) y su ficha.
4. Interacciones: Prospecciones, Investigación (Archivos, Rastreo), Museo.
5. Pérdida de relevancia: no.
6. Repetición: media; el máximo de 3 indicios acota el progreso, pero no el azar final.
7. Indicadores: I-03, I-16, I-17.

## 15. Equipamiento

1. Motivación: personalización y mejora.
2. Decisiones: **por definir**. Chaleco, Chaqueta, Abrigo impermeable y Abrigo avanzado no tienen efectos ni recetas en el código [C] `docs/ux02/pendientes-bal-01.md`.
3. Recompensa: bonificaciones.
4. Interacciones: Campo, Expediciones, Prospecciones.
5. Pérdida de relevancia: si cada prenda mejora la anterior en la misma magnitud.
6. Repetición: baja si la identidad funcional es distinta.
7. Indicadores: I-10, I-14, I-15. Ver [09](09-observaciones-especificas.md).

## 16. Artefactos

1. Motivación: piezas valiosas que generan ingreso pasivo (atractivo con tope) [C] `app.js:9896`.
2. Decisiones: qué exhibir, dónde.
3. Recompensa: ingreso pasivo hasta el tope.
4. Interacciones: Museo, Taller, Comercio.
5. Pérdida de relevancia: **[S]** si el tope se alcanza pronto.
6. Repetición: baja.
7. Indicadores: I-07, I-10.

## 17. Encargos

1. Motivación: objetivos dirigidos y recompensas claras.
2. Decisiones: cuáles aceptar; algunos se abren con rangos (cancillería, geográficos, estudio, institucionales) [C].
3. Recompensa: libras, conocimiento, prestigio.
4. Interacciones: Sociedad, Taller, Expediciones.
5. Pérdida de relevancia: si los encargos reciclan los mismos tipos **[S]**.
6. Repetición: media-alta.
7. Indicadores: I-03, I-05, I-14.

## 18. Logros

1. Motivación: metas visibles y completismo.
2. Decisiones: casi ninguna; es seguimiento.
3. Recompensa: reconocimiento.
4. Interacciones: observan todo.
5. Pérdida de relevancia: baja.
6. Repetición: baja.
7. Indicadores: I-03, I-17.

## 19. Eventos

1. Motivación: novedad, urgencia ligera.
2. Decisiones: participar o no.
3. Recompensa: piezas o ventajas puntuales.
4. Interacciones: cualquier sistema.
5. Pérdida de relevancia: baja si se rotan.
6. Repetición: media.
7. Indicadores: I-05, I-06, I-09. Riesgo de presión: los eventos no deben forzar conexión, ver [07](07-matriz-riesgos.md).

## Síntesis comparativa [H]

| Sistema | Decisiones | Riesgo de repetición | Riesgo de obsolescencia |
|---|---|---|---|
| Campo | Bajas | Alto | Alto (con automatización) |
| Investigación | Altas al inicio, bajas al final | Bajo | Alto en nodos de precisión |
| Campamento | Medias | Bajo | Bajo |
| Sociedad | Medias | Medio | Medio-alto (rangos 13–20) |
| Expediciones | Medias | Medio-alto | Medio-alto |
| Paleontología | Bajas hoy | Alto | Bajo |
| Legendarios | Medias | Alto sin mecanismo de progreso | Bajo |
| Equipamiento | Por definir | Por definir | Alto si son escalones |
