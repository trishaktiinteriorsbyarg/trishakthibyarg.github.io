import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { materialIds } from './data/materials';

export const typologies = ['Residential', 'Commercial', 'Renovation'] as const;

/*
 * Facts a visitor could hold the studio to (place, year, area, duration) are
 * optional. A draft preview shows each missing one as [to confirm]; a published
 * project leaves the row out rather than guess. `npm run check:launch` lists
 * whatever is still bracketed.
 */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*/index.md' }),
  schema: ({ image }) => {
    const photo = z.object({
      src: image(),
      alt: z.string().min(1),
      caption: z.string().optional(),
      room: z.string().optional(),
      /** Shown beside the project on the home page (the first two flagged). */
      highlight: z.boolean().optional(),
    });
    const film = z.object({
      name: z.string().regex(/^[a-z0-9-]+$/, 'Loop name as built into /public/video'),
      poster: image(),
      label: z.string().min(1),
    });
    return z
      .object({
        title: z.string().min(1),
        thesis: z.string().min(1).max(160),
        location: z.string().min(1).optional(),
        /** Defaults to the studio's city when omitted. */
        city: z.string().min(1).optional(),
        typology: z.enum(typologies),
        subtype: z.string().min(1),
        year: z.number().int().min(2015).max(2100).optional(),
        areaSqft: z.number().int().positive().optional(),
        durationWeeks: z.number().int().positive().optional(),
        scope: z.string().min(1).optional(),
        /** Search title, when the project name alone says too little. */
        seoTitle: z.string().min(1).optional(),
        rooms: z.array(z.string()).min(1),
        materials: z.array(z.string()).min(1),
        materialRefs: z.array(z.enum(materialIds)).default([]),
        summary: z.string().min(1).max(180),
        tone: z.enum(['walnut', 'ink', 'plaster']).default('plaster'),
        cover: photo,
        films: z.array(film).default([]),
        gallery: z.array(photo).min(1),
        beforeAfter: z.array(z.object({ before: photo, after: photo })).default([]),
        /** A design render beside the same room as built. `credit` names the visualiser. */
        drawnBuilt: z
          .array(z.object({ drawn: photo, built: photo, caption: z.string().optional(), credit: z.string().min(1).optional() }))
          .default([]),
        featured: z.boolean().default(false),
        order: z.number().default(100),
        draft: z.boolean().default(false),
      });
  },
});

// Defined, deliberately empty. Real client quotes only.
const testimonials = defineCollection({
  loader: glob({ base: './src/content/testimonials', pattern: '*.md' }),
  schema: z.object({
    name: z.string().min(1),
    context: z.string().min(1),
    project: z.string().optional(),
    quote: z.string().min(1),
  }),
});

export const collections = { projects, testimonials };
