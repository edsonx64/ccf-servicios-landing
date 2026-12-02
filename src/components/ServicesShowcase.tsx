import projectImage1 from '../assets/images/showroom_ar_vr_fashion_1790307660995.jpg';
import React, { useState } from 'react';
import { SERVICES_LIST, SERVICE_CATEGORIES } from '../data/servicesData';
import { ServiceItem } from '../types';
import { 
  Globe, 
  Smartphone, 
  Database, 
  Box, 
  Bot, 
  BarChart3, 
  Award, 
  Check, 
  ArrowRight,
  Sparkles,
  Layers,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

interface ServicesShowcaseProps {
  onSelectServiceForQuote: (serviceId: string) => void;
}

export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({ onSelectServiceForQuote }) => {
  const [selectedServiceModal, setSelectedServiceModal] = useState<ServiceItem | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [expandedCatalogIndex, setExpandedCatalogIndex] = useState<number | null>(null);

  // Icon mapping
  const getIcon = (iconName: string, className: string = 'w-5 h-5') => {
    switch (iconName) {
      case 'Globe': return <Globe className={className} />;
      case 'Smartphone': return <Smartphone className={className} />;
      case 'Database': return <Database className={className} />;
      case 'Box': return <Box className={className} />;
      case 'Bot': return <Bot className={className} />;
      case 'BarChart3': return <BarChart3 className={className} />;
      case 'Award': return <Award className={className} />;
      default: return <Layers className={className} />;
    }
  };

  const filteredServices = activeCategoryFilter === 'all'
    ? SERVICES_LIST
    : SERVICES_LIST.filter(s => s.category === activeCategoryFilter);

  return (
    <section id="ecosistemas" className="py-20 md:py-28 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#E0445C]">
              Capacidades & Alcance Técnico
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-none text-balance">
              7 MACRO-ECOSISTEMAS & SOLUCIONES INTEGRALES
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed">
              Diseñamos arquitecturas digitales completas o módulos específicos que se acoplan sin fricción a tu infraestructura existente.
            </p>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-neutral-900 border border-neutral-800 rounded-lg overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveCategoryFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeCategoryFilter === 'all'
                  ? 'bg-[#E0445C] text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Todos ({SERVICES_LIST.length})
            </button>
            <button
              onClick={() => setActiveCategoryFilter('web_commerce')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeCategoryFilter === 'web_commerce'
                  ? 'bg-[#E0445C] text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Web & Commerce
            </button>
            <button
              onClick={() => setActiveCategoryFilter('operations')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeCategoryFilter === 'operations'
                  ? 'bg-[#E0445C] text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              ERP / CRM / POS
            </button>
            <button
              onClick={() => setActiveCategoryFilter('immersive')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeCategoryFilter === 'immersive'
                  ? 'bg-[#E0445C] text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Showrooms 3D & AR
            </button>
            <button
              onClick={() => setActiveCategoryFilter('intelligence')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeCategoryFilter === 'intelligence'
                  ? 'bg-[#E0445C] text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              IA & Datos
            </button>
            <button
              onClick={() => setActiveCategoryFilter('marketing')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeCategoryFilter === 'marketing'
                  ? 'bg-[#E0445C] text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Fashion Marketing
            </button>
          </div>
        </div>

        {/* Bento Grid Layout of Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => {
            const isMarquee = service.id === 'web_ecommerce' || service.id === 'showrooms_ar_vr';
            return (
              <div
                key={service.id}
                className={`bg-[#1A1A1A] border border-neutral-800 rounded-lg p-6 sm:p-7 flex flex-col justify-between hover:border-[#E0445C]/60 transition-all group ${
                  isMarquee && activeCategoryFilter === 'all' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  {/* Card top row */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded bg-neutral-900 border border-neutral-800 text-[#E0445C] group-hover:text-white group-hover:bg-[#E0445C] transition-colors">
                        {getIcon(service.iconName)}
                      </div>
                      <span className="font-mono text-xs font-semibold text-neutral-400 tracking-wider">
                        MOD-{service.number}
                      </span>
                    </div>

                    {service.popular && (
                      <span className="text-[11px] font-semibold text-[#1FBBA3] tracking-wide uppercase">
                        Más Solicitado
                      </span>
                    )}
                  </div>

                  {/* Service Title */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                    {service.name}
                  </h3>

                  {/* Short Description */}
                  <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-normal">
                    {service.shortDescription}
                  </p>

                  {/* Visual preview if marquee */}
                  {isMarquee && service.id === 'showrooms_ar_vr' && (
                    <div className="mb-6 rounded overflow-hidden aspect-[21/9] border border-neutral-800 relative">
                      <img
                        src={projectImage1}
                        alt="Showroom Digital y Realidad Aumentada para Moda"
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                        <span className="text-xs text-white font-medium">
                          Experiencias 3D interactivas y escáner QR de prendas
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Key Deliverables List */}
                  <div className="space-y-2 mb-6 border-t border-neutral-800/80 pt-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
                      Entregables Clave:
                    </span>
                    {service.deliverables.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                        <Check className="w-3.5 h-3.5 text-[#1FBBA3] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Bottom CTA & Impact */}
                <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <span className="text-neutral-400 block text-[10px] uppercase font-mono">Impacto Estimado</span>
                    <span className="text-[#1FBBA3] font-medium text-xs truncate max-w-[190px] block">
                      {service.businessImpact}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedServiceModal(service)}
                      className="px-2.5 py-1.5 text-xs text-neutral-300 hover:text-white hover:bg-neutral-800 rounded transition-colors"
                    >
                      Detalles
                    </button>
                    <button
                      onClick={() => onSelectServiceForQuote(service.id)}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#E0445C] hover:bg-[#c9354b] rounded transition-colors whitespace-nowrap"
                    >
                      <span>Cotizar</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 13 Comprehensive Solutions Grid from Slide 04 */}
        <div className="mt-16 bg-[#181818] border border-neutral-800 rounded-xl p-8 sm:p-10">
          <div className="max-w-2xl mb-8 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1FBBA3]">
              Catálogo Tecnológico Integral
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              SOLUCIONES TECNOLÓGICAS INTEGRALES PARA MODA
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Haz clic en cualquiera de las soluciones para conocer su alcance técnico y cómo impacta en la escala de tu marca.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {[
              {
                title: 'Desarrollo de Páginas Web',
                category: 'Web & E-Commerce',
                serviceId: 'web_ecommerce',
                description: 'Diseño y desarrollo de sitios web y lookbooks interactivos de alto impacto estético, optimizados para velocidad de carga (<1.2s), posicionamiento SEO en moda y conversión fluida hacia ventas.'
              },
              {
                title: 'Desarrollo de aplicaciones Nativas / Web / Híbridas',
                category: 'Mobile Apps',
                serviceId: 'mobile_apps',
                description: 'Aplicaciones móviles para iOS y Android con acceso VIP, catálogo offline para eventos, pasarelas de pago integradas y notificaciones push segmentadas por lanzamientos de colección.'
              },
              {
                title: 'Desarrollo de agentes de inteligencia artificial',
                category: 'Inteligencia Artificial',
                serviceId: 'ai_automation',
                description: 'Asistentes y agentes inteligentes entrenados con tu catálogo, medidas y estilo de marca para asesorar clientes, sugerir combinaciones de prendas y resolver consultas 24/7.'
              },
              {
                title: 'Automatizaciones y sistemas MCP',
                category: 'Automatización & APIs',
                serviceId: 'ai_automation',
                description: 'Conexión técnica y automatización de flujos entre e-commerce, almacén central, canales de mensajería y operadores logísticos para suprimir errores y tareas manuales repetitivas.'
              },
              {
                title: 'Implantación de ERPs',
                category: 'Operaciones & Stock',
                serviceId: 'erp_crm_pos',
                description: 'Centralización integral de inventarios multitienda, facturación fiscal electrónica, órdenes de compra textil, control de almacenes y gestión contable en tiempo real.'
              },
              {
                title: 'CRM para Empresas de Moda',
                category: 'CRM',
                serviceId: 'erp_crm_pos',
                description: 'Ficha 360° de cada cliente: historial de compras por temporada, tallas, medidas, preferencias de estilo y segmentación para una fidelización e hiperpersonalización continua.'
              },
              {
                title: 'Brand Management & Estrategia de Marca',
                category: 'Brand Management',
                serviceId: 'fashion_marketing_brand',
                description: 'Construcción y posicionamiento de identidad de marca, manual de estilo de moda, dirección de arte, storytelling y coherencia visual en todos los puntos de contacto comerciales.'
              },
              {
                title: 'Fashion Marketing & Gestión de Redes Sociales',
                category: 'Fashion Marketing',
                serviceId: 'fashion_marketing_brand',
                description: 'Estrategias de adquisición omnicanal para marcas de moda, campañas orientadas a ROAS en Meta Ads y TikTok, y curaduría editorial de redes sociales para construir posicionamiento, comunidad y generación de demanda continua.'
              },
              {
                title: 'Análisis de Datos de Moda KPIs - ROI',
                category: 'BI & Machine Learning',
                serviceId: 'bigdata_bi_ml',
                description: 'Tableros de control en tiempo real para auditar rotación de stock por colección, margen real por prenda, ticket promedio y retorno publicitario para decisiones basadas en datos.'
              },
              {
                title: 'Desarrollo de Chatbots con IA',
                category: 'Atención al Cliente 24/7',
                serviceId: 'ai_automation',
                description: 'Chatbots conversacionales omnicanal en WhatsApp Business e Instagram DM que atienden cotizaciones, muestran catálogo y coordinan pedidos de manera instantánea y natural.'
              },
              {
                title: 'Diseño de Showrooms digitales 3D',
                category: 'Experiencias Inmersivas',
                serviceId: 'showrooms_ar_vr',
                description: 'Espacios virtuales inmersivos en 3D para presentar colecciones completas a clientes VIP y compradores mayoristas internacionales sin incurrir en costos de traslados físicos.'
              },
              {
                title: 'QR code y AR para productos de moda',
                category: 'Realidad Aumentada',
                serviceId: 'showrooms_ar_vr',
                description: 'Etiquetas inteligentes con códigos QR que despliegan probadores virtuales y experiencias de Realidad Aumentada (WebAR) en el smartphone del cliente sin descargar aplicaciones.'
              },
              {
                title: 'Gemelos digitales para prendas y calzado',
                category: 'Modelado 3D High-End',
                serviceId: 'showrooms_ar_vr',
                description: 'Modelado y renderizado 3D de alta fidelidad con simulación física de caída de telas, texturas y costuras para e-commerce avanzado, preventas y desfiles virtuales.'
              },
              {
                title: 'Desarrollo de Soluciones Tecnológicas a Medida',
                category: 'Soluciones a Medida',
                serviceId: 'web_ecommerce',
                description: 'Diseño, arquitectura y desarrollo de software exclusivo adaptado a los flujos operativos, modelos de negocio singulares y necesidades específicas de tu marca de moda o cadena de retail. Desarrollamos integraciones personalizadas entre plataformas e-commerce, pasarelas locales, sistemas logísticos, lectores RFID/barras y almacenes centrales sin limitaciones de plataformas prediseñadas.',
                bullets: [
                  'Arquitectura de software exclusiva y código propietario sin dependencias cautivas',
                  'Integraciones directas de hardware y software (RFID, códigos de barra, POS y almacén)',
                  'Desarrollo de APIs a medida y sincronización con operadores logísticos y marketplaces'
                ]
              },
              {
                title: 'Capacitaciones (Fashion Marketing, Brand Management, Patronaje Digital y Escaparatismo y Visual Merchandising)',
                category: 'Capacitaciones & Formación',
                serviceId: 'fashion_marketing_brand',
                description: 'Programas de formación especializada in-company dictados por expertos para profesionalizar y potenciar equipos de moda y retail en cuatro pilares estratégicos fundamentales.',
                bullets: [
                  'Fashion Marketing: Embudos de adquisición digital y performance publicitario orientado a ROAS en Meta y TikTok',
                  'Brand Management: Construcción de identidad, dirección de arte, manuales de marca y storytelling de alta costura',
                  'Patronaje Digital: Modelado 2D/3D computarizado, escalado industrial y reducción de merma textil',
                  'Escaparatismo y Visual Merchandising: Diseño de vitrinas de alto impacto y arquitectura comercial en tienda física'
                ]
              }
            ].map((item: {
              title: string;
              category: string;
              serviceId: string;
              description: string;
              bullets?: string[];
            }, idx) => {
              const isExpanded = expandedCatalogIndex === idx;
              return (
                <div
                  key={idx}
                  className={`bg-neutral-900/90 border rounded-lg transition-all overflow-hidden ${
                    isExpanded 
                      ? 'border-[#E0445C] bg-[#1e1e1e] shadow-lg shadow-black/40' 
                      : 'border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-850'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedCatalogIndex(isExpanded ? null : idx)}
                    className="w-full p-4 text-left flex items-start justify-between gap-3 group cursor-pointer"
                    aria-expanded={isExpanded}
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-semibold text-[#E0445C] uppercase tracking-wider block">
                        {item.category}
                      </span>
                      <div className="text-sm font-semibold text-neutral-200 group-hover:text-white transition-colors leading-snug">
                        {item.title}
                      </div>
                    </div>
                    <div className={`p-1.5 rounded-md transition-all shrink-0 mt-0.5 ${
                      isExpanded 
                        ? 'bg-[#E0445C] text-white rotate-180' 
                        : 'bg-neutral-800 text-neutral-400 group-hover:text-white group-hover:bg-neutral-700'
                    }`}>
                      <ChevronDown className="w-4 h-4 transition-transform duration-200" />
                    </div>
                  </button>

                  {/* Expandable Description Drawer */}
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 border-t border-neutral-800/80 text-xs text-neutral-300 space-y-3 animate-fadeIn">
                      <p className="leading-relaxed font-normal text-neutral-300 bg-neutral-900/60 p-3 rounded border border-neutral-800/50">
                        {item.description}
                      </p>

                      {item.bullets && item.bullets.length > 0 && (
                        <div className="bg-neutral-950/70 p-3 rounded border border-neutral-800/60 space-y-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#E0445C] font-semibold block">
                            Pilares & Alcance del Servicio:
                          </span>
                          <ul className="space-y-1.5">
                            {item.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2 text-[11px] text-neutral-300">
                                <Check className="w-3.5 h-3.5 text-[#1FBBA3] shrink-0 mt-0.5" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-[#1FBBA3] font-medium flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          <span>Módulo compatible con ecosistema 360°</span>
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectServiceForQuote(item.serviceId);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-neutral-800 hover:bg-[#E0445C] rounded transition-colors"
                        >
                          <span>Cotizar módulo</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal for In-depth Deliverables & Technical Scope */}
        {selectedServiceModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[#1C1C1C] border border-neutral-700 rounded-xl max-w-lg w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between border-b border-neutral-800 pb-4">
                <div>
                  <span className="text-xs font-mono text-[#E0445C] uppercase">
                    Ecosistema Digital #{selectedServiceModal.number}
                  </span>
                  <h4 className="font-display text-2xl font-bold text-white mt-1">
                    {selectedServiceModal.name}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedServiceModal(null)}
                  className="p-1 text-neutral-400 hover:text-white text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-sm text-neutral-300">
                <p className="leading-relaxed">
                  {selectedServiceModal.fullDescription}
                </p>

                <div className="bg-neutral-900 p-4 rounded border border-neutral-800 space-y-2">
                  <span className="text-xs font-semibold text-white uppercase tracking-wider block">
                    Todos los Entregables Incluidos:
                  </span>
                  <ul className="space-y-2 text-xs">
                    {selectedServiceModal.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2 text-neutral-300">
                        <Check className="w-4 h-4 text-[#1FBBA3] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between text-xs text-neutral-400 pt-2">
                  <span>Plazo estimado de entrega: <strong className="text-white">{selectedServiceModal.estimatedWeeks} semanas</strong></span>
                  <span>Impacto: <strong className="text-[#1FBBA3]">{selectedServiceModal.businessImpact}</strong></span>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex gap-3">
                <button
                  onClick={() => setSelectedServiceModal(null)}
                  className="flex-1 py-2.5 text-xs font-semibold text-neutral-300 bg-neutral-800 hover:bg-neutral-700 rounded transition-colors"
                >
                  Cerrar
                </button>
                <button
                  onClick={() => {
                    onSelectServiceForQuote(selectedServiceModal.id);
                    setSelectedServiceModal(null);
                  }}
                  className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E0445C] hover:bg-[#c9354b] rounded transition-colors"
                >
                  Calcular en Cotizador
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
