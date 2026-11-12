import React, { useState } from 'react';
import { 
  ChevronDown, 
  HelpCircle, 
  Clock, 
  Cpu, 
  DollarSign, 
  ShieldCheck, 
  Search,
  Calendar,
  MessageSquare,
  ArrowRight
} from 'lucide-react';

interface FaqSectionProps {
  onOpenScheduler: () => void;
}

interface FaqItem {
  id: string;
  category: 'tiempos' | 'requisitos' | 'costos' | 'soporte';
  categoryLabel: string;
  question: string;
  answer: string;
  highlight?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenScheduler }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');

  const faqs: FaqItem[] = [
    {
      id: 'faq-1',
      category: 'tiempos',
      categoryLabel: 'Tiempos & Entrega',
      question: '¿Cuáles son los tiempos de implementación por módulo o ecosistema completo?',
      answer: 'Los proyectos modulares individuales (como el desarrollo de páginas web e-commerce de alto impacto o chatbots de atención con IA) se implementan y entregan habitualmente entre 3 y 4 semanas. Ecosistemas integrales que abarcan tienda online, ERP multitienda, puntos de venta físicos (POS) y showrooms 3D requieren entre 5 y 8 semanas. Trabajamos mediante metodología ágil con entregas incrementales quincenales para que puedas revisar y validar avances funcionales desde los primeros días.',
      highlight: 'Entregas ágiles de 3 a 8 semanas según el alcance'
    },
    {
      id: 'faq-2',
      category: 'requisitos',
      categoryLabel: 'Requisitos Técnicos',
      question: '¿Cuáles son los requisitos técnicos y qué infraestructura previa necesitamos tener?',
      answer: 'No necesitas conocimientos técnicos previos ni servidores propios. Si tu marca ya cuenta con un dominio web, cuentas de redes sociales o un sistema previo de facturación/inventario, realizamos un diagnóstico técnico inicial para conectar tus herramientas existentes mediante APIs sin perder información histórica. Si estás comenzando desde cero, nuestro equipo se encarga de aprovisionar y dejar configurada toda la arquitectura digital lista para operar.',
      highlight: 'Compatibilidad total con sistemas previos o despliegue desde cero'
    },
    {
      id: 'faq-3',
      category: 'costos',
      categoryLabel: 'Costos Adicionales',
      question: '¿Qué costos adicionales o de terceros debemos prever (hosting, dominio, pasarelas)?',
      answer: 'Mantenemos una política de transparencia total: nuestra cotización cubre el 100% del diseño de arquitectura, programación, pruebas de calidad y capacitación. Los costos de terceros estándar no incluidos son los propios de la infraestructura que pertenecerá a tu empresa: registro de dominio (~$15-$20 USD/año), hosting cloud escalable según visitas (~$15-$45 USD/mes), comisiones bancarias por transacción de pasarelas locales o internacionales (Stripe, Libélula, QR Simple) y consumo de API de WhatsApp Business Cloud si se automatizan conversaciones masivas. En la sesión inicial te entregamos una proyección clara de estos costos.',
      highlight: 'Sin costos ocultos: cuadro comparativo transparente desde el día 1'
    },
    {
      id: 'faq-4',
      category: 'soporte',
      categoryLabel: 'Soporte & Garantía',
      question: '¿Cómo funciona el soporte técnico, la garantía y la capacitación de nuestro personal?',
      answer: 'Todo despliegue incluye 60 días de garantía técnica post-lanzamiento para resolver cualquier eventualidad o ajuste operacional sin costo adicional. Además, proporcionamos sesiones de capacitación práctica grabadas en video para tu equipo de tienda y gerencia, manuales operativos ilustrados y la opción de contratar planes de mantenimiento y soporte continuo con acuerdos de nivel de servicio (SLA) prioritarios.',
      highlight: '60 días de garantía técnica y capacitación integral incluida'
    },
    {
      id: 'faq-5',
      category: 'costos',
      categoryLabel: 'Facturación & Pagos',
      question: '¿Se integran métodos de pago bolivianos e internacionales junto con facturación electrónica?',
      answer: 'Sí. Diseñamos el checkout para admitir cobros locales vía QR Simple interbancario (cero comisiones para el cliente final), pasarelas de pago con tarjeta de crédito/débito nacional (Libélula, Red Enlace) y pasarelas globales como Stripe y PayPal para envíos internacionales. Asimismo, sincronizamos la facturación electrónica computarizada en línea según la normativa fiscal y tributaria (SIN).',
      highlight: 'Soporte integral para QR Simple, tarjetas y facturación fiscal SIN'
    },
    {
      id: 'faq-6',
      category: 'requisitos',
      categoryLabel: 'Propiedad Intelectual',
      question: '¿Quién es dueño del código fuente, los modelos 3D y las bases de datos de clientes?',
      answer: 'Tu marca es dueña del 100% de la propiedad intelectual, bases de datos de clientes, activos 3D y repositorios de código desarrollados. Una vez cancelado el proyecto, te entregamos las credenciales maestras y accesos raíz. No cobramos comisiones sobre tus ventas ni aplicamos bloqueos tecnológicos cautivos (vendor lock-in).',
      highlight: '100% propiedad de tu marca, sin comisiones sobre ventas'
    },
    {
      id: 'faq-7',
      category: 'tiempos',
      categoryLabel: 'Escalabilidad Modular',
      question: '¿Podemos iniciar con un solo módulo e incorporar otros servicios progresivamente?',
      answer: 'Totalmente. La arquitectura modular de Cochabamba College of Fashion está pensada para crecer contigo. Puedes comenzar con la tienda online o un módulo de CRM para gestionar una temporada, y más adelante incorporar probadores de realidad aumentada, gemelos digitales 3D o agentes de inteligencia artificial sin tener que rehacer lo previamente construido.',
      highlight: 'Crecimiento por fases adaptado al presupuesto y calendario de tu marca'
    }
  ];

  // Filtering
  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesQuery = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const toggleAccordion = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#181818] border-t border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E0445C]">
              <HelpCircle className="w-4 h-4" />
              <span>Transparencia & Seguridad Operativa</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-none text-balance">
              PREGUNTAS FRECUENTES (FAQ)
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed">
              Resolvemos las consultas técnicas y comerciales más habituales sobre tiempos de implementación, requisitos de infraestructura, costos y acompañamiento post-despliegue.
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar (ej. hosting, QR, garantía)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-[#E0445C] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Filter categories tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {[
            { id: 'all', label: 'Todas las preguntas', count: faqs.length },
            { id: 'tiempos', label: 'Tiempos & Entrega', count: faqs.filter(f => f.category === 'tiempos').length },
            { id: 'requisitos', label: 'Requisitos Técnicos', count: faqs.filter(f => f.category === 'requisitos').length },
            { id: 'costos', label: 'Costos & Facturación', count: faqs.filter(f => f.category === 'costos').length },
            { id: 'soporte', label: 'Soporte & Garantía', count: faqs.filter(f => f.category === 'soporte').length }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeCategory === cat.id
                  ? 'bg-[#E0445C] text-white shadow-md'
                  : 'bg-neutral-900/90 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeCategory === cat.id ? 'bg-black/30 text-white' : 'bg-neutral-800 text-neutral-400'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5 max-w-4xl">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center bg-neutral-900 border border-neutral-800 rounded-xl">
              <p className="text-sm text-neutral-400 mb-2">No se encontraron preguntas que coincidan con tu búsqueda.</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                className="text-xs text-[#E0445C] hover:underline font-semibold"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isExpanded = expandedId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`bg-neutral-900/80 border rounded-xl transition-all overflow-hidden ${
                    isExpanded 
                      ? 'border-[#E0445C]/80 bg-[#1c1c1c] shadow-lg shadow-black/40' 
                      : 'border-neutral-800 hover:border-neutral-700 hover:bg-neutral-850'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer group"
                    aria-expanded={isExpanded}
                  >
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#1FBBA3] block">
                        {faq.categoryLabel}
                      </span>
                      <h3 className="text-sm sm:text-base font-semibold text-neutral-100 group-hover:text-white transition-colors leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                    <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 transition-transform duration-200 ${
                      isExpanded 
                        ? 'bg-[#E0445C] text-white rotate-180' 
                        : 'bg-neutral-800 text-neutral-400 group-hover:text-white group-hover:bg-neutral-700'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-neutral-800/80 text-xs sm:text-sm text-neutral-300 space-y-3">
                      <p className="leading-relaxed font-normal text-neutral-300">
                        {faq.answer}
                      </p>

                      {faq.highlight && (
                        <div className="p-3 rounded-lg bg-[#141414] border border-neutral-800 flex items-center gap-2 text-xs text-[#1FBBA3] font-medium">
                          <ShieldCheck className="w-4 h-4 shrink-0" />
                          <span>{faq.highlight}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* CTA Bar below FAQs */}
        <div className="mt-12 bg-gradient-to-r from-neutral-900 via-neutral-900 to-[#221719] border border-neutral-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[11px] font-mono text-[#E0445C] uppercase tracking-wider font-semibold">
              ¿Tu marca tiene un requerimiento técnico específico?
            </span>
            <h4 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              DISEÑEMOS JUNTOS LA ARQUITECTURA DIGITAL DE TU MARCA
            </h4>
            <p className="text-xs text-neutral-400 max-w-xl">
              Agendemos una sesión técnica personalizada por Google Meet (30 minutos, cupos de 9 a 11 AM y 3 a 6 PM) o consúltanos directamente por WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={onOpenScheduler}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 bg-[#E0445C] hover:bg-[#c9354b] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar Reunión Meet</span>
            </button>
            <a
              href="https://wa.me/59178298222?text=Hola,%20tengo%20consultas%20técnicas%20sobre%20el%20desarrollo%20de%20un%20ecosistema%20digital."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-3 bg-neutral-800 hover:bg-[#25D366] hover:text-white text-neutral-200 text-xs font-bold uppercase tracking-wider rounded-lg border border-neutral-700 transition-all cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Directo</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
