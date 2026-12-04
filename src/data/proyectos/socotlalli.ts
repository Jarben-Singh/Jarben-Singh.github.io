import type { ProjectDetail } from '../projectDetails';

// Página /proyectos/socotlalli/. Formato y reglas: ver data/projectDetails.ts.
// Etiquetas, descripción corta y funciones clave salen de projects.ts
// (se pueden sobrescribir aquí con `tags`, `summary` y `features`).
export default {
  links: {
    store: {
      label: { es: 'Ver la página', en: 'Visit the website' },
      url: 'https://socotlalli-nasa-space-apps-2026.vercel.app',
    },
    github: '[PENDIENTE]',
  },
  facts: {
    role: { es: 'Ingeniero de Audio', en: 'Audio Engineer' },
    team: [
      { name: 'Alejandro Segovia', url: 'https://github.com/alexsegovia06' },
      { name: 'Elihú Ibarra', url: 'https://github.com/elihuibah' },
      { name: 'Bryan Jeronimo', url: 'https://github.com/jeronimobryan-oss' },
    ],
    platform: { es: 'Web', en: 'Web' },
  },
  gallery: [
    {
      src: 'img/socotlalli/preview-socotlalli.webp',
      alt: {
        es: 'Pantalla de Socotlalli con los ocho discos y el tocadiscos',
        en: 'Socotlalli screen with the eight records and the turntable',
      },
      caption: { es: 'Los ocho discos y el tocadiscos', en: 'The eight records and the turntable' },
    },
    {
      src: 'img/socotlalli/temperatura-del-mar.webp',
      alt: {
        es: 'Mapa de la temperatura superficial del mar en Socotlalli',
        en: 'Sea surface temperature map in Socotlalli',
      },
      caption: { es: 'Mapa de temperatura del mar', en: 'Sea temperature map' },
    },
    {
      src: 'img/socotlalli/certificado-space-apps.webp',
      alt: {
        es: 'Certificado de participación del NASA Space Apps Challenge 2026',
        en: 'NASA Space Apps Challenge 2026 certificate of participation',
      },
      caption: {
        es: 'Certificado del NASA Space Apps Challenge 2026',
        en: 'NASA Space Apps Challenge 2026 certificate',
      },
    },
  ],
  about: {
    problem: {
      es: 'Las personas ciegas o con baja visión enfrentan dificultades para analizar las imágenes que comparte la NASA, ya que gran parte de la información se transmite únicamente de forma visual.',
      en: 'Blind and low-vision people face difficulties analyzing the images shared by NASA, since much of the information is conveyed only visually.',
    },
    contribution: {
      es: 'Desarrollé el motor de audio en TypeScript, combinando instrumentos grabados por nuestro propio equipo con instrumentos digitales de la librería Tone.js.',
      en: 'I built the audio engine in TypeScript, combining instruments recorded by our own team with digital instruments from the Tone.js library.',
    },
  },
  tools: [
    {
      name: 'Python',
      use: {
        es: 'Sirvió para procesar los datasets de la NASA y prepararlos para convertirlos en sonido.',
        en: 'Used to process the NASA datasets and prepare them to be turned into sound.',
      },
    },
    {
      name: 'React',
      use: {
        es: 'Sirvió para construir la interfaz web, adaptada a computadoras y celulares.',
        en: 'Used to build the web interface, adapted to computers and phones.',
      },
    },
    {
      name: 'TypeScript',
      use: {
        es: 'Sirvió para programar el motor de audio que traduce los datos en música.',
        en: 'Used to write the audio engine that translates data into music.',
      },
    },
    {
      name: 'Tone.js',
      use: {
        es: 'Sirvió para crear los instrumentos digitales y reproducir el sonido en el navegador.',
        en: 'Used to create the digital instruments and play the sound in the browser.',
      },
    },
  ],
  results: [
    {
      value: { es: 'App web', en: 'Web app' },
      label: {
        es: 'Aplicación web funcional en computadoras y celulares',
        en: 'Working web application on computers and phones',
      },
    },
  ],
} satisfies ProjectDetail;
