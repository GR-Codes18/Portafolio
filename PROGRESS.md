# PROGRESS.md — Estado y Decisiones del Portafolio

## Estado actual

- **Fase:** Build completo, contacto con WhatsApp confirmado, catálogo reducido a cinco proyectos y desplegado en Vercel.
- **Rama activa:** `feature/ajustes-contenido-contacto` (parte de `development`; `main` es la rama de producción en Vercel).
- **Build:** `npm run build` y `npm run lint` pasan sin errores.
- **Última actualización:** 2026-12-23 (retirada la cinta duplicada del hero y riel espectral ampliado a todo el ancho con cinco columnas iguales en escritorio y móvil).

## Decisiones tomadas

- **Dirección visual:** *Riel de emisión* (placa espectral de instrumento). Fondo carbón `#131417`, tinta hueso `#d9d3c6`, amarillo sodio `#f2c94c` y azul instrumento `#7fb3d5`; Barlow Condensed para display, Barlow para cuerpo y JetBrains Mono para etiquetas. Contrato completo en `.impeccable/surfaces/index-html.md`.
- **Composición:** navbar superior fijo (no sidebar, a pedido del propietario), hero primero con nombre destacado sin punto final, resumen y placa de retrato 4:5 al costado; el espectro de proyectos vive una sola vez en la sección de proyectos (sin cinta duplicada bajo el hero).
- **Datos personales una sola vez:** nombre, rol, ubicación y formación aparecen una única vez; la ubicación vive en la cabecera de la placa de retrato.
- **Orden de acciones:** Hero con WhatsApp (primario) y LinkedIn (outline); el navbar mantiene el CTA de email; GitHub se ofrece como «Ver GitHub» en la sección de proyectos; Contacto con email (primario), WhatsApp, GitHub y LinkedIn.
- **WhatsApp:** número confirmado `+51 959228117` en `profile.whatsapp = '51959228117'`; enlaces `wa.me` con mensaje precargado y apertura en pestaña nueva (`noopener noreferrer`). El icono es SVG inline propio y usa el amarillo sodio del sistema, no verde de marca.
- **Proyectos:** solo los cinco reales de `AGENTS.md` (SIGEP CODAINI, ERP Enterprise Cloud, CloudOps, Mercamax y Reconocimiento de Vocales en Lengua de Señas), con SIGEP CODAINI como caso estrella y esquemas técnicos referenciales dibujados en CSS/HTML/SVG (sin capturas falsas). Se retiraron SIVOP 2026 y Predicción de Deserción Escolar.
- **Stack:** lista cerrada de `AGENTS.md`; se eliminó el grupo «Datos e IA» y sus ocho iconos huérfanos, quedando 27 iconos SVG locales en `public/tech/` repartidos en cuatro grupos (Backend 08, Frontend y pruebas 09, Bases de datos, cloud y móvil 08, Flujo de trabajo con IA 02).
- **Dependencias:** solo React, React DOM y `lucide-react`; sin librerías de animación, estado ni UI. Animaciones con CSS e IntersectionObserver, respetando `prefers-reduced-motion`.
- **Honestidad de datos:** correo (`gabo180206@gmail.com`), WhatsApp, GitHub y LinkedIn ya están confirmados y se renderizan como enlaces activos. La foto y los enlaces de repositorio/demo de los proyectos siguen como `null` + `TODO` en `src/data/` y la interfaz los muestra como pendientes (borde discontinuo y tag `pendiente`), nunca como enlaces de ejemplo activos.
- **Sistema de diseño:** documentado en `DESIGN.md` (formato oficial con tokens en frontmatter) y `.impeccable/design.json` (sidecar de tokens, sombras, movimiento y componentes).
- **Dirección y revisión:** build guiado por código (`buildPath: code`) sin generación de imágenes; capturas de revisión en `.impeccable/review/` y temporales de esta ronda en `%TEMP%/opencode/verify-shots/`.
- **Despliegue:** Vercel importado desde `GR-Codes18/Portafolio`, producción en `main`, framework Vite, build `npm run build`, salida `dist`, sin variables de entorno. Se usa la URL `*.vercel.app` que da Vercel (sin dominio propio).
- **Node.js:** fijado en `24.x` vía `engines.node` en `package.json` (coincide con Node v24.21.0 local). La producción quedó confirmada con Node 24.x.
- **Caché y cabeceras:** `vercel.json` añade caché inmutable (`max-age=31536000, immutable`) a `/assets/*` y `/fonts/*`, y cabeceras `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy`. Sin rewrite global a `index.html` porque no hay router de cliente.
- **Metadatos sociales:** título `Gabriel Romero - Portafolio`, etiquetas Open Graph y Twitter Card con imagen `public/og-portada.png` (1200×630, tarjeta propia regenerada con las cinco líneas de proyecto y el pie «05 proyectos reales»). `canonical`, `og:url` y las URLs de imagen apuntan a la URL de producción confirmada: `https://portafolio-phi-snowy-32.vercel.app/`.
- **Vista previa en mensajería:** WhatsApp recorta la imagen a un cuadrado central; la tarjeta OG mantiene la columna central de 560 px (x 320–880) para que nombre, rol, riel de cinco líneas y pie queden completos dentro del recorte 630×630, y también se vea como póster centrado en vistas 1200×630.

