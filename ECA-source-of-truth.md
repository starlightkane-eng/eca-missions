# E.C.A. — Escuadrón Clandestino Adolescente
## Documento Fuente de la Verdad (Source of Truth)

> **Versión**: 0.1 — Documento vivo
> **Propósito**: Este documento es la referencia canónica del producto E.C.A. Debe usarse como contexto para cualquier IA o persona que diseñe, programe, audite o modifique la aplicación. No es un prompt de código ni una lista de features: es el registro de qué es el producto, qué se ha decidido, qué queda abierto, y qué reglas no deben romperse.

---

## 0. Cómo usar este documento

- **DECIDIDO** = ya está resuelto, no se debate salvo nueva evidencia.
- **PROPUESTO** = recomendación razonada, requiere tu aprobación.
- **PENDIENTE** = pregunta abierta, no se debe asumir una respuesta.
- Cualquier IA que reciba este documento como contexto debe **respetar la sección 32 (Reglas para otras IAs)** antes de generar nada.
- Este documento absorbe explícitamente tres marcos de trabajo adicionales, solicitados por el creador del proyecto:
  1. **Crítica de diseño** (heurística de primera impresión, jerarquía, consistencia) → aplicada en la §30.
  2. **UX Writing / voz y tono** (CTAs, errores, vacíos, confirmaciones) → aplicada en la §23.
  3. **Auditoría UX/UI formal** (heurísticas de Nielsen + WCAG 2.1 + flujos + carga cognitiva) → aplicada en la §24 y §29, como proceso repetible, no como evento único.

---

## 1. Visión y contexto

**E.C.A. (Escuadrón Clandestino Adolescente)** es un cómic occidental en desarrollo, de formato de página horizontal. La aplicación web es la plataforma pública para descubrirlo y leerlo.

No es un visor de imágenes. Es la intersección de:

| Referencia conceptual | Qué se toma de ahí |
|---|---|
| Lector de manga/cómic digital | Mecánica de lectura, modos de página/cascada, zoom |
| Plataforma de contenido (tipo streaming) | Organización en volúmenes/capítulos, portadas, "continuar viendo" |
| Experiencia audiovisual | Audio opcional, transiciones, sensación de "episodio" |
| Presentación editorial | Cuidado tipográfico, jerarquía, ritmo de lectura |
| Landing page promocional | Hero, storytelling de marca, conversión a lectura |

**Principio rector de toda decisión de producto:**

> El lector debe fascinarse por el dibujo, la ilustración y el color de E.C.A. Todo lo demás — interfaz, animación, sonido, estructura — existe para proteger ese momento, nunca para competir con él.

---

## 2. Principio fundamental (modelo conceptual)

El sistema no debe pensarse como "subir imágenes y mostrarlas". El modelo conceptual es jerárquico y semántico:

```
E.C.A. → Volumen (≈ temporada) → Capítulo (≈ episodio) → Página (unidad de lectura)
```

**DECIDIDO** — Esta jerarquía es la base de datos, la base de rutas (URLs) y la base de la navegación. Cualquier feature nueva (comentarios, favoritos, cuentas, comunidad) debe poder colgarse de esta jerarquía sin romperla.

**Implicación de diseño**: los IDs, slugs y rutas deben nacer pensados para esta jerarquía desde el día 1, aunque el MVP no implemente todas las capas todavía (ver §26).

---

## 3. Arquitectura de información

```text
E.C.A.
│
├── Landing Page (pública)
│   ├── Hero / Banner promocional
│   ├── Presentación de E.C.A.
│   ├── Grid de volúmenes disponibles
│   └── Footer
│
├── /volumenes/[slug]
│   ├── Banner
│   ├── Portada
│   ├── Información del volumen
│   └── Grid de capítulos
│
├── /volumenes/[slug]/[capitulo]  → Comic Reader
│   ├── Páginas
│   ├── Navegación (anterior/siguiente/ir a página)
│   ├── Zoom
│   ├── Modo cascada
│   ├── Audio opcional
│   └── Controles (auto-ocultables)
│
└── /admin (protegido)
    └── Gestión de contenido
```

**PROPUESTO** — Mantener rutas basadas en slugs legibles (`/volumenes/vol-01/cap-03`) en vez de IDs numéricos opacos, por SEO y porque el contenido es descubrible públicamente. Razón: cada capítulo es una pieza de marketing en sí misma (compartible, indexable).

Esta arquitectura es la misma que propusiste; se conserva porque cumple el criterio de "escalar sin reconstruir" (§2).

---

## 4. Landing Page

La home es 100% pública y editorial, nunca administrativa.

### 4.1 Hero

**Elementos configurables propuestos** (sin código, vía content file — ver §18):

```text
Hero
├── Imagen / artwork (obligatorio)
├── Título (obligatorio)
├── Subtítulo (opcional)
├── Descripción corta (opcional, ≤ 160 caracteres recomendado)
├── CTA principal → "Empezar a leer" (lleva al último punto sin terminar o al cap. 1)
├── CTA secundario → "Explorar volúmenes" (scroll o navegación)
└── Volumen/capítulo destacado (opcional, para lanzamientos)
```

**PROPUESTO** — El Hero debe soportar **rotación** entre 1 y 3 piezas (carrusel lento, no agresivo) para poder destacar lanzamientos sin rehacer diseño. Esto es opcional para el MVP.

**PENDIENTE**: ¿el Hero usa una sola ilustración fija por temporada de campaña, o un pequeño loop/video corto? Tiene implicaciones de peso de página y de producción de contenido — no asumir.

### 4.2 Grid de volúmenes

Cada card de volumen debe comunicar, en orden de prioridad visual: **portada → color distintivo → número/nombre → estado de publicación**. La descripción es secundaria y puede vivir en la página del volumen, no en la card.

---

## 5. Volúmenes

Cada volumen: número, nombre, portada, banner, color distintivo, descripción, capítulos, estado de publicación.

**DECIDIDO** — Cada volumen tiene una identidad cromática propia que influye sutilmente en botones, acentos, glow, bordes y estados seleccionados — **nunca** en el fondo completo ni en el texto de lectura.

**PROPUESTO — regla de aplicación de color** (para evitar que "sutil" sea ambiguo y termine en inconsistencia):
- El color de volumen se usa como **acento**, nunca como color de fondo dominante ni como color de texto de cuerpo.
- Máximo un acento de color de volumen "fuerte" visible por viewport (ej. el borde activo del capítulo seleccionado), el resto en variantes de baja saturación.
- El color debe pasar contraste AA contra el fondo donde se use como texto o ícono (ver §24).

**DECIDIDO** — Volumen I:

| Volumen | Color de acento |
|---|---|
| Volumen I | `#FF9EB6` |
| Volumen II | Pendiente |
| Volumen III | Pendiente |

