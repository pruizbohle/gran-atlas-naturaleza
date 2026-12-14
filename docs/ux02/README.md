# UX-02, PALEO-01 e ICON-ENV-01

Rama de intervención `ux-02/revision-android` desde `a91a7379904b85425f3901be2f7870728032871d` en `ux-01g/consolidacion-movil-gm`. La referencia física sigue siendo la APK privada V5.7.1 Beta GM. Se revisaron el checkout, stashes, historial, ramas remotas, pull requests y archivos de trabajo. La rama base ya contenía ocho ilustraciones de montajes y cuatro de registros fósiles. No apareció una ampliación PALEO-01 ni un lote ICON-ENV-01 independiente.

## Evidencias de la revisión privada

- [Preview UX-02 con Game Master](https://gran-atlas-ux02.muddyroadrunner17.chatgpt.site/)
- [Galería comparativa antes/después](https://gran-atlas-ux02.muddyroadrunner17.chatgpt.site/evidencia/#comparativas)
- [Biblioteca de las 30 reconstrucciones](https://gran-atlas-ux02.muddyroadrunner17.chatgpt.site/evidencia/#catalogo)
- [Biblioteca de componentes fósiles](https://gran-atlas-ux02.muddyroadrunner17.chatgpt.site/evidencia/#componentes)
- [Biblioteca de los ocho iconos ambientales](https://gran-atlas-ux02.muddyroadrunner17.chatgpt.site/evidencia/#iconos)
- [Árbol de investigaciones a 390 × 844](https://gran-atlas-ux02.muddyroadrunner17.chatgpt.site/evidencia/after/research-390x844.webp) y [grafo de dependencias](https://gran-atlas-ux02.muddyroadrunner17.chatgpt.site/evidencia/grafo-investigacion.json)

La revisión de partida corresponde a `a7018716`. Las cinco imágenes de componentes en esta revisión son referencias reutilizadas del Atlas. La auditoría de cierre documentará sus ilustraciones definitivas.

## Matriz de observaciones y correcciones

| Sección del encargo | Corrección | Evidencia de revisión |
| --- | --- | --- |
| 3–5 · Campo | `Observar fauna` inmediatamente bajo la escena. Tres chips ambientales interactivos dentro de la imagen. Bonificaciones y Registro de campo en la fila superior, con ventanas accesibles. | Campo y ventanas ambientales |
| 6–7 · Filtros y Cuaderno | Embudo común. Zona y recuento en cabecera, orden inicial por avistamientos descendentes y marca verde desde el nivel real 5 o publicación registrada. | Cuaderno, teclado y filtros |
| 8 · Bestiario | Cuenta sobre el catálogo activo, dos columnas. Campo conserva región y condiciones. Cuaderno abre la ficha local o una consulta de región habilitada. Una especie de región bloqueada conserva visible el requisito de acceso. | Bestiario y fichas |
| 9 · Bolsa | Filtros, categorías, búsqueda y orden en ventana. Conserva cuadrícula de cuatro columnas, rareza, cantidades, carga progresiva, restricciones de artículo y ficha de ubicación. | Bolsa con partida avanzada |
| 10 · Equipo | Cuatro ranuras estáticas y piezas en posesión agrupadas por ranura. Ficha individual con estado, efecto, comparación y control. `naturalista.webp` se conserva como recurso. Abrigo polar en Objetos clave. | Equipo, persistencia y modelo de prendas |
| 11–12 · Investigación | Sin banner del Instituto. Ramas conectadas por dependencias reales y enlaces a prerrequisitos adicionales, selector de destacados y ficha de investigación. Infraestructura conserva sus 25 niveles y transacciones. | Árbol comparativo y [grafo](grafo-investigacion.json) |
| 13 · Sociedad | Inicio reúne el banner institucional, estados de rango, financiación y resultados. Subvenciones, Publicaciones, Encargos, Logros, Rango y Eventos siguen accesibles. | Inicio y Publicaciones |
| 14 · Taller | Cuatro secciones. Fabricación usa tarjetas y una ficha por producto que conserva stock, reservas, lotes, planificador, ingredientes consultables y confirmaciones. | Biblioteca y ficha |
| 15 · Astillero | Viajes por destino con estados visuales y modalidades dentro de sus fichas. Resultados reclamables primero, después viajes activos y biblioteca. | Biblioteca, retorno y capacidad |
| 16–18 · Paleontología | Treinta montajes y cinco componentes en el mismo motor. Catálogo agrupado, 30 láminas WebP y contador de progreso. Los coleccionables de Fósiles menores mantienen sus propios registros. | Catálogo, láminas y prueba de alcanzabilidad |
| 19 · Iconos | Ocho nuevos WebP con alfa en la iconoteca. Muestras de 16, 20, 24 y 32 px. Los iconos de horario y estación de una especie aparecen a partir de sus niveles de conocimiento originales. | Biblioteca de iconos y fichas |

## Medición comparativa

Chrome/Chromium con partida de referencia avanzada y perfil móvil táctil. Se capturaron 12 vistas en cada resolución de 320 × 568, 360 × 780, 390 × 844, 412 × 915 y 1366 × 900, antes y después. Cada captura identifica su commit. Las posiciones son relativas al panel y las alturas corresponden a cada control.

| Medición a 390 × 844 | Antes | Después |
| --- | ---: | ---: |
| Inicio de la escena de Campo | 48 px | 4 px |
| Separación imagen y CTA de Campo | CTA encima | 4 px debajo |
| Inicio de la ficha del Cuaderno | 177 px | 120 px |
| Inicio de la cuadrícula del Bestiario | 212 px | 88 px |
| Inicio de la cuadrícula de Bolsa | 131 px | 62 px |
| Retrato permanente de Equipo | 354 px | Retirado |
| Inicio del contenido de Publicaciones | 219 px | 70 px |
| Banner interno de Investigación | 59 px | Retirado |
| Selectores permanentes de recetas y viajes | 2 | 0 |

El árbol completo y la biblioteca de Astillero crecen en altura al representar varias ramas y rutas al mismo tiempo. Las fichas conservan su contenido bajo demanda. El recorrido emulado comprobó que Sociedad sigue desplazándose, incluido el final de las siete pestañas.

## Equivalencia y catálogo

- Investigación conserva 57 IDs y 55 relaciones, seis entre ramas. Las líneas siguen el prerrequisito principal. Los vínculos laterales muestran el prerrequisito real cuando un nodo exige dos proyectos o la línea perjudicaría la legibilidad. Infraestructura usa sus cinco instalaciones y veinte transiciones originales.
- Los ocho montajes históricos conservan sus IDs, recetas y láminas byte a byte. Los 22 nuevos y las cinco conversiones se añaden al taller del Museo. Los conjuntos y los prerrequisitos históricos de conservación conservan sus montajes originales. Las 431 piezas y sus fuentes permanecen en el catálogo de coleccionables.
- Una prueba reproducible completó 30/30 desde una partida normal mediante avistamientos, subvenciones, comercio, excavación y fabricación. La semilla `0x507001` y el uso deliberado de un único yacimiento requirieron 2.497 excavaciones simuladas. El total ilustra alcanzabilidad. Los costes y ritmos nuevos quedan para BAL-01.
- El manifiesto ordinario incluye los 22 montajes nuevos, los ocho iconos y la hoja de interfaz. El empaquetador de GM conserva el aislamiento de guardado y la revisión web privada desactiva la instalación PWA.
- El recorrido físico en Android, con teclado en pantalla, lector de pantalla y botón Atrás nativo, queda pendiente de revisión del propietario en una APK autorizada.

## Continuidad

Las cantidades paleontológicas nuevas y los efectos, recetas y obtención de las cuatro prendas de torso quedan reservados para BAL-01. La intervención termina en la preview y la galería privadas, con registro de pruebas y commits recuperables.

[Registro de pruebas](pruebas.md)

## Cierre UX-02F

[Correcciones, APK y revisión física](ux02f.md) · [Auditoría de las 30 láminas](auditoria-laminas.md) · [Pendientes BAL-01](pendientes-bal-01.md)
