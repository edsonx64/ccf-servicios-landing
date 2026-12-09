import React, { useState } from 'react';
import { Calendar, Clock, Video, CheckCircle, Phone, X } from 'lucide-react';
import { MeetBooking, QuoteSummary } from '../types';
import { TurnstileWidget } from './TurnstileWidget';

interface MeetSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
  onBookingConfirmed?: () => void;
  initialBrandName?: string;
  initialServiceFocus?: string;
  quoteSummary?: QuoteSummary | null;
}

export const MeetScheduler: React.FC<MeetSchedulerProps> = ({
  isOpen,
  onClose,
  onBookingConfirmed,
  initialBrandName = '',
  initialServiceFocus = '',
  quoteSummary = null,
}) => {
  // Morning slots: 9:00 AM to 11:00 AM (30 min duration)
  const morningSlots = [
    '09:00 - 09:30 AM',
    '09:30 - 10:00 AM',
    '10:00 - 10:30 AM',
    '10:30 - 11:00 AM'
  ];

  // Afternoon slots: 3:00 PM to 6:00 PM (30 min duration)
  const afternoonSlots = [
    '03:00 - 03:30 PM',
    '03:30 - 04:00 PM',
    '04:00 - 04:30 PM',
    '04:30 - 05:00 PM',
    '05:00 - 05:30 PM',
    '05:30 - 06:00 PM'
  ];

  // Generate selectable dates for next 10 business days
  const getAvailableDates = () => {
    const dates: { dateStr: string; label: string; dayName: string }[] = [];
    const today = new Date();
    
    let daysAdded = 0;
    let offset = 1;

    while (daysAdded < 8) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + offset);
      const dayOfWeek = nextDate.getDay();
      
      // Skip Sundays (0)
      if (dayOfWeek !== 0) {
        const dateStr = [
          nextDate.getFullYear(),
          String(nextDate.getMonth() + 1).padStart(2, '0'),
          String(nextDate.getDate()).padStart(2, '0'),
        ].join('-');
        const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
        const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        
        dates.push({
          dateStr,
          label: `${nextDate.getDate()} ${monthNames[nextDate.getMonth()]}`,
          dayName: dayNames[dayOfWeek]
        });
        daysAdded++;
      }
      offset++;
    }
    return dates;
  };

  const availableDates = getAvailableDates();
  const [selectedDate, setSelectedDate] = useState<string>(availableDates[0]?.dateStr || '');
  const [selectedSlot, setSelectedSlot] = useState<string>('10:00 - 10:30 AM');
  const [name, setName] = useState('');
  const [brand, setBrand] = useState(initialBrandName);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<MeetBooking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [emailWarning, setEmailWarning] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetVersion, setTurnstileResetVersion] = useState(0);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !brand.trim() || !email.trim() || !phone.trim() || !turnstileToken || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: name.trim(),
          brandName: brand.trim(),
          clientEmail: email.trim(),
          clientPhone: phone.trim(),
          date: selectedDate,
          timeSlot: selectedSlot,
          quote: quoteSummary,
          turnstileToken,
        }),
      });
      const result: {
        booking?: MeetBooking;
        emailSent?: boolean;
        warning?: string;
        error?: string;
        errors?: Partial<Record<'clientName' | 'brandName' | 'clientEmail' | 'clientPhone' | 'date' | 'timeSlot', string>>;
      } = await response.json();
      if (!response.ok || !result.booking) {
        const validationMessage = Object.values(result.errors || {}).filter(Boolean).join(' ');
        throw new Error(validationMessage || result.error || 'No pudimos guardar tu reserva. Inténtalo nuevamente.');
      }

      setConfirmedBooking(result.booking);
      onBookingConfirmed?.();
      setTurnstileToken('');
      setEmailWarning(result.emailSent === false
        ? result.warning || 'La cita quedó confirmada, pero no se pudo enviar el correo.'
        : '');
    } catch (error) {
      setSubmitError(
        error instanceof Error && !(error instanceof TypeError)
          ? error.message
          : 'No pudimos guardar tu reserva. Inténtalo nuevamente.',
      );
    } finally {
      setTurnstileResetVersion(version => version + 1);
      setIsSubmitting(false);
    }
  };

  // Google Calendar URL generator
  const getGoogleCalendarUrl = (booking: MeetBooking) => {
    const title = encodeURIComponent(`Consultoría Ecosistema Digital | ${booking.brandName} & Cochabamba College of Fashion`);
    const details = encodeURIComponent(
      `Reunión Virtual de Estrategia Tecnológica para Moda y Retail.\n` +
      `Google Meet: ${booking.meetLink}\n` +
      `Contacto: info@cochabambacollegeoffashion.com | WhatsApp: +591 78298222`
    );
    const location = encodeURIComponent(booking.meetLink);

    // Format dates to YYYYMMDDTHHmmssZ
    const cleanDate = booking.date.replace(/-/g, '');
    const startTimeParts = booking.timeSlot.split(' - ')[0]; // e.g. "10:00 AM" or "03:30 PM"
    let [hourStr, minStr] = startTimeParts.replace(' AM', '').replace(' PM', '').split(':');
    let hour = parseInt(hourStr, 10);
    if (startTimeParts.includes('PM') && hour !== 12) hour += 12;
    if (startTimeParts.includes('AM') && hour === 12) hour = 0;

    const startFormatted = `${cleanDate}T${String(hour).padStart(2, '0')}${minStr}00`;
    
    // Add 30 minutes for end time
    let endHour = hour;
    let endMin = parseInt(minStr, 10) + 30;
    if (endMin >= 60) {
      endMin -= 60;
      endHour += 1;
    }
    const endFormatted = `${cleanDate}T${String(endHour).padStart(2, '0')}${String(endMin).padStart(2, '0')}00`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${startFormatted}/${endFormatted}&ctz=America/La_Paz`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto" style={{ alignItems: 'safe center' }}>
      <div className="bg-[#181818] border border-neutral-700 rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-6 my-8 relative shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800 transition-colors"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmedBooking ? (
          <>
            {/* Modal Header */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1FBBA3]">
                <Video className="w-4 h-4 text-[#E0445C]" />
                <span>Google Meet · Sesión Virtual Estratégica</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                AGENDA TU CONSULTORÍA DE 30 MINUTOS
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300">
                Horario disponible: <strong className="text-white">9:00 - 11:00 AM</strong> y <strong className="text-white">3:00 - 6:00 PM</strong>. Diseñemos la arquitectura digital de tu marca de moda.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Step 1: Select Date */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E0445C]" />
                  <span>1. Selecciona Fecha</span>
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
                  {availableDates.map(item => (
                    <button
                      key={item.dateStr}
                      type="button"
                      onClick={() => setSelectedDate(item.dateStr)}
                      className={`p-2.5 rounded-lg border text-center transition-all ${
                        selectedDate === item.dateStr
                          ? 'border-[#E0445C] bg-[#E0445C]/15 text-white font-semibold'
                          : 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
                      }`}
                    >
                      <div className="text-[10px] uppercase font-mono">{item.dayName}</div>
                      <div className="text-xs font-bold text-white mt-0.5">{item.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Select Time Slot (Morning 9-11 & Afternoon 3-6) */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1FBBA3]" />
                  <span>2. Horario Disponible (30 min por cita)</span>
                </label>

                {/* Morning Slots */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-neutral-400 block">
                    MAÑANA (9:00 AM - 11:00 AM)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {morningSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2 px-2 text-xs rounded border transition-colors ${
                          selectedSlot === slot
                            ? 'border-[#1FBBA3] bg-[#1FBBA3]/15 text-white font-semibold'
                            : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        {slot.replace(' AM', '')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Afternoon Slots */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-neutral-400 block">
                    TARDE (3:00 PM - 6:00 PM)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {afternoonSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2 px-2 text-xs rounded border transition-colors ${
                          selectedSlot === slot
                            ? 'border-[#1FBBA3] bg-[#1FBBA3]/15 text-white font-semibold'
                            : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        {slot.replace(' PM', '')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div className="space-y-3 pt-2 border-t border-neutral-800">
                <span className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
                  3. Tus Datos para Enviar el Enlace Meet
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Valeria Terán"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">Marca o Empresa de Moda *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Nativa Atelier"
                      value={brand}
                      onChange={e => setBrand(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">Email Profesional *</label>
                    <input
                      type="email"
                      required
                      placeholder="valeria@marca.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">WhatsApp / Teléfono *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+591 78298222"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <TurnstileWidget action="booking" onToken={setTurnstileToken} resetVersion={turnstileResetVersion} />
                {submitError && (
                  <p role="alert" className="mb-3 text-xs text-red-400">{submitError}</p>
                )}
                {isSubmitting && <p role="status" className="mb-3 text-xs text-neutral-300">Guardando reserva…</p>}
                <button
                  type="submit"
                  disabled={isSubmitting || !turnstileToken || !import.meta.env.VITE_TURNSTILE_SITE_KEY}
                  className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#E0445C] hover:bg-[#c9354b] disabled:opacity-60 disabled:cursor-wait rounded transition-all shadow-lg shadow-[#E0445C]/25 flex items-center justify-center gap-2"
                >
                  <Video className="w-4 h-4" />
                  <span>Confirmar Reunión en Google Meet ({selectedSlot})</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="space-y-6 text-center py-4">
            <div className="w-14 h-14 bg-[#1FBBA3]/20 border border-[#1FBBA3] text-[#1FBBA3] rounded-full mx-auto flex items-center justify-center">
              <CheckCircle className="w-8 h-8" />
            </div>

            <h3 className="font-display text-2xl font-bold text-white">
              Reunión confirmada
            </h3>

            <div className="p-4 bg-neutral-900 border border-neutral-700 rounded-xl flex items-center justify-between gap-3 text-left text-xs">
              <span className="text-neutral-400">Fecha: <strong className="text-white">{confirmedBooking.date}</strong></span>
              <span className="text-neutral-400">Horario: <strong className="text-[#1FBBA3]">{confirmedBooking.timeSlot}</strong></span>
            </div>

            {emailWarning && (
              <p role="status" className="text-xs text-amber-300">{emailWarning}</p>
            )}

            <a
              href={getGoogleCalendarUrl(confirmedBooking)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 text-xs font-semibold text-neutral-200 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#1FBBA3]" />
              <span>Añadir a Google Calendar</span>
            </a>

            <div>
              <a
                href={`https://wa.me/59178298222?text=${encodeURIComponent(
                  `Hola, agendé una reunión para el ${confirmedBooking.date} a las ${confirmedBooking.timeSlot}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#25D366] hover:underline"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Confirmar cita también por WhatsApp (+591 78298222)</span>
              </a>
            </div>

            <button
              onClick={() => {
                setConfirmedBooking(null);
                setEmailWarning('');
                onClose();
              }}
              className="py-2 px-6 text-xs text-neutral-400 hover:text-white"
            >
              Cerrar Ventana
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
