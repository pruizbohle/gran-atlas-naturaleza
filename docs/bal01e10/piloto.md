# Piloto de estabilidad

Configuración congelada en b4299506 antes de medir. El diseño D.8 se leyó por archivo desde 21063883. Las decisiones del encargo y E.9 sustituyen los valores D.7 preliminares.

Primera tanda parcial. Los cortes JSON son observaciones del motor en memoria. Cada archivo .gz conserva la partida sintética completa, reloj, semilla en curso, libro de órdenes, sesión, calendario, exposición de compras, marcas y tramo de acciones desde el corte anterior. La marca checkpointOnly identifica cortes de menos de 30 días en la primera tanda. No se cuentan como recorridos a 30 días. El manifiesto registra segundos de pared acumulados por invocación bajo carga compartida.

El control utiliza el motor histórico, con instrumentación de saldos y caché de cálculos constantes. La candidata incorpora E.4–E.9. El controlador adapta ECO-P2, drena los segmentos sin mover el reloj y consulta el simulador con las ventanas de D.8. Los días objetivo no intervienen en decisiones. Las variantes con y sin paleontología comparten exactamente las mismas acciones hasta Norteamérica. Se bifurcan desde el último corte anterior a esa visita. Una observación compartida no aumenta la muestra.

La repetición casual 29 desde cero coincide byte a byte al día 7. La continuación al día 14 reproduce el estado, inventario, registros de pago, RNG, calendario y saldos de la ejecución ininterrumpida. En la primera prueba se reasignó la referencia del acumulador al restaurar. La conciliación detectó la diferencia. Restaurar las entradas sobre el acumulador existente resolvió el error sin alterar el saldo del juego.

Reproducción desde la raíz con Node 24 y Python 3, en un directorio nuevo. Los argumentos de lote son variante (0 control, 1 candidata, 2 sin progresión fósil), perfil, semilla y último día. El lote busca el último corte compatible. La copia de resultados publicada se puede utilizar como punto de partida.

```sh
python3 scripts/e10-batch.py ../work/prueba 1/casual/29/30
python3 scripts/e10-pack.py ../work/prueba
```

El empaquetador regenera las tablas en docs/bal01e10. Para reproducir un subconjunto utilizar una copia de trabajo aislada.

## Bloque casual y regular

Tres candidatas de cada perfil alcanzaron 30 días. En orden 29, 31 y 41, las primeras visitas regulares fueron 6, 8 y 9 a Asia y 28, 26 y 26 a África. Las tres casuales visitaron Asia los días 29, 28 y 28. Son resultados descriptivos. Las tres intensivas ya tienen un primer corte a siete días. Los bloques más lentos siguen su propio calendario de cierre.

El escenario sin paleontología puede partir del mismo archivo de control candidato mientras no haya visita a Norteamérica. En el controlador la primera divergencia posible es lanzar una actividad en esa etapa. La comparación conserva las compras ordinarias y los hallazgos incidentales. El tratamiento activo usa las cotizaciones AT26, da prioridad al nivel menor y ofrece sala, réplica o publicación si sobran materiales. Los dos recorridos permiten cambios de torso y exhibición de piezas al alcanzar Norteamérica. La concentración de estas decisiones en el tramo avanzado limita la inferencia sobre uso temprano del Museo.

## Piloto completo y primera ampliación

Se completaron los nueve escenarios candidatos a 30 días y tres controles a 30 días, uno por perfil con semilla 29. La variante sin desarrollo no tiene decisiones distintas hasta Norteamérica, ausente al día 30 en las nueve candidatas. Para evitar nueve ejecuciones idénticas se conserva una sola copia por prefijo. La primera ampliación cubre las siete semillas de continuidad a siete días en cada perfil. Los controles se limitan por coste y se usan solo en su par.

En las intensivas 29, 31 y 41, Asia llegó en los días 3, 4 y 6. África en 25, 22 y sin visita al día 30 respectivamente. Con 5.032, 456 y 2.684 K restantes conviene estudiar gasto y restricciones por compra. Un saldo pequeño por sí solo no implica bloqueo.

En la regular 29 el ingreso del Museo pasó de £1.085.411,30 a £18.122,80 en 30 días. El control reconoce el ingreso nativo por segundo y la candidata lo hace por minuto. Las actuaciones y las fechas de exposición varían, así que la comparación no estima un efecto causal aislado.

La Caravana opera desde Europa. La primera medición de capacidad empezaba en Asia y podía producir más del 100 %. La tabla ocupacion.csv corrige el denominador con el nivel comprado y los días desde la salida de las islas, contando desde medianoche del día de acceso o ampliación hasta el último cierre. Esta aproximación diaria puede subestimar la ocupación. Las demás instalaciones utilizan intervalos de sesión. Los registros crudos retienen los contadores originales. Para el control usar el desglose moneyLedger del guardado y no sumar otra vez la entrada automática.
