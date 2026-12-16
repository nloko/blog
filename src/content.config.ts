import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Jekyll-era front matter wrote categories/tags either as a YAML list or as a
// space-separated string ("Mobile iOS Kids"). Normalize both to string[].
const stringList = z
  .union([z.array(z.coerce.string()), z.string()])
  .optional()
  .transform((v) => (v === undefined ? [] : Array.isArray(v) ? v : v.split(/\s+/).filter(Boolean)));

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    categories: stringList,
    tags: stringList,
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
