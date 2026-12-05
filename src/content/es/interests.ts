import type { Companion, Interest } from '../types';

export const interests: Interest[] = [
  { title: 'Running', detail: 'Rutas de 5K, 8K y 10K, y caminatas matutinas.' },
  { title: 'Gimnasio' },
  { title: 'Videojuegos', detail: 'Competitivos y cooperativos.' },
  { title: 'Anime' },
  {
    title: 'Cine',
    detail: 'Especialmente en formato IMAX.',
    link: { label: 'Mi perfil en Letterboxd', url: 'https://letterboxd.com/MAU312/' },
  },
  { title: 'Pokémon TCG', detail: 'Colecciono cartas.' },
];

export const companion: Companion = {
  name: 'Cooper',
  breed: 'Golden Retriever',
  age: '6 años',
  role: 'compañero de caminatas',
  text: 'Cooper, mi Golden Retriever de 6 años, me acompaña en las caminatas, y yo me encargo de su bienestar diario.',
};
