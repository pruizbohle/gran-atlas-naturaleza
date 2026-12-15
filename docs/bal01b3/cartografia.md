# Cartografía y navegación

La prueba reabre el guardado ordinario producido por el ensayo de Cuaderno. Con semilla de expediciones 31, compra Capacitación I, Astillero y Cartografía naval I–II, lanza y deja liquidar cada viaje con el reloj del motor, fabrica y compra los nodos continentales. Puede reproducirse con `node scripts/bal01b3-notebook.cjs /tmp/corresponsal.json` seguido de `node scripts/bal01b3-voyages.cjs /tmp/corresponsal.json`.

| Paso | Resultado del motor |
| --- | --- |
| Islas Británicas → Europa | Viaje verificado en la prueba de Cuaderno |
| Europa → acreditación de Asia | 174 viajes Norte, primer fragmento en 20; fabricación del mapa y compra de `asia_1` |
| Asia → acreditación de África | 314 viajes Cárpatos, primer fragmento africano en 2; 17 partes adicionales de Asia; fabricación del mapa y de Brújula de latón, compra de `africa_1` |
| África → Nuevo Mundo | Cuadrante fabricado con el botín acumulado y `nuevo_mundo_1` comprado |
| Nuevo Mundo → Norteamérica | Atlántico seguía bloqueado por 116 de prestigio; no se ejecutó la travesía |

El Atlántico acredita una parte de Norteamérica como muestra garantizada y admite además la tirada ordinaria. Se requieren ocho partes para el mapa y la investigación de Norteamérica. La región inicial exige 125 de prestigio. Asia pide al menos 10 y África 53 para entrar físicamente a su primera región. El ensayo conservó prestigio 5 y por tanto compró las acreditaciones permaneciendo en Europa. La ficha del viaje muestra el requisito 116 como condición pendiente. `canBuy` exige acreditaciones de fabricación del continente además de los campos del nodo. [Traza y condiciones de Atlántico](cartografia-prueba.json)

## Distribuciones

El modelo resuelve para cada fragmento el número de viajes hasta completar el mapa con una ruta elegible repetida. Usa una tirada ordinaria o dos en ampliada, más la muestra garantizada si coincide. Registra tiempo de ranura y lanzamiento. Las modalidades especializadas añaden su propia capa de coleccionables, mientras que la tirada ordinaria de mapa sigue siendo una cuando no declaran tiradas históricas adicionales. La modalidad ampliada requiere Astillero V y el coste de oportunidad queda fuera del modelo.

Para las diez partes de Asia con modo normal y equipo base, Costa da una mediana de 926 viajes y p95 de 1.500. Norte da 142 y 227. Alpes da 171 y 274. Los viajes Norte medidos dieron saldo neto de +£10.440 antes de otras operaciones, de modo que el número de salidas, los requisitos y la capacidad de ranura condicionan el ritmo aun cuando el balance final de libras sea positivo.

Los percentiles suponen repetición de ruta con probabilidad constante, sin intervalos entre salidas, sin Casco aligerado y sin adquisición previa de fragmentos. El campo de horas activas usa 18 segundos por lanzamiento; no incluye navegación, consultas ni esperas. El modelo incluye el excedente en la última salida. Los hallazgos adelantados se conservan en la traza, y las tiradas del 50 % de mapas posteriores están documentadas en GEO. [CSV de las distribuciones](mapas-distribuciones.csv) · [Fuentes originales](../bal01geo/mapSources.csv)

Un segundo ensayo dirigido alcanzó el umbral de 10 puntos de prestigio mediante diez publicaciones ordinarias. Con el nuevo guardado, la misma política de expediciones produjo el mapa de Asia en 167 viajes Norte. La prueba compró Cartografía de Asia, desbloqueó **HX-03-13** y entró físicamente en esa región. Después obtuvo el mapa y la acreditación de África. El paso geográfico hacia África siguió bloqueado por prestigio, y el Atlántico permaneció fuera de alcance. [Cuaderno hasta 10 de prestigio](cuaderno-prestigio10.json) · [Traza de entrada a Asia](entrada-asia.json)

Si solo se repite Cárpatos para reunir las diez partes de Asia con botín base, el modelo espera unas 8,57 partes de África durante esa misma tarea. En Balcanes espera 24. Son esperanzas para estrategias concretas, con sus requisitos de ruta satisfechos. Cada tirada ordinaria entrega a lo sumo una pieza, de modo que una ruta cuya tabla favorece África puede seguir dando pocas partes del mapa que se intentaba completar.
