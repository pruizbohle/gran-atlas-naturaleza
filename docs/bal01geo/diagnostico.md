# BAL-01-GEO · Diagnóstico trazable

Motor `f999f6940f81a8542f16db43f3864d4bf54d383e`. El extractor verifica la identidad del árbol `www` y consulta tablas y funciones mediante el arnés. Los resultados de BAL-01B se conservan.

- [Matriz inicial de desbloqueos](desbloqueos.csv). Las filas pendientes requieren pruebas específicas. Los estados del menú, los permisos de una acción y las modalidades de nivel superior son distintos.
- [Grafo de requisitos continentales](geographicGates.csv) y [predicados por investigación](research.csv). El alcance efectivo exige que también sean alcanzables las fuentes de materiales y la economía. Las dependencias explícitas por sí solas no demuestran cuántas investigaciones se pueden terminar en Europa.
- [Cartografía](mapSources.csv). La columna de probabilidad es por llamada al botín ordinario o por tirada cartográfica independiente, según el canal. Cuando distintos pesos apuntan al mismo fragmento se suman. Faltan los recuentos de tiradas por modalidad y las demás fuentes del catálogo, por lo que estas cifras no expresan la probabilidad total de una expedición.
- [Objetos clave](objects.csv) y [parámetros efectivos iniciales](effectiveInitial.csv).

## Asia, África y Cuadrante

Asia requiere 10 partes. Su botín ordinario está ponderado de modo diferente por ruta. Cárpatos y Balcanes incluyen tanto Asia como África en la misma tabla. `rollLoot` elige según equipo y tabla de ruta. No consulta qué mapa necesita la partida. Los documentos posteriores de Sudamérica, Oceanía y Polos tienen una tirada separada del 50 % en las rutas declaradas, con la investigación precedente como compuerta. Una visita de regreso a Europa no reinicia ese estado de progreso.

`oceanic_quadrant` consume tres fragmentos de latón, dos lentes pulidas, dos fragmentos cartográficos genéricos y un pergamino. `canCraft` comprueba inventario. La capa de cartografía especializa Mapamundi. La comprobación de África interviene en el uso como acreditación de `nuevo_mundo_1` mediante su requisito `africa_1`, mientras que la receta del Cuadrante carece de esa compuerta. Retrasar la fabricación requeriría comprobar rutas de aprovisionamiento y preservar posesión y acreditaciones en partidas existentes.

## Avistamientos e identificación

En `app.js`, `encounter` acredita conocimiento una vez por encuentro, a partir de 5 manual o 3 automático, con redondeo después de `knowledgeBonus`. El multiplicador suma Cuaderno, sombrero y bonificaciones de relictos. El descubrimiento acredita £15. La selección múltiple y el censo son distintos. Para cada especie automática el motor recorta el tamaño del censo al cupo restante de 100 por hora y registra el tamaño recortado. `tick` limita a ocho horas el intervalo económico y de automatización que usa `elapsed`. El intervalo declarado del ayudante baja de 5 a 0,5 segundos según el nivel.

El avistamiento alimenta los requisitos de `stageRequirements`, pero `advanceSpecies` exige acción y recursos. Las etapas superiores requieren evidencia alimentaria o dimorfismo, y después un espécimen especial. `publishMonograph` exige etapa 5 y concede un punto de prestigio y £90. El ascenso a rango 2 exige cinco de prestigio y diez especies descubiertas. Si la política deja sin usar la acción de Cuaderno, grandes volúmenes de avistamientos pueden coexistir con progreso científico escaso.
