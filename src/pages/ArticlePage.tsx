import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2, Mail } from 'lucide-react';
import { useState } from 'react'; 
import { getArticleBySlug, getPublishedArticles } from '../data/index';
import { SECTION_LABELS, Section } from '../types/article';
import ArticleCard from '../components/ArticleCard';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug || '');
  const [copied, setCopied] = useState(false); 

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleShare = async () => {
    const shareData = {
      title: article?.title ?? 'Artículo',
      text: article?.description ?? '',
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        console.error('Error al compartir:', err);
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copia el enlace del artículo:', shareUrl);
    }
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(article?.title ?? 'Artículo');
    const body = encodeURIComponent(
      `${article?.description ?? ''}\n\nLee el artículo completo aquí:\n${shareUrl}`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleSocial = (network: 'facebook' | 'x' | 'linkedin') => {
    const url = encodeURIComponent(shareUrl);
    const text = encodeURIComponent(article?.title ?? '');
    const links = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    };
    window.open(links[network], '_blank', 'noopener,noreferrer,width=600,height=500');
  };

  if (!article) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-editorial text-4xl font-bold text-ink mb-4">Artículo no encontrado</h1>
          <p className="text-text-secondary mb-6">El artículo que buscas no existe o fue removido.</p>
          <Link to="/" className="text-ruby font-semibold hover:text-ruby-dark transition-colors inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Link>
        </div>
      </main>
    );
  }

  const relatedArticles = getPublishedArticles()
    .filter((a) => a.section === article.section && a.slug !== article.slug)
    .slice(0, 3);

  const formattedDate = new Date(article.pubDate).toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main>
      <article className="max-w-4xl mx-auto px-4 py-10 md:py-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-text-secondary mb-8">
          <Link to="/" className="hover:text-ruby transition-colors">Inicio</Link>
          <span>/</span>
          {article.section && (
            <>
              <Link to={`/section/${article.section}`} className="hover:text-ruby transition-colors">
                {SECTION_LABELS[article.section as Section]}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-ink font-medium truncate max-w-[200px]">{article.title}</span>
        </nav>

        {article.section && (
          <Link
            to={`/section/${article.section}`}
            className="inline-block text-xs font-bold uppercase tracking-widest text-ruby mb-4 hover:text-ruby-dark transition-colors"
          >
            {SECTION_LABELS[article.section as Section]}
          </Link>
        )}

        <h1 className="font-editorial text-3xl md:text-4xl lg:text-5xl font-bold text-ink leading-tight mb-6">
          {article.title}
        </h1>

        <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8 border-l-4 border-ocher pl-4">
          {article.description}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-6 py-4 border-y border-warm-gray mb-8">
          <span className="flex items-center gap-2 text-sm text-ink">
            <User className="w-4 h-4 text-ruby" />
            <span className="font-medium">{article.author}</span>
          </span>
          <span className="flex items-center gap-2 text-sm text-text-secondary">
            <Calendar className="w-4 h-4" />
            {formattedDate}
          </span>
          <div className="flex items-center gap-2 ml-auto relative">
            {/* 👇 onClick conectado + feedback */}
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-warm-gray transition-colors text-text-secondary hover:text-ruby"
              aria-label="Compartir"
              title={copied ? '¡Enlace copiado!' : 'Compartir'}
            >
              <Share2 className="w-4 h-4" />
            </button>
            {copied && (
              <span className="absolute -bottom-6 right-0 text-xs bg-ink text-warm-white px-2 py-1 rounded whitespace-nowrap">
                ¡Enlace copiado!
              </span>
            )}
            <button
              onClick={handleEmail}
              className="p-2 rounded-full hover:bg-warm-gray transition-colors text-text-secondary hover:text-ruby"
              aria-label="Enviar por correo"
              title="Enviar por correo"
            >
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden mb-10 aspect-[16/9]">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <div className="prose prose-lg max-w-none">
          {article.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-ink-light leading-relaxed mb-6 text-base md:text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags / Share */}
        <div className="mt-12 pt-8 border-t border-warm-gray">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-text-secondary">Compartir:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSocial('facebook')}
                  aria-label="Compartir en Facebook"
                  className="w-8 h-8 rounded-full bg-ink text-warm-white flex items-center justify-center text-xs font-bold hover:bg-ruby transition-colors"
                >
                  f
                </button>
                <button
                  onClick={() => handleSocial('x')}
                  aria-label="Compartir en X"
                  className="w-8 h-8 rounded-full bg-ink text-warm-white flex items-center justify-center text-xs font-bold hover:bg-ruby transition-colors"
                >
                  X
                </button>
                <button
                  onClick={() => handleSocial('linkedin')}
                  aria-label="Compartir en LinkedIn"
                  className="w-8 h-8 rounded-full bg-ink text-warm-white flex items-center justify-center text-xs font-bold hover:bg-ruby transition-colors"
                >
                  in
                </button>
              </div>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-ruby font-semibold hover:text-ruby-dark transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al inicio
            </Link>
          </div>
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <section className="py-12 md:py-16 bg-warm-gray/30 border-t border-warm-gray">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-1 h-6 bg-ruby rounded-full" />
              <h2 className="font-editorial text-xl md:text-2xl font-bold text-ink">
                Artículos Relacionados
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}