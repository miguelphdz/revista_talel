import { Article } from '../types/article';
import { columnistasArticles } from '../helper/sections/columnistas';
import { colaboradoresArticles } from '../helper/sections/colaboradores';
import { noTeDejesEnganarArticles } from '../helper/sections/no-te-dejes-enganar';
import { formacionPoliticaArticles } from '../helper/sections/formacion-politica';

// Aggregate all articles from all sections
export const articles: Article[] = [
  ...columnistasArticles,
  ...colaboradoresArticles,
  ...noTeDejesEnganarArticles,
  ...formacionPoliticaArticles,
];

// Helper functions
export function getPublishedArticles(): Article[] {
  return articles.filter((a) => !a.draft);
}

export function getFeaturedArticles(): Article[] {
  return getPublishedArticles().filter((a) => a.isFeatured);
}

export function getArticlesBySection(section: string): Article[] {
  return getPublishedArticles().filter((a) => a.section === section);
}

export function getGeneralArticles(): Article[] {
  return getPublishedArticles().filter((a) => !a.section);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getPublishedArticles().find((a) => a.slug === slug);
}

export function getUniqueSections(): string[] {
  const sections = new Set(
    getPublishedArticles()
      .map((a) => a.section)
      .filter(Boolean) as string[]
  );
  return Array.from(sections);
}

// Re-export section-specific articles for direct access
export {
  columnistasArticles,
  colaboradoresArticles,
  noTeDejesEnganarArticles,
  formacionPoliticaArticles,
};
