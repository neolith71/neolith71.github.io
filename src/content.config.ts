import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const emptyToUndefined = (val: unknown) =>
  val === '' || val === null || val === undefined ? undefined : val;

const normalizeStringArray = (fallback: string[]) => (val: unknown) => {
  if (!Array.isArray(val)) return fallback;
  const cleaned = val
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean);
  return cleaned.length > 0 ? cleaned : fallback;
};

const normalizeOptionalImage = (val: unknown) => {
  if (!val || typeof val !== 'object') return undefined;
  const img = val as Record<string, unknown>;
  const src = typeof img.src === 'string' ? img.src.trim() : '';
  if (!src) return undefined;
  const alt = typeof img.alt === 'string' ? img.alt.trim() : '';
  const caption =
    typeof img.caption === 'string' && img.caption.trim()
      ? img.caption.trim()
      : undefined;
  return { src, alt, caption };
};

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    pubDate: z.coerce.date(),
    updatedDate: z.preprocess(emptyToUndefined, z.coerce.date().optional()),
    categories: z.preprocess(
      normalizeStringArray(['Writing']),
      z.array(z.string()).min(1).default(['Writing']),
    ),
    tags: z.preprocess(
      normalizeStringArray([]),
      z.array(z.string()).default([]),
    ),
    pin: z.boolean().default(false),
    draft: z.boolean().default(false),
    toc: z.boolean().default(true),
    comments: z.boolean().default(true),
    image: z.preprocess(
      normalizeOptionalImage,
      z
        .object({
          src: z.string(),
          alt: z.string().default(''),
          caption: z.string().optional(),
        })
        .optional(),
    ),
  }),
});

export const collections = { posts };
