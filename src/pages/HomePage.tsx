import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Mail, MapPin, Send } from 'lucide-react';
import { getPublishedArticles, getFeaturedArticles, getGeneralArticles } from '../data';
import { SECTION_LABELS, Section } from '../types/article';
import ArticleCard from '../components/ArticleCard';

export default function HomePage() {
  const featured = getFeaturedArticles();
  const generalArticles = getGeneralArticles();
  const allArticles = getPublishedArticles();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featured.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % featured.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + featured.length) % featured.length);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-ink text-warm-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/95 to-ruby-dark/30" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url(src/public/banner.avif)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="animate-fade-in">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 bg-ruby" />
                <span className="text-xs font-semibold uppercase tracking-widest text-ocher">
                  Periodismo Independiente
                </span>
              </div>
              <h2 className="font-editorial text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                La voz {' '}
                <span className="text-ocher">obrera y campesina</span>{' '}
                de México
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
                Somos es una revista digital dedicada a todos aquellos jóvenes que inician su carrera en este noble oficio de la política. Es un espacio en donde especialistas y luchadores sociales con amplia experiencia nos comparten conocimientos, postulados y recomendaciones, que ayuden a las nuevas generaciones a disputar los espacios de toma de decisiones de nuestro país.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/seccion/columnistas"
                  className="inline-flex items-center gap-2 bg-ruby hover:bg-ruby-dark text-warm-white px-6 py-3 rounded font-medium transition-colors"
                >
                  Leer última edición
                  <ArrowRight className="w-4 h-4" />
                </Link>
                
              </div>
            </div>

            {/* Featured cover */}
            <div className="relative hidden lg:block">
              <div className="relative rounded-lg overflow-hidden shadow-2xl shadow-ruby/20">
                <img
                  src={featured[0]?.image}
                  alt={featured[0]?.title}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-ocher mb-2 block">
                    Nota Principal
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-warm-white leading-snug">
                    {featured[0]?.title}
                  </h3>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-ocher/30 rounded-lg" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-ruby/20 rounded-lg" />
            </div>
          </div>
        </div>
        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-ruby via-ocher to-ruby" />
      </section>

      {/* Carousel Section */}
      <section className="py-12 md:py-16 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-editorial text-2xl md:text-3xl font-bold text-ink">
                Artículos Destacados
              </h2>
              <p className="text-sm text-text-secondary mt-1">
                Lo más relevante de nuestra edición actual
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="p-2 rounded-full border border-warm-gray hover:border-ruby hover:text-ruby transition-colors"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-full border border-warm-gray hover:border-ruby hover:text-ruby transition-colors"
                aria-label="Siguiente"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Carousel */}
          <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {featured.map((article, index) => (
                <div key={article.slug} className="w-full shrink-0 px-1">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative rounded-lg overflow-hidden aspect-[16/10] md:aspect-[4/3]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                      {article.section && (
                        <span className="absolute top-4 left-4 bg-ruby text-warm-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                          {SECTION_LABELS[article.section as Section]}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-editorial text-2xl md:text-3xl font-bold text-ink leading-tight mb-4">
                        {article.title}
                      </h3>
                      <p className="text-text-secondary leading-relaxed mb-6">
                        {article.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-text-secondary mb-6">
                        <span>Por {article.author}</span>
                        <span>•</span>
                        <span>
                          {new Date(article.pubDate).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </span>
                      </div>
                      <Link
                        to={`/articulo/${article.slug}`}
                        className="inline-flex items-center gap-2 text-ruby font-semibold hover:text-ruby-dark transition-colors"
                      >
                        Leer artículo completo
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      {/* Slide indicator */}
                      <div className="flex items-center gap-2 mt-6">
                        {featured.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentSlide(i)}
                            className={`h-1.5 rounded-full transition-all ${
                              i === index ? 'w-8 bg-ruby' : 'w-3 bg-warm-gray hover:bg-ocher'
                            }`}
                            aria-label={`Ir a slide ${i + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* General Articles Grid */}
      {generalArticles.length > 0 && (
        <section className="py-12 md:py-16 bg-white border-y border-warm-gray">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-ocher rounded-full" />
              <h2 className="font-editorial text-2xl md:text-3xl font-bold text-ink">
                Más Noticias
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {generalArticles.slice(0, 6).map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest by section */}
      <section className="py-12 md:py-16 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-ruby rounded-full" />
            <h2 className="font-editorial text-2xl md:text-3xl font-bold text-ink">
              Últimas Publicaciones
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-x-8">
            {allArticles.slice(0, 8).map((article) => (
              <ArticleCard key={article.slug} article={article} variant="horizontal" />
            ))}
          </div>
        </div>
      </section>

      {/* About & Vision Section */}
      <section className="py-16 md:py-20 bg-ink text-warm-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 bg-ocher" />
                <span className="text-xs font-semibold uppercase tracking-widest text-ocher">
                  Nuestra Visión
                </span>
              </div>
              <h2 className="font-editorial text-3xl md:text-4xl font-bold leading-tight mb-6">
                Periodismo al servicio de la{' '}
                <span className="text-ocher">comunidad</span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Es publicado por el Grupo Talel, formado el 15 de febrero del 2026 por estudiantes y egresados de la Facultad de Ciencias Políticas de la UNAM, con amplia experiencia en la lucha popular. Los militantes del Grupo Talel, como órgano colegiado, actuarán como Comité Editorial, donde se definirán la ejecución y dirección de estos diferentes instrumentos, así como el trabajo de propaganda en general.
              </p>
            </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-ink-light rounded-lg p-6 border border-gray-800">
                    <h4 className="font-editorial text-lg font-semibold text-ocher mb-2">Independencia</h4>
                    <p className="text-sm text-gray-400">Sin compromisos con poderes políticos ni económicos. Nuestra lealtad es con las clases trabajadoras.</p>
                  </div>
                  <div className="bg-ink-light rounded-lg p-6 border border-gray-800">
                    <h4 className="font-editorial text-lg font-semibold text-ocher mb-2">Formación</h4>
                    <p className="text-sm text-gray-400">Materiales de estudio y análisis para la organización y la acción colectiva.</p>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-ink-light rounded-lg p-6 border border-gray-800">
                    <h4 className="font-editorial text-lg font-semibold text-ocher mb-2">Cercanía</h4>
                    <p className="text-sm text-gray-400">Periodismo desde y para la comunidad. Conocemos el territorio y sus necesidades.</p>
                  </div>
                  <div className="bg-ink-light rounded-lg p-6 border border-gray-800">
                    <h4 className="font-editorial text-lg font-semibold text-ocher mb-2">Distribución</h4>
                    <p className="text-sm text-gray-400">Boletines físicos que llegan directamente a campesinos y obreros con lenguaje claro.</p>
                  </div>
                </div>
              </div>          </div>
        </div>
      </section>

      {/* Newsletter / Contact Section */}
      <section id="newsletter" className="py-16 md:py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-ruby" />
                <span className="text-xs font-semibold uppercase tracking-widest text-ruby">
                  Contacto
                </span>
              </div>
              <h3 className="font-editorial text-2xl md:text-3xl font-bold text-ink mb-4">
                ¿Quieres colaborar o denunciar?
              </h3>
              <p className="text-text-secondary leading-relaxed mb-8">
                Tu experiencia y conocimiento son valiosos para nuestro proyecto. Si quieres escribir como colaborador, tienes información de interés público, una denuncia ciudadana o quieres participar en nuestros cursos de formación, contáctanos. Garantizamos confidencialidad.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-warm-gray">
                  <div className="w-10 h-10 bg-ruby/10 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-ruby" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-ink text-sm">Correo electrónico</h4>
                    <p className="text-sm text-text-secondary">talel7222@gmail.com</p>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
