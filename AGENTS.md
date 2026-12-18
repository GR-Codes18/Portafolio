# AGENT.md — Instrucciones para OpenCode

Este archivo define el contexto, la arquitectura, las reglas de código y el flujo de trabajo obligatorio para la creación del **portafolio web personal de Gabriel Andre Romero Rosales**. Debes leer y respetar estas instrucciones antes de generar, modificar o eliminar cualquier archivo.

---

## 1. Contexto del Proyecto y Perfil Real

* **Propietario:** Gabriel Andre Romero Rosales
* **Ubicación:** Lima, Perú
* **Perfil:** Estudiante de último ciclo de *Ingeniería de Software con Inteligencia Artificial* en SENATI. Especializado en desarrollo **Backend y Full-Stack**.
* **Objetivo del portafolio:** Presentar proyectos reales, stack técnico y experiencia de forma clara, rápida, responsiva y profesional (enfocado a reclutadores y clientes técnicos).
* **Idioma de la interfaz:** Español (con términos técnicos estándar en inglés).

### Stack técnico a destacar (no inventar tecnologías fuera de esta lista)
* **Backend:** PHP (Laravel), Java (Spring Boot), Node.js (Express.js, Prisma, Zod).
* **Frontend:** React, TypeScript, Vite, Tailwind CSS, HTML5/CSS3.
* **Bases de datos:** MySQL, PostgreSQL, Supabase.
* **Cloud & DevOps:** Git, GitHub, Vercel, Railway.
* **Data / ML / Otros:** Python (NumPy, Pandas, Matplotlib, Scikit-learn), TensorFlow.js, MediaPipe Hands, Android Studio (Java).

### Proyectos reales a incluir (no usar Lorem Ipsum ni proyectos ficticios)
1. **SIGEP CODAINI:** Plataforma web de gestión de practicantes con arquitectura en capas, flujo Kanban y evaluación de CVs asistida por IA explicable (React, TypeScript, pruebas unitarias con Vitest).
2. **ERP Enterprise Cloud:** Frontend empresarial con catálogos de mantenimiento, usuarios/roles, inventario y compras (React, TypeScript, Vite, MSW, Zod).
3. **CloudOps:** Aplicación de planificación de arquitectura y estimación de costos en AWS (React, TypeScript, Vercel).
4. **Mercamax:** Aplicación web de ingesta, limpieza y visualización de datos CSV (React, TypeScript, Vite, PapaParse).
5. **SIVOP 2026:** Plataforma de elección digital (React, Java Spring Boot, PostgreSQL en Railway).
6. **Reconocimiento de Vocales en Lengua de Señas:** App web en tiempo real en el navegador (React, TypeScript, TensorFlow.js, MediaPipe Hands).
7. **Predicción de Deserción Escolar:** Dashboard de Machine Learning supervisado (Python, Flask, React, TypeScript).

*(Nota: Para enlaces de GitHub, demo en vivo, correo o LinkedIn que no estén confirmados en este archivo, usa constantes claramente marcadas en `src/data/profile.ts` con `TODO:` para que el usuario las reemplace manualmente).*

---

## 2. Stack del Portafolio y Arquitectura

* **Framework:** React + TypeScript + Vite.
* **Estilos:** Tailwind CSS (mobile-first, modo oscuro limpio y profesional, buen contraste).
* **Estructura de carpetas obligatoria (separación de responsabilidades):**

```text
src/
├── components/
│   ├── ui/          # Componentes base reutilizables (Button, Badge, Card, SectionTitle)
│   └── sections/    # Secciones de la página (Hero, About, Skills, Projects, Contact, Footer)
├── data/            # Datos tipados (profile.ts, projects.ts, skills.ts)
├── types/           # Interfaces y tipos de TypeScript (portfolio.ts)
├── hooks/           # Custom hooks si son estrictamente necesarios
├── App.tsx          # Composición principal de secciones
├── main.tsx
└── index.css
```

---

## 3. Reglas Estrictas de Código y Diseño

1. **TypeScript estricto:**
   * Prohibido usar `any`.
   * Todos los datos (proyectos, habilidades, enlaces sociales) deben tener interfaces explícitas en `src/types/`.
2. **Cero lógica mezclada con datos:**
   * No hardcodear listas de proyectos o textos largos directamente dentro de los componentes JSX. Todo contenido editable debe vivir en `src/data/`.
3. **Dependencias mínimas:**
   * **NO** instales librerías pesadas (Redux, Framer Motion, Three.js, Bootstrap, Material UI, etc.) sin pedir confirmación explícita primero.
   * Para iconos, usa `lucide-react` (si se requiere). Para animaciones, prioriza CSS/Tailwind nativo.
4. **Diseño visual:**
   * Evita diseños sobrecargados, exceso de degradados neón o animaciones que afecten el rendimiento.
   * Prioriza legibilidad, espaciado consistente, jerarquía tipográfica y accesibilidad básica (`alt` en imágenes, `aria-label` en botones de íconos, contraste adecuado).
   * 100% responsivo (móvil, tablet y escritorio).

---

## 4. Qué NO Debes Hacer (Límites)

* **NO** sobrescribas ni borres archivos existentes fuera del alcance de la tarea actual.
* **NO** ejecutes comandos destructivos (`rm -rf`, `git reset --hard`, `git push --force`) ni modifiques configuraciones globales del sistema.
* **NO** inventes métricas falsas (ej. "99.9% uptime", "+500 clientes felices", "5 años de experiencia") ni certificaciones o empresas que no estén en la sección 1.
* **NO** crees backend, bases de datos ni envíos reales de formularios; el portafolio es un sitio estático desplegable en Vercel.
* **NO** dejes código comentado muerto, `console.log` innecesarios ni archivos de ejemplo sin usar (`App.css`, logos de Vite por defecto).
* **NO** hagas commits, ni pushes por tu cuenta. Tú solo proponme los commits y yo los ejecuto manualmente. Los commits deben agrupar a los archivos que terminen de hacer algo en específico, no se debe hacer uno grande para todos los archivos modificados.

---

## 5. Flujo de Trabajo y Verificación

Trabaja de forma incremental y sigue estos pasos en cada bloque:

1. **Planificación breve:** Antes de escribir código en una tarea nueva, indica qué archivos crearás o modificarás.
2. **Implementación modular:** Crea primero `types/` y `data/`, luego `components/ui/`, luego `components/sections/` y finalmente ensambla en `App.tsx`.
3. Al trabajar una tarea, se crear siempre una rama desde el development actualizado.
4. **Verificación obligatoria:** Antes de dar una tarea por terminada, ejecuta y asegúrate de que pasen sin errores:
   * `npm run build` (para validar compilación y tipos de TypeScript).
   * `npm run lint` (si está configurado en `package.json`).
5. **Git (cuando el usuario lo indique):** Usa ramas con formato `feature/<nombre-corto>` y mensajes de commit atómicos en español siguiendo Conventional Commits (ej. `feat: agregar seccion de proyectos con filtros`).
7. Al terminar una tarea (en una rama), se sube la tarea, se hace PR hacia development y finalmente se actualiza el archivo `PROGRESS.md` con lo que se haya hecho en la tarea, para guardar registro para la siguiente sesión.

#### Nota: Ten en cuenta que la rama `main` es la oficial y la que se sube a producción. La rama `development` es en donde implementamos los cambios desde otras ramas.