## Completado

- [x] Inicializar Vite + React + TypeScript + Tailwind CSS v4 con configuración estricta y ESLint.
- [x] Crear interfaces en `src/types/portfolio.ts` sin `any`.
- [x] Cargar datos reales en `src/data/profile.ts`, `src/data/projects.ts` y `src/data/skills.ts`; correo, WhatsApp, GitHub y LinkedIn confirmados por el propietario.
- [x] Autoalojar tipografías en `public/fonts/` (solo subsets latin usados).
- [x] Construir componentes base: `Reveal`, `SectionIntro`, `ContactActions`, `BrandIcons`, `LogoMark`, `SpectrumRail`, `ProjectSchematic`.
- [x] Construir secciones: Navbar, Hero, Projects, Skills, About, Contact y Footer.
- [x] Implementar menú móvil accesible, scroll suave, sección activa, progreso de scroll y revelados por scroll.
- [x] Eliminar kickers/eyebrows sobre los títulos y subir todo el texto funcional a ≥11 px.
- [x] Verificar responsive en 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844, 375×667, 360×800 y 320×700 sin desbordes horizontales.
- [x] Corregir a 320 px el pie de placa (botones anterior/siguiente), las capas del esquema SIGEP y las pestañas del ERP para que ninguna pieza se salga de su contenedor.
- [x] Limpiar los comentarios `TODO` de `src/data/profile.ts` una vez confirmados el correo y LinkedIn.
- [x] Verificar las placas de proyecto en escritorio y móvil (selección, `aria-pressed`, anterior/siguiente, esquemas sin desbordes).
- [x] Verificar accesibilidad básica: skip link con foco visible, foco amarillo, `aria-expanded` del menú, bloqueo de scroll y cierre con Escape.
- [x] Verificar `prefers-reduced-motion` (todo el contenido visible, sin animaciones).
- [x] Aplicar la ronda de correcciones de la revisión final: estados pendientes honestos, numeración `00 — RETRATO`, copia pública neutral y grano fílmico/estrías verticales en el fondo.
- [x] Escribir `DESIGN.md` y `.impeccable/design.json`.
- [x] Importar el proyecto en Vercel con framework Vite, salida `dist` y producción en `main`.
- [x] Crear `vercel.json` con caché de assets/fuentes y cabeceras de seguridad; ignorar `.vercel` en `.gitignore`.
- [x] Fijar Node `24.x` en `package.json` para alinear Vercel con Node v24.21.0 local.
- [x] Crear `public/og-portada.png` (1200×630), `public/robots.txt` y metadatos Open Graph/Twitter; título cambiado a `Gabriel Romero - Portafolio`.
- [x] Rediseñar `public/og-portada.png` con zona segura central para el recorte cuadrado de WhatsApp (verificado con un recorte 630×630 simulado).
- [x] **Ronda `feature/ajustes-contenido-contacto`:**
  - [x] Retirar el punto amarillo final del nombre en la portada (JSX y CSS).
  - [x] Añadir WhatsApp (`+51 959228117`) como acción de contacto con icono SVG inline propio, mensaje precargado y estilo amarillo sodio.
  - [x] Reorganizar acciones: Hero con WhatsApp + LinkedIn; GitHub como «Ver GitHub» en Proyectos; Contacto con email + WhatsApp + GitHub + LinkedIn; CTA de email en navbar.
  - [x] Retirar los proyectos SIVOP 2026 y Predicción de Deserción Escolar de datos, esquemáticos, tipos y estilos; renumerar Vocales como proyecto 05 y actualizar títulos, textos y metadescripciones a cinco proyectos.
  - [x] Retirar el grupo «Datos e IA» de `src/data/skills.ts` y eliminar los ocho SVG huérfanos de `public/tech/` (quedan 27).
  - [x] Regenerar `public/og-portada.png` con cinco líneas de proyecto, «05 proyectos reales» y stack «React · TypeScript · Java · PHP»; verificar 1200×630 y recorte central 630×630.
  - [x] Actualizar `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json`, `.impeccable/surfaces/index-html.md` y `PROGRESS.md`.
  - [x] Retirar la cinta-índice duplicada del hero (`Hero.tsx`, `App.tsx` y CSS `.hero-spectrum-*`) y dejar el espectro solo en Proyectos.
  - [x] Ajustar el riel espectral a `repeat(var(--project-count), 1fr)`: cinco columnas iguales que ocupan todo el ancho del panel en escritorio y móvil, sin scroll horizontal; nombres con `clamp(11px, 3.6vw, 14px)` en pantallas pequeñas.
  - [x] Documentar la idea futura de videos cortos de demostración por proyecto (con fallback al esquema, póster, pausa y respeto a `prefers-reduced-motion`), sin implementarla todavía.
