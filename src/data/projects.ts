export type Lang = 'en' | 'es';
export type Localized<T> = Record<Lang, T>;
export type Platform = 'WEB' | 'MOBILE' | 'GAME';

/** Filtros del estante, en orden. */
export const platforms: { id: Platform | 'ALL'; label: Localized<string> }[] = [
  { id: 'ALL', label: { en: 'ALL', es: 'TODOS' } },
  { id: 'WEB', label: { en: 'WEB', es: 'WEB' } },
  { id: 'MOBILE', label: { en: 'MOBILE', es: 'MÓVIL' } },
  { id: 'GAME', label: { en: 'GAME', es: 'JUEGO' } },
];

/** Tecnologías con ícono pixel art (en /public/icons). */
export const tech = {
  react: { label: 'React', icon: 'icons/react-pixel.png' },
  asm: { label: 'Assembly', icon: 'icons/asm-pixel.png' },
  springBoot: { label: 'Spring Boot', icon: 'icons/spring-boot-pixel.png' },
  postgres: { label: 'PostgreSQL', icon: 'icons/postgresql-pixel.png' },
  html: { label: 'HTML', icon: 'icons/html5-pixel.png' },
  python: { label: 'Python', icon: 'icons/python-pixel.png' },
  typescript: { label: 'TypeScript', icon: 'icons/typescript-pixel.png' },
  java: { label: 'Java', icon: 'icons/java-pixel.png' },
} as const;
export type Tech = keyof typeof tech;

