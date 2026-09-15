import { Link } from 'react-router-dom';
import { Newspaper, Mail, MapPin, Phone } from 'lucide-react';
import { SECTIONS, SECTION_LABELS, Section } from '../types/article';

export default function Footer() {
  return (
    <footer className="bg-ink text-warm-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-ruby rounded-sm flex items-center justify-center">
                <Newspaper className="w-5 h-5 text-warm-white" />
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold">Juchari Anapu</h3>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Periodismo independiente local y análisis político desde la región del Alto Lerma, Estado de México. Informando con rigor, independencia y compromiso social.
            </p>
            <p className="text-xs text-gray-500 italic">
              "Un Periódico Político para Todo México"
            </p>
          </div>

          {/* Sections */}
          <div>
            <h4 className="font-editorial text-lg font-semibold mb-4 text-ocher">Secciones</h4>
            <ul className="space-y-2">
              {SECTIONS.map((section: Section) => (
                <li key={section}>
                  <Link
                    to={`/seccion/${section}`}
                    className="text-sm text-gray-400 hover:text-ocher-light transition-colors capitalize"
                  >
                    {SECTION_LABELS[section]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-editorial text-lg font-semibold mb-4 text-ocher">Nosotros</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><span className="hover:text-ocher-light transition-colors cursor-pointer">Quiénes somos</span></li>
              <li><span className="hover:text-ocher-light transition-colors cursor-pointer">Código editorial</span></li>
              <li><span className="hover:text-ocher-light transition-colors cursor-pointer">Equipo editorial</span></li>
              <li><span className="hover:text-ocher-light transition-colors cursor-pointer">Aviso de privacidad</span></li>
              <li><span className="hover:text-ocher-light transition-colors cursor-pointer">Términos de uso</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-editorial text-lg font-semibold mb-4 text-ocher">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-ocher shrink-0" />
                <span>Toluca de Lerdo, Estado de México, México</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-ocher shrink-0" />
                <span>contacto@jucharianapu.mx</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-ocher shrink-0" />
                <span>+52 (722) 555-0123</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Juchari Anapu. Todos los derechos reservados.
          </p>
          <p className="text-xs text-gray-500">
            Periodismo independiente desde la Cuenca del Alto Lerma
          </p>
        </div>
      </div>
    </footer>
  );
}
