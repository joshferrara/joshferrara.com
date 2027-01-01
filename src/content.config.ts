import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    visibility: z.enum(['public', 'unlisted']).default('public'),
    date: z.coerce.date(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
    growthStage: z.enum(['draft', 'published']).default('published'),
    coverImage: z.string().optional(),
  }),
});

const archive = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/archive' }),
  schema: z.object({
    title: z.string(),
    visibility: z.enum(['public', 'unlisted']).default('public'),
    date: z.coerce.date(),
    growthStage: z.enum(['draft', 'published']).default('published'),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    visibility: z.enum(['public', 'unlisted']).default('public'),
    description: z.string(),
    url: z.string().optional(),
    image: z.string().optional(),
    status: z.enum(['active', 'in-progress', 'archived']).default('active'),
    category: z.enum(['products', 'open-source', 'fun']).default('fun'),
    tags: z.array(z.string()).default([]),
    year: z.number().optional(),
    sortOrder: z.number().default(0),
    brandColor: z.string().optional(), // hex; drives the placeholder field + contrast
    imageAlt: z.string().optional(), // cover alt text; defaults to '' (decorative)
    monogram: z.string().optional(), // 1-3 chars for the placeholder; defaults to title initials
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    visibility: z.enum(['public', 'unlisted']).default('public'),
    date: z.coerce.date(),
    event: z.string().optional(),
    videoUrl: z.string().optional(),
    slidesUrl: z.string().optional(),
    description: z.string().optional(),
  }),
});

const travel = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/travel' }),
  schema: ({ image }) => z.object({
    highlights: z.array(z.object({ label: z.string(), section: z.string() })).default([]),
    galleryTitle: z.string().optional(),
    photos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    title: z.string(),
    visibility: z.enum(['public', 'unlisted']).default('public'),
    region: z.string().optional(),
    country: z.string().optional(),
    map: z.object({
      center: z.tuple([z.number().min(-180).max(180), z.number().min(-85).max(85)]),
      radiusKm: z.number().positive(),
      aspect: z.number().positive().default(1),
      angle: z.number().default(-8),
    }).optional(),
    coverImage: z.string().optional(),
    lastUpdated: z.coerce.date().optional(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    visibility: z.enum(['public', 'unlisted', 'placeholder']).default('public'),
    date: z.coerce.date(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
    growthStage: z.enum(['draft', 'published']).default('published'),
  }),
});

const favorites = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/favorites' }),
  schema: z.object({
    title: z.string(),
    visibility: z.enum(['public', 'unlisted', 'placeholder']).default('public'),
    category: z.string(),
    lastUpdated: z.coerce.date().optional(),
  }),
});

const recaps = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/recaps' }),
  schema: z.object({
    title: z.string(),
    visibility: z.enum(['public', 'unlisted']).default('public'),
    year: z.number(),
    description: z.string().optional(),
    coverImage: z.string().optional(),
  }),
});

export const collections = {
  writing,
  archive,
  projects,
  talks,
  travel,
  guides,
  favorites,
  recaps,
};
