import type { ProjectDetail } from '../projectDetails';

// Página /proyectos/focus-focus/. Formato y reglas: ver data/projectDetails.ts.
export default {
  tags: [{ es: 'MÓVIL', en: 'MOBILE' }, 'iOS', 'React Native'],
  summary: {
    es: 'App de productividad hecha por estudiantes, para estudiantes, contra la procrastinación.',
    en: 'A productivity app made by students, for students, to fight procrastination.',
  },
  links: {
    store: {
      label: { es: 'Ver en AppStore', en: 'View on App Store' },
      url: 'https://apps.apple.com/us/app/focus-focus/id6796113520',
    },
    github: '[PENDIENTE]',
  },
  facts: {
    role: { es: 'Desarrollador Principal', en: 'Lead Developer' },
    team: { es: 'MindSpot', en: 'MindSpot' },
    platform: { es: 'iOS (React Native)', en: 'iOS (React Native)' },
    launch: { es: 'Octubre 2026 · App Store', en: 'October 2026 · App Store' },
  },
  gallery: [
    {
      src: 'img/focus-focus/preview-focus.webp',
      alt: {
        es: 'Ficha de Focus Focus en la App Store',
        en: 'Focus Focus listing on the App Store',
      },
      caption: { es: 'Focus Focus en la App Store', en: 'Focus Focus on the App Store' },
    },
    {
      src: 'img/focus-focus/pantallas-1.webp',
      alt: {
        es: 'Pantallas de agenda del día, calendario y racha de Focus Focus',
        en: 'Focus Focus daily agenda, calendar and streak screens',
      },
      caption: { es: 'Agenda, calendario y racha', en: 'Agenda, calendar and streak' },
    },
    {
      src: 'img/focus-focus/pantallas-2.webp',
      alt: {
        es: 'Pantallas de materias, "Tu yo del futuro" y retos de Focus Focus',
        en: 'Focus Focus subjects, "Your future self" and challenges screens',
      },
      caption: { es: 'Materias, tu yo del futuro y retos', en: 'Subjects, your future self and challenges' },
    },
    {
      src: 'img/focus-focus/pantallas-3.webp',
      alt: {
        es: 'Fotos del equipo presentando Focus Focus en una exposición',
        en: 'Photos of the team presenting Focus Focus at an expo',
      },
      caption: { es: 'Presentación del proyecto', en: 'Project showcase' },
    },
  ],
  about: {
    problem: {
      es: 'Con base en una encuesta realizada en CETYS Universidad, nos dimos cuenta de que 7 de cada 10 estudiantes tienen problemas con la procrastinación, lo que provoca estrés académico y malas calificaciones.',
      en: 'A survey at CETYS Universidad showed us that 7 out of 10 students struggle with procrastination, which leads to academic stress and poor grades.',
    },
    contribution: {
      es: 'Desarrollé una aplicación en React Native, implementando una interfaz atractiva y funcionalidades de gamificación para retener al usuario y ayudar a crear hábitos.',
      en: 'I developed the app in React Native, building an engaging interface and gamification features to retain users and help them build habits.',
    },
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
  results: [
    { value: { es: '1er Lugar', en: '1st Place' }, label: { es: 'Expoingeniería · Pre-Alpha', en: 'Expoingeniería · Pre-Alpha' } },
    { value: { es: '2do Lugar', en: '2nd Place' }, label: { es: 'Expoingeniería · Alpha', en: 'Expoingeniería · Alpha' } },
    { value: 'App Store', label: { es: 'Distribuida para iOS', en: 'Released for iOS' } },
  ],
} satisfies ProjectDetail;
