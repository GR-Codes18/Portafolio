---
name: Portafolio Gabriel Andre Romero Rosales
description: Riel de emisión — una placa espectral donde cada proyecto es una línea de emisión y SIGEP CODAINI es la línea doble de sodio.
colors:
  ground: "#131417"
  ground-deep: "#0f1013"
  surface: "#1a1c20"
  surface-2: "#21242a"
  line: "#343840"
  line-strong: "#4a4f59"
  bone: "#d9d3c6"
  bone-dim: "#c7c2b7"
  muted: "#a3a6ad"
  faint: "#8f939b"
  yellow: "#f2c94c"
  yellow-soft: "#f8dd8a"
  blue: "#7fb3d5"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(3.05rem, 13.2vw, 5.9rem)"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(2.6rem, 5.4vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(2.2rem, 3.5vw, 3.2rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.005em"
  group:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(1.7rem, 2.4vw, 2.15rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "0.005em"
  role:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 1.7vw, 1.4rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.14em"
  body:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  lede:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  action:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.01em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.16em"
rounded:
  square: "0px"
  dot: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "28px"
  section: "clamp(4.5rem, 8vw, 7.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.yellow}"
    textColor: "#16171a"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "#f7d569"
    textColor: "#16171a"
  button-primary-pending:
    backgroundColor: "rgba(242, 201, 76, 0.08)"
    textColor: "{colors.yellow-soft}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0 16px"
    height: "48px"
  button-outline:
    backgroundColor: "rgba(255, 255, 255, 0.015)"
    textColor: "{colors.bone}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0 20px"
    height: "48px"
  button-outline-pending:
    backgroundColor: "transparent"
    textColor: "{colors.faint}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0 16px"
    height: "48px"
  button-nav:
    backgroundColor: "{colors.yellow}"
    textColor: "#16171a"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0 16px"
    height: "42px"
  button-nav-pending:
    backgroundColor: "rgba(242, 201, 76, 0.08)"
    textColor: "{colors.yellow-soft}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0 16px"
    height: "42px"
  tech-tile:
    backgroundColor: "rgba(255, 255, 255, 0.012)"
    textColor: "{colors.bone}"
    rounded: "{rounded.square}"
    padding: "14px 12px"
    height: "112px"
---

# Design System: Portafolio Gabriel Andre Romero Rosales

## Overview

**Creative North Star: "El Riel de Emisión"**

El portafolio se comporta como una placa espectroscópica de instrumento: el fondo es carbón, la estructura son filetes de 1 px y retículas de medición, y cada proyecto se dibuja como una línea de emisión vertical que sube desde una línea base. SIGEP CODAINI es la línea doble de sodio —amarilla, más alta y más brillante— y por eso abre la placa principal. El resto de las líneas son colores espectrales propios de cada proyecto.

La tipografía hace el trabajo de masthead: Barlow Condensed en mayúsculas sostiene el nombre y los títulos de sección; Barlow conduce la lectura; JetBrains Mono rotula índices, placas, contadores y estados. El amarillo sodio se reserva para la acción primaria, la línea activa y las marcas pequeñas; el azul instrumento señala el rol y las líneas de datos. No hay tarjetas redondeadas, sombras duras ni decoración fuera del mundo de la placa.

Rechazos confirmados: la grilla genérica de tarjetas, el héroe centrado de plantilla y la barra lateral (sustituida por un navbar superior a pedido del propietario). El mundo referencia tableros de emisión con grano, retículas y brillos verticales; la versión construida usa CSS/SVG (grano `feTurbulence`, retículas, blooms) sin rasters.

**Key Characteristics:**
- Fondo carbón `#131417` con halo radial de sodio y retícula de instrumento.
- Filetes y bordes de 1 px; esquinas rectas en todo el sistema salvo marcadores circulares.
- Líneas de emisión verticales con bloom propio por proyecto; el espectro de cinco líneas ocupa todo el ancho de su panel.
- Placado reglado (placas de retrato, proyecto y esquemas) con etiquetas mono de 11 px.
- Movimiento contenido: subida de línea, entrada de placa y revelado por scroll; se desactiva con `prefers-reduced-motion`.

## Colors

Paleta carbón cálida de instrumento: neutros minerales, un amarillo sodio reservado y un azul de dato; los cinco matices de emisión viven en los datos de cada proyecto.

### Primary
- **Amarillo sodio** (`#f2c94c`): acción primaria, línea activa de SIGEP, contador activo, foco visible (`outline: 2px solid #f2c94c`) y selección de texto.
- **Sodio suave** (`#f8dd8a`): texto y marca sobre estados pendientes y acentos de baja intensidad.

### Secondary
- **Azul instrumento** (`#7fb3d5`): rol del hero, líneas de dato en esquemas y acentos fríos de la placa.

### Neutral
- **Carbón** (`#131417`): fondo del documento y del hero.
- **Carbón profundo** (`#0f1013`): superficies más hundidas y fondos de control (pistas de scroll, anillo interior de radios).
- **Superficie** (`#1a1c20`): placas, paneles y cabeceras de placa (gradientes de `#1c1f24` a `#15171a`).
- **Superficie 2** (`#21242a`): pisos internos de esquemas y chips.
- **Hueso** (`#d9d3c6`): tinta principal, títulos y nombres.
- **Hueso atenuado** (`#c7c2b7`): cuerpo de texto largo y descripciones.
- **Atenuado** (`#a3a6ad`): etiquetas mono, navegación inactiva y texto secundario.
- **Tenue** (`#8f939b`): índices, notas y estados pendientes.
- **Línea** (`#343840`): filetes de 1 px, bordes de placas y divisores.
- **Línea fuerte** (`#4a4f59`): bordes de botón outline, foco de controles y énfasis de filete.

### Named Rules
**The Sodium Doublet Rule.** El amarillo sodio pertenece a SIGEP CODAINI, a la acción primaria y a las marcas de estado activo; nunca se usa como fondo extenso ni como decoración genérica.

**The One Spectrum Rule.** Cada proyecto posee un único color de emisión definido en `src/data/projects.ts` (`#f2c94c` SIGEP, `#a78bfa` ERP, `#7fb3d5` CloudOps, `#58c9d6` Mercamax, `#f2995c` Vocales) y ese color se propaga a su línea, su bloom, su chip activo y su esquema; no se intercambian entre proyectos.

**The Hairline Instrument Rule.** La jerarquía se construye con filetes de 1 px, pasos tonales de superficie y etiquetas mono; cualquier bloque nuevo se apoya en bordes rectos y retícula, no en sombras ni radios.

## Typography

**Display / Body / Label-Mono Fonts:** Barlow Condensed (600/700/800) para display, titulares y grupos; Barlow (400/500/600) para cuerpo y acciones; JetBrains Mono (variable 100–800) para etiquetas, índices, contadores y estados. Las tres se autoalojan en `public/fonts/` en subsets latin.

### Hierarchy
- **Display** (Barlow Condensed 800, `clamp(3.05rem, 13.2vw, 5.9rem)`, línea 0.85, tracking `-0.015em`, mayúsculas): nombre en el hero, una sola vez en la página.
- **Headline** (Barlow Condensed 700, `clamp(2.6rem, 5.4vw, 4.5rem)`, línea 0.9, tracking `-0.01em`, mayúsculas): títulos de sección (`section-title`), con `text-wrap: balance`; la segunda línea suele ir en amarillo sodio.
- **Title** (Barlow Condensed 700, `clamp(2.2rem, 3.5vw, 3.2rem)`, línea 0.9): nombre del proyecto en su placa.
- **Group** (Barlow Condensed 700, `clamp(1.7rem, 2.4vw, 2.15rem)`, línea 0.98): título de grupo de herramientas.
- **Role** (Barlow Condensed 600, `clamp(1.15rem, 1.7vw, 1.4rem)`, tracking `0.14em`, mayúsculas, azul): rol debajo del nombre.
- **Lede / Body** (Barlow 400, 17 px / 1.62 para `section-lede` y hero; 16 px / 1.6 base; medidas máximas 38–58 ch): resumen, descripciones y párrafos; `text-wrap: pretty`.
- **Action** (Barlow 600, 15 px, línea 1.2): etiquetas de botones.
- **Label** (JetBrains Mono 500, 11 px, línea 1, tracking `0.16em`, mayúsculas): `micro-label`, cabeceras de placa, índices del espectro, contadores de grupo y etiquetas de estado. Ningún texto funcional baja de 11 px.

## Layout

Página única con secciones apiladas y navbar fijo de 68 px (`scroll-padding-top: 84px`). El contenedor máximo es de 1320 px con relleno lateral de 20 px, 32 px desde 640 px y 40 px desde 1024 px. Rejillas internas de 12 columnas: el hero reparte 7 columnas de texto y 5 de placa de retrato; las filas de herramientas usan 4 columnas de título/nota y 8 de mosaico; el perfil usa filas con índice y texto.

Ritmo vertical: `clamp(4.5rem, 8vw, 7.5rem)` por sección (`section-shell`) y separadores de 1 px entre secciones. El hero ocupa una altura de viewport con la placa de retrato dentro del primer pliegue en desktop ≥1024 px y debajo del resumen en móvil; el espectro de proyectos vive solo en la sección de proyectos. Puntos de ruptura observados: 640, 768, 1024 y reglas de compactación del hero para 1024–1279 px o alturas ≤820 px. Espaciados base: 8, 12, 18 y 28 px; las placas internas usan 16–32 px. En móvil la navegación se resuelve con un menú de pantalla completa que bloquea el scroll del cuerpo.

## Elevation & Depth

No hay sombras duras ni elevación en tarjetas genéricas: la profundidad viene de capas tonales, bordes de 1 px y sombras ambientales suaves solo bajo placas flotantes. El fondo suma halo radial de sodio, retícula de 40/32 px y grano fílmico fijo (`feTurbulence`, opacidad 0.075, `soft-light`). Las líneas de emisión añaden bloom vertical con desenfoque en su propio color; la placa de proyecto activa reinicia su entrada con `plate-in`.

**Shadow Vocabulary**
- `0 10px 24px -14px rgba(242, 201, 76, 0.45)` — halos del botón primario en reposo (hover: `0 14px 28px -14px rgba(242, 201, 76, 0.55)`).
- `0 12px 30px -22px rgba(0, 0, 0, 0.9)` — cabecera fija al hacer scroll.
- `14px 22px 44px -24px rgba(0, 0, 0, 0.85)` — placa de retrato.
- `10px 16px 34px -24px rgba(0, 0, 0, 0.9)` — placa de proyecto.

## Shapes

Geometría recta de instrumento: radio 0 en botones, placas, chips, tiles y paneles; el único círculo (`50%`) aparece en marcadores de punto y retículas de esquema. Los bordes son de 1 px en `line` o `line-strong`; el estado pendiente usa borde discontinuo (`dashed`) en el color de la acción. Los cortes de esquina de la placa de retrato son marcas en L de 1 px. Los esquemas internos se construyen con líneas, barras, pastillas rectangulares y retículas, nunca con capturas falsas.

## Components

**Buttons.** Rectangulares, `min-height: 48px`, padding `0 20px`, icono de 18 px y etiqueta Barlow 600 de 15 px. Primario: fondo amarillo sodio, texto `#16171a`; hover `#f7d569` con `translateY(-2px)`. Outline: fondo blanco al 1.5 %, borde `line-strong`, texto hueso; hover al 5.5 % con borde hueso. Pendiente (`.is-pending`): `<span>` no interactivo con borde discontinuo, fondo amarillo al 8 % (primario) o transparente (outline), tag mono `pendiente` de 11 px con cuadrito; no reacciona a hover. Foco visible: contorno amarillo de 2 px con offset de 3 px.

**Navbar.** Cabecera fija de 68 px con fondo `rgba(19, 20, 23, 0.82)` y desenfoque (al hacer scroll: `rgba(16, 17, 20, 0.94)` y sombra), borde inferior de 1 px; monograma `GAR` con barra de emisión, enlaces mono de 11 px (altura mínima 44 px) con subrayado activo amarillo, CTA de email compacto (42 px) desde 640 px, hairline de progreso de scroll en el borde inferior y botón de menú de 44×44 px en móvil. El menú móvil es una capa de pantalla completa `menu-in` con índices `01–05`, bloqueo de scroll y cierre con Escape.

**Hero.** Nombre en display como primer texto (sin punto final), rol azul con marca de línea, resumen de 53 ch y dos acciones: WhatsApp (primario activo) y LinkedIn (outline activo); el CTA de email vive en el navbar y GitHub abre la sección de proyectos. A la derecha, placa de retrato 4:5 (máx. 360 px) con cabecera `PLACA 00 - RETRATO` y ubicación, retícula de instrumento, monograma `GAR`, estado `FOTO PENDIENTE` cuando `photoUrl` es `null` y pie `00 — RETRATO`. No hay cinta de índice debajo del hero: el espectro se muestra una sola vez, en la sección de proyectos.

**Spectrum rail.** Gráfica interactiva de cinco líneas sobre línea base con índices `01–05`, alturas y colores por proyecto; la línea activa ilumina su nombre en amarillo y actualiza `aria-pressed`. Cada línea tiene un bloom vertical de su color. Las columnas se calculan con `--project-count` y reparten todo el ancho del panel en escritorio y móvil (sin scroll horizontal); en pantallas pequeñas el nombre ajusta su tamaño con `clamp(11px, 3.6vw, 14px)`. La misma paleta se ecoa en las líneas verticales de la placa de retrato y en el campo espectral de contacto.

**Project plate.** Placa reglada con borde de 1 px, línea superior en el color del proyecto y cabecera `PLACA NN / 05`, badge de categoría, `LÍNEA NN`, nombre, descripción, viñetas con marca cuadrada, chips de stack, enlaces de repositorio/demo (estado `URL pendiente` si son `null`), esquema técnico referencial a la derecha (`ESQUEMA · …`, `PLACA NN`) y navegación anterior/siguiente con envoltura circular. Sobre la sección, la acción outline `Ver GitHub` abre el perfil; reinicia la animación `plate-in` al cambiar de proyecto.

**Tech tile.** Mosaico de 27 herramientas en cuatro grupos (Backend 08, Frontend y pruebas 09, Bases de datos, cloud y móvil 08, Flujo de trabajo con IA 02). Cada grupo muestra título y contador `NN piezas` en la misma línea y una nota breve; cada tile (mín. 112 px) lleva icono SVG local de 28 px en un recuadro de 46 px (`#1e2126`, borde `#3c414a`) y nombre en Barlow; hover con desplazamiento de 2 px del icono.

**Focus rows.** Tres filas de perfil con índice mono amarillo `01–03`, título en Barlow Condensed y un párrafo; separadas por filetes de 1 px.

**Contact & Footer.** Cierre a dos columnas con titular en amarillo, lede y cuatro acciones: Escribir por email (primario), Escribir por WhatsApp, Ver GitHub y Ver LinkedIn (outline); el icono de WhatsApp es SVG inline en `currentColor`, sin verde de marca. Campo de líneas espectrales tenues al fondo (velado con máscara en móvil). Footer sobre `#101114` con monograma, nota de stack, navegación repetida y botón de volver arriba.

## Do's and Don'ts

### Do:
- **Do** reservar el amarillo sodio (`#f2c94c`) para la acción primaria, SIGEP, estados activos, foco y selección.
- **Do** usar el color de emisión del proyecto (`lineColor`) en su línea, bloom, chip activo y esquema.
- **Do** construir estructura con filetes de 1 px (`#343840` / `#4a4f59`), pasos tonales de superficie y etiquetas mono de 11 px.
- **Do** mantener las esquinas en 0 y los botones con altura mínima de 48 px (42 px en el CTA del navbar).
- **Do** mostrar estados pendientes honestos con borde discontinuo, tag `pendiente` y texto visible en lugar de enlaces de ejemplo activos.
- **Do** respetar `prefers-reduced-motion` desactivando animaciones y revelados.

### Don't:
- **Don't** usar `border-radius` distinto de `50%` en marcadores o radios; no hay tarjetas redondeadas.
- **Don't** introducir sombras duras de desplazamiento (`0 4px 0`), degradados neón ajenos al espectro ni tarjetas flotantes genéricas.
- **Don't** repetir el nombre, el rol, la ubicación o la formación en más de un lugar de la página.
- **Don't** colocar etiquetas pequeñas (kickers, eyebrows o numeración de sección) encima de los títulos: cada sección abre directamente con su `h2` y el hero con su `h1`.
- **Don't** bajar texto funcional de 11 px ni usar textos dirigidos al propietario ("tu retrato", "tu portafolio") en la interfaz pública.
- **Don't** añadir tecnologías fuera de la lista cerrada de `AGENTS.md` ni proyectos, métricas o testimonios no verificados.
