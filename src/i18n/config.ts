export const languages = {
  es: 'Español',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'es';

/** Configuración regional para Open Graph y formatos por idioma. */
export const locales: Record<Lang, string> = {
  es: 'es_CR',
};
