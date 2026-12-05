import type { UiKey } from '../../i18n/ui';

/** Orden e ids de las secciones: fuente única para la navegación y las secciones. */
export const sections = [
  { id: 'sobre-mi', index: '01', label: 'nav.about' },
  { id: 'educacion', index: '02', label: 'nav.education' },
  { id: 'habilidades', index: '03', label: 'nav.skills' },
  { id: 'experiencia', index: '04', label: 'nav.projects' },
  { id: 'mas-alla', index: '05', label: 'nav.beyond' },
  { id: 'contacto', index: '06', label: 'nav.contact' },
] as const satisfies readonly { id: string; index: string; label: UiKey }[];

export type SectionId = (typeof sections)[number]['id'];

export function sectionIndex(id: SectionId): string {
  return sections.find((s) => s.id === id)!.index;
}
