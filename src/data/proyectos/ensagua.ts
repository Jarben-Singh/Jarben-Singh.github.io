import type { ProjectDetail } from '../projectDetails';

// Página /proyectos/ensagua/. Formato y reglas: ver data/projectDetails.ts.
// Etiquetas y funciones clave salen de projects.ts
// (se pueden sobrescribir aquí con `tags` y `features`).
export default {
  summary: {
    es: 'Permite a la ciudadanía reportar fallas del servicio de agua en un mapa de la ciudad. Proyecto académico: no está en producción, es solo una propuesta de solución.',
    en: 'Lets citizens report water-service failures on a live city map. Academic project: it is not in production, it is only a proposed solution.',
  },
  links: {
    github: '[PENDIENTE]',
  },
  facts: {
    role: { es: 'Full Stack Developer', en: 'Full Stack Developer' },
    team: [
      { name: 'Elihú Ibarra', url: 'https://github.com/elihuibah' },
      { name: 'Alejandro Segovia', url: 'https://github.com/alexsegovia06' },
    ],
    platform: { es: 'Web', en: 'Web' },
  },
  gallery: [
    {
      src: 'img/ensagua/preview-ensagua.webp',
      alt: {
        es: 'Formulario de ENSAGUA para generar un reporte de falla',
        en: 'ENSAGUA form to create a failure report',
      },
      caption: { es: 'Generar un reporte de falla', en: 'Creating a failure report' },
    },
    {
      src: 'img/ensagua/mapa-reportes.webp',
      alt: {
        es: 'Lista de reportes ciudadanos junto al mapa de Ensenada',
        en: 'List of citizen reports next to the map of Ensenada',
      },
      caption: { es: 'Reportes y mapa de la ciudad', en: 'Reports and city map' },
    },
  ],
  about: {
    problem: {
      es: 'En el municipio de Ensenada, Baja California, se presentan cortes de agua de manera recurrente y no existe una forma rápida de consultar el estatus de disponibilidad del servicio.',
      en: 'The municipality of Ensenada, Baja California, has recurring water outages and there is no quick way to check whether the service is available.',
    },
    contribution: {
      es: 'Diseñé la estructura de la base de datos, desarrollé la API y la conecté con las distintas pantallas de la interfaz.',
      en: 'I designed the database structure, developed the API and connected it to the different screens of the interface.',
    },
  },
  tools: [
    {
      name: 'HTML',
      use: {
        es: 'Sirvió para estructurar las pantallas de la aplicación web.',
        en: 'Used to structure the screens of the web application.',
      },
    },
    {
      name: 'JavaScript',
      use: {
        es: 'Sirvió para dar interactividad a las pantallas y conectarlas con la API.',
        en: 'Used to make the screens interactive and connect them to the API.',
      },
    },
    {
      name: 'Spring Boot',
      use: {
        es: 'Sirvió para desarrollar la API que comunica la interfaz con la base de datos.',
        en: 'Used to develop the API that connects the interface to the database.',
      },
    },
    {
      name: 'PostgreSQL',
      use: {
        es: 'Sirvió para almacenar la información de la aplicación, como los usuarios y los reportes.',
        en: 'Used to store the application data, such as users and reports.',
      },
    },
  ],
  results: [
    {
      value: { es: '3 materias', en: '3 courses' },
      label: {
        es: 'Proyecto terminado y presentado en Base de Datos, UI/UX y Diseño y Arquitectura de Software',
        en: 'Completed project, presented in Databases, UI/UX and Software Design and Architecture',
      },
    },
  ],
} satisfies ProjectDetail;
