import type { ImageMetadata } from 'astro';

/** Foto optimizada por Astro con su texto alternativo. */
export interface Photo {
  src: ImageMetadata;
  alt: string;
}

export interface Profile {
  /** Nombre completo, tal como debe aparecer. */
  name: string;
  /** Primera línea del título del inicio. */
  givenName: string;
  /** Segunda línea del título (en cursiva ámbar). */
  familyName: string;
  /** Identificador corto para el logo tipo ruta (`~/mauricio`). */
  handle: string;
  role: string;
  /** Frase de perfil profesional (línea destacada del inicio). */
  tagline: string;
  /** Presentación breve en primera persona. */
  intro: string;
  location?: string;
  photo?: Photo;
  /** Ruta pública del CV en PDF (por ejemplo `/cv/mauricio-hidalgo-cv.pdf`). Sin valor, el botón no se muestra. */
  cvUrl?: string;
  /** Datos que se muestran en el fragmento de código del inicio cuando no hay foto. */
  focus: string[];
  /** Resumen corto de intereses para el pie del inicio. */
  outside: string[];
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface About {
  paragraphs: string[];
  goals: string;
  facts: QuickFact[];
}

export interface Education {
  degree: string;
  institution?: string;
  period?: string;
  status?: string;
  ongoing?: boolean;
  location?: string;
  details?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  note?: string;
  summary?: string;
  highlights: string[];
  stack?: string[];
}

export type ProjectKind = 'académico' | 'personal' | 'profesional';

export interface Project {
  name: string;
  kind: ProjectKind;
  context?: string;
  description: string;
  points?: string[];
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface Interest {
  title: string;
  detail?: string;
  /** Enlace opcional (por ejemplo, un perfil externo relacionado con el interés). */
  link?: { label: string; url: string };
}

export interface Companion {
  name: string;
  breed: string;
  age: string;
  /** Rol en tono de broma para el fragmento JSON (por ejemplo "compañero de caminatas"). */
  role?: string;
  text: string;
  photo?: Photo;
}

export type ContactKind = 'email' | 'github' | 'linkedin' | 'other';

export interface ContactLink {
  kind: ContactKind;
  label: string;
  /** Texto visible (por ejemplo el usuario o el correo). */
  value: string;
  url: string;
}

export interface Contact {
  intro: string;
  links: ContactLink[];
}

export interface SiteContent {
  profile: Profile;
  about: About;
  education: Education[];
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  interests: Interest[];
  companion?: Companion;
  contact: Contact;
}
