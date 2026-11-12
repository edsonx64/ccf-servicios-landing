import React from 'react';
import { Target, Layers, BarChart2, Award, CheckCircle2 } from 'lucide-react';

export const WhyItMatters: React.FC = () => {
  return (
    <section id="por-que-importa" className="py-20 md:py-28 bg-[#181818] border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#E0445C]">
            Evidencia & Realidad del Mercado Retail
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-none text-balance">
            ¿POR QUÉ ESTO IMPORTA PARA TU MARCA?
          </h2>
          <p className="text-base sm:text-lg text-neutral-300 font-normal leading-relaxed">
            El consumidor actual de moda no tolera fricciones ni experiencias fragmentadas entre su teléfono, las redes sociales y el mostrador de tu tienda física.
          </p>
        </div>

        {/* 3 Hard Data Cards (McKinsey, IBM, Industry Standards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* McKinsey Card */}
          <div className="bg-[#1F1F1F] p-7 rounded-lg border border-neutral-800 hover:border-[#E0445C]/50 transition-colors flex flex-col justify-between relative group">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-mono uppercase tracking-wider text-[#E0445C]">Reporte McKinsey</span>
                <span>Personalización</span>
              </div>
              <div className="font-display text-5xl font-bold text-white">
                +40% <span className="text-sm font-sans font-medium text-[#1FBBA3] block">Más Ingresos</span>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                McKinsey encontró que el <strong className="text-white">71% de los consumidores</strong> espera interacciones personalizadas y que las marcas líderes en personalización generan 40% más ingresos provenientes de estas actividades.
              </p>
            </div>
            <div className="pt-6 border-t border-neutral-800/80 text-xs text-neutral-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1FBBA3]" />
              <span>Mayor lealtad y ticket promedio</span>
            </div>
          </div>

          {/* Omnichannel Card */}
          <div className="bg-[#1F1F1F] p-7 rounded-lg border border-neutral-800 hover:border-[#1FBBA3]/50 transition-colors flex flex-col justify-between relative group">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-mono uppercase tracking-wider text-[#1FBBA3]">Consumo Omnicanal</span>
                <span>Expectativa 2026</span>
              </div>
              <div className="font-display text-5xl font-bold text-white">
                78% <span className="text-sm font-sans font-medium text-neutral-300 block">De los Consumidores</span>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                El <strong className="text-white">78% de los compradores de moda</strong> espera experiencias 100% consistentes en todos los puntos de contacto: desde catálogo web, Instagram, hasta el stock de tu sucursal.
              </p>
            </div>
            <div className="pt-6 border-t border-neutral-800/80 text-xs text-neutral-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1FBBA3]" />
              <span>Elimina la frustración de compra</span>
            </div>
          </div>

          {/* IBM AI Card */}
          <div className="bg-[#1F1F1F] p-7 rounded-lg border border-neutral-800 hover:border-[#E0445C]/50 transition-colors flex flex-col justify-between relative group">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-mono uppercase tracking-wider text-[#E0445C]">Estudio IBM</span>
                <span>Inteligencia Artificial</span>
              </div>
              <div className="font-display text-5xl font-bold text-white">
                67% <span className="text-sm font-sans font-medium text-[#E0445C] block">De Líderes Empresariales</span>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                IBM reporta que el <strong className="text-white">67% de los líderes ya implementa IA generativa</strong> en servicio al cliente, automatizando consultas de tallas, disponibilidad y coordinación logística sin esperas.
              </p>
            </div>
            <div className="pt-6 border-t border-neutral-800/80 text-xs text-neutral-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1FBBA3]" />
              <span>Atención 24/7 sin multiplicar nómina</span>
            </div>
          </div>
        </div>

        {/* Brand Philosophy Banner from User Brief */}
        <div className="bg-[#141414] rounded-xl border border-neutral-800 p-8 md:p-12 relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white uppercase tracking-tight">
              TU EMPRESA NECESITA TECNOLOGÍA <span className="text-[#E0445C]">CONECTADA A SU ESTRATEGIA</span>
            </h3>
            <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
              No implementamos herramientas por moda ni adornamos tu negocio con software superfluo. Diseñamos sistemas para <strong className="text-white font-medium">vender más</strong>, <strong className="text-white font-medium">operar mejor</strong>, <strong className="text-white font-medium">conocer a tus clientes</strong> y <strong className="text-white font-medium">tomar decisiones con datos</strong>.
            </p>
          </div>

          {/* 4 Pillars from Slide 02 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-neutral-800 relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded bg-neutral-900 border border-neutral-800 text-[#E0445C]">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-white block">Estrategia</span>
                <span className="text-xs text-neutral-400">Arquitectura de negocio</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded bg-neutral-900 border border-neutral-800 text-[#1FBBA3]">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-white block">Tecnología</span>
                <span className="text-xs text-neutral-400">Robusta e interoperable</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded bg-neutral-900 border border-neutral-800 text-[#E0445C]">
                <BarChart2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-white block">Datos</span>
                <span className="text-xs text-neutral-400">KPIs e inteligencia real</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded bg-neutral-900 border border-neutral-800 text-[#1FBBA3]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-white block">Resultados</span>
                <span className="text-xs text-neutral-400">Crecimiento medible</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
