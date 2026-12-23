---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief — Portafolio (index.html)

## Scope
Página única del portafolio personal de Gabriel Andre Romero Rosales: portada, proyectos, stack, perfil y contacto. Sin backend ni CMS; build estático para Vercel.

## Mode
Experience · code-led (`buildPath: code`) · sin comps raster (generación de imágenes no disponible en la sesión).

## Audience
Reclutadores técnicos y clientes que necesitan entender el trabajo en menos de un minuto y escribir por WhatsApp, correo o LinkedIn.

## Job
Presentar al autor con claridad, demostrar los cinco proyectos reales con SIGEP CODAINI como caso estrella, mostrar las herramientas con sus iconos y cerrar con contacto directo (email, WhatsApp, GitHub y LinkedIn).

## Proof
Cinco proyectos reales descritos en `AGENTS.md`; stack cerrado con iconos locales; sin métricas, clientes ni testimonios inventados.

## Constraints
- Navbar superior (no sidebar); sin repetir nombre, rol, ubicación ni formación en la página.
- Portada con espacio para foto y resumen al costado, más las acciones principales de contacto (WhatsApp y LinkedIn); GitHub aparece en proyectos y contacto.
- Animaciones y transiciones nativas (CSS + IntersectionObserver), respetando `prefers-reduced-motion`.
- Foto y URLs de repos/demos quedan como constantes `TODO` en `src/data/`; email, WhatsApp, GitHub y LinkedIn están confirmados.
- TypeScript estricto, datos en `src/data/`, componentes en `src/components/ui` y `src/components/sections`.

## Open decisions
- Foto real y enlaces de repos/demos de los proyectos: pendientes de que el propietario los reemplace en `src/data/profile.ts` y `src/data/projects.ts`.
- Capturas reales de proyectos: los paneles muestran esquemas técnicos referenciales hasta que existan capturas.

## Direction contract

**THESIS:** Un portafolio como placa espectral: cinco proyectos son cinco líneas de emisión y SIGEP CODAINI es la línea doble de sodio que se abre en la placa principal. Rechaza la grilla genérica de tarjetas y el héroe centrado de plantilla.

**OWN-WORLD:** Fondo carbón `#131417`, tinta hueso `#d9d3c6`, amarillo sodio `#f2c94c` y azul `#7fb3d5`; tipografía condensada Barlow Condensed, cuerpo Barlow, etiquetas JetBrains Mono; filetes de 1 px, placas regladas, retículas de instrumento y líneas de emisión con bloom vertical.

**STORY:** El visitante entiende quién es Gabriel, ve sus vías de contacto, recorre cinco placas reales con stack y pruebas, descubre las herramientas con sus iconos y escribe por WhatsApp o correo.

**FIRST VIEWPORT:** Navbar fijo con monograma y CTA de email; a la izquierda nombre en Barlow Condensed a gran escala, rol, resumen y botones WhatsApp/LinkedIn; a la derecha placa de retrato 4:5 con líneas espectrales. Sin cinta de índice debajo del hero: el espectro de cinco líneas vive solo en la sección de proyectos y ocupa todo su ancho.

**FORM:** Riel de emisión (challenger competitivo elegido sobre la dirección asignada; fuera de la lista ordenada de siete direcciones). SEED REFERENCE: `seed:b52f4bf8d0e9d6ce`.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance".
