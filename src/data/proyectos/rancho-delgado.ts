import type { ProjectDetail } from '../projectDetails';

// Página /proyectos/rancho-delgado/. Formato y reglas: ver data/projectDetails.ts.
// Etiquetas, descripción corta y funciones clave salen de projects.ts
// (se pueden sobrescribir aquí con `tags`, `summary` y `features`).
export default {
  links: {
    github: '[PENDIENTE]',
  },
  facts: {
    role: { es: 'Full Stack Developer', en: 'Full Stack Developer' },
    platform: { es: 'Web', en: 'Web' },
    launch: { es: 'Agosto 2026', en: 'August 2026' },
  },
  gallery: [
    {
      src: 'img/rancho-delgado/preview-rancho.webp',
      alt: {
        es: 'Pantalla de inicio de Rancho Delgado con ingresos del mes y próximos pagos',
        en: 'Rancho Delgado home screen with monthly income and upcoming payments',
      },
      caption: { es: 'Inicio: ingresos y próximos pagos', en: 'Home: income and upcoming payments' },
    },
  ],
  about: {
    problem: {
      es: 'Este proyecto lo desarrollé para un familiar que se dedica a la venta de terrenos. Necesitaba un solo lugar para llevar el inventario de lotes, registrar a sus clientes y ventas, dar seguimiento a los pagos mensuales, generar recibos y consultar cómo van las ventas sin tener que armar los reportes por su cuenta.',
      en: 'I built this project for a family member who sells land lots. They needed a single place to keep the lot inventory, register clients and sales, follow up on monthly payments, create receipts and check how sales are going without putting reports together by hand.',
    },
    contribution: {
      es: 'Me encargué del desarrollo completo del sistema: la interfaz web, la lógica del servidor y la base de datos, con secciones para terrenos, clientes, ventas y pagos.',
      en: 'I handled the whole system: the web interface, the server logic and the database, with sections for lots, clients, sales and payments.',
    },
  },
  tools: [
    {
      name: 'React',
      use: {
        es: 'Sirvió para construir la interfaz web: el inicio y las pantallas de terrenos, clientes, ventas y pagos.',
        en: 'Used to build the web interface: the home page and the lots, clients, sales and payments screens.',
      },
    },
    {
      name: 'Java',
      use: {
        es: 'Sirvió como lenguaje del backend, donde se programó la lógica de ventas, pagos y saldos.',
        en: 'Used as the backend language, where the sales, payments and balance logic was written.',
      },
    },
    {
      name: 'Spring Boot',
      use: {
        es: 'Sirvió para crear la API que conecta la interfaz con la base de datos.',
        en: 'Used to create the API that connects the interface to the database.',
      },
    },
    {
      name: 'PostgreSQL',
      use: {
        es: 'Sirvió para guardar la información de terrenos, clientes, ventas y pagos.',
        en: 'Used to store the data on lots, clients, sales and payments.',
      },
    },
  ],
  results: [
    {
      value: { es: '< 40 s', en: '< 40 s' },
      label: { es: 'Creación de recibos en menos de 40 segundos', en: 'Receipts created in under 40 seconds' },
    },
    {
      value: { es: 'Al instante', en: 'Instant' },
      label: { es: 'Reportes de venta instantáneos', en: 'Instant sales reports' },
    },
  ],
} satisfies ProjectDetail;
