import React, { useRef, useState } from 'react';
import { QuoteLead, QuoteSummary } from '../types';
import { Send, MessageSquare, CheckCircle, Calendar, Sparkles, ShieldCheck } from 'lucide-react';
import { TurnstileWidget } from './TurnstileWidget';

interface ContactFormProps {
  initialQuoteData: QuoteSummary | null;
  onSubmitLead: (lead: QuoteLead) => void;
  onFormStart?: () => void;
  onOpenScheduler: () => void;
  onOpenPrivacy?: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialQuoteData,
  onSubmitLead,
  onFormStart,
  onOpenScheduler,
  onOpenPrivacy
}) => {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Cochabamba, Bolivia');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetVersion, setTurnstileResetVersion] = useState(0);
  const formStartTracked = useRef(false);

  const handleFormStart = (event: React.SyntheticEvent<HTMLFormElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) return;
    if (formStartTracked.current) return;
    formStartTracked.current = true;
    onFormStart?.();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !brand.trim() || !turnstileToken || isSubmitting) return;

    const newLead: QuoteLead = {
      id: `COT-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      clientName: name,
      brandName: brand,
      email,
      phone,
      scale: initialQuoteData?.scale || 'Personalizado',
      selectedServices: initialQuoteData?.serviceNames || ['Consultoría General de Ecosistema'],
      totalEstimateUSD: initialQuoteData?.totalUSD || 2500,
      totalEstimateBOB: initialQuoteData?.totalBOB || 17400,
      estimatedWeeks: initialQuoteData?.timeline || '4 a 6 semanas',
      message: `${location} — ${message}`,
      status: 'nuevo'
    };

    setIsSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: name.trim(),
          brandName: brand.trim(),
          clientEmail: email.trim(),
          clientPhone: phone.trim(),
          location: location.trim(),
          message: message.trim(),
          quote: initialQuoteData,
          turnstileToken,
        }),
      });
      const result: { error?: string } = await response.json();
      if (!response.ok) throw new Error(result.error || 'No pudimos enviar tu solicitud. Inténtalo nuevamente.');
      onSubmitLead(newLead);
      setSubmitted(true);
      setTurnstileToken('');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No pudimos enviar tu solicitud. Inténtalo nuevamente.');
    } finally {
      setTurnstileResetVersion(version => version + 1);
      setIsSubmitting(false);
    }
  };

  const getWhatsAppDirectLink = () => {
    const servicesText = initialQuoteData?.serviceNames.length
      ? initialQuoteData.serviceNames.map(s => `• ${s}`).join('%0A')
      : 'Consultoría integral de moda y retail';

    const estimateText = initialQuoteData?.totalUSD
      ? `$${initialQuoteData.totalUSD.toLocaleString()} USD (~${initialQuoteData.totalBOB.toLocaleString()} Bs)`
      : 'A definir en consultoría';

    const text = 
      `*NUEVA CONSULTA DE ECOSISTEMA DIGITAL*%0A%0A` +
      `*Cliente:* ${encodeURIComponent(name || 'Cliente')}%0A` +
      `*Marca:* ${encodeURIComponent(brand || 'Marca de Moda')}%0A` +
      `*Ubicación:* ${encodeURIComponent(location)}%0A` +
      `*Teléfono:* ${encodeURIComponent(phone || 'Por definir')}%0A` +
      `*Email:* ${encodeURIComponent(email || 'Por definir')}%0A%0A` +
      `*Servicios de Interés:*%0A${servicesText}%0A%0A` +
      `*Inversión Estimada:* ${estimateText}%0A` +
      `*Mensaje:* ${encodeURIComponent(message || 'Deseo coordinar una sesión estratégica')}`;

    return `https://wa.me/59178298222?text=${text}`;
  };

  return (
    <section id="contacto" className="py-20 md:py-28 bg-[#141414] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Value & Communication Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#E0445C]">
                Inicia la Transformación de tu Marca
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-none text-balance">
                DISEÑEMOS LA ARQUITECTURA DIGITAL DE TU MARCA
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-normal">
                Cuéntanos los desafíos operativos de tu tienda o marca. Nuestro equipo de ingenieros y especialistas en moda y retail te presentará una propuesta técnica con tiempos y costos transparentes.
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-3 pt-2">
              <div className="p-4 bg-[#1C1C1C] border border-neutral-800 rounded-lg flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#25D366]/20 border border-[#25D366] text-[#25D366] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-neutral-400 block">WhatsApp Directo</span>
                  <a
                    href="https://wa.me/59178298222?text=Hola,%20quisiera%20cotizar%20un%20ecosistema%20digital%20para%20mi%20marca%20de%20moda."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-white hover:text-[#25D366] transition-colors"
                  >
                    +591 78298222
                  </a>
                </div>
              </div>

              <div className="p-4 bg-[#1C1C1C] border border-neutral-800 rounded-lg flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#E0445C]/20 border border-[#E0445C] text-[#E0445C] flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-neutral-400 block">Google Meet (30 min)</span>
                  <button
                    onClick={onOpenScheduler}
                    className="text-sm font-bold text-white hover:text-[#E0445C] transition-colors text-left"
                  >
                    Agendar cita virtual (9-11 AM / 3-6 PM)
                  </button>
                </div>
              </div>
            </div>

            <div className="text-xs text-neutral-400 space-y-1 pt-2">
              <div>📍 Cochabamba, Bolivia — Cobertura para toda Latinoamérica</div>
              <div>✉️ info@cochabambacollegeoffashion.com</div>
            </div>
          </div>

          {/* Right Column: High-conversion Form */}
          <div className="lg:col-span-7 bg-[#1C1C1C] border border-neutral-800 rounded-2xl p-6 sm:p-9 shadow-2xl relative">
            {!submitted ? (
              <form onSubmit={handleSubmit} onFocusCapture={handleFormStart} onChangeCapture={handleFormStart} className="space-y-4">
                {/* Pre-filled Scope Summary Banner */}
                {initialQuoteData && (
                  <div className="p-4 bg-[#141414] border border-[#E0445C]/40 rounded-lg space-y-1.5 mb-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-xs font-mono uppercase text-[#E0445C] font-semibold flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Alcance Vinculado desde Calculadora</span>
                      </span>
                      <span className="font-mono font-bold text-white">
                        ${initialQuoteData.totalUSD.toLocaleString()} USD (~{initialQuoteData.totalBOB.toLocaleString()} Bs)
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-300 truncate">
                      {initialQuoteData.serviceNames.join(' · ')}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-300 block mb-1">
                      Nombre y Apellido *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Camila Villarroel"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-300 block mb-1">
                      Marca o Tienda de Moda *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Aura Alta Costura"
                      value={brand}
                      onChange={e => setBrand(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-300 block mb-1">
                      Correo Electrónico Profesional *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="camila@aurafashion.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-300 block mb-1">
                      WhatsApp / Número Telefónico *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+591 78298222"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    Ciudad / País de Operación
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    placeholder="Cochabamba / Santa Cruz / La Paz / Internacional"
                    className="w-full px-3.5 py-2.5 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-300 block mb-1">
                    Cuéntanos tu Desafío o Necesidad Principal
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Ej. Queremos integrar nuestras 3 tiendas físicas con el e-commerce, automatizar la atención en WhatsApp con IA y lanzar un showroom virtual con códigos QR en prendas."
                    className="w-full px-3.5 py-2.5 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C] resize-none"
                  />
                </div>

                <div className="pt-2 space-y-2.5">
                  <TurnstileWidget action="proposal" onToken={setTurnstileToken} resetVersion={turnstileResetVersion} />
                  <button
                    type="submit"
                    disabled={isSubmitting || !turnstileToken || !import.meta.env.VITE_TURNSTILE_SITE_KEY}
                    className="w-full py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#E0445C] hover:bg-[#c9354b] disabled:opacity-60 rounded transition-all shadow-lg shadow-[#E0445C]/25 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Enviando solicitud…' : 'Enviar Solicitud de Propuesta Formal'}</span>
                  </button>

                  {submitError && <p role="alert" className="text-xs text-red-400 text-center">{submitError}</p>}

                  <a
                    href={getWhatsAppDirectLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#1faa4f] rounded transition-all shadow-lg shadow-[#25D366]/20 flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>📲 Chatear con un Arquitecto de Moda Tech en WhatsApp</span>
                  </a>
                </div>

                <p className="text-[11px] text-neutral-400 text-center pt-2">
                  🔒 Tratamiento confidencial bajo acuerdo de confidencialidad para marcas de moda. {onOpenPrivacy && (
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="text-[#1FBBA3] underline hover:text-white ml-1"
                    >
                      Ver términos y NDA
                    </button>
                  )}
                </p>
              </form>
            ) : (
              /* Success State */
              <div className="py-12 text-center space-y-5">
                <div className="w-14 h-14 bg-[#1FBBA3]/20 border border-[#1FBBA3] text-[#1FBBA3] rounded-full mx-auto flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#1FBBA3] uppercase tracking-wider">
                    Solicitud Registrada
                  </span>
                  <h3 className="font-display text-3xl font-bold text-white">
                    ¡GRACIAS POR CONTACTARNOS!
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                    Hemos recibido la información de <strong className="text-white">{brand}</strong>. Un consultor tecnológico de Cochabamba College of Fashion se comunicará contigo en menos de 24 horas.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={onOpenScheduler}
                    className="w-full sm:w-auto py-2.5 px-5 text-xs font-bold uppercase tracking-wider text-white bg-[#E0445C] hover:bg-[#c9354b] rounded flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Agendar Google Meet Ahora Mismo</span>
                  </button>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="w-full sm:w-auto py-2.5 px-4 text-xs text-neutral-400 hover:text-white"
                  >
                    Enviar Otra Solicitud
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
