# PROGRESS.md — Estado y Decisiones del Portafolio

## Estado actual

- **Fase:** Build completo, contacto confirmado, desplegado en Vercel y en proceso de configurar metadatos de producción.
- **Rama activa:** `feature/config-vercel` (parte de `development`; `main` es la rama de producción en Vercel).
- **Build:** `npm run build` y `npm run lint` pasan sin errores.
- **Última actualización:** 2026-12-18 (configuración de Vercel, Node 24, metadatos sociales y título).

## Decisiones tomadas

- **Dirección visual:** *Riel de emisión* (placa espectral de instrumento). Fondo carbón `#131417`, tinta hueso `#d9d3c6`, amarillo sodio `#f2c94c` y azul instrumento `#7fb3d5`; Barlow Condensed para display, Barlow para cuerpo y JetBrains Mono para etiquetas. Contrato completo en `.impeccable/surfaces/index-html.md`.
- **Composición:** navbar superior fijo (no sidebar, a pedido del propietario), hero primero con nombre destacado, resumen y placa de retrato 4:5 al costado, y cinta-índice de los siete proyectos en el primer pliego de escritorio.
- **Datos personales una sola vez:** nombre, rol, ubicación y formación aparecen una única vez; la ubicación vive en la cabecera de la placa de retrato.
- **Orden de acciones:** Escribir por email (primaria), Ver GitHub, Ver LinkedIn.
- **Proyectos:** solo los siete reales de `AGENTS.md`, con SIGEP CODAINI como caso estrella y esquemas técnicos referenciales dibujados en CSS/HTML/SVG (sin capturas falsas).
- **Stack:** lista cerrada de `AGENTS.md`; 35 iconos SVG locales en `public/tech/`, incluidos Claude Code y OpenCode.
- **Dependencias:** solo React, React DOM y `lucide-react`; sin librerías de animación, estado ni UI. Animaciones con CSS e IntersectionObserver, respetando `prefers-reduced-motion`.
- **Honestidad de datos:** correo (`gabo180206@gmail.com`), GitHub y LinkedIn ya están confirmados y se renderizan como enlaces activos. La foto y los enlaces de repositorio/demo de los proyectos siguen como `null` + `TODO` en `src/data/` y la interfaz los muestra como pendientes (borde discontinuo y tag `pendiente`), nunca como enlaces de ejemplo activos.
- **Sistema de diseño:** documentado en `DESIGN.md` (formato oficial con tokens en frontmatter) y `.impeccable/design.json` (sidecar de tokens, sombras, movimiento y componentes).
- **Dirección y revisión:** build guiado por código (`buildPath: code`) sin generación de imágenes; capturas de revisión en `.impeccable/review/`.
- **Despliegue:** Vercel importado desde `GR-Codes18/Portafolio`, producción en `main`, framework Vite, build `npm run build`, salida `dist`, sin variables de entorno. Se usa la URL `*.vercel.app` que da Vercel (sin dominio propio).
- **Node.js:** fijado en `24.x` vía `engines.node` en `package.json` (coincide con Node v24.21.0 local). Vercel soporta 24.x y `engines.node` tiene prioridad sobre el ajuste del panel; el proyecto está desplegado con la versión por defecto, así que el próximo deploy deberá confirmar Node 24 en los logs.
- **Caché y cabeceras:** `vercel.json` añade caché inmutable (`max-age=31536000, immutable`) a `/assets/*` y `/fonts/*`, y cabeceras `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy`. Sin rewrite global a `index.html` porque no hay router de cliente.
- **Metadatos sociales:** título `Gabriel Romero - Portafolio`, etiquetas Open Graph y Twitter Card con imagen `public/og-portada.png` (1200×630, tarjeta propia con la identidad del sitio). `canonical`, `og:url` y las URLs de imagen apuntan a la URL de producción confirmada: `https://portafolio-phi-snowy-32.vercel.app/`.
- **Vista previa en mensajería:** WhatsApp recorta la imagen a un cuadrado central; la tarjeta OG se rediseñó en una columna central de 560 px (x 320–880) para que nombre, rol, riel y pie queden completos dentro del recorte 630×630, y también se vea como póster centrado en vistas 1200×630.

## Completado

