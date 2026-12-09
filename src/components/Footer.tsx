import React from 'react';
import { BrandLogo } from './BrandLogo';
import { Phone, Mail, Clock, ShieldCheck, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenScheduler: () => void;
  onOpenPrivacy: (tab?: 'privacy' | 'terms' | 'nda') => void;
  onManageCookies: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenScheduler, onOpenPrivacy, onManageCookies }) => {
  return (
    <footer className="bg-[#0F0F0F] border-t border-neutral-800 text-neutral-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo size={42} variant="crimson" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold text-white tracking-wider">
                  COCHABAMBA
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E0445C]">
                  COLLEGE OF FASHION
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              Desarrollamos ecosistemas digitales para marcas de moda y retail. Unificamos tu e-commerce, puntos de venta, showrooms 3D y automatizaciones con IA en una arquitectura sólida para escalar sin límites.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-neutral-500">
              <span>Cochabamba, Bolivia</span>
              <span aria-hidden="true">·</span>
              <span>Cobertura Internacional</span>
            </div>
          </div>

          {/* Quick Nav Column */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-semibold text-white uppercase tracking-wider block">
              Ecosistemas & Soluciones
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#ecosistemas" className="hover:text-white transition-colors">
                  Web + E-Commerce de Alto Rendimiento
                </a>
              </li>
              <li>
                <a href="#ecosistemas" className="hover:text-white transition-colors">
                  Aplicaciones Nativas & Híbridas
                </a>
              </li>
              <li>
                <a href="#ecosistemas" className="hover:text-white transition-colors">
                  ERP + CRM + Puntos de Venta (POS)
                </a>
              </li>
              <li>
                <a href="#ecosistemas" className="hover:text-white transition-colors">
                  Showrooms 3D + Realidad Aumentada
                </a>
              </li>
              <li>
                <a href="#ecosistemas" className="hover:text-white transition-colors">
                  IA + Agentes Conversacionales 24/7
                </a>
              </li>
              <li>
                <a href="#ecosistemas" className="hover:text-white transition-colors">
                  Big Data + BI + Machine Learning
                </a>
              </li>
              <li>
                <a href="#ecosistemas" className="hover:text-white transition-colors">
                  Fashion Marketing & Brand Management
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-semibold text-white uppercase tracking-wider block">
              Atención & Consultoría Virtual
            </span>

            <div className="space-y-2.5 text-xs">
              <a
                href="https://wa.me/59178298222"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-neutral-300 hover:text-[#25D366] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp: +591 78298222</span>
              </a>

              <a
                href="mailto:info@cochabambacollegeoffashion.com"
                className="flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#E0445C]" />
                <span>info@cochabambacollegeoffashion.com</span>
              </a>

              <div className="flex items-start gap-2.5 text-neutral-400 pt-1">
                <Clock className="w-4 h-4 text-[#1FBBA3] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">Horarios de Reuniones Google Meet:</span>
                  <span>9:00 a 11:00 AM / 3:00 a 6:00 PM (30 min)</span>
                </div>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  onClick={onOpenScheduler}
                  className="px-3 py-2 text-xs font-semibold text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded transition-colors"
                >
                  Agendar Cita Meet
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div>
            © {new Date().getFullYear()} Cochabamba College of Fashion. Todos los derechos reservados.
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href="#portfolio"
              className="text-neutral-400 hover:text-[#E0445C] transition-colors"
            >
              Portafolio
            </a>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <a
              href="#faq"
              className="text-neutral-400 hover:text-[#E0445C] transition-colors"
            >
              Preguntas Frecuentes (FAQ)
            </a>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <a
              href="/privacidad"
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onOpenPrivacy('privacy');
              }}
              className="text-neutral-400 hover:text-white transition-colors"
            >
              Políticas de Privacidad
            </a>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <button
              onClick={onManageCookies}
              className="text-neutral-400 hover:text-white transition-colors"
            >
              Preferencias de cookies
            </button>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <a
              href="/terminos"
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onOpenPrivacy('terms');
              }}
              className="text-neutral-400 hover:text-white transition-colors"
            >
              Términos de Servicio
            </a>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <button
              onClick={() => onOpenPrivacy('nda')}
              className="text-neutral-400 hover:text-[#1FBBA3] transition-colors"
            >
              Acuerdo de Confidencialidad (NDA)
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
