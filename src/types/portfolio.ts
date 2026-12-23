import type { CSSProperties } from 'react';

export type CSSVariables = CSSProperties & Record<`--${string}`, string | number>;

export type SectionId = 'portada' | 'proyectos' | 'stack' | 'perfil' | 'contacto';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface ContactAction {
  id: 'email' | 'whatsapp' | 'github' | 'linkedin';
  label: string;
  /** `null` mientras el enlace no esté confirmado; la interfaz lo muestra como pendiente. */
  href: string | null;
  kind: 'primary' | 'outline';
  icon: 'mail' | 'whatsapp' | 'github' | 'linkedin';
}

export interface Profile {
  name: string;
  nameLines: string[];
  role: string;
  location: string;
  summary: string;
  photoUrl: string | null;
  photoAlt: string;
  email: string | null;
  /** Número en formato internacional, solo dígitos (ej. `51987654321`). */
  whatsapp: string | null;
  githubUrl: string;
  linkedinUrl: string | null;
}

export type SchematicKind = 'sigep' | 'erp' | 'cloudops' | 'mercamax' | 'vocales';

export interface Project {
  id: string;
  index: number;
  name: string;
  shortName: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  lineColor: string;
  spectrumLevel: number;
  isFlagship: boolean;
  repoUrl: string | null;
  demoUrl: string | null;
  imageUrl: string | null;
  schematic: SchematicKind;
  schematicLabel: string;
  schematicCaption: string;
}

export interface TechItem {
  name: string;
  icon: string;
}

export interface TechGroup {
  id: string;
  label: string;
  note: string;
  items: TechItem[];
}

export interface FocusItem {
  index: string;
  title: string;
  description: string;
}