- [x] Ejecutar `npm run build` y `npm run lint` después de la última edición.

## Verificación (última pasada)

- **Build:** `tsc -b && vite build` correcto (CSS ~56,3 kB, JS ~261,9 kB antes de gzip); `dist/tech` contiene 27 iconos; `dist/index.html` incluye las tres metadescripciones con «Cinco proyectos reales».
- **Lint:** `eslint .` sin errores.
- **Interacción (CDP) en 1440×900, 390×844 y 320×700:** cero desbordes horizontales (`docScroll === docClient`); nombre en dos líneas sin `.hero-name-dot`; hero con dos acciones activas (WhatsApp `wa.me/51959228117?text=...` y LinkedIn), ambas dentro del viewport; navbar con `mailto:`; Proyectos con «Ver GitHub» (`https://github.com/GR-Codes18`) y una acción visible; Contacto con cuatro acciones activas dentro del viewport; menú móvil con CTA de email dentro de 320 px.
- **Enlace WhatsApp:** `https://wa.me/51959228117?text=Hola%20Gabriel%2C%20te%20escribo%20desde%20tu%20portafolio%20web.` con `target="_blank"` y `rel="noopener noreferrer"`; decodifica exactamente «Hola Gabriel, te escribo desde tu portafolio web.».
- **Placas y espectro:** cinco placas `PLACA 01 / 05` a `PLACA 05 / 05`, `LÍNEA 01` a `LÍNEA 05`, `aria-pressed` correcto, anterior/siguiente con envoltura correcta y `escaped: 0` / `schEscaped: 0` en todas; campo de contacto con cinco elementos.
- **Portada y riel (2026-12-23):** `heroSpectrum: 0` (sin restos de `.hero-spectrum-*` en JSX ni CSS); riel con cinco columnas iguales (`244,4 px` a 1440, `68 px` a 390, `54 px` a 320) que ocupan todo el panel, `railOverflow: 0`, nombres sin solaparse ni desbordarse; barrido sin desbordes horizontales en 320, 360, 375, 390, 414, 430, 768, 1024, 1366, 1440 y 1920 px; `errors: []`.
- **Stack:** cuatro grupos (Backend 08, Frontend y pruebas 09, Bases de datos, cloud y móvil 08, Flujo de trabajo con IA 02), 27 tiles, 0 iconos faltantes y 0 imágenes rotas; todos los SVG de `public/tech/` están referenciados.
- **Consola:** `errors: []`; sin `console.log`, `any` ni restos de SIVOP/Deserción en `src/`.
- **Vista previa OG:** `public/og-portada.png` 1200×630 (528 107 bytes) revisada completa y recortada al cuadrado central 630×630 con todo el texto dentro de márgenes.
- **Capturas de esta ronda:** `%TEMP%/opencode/verify-shots/` y `%TEMP%/opencode/verify-hero-rail/` (`desktop-hero.png`, `desktop-projects.png`, `390-hero.png`, `390-projects.png`, `320-hero.png`, `320-projects.png`, `results.json`).

## Pendiente (próximo paso)

