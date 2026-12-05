import type { Project } from '../types';

export const projects: Project[] = [
  {
    name: 'Sistema LMS full-stack',
    kind: 'profesional',
    context: 'CeNAT / LANBA — TCU',
    description:
      'Plataforma de gestión de aprendizaje construida con Node.js, Express 5, MySQL y frontend con Tailwind CSS, respaldada por una suite de pruebas automatizadas, endurecimiento de seguridad y pruebas de rendimiento.',
    points: [
      'Tres roles de usuario, diez tipos de contenido (video, cuestionarios, tareas, foros), seguimiento de progreso y certificados en PDF.',
      '549 pruebas automatizadas sobre controladores, modelos y middleware de validación.',
      'Cinco rondas de revisión de seguridad: 47 vulnerabilidades corregidas y documentadas.',
      'Pruebas de carga con ~3,000 usuarios y ~2,000 cursos, con tiempos de respuesta del catálogo cercanos a 12 ms.',
    ],
    stack: ['Node.js', 'Express 5', 'MySQL', 'JavaScript', 'Tailwind CSS', 'Node.js Test Runner'],
  },
];
