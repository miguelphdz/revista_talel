import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';
import { Article, SECTION_LABELS, Section } from '../types/article';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'compact' | 'horizontal';
}

export default function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  const formattedDate = new Date(article.pubDate).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  if (variant === 'horizontal') {
    return (
      <Link
        to={`/articulo/${article.slug}`}
        className="group flex gap-4 p-4 rounded-lg hover:bg-warm-gray/50 transition-all duration-300"
      >
        <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-md overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col justify-center min-w-0">
          {article.section && (
            <span className="text-xs font-semibold text-ruby uppercase tracking-wider mb-1">
              {SECTION_LABELS[article.section as Section]}
            </span>
          )}
          <h3 className="font-editorial text-base md:text-lg font-semibold text-ink group-hover:text-ruby transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h3>
          <p className="text-xs text-text-secondary mt-1 line-clamp-2 hidden md:block">
            {article.description}
          </p>
          <div className="flex items-center gap-3 mt-2 text-xs text-text-secondary">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formattedDate}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link
        to={`/articulo/${article.slug}`}
        className="group block"
      >
        <div className="relative overflow-hidden rounded-md mb-3 aspect-[16/10]">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {article.section && (
            <span className="absolute top-2 left-2 bg-ruby text-warm-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
              {SECTION_LABELS[article.section as Section]}
            </span>
          )}
        </div>
        <h3 className="font-editorial text-sm font-semibold text-ink group-hover:text-ruby transition-colors line-clamp-2 leading-snug">
          {article.title}
        </h3>
        <p className="text-xs text-text-secondary mt-1 flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {formattedDate}
        </p>
      </Link>
    );
  }

  // Default variant
  return (
    <Link
      to={`/articulo/${article.slug}`}
      className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-warm-gray/50"
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {article.section && (
          <span className="absolute top-3 left-3 bg-ruby text-warm-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
            {SECTION_LABELS[article.section as Section]}
          </span>
        )}
        {article.isFeatured && (
          <span className="absolute top-3 right-3 bg-ocher text-warm-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
            Destacado
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-editorial text-lg font-bold text-ink group-hover:text-ruby transition-colors line-clamp-2 leading-snug mb-2">
          {article.title}
        </h3>
        <p className="text-sm text-text-secondary line-clamp-3 leading-relaxed mb-3">
          {article.description}
        </p>
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {article.author}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
        </div>
      </div>
    </Link>
  );
}
