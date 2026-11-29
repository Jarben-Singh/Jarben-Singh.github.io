import type { ProjectDetail } from '../projectDetails';

// Página /proyectos/ensagua/. Formato y reglas: ver data/projectDetails.ts.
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
      src: 'img/ensagua/preview-ensagua.webp',
      alt: { es: 'Captura de ENSAGUA', en: 'ENSAGUA screenshot' },
      caption: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    },
  ],
  about: {
    problem: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    contribution: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
  },
  tools: [
    { name: 'HTML', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { name: 'JavaScript', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { name: 'Java', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { name: 'Spring Boot', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { name: 'PostgreSQL', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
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
