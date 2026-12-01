import React, { useState } from 'react';
import { SERVICES_LIST } from '../data/servicesData';
import { QuoteSummary, ServiceItem } from '../types';
import { 
  Calculator, 
  CheckSquare, 
  Square, 
  Clock, 
  ArrowRight, 
  Send, 
  Calendar, 
  DollarSign, 
  Sparkles,
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react';

interface QuoteCalculatorProps {
  selectedServices: string[];
  onToggleService: (serviceId: string) => void;
  onApplyPreset: (serviceIds: string[]) => void;
  onProceedToForm: (summary: QuoteSummary) => void;
  onOpenScheduler: () => void;
  onScheduleQuote: (summary: QuoteSummary) => void;
}

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({
  selectedServices,
  onToggleService,
  onApplyPreset,
  onProceedToForm,
  onOpenScheduler,
  onScheduleQuote
}) => {
  const [businessScale, setBusinessScale] = useState<'boutique' | 'growing' | 'chain'>('growing');
  const [urgency, setUrgency] = useState<'standard' | 'express'>('standard');
  const [currency, setCurrency] = useState<'USD' | 'BOB'>('USD');
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);

  // Multipliers based on scale
  const scaleMultipliers = {
    boutique: { label: 'Boutique Emergente (1 tienda / taller)', factor: 1.0 },
    growing: { label: 'Marca en Expansión (2-4 sucursales + online)', factor: 1.3 },
    chain: { label: 'Cadena de Retail Consolidada (5+ sucursales)', factor: 1.7 }
  };

  const urgencyMultiplier = urgency === 'express' ? 1.2 : 1.0;
  const currentScale = scaleMultipliers[businessScale];

  // Selected services list
  const activeServices = SERVICES_LIST.filter(s => selectedServices.includes(s.id));

  // Calculations
  const rawTotalUSD = activeServices.reduce((acc, curr) => acc + curr.basePriceUSD, 0);
  const rawTotalBOB = activeServices.reduce((acc, curr) => acc + curr.basePriceBOB, 0);

  const finalTotalUSD = Math.round(rawTotalUSD * currentScale.factor * urgencyMultiplier);
  const finalTotalBOB = Math.round(rawTotalBOB * currentScale.factor * urgencyMultiplier);

  // Timeline estimation
  const maxWeeks = activeServices.length > 0 
    ? Math.max(...activeServices.map(s => s.estimatedWeeks))
    : 0;
  const combinedWeeksMin = activeServices.length > 0 ? Math.max(3, maxWeeks) : 0;
  const combinedWeeksMax = activeServices.length > 0 
    ? Math.min(14, Math.round(combinedWeeksMin + (activeServices.length * 0.7)))
    : 0;
  const timelineString = activeServices.length > 0
    ? `${combinedWeeksMin} a ${combinedWeeksMax} semanas`
    : 'Selecciona al menos un servicio';

  // WhatsApp text preparation
  const generateWhatsAppMessage = () => {
    const serviceListFormatted = activeServices.map(s => `• ${s.name}`).join('%0A');
    const currencyText = currency === 'USD' ? `$${finalTotalUSD.toLocaleString()} USD` : `${finalTotalBOB.toLocaleString()} BOB`;
    const message = `*SOLICITUD DE COTIZACIÓN - ECOSISTEMA DIGITAL*%0A%0A` +
      `*Escala:* ${currentScale.label}%0A` +
      `*Plazo Estimado:* ${timelineString}%0A` +
      `*Servicios Seleccionados:*%0A${serviceListFormatted}%0A%0A` +
      `*Inversión Estimada:* ${currencyText}%0A%0A` +
      `Hola equipo de Cochabamba College of Fashion, quisiera coordinar una llamada para evaluar este alcance para mi marca de moda.`;
    return `https://wa.me/59178298222?text=${message}`;
  };

  const handleSendToForm = () => {
    onProceedToForm(getQuoteSummary());
  };

  const getQuoteSummary = (): QuoteSummary => ({
    serviceNames: activeServices.map(s => s.name),
    scale: currentScale.label,
    totalUSD: finalTotalUSD,
    totalBOB: finalTotalBOB,
    timeline: timelineString,
  });

  return (
    <section id="calculadora" className="py-20 md:py-28 bg-[#181818] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#E0445C] flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#1FBBA3]" />
            <span>Estimador de Alcance & Inversión</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-none text-balance">
            CALCULADORA DE INVERSIÓN & ALCANCE DEL PROYECTO
          </h2>
          <p className="text-base text-neutral-300 font-normal leading-relaxed">
            Personaliza el alcance técnico de tu marca según tus objetivos inmediatos. Los valores se recalculan en tiempo real con tiempos de entrega claros.
          </p>
        </div>

        {/* Quick Presets Bar */}
        <div className="mb-8 p-4 bg-[#141414] rounded-lg border border-neutral-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-300 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#1FBBA3]" />
            <span>Paquetes Recomendados:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onApplyPreset(['web_ecommerce', 'ai_automation'])}
              className="px-3 py-1.5 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 rounded transition-colors"
            >
              Venta Online + IA 24/7
            </button>
            <button
              onClick={() => onApplyPreset(['erp_crm_pos', 'web_ecommerce', 'bigdata_bi_ml'])}
              className="px-3 py-1.5 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 rounded transition-colors"
            >
              Control Total Omnicanal
            </button>
            <button
              onClick={() => onApplyPreset(['web_ecommerce', 'showrooms_ar_vr', 'fashion_marketing_brand'])}
              className="px-3 py-1.5 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 rounded transition-colors"
            >
              Lanzamiento & Showroom AR
            </button>
            <button
              onClick={() => onApplyPreset(SERVICES_LIST.map(s => s.id))}
              className="px-3 py-1.5 text-xs font-bold text-white bg-[#E0445C] hover:bg-[#c9354b] rounded transition-colors"
            >
              Ecosistema Completo 360°
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Service Selection & Scale Parameters */}
          <div className="lg:col-span-7 space-y-6">
            {/* Business Scale Selection */}
            <div className="bg-[#1F1F1F] p-5 sm:p-6 rounded-lg border border-neutral-800 space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400 block">
                1. Selecciona la Escala de tu Empresa
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(['boutique', 'growing', 'chain'] as const).map(scaleKey => (
                  <button
                    key={scaleKey}
                    onClick={() => setBusinessScale(scaleKey)}
                    className={`p-3 text-left rounded border transition-all text-xs ${
                      businessScale === scaleKey
                        ? 'border-[#E0445C] bg-[#E0445C]/10 text-white'
                        : 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                    }`}
                  >
                    <div className="font-semibold text-white mb-0.5">
                      {scaleKey === 'boutique' ? 'Boutique' : scaleKey === 'growing' ? 'En Expansión' : 'Cadena Retail'}
                    </div>
                    <div className="text-[11px] opacity-80 leading-snug">
                      {scaleKey === 'boutique' ? '1 Tienda o taller' : scaleKey === 'growing' ? '2 a 4 sucursales + web' : '5+ tiendas / franquicia'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Services Checklist */}
            <div className="bg-[#1F1F1F] p-5 sm:p-6 rounded-lg border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400 block">
                  2. Elige los Módulos Requeridos ({activeServices.length}/{SERVICES_LIST.length})
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onApplyPreset(SERVICES_LIST.map(s => s.id))}
                    className="text-[11px] text-[#1FBBA3] hover:underline"
                  >
                    Marcar Todos
                  </button>
                  <span className="text-neutral-600">·</span>
                  <button
                    onClick={() => onApplyPreset([])}
                    className="text-[11px] text-neutral-400 hover:underline"
                  >
                    Limpiar
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {SERVICES_LIST.map(service => {
                  const isChecked = selectedServices.includes(service.id);
                  const price = currency === 'USD' ? `$${service.basePriceUSD.toLocaleString()}` : `${service.basePriceBOB.toLocaleString()} Bs`;

                  return (
                    <div
                      key={service.id}
                      onClick={() => onToggleService(service.id)}
                      className={`p-3.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isChecked
                          ? 'border-[#E0445C] bg-[#141414] shadow-sm'
                          : 'border-neutral-800/80 bg-neutral-900/40 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-1 rounded ${isChecked ? 'text-[#E0445C]' : 'text-neutral-500'}`}>
                          {isChecked ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-xs sm:text-sm text-neutral-100 truncate">
                              {service.name}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-400 truncate max-w-md hidden sm:block">
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-mono text-xs font-semibold text-neutral-200">
                          {price}
                        </span>
                        <span className="text-[10px] text-neutral-500 block font-mono">
                          ~{service.estimatedWeeks} sem
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Urgency selection */}
            <div className="p-4 bg-[#1F1F1F] rounded-lg border border-neutral-800 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-white block">Ritmo de Despliegue</span>
                <span className="text-[11px] text-neutral-400">¿Tienes una fecha límite o lanzamiento de colección específico?</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUrgency('standard')}
                  className={`px-3 py-1.5 text-xs font-medium rounded ${
                    urgency === 'standard' ? 'bg-neutral-800 text-white border border-neutral-700' : 'text-neutral-400'
                  }`}
                >
                  Estándar
                </button>
                <button
                  onClick={() => setUrgency('express')}
                  className={`px-3 py-1.5 text-xs font-medium rounded ${
                    urgency === 'express' ? 'bg-[#E0445C] text-white font-semibold' : 'text-neutral-400'
                  }`}
                >
                  Express (+20%)
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Calculation Summary Card */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-[#141414] border border-neutral-800 rounded-xl p-6 sm:p-7 shadow-2xl space-y-6">
              {/* Header of summary */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Resumen de Cotización
                  </span>
                  <div className="text-xs text-[#1FBBA3] font-medium mt-0.5">
                    {currentScale.label}
                  </div>
                </div>

                {/* Currency Switcher */}
                <div className="flex items-center bg-neutral-900 border border-neutral-800 p-0.5 rounded text-xs">
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`px-2 py-1 rounded transition-colors ${
                      currency === 'USD' ? 'bg-[#E0445C] text-white font-semibold' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    USD ($)
                  </button>
                  <button
                    onClick={() => setCurrency('BOB')}
                    className={`px-2 py-1 rounded transition-colors ${
                      currency === 'BOB' ? 'bg-[#E0445C] text-white font-semibold' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    BOB (Bs)
                  </button>
                </div>
              </div>

              {/* Items Breakdown */}
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {activeServices.length === 0 ? (
                  <div className="py-8 text-center text-xs text-neutral-500">
                    Selecciona al menos un servicio del panel izquierdo para ver el desglose financiero.
                  </div>
                ) : (
                  activeServices.map(service => {
                    const price = currency === 'USD' 
                      ? Math.round(service.basePriceUSD * currentScale.factor * urgencyMultiplier)
                      : Math.round(service.basePriceBOB * currentScale.factor * urgencyMultiplier);

                    return (
                      <div key={service.id} className="flex items-start justify-between text-xs text-neutral-300">
                        <span className="truncate pr-2">{service.name}</span>
                        <span className="font-mono font-medium text-white shrink-0">
                          {currency === 'USD' ? `$${price.toLocaleString()}` : `${price.toLocaleString()} Bs`}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Timeline estimate */}
              <div className="p-3.5 bg-neutral-900/90 rounded border border-neutral-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-neutral-300">
                  <Clock className="w-4 h-4 text-[#1FBBA3]" />
                  <span>Tiempo Estimado de Entrega:</span>
                </div>
                <span className="font-semibold text-white font-mono">{timelineString}</span>
              </div>

              {/* Total Figure */}
              <div className="border-t border-neutral-800 pt-4 space-y-1">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                    Inversión Estimada:
                  </span>
                  <div className="text-right">
                    <span className="font-display text-4xl sm:text-5xl font-bold text-white tabular-nums tracking-tight">
                      {currency === 'USD'
                        ? `$${finalTotalUSD.toLocaleString()}`
                        : `${finalTotalBOB.toLocaleString()} Bs`}
                    </span>
                    <span className="text-[11px] text-neutral-400 block font-mono">
                      {currency === 'USD' ? `~${finalTotalBOB.toLocaleString()} BOB` : `~$${finalTotalUSD.toLocaleString()} USD`}
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-neutral-400 leading-snug pt-1">
                  *Valores de referencia ajustables a la medida del catálogo y requerimientos específicos de tu marca.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <button
                  disabled={activeServices.length === 0}
                  onClick={handleSendToForm}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#E0445C] hover:bg-[#c9354b] disabled:opacity-40 disabled:hover:bg-[#E0445C] rounded transition-all shadow-lg shadow-[#E0445C]/20"
                >
                  <span>Transferir al Formulario & Contactar</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={generateWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#1faa4f] rounded transition-all shadow-lg shadow-[#25D366]/20"
                >
                  <Send className="w-4 h-4" />
                  <span>📲 Cotizar este Ecosistema por WhatsApp (Atención Inmediata)</span>
                </a>

                <button
                  onClick={() => onScheduleQuote(getQuoteSummary())}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-neutral-300 hover:text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 rounded transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#1FBBA3]" />
                  <span>Agendar Google Meet para Evaluar Cotización</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Informative Box: Additional External & Operational Costs */}
        <div className="mt-12 p-6 sm:p-8 bg-[#141414] border border-neutral-800 rounded-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start gap-4 mb-6">
            <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-[#1FBBA3] shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#E0445C] font-semibold block">
                Transparencia Técnica & Presupuestaria
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide">
                INFORMACIÓN SOBRE POSIBLES COSTOS ADICIONALES Y DE TERCEROS
              </h3>
              <p className="text-xs text-neutral-300 mt-1 max-w-3xl leading-relaxed">
                Nuestras tarifas cubren la ingeniería, arquitectura, desarrollo, diseño e implantación integral de cada ecosistema. Según las características y el volumen de tu marca, existen servicios externos de terceros indispensables para la puesta en marcha:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-neutral-900/80 border border-neutral-800 rounded-lg space-y-1.5">
              <span className="font-semibold text-white block flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#E0445C]" />
                1. Dominio & Alojamiento Cloud
              </span>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Compra anual de dominio comercial (<code className="text-neutral-300">.com</code>, <code className="text-neutral-300">.bo</code>, etc.) y suscripción a servidores cloud / hosting especializado (AWS, Shopify o Vercel) de acuerdo con tu tráfico mensual.
              </p>
            </div>

            <div className="p-4 bg-neutral-900/80 border border-neutral-800 rounded-lg space-y-1.5">
              <span className="font-semibold text-white block flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#1FBBA3]" />
                2. Cuentas de Desarrollador Móvil
              </span>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Requeridas para publicar apps oficiales a nombre de tu marca: Apple Developer Program ($99 USD/año) y Google Play Console ($25 USD pago único de registro).
              </p>
            </div>

            <div className="p-4 bg-neutral-900/80 border border-neutral-800 rounded-lg space-y-1.5">
              <span className="font-semibold text-white block flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#E0445C]" />
                3. Facturación Fiscal & Terminales POS
              </span>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Certificado digital para emisión de facturación electrónica computarizada según la normativa tributaria vigente, y hardware físico de tienda si se requiere (lectores, impresoras térmicas).
              </p>
            </div>

            <div className="p-4 bg-neutral-900/80 border border-neutral-800 rounded-lg space-y-1.5">
              <span className="font-semibold text-white block flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#1FBBA3]" />
                4. Consumo de IA & WhatsApp API
              </span>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Créditos de uso para modelos de lenguaje avanzados (Gemini / OpenAI) y tarifas por conversación oficial de Meta (WhatsApp Business Cloud API) basadas en volumen de mensajes atendidos.
              </p>
            </div>

            <div className="p-4 bg-neutral-900/80 border border-neutral-800 rounded-lg space-y-1.5">
              <span className="font-semibold text-white block flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#E0445C]" />
                5. Almacenamiento 3D & Fotogrametría
              </span>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Servicios CDN para carga ultrarrápida de modelos 3D y gemelos digitales, o sesiones de escaneo físico de colecciones de alta costura si no se cuenta previamente con patrones digitales CAD/3D.
              </p>
            </div>

            <div className="p-4 bg-neutral-900/80 border border-neutral-800 rounded-lg space-y-1.5">
              <span className="font-semibold text-white block flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#1FBBA3]" />
                6. Pasarelas de Cobro & Pauta Digital
              </span>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Comisiones fijas o porcentuales por venta procesada por pasarelas bancarias o de cobro QR, y presupuesto publicitario directo destinado a plataformas como Meta Ads, Google o TikTok.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-neutral-800 text-[11px] text-neutral-400 flex items-center justify-between flex-wrap gap-2">
            <span>* Durante nuestra consultoría virtual en Google Meet desglosamos con precisión cuáles de estos servicios aplican a tu caso específico.</span>
            <button
              onClick={onOpenScheduler}
              className="text-[#1FBBA3] hover:underline font-semibold"
            >
              Consultar detalles en Google Meet (30 min) →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
