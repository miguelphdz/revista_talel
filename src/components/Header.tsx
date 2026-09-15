import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Newspaper } from 'lucide-react';
import { SECTIONS, SECTION_LABELS, Section } from '../types/article';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-warm-gray">
      {/* Top bar */}
      <div className="bg-ink text-warm-white text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span className="font-sans tracking-wide">Edición Independiente — Estado de México</span>
          <span className="hidden sm:block font-sans tracking-wide">
            {new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-ruby rounded-sm flex items-center justify-center group-hover:bg-ruby-dark transition-colors">
              <Newspaper className="w-6 h-6 text-warm-white" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl md:text-3xl font-bold text-ink leading-tight tracking-tight">
                Juchari Anapu
              </h1>
              <p className="text-[10px] md:text-xs text-text-secondary font-sans tracking-widest uppercase">
                Un Periódico Político para Todo México
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-3 py-2 text-sm font-medium transition-colors rounded ${
                isActive('/') ? 'text-ruby bg-ruby/5' : 'text-ink-light hover:text-ruby hover:bg-ruby/5'
              }`}
            >
              Inicio
            </Link>
            {SECTIONS.map((section: Section) => (
              <Link
                key={section}
                to={`/seccion/${section}`}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded capitalize ${
                  isActive(`/seccion/${section}`)
                    ? 'text-ruby bg-ruby/5'
                    : 'text-ink-light hover:text-ruby hover:bg-ruby/5'
                }`}
              >
                {SECTION_LABELS[section]}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-ink-light hover:text-ruby transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Decorative line */}
      <div className="editorial-line" />

      {/* Mobile nav */}
      {isMenuOpen && (
        <nav className="lg:hidden bg-warm-white border-b border-warm-gray animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`px-4 py-3 text-sm font-medium rounded transition-colors ${
                isActive('/') ? 'text-ruby bg-ruby/5' : 'text-ink-light hover:text-ruby hover:bg-ruby/5'
              }`}
            >
              Inicio
            </Link>
            {SECTIONS.map((section: Section) => (
              <Link
                key={section}
                to={`/seccion/${section}`}
                onClick={() => setIsMenuOpen(false)}
                className={`px-4 py-3 text-sm font-medium rounded capitalize transition-colors ${
                  isActive(`/seccion/${section}`)
                    ? 'text-ruby bg-ruby/5'
                    : 'text-ink-light hover:text-ruby hover:bg-ruby/5'
                }`}
              >
                {SECTION_LABELS[section]}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
