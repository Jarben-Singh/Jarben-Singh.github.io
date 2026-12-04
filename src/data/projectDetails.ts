// Datos de las páginas de detalle (/proyectos/<slug>/).
//
// Cada proyecto tiene su archivo en ./proyectos/<slug>.ts; el nombre del
// archivo es el slug de la URL y debe coincidir con `slug` en projects.ts
// (de ahí salen el título, el orden y el botón MORE DETAILS de la portada).
// La plantilla es src/pages/proyectos/[slug].astro: no hace falta tocarla
// para agregar un proyecto.
//
// Reglas de contenido:
//  - Un campo o sección que se omite no se muestra (sin dejar huecos).
//  - '[PENDIENTE]' marca un dato que falta: en textos se ve resaltado en la
//    página; en URLs y archivos de la galería el enlace/archivo se trata como
//    ausente. El build lista los pendientes de cada proyecto en la consola.
import { platforms, projects, tech, type Localized, type Project } from './projects';

export const PENDING = '[PENDIENTE]';

/** Texto fijo (nombres propios) o texto traducido. */
export type Text = string | Localized<string>;

export interface GalleryItem {
  /** 'image' (por defecto) o 'video'. */
  type?: 'image' | 'video';
  /** Ruta dentro de /public. Sin ruta o con [PENDIENTE] se dibuja un marcador. */
  src?: string;
  /** Solo video: imagen que se ve antes de reproducir (ruta dentro de /public). */
  poster?: string;
  /** Texto alternativo (lectores de pantalla). */
  alt: Localized<string>;
  /** Pie de imagen visible bajo el visor. */
  caption: Localized<string>;
}

export interface ProjectDetail {
  /** Etiquetas sobre el título. Si se omite: plataforma + stack de projects.ts. */
  tags?: Text[];
  /** Descripción corta bajo el título. Si se omite: `description` de projects.ts. */
  summary?: Localized<string>;
  links?: {
    /** Botón de tienda, p. ej. { label: 'App Store', url: '...' }. */
    store?: { label: Text; url: string };
    github?: string;
  };
  /** Ficha junto al encabezado. */
  facts?: {
    role?: Localized<string>;
    /** Texto, o lista de integrantes con enlace a su perfil. */
    team?: Localized<string> | { name: string; url: string }[];
    platform?: Localized<string>;
    launch?: Localized<string>;
  };
  gallery?: GalleryItem[];
  about?: {
    problem?: Localized<string>;
    contribution?: Localized<string>;
  };
  /** Funciones clave. Si se omite: `features` de projects.ts. */
  features?: Localized<string[]>;
  tools?: { name: Text; use: Localized<string> }[];
  results?: { value: Text; label: Localized<string> }[];
}

/** Proyecto listo para la plantilla: datos de detalle + datos de la portada. */
export interface ResolvedProject {
  slug: string;
  project: Project;
  detail: ProjectDetail;
  tags: Localized<string>[];
  summary: Localized<string>;
  features?: Localized<string[]>;
  /** Pendientes encontrados (rutas dentro del archivo de datos). */
  pending: string[];
}

export const loc = (t: Text): Localized<string> => (typeof t === 'string' ? { en: t, es: t } : t);

export const isPending = (s: string | undefined) => !!s && s.includes(PENDING);

/** URL usable: existe y no es un marcador. */
export const usableUrl = (u: string | undefined) => (u && !isPending(u) ? u : undefined);

/** Recorre el objeto y devuelve las rutas de los textos con [PENDIENTE]. */
const findPending = (value: unknown, path = ''): string[] => {
  if (typeof value === 'string') return isPending(value) ? [path] : [];
  if (Array.isArray(value)) return value.flatMap((v, i) => findPending(v, `${path}[${i}]`));
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => findPending(v, path ? `${path}.${k}` : k));
  return [];
};

const modules = import.meta.glob<{ default: ProjectDetail }>('./proyectos/*.ts', { eager: true });

const bySlug = new Map(
  Object.entries(modules).map(([file, m]) => [file.replace(/^.*\/|\.ts$/g, ''), m.default]),
);

const platformLabel = Object.fromEntries(platforms.map((p) => [p.id, p.label]));

for (const slug of bySlug.keys()) {
  if (!projects.some((p) => p.slug === slug)) {
    throw new Error(
      `src/data/proyectos/${slug}.ts no tiene un proyecto con slug '${slug}' en src/data/projects.ts.`,
    );
  }
}

/** Proyectos con página de detalle, en el orden de la portada. */
export const projectPages: ResolvedProject[] = projects.flatMap((project) => {
  if (!project.slug) return [];
  const detail = bySlug.get(project.slug);
  if (!detail) {
    console.warn(
      `[detalle] '${project.title}' tiene slug '${project.slug}' pero falta src/data/proyectos/${project.slug}.ts`,
    );
    return [];
  }
  const tags = detail.tags
    ? detail.tags.map(loc)
    : [
        ...(project.platform ? [platformLabel[project.platform]] : []),
        ...project.stack.map((t) => loc(tech[t].label)),
      ];
  // es/en del mismo campo cuentan como un solo pendiente.
  const pending = [...new Set(findPending(detail).map((p) => p.replace(/\.(es|en)$/, '')))];
  return [
    {
      slug: project.slug,
      project,
      detail,
      tags,
      summary: detail.summary ?? project.description,
      features: detail.features ?? project.features,
      pending,
    },
  ];
});

export const detailHref = (slug: string) => `${import.meta.env.BASE_URL}proyectos/${slug}/`;
