import projectImage1 from '../assets/images/aura_ecommerce_flagship_1794194748469.jpg';
import projectImage2 from '../assets/images/kantu_webar_showroom_1794194749117.jpg';
import projectImage3 from '../assets/images/retail_pos_fashion_erp_1794194277995.jpg';
import projectImage4 from '../assets/images/leather_bi_analytics_1794194749661.jpg';
import projectImage5 from '../assets/images/fashion_mobile_ai_app_1794194279028.jpg';
import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ExternalLink, 
  Sparkles, 
  ArrowRight, 
  Check, 
  Calendar,
  Layers,
  TrendingUp
} from 'lucide-react';

interface PortfolioProject {
  id: string;
  client: string;
  tagline: string;
  ecosystem: string;
  categoryLabel: string;
  impactMetric: string;
  timeline: string;
  image: string;
  summary: string;
  deliverables: string[];
  techStack: string[];
  serviceId: string;
}

interface PortfolioShowcaseProps {
  onOpenScheduler: () => void;
  onSelectServiceForQuote: (serviceId: string) => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({
  onOpenScheduler,
  onSelectServiceForQuote
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const projects: PortfolioProject[] = [
    {
      id: 'aura-couture',
      client: 'AURA Atelier & Haute Couture',
      tagline: 'Flagship Digital & E-Commerce Headless de Alta Gama',
      ecosystem: 'Web + E-Commerce + Lookbook Interactivo',
      categoryLabel: 'E-Commerce & Digital Flagship',
      impactMetric: '+64% en conversión online y carga <1.1s',
      timeline: '4 semanas de desarrollo',
      image: projectImage1,
      summary: 'Diseño y despliegue de una tienda insignia digital para alta costura con lookbook editorial interactivo, checkout express con pasarelas locales (QR Simple, Libélula) e internacionales (Stripe), sincronización de tallas a medida y carga instantánea optimizada para compradores móviles.',
      deliverables: [
        'Arquitectura Headless Commerce con lookbook interactivo por colección',
        'Integración con pasarela QR Simple interbancario y tarjetas globales',
        'SEO especializado para indumentaria de diseñador y alta moda'
      ],
      techStack: ['React', 'Next.js', 'Stripe API', 'QR Simple', 'Tailwind CSS'],
      serviceId: 'web_ecommerce'
    },
    {
      id: 'kantu-denim',
      client: 'KANTU Denim & Urbanwear',
      tagline: 'Showroom 3D Inmersivo & Probador WebAR por Código QR',
      ecosystem: 'Showrooms + Realidad Aumentada + Gemelos 3D',
      categoryLabel: 'Inmersivo & Realidad Aumentada',
      impactMetric: '-48% devoluciones de talla y +3x permanencia',
      timeline: '5 semanas de desarrollo',
      image: projectImage2,
      summary: 'Creación de un showroom digital 3D interactivo para presentar temporadas a clientes finales y distribuidores mayoristas de denim. Incorpora experiencia WebAR activable mediante escaneo de código QR en prendas físicas sin instalar aplicaciones, permitiendo visualizar la caída y detalles de costura.',
      deliverables: [
        'Showroom virtual 360° navegable para compradores mayoristas',
        'Probador WebAR activado por QR en etiquetas físicas de prendas',
        'Modelado y renderizado 3D de prendas con textura realista de denim'
      ],
      techStack: ['Three.js', 'WebAR', 'WebGL', 'Blender Photogrammetry'],
      serviceId: 'showrooms_ar_vr'
    },
    {
      id: 'andina-retail',
      client: 'Textiles Andina Retail',
      tagline: 'ERP Multitienda en Tiempo Real & Punto de Venta (POS)',
      ecosystem: 'ERP + CRM + Puntos de Venta (POS)',
      categoryLabel: 'Operaciones & Retail Multitienda',
      impactMetric: '99.4% precisión de inventario en 6 sucursales',
      timeline: '6 semanas de despliegue',
      image: projectImage3,
      summary: 'Centralización operativa que unificó el inventario central de almacenes y 6 puntos de venta físicos en Cochabamba, La Paz y Santa Cruz con la tienda online. Sistema de facturación electrónica computarizada en línea (SIN) y terminales POS táctiles de respuesta inmediata.',
      deliverables: [
        'Punto de venta táctil sincronizado con stock central en tiempo real',
        'Facturación electrónica computarizada en línea validada por normativa SIN',
        'Módulo de transferencias automáticas y alertas de quiebre de stock'
      ],
      techStack: ['ERP Cloud', 'PostgreSQL', 'POS Touch App', 'Facturación SIN API'],
      serviceId: 'erp_crm_pos'
    },
    {
      id: 'iconic-leather',
      client: 'Iconic Leather Co.',
      tagline: 'Business Intelligence & Demanda Predictiva de Moda',
      ecosystem: 'Big Data + Business Intelligence + ML',
      categoryLabel: 'Inteligencia de Datos & KPIs',
      impactMetric: '+32% margen neto y cero sobreproducción textil',
      timeline: '4 semanas de desarrollo',
      image: projectImage4,
      summary: 'Implementación de tableros de control ejecutivos que consolidan las ventas omnicanal, calculan el margen neto real por modelo y aplican modelos predictivos para calcular la reposición óptima de cuero y herrajes según estacionalidad y curvas de talla.',
      deliverables: [
        'Dashboard ejecutivo con KPIs clave de retail y margen de producto',
        'Modelos de predicción de demanda para evitar quiebres y sobrestock',
        'Segmentación algorítmica de clientes de alto valor (LTV / RFM)'
      ],
      techStack: ['Python', 'Power BI / Metabase', 'Scikit-Learn', 'REST APIs'],
      serviceId: 'bigdata_bi_ml'
    },
    {
      id: 'maison-lucia',
      client: 'Maison Lucía Boutique & Footwear',
      tagline: 'Asistente Estilista con IA & Chatbot WhatsApp 24/7',
      ecosystem: 'IA + Automatizaciones + Mobile Apps',
      categoryLabel: 'Inteligencia Artificial & Mobile',
      impactMetric: '82% consultas y reservas resueltas automáticamente',
      timeline: '3 semanas de desarrollo',
      image: projectImage5,
      summary: 'Despliegue de una app móvil VIP y asistente conversacional de inteligencia artificial conectado a WhatsApp Business e Instagram DM. El asistente asesora en tallas de calzado, recomienda combinaciones de carteras y coordina pedidos y entregas de forma automática las 24 horas.',
      deliverables: [
        'Agente conversacional entrenado con catálogo y políticas de cambio',
        'Integración con WhatsApp Business Cloud API e Instagram DM',
        'App móvil VIP con catálogo exclusivo y notificaciones de nuevos drops'
      ],
      techStack: ['Gemini / OpenAI API', 'WhatsApp Cloud API', 'Flutter', 'Node.js'],
      serviceId: 'ai_automation'
    }
  ];

  // Auto-play timer (pauses when user hovers over the carousel)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % projects.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, projects.length]);

  const handlePrev = () => {
    setCurrentSlide(prev => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setCurrentSlide(prev => (prev + 1) % projects.length);
  };

  const activeProject = projects[currentSlide];

  return (
    <section 
      id="portfolio" 
      className="py-20 md:py-28 bg-[#161616] border-t border-neutral-800 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#E0445C] flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>Casos Reales de Transformación Digital</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-none text-balance">
              PORTFOLIO DE PROYECTOS DESPLEGADOS
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed">
              Explora cómo marcas de moda, diseñadores de autor y cadenas de retail escalan su operación comercial con nuestras soluciones tecnológicas.
            </p>
          </div>

          {/* Carousel Arrows & Indicator */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-neutral-400">
              <strong className="text-white text-sm">{String(currentSlide + 1).padStart(2, '0')}</strong> / {String(projects.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Proyecto anterior"
                className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-[#E0445C] hover:bg-neutral-800 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Proyecto siguiente"
                className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-[#E0445C] hover:bg-neutral-800 transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Project Showcase Card (Main Carousel Frame) */}
        <div className="bg-[#1C1C1C] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left: Photographic Preview */}
            <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[420px] lg:min-h-[520px] overflow-hidden group">
              <img
                src={activeProject.image}
                alt={activeProject.client}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-between p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md rounded-md border border-white/10">
                    {activeProject.categoryLabel}
                  </span>
                  <span className="text-xs text-white/80 font-medium bg-black/40 backdrop-blur-md px-2.5 py-1 rounded">
                    {activeProject.timeline}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-semibold text-[#1FBBA3] uppercase tracking-wider flex items-center gap-1.5 mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span>Impacto Operativo Comprobado</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-display font-bold text-white tracking-wide">
                    {activeProject.impactMetric}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Technical & Strategic Scope */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 bg-[#1A1A1A]">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#E0445C] block">
                    {activeProject.ecosystem}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                    {activeProject.client}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-neutral-400">
                    {activeProject.tagline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-normal">
                  {activeProject.summary}
                </p>

                {/* Key Deliverables */}
                <div className="space-y-2 pt-2 border-t border-neutral-800">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-semibold block">
                    Alcance & Componentes Clave:
                  </span>
                  <ul className="space-y-1.5">
                    {activeProject.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                        <Check className="w-3.5 h-3.5 text-[#1FBBA3] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Tags */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-semibold block mb-1.5">
                    Tecnologías Aplicadas:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.techStack.map((tech, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-0.5 text-[11px] font-mono text-neutral-300 bg-neutral-900 border border-neutral-800 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => onSelectServiceForQuote(activeProject.serviceId)}
                  className="w-full sm:flex-1 py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#E0445C] hover:bg-[#c9354b] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span>Cotizar Proyecto Similar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={onOpenScheduler}
                  className="w-full sm:w-auto py-2.5 px-4 text-xs font-semibold text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#1FBBA3]" />
                  <span>Agendar Meet</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail Selector Strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {projects.map((proj, idx) => {
            const isActive = currentSlide === idx;
            return (
              <button
                key={proj.id}
                onClick={() => setCurrentSlide(idx)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  isActive 
                    ? 'bg-[#221719] border-[#E0445C] shadow-lg shadow-[#E0445C]/10' 
                    : 'bg-neutral-900/80 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800'
                }`}
              >
                <div className="space-y-1">
                  <span className={`text-[10px] font-mono font-semibold uppercase block ${
                    isActive ? 'text-[#E0445C]' : 'text-neutral-500'
                  }`}>
                    Proyecto 0{idx + 1}
                  </span>
                  <div className={`text-xs font-semibold truncate ${
                    isActive ? 'text-white' : 'text-neutral-300'
                  }`}>
                    {proj.client}
                  </div>
                </div>
                <div className="text-[10px] text-neutral-400 line-clamp-1">
                  {proj.categoryLabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
