import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One markdown file per dress in src/content/dresses. A CMS can edit these later.
// The page shows only the name, the number (order/year, e.g. 01/26), the photos and one line in English.
const dresses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dresses' }),
  schema: z.object({
    name: z.string(),
    category: z.enum(['bridal', 'evening']),
    year: z.number().default(2026),
    /** which collection the gown belongs to: an id from src/lines.ts */
    collection: z.string().default('denity-26'),
    order: z.number(),
    cover: z.string(),
    photos: z.array(z.string()).min(1),
    line: z.string(),
    /** short description of the photos for screen readers, Hebrew and English */
    alt: z.object({ he: z.string(), en: z.string() }),
  }),
});

export const collections = { dresses };
