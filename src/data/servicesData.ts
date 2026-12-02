import projectImage1 from '../assets/images/hero_fashion_tech_1790307650540.jpg';
import projectImage2 from '../assets/images/showroom_ar_vr_fashion_1790307660995.jpg';
import projectImage3 from '../assets/images/retail_bi_dashboard_1790307671182.jpg';
import { ServiceCategory, ServiceItem } from '../types';

export const SERVICES_LIST: ServiceItem[] = [
  // 1. Web + E-Commerce
  {
    id: 'web_ecommerce',
    number: '01',
    name: 'Desarrollo de Páginas Web & E-Commerce',
    category: 'web_commerce',
    shortDescription: 'Sitios web de alto rendimiento, e-commerce e integración con pasarelas de pago para convertir tráfico en ventas.',
    fullDescription: 'Arquitectura web moderna con headless commerce o Shopify Plus / WooCommerce avanzado, pasarelas de pago locales e internacionales, catálogo sincronizado, checkout en 1 clic y optimización de velocidad de carga menor a 1.2 segundos.',
    iconName: 'Globe',
    deliverables: [
      'Tienda online responsiva optimizada para conversión móvil',
      'Integración con pasarelas de pago (Stripe, PayPal, QR Simple, Libélula)',
      'Gestión de colecciones, tallas, variantes y lookbooks interactivos',
      'SEO técnico especializado para moda y metadatos de producto',
      'Conexión automática de stock y notificaciones de pedido'
    ],
    businessImpact: '+45% en tasa de conversión web y reducción de rebote al 22%',
    basePriceUSD: 1200,
    basePriceBOB: 8500,
    estimatedWeeks: 4,
    popular: true
  },
  // 2. Apps Nativas e Híbridas
  {
    id: 'mobile_apps',
    number: '02',
    name: 'Desarrollo de Aplicaciones Móviles (Nativas / Híbridas)',
    category: 'apps',
    shortDescription: 'Apps nativas, web e híbridas adaptadas a tus procesos, clientes VIP y modelo de negocio.',
    fullDescription: 'Aplicaciones para iOS y Android con experiencias exclusivas: notificaciones push de nuevos drops, club de fidelización de clientes, compras rápidas y modo offline para eventos o pasarelas.',
    iconName: 'Smartphone',
    deliverables: [
      'App iOS y Android desarrollada en React Native / Flutter',
      'Módulo de fidelización VIP, puntos de compra y recompensas',
      'Notificaciones push segmentadas por hábitos de compra',
      'Catálogo offline y escáner de códigos de barra en tienda física',
      'Publicación en App Store y Google Play Store'
    ],
    businessImpact: '+65% de compras recurrentes en clientes fidelizados',
    basePriceUSD: 2450,
    basePriceBOB: 17000,
    estimatedWeeks: 6,
    popular: true
  },
  // 3. ERP + CRM + POS
  {
    id: 'erp_crm_pos',
    number: '03',
    name: 'Implantación de ERPs + CRM + Puntos de Venta (POS)',
    category: 'operations',
    shortDescription: 'Centraliza ventas, inventario multitienda, facturación, stock y relaciones con clientes. Menos información dispersa. Más control.',
    fullDescription: 'Ecosistema integral que sincroniza en tiempo real almacén central, sucursales físicas y ventas digitales. Control de márgenes, facturación fiscal, compras y perfiles 360° de cada cliente de moda.',
    iconName: 'Database',
    deliverables: [
      'Software de punto de venta (POS) sincronizado con inventario central',
      'Módulo CRM con historial de compras, gustos y medidas de clientes',
      'Control de transferencias de stock entre sucursales y alertas de quiebre',
      'Facturación electrónica computarizada según normativa',
      'Capacitación integral al personal de tienda y gerencia'
    ],
    businessImpact: 'Eliminación del 98% de descuadres de stock y -35% en tiempos de gestión',
    basePriceUSD: 3600,
    basePriceBOB: 25000,
    estimatedWeeks: 5,
    popular: true
  },
  // 4. Showrooms + AR + VR + Gemelos Digitales
  {
    id: 'showrooms_ar_vr',
    number: '04',
    name: 'Showrooms Digitales + Realidad Aumentada + Gemelos Digitales',
    category: 'immersive',
    shortDescription: 'Experiencias inmersivas con showrooms 3D, RA, QR y gemelos digitales para llevar tu marca más allá del punto de venta físico.',
    fullDescription: 'Digitalización 3D fotogramétrica de prendas y calzado, probadores virtuales con realidad aumentada web (WebAR) sin instalar apps y showrooms interactivos 360° para mayoristas y clientes finales.',
    iconName: 'Box',
    deliverables: [
      'Showroom digital 3D interactivo para colecciones de temporada',
      'Experiencia de Realidad Aumentada WebAR activable mediante código QR',
      'Gemelos digitales 3D interactivos con caída de tela y rotación 360°',
      'Integración directa en fichas de producto de la tienda online',
      'Modo B2B para compradores mayoristas y fashion weeks'
    ],
    businessImpact: '+3x en tiempo de permanencia y -50% en devoluciones de talla',
    basePriceUSD: 3250,
    basePriceBOB: 22800,
    estimatedWeeks: 5
  },
  // 5. IA + Chatbots + Automatizaciones MCP
  {
    id: 'ai_automation',
    number: '05',
    name: 'Agentes de IA + Chatbots Personalizados + Automatización MCP',
    category: 'intelligence',
    shortDescription: 'Agentes de IA, chatbots personalizados y automatización de procesos para responder 24/7 y reducir tareas repetitivas.',
    fullDescription: 'Asistentes virtuales entrenados con el catálogo, estilo y políticas de tu marca de moda. Capaces de recomendar outfits según clima u ocasión, responder dudas de tallas y coordinar envíos automáticamente en WhatsApp e Instagram.',
    iconName: 'Bot',
    deliverables: [
      'Asistente conversacional de IA entrenado con tu inventario y estilo',
      'Integración con WhatsApp Business Cloud API e Instagram DM',
      'Automatización de flujos de pedido, pagos y confirmaciones de entrega',
      'Protocolos de derivación a personal humano con resumen previo',
      'Monitoreo y métricas de satisfacción del cliente en tiempo real'
    ],
    businessImpact: 'Atención inmediata 24/7 y resolución del 82% de consultas sin intervención',
    basePriceUSD: 1400,
    basePriceBOB: 9700,
    estimatedWeeks: 3,
    popular: true
  },
  // 6. Big Data + BI + Machine Learning
  {
    id: 'bigdata_bi_ml',
    number: '06',
    name: 'Big Data + Business Intelligence + Machine Learning',
    category: 'analytics',
    shortDescription: 'Convierte datos de ventas, clientes y productos en decisiones estratégicas, predicciones de stock y crecimiento.',
    fullDescription: 'Tableros de control ejecutivos que consolidan métricas comerciales: ticket medio, prendas con mayor margen, clientes con riesgo de abandono y predicción de demanda para evitar sobreproducción de colecciones.',
    iconName: 'BarChart3',
    deliverables: [
      'Dashboard ejecutivo en tiempo real con KPIs clave de retail y moda',
      'Modelos predictivos de reposición de stock por talla, color y temporada',
      'Segmentación algorítmica de clientes según valor de vida (LTV/RFM)',
      'Reportes automatizados semanales directos al móvil del directorio',
      'Estructura de datos lista para escalar a múltiples países'
    ],
    businessImpact: '+30% ROI sustentado en decisiones guiadas por datos',
    basePriceUSD: 2450,
    basePriceBOB: 17200,
    estimatedWeeks: 4
  },
  // 7. Fashion Marketing + Brand Management
  {
    id: 'fashion_marketing_brand',
    number: '07',
    name: 'Fashion Marketing + Brand Management',
    category: 'marketing',
    shortDescription: 'Integramos tecnología, estrategia de marca y gestión de redes sociales para construir posicionamiento y demanda continua.',
    fullDescription: 'Estrategias de posicionamiento, branding y adquisición omnicanal para marcas de moda: curaduría editorial, campañas de performance publicitario y gestión estratégica orientada a retorno de inversión (ROAS).',
    iconName: 'Award',
    deliverables: [
      'Estrategia de posicionamiento de marca de moda y calendario editorial',
      'Gestión publicitaria orientada a ROAS en Meta Ads, Google y TikTok',
      'Curaduría visual y dirección de arte para contenidos de temporada',
      'Auditoría mensual de reputación y cuota de mercado digital'
    ],
    businessImpact: '+3.5x en retorno de inversión publicitaria (ROAS)',
    basePriceUSD: 1150,
    basePriceBOB: 7900,
    estimatedWeeks: 3
  }
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'web_commerce',
    number: '01',
    title: 'WEB + E-COMMERCE',
    tagline: 'Convierte tráfico en ventas directas',
    description: 'Sitios web de alto rendimiento, e-commerce e integración con pasarelas de pago para convertir tráfico en ventas.',
    services: [SERVICES_LIST[0]],
    highlightMetric: '+45% en conversión móvil',
    image: projectImage1
  },
  {
    id: 'apps',
    number: '02',
    title: 'APLICACIONES MÓVILES',
    tagline: 'Presencia nativa en el bolsillo de tu cliente',
    description: 'Apps nativas, web e híbridas adaptadas a tus procesos, clientes y modelo de negocio.',
    services: [SERVICES_LIST[1]],
    highlightMetric: 'Fidelización VIP recurrente'
  },
  {
    id: 'operations',
    number: '03',
    title: 'ERP + CRM + PUNTOS DE VENTA',
    tagline: 'Operación centralizada sin fricciones',
    description: 'Centraliza ventas, inventario, facturación, stock, RR. HH. y relaciones con clientes. Menos información dispersa. Más control operativo.',
    services: [SERVICES_LIST[2]],
    highlightMetric: '98% precisión de inventario'
  },
  {
    id: 'immersive',
    number: '04',
    title: 'SHOWROOMS + REALIDAD AUMENTADA + RV',
    tagline: 'Experiencias inmersivas del futuro hoy',
    description: 'Crea experiencias inmersivas con showrooms digitales, RA, RV y gemelos digitales para llevar tu marca más allá del punto de venta.',
    services: [SERVICES_LIST[3]],
    highlightMetric: '+3x tiempo de interacción',
    image: projectImage2
  },
  {
    id: 'intelligence',
    number: '05',
    title: 'IA + AUTOMATIZACIÓN',
    tagline: 'Atención 24/7 y eficiencia sin pausas',
    description: 'Agentes de IA, chatbots personalizados y automatización de procesos para reducir tareas repetitivas y responder a tus clientes 24/7.',
    services: [SERVICES_LIST[4]],
    highlightMetric: '-40% en costos de atención'
  },
  {
    id: 'analytics',
    number: '06',
    title: 'BIG DATA + BI + MACHINE LEARNING',
    tagline: 'Decisiones estratégicas con datos reales',
    description: 'Convierte datos de ventas, clientes, productos y comportamiento en decisiones estratégicas, predicciones y oportunidades de crecimiento.',
    services: [SERVICES_LIST[5]],
    highlightMetric: '+30% ROI en marcas con datos',
    image: projectImage3
  },
  {
    id: 'marketing',
    number: '07',
    title: 'FASHION MARKETING + BRAND MANAGEMENT',
    tagline: 'Posicionamiento y generación de demanda',
    description: 'Integramos tecnología, estrategia de marca y gestión de redes sociales para construir posicionamiento y generar demanda continua.',
    services: [SERVICES_LIST[6]],
    highlightMetric: 'Crecimiento de cuota de marca'
  }
];

