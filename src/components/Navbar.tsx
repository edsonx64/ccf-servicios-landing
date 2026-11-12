import React, { useState, useEffect } from 'react';
import { BrandLogo } from './BrandLogo';
import { Calendar, Phone, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenScheduler: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenScheduler }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState<string>('');

  const navItems = [
    { id: 'ecosistemas', label: 'Ecosistemas' },
    { id: 'por-que-importa', label: 'Por Qué Importa' },
    { id: 'calculadora', label: 'Calculadora' },
    { id: 'rentabilidad', label: 'Impacto & ROI' },
    { id: 'portfolio', label: 'Portafolio' },
    { id: 'testimonios', label: 'Casos de Éxito' },
    { id: 'faq', label: 'FAQ' },
  ];

  useEffect(() => {
    const sectionIds = ['ecosistemas', 'por-que-importa', 'calculadora', 'rentabilidad', 'portfolio', 'testimonios', 'faq'];
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 140;
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            return;
          }
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#141414]/95 backdrop-blur-md border-b border-neutral-800 shadow-xl py-2.5'
          : 'bg-[#141414]/85 backdrop-blur-sm border-b border-neutral-800/60 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Zone 1: Brand Wordmark */}
        <a href="#" className="flex items-center gap-2.5 group focus:outline-none shrink-0">
          <BrandLogo size={32} variant="crimson" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl tracking-wider text-white group-hover:text-[#E0445C] transition-colors">
              COCHABAMBA
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] text-[#E0445C] uppercase">
              COLLEGE OF FASHION
            </span>
          </div>
        </a>

        {/* Zone 2: Navigation Fichas-Textos (Sleek Segmented Bar) */}
        <nav className="hidden lg:flex items-center gap-1 p-1 bg-neutral-900/95 border border-neutral-800/90 rounded-full shadow-inner backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-2.5 xl:px-3 py-1 text-xs font-semibold rounded-full transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#E0445C] text-white shadow-sm'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-800/90'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact Actions */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          {/* Schedule Meet button */}
          <button
            onClick={onOpenScheduler}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-700/80 rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#E0445C]" />
            <span>Agendar Meet</span>
          </button>

          {/* Primary Quote CTA */}
          <a
            href="#calculadora"
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E0445C] hover:bg-[#c9354b] rounded-full transition-colors shadow-md shadow-[#E0445C]/20 whitespace-nowrap"
          >
            <span>Cotizar</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-300 hover:text-white focus:outline-none rounded-lg bg-neutral-900 border border-neutral-800"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Structured Ficha Cards */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#181818]/95 backdrop-blur-xl border-b border-neutral-800 px-5 py-4 space-y-3 animate-fadeIn">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-2.5 rounded-lg border flex flex-col justify-between gap-1 transition-all ${
                    isActive
                      ? 'bg-[#221719] border-[#E0445C] text-[#E0445C]'
                      : 'bg-neutral-900/90 border-neutral-800/90 text-neutral-300 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  <span className="text-xs font-semibold">{item.label}</span>
                  <span className="text-[10px] font-mono text-neutral-500">#{item.id}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-3 border-t border-neutral-800 flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenScheduler();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-neutral-800 hover:bg-neutral-700 rounded-lg border border-neutral-700 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#E0445C]" />
              <span>Agendar Reunión (Google Meet)</span>
            </button>
            <a
              href="https://wa.me/59178298222?text=Hola,%20quisiera%20solicitar%20asesor%C3%ADa%20para%20el%20ecosistema%20digital%20de%20mi%20marca%20de%20moda."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-[#25D366] hover:bg-[#1faa4f] rounded-lg cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Contactar WhatsApp (+591 78298222)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
