import type { TechGroup } from '../types/portfolio';

export const techGroups: TechGroup[] = [
  {
    id: 'backend',
    label: 'Backend',
    note: 'APIs, lógica de servidor y validación.',
    items: [
      { name: 'PHP', icon: '/tech/php.svg' },
      { name: 'Laravel', icon: '/tech/laravel.svg' },
      { name: 'Java', icon: '/tech/java.svg' },
      { name: 'Spring Boot', icon: '/tech/springboot.svg' },
      { name: 'Node.js', icon: '/tech/nodedotjs.svg' },
      { name: 'Express.js', icon: '/tech/express.svg' },
      { name: 'Prisma', icon: '/tech/prisma.svg' },
      { name: 'Zod', icon: '/tech/zod.svg' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend y pruebas',
    note: 'Interfaces, estilos, datos en el cliente y pruebas unitarias.',
    items: [
      { name: 'React', icon: '/tech/react.svg' },
      { name: 'TypeScript', icon: '/tech/typescript.svg' },
      { name: 'Vite', icon: '/tech/vite.svg' },
      { name: 'Tailwind CSS', icon: '/tech/tailwindcss.svg' },
      { name: 'HTML5', icon: '/tech/html5.svg' },
      { name: 'CSS3', icon: '/tech/css.svg' },
      { name: 'Vitest', icon: '/tech/vitest.svg' },
      { name: 'MSW', icon: '/tech/msw.svg' },
      { name: 'PapaParse', icon: '/tech/papaparse.svg' },
    ],
  },
  {
    id: 'data',
    label: 'Datos e IA',
    note: 'Análisis, modelos predictivos y visión por computadora.',
    items: [
      { name: 'Python', icon: '/tech/python.svg' },
      { name: 'NumPy', icon: '/tech/numpy.svg' },
      { name: 'Pandas', icon: '/tech/pandas.svg' },
      { name: 'Matplotlib', icon: '/tech/matplotlib.svg' },
      { name: 'Scikit-learn', icon: '/tech/scikitlearn.svg' },
      { name: 'TensorFlow.js', icon: '/tech/tensorflow.svg' },
      { name: 'MediaPipe Hands', icon: '/tech/mediapipe.svg' },
      { name: 'Flask', icon: '/tech/flask.svg' },
    ],
  },
  {
    id: 'infra',
    label: 'Bases de datos, cloud y móvil',
    note: 'Persistencia, control de versiones, despliegue y desarrollo Android.',
    items: [
      { name: 'MySQL', icon: '/tech/mysql.svg' },
      { name: 'PostgreSQL', icon: '/tech/postgresql.svg' },
      { name: 'Supabase', icon: '/tech/supabase.svg' },
      { name: 'Git', icon: '/tech/git.svg' },
      { name: 'GitHub', icon: '/tech/github.svg' },
      { name: 'Vercel', icon: '/tech/vercel.svg' },
      { name: 'Railway', icon: '/tech/railway.svg' },
      { name: 'Android Studio', icon: '/tech/androidstudio.svg' },
    ],
  },
  {
    id: 'ai-workflow',
    label: 'Flujo de trabajo con IA',
    note: 'Asistentes de código que uso junto a mi criterio técnico.',
    items: [
      { name: 'Claude Code', icon: '/tech/claudecode.svg' },
      { name: 'OpenCode', icon: '/tech/opencode.svg' },
    ],
  },
];