export const INITIAL_LEADS: import('../types').QuoteLead[] = [
  {
    id: 'COT-8921',
    createdAt: '2026-09-23T14:30:00Z',
    clientName: 'Camila Villarroel',
    brandName: 'Aura Alta Costura',
    email: 'camila@aurafashion.com',
    phone: '+591 76489120',
    scale: 'Marca en expansión',
    selectedServices: ['Desarrollo de Páginas Web & E-Commerce', 'Showrooms Digitales + AR', 'Agentes de IA + Chatbots'],
    totalEstimateUSD: 5500,
    totalEstimateBOB: 38200,
    estimatedWeeks: '5 a 7 semanas',
    message: 'Necesitamos renovar la tienda para lanzar la colección de otoño con visualización 3D y atención por WhatsApp.',
    scheduledMeet: '2026-09-26 10:00 AM (Google Meet)',
    status: 'reunion_agendada',
    notes: 'Confirmó asistencia. Interesada en la integración de showroom con pasarela QR Simple.'
  },
  {
    id: 'COT-8922',
    createdAt: '2026-09-24T09:15:00Z',
    clientName: 'Rodrigo Mendoza',
    brandName: 'Textiles Andina Retail',
    email: 'rmendoza@andinagroup.bo',
    phone: '+591 70712399',
    scale: 'Cadena de retail consolidada (6 sucursales)',
    selectedServices: ['Implantación de ERPs + CRM + POS', 'Big Data + BI + Machine Learning', 'Desarrollo de Aplicaciones Móviles'],
    totalEstimateUSD: 6900,
    totalEstimateBOB: 48000,
    estimatedWeeks: '6 a 9 semanas',
    message: 'Queremos unificar el inventario de Cochabamba, La Paz y Santa Cruz con nuestro POS.',
    status: 'propuesta_enviada',
    notes: 'Presupuesto pre-aprobado por gerencia. Esperando revisión final.'
  },
  {
    id: 'COT-8923',
    createdAt: '2026-09-24T16:45:00Z',
    clientName: 'Lucía Morales',
    brandName: 'Maison Lucía Shoes',
    email: 'contacto@maisonlucia.com',
    phone: '+591 72234055',
    scale: 'Boutique emergente',
    selectedServices: ['Desarrollo de Páginas Web & E-Commerce', 'Agentes de IA + Chatbots Personalizados'],
    totalEstimateUSD: 3000,
    totalEstimateBOB: 20800,
    estimatedWeeks: '3 a 5 semanas',
    message: 'Queremos empezar con venta online y responder automáticamente a las clientas por Instagram.',
    status: 'contactado',
    notes: 'Contactada vía WhatsApp. Se le envió dossier y agenda de horarios Meet.'
  }
];

