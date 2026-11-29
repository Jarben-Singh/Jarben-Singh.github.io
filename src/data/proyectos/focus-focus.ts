import type { ProjectDetail } from '../projectDetails';

// Página /proyectos/focus-focus/. Formato y reglas: ver data/projectDetails.ts.
export default {
  tags: [{ es: 'MÓVIL', en: 'MOBILE' }, 'iOS', 'React Native'],
  summary: {
    es: 'App de productividad hecha por estudiantes, para estudiantes, contra la procrastinación.',
    en: 'A productivity app made by students, for students, to fight procrastination.',
  },
  links: {
    store: { label: 'App Store', url: '[PENDIENTE]' },
    github: '[PENDIENTE]',
  },
  facts: {
    role: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    team: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    platform: { es: 'iOS (React Native)', en: 'iOS (React Native)' },
    launch: { es: 'Octubre 2026 · App Store', en: 'October 2026 · App Store' },
  },
  gallery: [
    {
      src: '[PENDIENTE]',
      alt: { es: 'Pantalla de inicio de Focus Focus', en: 'Focus Focus home screen' },
      caption: { es: 'Inicio', en: 'Home' },
    },
    {
      src: '[PENDIENTE]',
      alt: { es: 'Pantalla de rachas y gemas de Focus Focus', en: 'Focus Focus streaks and gems screen' },
      caption: { es: 'Rachas y gemas', en: 'Streaks and gems' },
    },
    {
      src: '[PENDIENTE]',
      alt: { es: 'Pantalla de puntaje de Focus Focus', en: 'Focus Focus score screen' },
      caption: { es: 'Puntaje', en: 'Score' },
    },
    {
      src: '[PENDIENTE]',
      alt: { es: 'Pantalla "Tu yo del futuro" de Focus Focus', en: 'Focus Focus "Your future self" screen' },
      caption: { es: 'Tu yo del futuro', en: 'Your future self' },
    },
    {
      src: '[PENDIENTE]',
      alt: { es: 'Pantalla de retos de Focus Focus', en: 'Focus Focus challenges screen' },
      caption: { es: 'Retos', en: 'Challenges' },
    },
  ],
  about: {
    problem: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
    contribution: { es: '[PENDIENTE]', en: '[PENDIENTE]' },
  },
  features: {
    es: ['Rachas', 'Gemas', 'Puntaje con 6 parámetros ponderados', '"Tu yo del futuro"', 'Retos'],
    en: ['Streaks', 'Gems', 'Score built from 6 weighted parameters', '"Your future self"', 'Challenges'],
  },
  tools: [
    {
      name: 'React Native',
      use: {
        es: 'Framework con el que se construye la app nativa de iOS.',
        en: 'Framework used to build the native iOS app.',
      },
    },
    {
      name: 'Expo',
      use: {
        es: 'Plataforma sobre React Native para desarrollar y probar la app.',
        en: 'Platform on top of React Native to develop and test the app.',
      },
    },
    {
      name: 'EAS Build',
      use: {
        es: 'Compila los binarios de iOS en la nube de Expo.',
        en: "Builds the iOS binaries on Expo's cloud.",
      },
    },
    {
      name: 'TestFlight',
      use: {
        es: 'Distribuye versiones de prueba en iOS antes del lanzamiento.',
        en: 'Distributes iOS beta builds before release.',
      },
    },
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
