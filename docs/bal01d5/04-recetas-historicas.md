# 04 · Recetas históricas exactas

> BAL-01D.5 / E.7-DISEÑO · Solo documentación. No modifica el motor, la rama de Codex ni ningún guardado real. Todos los valores nuevos son propuestas; el nivel I es el histórico.

Etiquetas: **[C]** confirmado en el código o las tablas · **[A]** aritmética · **[E]** evidencia preliminar (n pequeña) · **[H]** hipótesis de diseño · **[S]** pendiente de simulación · **[P]** decisión del propietario.


Tabla íntegra de `MUSEUM_FOSSIL_RECIPES` [C]. «Directa» lista los ingredientes de primer orden (pueden ser componentes). «Expandida» los reduce a materiales básicos (frag = fragmento, dient = diente, crán = cráneo, huel = huella, garr = garra, pied = piedra de río).

| Id | Nombre | Tipo | Receta directa | Expandida |
|---|---|---|---|---|
| bone_short | Hueso corto | componente | Fragmento fósil ×2 | frag ×2 |
| bone_long | Hueso largo | componente | Fragmento fósil ×4 | frag ×4 |
| carnivore_skull | Cráneo carnívoro | componente | Cráneo fósil ×1, Diente fósil ×10 | crán ×1, dient ×10 |
| trex_mount | Reconstrucción de T. rex | reconstrucción | Hueso largo ×10, Hueso corto ×25, Cráneo carnívoro ×1 | frag ×90, crán ×1, dient ×10 |
| herbivore_skull | Cráneo herbívoro | componente | Cráneo fósil ×1, Diente fósil ×4 | crán ×1, dient ×4 |
| fossil_horn | Cuerno fósil | componente | Fragmento fósil ×4, Diente fósil ×2 | frag ×4, dient ×2 |
| hard_bone | Hueso duro | componente | Fragmento fósil ×6, Piedra de río pulida ×2 | frag ×6, pied ×2 |
| fossil_plate | Placa fósil dorsal | componente | Fragmento fósil ×5 | frag ×5 |
| fossil_sail | Espina de vela fósil | componente | Fragmento fósil ×8, Diente fósil ×2 | frag ×8, dient ×2 |
| triceratops_mount | Reconstrucción de Triceratops | reconstrucción | Hueso largo ×8, Hueso corto ×18, Cráneo herbívoro ×1, Cuerno fósil ×3 | frag ×80, crán ×1, dient ×10 |
| stegosaurus_mount | Reconstrucción de Estegosaurio | reconstrucción | Hueso largo ×12, Hueso corto ×20, Placa fósil dorsal ×5 | frag ×113 |
| spinosaurus_mount | Reconstrucción de Espinosaurio | reconstrucción | Hueso largo ×14, Hueso corto ×18, Cráneo carnívoro ×1, Espina de vela fósil ×3 | frag ×116, crán ×1, dient ×16 |
| fossil_rib | Costilla fósil | componente | Fragmento fósil ×3 | frag ×3 |
| ankylosaurus_mount | Reconstrucción de Anquilosaurio | reconstrucción | Hueso largo ×9, Hueso corto ×15, Placa fósil dorsal ×4, Costilla fósil ×4, Hueso duro ×4 | frag ×122, pied ×8 |
| iguanodon_mount | Reconstrucción de Iguanodonte | reconstrucción | Hueso largo ×10, Hueso corto ×13, Cráneo herbívoro ×1, Costilla fósil ×5, Garra fósil ×2 | frag ×81, crán ×1, dient ×4, garr ×2 |
| pachycephalosaurus_mount | Reconstrucción de Paquicefalosaurio | reconstrucción | Hueso largo ×7, Hueso corto ×13, Cráneo herbívoro ×1, Hueso duro ×6, Costilla fósil ×3 | frag ×99, crán ×1, dient ×4, pied ×12 |
| carnotaurus_mount | Reconstrucción de Carnotauro | reconstrucción | Hueso largo ×9, Hueso corto ×15, Cráneo carnívoro ×1, Cuerno fósil ×2, Garra fósil ×3 | frag ×74, crán ×1, dient ×14, garr ×3 |
| fossil_vertebra | Vértebra fósil | componente | Fragmento fósil ×3 | frag ×3 |
| fossil_hollow_bone | Hueso hueco | componente | Fragmento fósil ×2 | frag ×2 |
| fossil_bony_fin | Aleta ósea fósil | componente | Fragmento fósil ×4 | frag ×4 |
| fossil_feather_impression | Impresión de pluma fósil | componente | Huella fosilizada ×1, Fragmento fósil ×2 | huel ×1, frag ×2 |
| fossil_cranial_crest | Cresta craneal fósil | componente | Fragmento fósil ×4, Diente fósil ×1 | frag ×4, dient ×1 |
| velociraptor_mount | Reconstrucción de Velociraptor | reconstrucción | Hueso corto ×5, Hueso hueco ×3, Impresión de pluma fósil ×1 | frag ×18, huel ×1 |
| brachiosaurus_mount | Reconstrucción de Brachiosaurus | reconstrucción | Hueso largo ×12, Vértebra fósil ×6, Costilla fósil ×3 | frag ×75 |
| diplodocus_mount | Reconstrucción de Diplodocus | reconstrucción | Hueso largo ×10, Vértebra fósil ×8, Hueso corto ×6 | frag ×76 |
| apatosaurus_mount | Reconstrucción de Apatosaurus | reconstrucción | Hueso largo ×10, Vértebra fósil ×5, Costilla fósil ×5 | frag ×70 |
| allosaurus_mount | Reconstrucción de Allosaurus | reconstrucción | Hueso largo ×8, Vértebra fósil ×3, Diente fósil ×4 | frag ×41, dient ×4 |
| parasaurolophus_mount | Reconstrucción de Parasaurolophus | reconstrucción | Hueso largo ×7, Costilla fósil ×3, Cresta craneal fósil ×3 | frag ×49, dient ×3 |
| gallimimus_mount | Reconstrucción de Gallimimus | reconstrucción | Hueso largo ×5, Hueso hueco ×5, Impresión de pluma fósil ×1 | frag ×32, huel ×1 |
| compsognathus_mount | Reconstrucción de Compsognathus | reconstrucción | Hueso corto ×6, Hueso hueco ×2, Diente fósil ×1 | frag ×16, dient ×1 |
| archaeopteryx_mount | Reconstrucción de Archaeopteryx | reconstrucción | Hueso corto ×5, Hueso hueco ×2, Impresión de pluma fósil ×3 | frag ×20, huel ×3 |
| baryonyx_mount | Reconstrucción de Baryonyx | reconstrucción | Hueso largo ×7, Vértebra fósil ×3, Garra fósil ×1 | frag ×37, garr ×1 |
| utahraptor_mount | Reconstrucción de Utahraptor | reconstrucción | Hueso largo ×5, Hueso hueco ×4, Garra fósil ×1 | frag ×28, garr ×1 |
| deinonychus_mount | Reconstrucción de Deinonychus | reconstrucción | Hueso corto ×8, Hueso hueco ×3, Impresión de pluma fósil ×2 | frag ×26, huel ×2 |
| oviraptor_mount | Reconstrucción de Oviraptor | reconstrucción | Hueso corto ×6, Cresta craneal fósil ×1, Impresión de pluma fósil ×2 | frag ×20, dient ×1, huel ×2 |
| therizinosaurus_mount | Reconstrucción de Therizinosaurus | reconstrucción | Hueso largo ×7, Hueso hueco ×4, Garra fósil ×2 | frag ×36, garr ×2 |
| styracosaurus_mount | Reconstrucción de Styracosaurus | reconstrucción | Hueso largo ×7, Costilla fósil ×4, Cuerno fósil ×3 | frag ×52, dient ×6 |
| pteranodon_mount | Reconstrucción de Pteranodon | reconstrucción | Hueso largo ×4, Hueso hueco ×6, Cresta craneal fósil ×2 | frag ×36, dient ×2 |
| quetzalcoatlus_mount | Reconstrucción de Quetzalcoatlus | reconstrucción | Hueso largo ×8, Hueso hueco ×8, Cresta craneal fósil ×1 | frag ×52, dient ×1 |
| pterodactylus_mount | Reconstrucción de Pterodactylus | reconstrucción | Hueso corto ×5, Hueso hueco ×4, Diente fósil ×1 | frag ×18, dient ×1 |
| mosasaurus_mount | Reconstrucción de Mosasaurus | reconstrucción | Vértebra fósil ×8, Aleta ósea fósil ×4, Diente fósil ×4 | frag ×40, dient ×4 |
| plesiosaurus_mount | Reconstrucción de Plesiosaurus | reconstrucción | Vértebra fósil ×6, Aleta ósea fósil ×4, Costilla fósil ×4 | frag ×46 |
| elasmosaurus_mount | Reconstrucción de Elasmosaurus | reconstrucción | Vértebra fósil ×10, Aleta ósea fósil ×4, Costilla fósil ×3 | frag ×55 |
| ichthyosaurus_mount | Reconstrucción de Ichthyosaurus | reconstrucción | Vértebra fósil ×4, Aleta ósea fósil ×5, Diente fósil ×2 | frag ×32, dient ×2 |
