import React, { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Sparkles, 
  Sliders, 
  ArrowUpRight, 
  CheckCircle,
  AlertCircle,
  Layers,
  ArrowRight
} from 'lucide-react';
import { SERVICES_LIST } from '../data/servicesData';

interface RoiDashboardProps {
  selectedServices: string[];
  onToggleService?: (serviceId: string) => void;
}

export const RoiDashboard: React.FC<RoiDashboardProps> = ({ 
  selectedServices,
  onToggleService
}) => {
  // Client business baseline parameters
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(20000); // USD
  const [monthlyOperatingCost, setMonthlyOperatingCost] = useState<number>(9000); // USD
  const [avgTicket, setAvgTicket] = useState<number>(60); // USD

  // Identify active modules
  const hasEcommerce = selectedServices.includes('web_ecommerce');
  const hasApps = selectedServices.includes('mobile_apps');
  const hasErp = selectedServices.includes('erp_crm_pos');
  const hasAr = selectedServices.includes('showrooms_ar_vr');
  const hasAi = selectedServices.includes('ai_automation');
  const hasBi = selectedServices.includes('bigdata_bi_ml');
  const hasMarketing = selectedServices.includes('fashion_marketing_brand');

  const activeServicesList = SERVICES_LIST.filter(s => selectedServices.includes(s.id));

  // Actual total investment of selected modules (USD and BOB)
  const totalInvestmentUSD = activeServicesList.reduce((acc, curr) => acc + curr.basePriceUSD, 0);
  const totalInvestmentBOB = activeServicesList.reduce((acc, curr) => acc + curr.basePriceBOB, 0);

  // Concrete module impacts on Sales & Cost Savings
  // If no services selected, baseline lift is 0
  const salesLiftPct = (hasEcommerce ? 0.28 : 0) +
    (hasApps ? 0.16 : 0) +
    (hasAi ? 0.10 : 0) +
    (hasAr ? 0.08 : 0) +
    (hasMarketing ? 0.14 : 0);

  const costSavingsPct = (hasErp ? 0.26 : 0) +
    (hasAi ? 0.18 : 0) +
    (hasBi ? 0.12 : 0);

  // Financial benefits calculation
  const additionalMonthlyRevenue = Math.round(monthlyRevenue * salesLiftPct);
  const monthlySavings = Math.round(monthlyOperatingCost * costSavingsPct);
  const totalMonthlyBenefit = additionalMonthlyRevenue + monthlySavings;
  const annualTotalBenefit = totalMonthlyBenefit * 12;

  // Real ROI & Payback calculations
  const investmentBasis = totalInvestmentUSD > 0 ? totalInvestmentUSD : 1200;
  const paybackMonths = totalMonthlyBenefit > 0 
    ? Math.max(0.5, (investmentBasis / totalMonthlyBenefit)).toFixed(1)
    : '0';

  const annualRoiPct = totalMonthlyBenefit > 0
    ? Math.round(((annualTotalBenefit - investmentBasis) / investmentBasis) * 100)
    : 0;

  const hoursSavedPerMonth = Math.round(
    (hasAi ? 70 : 0) + (hasErp ? 65 : 0) + (hasBi ? 35 : 0) + (hasEcommerce ? 25 : 0)
  );

  // 12-month trajectory data points for chart
  const months = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];
  const traditionalCurve = months.map((_, i) => Math.round(monthlyRevenue * (1 + (i * 0.007))));
  const ecosystemCurve = months.map((_, i) => {
    if (selectedServices.length === 0) return traditionalCurve[i];
    // Progressive adoption ramp up
    const ramp = Math.min(1, 0.35 + (i * 0.065));
    return Math.round(monthlyRevenue * (1 + (salesLiftPct * ramp)));
  });

  const maxVal = Math.max(...ecosystemCurve, ...traditionalCurve) * 1.08;

  // Module benefits catalog tailored to the fashion & retail industry
  const moduleBenefitsMap: Record<string, { benefit: string; impact: string }> = {
    web_ecommerce: {
      benefit: 'Canal de venta online 24/7 de alta velocidad, optimizado para conversión móvil con pasarelas integradas (QR Simple, tarjetas) y checkout en 1 clic.',
      impact: `+${Math.round(monthlyRevenue * 0.28).toLocaleString()} USD/mes en ventas online`
    },
    mobile_apps: {
      benefit: 'Presencia nativa en el móvil de tus compradores, notificaciones push de nuevos drops y club de lealtad VIP para incentivar la recompra.',
      impact: `+${Math.round(monthlyRevenue * 0.16).toLocaleString()} USD/mes por clientes recurrentes`
    },
    erp_crm_pos: {
      benefit: 'Sincronización centralizada en tiempo real entre almacén, sucursales físicas y tienda digital. Control estricto de mermas y facturación automática.',
      impact: `-${Math.round(monthlyOperatingCost * 0.26).toLocaleString()} USD/mes en mermas y horas operativas`
    },
    showrooms_ar_vr: {
      benefit: 'Showrooms digitales 3D y probadores virtuales con Realidad Aumentada (WebAR) activables por código QR en etiquetas para clientes y mayoristas.',
      impact: '-45% en devoluciones de talla y +3.2x tiempo en catálogo'
    },
    ai_automation: {
      benefit: 'Agentes inteligentes de IA y chatbots en WhatsApp e Instagram que atienden dudas de tallas, disponibilidad y toman pedidos las 24 horas.',
      impact: `+${Math.round(monthlyRevenue * 0.10).toLocaleString()} USD/mes recuperados fuera de horario`
    },
    bigdata_bi_ml: {
      benefit: 'Modelos predictivos de reposición y tableros en tiempo real para anticipar la demanda de colecciones y evitar sobreproducción de prendas de bajo margen.',
      impact: `+${Math.round(monthlyRevenue * 0.08).toLocaleString()} USD/mes por optimización de compras`
    },
    fashion_marketing_brand: {
      benefit: 'Estrategia integral de posicionamiento, campañas de rendimiento para moda con alto retorno de inversión publicitaria y pasaportes digitales con trazabilidad.',
      impact: 'Retorno publicitario estimado de 3.5x a 4.2x ROAS'
    }
  };

  return (
    <section id="rentabilidad" className="py-20 md:py-28 bg-[#141414] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#1FBBA3] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#E0445C]" />
            <span>Simulador Financiero & ROI en Tiempo Real</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-none text-balance">
            IMPACTO DIRECTO EN LA RENTABILIDAD DE TU MARCA
          </h2>
          <p className="text-base text-neutral-300 font-normal leading-relaxed">
            Visualiza cómo los módulos seleccionados en tu cotización transforman la facturación mensual, reducen costos operativos y amortizan la inversión tecnológica en tu negocio de moda.
          </p>
        </div>

        {/* Selected Modules Indicator Pill Bar */}
        <div className="p-4 bg-[#1C1C1C] border border-neutral-800 rounded-xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs">
            <Layers className="w-4 h-4 text-[#E0445C]" />
            <span className="font-semibold text-white uppercase tracking-wider">
              Módulos Evaluados ({activeServicesList.length} de {SERVICES_LIST.length}):
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SERVICES_LIST.map(service => {
              const isActive = selectedServices.includes(service.id);
              return (
                <button
                  key={service.id}
                  onClick={() => onToggleService && onToggleService(service.id)}
                  className={`px-2.5 py-1 text-xs rounded transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#E0445C] text-white font-semibold shadow-sm'
                      : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                  }`}
                  title={isActive ? 'Clic para desactivar' : 'Clic para activar en cotización'}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-white' : 'bg-neutral-600'}`} />
                  <span>{service.name.split(' ')[0]} {service.name.split(' ')[1] || ''}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dashboard Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Parameters Slider */}
          <div className="lg:col-span-4 bg-[#1C1C1C] border border-neutral-800 rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#E0445C]" />
                <span>Parámetros de tu Marca</span>
              </span>
              <span className="text-[11px] text-[#1FBBA3] font-mono">Simulador Activo</span>
            </div>

            {/* Slider 1: Facturación mensual */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-300 font-medium">Ventas Mensuales Actuales:</span>
                <span className="font-mono font-bold text-white text-sm">
                  ${monthlyRevenue.toLocaleString()} USD
                </span>
              </div>
              <input
                type="range"
                min="3000"
                max="80000"
                step="1000"
                value={monthlyRevenue}
                onChange={e => setMonthlyRevenue(Number(e.target.value))}
                className="w-full accent-[#E0445C] bg-neutral-800 h-2 rounded cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                <span>$3,000 USD</span>
                <span>$40,000 USD</span>
                <span>$80,000 USD</span>
              </div>
            </div>

            {/* Slider 2: Costos Operativos */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-300 font-medium">Costos Operativos Mensuales:</span>
                <span className="font-mono font-bold text-white text-sm">
                  ${monthlyOperatingCost.toLocaleString()} USD
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="40000"
                step="500"
                value={monthlyOperatingCost}
                onChange={e => setMonthlyOperatingCost(Number(e.target.value))}
                className="w-full accent-[#1FBBA3] bg-neutral-800 h-2 rounded cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                <span>$1,000 USD</span>
                <span>$20,000 USD</span>
                <span>$40,000 USD</span>
              </div>
            </div>

            {/* Slider 3: Ticket promedio */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-300 font-medium">Ticket Promedio por Prenda:</span>
                <span className="font-mono font-bold text-white text-sm">${avgTicket} USD</span>
              </div>
              <input
                type="range"
                min="15"
                max="200"
                step="5"
                value={avgTicket}
                onChange={e => setAvgTicket(Number(e.target.value))}
                className="w-full accent-[#E0445C] bg-neutral-800 h-2 rounded cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                <span>$15 USD</span>
                <span>$100 USD</span>
                <span>$200 USD</span>
              </div>
            </div>

            {/* Summary of Technology Investment Basis */}
            <div className="p-3.5 bg-neutral-900 rounded border border-neutral-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-neutral-300">
                <span>Inversión en Módulos Seleccionados:</span>
                <span className="font-mono font-bold text-white">
                  ${totalInvestmentUSD.toLocaleString()} USD
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-400 text-[11px]">
                <span>Equivalente en Bolivianos:</span>
                <span className="font-mono text-neutral-300">
                  ~{totalInvestmentBOB.toLocaleString()} Bs
                </span>
              </div>
            </div>

            <a
              href="#calculadora"
              className="block text-center py-2.5 px-4 text-xs font-semibold text-white bg-[#E0445C] hover:bg-[#c9354b] rounded transition-colors"
            >
              Modificar Módulos en Calculadora
            </a>
          </div>

          {/* Right Column: Live Metrics, Projection Graph & Concrete Benefits */}
          <div className="lg:col-span-8 space-y-6">
            {/* 4 Core Financial KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-[#1C1C1C] p-4 rounded-xl border border-neutral-800">
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-1">
                  Ganancia Neta Anual
                </span>
                <span className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  +${annualTotalBenefit.toLocaleString()}
                </span>
                <span className="text-[11px] text-[#1FBBA3] font-medium mt-1 flex items-center gap-1">
                  <ArrowUpRight className="w-3 h-3" />
                  +${totalMonthlyBenefit.toLocaleString()}/mes
                </span>
              </div>

              <div className="bg-[#1C1C1C] p-4 rounded-xl border border-neutral-800">
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-1">
                  Retorno ROI Año 1
                </span>
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#E0445C] tabular-nums block">
                  {annualRoiPct}%
                </span>
                <span className="text-[11px] text-neutral-400 block mt-1">
                  Rendimiento del capital
                </span>
              </div>

              <div className="bg-[#1C1C1C] p-4 rounded-xl border border-neutral-800">
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-1">
                  Payback de Inversión
                </span>
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#1FBBA3] tabular-nums block">
                  {paybackMonths} <span className="text-sm font-sans font-normal text-neutral-300">meses</span>
                </span>
                <span className="text-[11px] text-neutral-400 block mt-1">
                  Amortización completa
                </span>
              </div>

              <div className="bg-[#1C1C1C] p-4 rounded-xl border border-neutral-800">
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-1">
                  Horas Liberadas
                </span>
                <span className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums block">
                  {hoursSavedPerMonth}h <span className="text-sm font-sans font-normal text-neutral-300">/mes</span>
                </span>
                <span className="text-[11px] text-neutral-400 block mt-1">
                  Equipo enfocado en diseño
                </span>
              </div>
            </div>

            {/* Dynamic Comparison Chart */}
            <div className="bg-[#1C1C1C] border border-neutral-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                <div>
                  <h4 className="font-display text-xl font-bold text-white tracking-wide">
                    PROYECCIÓN DE INGRESOS A 12 MESES
                  </h4>
                  <span className="text-xs text-neutral-400">
                    Operación Manual Tradicional vs. Marca con Ecosistema Tecnológico
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#E0445C]" />
                    <span className="text-neutral-200 font-medium">Con Ecosistema</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-neutral-600" />
                    <span className="text-neutral-400">Operación Manual</span>
                  </div>
                </div>
              </div>

              {/* Dynamic SVG / CSS responsive chart */}
              <div className="h-56 sm:h-64 flex items-end justify-between gap-1 sm:gap-2 pt-6 pb-2">
                {months.map((m, idx) => {
                  const ecoHeight = Math.round((ecosystemCurve[idx] / maxVal) * 100);
                  const tradHeight = Math.round((traditionalCurve[idx] / maxVal) * 100);

                  return (
                    <div key={m} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group relative">
                      {/* Tooltip on hover */}
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-12 z-20 bg-neutral-900 border border-neutral-700 p-1.5 rounded shadow text-[10px] text-white whitespace-nowrap pointer-events-none">
                        <div>{m}: ${ecosystemCurve[idx].toLocaleString()} USD</div>
                        <div className="text-neutral-400">Manual: ${traditionalCurve[idx].toLocaleString()} USD</div>
                      </div>

                      {/* Side-by-side bars */}
                      <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 h-full">
                        {/* Traditional Bar */}
                        <div
                          style={{ height: `${tradHeight}%` }}
                          className="w-1/2 sm:w-2.5 bg-neutral-700/60 rounded-t transition-all duration-300"
                        />
                        {/* Ecosystem Bar */}
                        <div
                          style={{ height: `${ecoHeight}%` }}
                          className="w-1/2 sm:w-2.5 bg-gradient-to-t from-[#E0445C] to-[#ff5d75] rounded-t transition-all duration-300 shadow-sm shadow-[#E0445C]/30"
                        />
                      </div>

                      <span className="text-[10px] font-mono text-neutral-400 mt-1">{m}</span>
                    </div>
                  );
                })}
              </div>

              {/* Specific Benefits Breakdown tailored to selected services */}
              <div className="pt-4 border-t border-neutral-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Beneficios Concretos Aportados por tus Módulos Seleccionados:
                  </span>
                  <span className="text-xs text-[#1FBBA3] font-mono font-semibold">
                    +{Math.round(salesLiftPct * 100)}% en Ventas / -{Math.round(costSavingsPct * 100)}% en Costos
                  </span>
                </div>

                {activeServicesList.length === 0 ? (
                  <div className="p-4 bg-neutral-900/80 rounded-xl border border-neutral-800 text-xs text-neutral-400 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Selecciona al menos un módulo en la barra superior o en la calculadora para calcular el impacto financiero.</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {activeServicesList.map(s => {
                      const data = moduleBenefitsMap[s.id] || {
                        benefit: s.shortDescription,
                        impact: s.businessImpact
                      };

                      return (
                        <div
                          key={s.id}
                          className="p-4 bg-neutral-900/95 border border-neutral-800 rounded-xl flex flex-col justify-between hover:border-neutral-700 transition-colors shadow-sm space-y-3"
                        >
                          <div className="space-y-2">
                            {/* Card Header with module number and full clean name */}
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono text-[10px] font-bold text-[#E0445C] bg-[#E0445C]/10 border border-[#E0445C]/20 px-2 py-0.5 rounded">
                                MOD-{s.number}
                              </span>
                              <h5 className="text-xs sm:text-sm font-bold text-white leading-snug">
                                {s.name}
                              </h5>
                            </div>

                            {/* Clear, readable benefit text */}
                            <p className="text-xs text-neutral-300 leading-relaxed pt-0.5">
                              {data.benefit}
                            </p>
                          </div>

                          {/* Dedicated high-impact result callout bar at bottom */}
                          <div className="pt-2.5 border-t border-neutral-800/80 flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 shrink-0">
                              Aporte Medible:
                            </span>
                            <span className="text-xs font-semibold text-[#1FBBA3] font-mono text-right">
                              {data.impact}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
