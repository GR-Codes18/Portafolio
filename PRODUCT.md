# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite + Tailwind CSS (fijado por `AGENTS.md`; sin backend ni CMS, build estático desplegable en Vercel). Herramientas de desarrollo con IA confirmadas por el propietario: Claude Code y OpenCode.

## Users

**Primaria:** reclutadores técnicos y de RRHH que evalúan candidatos junior/último ciclo para puestos de desarrollo **backend o full-stack**, normalmente en Perú y con revisión rápida desde una lista de candidatos. Llegan con poco tiempo, a menudo desde LinkedIn o un CV en PDF, y en desktop o móvil.

**Secundaria:** clientes técnicos que buscan un desarrollador para un encargo puntual (mencionado en `AGENTS.md`, sin prioridad sobre la audiencia primaria).

## Product Purpose

Portafolio personal de Gabriel Andre Romero Rosales (Lima, Perú), estudiante de último ciclo de *Ingeniería de Software con Inteligencia Artificial* en SENATI. Existe para presentar sus proyectos reales, stack técnico y formación de forma clara, rápida, responsiva y profesional.

Éxito (inferido): un reclutador entiende en menos de un minuto quién es, qué stack domina y qué ha construido, y puede escribirle sin buscar el contacto en otro sitio.

## Positioning

Un portafolio de candidato junior que muestra **profundidad full-stack real en siete proyectos propios** —backend en Laravel, Spring Boot y Node/Express, frontend en React + TypeScript, y trabajo de ML/visión por computadora en el navegador— en lugar de ejercicios de curso o clones de tutorial. El diferenciador verificable es la combinación de arquitectura en capas, pruebas unitarias y evaluación de CVs con IA explicable en SIGEP CODAINI, junto con visión por computadora en tiempo real (TensorFlow.js + MediaPipe) y un dashboard de predicción de deserción escolar.

## Operating Context

- Revisión rápida y comparativa: el reclutador escanea varios portafolios seguidos, casi siempre en desktop, con frecuencia también en móvil.
- Sin sesión, sin registro, sin flujo de compra: una sola visita de lectura y, como mucho, un clic a un repo, una demo o el contacto.
- Las demos y repos se abren en pestañas aparte mientras sigue leyendo.
- El contenido convive con un CV en PDF y un perfil de LinkedIn; el portafolio no los reemplaza.
- Idioma de interfaz: español, con términos técnicos estándar en inglés.

## Capabilities and Constraints

- Sitio de una sola página con secciones Hero, About (Sobre mí), Skills, Projects, Contact y Footer (estructura definida en `AGENTS.md`).
- Tema oscuro limpio y profesional, mobile-first, con buen contraste.
- Siete proyectos reales y fijos, sin Lorem Ipsum ni proyectos ficticios:
  1. SIGEP CODAINI — gestión de practicantes, arquitectura en capas, flujo Kanban, evaluación de CVs con IA explicable (React, TypeScript, Vitest).
  2. ERP Enterprise Cloud — frontend empresarial: catálogos de mantenimiento, usuarios/roles, inventario y compras (React, TypeScript, Vite, MSW, Zod).
  3. CloudOps — planificación de arquitectura y estimación de costos en AWS (React, TypeScript, Vercel).
  4. Mercamax — ingesta, limpieza y visualización de datos CSV (React, TypeScript, Vite, PapaParse).
  5. SIVOP 2026 — plataforma de elección digital (React, Java Spring Boot, PostgreSQL en Railway).
  6. Reconocimiento de Vocales en Lengua de Señas — app web en tiempo real en el navegador (React, TypeScript, TensorFlow.js, MediaPipe Hands).
  7. Predicción de Deserción Escolar — dashboard de ML supervisado (Python, Flask, React, TypeScript).
- Stack declarable limitado a: PHP/Laravel, Java/Spring Boot, Node.js (Express, Prisma, Zod), React, TypeScript, Vite, Tailwind CSS, HTML5/CSS3, MySQL, PostgreSQL, Supabase, Git, GitHub, Vercel, Railway, Python (NumPy, Pandas, Matplotlib, Scikit-learn), TensorFlow.js, MediaPipe Hands, Android Studio (Java), C# (WPF). No se añaden tecnologías fuera de esta lista.
- Los enlaces de contacto y las URLs de repos/demos aún no están confirmados: van como constantes marcadas `TODO:` en `src/data/profile.ts` y `src/data/projects.ts`.
- Sin autenticación, sin base de datos, sin formulario con backend: el contacto se resuelve con `mailto:` y enlaces externos.
- Separación obligatoria de responsabilidades: `components/ui`, `components/sections`, `data`, `types`, `hooks`.

## Brand Commitments

- Nombre completo y firma: **Gabriel Andre Romero Rosales**.
- Ubicación: Lima, Perú. Formación: SENATI, *Ingeniería de Software con Inteligencia Artificial*, último ciclo.
- Voz: profesional, directa, sin grandilocuencia ni jerga vacía; en español con términos técnicos en inglés.
- Posicionamiento declarado: especializado en **Backend y Full-Stack**.

## Evidence on Hand

- Confirmado por el propietario: existen **repositorios públicos en GitHub** y **demos en vivo desplegadas** para los proyectos; las URLs concretas todavía no se han entregado.
- Fichas de proyecto con stack y alcance funcional descritas en `AGENTS.md`.
- Ausente y no debe fabricarse: testimonios, métricas de negocio o rendimiento, logos de clientes, premios, años de experiencia profesional, certificaciones y precios.

## Product Principles

1. **Proyecto real o nada.** Cada tarjeta corresponde a software construido y verificable; nunca se rellena con ejemplos ficticios.
2. **Un minuto para entender el perfil.** Jerarquía y orden de secciones al servicio de la lectura rápida de un reclutador, no de la narrativa larga.
3. **Backend y full-stack como tesis.** El stack y los proyectos se ordenan para demostrar profundidad de servidor, no variedad superficial.
4. **Honestidad de junior.** Nada de afirmar experiencia, métricas o resultados que no existan; la formación y el ciclo en curso se declaran tal cual.
5. **Rápido en cualquier equipo.** El sitio carga y se lee bien en móvil modesto y en desktop, sin dependencias pesadas innecesarias.