**PENDIENTE**: paleta de los volúmenes restantes (II en adelante). No inventar valores hex para ellos — quedan como placeholder (`--vol-02-accent`, `--vol-03-accent`...) hasta que el creador los defina o aporte referencias visuales (§21). El Volumen I ya debe usarse como caso de prueba real para validar el contraste AA contra fondo (§24) y contra texto, dado que `#FF9EB6` es un rosa claro con luminosidad alta — probablemente no sirva como color de texto de cuerpo sobre fondo claro y deba reservarse para acentos sobre fondo oscuro o como color de superficie/borde.

---

## 6. Página del volumen

Debe sentirse como la página editorial de una temporada, no como una carpeta de archivos.

**PROPUESTO** — Tomar de plataformas tipo streaming, sin copiar su UI literal:
- Banner ancho con degradado hacia el fondo (para que el banner no "corte" abruptamente).
- Fila de capítulos con thumbnail + número + título, ordenados y con estado (leído / en progreso / nuevo) si existe progreso local (§16).
- Indicador de "continuar en el capítulo X, página Y" si hay progreso guardado para ese volumen.

**No tomar**: sistemas de "porque viste esto", recomendaciones algorítmicas, ni multiplicidad de filas — el catálogo de E.C.A. es pequeño y curado, no una biblioteca masiva. Forzar patrones de streaming a gran escala sería sobre-ingeniería (ver crítica en §30).

---

## 7. Capítulos

Cada capítulo: número, título, portada, descripción opcional, páginas, fecha de publicación opcional, audio opcional.

**PROPUESTO** — Añadir un campo `estado` (`borrador` / `publicado` / `próximamente`) para poder anunciar un capítulo antes de que esté disponible, sin necesidad de feature de "notificarme". Esto habilita marketing sin construir infraestructura de usuarios.

---

## 8. Comic Reader

Núcleo del producto. Una imagen por página, PNG como formato fuente (ver diferencia fuente vs. servido en §19). Una imagen puede ser una página normal o una composición de doble página — **el sistema no debe asumir que dos imágenes consecutivas forman una doble página**; eso es una decisión editorial, no técnica.

**Implicación de modelo de datos**: cada página necesita metadatos sobre su propia proporción (aspect ratio) para que el lector pueda reservar espacio (evitar "salto" de layout) sin tener que descargar la imagen primero. Ver §20.

---

## 9. Modos de lectura

### Modo página
Una página visible a la vez. Navegación: anterior, siguiente, primera, última, teclado, botones, gestos táctiles.

### Modo cascada
Scroll vertical continuo de páginas.

**PROPUESTO — modo por defecto**:

| Dispositivo | Modo por defecto | Razón |
|---|---|---|
| Desktop / laptop | Página | El formato horizontal de E.C.A. encaja mejor con una página a pantalla completa; el cascada en horizontal genera scroll largo e incómodo. |
| Móvil | Cascada | El scroll vertical es el gesto nativo en móvil; forzar "página" con páginas horizontales en pantalla vertical implica zoom/pan constante. |

**DECIDIDO** — El modo de lectura **siempre respeta el default por dispositivo** (página en desktop/laptop, cascada en móvil) y **no se memoriza** por usuario entre sesiones. Si el usuario cambia el modo manualmente durante una sesión, ese cambio es válido solo para esa sesión/capítulo; al volver a entrar al reader (o cambiar de dispositivo), se vuelve a aplicar el default según el dispositivo detectado.

Implicación de implementación: el detector de dispositivo (ancho de viewport / tipo de input) decide el modo en cada carga del reader; el modo no debe leerse de `localStorage` como fuente de verdad, solo el resto del progreso de lectura (§16, §20) sí se guarda ahí.

---

## 10. Zoom y gestos

Zoom, reducción, ajuste a pantalla, pantalla completa. Pinch-to-zoom y navegación táctil en móvil.

**PROPUESTO — reglas de convivencia gesto/navegación** (punto crítico frecuentemente subestimado):
- Pinch-to-zoom y swipe-para-cambiar-de-página **compiten por el mismo espacio gestual**. Regla: mientras el zoom > 100%, el swipe horizontal hace pan dentro de la imagen, no cambia de página. Solo con zoom = 100% el swipe cambia de página.
- Doble-tap alterna entre 100% y un nivel de zoom predefinido (ej. 200%), patrón ya aprendido de apps de fotos — **recognition over recall** (heurística de Nielsen, ver §29).
- El botón "ajustar a pantalla" siempre debe estar accesible sin buscar en submenús: es la vía de escape cuando el usuario se pierde en zoom.

---

## 11. Interfaz del lector (chrome que desaparece)

> **Regla fundamental**: durante la lectura, la interfaz se reduce al mínimo o desaparece. Aparece con interacción, se oculta tras inactividad.

**PROPUESTO — temporización**:
- Ocultar controles tras 3 segundos de inactividad (ajustable).
- Un solo tap/click "en vacío" (fuera de zonas de navegación) alterna mostrar/ocultar controles, no solo el temporizador — para usuarios que quieren congelar la UI a propósito (ej. para admirar el arte).
- Nunca ocultar controles mientras el usuario está interactuando con un slider o menú abierto (evitar que la UI desaparezca "debajo" del dedo).

Controles: anterior, siguiente, progreso, número de página, zoom, modo de lectura, audio, configuración, pantalla completa.

---

## 12. Audio

Música y efectos, opcional, nunca obligatorio para disfrutar el cómic. La experiencia debe funcionar perfectamente en silencio.

**Implicaciones técnicas críticas (no triviales)**:
- **Autoplay con sonido está bloqueado por los navegadores** salvo interacción previa del usuario. Esto significa: el audio de capítulo **no puede** empezar solo al entrar al lector; debe requerir un primer gesto (tap en "activar sonido" o en cualquier control). Diseñar la UI para pedir ese gesto sin que se sienta como una interrupción.
- Si el usuario navega entre páginas de un mismo capítulo, el audio de fondo no debe reiniciarse ni cortarse abruptamente — debe persistir como una pista continua de "ambiente de capítulo", separada del avance de página.
- Guardar la preferencia de audio (activado/desactivado) localmente para no repetir la fricción en cada visita.

**DECIDIDO** — El volumen de audio se memoriza por usuario (local, junto con el resto de configuración del lector — §20), **junto con** el estado activado/desactivado, en la misma escritura de `localStorage`. Al volver a entrar al reader, ambos valores se restauran juntos: si el usuario lo dejó desactivado a volumen bajo, vuelve desactivado y a ese volumen (no reinicia a un valor por defecto cada vez).

---

## 13. Animaciones y transiciones

Fade, slide, zoom entre páginas — sutiles, opcionales/configurables, nunca a costa de legibilidad. Ver también §14 para el criterio de cuándo una animación aporta "feel" y cuándo solo distrae.

---

## 14. Feedback sensorial — "Juiciness" del lector

