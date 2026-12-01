# UX-01B · Auditoría y decisiones

Base de comparación `83ba2481`, punta local y remota de UX-01A al iniciar. La revisión conserva su modelo de scroll, la cabecera y el canal GM. Las capturas iniciales se hicieron en Chromium con partida GM nueva y escala 1. [Entrega UX-01A](../ux01a/README.md)

| Zona | Hallazgo en UX-01A | Intervención |
| --- | --- | --- |
| Marco | 200 px fijos a 360 × 780. Las franjas de recursos y navegación incluyen espacio por fuera de las superficies táctiles. | Recuperar espacio en franjas y márgenes. Conservar cabecera verde, GM y perfil. |
| Taller y otras instalaciones | A 360 px, volver, el título, la descripción, dos líneas de pestañas y márgenes separan el primer control de la zona de operaciones. La ficha añade arte, funciones y mejoras antes de los controles de actividad. | Cabecera y carril compactos. Prioridad a la operación y a su estado. Arte y mejoras accesibles en la propia instalación. |
| Campo | La escena precede a «Observar fauna». La frase inferior del botón reitera la acción. Un contenedor de avisos vacío añade separación. | Botón en primer plano. Conservar el tamaño y composición de la escena. |
| Investigación | Proyecto, requisitos y coste se mezclan con descripción extensa e índice de proyectos. | Reducir separación del instituto y colocar la decisión de investigación antes del índice y del detalle. |
| Sociedad | Registro, encabezado y carril acumulan espacios. Las vistas largas requieren desplazamiento. | Ajustar paddings y conservar el carril y el scroll de UX-01A. |
| Atlas, Cuaderno, Bestiario, Museo e Inventario | Parte del espacio viene del marco compartido. El mapa y el Cuaderno tienen áreas de scroll propias. Las listas aportan contenido real. | Cambiar densidad de marco y encabezados compartidos. Conservar la composición artística y los layouts especializados de las etapas siguientes. |
| Astillero, Caravana, Excavaciones y Prospecciones | Hay actividad detrás de información de la instalación. Algunas vistas presentan primero rutas o descripciones aunque haya regresos o tareas en curso. | Ordenar resultados reclamables, tareas en curso, coste y controles de inicio. Respetar los cobros automáticos existentes. |

Se adoptan 4, 8 y 12 px para separaciones según la relación entre elementos. Los controles independientes del marco tienen 44 × 44 px o más. La barra de nueve destinos conserva 48 px de alto por acceso y distribuye el ancho disponible. Los carriles con opciones anchas se desplazan horizontalmente.
