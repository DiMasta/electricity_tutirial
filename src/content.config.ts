import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Lessons live in src/content/lessons/<lang>/<module>/<lesson>.mdx.
// The entry id is "<lang>/<module>/<lesson>".
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    minutes: z.number().optional(),
  }),
});

export const collections = { lessons };
