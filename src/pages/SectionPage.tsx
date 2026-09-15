import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { getArticlesBySection } from '../data/articles';
import { SECTIONS, SECTION_LABELS, Section } from '../types/article';
import ArticleCard from '../components/ArticleCard';

export default function SectionPage() {
  const { section } = useParams<{ section: string }>();
  const sectionArticles = getArticlesBySection(section || '');
  const featuredArticle = sectionArticles.find((a) => a.isFeatured) || sectionArticles[0];
  const remainingArticles = sectionArticles.filter((a) => a.slug !== featuredArticle?.slug);

  if (!section || !SECTIONS.includes(section as Section)) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-editorial text-4xl font-bold text-ink mb-4">Sección no encontrada</h1>
          <p className="text-text-secondary mb-6">La sección que buscas no existe.</p>
          <Link to="/" className="text-ruby font-semibold hover:text-ruby-dark transition-colors">
            Volver al inicio
          </Link>
        </div>
      </main>
    );
  }

  const sectionLabel = SECTION_LABELS[section as Section];

  return (
    <main>
      {/* Section Header */}
      <section className="bg-ink text-warm-white py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-0.5 bg-ocher" />
            <span className="text-xs font-semibold uppercase tracking-widest text-ocher">
              Sección
            </span>
          </div>
          <h1 className="font-editorial text-4xl md:text-5xl font-bold capitalize">
            {sectionLabel}
          </h1>
          <p className="text-gray-400 mt-3 max-w-2xl">
            Cobertura especializada en {sectionLabel.toLowerCase()}. Análisis, reportajes y opinión desde la perspectiva del Alto Lerma.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-ruby via-ocher to-ruby" />
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-10 md:py-14 bg-warm-white border-b border-warm-gray">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-6 bg-ruby rounded-full" />
              <span className="text-sm font-semibold uppercase tracking-wider text-ruby">
                Nota Destacada
              </span>
            </div>
            <Link
              to={`/articulo/${featuredArticle.slug}`}
              className="group block"
            >
              <div className="grid lg:grid-cols-5 gap-8 items-start">
                {/* Image */}
                <div className="lg:col-span-3 relative rounded-xl overflow-hidden aspect-[16/10] lg:aspect-[16/11]">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                  {featuredArticle.isFeatured && (
                    <span className="absolute top-4 left-4 bg-ocher text-warm-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                      ★ Destacado
                    </span>
                  )}
                </div>
                {/* Content */}
                <div className="lg:col-span-2 flex flex-col justify-center">
                  <h2 className="font-editorial text-2xl md:text-3xl lg:text-4xl font-bold text-ink group-hover:text-ruby transition-colors leading-tight mb-4">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-text-secondary leading-relaxed mb-6 text-base">
                    {featuredArticle.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-text-secondary mb-6">
                    <span className="flex items-center gap-1.5">
                      <User className="w-4 h-4" />
                      {featuredArticle.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {new Date(featuredArticle.pubDate).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2 text-ruby font-semibold group-hover:gap-3 transition-all">
                    Leer artículo completo
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Article Grid */}
      {remainingArticles.length > 0 && (
        <section className="py-10 md:py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-1 h-6 bg-ocher rounded-full" />
              <h2 className="font-editorial text-xl md:text-2xl font-bold text-ink">
                Más en {sectionLabel}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {remainingArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      {sectionArticles.length === 0 && (
        <section className="py-20 text-center">
          <p className="text-text-secondary text-lg">
            No hay artículos publicados en esta sección aún.
          </p>
        </section>
      )}

      {/* Other sections nav */}
      <section className="py-10 bg-warm-gray/30 border-t border-warm-gray">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="font-editorial text-lg font-semibold text-ink mb-4">Explora otras secciones</h3>
          <div className="flex flex-wrap gap-3">
            {SECTIONS.filter((s: Section) => s !== section).map((s: Section) => (
              <Link
                key={s}
                to={`/seccion/${s}`}
                className="px-4 py-2 bg-white border border-warm-gray rounded-full text-sm font-medium text-ink-light hover:border-ruby hover:text-ruby transition-colors capitalize"
              >
                {SECTION_LABELS[s]}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
