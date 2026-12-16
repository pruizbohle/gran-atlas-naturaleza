# 25 · Pruebas de aceptación

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.

| Id | Área | Dado | Cuando | Entonces |
|---|---|---|---|---|
| AT-01 | Nivel I | Reconstrucción histórica no completada | Fabricar con la receta vigente | Coste idéntico al histórico; nivel I |
| AT-02 | Nivel I | Partida con collections[id]=true | Cargar tras la migración | levels[id]=1; no se cobra nada |
| AT-03 | Mejora | Nivel I y materiales acumulados del nivel II | Mejorar I→II | Se consume solo el incremento |
| AT-04 | Mejora | Faltan componentes | Mejorar | Rechazado sin cargo; la ficha lista faltantes |
| AT-05 | Monotonía | Cualquier reconstrucción | Comparar niveles | Cada componente es ≥ al del nivel anterior |
| AT-06 | Sin retroceso | Nivel III | Cambiar curva de configuración | Los materiales ya aportados no se reducen |
| AT-07 | Nivel máximo | Nivel V | Intentar mejorar | Rechazado: no existe nivel VI |
| AT-08 | Consulta gratuita | Ficha abierta | Consultar | Sin cargo ni cambio de estado |
| AT-09 | Exposición | Mejora de una reconstrucción expuesta | Mejorar | Sigue expuesta |
| AT-10 | Beneficio | Nivel II→III | Calcular ingreso | Aumenta exactamente el delta de puntos ponderados |
| AT-11 | Tope | Todas en V | Calcular bono paleontológico | No supera +10 % |
| AT-12 | Series | Todas las de una serie en III | Evaluar | +0,2 % una sola vez |
| AT-13 | Prestigio | Primera reconstrucción | Obtener nivel I | +1 prestigio una vez; no se repite al migrar |
| AT-14 | Prestigio | Hito ya pagado | Recargar | Sin pago duplicado |
| AT-15 | Prestigio | Fuente | Revisar | Ninguna ruta de continente exige estos hitos |
| AT-16 | Excavación | Normal | Excavar | Probabilidades idénticas a las del motor |
| AT-17 | Orientación | Cata de dentición | Excavar | Menos fragmentos, más dientes; coste ×1,3 |
| AT-18 | Orientación | Prospección craneal | Excavar 100 veces | Cráneo no garantizado en ninguna tirada |
| AT-19 | Orientación | Sin la investigación | Elegir orientación | Rechazada |
| AT-20 | Excavaciones | Antes de Norteamérica | Intentar excavar | No disponible; los hallazgos tempranos siguen por expediciones y búsqueda |
| AT-21 | Hallazgo temprano | Cráneo antes de Norteamérica | Entrega con uniforme bajo | Se acredita; sin filtro nuevo |
| AT-22 | Hallazgo particular | Yacimiento con componente asociado | Excavar | 1,5 % por excavación normal; nunca garantizado |
| AT-23 | Compatibilidad | Equipo actual | Excavar | Sin cambio (ningún equipo afecta excavaciones [C]) |
| AT-24 | Persistencia | Mejorar y recargar | Cargar | Mismo nivel y existencias |
| AT-25 | Persistencia | Exportar/importar | Importar | Niveles y hitos conservados |
| AT-26 | Coherencia | Especie sin dientes | Niveles II–V | Ningún nivel añade dientes ni cuernos que no correspondan |
| AT-27 | Interfaz | Ficha | Abrir | Muestra nivel actual y siguiente, faltantes, beneficio actual y siguiente |
| AT-28 | Cosmética | Cualquier compra futura | Revisar | Ningún nivel ni yacimiento se vende |
| AT-29 | Bloqueos | Jugador sin cráneos | Nivel I–IV | Alcanzable sin cráneo salvo las 6 reconstrucciones históricas que lo exigen |
| AT-30 | Regresión | Sin usar niveles | Jugar | Idéntico al motor actual |