export interface Project {
  title: string;
  /** Plataforma para los filtros. Sin plataforma solo aparece encendido con ALL. */
  platform?: Platform;
  /**
   * Arte del cartucho: PNG de 128×80 px (proporción real 135×85 mm), ruta
   * dentro de /public. Si falta, se dibuja el cartucho en CSS.
   */
  cartridge?: string;
  /**
   * Captura que se muestra en la tele, ruta dentro de /public. Se recorta
   * (object-fit: cover) a 16:9 y ocupa el 70% de la pantalla.
   */
  preview?: string;
  /** Qué parte de la captura queda visible al recortarla (object-position). Por defecto 'top'. */
  previewPosition?: string;
  /** Descripción corta que va bajo la captura en la tele. */
  description: Localized<string>;
  /** Token de color (de global.css) para la etiqueta del cartucho dibujado en CSS. */
  label?: string;
  features: Localized<string[]>;
  /** Tecnologías: sus íconos van junto al título en la tele. */
  stack: Tech[];
  /**
   * Identificador de la página de detalle (/proyectos/<slug>/). Debe existir
   * src/data/proyectos/<slug>.ts. Sin slug no hay botón MORE DETAILS.
   */
  slug?: string;
  locked?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Focus Focus',
    platform: 'MOBILE',
    cartridge: 'img/focus-focus/cartridge-focus.png',
    preview: 'img/focus-focus/preview-focus.webp',
    description: {
      en: 'A gamified React Native app that helps you beat procrastination.',
      es: 'App en React Native que te ayuda a vencer la procrastinación con gamificación.',
    },
    features: {
      en: [
        'Mobile App with React Native',
        'Tool against procrastination',
        'Gamification system',
        'Widgets and native features',
      ],
      es: [
        'App móvil con React Native',
        'Herramienta contra la procrastinación',
        'Sistema de gamificación',
        'Widgets y funciones nativas',
      ],
    },
    stack: ['react', 'typescript'],
    slug: 'focus-focus',
  },
  {
    title: 'SNES Tetris',
    platform: 'GAME',
    cartridge: 'img/snes-tetris/cartridge-tetris.png',
    preview: 'img/snes-tetris/preview-tetris.webp',
    previewPosition: 'center',
    description: {
      en: 'Tetris written from scratch in 65816 Assembly that runs on a real Super Nintendo.',
      es: 'Tetris escrito desde cero en ensamblador 65816 que corre en una Super Nintendo real.',
    },
    features: {
      en: [
        'Written from scratch in 65816 Assembly',
        'Runs on real Super Nintendo hardware',
        'Built with the WLA-DX toolchain',
        'Custom graphics and sound routines',
      ],
      es: [
        'Escrito desde cero en ensamblador 65816',
        'Corre en hardware real de Super Nintendo',
        'Hecho con la toolchain WLA-DX',
        'Rutinas propias de gráficos y sonido',
      ],
    },
    stack: ['asm'],
    slug: 'snes-tetris',
  },
  {
    title: 'Rancho Delgado',
    platform: 'WEB',
    cartridge: 'img/rancho-delgado/cartridge-rancho.png',
    preview: 'img/rancho-delgado/preview-rancho.webp',
    description: {
      en: 'Full-stack system to manage land lot inventory, sales and payments.',
      es: 'Sistema full-stack para gestionar el inventario de terrenos, ventas y pagos.',
    },
    features: {
      en: [
        'Full-stack web application',
        'Lot inventory and sales tracking',
        'React + Spring Boot + PostgreSQL',
        'Built for Rancho Delgado',
      ],
      es: [
        'Aplicación web full-stack',
        'Inventario de lotes y control de ventas',
        'React + Spring Boot + PostgreSQL',
        'Hecho para Rancho Delgado',
      ],
    },
    stack: ['react', 'java', 'springBoot', 'postgres'],
    slug: 'rancho-delgado',
  },
  {
    title: 'ENSAGUA',
    platform: 'WEB',
    cartridge: 'img/ensagua/cartridge-ensagua.png',
    preview: 'img/ensagua/preview-ensagua.webp',
    description: {
      en: 'Lets citizens report water-service failures on a live city map.',
      es: 'Permite a la ciudadanía reportar fallas del servicio de agua en un mapa de la ciudad.',
    },
    features: {
      en: [
        'Citizen water-service reporting',
        'Infrastructure incident telemetry',
        'Spring Boot + JavaScript',
        'Made for municipal utilities',
      ],
      es: [
        'Reportes ciudadanos del servicio de agua',
        'Telemetría de incidentes de infraestructura',
        'Spring Boot + JavaScript',
        'Hecho para organismos municipales de agua',
      ],
    },
    stack: ['html', 'java', 'springBoot', 'postgres'],
    slug: 'ensagua',
  },
  {
    title: 'Socotlalli',
    platform: 'WEB',
    cartridge: 'img/socotlalli/cartridge-tlalli.png',
    preview: 'img/socotlalli/preview-socotlalli.webp',
    description: {
      en: 'Turns NASA satellite data into music so blind and low-vision users can explore climate by ear.',
      es: 'Convierte datos satelitales de la NASA en música para que personas ciegas o con baja visión exploren el clima de oído.',
    },
    features: {
      en: [
        'Turns NASA Earth satellite data into music, so blind and low-vision users can explore climate by ear',
        'Custom in-browser audio engine built with Tone.js and TypeScript',
        'Same image, same music: calibrated, fully deterministic sound',
        '8 NASA datasets with unique instrument voices, via a Python pipeline',
      ],
      es: [
        'Convierte datos satelitales de la Tierra de la NASA en música, para que personas ciegas o con baja visión exploren el clima de oído',
        'Motor de audio propio en el navegador, hecho con Tone.js y TypeScript',
        'Misma imagen, misma música: sonido calibrado y totalmente determinista',
        '8 datasets de la NASA con voces instrumentales únicas, mediante un pipeline en Python',
      ],
    },
    stack: ['python', 'react', 'typescript'],
    slug: 'socotlalli',
  },
  {
    title: 'Classified',
    description: {
      en: 'A new game / systems project. Details are locked for now.',
      es: 'Un nuevo proyecto de juego / sistemas. Los detalles están bloqueados por ahora.',
    },
    features: {
      en: [
        'A new game / systems project',
        'Currently compiling in local dev',
        'Details are locked for now',
        'Stay tuned for Stage 02',
      ],
      es: [
        'Un nuevo proyecto de juego / sistemas',
        'Compilando en desarrollo local',
        'Los detalles están bloqueados por ahora',
        'Atento al Stage 02',
      ],
    },
    stack: [],
    locked: true,
  },
];

export const profile = {
  name: 'JARED DELGADO',
  role: { en: 'Full-Stack Developer', es: 'Desarrollador Full-Stack' } as Localized<string>,
  school: 'Software Engineering student @ CETYS Universidad, Ensenada, Mexico',
  quote: '"I build apps, systems and games, one pixel at a time."',
  location: { en: 'Ensenada, Mexico', es: 'Ensenada, México' } as Localized<string>,
  email: 'delgadojared06@gmail.com',
  github: 'https://github.com/Jarben-Singh',
  githubLabel: 'github.com/Jarben-Singh',
  linkedin: 'https://linkedin.com/in/jaredelgado',
  linkedinLabel: 'linkedin.com/in/jaredelgado',
};
