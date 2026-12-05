import type { Profile } from '../types';

export const profile: Profile = {
  name: 'Mauricio Hidalgo Garzón',
  givenName: 'Mauricio',
  familyName: 'Hidalgo Garzón',
  handle: 'mauricio',
  role: 'Ingeniero en Sistemas',
  tagline:
    'Enfocado en calidad del software (QA), pruebas automatizadas y desarrollo web full-stack.',
  intro:
    'Ingeniero en Sistemas de Computación graduado de la Universidad Fidélitas y cursando la Licenciatura con énfasis en Calidad del Software. Combino desarrollo full-stack (Node.js, Express, MySQL, MongoDB) con pruebas automatizadas, análisis de seguridad y pruebas de carga para construir software confiable y bien estructurado.',
  location: 'San José, Costa Rica',
  // photo: { src: import('../../assets/images/retrato.jpg'), alt: '…' },  ← se añade cuando llegue la foto
  // cvUrl: '/cv/mauricio-hidalgo-garzon-cv.pdf',                         ← se activa cuando se confirme el PDF
  focus: ['QA', 'pruebas automatizadas', 'full-stack'],
  outside: ['running', 'videojuegos', 'anime', 'cine IMAX', 'Pokémon TCG', 'Cooper'],
};
