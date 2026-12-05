import { defaultLang, type Lang } from './config';
import { ui, type UiKey } from './ui';
import { content } from '../content';
import type { SiteContent } from '../content/types';

/** Texto de interfaz para un idioma, con el idioma por defecto como respaldo. */
export function t(lang: Lang, key: UiKey): string {
  return ui[lang]?.[key] ?? ui[defaultLang][key];
}

/** Atajo para no repetir `lang` en cada llamada dentro de un componente. */
export function useTranslations(lang: Lang) {
  return (key: UiKey) => t(lang, key);
}

/** Contenido personal completo en un idioma. */
export function getContent(lang: Lang): SiteContent {
  return content[lang] ?? content[defaultLang];
}
