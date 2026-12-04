import type { ProjectDetail } from '../projectDetails';

// Página /proyectos/snes-tetris/. Formato y reglas: ver data/projectDetails.ts.
// Etiquetas, descripción corta y funciones clave salen de projects.ts
// (se pueden sobrescribir aquí con `tags`, `summary` y `features`).
export default {
  links: {
    github: 'https://github.com/Jarben-Singh/Tetris-Snes',
  },
  facts: {
    role: { es: 'Líder técnico y encargado de GFX', en: 'Technical lead and GFX artist' },
    team: [
      { name: 'Manuel Riveros', url: 'https://github.com/manixlx' },
      { name: 'Nicolás García', url: 'https://github.com/nicolasG27' },
    ],
    platform: { es: 'Super Nintendo (hardware real)', en: 'Super Nintendo (real hardware)' },
  },
  gallery: [
    {
      src: 'img/snes-tetris/title-screen.webp',
      alt: { es: 'Pantalla de título de SNES Tetris', en: 'SNES Tetris title screen' },
      caption: { es: 'Pantalla de título', en: 'Title screen' },
    },
    {
      src: 'img/snes-tetris/preview-tetris.webp',
      alt: { es: 'Partida de SNES Tetris con puntaje, nivel y siguiente pieza', en: 'SNES Tetris gameplay with score, level and next piece' },
      caption: { es: 'Partida en curso', en: 'Gameplay' },
    },
    {
      src: 'img/snes-tetris/credits.webp',
      alt: { es: 'Aviso de proyecto de fans, no oficial y sin fines comerciales', en: 'Notice: unofficial, non-commercial fan project' },
      caption: { es: 'Aviso de proyecto de fans', en: 'Fan project notice' },
    },
    {
      src: 'img/snes-tetris/thanks.webp',
      alt: { es: 'Pantalla de agradecimiento a Alekséi Pázhitnov, creador de Tetris', en: 'Thank-you screen for Alexey Pajitnov, creator of Tetris' },
      caption: { es: 'Agradecimiento al creador de Tetris', en: 'Thanking the creator of Tetris' },
    },
  ],
  about: {
    problem: {
      es: 'La SNES solo puede manejar 128 sprites y además limita cuántos puede mostrar en una misma línea horizontal. Un tablero lleno tiene 200 bloques, así que dibujarlos todos como sprites era imposible.',
      en: 'The SNES can only handle 128 sprites, and it also limits how many it can show on a single scanline. A full board holds 200 blocks, so drawing all of them as sprites was impossible.',
    },
    contribution: {
      es: 'Creé los sprites, los fondos y las pantallas del juego, incluida la de créditos. Interpreté la música de fondo con SNES GSS e implementé el sistema de niveles, el puntaje y el borrado de líneas.',
      en: "I created the game's sprites, backgrounds and screens, including the credits. I arranged the background music in SNES GSS and implemented the level system, scoring and line clearing.",
    },
  },
  tools: [
    {
      name: 'Assembly 65816',
      use: {
        es: 'Lenguaje en el que está escrito el juego, directo sobre el procesador de la SNES.',
        en: "The language the game is written in, straight to the SNES's processor.",
      },
    },
    {
      name: 'WLA-DX',
      use: {
        es: 'Ensambla y enlaza el código para generar la ROM.',
        en: 'Assembles and links the code into the ROM.',
      },
    },
    {
      name: 'SNES GSS',
      use: {
        es: 'Herramienta de audio con la que se hizo la música de fondo.',
        en: 'Audio tool used to make the background music.',
      },
    },
    {
      name: 'Aseprite · YY-CHR',
      use: {
        es: 'Editores de pixel art y tiles para crear los sprites, fondos y pantallas.',
        en: 'Pixel art and tile editors used to create the sprites, backgrounds and screens.',
      },
    },
  ],
  results: [
    {
      value: 'Tetris SNES',
      label: {
        es: 'Recreación del juego original con estilo propio',
        en: 'A recreation of the original game with its own style',
      },
    },
    {
      value: { es: 'Oct – Dic', en: 'Oct – Dec' },
      label: { es: 'Periodo de desarrollo', en: 'Development period' },
    },
  ],
} satisfies ProjectDetail;