export const TESTIMONIALS_DATA = [
  {
    name: 'Valeria Terán',
    role: 'Directora Creativa & Fundadora',
    brand: 'Nativa Atelier Pret-a-Porter',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    quote: 'Teníamos una operación manual caótica entre pedidos de Instagram, showroom físico y almacén. La implementación del e-commerce conectado al ERP y el asistente de IA aumentó nuestras ventas un 64% en el primer trimestre y nos devolvió 20 horas de trabajo a la semana.',
    impact: '+64% en ventas online',
    period: '90 días tras despliegue',
    service: 'Web + E-Commerce + ERP'
  },
  {
    name: 'Esteban Claure',
    role: 'Gerente General',
    brand: 'Kantu Denim & Urbanwear',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80',
    quote: 'El showroom digital con probador de realidad aumentada redujo a la mitad las dudas sobre fit y devoluciones de prendas. Nuestros clientes mayoristas ahora compran colecciones completas desde el catálogo 3D sin esperar muestras físicas.',
    impact: '-48% devoluciones & +3x interacción',
    period: 'Campaña Primavera/Verano',
    service: 'Showroom 3D + AR'
  },
  {
    name: 'Andrea Siles',
    role: 'Head of E-Commerce & Retail',
    brand: 'Iconic Leather Co.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80',
    quote: 'El Business Intelligence nos reveló exactamente qué tallas y modelos eran los de mayor margen y cuáles generaban cuello de botella en stock. Por primera vez en 8 años, producimos colecciones con datos de demanda real.',
    impact: '+32% rentabilidad neta',
    period: 'Primer semestre 2026',
    service: 'Big Data + Machine Learning'
  }
];
