import type { ContactAction, FocusItem, NavItem, Profile } from '../types/portfolio';

export const profile: Profile = {
  name: 'Gabriel Andre Romero Rosales',
  nameLines: ['Gabriel Andre', 'Romero Rosales'],
  role: 'Backend + Full-Stack',
  location: 'Lima, Perú',
  summary:
    'Estudiante de último ciclo de Ingeniería de Software con Inteligencia Artificial en SENATI. Construyo aplicaciones web completas: del modelo de datos y la lógica del servidor a interfaces claras y probadas.',
  photoUrl: null,
  photoAlt: 'Retrato de Gabriel Andre Romero Rosales',
  email: 'gabo180206@gmail.com',
  githubUrl: 'https://github.com/GR-Codes18',
  linkedinUrl: 'https://www.linkedin.com/in/gabriel-romero-rosales-829573378/',
};

export const navItems: NavItem[] = [
  { id: 'portada', label: 'Portada' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'stack', label: 'Stack' },
  { id: 'perfil', label: 'Perfil' },
  { id: 'contacto', label: 'Contacto' },
];

export const contactActions: ContactAction[] = [
  {
    id: 'email',
    label: 'Escribir por email',
    href: profile.email
      ? `mailto:${profile.email}?subject=Contacto%20desde%20el%20portafolio%20web`
      : null,
    kind: 'primary',
    icon: 'mail',
  },
  {
    id: 'github',
    label: 'Ver GitHub',
    href: profile.githubUrl,
    kind: 'outline',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'Ver LinkedIn',
    href: profile.linkedinUrl,
    kind: 'outline',
    icon: 'linkedin',
  },
];

export const focusItems: FocusItem[] = [
  {
    index: '01',
    title: 'Del dato a la interfaz',
    description:
      'Trabajo el recorrido completo de una aplicación: modelo de datos, lógica de servidor, validación, interfaz y pruebas. Primero entiendo el problema; después escribo código.',
  },
  {
    index: '02',
    title: 'Arquitectura visible',
    description:
      'Prefiero estructuras en capas y flujos que se puedan leer. El Kanban de SIGEP CODAINI y los módulos de ERP Enterprise Cloud son ejemplos de cómo ordeno la complejidad.',
  },
  {
    index: '03',
    title: 'IA con criterio',
    description:
      'Integro inteligencia artificial cuando aporta valor real: evaluación de CVs explicable, reconocimiento de señas en el navegador y predicción de deserción escolar con aprendizaje supervisado.',
  },
];