*(Sección añadida a pedido explícito: la UI debe sentirse llena de feedback — sonido, háptica, micro-interacciones — sin comprometer la prioridad #1, que es el arte.)*

### 14.1 Principio rector

"Juicy" en diseño de interacción significa que **cada acción del usuario recibe una respuesta sensorial inmediata, proporcional y coherente** (visual + sonora + háptica cuando aplica), de forma que la interfaz se sienta viva sin volverse ruidosa. La referencia histórica de este concepto viene del diseño de videojuegos ("juice" = feedback multisensorial de bajo costo y alto impacto emocional). Aplicado a un lector de cómic, el reto es que ese "juice" **refuerce la lectura, no la interrumpa**.

**Regla de oro propuesta**: el feedback debe ser más notorio en la **navegación de interfaz** (botones, menús, hover, cambios de volumen/capítulo) y casi imperceptible en el **acto de pasar página**, donde el protagonista debe seguir siendo el arte. Cargar de "juice" excesivo el cambio de página compite directamente con el principio fundamental de §1.

### 14.2 Capas de feedback

| Capa | Cuándo se usa | Ejemplos concretos | Intensidad |
|---|---|---|---|
| **Micro-animación visual** | Toda acción interactiva | Botones con scale/spring al presionar, glow del color de volumen al seleccionar, subrayado animado en hover, contador de página que "tic" al cambiar | Alta en UI, mínima en el área de lectura |
| **Sonido de interfaz (SFX)** | Acciones deliberadas de UI | Click de botón, "swoosh" sutil al pasar de página, "pop" al abrir un menú, tono suave al completar un capítulo | Muy sutil, siempre silenciable, nunca en loop |
| **Háptica (móvil)** | Confirmación táctil de acciones clave | Vibración corta (10–20ms) al cambiar de página en modo swipe, patrón distinto y más notorio al terminar un capítulo, tap de confirmación en botones críticos del admin | Mínima y consistente — la háptica exagerada cansa rápido |
| **Transición de estado** | Cambios de contexto (abrir capítulo, volver a home) | Cross-fade con el color del volumen como acento de transición | Debe ser rápida (150–300ms), nunca bloquear la interacción siguiente |

### 14.3 Principios técnicos de "feel" (a respetar en cualquier implementación futura)

- **Todo feedback debe tener una vía de apagado global**: un único toggle ("Reducir movimiento y sonido") que desactive SFX + háptica + animaciones no esenciales a la vez, no tres switches distintos que el usuario tenga que encontrar por separado. Esto también es un requisito de accesibilidad (`prefers-reduced-motion`, ver §24).
- **Respuesta antes que duración**: el feedback debe *empezar* en menos de 100ms tras la acción del usuario (percepción de instantaneidad); la duración total de la animación puede ser algo mayor, pero el inicio no.
- **Nunca bloquear la siguiente acción**: el usuario debe poder pasar la página 2 mientras la animación de la página 1 todavía termina — el "juice" no debe introducir latencia artificial percibida como lentitud.
- **Un evento, un feedback**: evitar apilar sonido + háptica + tres animaciones distintas para la misma micro-acción. La sobre-estimulación es tan mala como la ausencia de feedback (fatiga sensorial, especialmente en sesiones de lectura largas).
- **Coherencia de "vocabulario"**: el mismo tipo de acción (ej. "confirmar") siempre suena y se anima igual en toda la app. Esto es consistencia (heurística #4 de Nielsen, §29) aplicada a lo sensorial.

### 14.4 Dónde SÍ conviene concentrar el "juice" (mayor retorno emocional, menor riesgo de distraer)

1. Selección de volumen (hover/tap con glow del color propio del volumen).
2. Apertura de un capítulo nuevo (pequeña ceremonia de transición, tipo "portada de episodio").
3. Fin de capítulo (un momento de cierre reconocible — sonido suave + posible CTA hacia el siguiente capítulo).
4. Activar/desactivar audio (icono con feedback claro de estado).
5. Micro-interacciones del Hero (CTA con hover vivo, ya que es la pieza más "promocional" del sitio).

### 14.5 Dónde NO conviene (riesgo alto de romper inmersión)

1. El cambio de página dentro de un mismo capítulo — debe ser el gesto más "silencioso" de la app.
2. Zoom — cualquier feedback sonoro/háptico aquí se siente intrusivo porque el usuario lo repite constantemente.
3. Scroll en modo cascada — un gesto continuo no debe generar eventos discretos de feedback (evitar "vibración por cada centímetro de scroll").

**PROPUESTO** — Este framework de "capas de feedback" debe registrarse como parte del design system (§21) antes de implementar, para que cualquier IA o desarrollador que construya un componente nuevo sepa a qué capa pertenece y qué intensidad usar, en vez de decidirlo componente por componente de forma inconsistente.

**DECIDIDO** — El sistema de sonido/háptica será **hecho a medida**, no una librería de terceros. Consecuencias directas para el diseño:
- Al no depender de presets de una librería, las capas de §14.2 (intensidad, duración, cuándo sí/cuándo no) son la especificación real que reemplaza esos presets — deben tratarse como requisito funcional, no como sugerencia estética.
- El propio equipo controla el catálogo de sonidos/patrones hápticos: se recomienda mantenerlo deliberadamente pequeño desde el inicio (un set mínimo de eventos: click, swoosh de transición de capítulo, confirmación, cierre de capítulo) en vez de crecerlo por componente sobre la marcha, para no perder la coherencia de vocabulario sensorial (§22, regla 12).
- Al ser a medida, el toggle global de apagado (§14.3) y el respeto de `prefers-reduced-motion`/reduce-sonido deben implementarse explícitamente — no vienen "gratis" de una librería con esa opción incorporada.

---

## 15. Responsive design

Diseñado desde el inicio para desktop, laptop, tablet y smartphone — no una versión desktop reducida.

**Puntos críticos a resolver en diseño, no en código**:

| Aspecto | Consideración |
|---|---|
| Orientación | E.C.A. es horizontal; en móvil vertical esto implica página rotada o página ajustada al ancho con menor tamaño de detalle — decisión de UX explícita, no un detalle técnico menor (ver §30, riesgo crítico) |
| Controles táctiles | Zonas de tap ≥ 44×44px (ver WCAG 2.5.5, §24) |
| Modo cascada | Debe ser fluido en scroll largo — requiere lazy loading agresivo (§19) |
| Pantalla completa | En iOS Safari, "pantalla completa" real tiene limitaciones — evaluar en implementación |
| Rendimiento | Imágenes grandes en redes móviles son el mayor riesgo de abandono — ver §19 |

**DECIDIDO** — En móvil, el modo por defecto es **cascada (vertical)** (confirmado también en §9). Esto mitiga parte de la tensión estructural: en vez de forzar una página horizontal completa dentro de una pantalla vertical (que exigiría zoom/pan constante en modo página), el usuario hace scroll continuo y cada página horizontal se ajusta al ancho del viewport.

**PENDIENTE (todavía abierto, aunque de menor severidad tras esta decisión)**: con el ancho de página horizontal ajustado al ancho angosto de un teléfono, el detalle del arte se reduce proporcionalmente (una página pensada para verse ancha en desktop se ve más "chica" en alto en móvil). Falta decidir si esto se compensa con: (a) permitir zoom manual dentro del modo cascada, (b) recortes/composiciones alternativas por página para móvil (esfuerzo editorial extra), o (c) aceptar la reducción de detalle como trade-off consciente del formato horizontal en pantallas verticales. Ver seguimiento en §30.

---

## 16. Progreso de lectura (sin cuentas)

**DECIDIDO** — Sin cuentas de usuario en esta etapa. Guardar localmente: último volumen, último capítulo, última página. Debe existir "Continuar leyendo" sin login.

**PROPUESTO** — Usar `localStorage` para el MVP (simple, suficiente para un solo valor de progreso "actual"). Migrar a `IndexedDB` solo si se agrega historial extendido (ej. progreso por capítulo, no solo el último). No sobre-construir esto para el MVP.

**Riesgo a documentar**: `localStorage` se pierde si el usuario limpia datos del navegador o cambia de dispositivo. Es una limitación aceptada conscientemente mientras no haya cuentas — debe comunicarse en la UI de forma honesta si el usuario intenta "continuar" y no hay nada guardado (ver copy de empty state, §23).

---

## 17. Administración

Un solo publicador (el creador). No se necesita CMS empresarial.

**PROPUESTO — comparación de enfoques**:

| Enfoque | Ventajas | Desventajas | Cuándo tiene sentido |
|---|---|---|---|
| **Panel `/admin` con UI** | No requiere tocar archivos/código para publicar; más rápido para tareas repetitivas (subir páginas, reordenar); reduce errores de formato | Más superficie de código a mantener y asegurar (auth, validación de subida); mayor esfuerzo de MVP | Si se van a publicar capítulos con frecuencia y el creador no quiere depender de un editor de texto/terminal |
| **Estructura de archivos + configuración** (editar `metadata.json`, subir PNGs a carpetas) | Cero superficie de ataque adicional; el contenido ya vive versionado y portable (§18); más rápido de construir en MVP | Requiere comodidad mínima con archivos/JSON; más fácil cometer errores de formato sin validación; reordenar páginas es manual | Si la cadencia de publicación es baja/moderada y el creador puede tolerar un flujo semi-técnico |

**RECOMENDACIÓN PROPUESTA**: empezar por **archivos + configuración** para el MVP (§26), y evolucionar a un panel `/admin` mínimo en V1 **solo si** la fricción real de editar archivos se vuelve un problema medible. Construir un admin panel completo antes de validar la cadencia de publicación es la definición de sobre-ingeniería prematura (ver §30).

Si se construye `/admin`, capacidades mínimas: crear/modificar volumen, banner, portada, color, crear capítulo, subir páginas, reordenar páginas, portada de capítulo, metadatos, publicar/despublicar, eliminar.

---

## 18. Contenido basado en archivos

```text
content/
└── volumes/
    ├── volume-01/
    │   ├── metadata.json
    │   ├── banner.png
    │   ├── cover.png
    │   └── chapters/
    │       ├── 01/
    │       │   ├── metadata.json
    │       │   ├── cover.png
    │       │   └── pages/
    │       │       ├── 001.png
    │       │       ├── 002.png
    │       │       └── 003.png
    │       └── 02/
    └── volume-02/
```

**Evaluación**:

| Criterio | Evaluación |
|---|---|
| Escalabilidad | Buena hasta cientos de páginas; con miles de imágenes, listar/leer carpetas en cada build puede volverse lento — mitigable con un índice generado (`manifest.json`) en build time. |
| Facilidad de edición | Alta si el flujo es archivos+config (§17); requiere disciplina de nomenclatura (`001.png`, no `1.png`, para orden lexicográfico correcto). |
| Rendimiento | Depende enteramente de cómo se sirvan las imágenes (§19), no de esta estructura en sí. |
| Deployment | Si el contenido pesa mucho (cientos de MB de PNG), no debe vivir en el mismo repo de código — ver almacenamiento. |
| Almacenamiento | **PENDIENTE crítico**: PNGs de páginas de cómic a resolución de impresión/detalle pueden pesar varios MB cada una. Cientos de páginas = varios GB. Esto **no debe** vivir en un repositorio git tradicional sin Git LFS o similar, y probablemente no debe servirse desde el mismo host que el código de la app. Ver almacenamiento como decisión pendiente en §27. |
| Seguridad | Bajo riesgo si son archivos estáticos servidos de solo lectura; el riesgo real está en el panel de subida (si existe), no en la estructura en sí. |
| Compatibilidad con backend futuro | Alta — esta estructura se puede migrar a una base de datos + object storage (S3-like) sin cambiar el modelo conceptual (§2), solo la capa de almacenamiento físico. |
| Migración | Viable si desde el día 1 el `metadata.json` es la fuente de verdad del orden/relaciones, no el nombre de archivo o la posición en carpeta únicamente. |

**PROPUESTO** — Generar un `manifest.json` en build/deploy time que indexe todos los volúmenes/capítulos/páginas con sus dimensiones (ancho/alto), para que el frontend nunca tenga que "descubrir" la estructura en tiempo real ni adivinar el aspect ratio de una página antes de cargarla (ver §8, §20).

---

## 19. Rendimiento de imágenes

**Diferencia clave — no deben confundirse**:

- **Archivo fuente**: el PNG original, en la resolución de trabajo del creador. Vive en `content/`, es la verdad editorial, nunca se sirve directo al navegador si se puede evitar.
- **Archivo servido al usuario**: una o más versiones derivadas, optimizadas para el contexto de entrega (dispositivo, ancho de pantalla, red).

**PROPUESTO**:
- Generar automáticamente derivados en **WebP (y AVIF si el pipeline lo permite)** en build/deploy, conservando el PNG como fuente. Fallback a PNG solo si el navegador no soporta los formatos modernos (cada vez menos relevante en 2026, pero validar).
- Generar **thumbnails** para grids de volumen/capítulo — nunca cargar la imagen de página completa para una miniatura.
- **Lazy loading** en modo cascada (cargar páginas cercanas al viewport, no todo el capítulo de una vez).
- **Precarga** de la página N+1 (y N-1) en modo página, para que el "pase de página" se sienta instantáneo — esto conecta directamente con el principio de "juiciness" de §14 (la percepción de fluidez es en sí un tipo de feedback).
- **CDN** para servir imágenes — casi obligatorio dado el peso esperado del contenido; queda como decisión de infraestructura pendiente (§27), pero la necesidad en sí no es opcional.

**Riesgo a documentar explícitamente**: sin esta capa de optimización, la app sería inutilizable en redes móviles — esto no es un "nice to have", es un requisito no funcional crítico dado que el contenido son ilustraciones densas.

---

## 20. Modelo de datos (conceptual)

```text
Volumen
├── id / slug
├── número
├── nombre
├── descripción
├── portada (ref. imagen)
├── banner (ref. imagen)
├── color_acento
├── estado (borrador | publicado)
├── orden
└── capítulos[]

Capítulo
├── id / slug
├── volumen_id (ref.)
├── número
├── título
├── descripción (opcional)
├── portada (ref. imagen)
├── fecha_publicación (opcional)
├── audio_id (opcional, ref.)
├── estado (borrador | publicado | próximamente)
└── páginas[]

Página
├── id
├── capítulo_id (ref.)
├── orden
├── imagen_fuente (ref. PNG)
├── imagen_servida[] (derivados: webp/avif, por tamaño)
├── ancho / alto (para reservar layout sin descargar)
└── es_doble_página (booleano, editorial — no inferido)

Hero
├── imagen
├── título
├── subtítulo (opcional)
├── descripción (opcional)
├── cta_principal { texto, destino }
├── cta_secundario { texto, destino }
└── destacado (opcional: volumen/capítulo)

Audio
├── id
├── archivo
├── tipo (música | efecto)
├── asociado_a (capítulo_id — v1; página/evento — futuro)
└── loop (booleano)

Configuración del lector (por usuario, local)
├── modo_lectura (página | cascada)
├── audio_activado (booleano)
├── volumen_audio
├── reducir_movimiento_y_sonido (booleano) ← toggle global de §14.3
└── progreso { volumen_id, capítulo_id, página_id }
```

Este modelo es conceptual, no un esquema de base de datos final — pero fija qué información necesita cada entidad, que es lo que se pidió.

---

## 21. Experiencia visual e identidad

Pendiente de referencias visuales del creador. Cuando se reciban, deben usarse como fuente de principios (composición, paleta, tipografía, contraste, densidad, estilo de navegación, animación, personalidad) — **nunca copiados literalmente**.

**PROPUESTO** — Documentar, apenas existan esas referencias, un mini design system que incluya explícitamente:
- Paleta base (neutros para UI) + paletas de acento por volumen (§5).
- Escala tipográfica (mínimo: display/hero, títulos de sección, cuerpo, UI/labels).
- Tabla de "capas de feedback" de §14.3 como parte formal del sistema, no como nota aparte.
- Tokens de motion (duración/easing estándar) para que las animaciones sean consistentes entre componentes.

---

## 22. Filosofía de diseño (reglas)

1. El arte es protagonista; la UI es su marco, nunca su competencia.
2. La interfaz de lectura desaparece cuando no se necesita.
3. El color de cada volumen tiene valor narrativo/identitario, usado con disciplina (§5).
4. La navegación es intuitiva antes que original.
5. La experiencia se siente audiovisual, no como un visor de archivos.
6. No debe parecer un visor de PDF ni un dashboard administrativo.
7. El móvil es un ciudadano de primera clase, no una adaptación tardía.
8. Toda animación y todo feedback sensorial tiene un propósito y una capa asignada (§14) — nada "porque se ve bien".
9. La accesibilidad se decide junto con el diseño, no después (§24).
10. El rendimiento es parte de la experiencia de lectura, no un tema de infraestructura aparte (§19).
11. **(añadida)** Todo feedback multisensorial (sonido, háptica, animación) es silenciable con un solo gesto — el usuario nunca queda "atrapado" en efectos que no pidió.
12. **(añadida)** La consistencia de vocabulario visual y sensorial (mismo gesto = misma respuesta en toda la app) prevalece sobre la novedad puntual de un componente.

---

## 23. Voz y tono / Guía de UX Writing

*(Aplicando el marco de copy solicitado: claro, conciso, consistente, útil, humano.)*

### 23.1 Tono general de E.C.A.

**PENDIENTE**: el tono de voz de marca (formal / cómplice / irónico / cinematográfico) depende del tono narrativo del propio cómic, que el creador conoce y este documento no debe inventar. Se proponen placeholders neutros abajo, marcados como ejemplo, no como copy final.

### 23.2 CTAs (patrón: verbo + resultado específico)

| Contexto | Copy propuesto (placeholder) | Nota |
|---|---|---|
| Hero, acción principal | "Empezar a leer" | Verbo + acción clara, no "Ver más" |
| Hero, acción secundaria | "Explorar volúmenes" | Específico sobre el destino |
| Continuar donde quedó | "Continuar leyendo — Vol. X, Cap. Y" | Muestra el destino exacto, reduce incertidumbre (heurística "recognition over recall", §29) |
| Activar audio | "Activar sonido" / "Silenciar" | Verbo de estado, no icono ambiguo sin texto accesible |

### 23.3 Estados vacíos (empty states)

Estructura: **qué es esto + por qué está vacío + cómo empezar**.

- Sin progreso guardado al pulsar "Continuar leyendo": *"Todavía no tienes una lectura en curso. Elige un volumen para empezar."* (con CTA directo al grid de volúmenes). Nunca un error técnico ("No data found").
- Capítulo marcado "próximamente" (§7): *"Este capítulo se está preparando. Vuelve pronto."* — honesto, sin fecha inventada si no hay fecha confirmada.

### 23.4 Confirmaciones (panel admin)

Patrón: acción clara en el botón, consecuencia explícita, nunca "OK/Cancelar" genéricos.

- Eliminar capítulo: *"¿Eliminar el Capítulo 3?"* + *"Esta acción no se puede deshacer."* + botones *"Eliminar capítulo"* / *"Cancelar"* (no "Sí"/"No").
- Despublicar volumen: *"¿Despublicar el Volumen II?"* + *"Dejará de ser visible para los lectores hasta que lo publiques de nuevo."* — aclara que no es destructivo, para no generar ansiedad innecesaria en una acción reversible.

### 23.5 Mensajes de error

Estructura: **qué pasó + por qué + cómo resolverlo**. Ejemplo (subida de página en admin): *"La imagen no se pudo subir. El archivo supera el tamaño máximo permitido (X MB). Comprime la imagen o divide el capítulo."* — nunca "Error al subir archivo" sin contexto accionable.

### 23.6 Tooltips y microcopy de controles del lector

Deben ser innecesarios para el 90% de usuarios (iconografía clara + patrones aprendidos) y existir solo como refuerzo accesible (ver `aria-label`, §24), no como explicación indispensable.

### 23.7 Nota de localización

Si en el futuro se traduce la app: los CTAs con destino dinámico ("Continuar leyendo — Vol. X, Cap. Y") deben diseñarse desde el inicio con interpolación de variables, no como strings concatenados a mano, para evitar reordenamientos rotos en otros idiomas.

---

## 24. Accesibilidad

No es una ocurrencia posterior — se decide junto con cada componente.

### 24.1 Checklist mínimo (adaptado de WCAG 2.1 AA a este producto)

**Perceptible**
- [ ] Toda imagen decorativa (glows, texturas de fondo) con `alt=""`; toda imagen de contenido (portadas, banners) con alt descriptivo real.
- [ ] Contraste ≥ 4.5:1 en texto de UI sobre fondo, incluyendo texto sobre color de acento de volumen (§5) — el color narrativo no exime del contraste.
- [ ] `prefers-reduced-motion` respetado: si está activo en el sistema del usuario, desactivar automáticamente transiciones no esenciales y sugerir el toggle de §14.3.

**Operable**
- [ ] Lector 100% operable por teclado: siguiente/anterior página, zoom, pantalla completa, abrir/cerrar controles.
- [ ] Sin trampas de foco en modales (confirmaciones de admin, overlay de "activar sonido").
- [ ] Objetivos táctiles ≥ 44×44px en controles del lector (crítico en móvil, §15).
- [ ] Foco visible siempre, incluso cuando la UI del lector está "oculta" (§11) — el foco de teclado no debe desaparecer con el chrome visual.

**Comprensible**
- [ ] `lang` correcto en el HTML.
- [ ] Errores de formularios del admin descritos en texto, no solo con color.
- [ ] Etiquetas visibles en todos los campos del panel admin (nunca solo placeholder como label).

**Robusto**
- [ ] Componentes custom del lector (slider de progreso, menú de configuración) con roles ARIA correctos.
- [ ] Cambios de estado dinámicos (ej. "audio activado") anunciados a lectores de pantalla vía `aria-live` o `role="status"`.

### 24.2 Caso especial: navegación alternativa al gesto

El pinch-to-zoom y el swipe (§10) no son accesibles para todos los usuarios. **DECIDIDO por principio, no solo por cumplimiento**: toda acción gestual debe tener un equivalente por botón/teclado (zoom in/out con botones visibles, cambio de página con flechas visibles) — el gesto es un atajo, no el único camino.

---

## 25. Seguridad

Contexto: lectura pública, publicación restringida a una sola persona.

| Riesgo | Mitigación propuesta |
|---|---|
| Acceso no autorizado al panel admin | Autenticación simple pero real (no "seguridad por oscuridad" de una URL no listada) — método concreto queda **PENDIENTE** (§27) |
| Subida de archivos maliciosos (si hay panel de subida) | Validar tipo MIME real (no solo extensión), límite de tamaño, regenerar el archivo (re-encode) en vez de servir el binario subido tal cual |
| Nombres de archivo / rutas | Sanitizar nombres, nunca usar input del usuario directo como ruta de sistema de archivos |
| Exposición de archivos no publicados | Contenido en estado "borrador" no debe ser accesible por URL directa aunque no esté enlazado (evitar "seguridad por oscuridad") |
| XSS | Sanitizar cualquier campo de texto que se renderice (descripciones, títulos) si se permite HTML; preferible: solo texto plano o markdown controlado |
| CSRF | Relevante solo si el admin usa sesiones con cookies — aplicar tokens estándar si es el caso |
| Autenticación futura (multi-admin, cuentas de lectores) | No se diseña ahora; el modelo de datos (§20) no debe bloquear agregarla después |
| Abuso general | Rate limiting básico en endpoints de escritura (admin) y en cualquier endpoint público que consulte progreso o estadísticas, si existieran |

**Postura explícita**: no se diseña seguridad de nivel empresarial para el MVP, pero cada riesgo de la tabla es real y debe tener al menos una mitigación mínima antes de publicar el panel admin — no después.

---

## 26. MVP / V1 / Futuro

### MVP (mínimo para publicar y validar)
- Landing con Hero estático (sin rotación) + grid de volúmenes.
- Página de volumen con lista de capítulos.
- Comic Reader: modo página + modo cascada, zoom básico, navegación por teclado/táctil, pantalla completa.
- Chrome de UI auto-ocultable (§11).
- Progreso local ("continuar leyendo") vía `localStorage`.
- Contenido gestionado por archivos + configuración (§17), sin panel admin.
- Imágenes optimizadas (derivados WebP + lazy loading) — no negociable, ver §19.
- Accesibilidad básica: teclado, contraste, alt text, reduced motion.
- Feedback sensorial de capa "UI" (§14.2) en su versión mínima: micro-animaciones de botones y transición de apertura de capítulo. Sonido y háptica pueden diferirse a V1 si el tiempo aprieta, **pero el toggle global de apagado debe existir desde el MVP** si se agrega cualquier sonido, aunque sea mínimo.

### V1
- Panel `/admin` (solo si la fricción de archivos+config resulta real, §17).
- Audio de capítulo completo (música + SFX de interfaz) con las capas de §14.
- Rotación de Hero.
- Estado "próximamente" para capítulos anunciados.
- Refinamiento de accesibilidad a nivel AA completo con auditoría formal (§29).

### Futuro
- Cuentas de lectores (progreso multi-dispositivo, favoritos).
- Comunidad (comentarios, reacciones).
- Analíticas de lectura.
- Audio asociado a página/evento en vez de solo a capítulo.
- CDN/infraestructura dedicada a escala si el catálogo crece mucho.

Cada ítem de V1/Futuro existe aquí porque conecta con una necesidad ya declarada en el documento (no se agregó nada "porque sería interesante").

---

## 27. Decisiones pendientes (Open Questions)

| Tema | Pendiente de definir |
|---|---|
| Framework/stack técnico | No decidido — este documento es agnóstico a stack a propósito |
| Hosting | No decidido |
| Almacenamiento de imágenes (repo vs. object storage) | No decidido — crítico dado el peso esperado (§18) |
| CDN | No decidido, pero la necesidad en sí no es opcional (§19) |
| Autenticación del admin | No decidido (método concreto) |
| Formato final de distribución de imágenes | WebP/AVIF propuesto (§19), no confirmado |
| Sistema/librería de audio | No decidido |
| Diseño visual final | Pendiente de referencias del creador (§21) |
| Tipografía | No decidida |
| Dominio | No decidido |
| Analíticas | No decidido si se incluyen, ni cuáles |
| Paleta de color por volumen (II en adelante) | No decidida — Volumen I ya definido: `#FF9EB6` (§5) |
| Tono de voz de marca / copy final | No decidido (§23) |
| Detalle de página horizontal reducido en modo cascada móvil | Parcialmente mitigado (default = cascada, §15), pero el trade-off de detalle visual sigue sin resolverse — ver §30 |
| Cadencia real de publicación (para justificar o no un admin panel) | No decidido, depende del creador |

Nada de esta lista debe tratarse como decidido en ninguna implementación futura sin volver a este documento.

---

## 28. Decision Log (ADR)

```text
DECISIÓN: Modelo jerárquico Volumen → Capítulo → Página
Estado: DECIDIDO
Fecha: (fecha de creación de este documento)
Contexto: Se necesita una estructura que escale sin reconstrucción y que
          mapee naturalmente a URLs, progreso de lectura y futura expansión.
Opciones consideradas: estructura plana de "cómics sueltos" vs. jerarquía
          temporada/episodio.
Decisión: jerarquía Volumen/Capítulo/Página.
Razón: refleja cómo se produce y consume el contenido; permite identidad
       visual por volumen (§5) y progreso granular (§16).
Consecuencias: todo el modelo de datos, rutas y admin heredan esta jerarquía.
```

```text
DECISIÓN: Sin cuentas de usuario en el MVP
Estado: DECIDIDO
Contexto: Publicador único, catálogo pequeño, prioridad en lanzar rápido.
Opciones consideradas: cuentas desde el inicio vs. progreso local sin cuenta.
Decisión: progreso local (localStorage) sin cuentas.
Razón: reduce superficie técnica y de seguridad; las cuentas no son
       necesarias para la propuesta de valor central (leer y fascinarse).
Consecuencias: el progreso no persiste entre dispositivos; documentado como
       limitación aceptada (§16), no como omisión accidental.
```

```text
DECISIÓN: PNG como formato fuente, no como formato servido
Estado: DECIDIDO
Contexto: El creador trabaja en PNG; servir PNG directo perjudicaría
          rendimiento móvil.
Opciones consideradas: servir PNG directo vs. generar derivados optimizados.
Decisión: PNG se conserva como archivo fuente; se generan derivados
          (WebP/AVIF) para servir.
Razón: separa la necesidad editorial (calidad de trabajo) de la necesidad
       de distribución (rendimiento).
Consecuencias: se necesita un pipeline de generación de derivados en
       build/deploy (§19), pendiente de definir técnicamente.
```

```text
DECISIÓN: Enfoque de administración inicial
Estado: PROPUESTO (no decidido por el creador todavía)
Contexto: Un solo publicador; se evaluaron panel admin vs. archivos+config.
Opciones consideradas: ver tabla comparativa en §17.
Decisión propuesta: empezar con archivos + configuración en el MVP.
Razón: menor superficie de seguridad, más rápido de construir, valida
       cadencia real de publicación antes de invertir en UI de admin.
Consecuencias si se aprueba: el MVP no depende de autenticación robusta
       de un panel web; V1 puede introducir `/admin` si se justifica.
```

```text
DECISIÓN: Color de acento del Volumen I
Estado: DECIDIDO
Contexto: Se necesitaba al menos un valor real para validar el sistema de
          color por volumen (§5) más allá de placeholders.
Decisión: `#FF9EB6` para el Volumen I.
Razón: definido por el creador.
Consecuencias: debe validarse contraste AA (§24) antes de usarse como
       color de texto; recomendado como acento/borde/glow, no como fondo
       de superficies de lectura ni texto de cuerpo. Volúmenes II+ siguen
       pendientes.
```

```text
DECISIÓN: Modo de lectura por dispositivo, no memorizado por usuario
Estado: DECIDIDO
Contexto: §9 dejaba abierto si un cambio manual de modo debía recordarse.
Opciones consideradas: memorizar preferencia del usuario vs. siempre
          aplicar el default del dispositivo detectado.
Decisión: siempre se respeta el default por dispositivo (página en
       desktop/laptop, cascada en móvil); no se memoriza.
Razón: decisión del creador — prioriza consistencia predecible entre
       sesiones/dispositivos sobre personalización.
Consecuencias: el modo de lectura no debe leerse de localStorage; se
       recalcula en cada carga según el dispositivo.
```

```text
DECISIÓN: Volumen y estado de audio memorizados juntos
Estado: DECIDIDO
Contexto: §12 dejaba abierto si el volumen de audio se memoriza.
Decisión: sí, junto con el estado activado/desactivado, en la misma
       escritura de configuración local (§20).
Razón: decisión del creador — evita fricción repetida de reconfigurar
       audio en cada visita.
Consecuencias: el modelo de datos de "Configuración del lector" (§20)
       trata volumen + estado on/off como una unidad atómica.
```

```text
DECISIÓN: Sonido y háptica hechos a medida (no librería de terceros)
Estado: DECIDIDO
Contexto: §14 dejaba abierta la elección entre librería y solución propia.
Decisión: implementación a medida.
Razón: decisión del creador.
Consecuencias: las reglas de §14.2–§14.3 (capas, intensidad, toggle
       global, catálogo mínimo de eventos) pasan de ser guía de diseño a
       especificación funcional obligatoria, porque no hay un preset de
       librería que las resuelva por defecto.
```

```text
DECISIÓN: Modo cascada como default en móvil
Estado: DECIDIDO (confirmado; antes era propuesto en §9/§15)
Contexto: tensión entre formato de página horizontal y pantallas móviles
       verticales (§30).
Decisión: en móvil, el reader abre siempre en modo cascada.
Razón: decisión del creador; también es el gesto más natural en móvil
       (scroll vertical) y evita forzar pan/zoom constante de una página
       horizontal completa en modo página.
Consecuencias: mitiga pero no resuelve por completo la pérdida de detalle
       de una página horizontal mostrada angosta en móvil — ese trade-off
       queda registrado como pendiente de menor severidad (§27, §30).
```

---

## 29. Marco de revisión UX/UI (proceso repetible, no evento único)

*(Este marco debe reaplicarse antes de cada release relevante — landing, reader, admin — no solo una vez al final.)*

### 29.1 Heurísticas de Nielsen — checklist a repetir por pantalla

| # | Heurística | Pregunta clave para E.C.A. |
|---|---|---|
| 1 | Visibilidad del estado del sistema | ¿El usuario sabe si una página está cargando, si el audio está activo, en qué página/capítulo está? |
| 2 | Coincidencia con el mundo real | ¿"Volumen"/"Capítulo" se entienden sin explicación? ¿Los iconos de zoom/audio son reconocibles? |
| 3 | Control y libertad del usuario | ¿Puede salir del modo pantalla completa, cancelar una acción de admin, volver atrás sin perder el progreso? |
| 4 | Consistencia y estándares | ¿El mismo gesto siempre hace lo mismo entre volúmenes distintos con distinto color de acento? |
| 5 | Prevención de errores | ¿El admin puede subir un archivo inválido sin aviso previo? ¿Se puede publicar un capítulo sin páginas? |
| 6 | Reconocer antes que recordar | ¿"Continuar leyendo" muestra el destino exacto (§23.2) en vez de obligar a recordar dónde se quedó? |
| 7 | Flexibilidad y eficiencia | ¿Hay atajos de teclado para lectores frecuentes sin confundir a los nuevos? |
| 8 | Diseño estético y minimalista | ¿Cada control visible en el reader se está ganando su lugar, o compite con el arte (§1, §11)? |
| 9 | Recuperación de errores | Si falla la carga de una página, ¿el mensaje explica qué pasó y qué hacer (§23.5)? |
| 10 | Ayuda y documentación | ¿Los controles del reader se entienden sin necesitar ayuda (§23.6)? |

### 29.2 Auditoría de accesibilidad

Reutilizar el checklist completo de §24 como el criterio formal de paso/no paso antes de cada release. No es opcional para el reader, que es la superficie de mayor uso.

### 29.3 Flujos críticos a auditar explícitamente

1. **Landing → Hero CTA → primera página leída** (flujo de conversión, el más importante del sitio).
2. **Home → Volumen → Capítulo → Reader → fin de capítulo → siguiente capítulo** (flujo de retención).
3. **Reader en móvil, orientación vertical, contenido horizontal** (flujo de mayor riesgo, ver §30).
4. **Admin: subir y publicar un capítulo completo** (flujo operativo del único usuario interno).

Para cada uno, documentar fricción por paso con la tabla de severidad (0 = no es problema, 4 = catastrófico) igual que en §30.

### 29.4 Carga cognitiva

- Landing: ¿cuántas decisiones simultáneas se le piden al visitante en el primer scroll? Objetivo: una decisión clara (leer) antes que exploración.
- Reader: los controles ocultos por defecto (§11) existen precisamente para mantener la carga cognitiva en cero durante la lectura.
- Admin: agrupar campos relacionados (metadatos de capítulo vs. archivos de páginas) en vez de un formulario largo plano.

---

## 30. Auto-crítica del concepto (Design Critique aplicado a este documento)

*(Aplicando el marco de primera impresión → usabilidad → jerarquía → consistencia → accesibilidad, esta vez sobre el concepto de producto completo, no sobre una pantalla.)*

### Impresión general
El concepto es sólido y tiene un principio rector claro y consistente ("el arte manda"), lo cual es inusualmente raro y valioso como ancla de decisiones. El mayor riesgo no es de visión, sino de **alcance**: hay suficientes ideas (streaming, audio, juiciness, admin) como para que el MVP se infle si no se disciplina con la sección 26.

### Hallazgos

| Hallazgo | Severidad | Recomendación |
|---|---|---|
| Formato horizontal de página vs. pantallas móviles verticales | 🟡 Moderado (bajado de crítico) | Mitigado por la decisión de usar cascada como default en móvil (§9, §15): resuelve el problema de navegación/gesto, pero **no** resuelve que el detalle del arte se reduce al ajustar una página horizontal a un ancho angosto. Queda pendiente decidir si se compensa con zoom manual, composiciones alternativas para móvil, o se acepta como trade-off consciente (§27). |
| Ambición de "juiciness" sin límite definido en el prompt original | 🟡 Moderado | Resuelto en §14 con reglas explícitas de dónde sí/no aplicar feedback — pero requiere disciplina real en implementación para no convertir el reader en algo "ruidoso". Revisar contra §14.5 en cada nuevo componente. |
| Comparación con plataformas tipo streaming (§6) | 🟡 Moderado | Riesgo de importar patrones pensados para catálogos masivos (recomendaciones, múltiples filas) a un catálogo pequeño y curado. Ya se acotó explícitamente en §6, pero es el punto donde más fácil se cuela sobre-ingeniería. |
| Panel `/admin` como posible sobreconstrucción temprana | 🟡 Moderado | Mitigado proponiendo archivos+config primero (§17, §26). Mantener esa secuencia; construir admin antes de validar cadencia de publicación sería invertir esfuerzo sin evidencia. |
| Peso de almacenamiento de PNGs de alta calidad | 🔴 Crítico (no resuelto, solo señalado) | Sin una decisión de almacenamiento/CDN (§27), el proyecto puede tropezar en el momento de publicar el primer volumen completo. Debe resolverse antes de escribir el pipeline de contenido, no después. |
| Audio + autoplay | 🟢 Menor (ya mitigado) | Correctamente anticipado en §12; solo requiere disciplina de implementación (gesto explícito antes de reproducir). |
| Posible inconsistencia entre "el arte manda" y controles de audio/zoom visibles | 🟢 Menor | Resuelto por el patrón de chrome auto-ocultable (§11); mencionar aquí solo para dejar registrada la tensión y confirmar que está resuelta a nivel de diseño. |

### Qué funciona bien
- El principio fundamental (§1) es citable y aplicable como criterio de decisión en cualquier disputa de diseño futura.
- La separación archivo fuente / archivo servido (§19) es exactamente el tipo de distinción que evita errores costosos de rendimiento.
- El marco de "capas de feedback" (§14) da un vocabulario compartido para que distintas IAs o desarrolladores implementen "juiciness" de forma consistente, en vez de cada uno inventando su propia intensidad.

### Prioridad de recomendaciones
1. **Tomar una decisión mínima de almacenamiento/CDN** — bloquea el pipeline de contenido; sigue siendo el riesgo crítico más urgente sin mitigar.
2. **Decidir cómo compensar (o aceptar) la pérdida de detalle** de una página horizontal en modo cascada móvil — ya no bloquea el diseño del reader (se decidió el modo por defecto), pero sí afecta la calidad de la experiencia de lectura en el dispositivo más usado probablemente.
3. **Mantener la disciplina de MVP de §26** frente a la tentación de construir admin panel, audio completo y rotación de Hero antes de validar lo esencial.
4. **Respetar §14.2–§14.3 como especificación, no como guía**, dado que el sonido/háptica será a medida (sin red de seguridad de una librería con defaults sensatos).

---

## 31. Roadmap

```text
FASE 0 — Diseño
  - Resolver tensión horizontal/vertical en móvil (§30)
  - Definir paleta y tipografía cuando lleguen referencias (§21)
  - Cerrar decisiones críticas de §27 marcadas como bloqueantes

FASE 1 — MVP
  - Landing + volúmenes + capítulos + reader (página/cascada) + progreso local
  - Contenido vía archivos + configuración
  - Optimización de imágenes y accesibilidad básica desde el día 1

FASE 2 — Publicación
  - Primer volumen completo publicado y validado con lectores reales
  - Medir fricción real de publicación (¿se necesita admin panel o no?)

FASE 3 — Experiencia audiovisual
  - Audio de capítulo con capas de feedback (§14)
  - Rotación de Hero, estados "próximamente"
  - Auditoría UX/UI formal completa (§29) antes de este salto de complejidad

FASE 4 — Comunidad / cuentas
  - Solo si hay evidencia de demanda; no se diseña por adelantado
```

---

## 32. Reglas para cualquier IA que use este documento como contexto

1. No inventar decisiones marcadas como **PENDIENTE** — proponer, nunca asumir.
2. No degradar una decisión marcada **DECIDIDO** sin señalarlo explícitamente y explicar por qué se cuestiona.
3. Toda propuesta nueva de feature debe justificar en qué sección de este documento se apoya (§2, §22, §26) — si no encaja en ninguna, marcarla como fuera de alcance o proponer añadirla aquí primero.
4. Todo componente de interfaz nueva debe declarar a qué capa de feedback pertenece (§14.2) y respetar §14.3.
5. Todo componente nuevo debe pasar, como mínimo, por el checklist de accesibilidad de §24 antes de considerarse terminado.
6. Este documento no contiene código ni un prompt de generación de código a propósito (regla del creador). Cualquier prompt de implementación debe construirse **a partir de** este documento, como un paso posterior y explícito.