- [ ] Commitear y subir `feature/ajustes-contenido-contacto`, abrir PR hacia `development` y luego PR de `development` a `main`.
- [ ] Volver a probar la tarjeta OG en WhatsApp/LinkedIn después del deploy; si sale la imagen anterior, es caché del crawler (probar con `?v=3` o esperar).
- [ ] Reemplazar `profile.photoUrl` (`null` → ruta de la foto real, por ejemplo `/foto-gabriel.jpg`).
- [ ] Reemplazar en cada proyecto `repoUrl`, `demoUrl` e `imageUrl` (`null` → URLs/rutas reales) en `src/data/projects.ts`.
- [ ] Revisar el texto de los cinco proyectos con el propietario si cambia el alcance.
- [ ] Evaluar videos cortos de demostración por proyecto (grabar, comprimir y decidir alojamiento) para sustituir el esquema con fallback y respeto a `prefers-reduced-motion`.
- [ ] Abordar en ramas aparte los cambios de contenido que el propietario quiera quitar, modificar o agregar.

## Commits propuestos — historial inicial (`main`, ya aplicado)

1. `chore: configurar Vite, React, TypeScript y Tailwind CSS`
2. `feat: agregar tipografías autoalojadas y sistema de estilos`
3. `feat: definir tipos y datos reales del portafolio`
4. `feat: crear componentes base de interfaz e iconos de tecnologías`
5. `feat: construir navbar y portada con placa de retrato`
6. `feat: agregar sección de proyectos con riel espectral y esquemas`
7. `feat: construir secciones de stack, perfil y contacto`
8. `feat: ensamblar la página con scroll activo y revelados`
9. `docs: documentar el sistema de diseño y el estado del proyecto`

## Commits propuestos — rama `feature/config-vercel` (`development` -> `main`, ya aplicado)

1. `chore: configurar despliegue y caché en Vercel`
   - Archivos: `vercel.json`, `package.json`, `.gitignore`
2. `feat: agregar metadatos sociales e imagen de vista previa`
   - Archivos: `index.html`, `public/og-portada.png`, `public/robots.txt`
3. `docs: registrar la configuración de despliegue en Vercel`
   - Archivos: `PROGRESS.md`

## Commits propuestos — rama `feature/og-preview-whatsapp` (`development` -> `main`, ya aplicado)

1. `fix: centrar contenido de la imagen OG dentro del recorte cuadrado`
   - Archivos: `public/og-portada.png`
2. `docs: registrar el ajuste de la vista previa OG`
   - Archivos: `PROGRESS.md`

## Commits propuestos — rama `feature/ajustes-contenido-contacto` (pendientes de ejecutar por el propietario)

1. `refactor: retirar proyectos SIVOP y Deserción Escolar y su soporte`
   - Archivos: `src/data/projects.ts`, `src/components/ui/ProjectSchematic.tsx`, `src/data/skills.ts`, `src/types/portfolio.ts` (retiro de `sivop`/`desercion` de `SchematicKind`), `src/index.css` (bloques `.sch-sivop`, `.sch-desercion` y puntos 6–7 del espectro), `public/tech/{python,numpy,pandas,matplotlib,scikitlearn,tensorflow,mediapipe,flask}.svg`
2. `feat: integrar WhatsApp y reorganizar las acciones de contacto`
   - Archivos: `src/types/portfolio.ts` (`whatsapp`, `icon` e `id`), `src/data/profile.ts`, `src/components/ui/BrandIcons.tsx`, `src/components/ui/ContactActions.tsx`, `src/components/sections/Navbar.tsx`, `src/components/sections/Contact.tsx`
3. `feat: simplificar portada y mostrar GitHub en proyectos`
   - Archivos: `src/components/sections/Hero.tsx`, `src/App.tsx`, `src/components/sections/Projects.tsx`, `src/components/ui/SpectrumRail.tsx`, `src/index.css` (regla `.hero-name-dot`, retiro de `.hero-spectrum-*` y riel a ancho completo)
4. `feat: actualizar metadatos sociales y vista previa OG a cinco proyectos`
   - Archivos: `index.html`, `public/og-portada.png`
5. `docs: actualizar documentación con WhatsApp y cinco proyectos`
   - Archivos: `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json`, `.impeccable/surfaces/index-html.md`
6. `docs: registrar la ronda de ajustes de contenido y contacto`
   - Archivos: `PROGRESS.md`

> Nota: `src/types/portfolio.ts` y `src/index.css` participan en dos commits (1/2 y 1/3). Para mantenerlos atómicos, separa sus hunks con `git add -p`; si prefieres no hacer staging parcial, incluye esos dos archivos completos en el commit 1.

> No se han creado ramas, commits ni pushes desde el agente en esta ronda. Los mensajes anteriores son una propuesta para ejecutar manualmente.
