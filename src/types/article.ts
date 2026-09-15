import { z } from 'zod';

// Zod Schema for Article Content Collection
export const ArticleSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  pubDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid date format',
  }),
  author: z.string().min(1, 'Author is required'),
  image: z.string().url('Image must be a valid URL'),
  section: z.enum([
    'política',
    'análisis',
    'comunidad',
    'opinión',
    'cultura',
    'economía',
  ]).optional(),
  isFeatured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

export type Article = z.infer<typeof ArticleSchema> & {
  slug: string;
  content: string;
};

// Sections type
export type Section = NonNullable<Article['section']>;

export const SECTIONS: Section[] = [
  'política',
  'análisis',
  'comunidad',
  'opinión',
  'cultura',
  'economía',
];

export const SECTION_LABELS: Record<Section, string> = {
  'política': 'Política',
  'análisis': 'Análisis',
  'comunidad': 'Comunidad',
  'opinión': 'Opinión',
  'cultura': 'Cultura',
  'economía': 'Economía',
};

// Validation function (simulates Astro content collection validation)
export function validateArticle(data: unknown): Article {
  return ArticleSchema.parse(data) as Article;
}
