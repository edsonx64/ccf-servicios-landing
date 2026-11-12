import React from 'react';
import { TESTIMONIALS_DATA } from '../data/servicesData';
import { Quote, Star, TrendingUp, CheckCircle } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-20 md:py-28 bg-[#181818] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-14">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#E0445C]">
            Evidencia & Resultados Comprobados
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-none text-balance">
            MARCAS DE MODA QUE TRANSFORMARON SU OPERACIÓN
          </h2>
          <p className="text-base text-neutral-300 font-normal leading-relaxed">
            Historias reales de fundadores y directores de retail que reemplazaron hojas de cálculo dispersas por un ecosistema tecnológico integrado.
          </p>
        </div>

        {/* 3 Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#1F1F1F] border border-neutral-800 rounded-xl p-7 flex flex-col justify-between hover:border-neutral-700 transition-colors relative"
            >
              <div className="space-y-4">
                {/* Metric pill replacement: clean unboxed metadata with dot separator */}
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="font-mono text-[#E0445C] font-semibold">{t.impact}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.period}</span>
                </div>

                {/* Stars rating */}
                <div className="flex items-center gap-1 text-[#E0445C]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                {/* Quote body */}
                <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-normal italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-6 mt-6 border-t border-neutral-800/80 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-neutral-700"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-white block truncate">{t.name}</span>
                  <span className="text-[11px] text-neutral-400 block truncate">{t.role}</span>
                  <span className="text-[10px] text-[#1FBBA3] font-medium block truncate mt-0.5">{t.brand}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fashion Brand Trust Row */}
        <div className="bg-[#141414] border border-neutral-800 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Presencia en la Industria
            </span>
            <div className="font-display text-lg sm:text-xl font-bold text-white">
              INTEGRAMOS MARCAS EN BOLIVIA Y LATINOAMÉRICA
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono tracking-widest text-neutral-400 uppercase">
            <span className="hover:text-white transition-colors">AURA HAUTE COUTURE</span>
            <span className="hover:text-white transition-colors">NATIVA ATELIER</span>
            <span className="hover:text-white transition-colors">KANTU DENIM</span>
            <span className="hover:text-white transition-colors">ICONIC LEATHER</span>
            <span className="hover:text-white transition-colors">ANDINA RETAIL</span>
          </div>
        </div>
      </div>
    </section>
  );
};
