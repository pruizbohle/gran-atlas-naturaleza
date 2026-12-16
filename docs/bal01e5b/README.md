# El Gran Atlas · BAL-01E.5B

**Recomiendo conservar las puertas continentales y S2 para la siguiente prueba. El 35 % de conocimiento automático funciona como referencia regular, pero penaliza demasiado el arranque intensivo.** Antes de fijar una tasa universal conviene probar un comienzo al 60 % con transición gradual al 35 % según el avance científico. Esa transición sigue sin ensayarse.

[Excel consolidado](consolidado.xlsx) · [Decisiones](decisiones.md) · [Parámetros](parametros.csv) · [Método y límites](metodo.md)

## Progresión regular

|Destino|Objetivo|E.5 en plazo|E.5B en plazo|Mediana E.5B|Extremos E.5B|
|---|---:|---:|---:|---:|---:|
|Asia|7–10|6/7|7/7|8|7–8|
|África|21–30|7/7|7/7|26|26–27|
|Norteamérica|40–60|7/7|7/7|55|54–58|

Se completaron las cuatro referencias interrumpidas al día 30. Los siete controles y sus siete pares integrales alcanzaron el día 60. La primera excavación se inició entre los días 54 y 59. No se añadieron esperas ni se rebajaron los requisitos. Las diferencias por semilla importan más que la coincidencia de medianas. La semilla 37 pasó de llegar a Asia el día 6 al día 8 y la 29 adelantó Norteamérica del día 57 al 55.

[Semillas](semillas.csv) · [Ventanas y censura](continuidad.csv) · [Diferencias por par](comparación.csv) · [Trayectorias](trayectorias.csv)

## Economía al día 60

Medianas de siete partidas regulares por configuración. Las columnas se agregan por separado.

|Indicador|FINAL E.5 ampliado|Integral E.5B|
|---|---:|---:|
|Conocimiento bruto|8.491.485|2.074.352|
|Conocimiento automático acreditado|8.319.334|1.915.633|
|Conocimiento gastado|1.800.520|1.783.165|
|Conocimiento disponible|6.672.133|291.615|
|Libras disponibles|386.547|218.101|
|Subvenciones cobradas|427.327|258.915|
|Ingresos del Museo|39.416|39.374|
|Expediciones completadas|612|612|
|Monografías|100|99|
|Prestigio|145|141|
|Investigaciones adquiridas|35|45|
|Series poblacionales|Sin prototipo|51|

La caída del saldo de conocimiento fue del 95,6 %, mientras la generación bruta cayó cerca del 76 %. El gasto científico se mantuvo cerca del control. El saldo aún supera el coste teórico de comprar una vez todo el árbol y los niveles de instalaciones, 155.280 K. Sigue habiendo excedente. Comparar el saldo con ese coste solo da una escala, porque ya se pagaron muchas compras.

El saldo monetario bajó un 43,6 %. S2 protege £700, paga al 50 % hasta £2.000 y al 25 % el exceso. La subvención acumulada bruta mediana del propio recorrido integral era £422.349 antes de aplicar los tramos. La diferencia con E.5 también incluye cambios en los descubrimientos y las inversiones. El Museo conserva su contribución con tres vitrinas. Falta ensayar todas las ampliaciones.

[Agregados](agregados.csv) · [Libro por fuente](flujos.csv) · [Economía y subvenciones](economia.md) · [Inversiones](inversiones.csv) · [Uso](uso.csv)

## Riesgo del arranque

Con el 35 % ambas intensivas acabaron el día 7 con una sola obra y sin visitar Asia. En la 29 el Cuaderno absorbió 150.200 de 153.895 K gastados. Con el 60 %, manteniendo el resto del paquete, las mismas semillas entraron los días 4 y 6 y la mediana subió a 11 obras. Conviene contrastar el cambio gradual de tasa con una reserva de conocimiento para terminar una obra antes de abrir otra. Las dos casuales seguían sin visitar Asia al cierre del día 7. El seguimiento es insuficiente para afirmar que incumplirán su ventana.

## Ciencia y materiales

Se integraron 94 investigaciones por £82.300 y 67.780 K. Las pruebas verifican compras, 93 dependencias y recarga. Algunos efectos son sustituciones experimentales y quedan operaciones tardías sin validar. Las series acreditan utilidad posterior a la publicación con un pergamino limitado por especie. No se compró n_series_1 en los recorridos regulares porque el controlador no prioriza su requisito censo_campo_2. Su aceleración de 100 a 60 individuos se verificó en prueba dirigida. Tampoco se observó el complemento de vitrina regional en uso ordinario. Hay que revisar esas prioridades antes de interpretar la demanda.

Al día 45 se contaron 473 fragmentos y 111 dientes, sin cráneos ordinarios. Los seis tipos pueden aparecer. Se verificó la entrega de cráneo con una tirada dirigida. La incertidumbre sobre los hallazgos más raros sigue siendo alta.

[Catálogo y costes](catalogo.csv) · [Matriz de efectos](efectos.csv) · [Sustituciones](integracion.md) · [Compatibilidad](compatibilidad.json) · [Conocimiento y series](conocimiento.md) · [Fuentes](fuentes.csv) · [Especies](por-especie.csv) · [Etapas](etapas.csv) · [Fósiles](fosiles.md) · [Tasas](probabilidades.csv) · [Períodos](periodos.csv)

## Alcance de la conclusión

La única pareja a 90 días, semilla 41, compara 157 frente a 156 obras, 215 frente a 218 puntos y 10.047.186 frente a 324.160 K disponibles. En la integral llegó a Sudamérica el día 78 y completó 69 series. Quedó por debajo de los 233 puntos de Oceanía. Una sola trayectoria no valida el horizonte principal ni el completismo.

Se priorizaron las siete parejas completas, los contrastes de perfiles y las pruebas funcionales. Se aplaza ampliar hacia 30 y 180 días hasta aclarar el retraso intensivo y la baja exposición de varios nodos. El [contrato de actividades](../../scripts/e5b-contract.cjs) está disponible para la revisión de diseño sin ejecutar nuevas modalidades. Esta etapa termina aquí.
