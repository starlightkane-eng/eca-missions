# Dirección visual — E.C.A. Missions

## Tres rutas iniciales

### Enfoque 1 — Archivo de viñetas
**Very Brief Intro:** Una experiencia editorial que mezcla página de cómic, archivo de producción y navegación de volumen. La interfaz queda al servicio del dibujo, con marcos, onomatopeyas y ritmos de lectura inspirados en la maqueta impresa.
**Probability:** 0.07

### Enfoque 2 — Señal rosa / dossier clandestino
**Very Brief Intro:** Una plataforma oscura, cinematográfica y de alto contraste que presenta E.C.A. como un expediente secreto encontrado en una pantalla nocturna. El rosa Volumen I aparece como señal de alerta y guía de navegación.
**Probability:** 0.03

### Enfoque 3 — Editorial de bolsillo
**Very Brief Intro:** Un sitio claro, táctil y coleccionable, más cercano a una revista independiente que a un catálogo de streaming. Usa papel cálido, tinta oscura, acentos rosa y composiciones asimétricas para que cada portada se sienta como una pieza de colección.
**Probability:** 0.08

## Enfoque elegido — Archivo de viñetas

### Design Movement
Neo-editorial independiente con referencias a la impresión risográfica, el manga occidental de autor y los archivos de fanzine. La web debe sentirse hecha por alguien que ama la página física, pero entiende la comodidad del lector digital.

### Core Principles
1. **El arte manda.** Las portadas y páginas tienen el mayor peso visual; la interfaz nunca compite con ellas.
2. **La navegación parece una publicación.** Volumen, capítulo y página se presentan como una secuencia editorial, no como una lista de archivos.
3. **La tinta necesita aire.** Fondos cálidos, bloques de espacio y márgenes generosos hacen que la línea de tinta respire.
4. **La energía está en el detalle.** Los marcos irregulares, la trama sutil, las etiquetas de expediente y los micro-movimientos aportan carácter sin convertir el reader en un espectáculo.

### Color Philosophy
La base usa negro tinta y marfil de papel para recrear una página impresa sin caer en un fondo blanco genérico. El rosa `#FF9EB6` es el color propio del Volumen I: funciona como señal, subrayado, borde activo y pequeña descarga emocional, nunca como fondo dominante ni como texto de lectura. Los tonos de apoyo —rosa pálido, ciruela y gris grafito— mantienen el contraste y dejan que cada portada conserve su propia paleta.

### Layout Paradigm
Composición de editorial asimétrica: una columna principal amplia para el artwork y una columna lateral estrecha para metadatos, estado de lectura y navegación. En la home, el hero se abre como una página de portada recortada por un marco de tinta, mientras que el catálogo aparece como una mesa de edición con cards de proporciones deliberadamente distintas. En móvil, las piezas se apilan en una cascada natural.

### Signature Elements
- **Marcos de viñeta:** bordes de tinta de grosor variable y esquinas mínimamente imperfectas alrededor de portadas, capítulos y el reader.
- **Etiquetas de expediente:** pequeñas cápsulas rectangulares con texto monoespaciado, numeración de volumen y estados como `NUEVO`, `EN PROGRESO` o `ARCHIVO`.
- **Trama de impresión:** puntos y líneas diagonales muy sutiles en fondos y separadores, siempre por debajo del contraste del contenido.

### Interaction Philosophy
Cada interacción debe sentirse como pasar una hoja, abrir una carpeta o fijar una página sobre la mesa. Los botones responden con una pequeña presión y un desplazamiento de 2–3 px; el hover revela tinta rosa bajo la etiqueta; el foco de teclado queda claramente visible. En el lector, la UI se reduce al mínimo y se oculta después de la inactividad, de acuerdo con el documento fuente.

### Animation
Las entradas de contenido usan desplazamientos cortos y opacidad, con una cadencia editorial de 180–260 ms. Los cambios de página emplean un fade con leve desplazamiento horizontal, sin zoom dramático ni efectos sobre el artwork. Los marcos y etiquetas pueden aparecer con un pequeño desfase de 40–60 ms para dar sensación de montaje manual. Todas las animaciones no esenciales quedan desactivadas con `prefers-reduced-motion: reduce`.

### Typography System
La voz principal combina **Bebas Neue** para titulares y numeración de capítulos con **DM Sans** para lectura de interfaz, y **IBM Plex Mono** para etiquetas técnicas y metadatos. Los headlines son compactos, en mayúsculas y con tracking ligeramente negativo; el cuerpo usa 16–18 px con una altura de línea cómoda; las etiquetas de expediente usan 11–12 px y tracking amplio.

### Brand Essence
**E.C.A. Missions es un archivo digital para descubrir, abrir y leer historias adolescentes con poderes emocionales; está hecho para lectores que quieren entrar al dibujo, no solo navegar un catálogo.**

Personalidad: **audaz, sensible, clandestina**.

### Brand Voice
Los titulares son directos y tienen energía de misión. Los CTAs suenan a invitación concreta, no a marketing genérico. El microcopy es breve, humano y ligeramente cómplice.

Ejemplos:

> **Abre el expediente. El ruido empieza aquí.**

> **Continuar misión — página 02**

### Wordmark & Logo
La marca se apoya en un emblema abstracto de tres bandas que recuerda una página doblada, un pulso de audio y las siglas E.C.A. El símbolo aparece junto al wordmark angular en el encabezado, pero también puede vivir solo como favicon y marca de carga. No se usará texto de logotipo en una tipografía predeterminada sin tratamiento.

### Signature Brand Color
**Rosa señal `#FF9EB6`** — el color que identifica el Volumen I y funciona como una descarga emocional sobre la tinta y el papel.

## Decisiones de alcance para esta entrega

Se implementará el MVP editorial definido en el documento fuente: landing pública, catálogo de volúmenes, página de volumen, capítulo de lectura, modo página en desktop, modo cascada en móvil, zoom básico, navegación y progreso local. Las páginas adjuntas se tratarán como contenido real del capítulo disponible. No se inventarán páginas, reseñas, calificaciones ni testimonios.

## Style Decisions

- El catálogo y la sección de agentes se leen como una mesa editorial de piezas impresas: proporciones variadas, offsets, marcos y metadatos de expediente sustituyen la cuadrícula uniforme.
- El emblema de E.C.A. funciona como sello recurrente en encabezado, pie, separadores y paneles clave; el wordmark usa tratamiento angular y comprimido, no texto plano.
- El rosa `#FF9EB6` permanece como capa de señal para CTAs, bordes activos, sellos de volumen, numerales y énfasis emocional, no como decoración general.
- La continuidad Volumen → Capítulo → Página se refuerza con numeración, sellos, etiquetas de margen y una lectura visual de expediente abierto.
