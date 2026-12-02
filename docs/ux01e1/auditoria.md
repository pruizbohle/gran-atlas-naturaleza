# UX-01E1 · Auditoría del Campamento

La referencia es `65c766b5`. El juego usa el fondo definitivo de ART-CAMP-03 con una capa por sector. El catálogo contiene seis familias de cinco etapas y dos variantes WebP con alfa por etapa. Las cinco instalaciones productivas usan su etapa de MEC-02. El Campamento central tiene cinco láminas en la biblioteca y su representación de producción es el Fogón. Tienda abre desde esa sexta zona y carece de niveles productivos. [Inventario y medidas](recursos.csv) · [Historial ART-CAMP-03](../art-camp-03/ESTADO.md) · [Niveles, cupos y operaciones MEC-02](../mec02/README.md)

La medida principal de alfa incluye todos los píxeles visibles, incluidas las sombras. La segunda lectura usa alfa ≥32 para distinguir transparencias tenues. La variante de 384 px es la fuente de las anclas históricas. El CSV conserva la caja de presentación, la huella efectiva y las coordenadas de apoyo para cada etapa. Las láminas de 768 px son variantes de la misma composición.

| Sector | Huella histórica I, III y V sobre el ancho del mapa | Referencia de perspectiva y evolución |
| --- | --- | --- |
| Astillero | 16,6 %, 19,4 %, 27,4 % | Muelle asimétrico. El extremo de acceso por la derecha toca la ribera. Mástiles, cobertizo y grúa vuelven distinguibles las etapas. |
| Caravana | 6,7 %, 12,0 %, 18,5 % | Ruedas, carga y toldos consolidan escala. La estación y casa mercantil cambian la silueta. |
| Taller | 4,2 %, 9,6 %, 19,4 % | Umbral de la mesa y luego del edificio. El torno, techo y cuerpo del laboratorio marcan la evolución. |
| Excavaciones | 6,1 %, 13,8 %, 34,2 % | Fosa ancha, soportes y equipamiento. La ampliación final ya ocupa un claro importante. |
| Prospecciones | 3,7 %, 3,8 %, 19,0 % | Mesas, postes e instrumentos antes de la estructura cerrada. III se distingue por equipamiento aunque su huella histórica es menor que II. |
| Campamento central | 4,7 %, 12,5 %, 22,1 % | Biblioteca de fogón, refugio, base y sede. Fogón es la representación vigente de Tienda en el terreno. |

El escalado anterior se calcula sobre una escena de referencia de 900 px con 14,5 px por metro y una corrección de profundidad por fila. Aplicada a un teléfono, una mesa de Taller I tenía unos 16 px de huella a 390 px de pantalla. Una placa con alfa amplio resta superficie a una ficha rígida que usa `contain`. El botón del mapa se pinta aparte de la capa y no comparte su geometría, de modo que tocar la construcción puede no abrir la instalación. El fondo vertical fijo prolonga la vista de Campamento en las pantallas más cortas.

La comparación debe conservar los límites de cada claro y la entrada del muelle. Las cajas por sector y por etapa permiten aumentar primero las piezas pequeñas y limitar las etapas IV–V. Las fachadas de cada nivel conservan los píxeles, proporciones y puntos de apoyo de sus recursos. La galería del cierre mostrará las 25 etapas sobre el terreno y las láminas aisladas.

### Composición aplicada

Se conservaron los claros y el terreno de ART-CAMP-03. El encuadre vertical del mismo fondo se apoya en el 72 % de su altura. Las anclas se proyectan desde el fondo de proporción 2:3 a la altura efectiva de la escena. El apoyo del par inferior se elevó 2,5 puntos porcentuales para reservar espacio de lectura bajo su silueta. Las láminas se posicionan desde su rectángulo alfa, sin recortar el archivo. Astillero conserva el punto de acceso de cada muelle. La anchura objetivo varía por etapa y un límite vertical reduce las piezas altas en pantallas cortas. Las fichas muestran la misma etapa junto a su encabezado.
