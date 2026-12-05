import type { Experience } from '../types';

export const experience: Experience[] = [
  {
    role: 'Pasantía TCU — Desarrollo full-stack de LMS y QA',
    organization: 'Centro Nacional de Alta Tecnología (CeNAT) — Laboratorio LANBA',
    period: 'Jul 2026 — Oct 2026',
    note: '150 horas',
    highlights: [
      'Diseñé, desarrollé y probé un sistema LMS full-stack con Node.js, Express 5, MySQL y una SPA en JavaScript vanilla con Tailwind CSS.',
      'Escribí 549 pruebas automatizadas con el test runner nativo de Node.',
      'Resolví 47 vulnerabilidades de seguridad.',
      'Ejecuté pruebas de carga con alrededor de 3,000 usuarios y 2,000 cursos.',
    ],
    stack: ['Node.js', 'Express 5', 'MySQL', 'JavaScript', 'Tailwind CSS', 'Node.js Test Runner'],
  },
];
