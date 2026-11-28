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
    'columnistas',
    'colaboradores',
    'no-te-dejes-enganar',
    'formacion-politica',
  ]).optional(),
  isFeatured: z.boolean().default(false),
  draft: z.boolean().default(false),
  content: z.string().optional(),
});

export type Article = z.infer<typeof ArticleSchema> & {
  slug: string;
  content: string;
};

// Sections type
export type Section = NonNullable<Article['section']>;

export const SECTIONS: Section[] = [
  'columnistas',
  'colaboradores',
  'no-te-dejes-enganar',
  'formacion-politica',
];

export const SECTION_LABELS: Record<Section, string> = {
  'columnistas': 'Columnistas',
  'colaboradores': 'Colaboradores',
  'no-te-dejes-enganar': '¡No te dejes engañar!',
  'formacion-politica': 'Formación Política',
};

export const SECTION_DESCRIPTIONS: Record<Section, string> = {
  'columnistas': 'Escritores y Escritoras con amplia experiencia y conocimiento en los asuntos políticos y populares. Se publica de forma mensual sobre los asuntos más importantes de la agenda política local y nacional.',
  'colaboradores': 'Escritores y escritoras con experiencias y conocimientos particulares sobre los asuntos políticos y populares. Escriben de forma esporádica sobre las coyunturas locales y nacionales.',
  'no-te-dejes-enganar': 'El Boletín ¡No te dejes engañar! Es un material de distribución física, con lenguaje claro y conciso, destinado a informar e incentivar a las clases campesinas y obreras a la acción colectiva y la búsqueda del progreso social.',
  'formacion-politica': 'Materiales de estudio con lenguaje claro y conciso que se diseñan en el marco de los cursos de formación política de campesinos y obreros.',
};

// Validation function (simulates Astro content collection validation)
export function validateArticle(data: unknown): Article {
  return ArticleSchema.parse(data) as Article;
}