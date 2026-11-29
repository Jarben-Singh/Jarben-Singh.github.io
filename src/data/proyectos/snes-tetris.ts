import type { ProjectDetail } from '../projectDetails';

// Página /proyectos/snes-tetris/. Formato y reglas: ver data/projectDetails.ts.
// Etiquetas, descripción corta y funciones clave salen de projects.ts
// (se pueden sobrescribir aquí con `tags`, `summary` y `features`).
export default {
  links: {
    github: '[PENDIENTE]',
  },
  facts: {
    role: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    team: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    platform: { es: 'Super Nintendo (hardware real)', en: 'Super Nintendo (real hardware)' },
    launch: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
  },
  gallery: [
    {
      src: 'img/snes-tetris/preview-tetris.webp',
      alt: { es: 'Captura de SNES Tetris', en: 'SNES Tetris screenshot' },
      caption: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    },
  ],
  about: {
    problem: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    contribution: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
  },
  tools: [
    { name: 'Assembly 65816', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
    { name: 'WLA-DX', use: { es: '[PENDIENTE]', en: '[PENDIENTE]' } },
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