- [x] Inicializar Vite + React + TypeScript + Tailwind CSS v4 con configuración estricta y ESLint.
- [x] Crear interfaces en `src/types/portfolio.ts` sin `any`.
- [x] Cargar datos reales en `src/data/profile.ts`, `src/data/projects.ts` y `src/data/skills.ts`; correo, GitHub y LinkedIn confirmados por el propietario.
- [x] Autoalojar tipografías en `public/fonts/` (solo subsets latin usados).
- [x] Construir componentes base: `Reveal`, `SectionIntro`, `ContactActions`, `BrandIcons`, `LogoMark`, `SpectrumRail`, `ProjectSchematic`.
- [x] Construir secciones: Navbar, Hero, Projects, Skills, About, Contact y Footer.
- [x] Implementar menú móvil accesible, scroll suave, sección activa, progreso de scroll y revelados por scroll.
- [x] Eliminar kickers/eyebrows sobre los títulos y subir todo el texto funcional a ≥11 px.
- [x] Verificar responsive en 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844, 375×667, 360×800 y 320×700 sin desbordes horizontales.
- [x] Corregir a 320 px el pie de placa (botones anterior/siguiente), las capas del esquema SIGEP y las pestañas del ERP para que ninguna pieza se salga de su contenedor.
- [x] Limpiar los comentarios `TODO` de `src/data/profile.ts` una vez confirmados el correo y LinkedIn.
- [x] Verificar las siete placas de proyecto en escritorio y móvil (selección, `aria-pressed`, anterior/siguiente, esquemas sin desbordes).
- [x] Verificar accesibilidad básica: skip link con foco visible, foco amarillo, `aria-expanded` del menú, bloqueo de scroll y cierre con Escape.
- [x] Verificar `prefers-reduced-motion` (todo el contenido visible, sin animaciones).
- [x] Aplicar la ronda de correcciones de la revisión final: estados pendientes honestos, numeración `00 — RETRATO`, copia pública neutral, sombra suave en la papeleta SIVOP y grano fílmico/estrías verticales en el fondo.
- [x] Escribir `DESIGN.md` y `.impeccable/design.json`.
- [x] Importar el proyecto en Vercel con framework Vite, salida `dist` y producción en `main`.
- [x] Crear `vercel.json` con caché de assets/fuentes y cabeceras de seguridad; ignorar `.vercel` en `.gitignore`.
- [x] Fijar Node `24.x` en `package.json` para alinear Vercel con Node v24.21.0 local.
- [x] Crear `public/og-portada.png` (1200×630), `public/robots.txt` y metadatos Open Graph/Twitter; título cambiado a `Gabriel Romero - Portafolio`.
- [x] Rediseñar `public/og-portada.png` con zona segura central para el recorte cuadrado de WhatsApp (verificado con un recorte 630×630 simulado).
- [x] Ejecutar `npm run build` y `npm run lint` después de la última edición.

## Verificación (última pasada)

- **Build:** `tsc -b && vite build` correcto (CSS ~63,3 kB, JS ~266 kB antes de gzip).
- **Lint:** `eslint .` sin errores.
- **Vercel (esta rama):** `vercel.json` y `package.json` validados como JSON; `engines.node = 24.x`; `public/og-portada.png` verificada en 1200×630; `robots.txt` presente en `dist/` tras el build; `canonical`, `og:url`, `og:image` y `twitter:image` absolutos hacia `https://portafolio-phi-snowy-32.vercel.app/` presentes en `dist/index.html`.
- **Vista previa OG:** `public/og-portada.png` revisada completa y recortada al cuadrado central 630×630; todo el texto queda dentro con márgenes. Producción confirmada con Node 24.x tras configurar la versión en el panel.
- **First viewport:** `impeccable first-viewport` con todas las comprobaciones en `ok`; tesis del hero al 100 % en 1440×900 y 66 % en 390×844; acción primaria (email) completamente dentro del pliego y con destino real (`mailto:`).
- **Detector de URL:** 3 hallazgos, todos dispositivos legítimos del mundo (bloom cian de la línea de Mercamax, halo radial de sodio del fondo y retícula de instrumento); el escaneo de `src` + `index.html` devuelve `[]`.
- **Interacción (CDP):** cero desbordes en 1440×900, 390×844 y 320×700; las tres acciones del hero son enlaces activos (`mailto:` y LinkedIn/GitHub) y solo quedan 2 estados pendientes (foto y enlaces de proyecto); siete placas sin elementos escapados, menú móvil correcto, skip link y foco visibles, movimiento reducido correcto, `consoleErrors: []`.
- **320 px:** comprobación específica de las siete placas y sus esquemas tras el ajuste: `plateOverflow 0`, `schOverflow 0` y `escaped 0` en todos los casos.
- **Capturas finales:** `.impeccable/review/desktop.png`, `mobile.png`, `build-v10/*`, `build-v10-full/*` y `state-check-final-v3/*` (incluye hero y placas a 320 px).

## Pendiente (próximo paso)

- [ ] Commitear y subir `feature/config-vercel`, abrir PR hacia `development` y luego PR de `development` a `main` para que producción reciba la configuración.
- [ ] Confirmar en los logs del deploy de `main` que Vercel usa Node `24.x` (el primer deploy usó la versión por defecto).
- [ ] Subir y mergear `feature/og-preview-whatsapp` hacia `development` y luego a `main` para publicar la nueva imagen OG.
- [ ] Volver a probar la tarjeta en WhatsApp/LinkedIn después del deploy; si sale la imagen anterior, es caché del crawler (probar con `?v=2` o esperar).
- [ ] Reemplazar `profile.photoUrl` (`null` → ruta de la foto real, por ejemplo `/foto-gabriel.jpg`).
- [ ] Reemplazar en cada proyecto `repoUrl`, `demoUrl` e `imageUrl` (`null` → URLs/rutas reales) en `src/data/projects.ts`.
- [ ] Revisar el texto de los siete proyectos con el propietario si cambia el alcance.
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

## Commits propuestos — rama `feature/og-preview-whatsapp` (pendientes de ejecutar por el propietario)

1. `fix: centrar contenido de la imagen OG dentro del recorte cuadrado`
   - Archivos: `public/og-portada.png`
2. `docs: registrar el ajuste de la vista previa OG`
   - Archivos: `PROGRESS.md`

> No se han creado ramas, commits ni pushes desde el agente en esta ronda. Los mensajes anteriores son una propuesta para ejecutar manualmente.
