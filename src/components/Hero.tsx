import projectImage1 from '../assets/images/hero_fashion_tech_1790307650540.jpg';
import React from 'react';
import { ArrowRight, Calendar, MessageSquare, TrendingUp, Cpu, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeroProps {
  onOpenScheduler: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenScheduler }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#141414]">
      {/* Background architectural glow & subtle grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#E0445C] blur-[150px] rounded-full" />
        <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-[#1FBBA3] blur-[170px] rounded-full" />
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
            backgroundSize: '36px 36px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            {/* Quiet category kicker */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E0445C]">
              <span>Cochabamba College of Fashion</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1FBBA3]">Digital Fashion Architecture</span>
            </div>

            {/* Display Headline */}
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[0.95] max-w-2xl text-balance">
              DESARROLLAMOS <span className="text-[#E0445C]">ECOSISTEMAS DIGITALES</span> PARA MARCAS DE MODA Y RETAIL
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-neutral-300 font-normal leading-relaxed max-w-xl">
              De operación manual a sistema inteligente. Ya sea soluciones individuales de alto impacto o sistemas completos integrados: diseñamos tecnología para vender más, operar con precisión y liderar el mercado.
            </p>

            {/* 3 Core Value Pillars */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm font-semibold text-neutral-200 border-y border-neutral-800 py-3 max-w-lg">
              <span className="text-white flex items-center gap-1.5">
                <span className="text-[#E0445C] font-bold text-base">+</span> Más Ventas
              </span>
              <span className="text-neutral-600" aria-hidden="true">/</span>
              <span className="text-white flex items-center gap-1.5">
                <span className="text-[#1FBBA3] font-bold text-base">+</span> Control Operativo
              </span>
              <span className="text-neutral-600" aria-hidden="true">/</span>
              <span className="text-white flex items-center gap-1.5">
                <span className="text-[#E0445C] font-bold text-base">+</span> Escalabilidad Real
              </span>
            </div>

            {/* CTAs Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#calculadora"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#E0445C] hover:bg-[#c9354b] rounded transition-all shadow-lg shadow-[#E0445C]/25 group"
              >
                <span>Cotizar Alcance del Servicio</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                onClick={onOpenScheduler}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold text-neutral-200 hover:text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 rounded transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#1FBBA3]" />
                <span>Agendar Meet (30 min)</span>
              </button>

              <a
                href="https://wa.me/59178298222?text=Hola,%20quisiera%20dise%C3%B1ar%20la%20arquitectura%20digital%20de%20mi%20marca%20de%20moda."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-semibold text-neutral-200 hover:text-white bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 rounded transition-colors"
                title="Escribir por WhatsApp"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>

            {/* Trust claim */}
            <div className="pt-2 text-xs text-neutral-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1FBBA3] animate-pulse" />
              <span>Horarios de consultoría disponibles hoy: 9:00 - 11:00 AM y 3:00 - 6:00 PM</span>
            </div>
          </div>

          {/* Right Column: Visual Showcase & Hard Numbers Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl">
              {/* High-res generated fashion tech imagery */}
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
                <img
                  src={projectImage1}
                  alt="Ecosistema Digital Fashion Tech"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback container in case image path has any loading delay
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/30 to-transparent" />
                
                {/* Brand Logo badge overlay */}
                <div className="absolute top-4 right-4 bg-[#141414]/80 backdrop-blur-md border border-neutral-700/60 p-2 rounded">
                  <BrandLogo size={28} variant="crimson" />
                </div>
              </div>

              {/* Verified Metrics Cards (Slide 03 data) */}
              <div className="p-5 sm:p-6 bg-[#1a1a1a] border-t border-neutral-800 space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Resultados Reales en la Industria
                  </span>
                  <span className="text-xs text-[#1FBBA3] font-mono">Retail Intelligence</span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 bg-neutral-900/90 rounded border border-neutral-800">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#E0445C] block">
                      +30%
                    </span>
                    <span className="text-[11px] text-neutral-300 font-medium leading-tight block mt-1">
                      ROI en marcas guiadas por datos
                    </span>
                  </div>

                  <div className="p-3 bg-neutral-900/90 rounded border border-neutral-800">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#1FBBA3] block">
                      -40%
                    </span>
                    <span className="text-[11px] text-neutral-300 font-medium leading-tight block mt-1">
                      En costos con automatización e IA
                    </span>
                  </div>

                  <div className="p-3 bg-neutral-900/90 rounded border border-neutral-800">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-white block">
                      +3x
                    </span>
                    <span className="text-[11px] text-neutral-300 font-medium leading-tight block mt-1">
                      Engagement con experiencias 3D/AR
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-neutral-400">
                  <span>Tu marca puede liderar el futuro de la moda</span>
                  <a
                    href="#por-que-importa"
                    className="text-[#E0445C] hover:underline font-semibold flex items-center gap-1"
                  >
                    Ver estadísticas McKinsey & IBM
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
