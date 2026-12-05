import type { Lang } from '../i18n/config';
import type { SiteContent } from './types';
import { es } from './es';

/** Contenido por idioma. Para añadir inglés: crear `./en` con la misma forma y registrarlo aquí. */
export const content: Record<Lang, SiteContent> = { es };
