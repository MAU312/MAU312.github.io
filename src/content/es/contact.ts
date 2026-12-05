import type { Contact } from '../types';

export const contact: Contact = {
  intro:
    '¿Tienes una vacante en QA, soporte TI u operaciones, o un proyecto en el que pueda aportar? Escríbeme y conversamos.',
  links: [
    {
      kind: 'email',
      label: 'Correo',
      value: 'negocios.mauricioh@gmail.com',
      url: 'mailto:negocios.mauricioh@gmail.com',
    },
    { kind: 'github', label: 'GitHub', value: 'MAU312', url: 'https://github.com/MAU312' },
    {
      kind: 'linkedin',
      label: 'LinkedIn',
      value: 'Mauricio Hidalgo Garzón',
      url: 'https://www.linkedin.com/in/mauricio-hidalgo-garz%C3%B3n-aa1455257/',
    },
  ],
};
