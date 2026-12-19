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
