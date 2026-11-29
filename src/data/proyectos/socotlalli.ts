import type { ProjectDetail } from '../projectDetails';

// Página /proyectos/socotlalli/. Formato y reglas: ver data/projectDetails.ts.
// Etiquetas, descripción corta y funciones clave salen de projects.ts
// (se pueden sobrescribir aquí con `tags`, `summary` y `features`).
export default {
  links: {
    github: '[PENDIENTE]',
  },
  facts: {
    role: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    team: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    platform: { es: 'Web', en: 'Web' },
    launch: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
  },
  gallery: [
    {
      src: 'img/socotlalli/preview-socotlalli.webp',
      alt: { es: 'Captura de Socotlalli', en: 'Socotlalli screenshot' },
      caption: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    },
  ],
  about: {
    problem: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    contribution: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
  },
  tools: [
    { name: 'Python', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { name: 'React', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { name: 'TypeScript', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { name: 'Tone.js', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
  ],
  challenge: {
    obstacle: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    solution: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
  },
  results: [
    { value: '[PENDIENTE]', label: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { value: '[PENDIENTE]', label: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { value: '[PENDIENTE]', label: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
  ],
} satisfies ProjectDetail;
