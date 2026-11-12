import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Video, 
  CheckCircle, 
  ExternalLink, 
  Download, 
  Phone, 
  Sparkles,
  X,
  User,
  Building,
  Mail
} from 'lucide-react';
import { MeetBooking } from '../types';

interface MeetSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
  onBookingConfirmed: (booking: MeetBooking) => void;
  initialBrandName?: string;
  initialServiceFocus?: string;
}

export const MeetScheduler: React.FC<MeetSchedulerProps> = ({
  isOpen,
  onClose,
  onBookingConfirmed,
  initialBrandName = '',
  initialServiceFocus = ''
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
        const dateStr = nextDate.toISOString().split('T')[0];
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

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    // Unique meet link
    const roomCode = `ccf-fashion-${Math.random().toString(36).substring(2, 7)}`;
    const meetLink = `https://meet.google.com/${roomCode}`;

    const newBooking: MeetBooking = {
      id: `MEET-${Date.now().toString().slice(-5)}`,
      clientName: name,
      clientEmail: email,
      clientPhone: phone,
      brandName: brand || 'Marca de Moda',
      date: selectedDate,
      timeSlot: selectedSlot,
      durationMinutes: 30,
      meetLink,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    setConfirmedBooking(newBooking);
    onBookingConfirmed(newBooking);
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

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${startFormatted}/${endFormatted}`;
  };

  // Generate downloadable ICS file
  const downloadIcsFile = (booking: MeetBooking) => {
    const icsContent = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Cochabamba College of Fashion//Digital Ecosystems//ES
BEGIN:VEVENT
SUMMARY:Consultoría Digital Fashion: ${booking.brandName}
DESCRIPTION:Reunión virtual estratégica de 30 minutos a través de Google Meet: ${booking.meetLink}
LOCATION:${booking.meetLink}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `reunion-meet-${booking.brandName.toLowerCase().replace(/\s+/g, '-')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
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
                <button
                  type="submit"
                  className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#E0445C] hover:bg-[#c9354b] rounded transition-all shadow-lg shadow-[#E0445C]/25 flex items-center justify-center gap-2"
                >
                  <Video className="w-4 h-4" />
                  <span>Confirmar Reunión en Google Meet ({selectedSlot})</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Confirmation State with Meet Link & Calendar Export */
          <div className="space-y-6 text-center py-4">
            <div className="w-14 h-14 bg-[#1FBBA3]/20 border border-[#1FBBA3] text-[#1FBBA3] rounded-full mx-auto flex items-center justify-center">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-[#1FBBA3] uppercase tracking-wider">
                Cita Confirmada con Éxito
              </span>
              <h3 className="font-display text-3xl font-bold text-white">
                ¡NOS VEMOS EN GOOGLE MEET!
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto">
                Hemos reservado 30 minutos exclusivos para analizar la estrategia y tecnología de <strong className="text-white">{confirmedBooking.brandName}</strong>.
              </p>
            </div>

            {/* Meet Link Highlight Box */}
            <div className="p-4 bg-neutral-900 border border-neutral-700 rounded-xl space-y-3 text-left">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>Fecha: <strong className="text-white">{confirmedBooking.date}</strong></span>
                <span>Horario: <strong className="text-[#1FBBA3]">{confirmedBooking.timeSlot}</strong></span>
              </div>

              <div className="pt-2 border-t border-neutral-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[10px] text-neutral-400 block font-mono">Enlace Directo Google Meet:</span>
                  <a
                    href={confirmedBooking.meetLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#E0445C] hover:underline font-mono truncate block"
                  >
                    {confirmedBooking.meetLink}
                  </a>
                </div>
                <a
                  href={confirmedBooking.meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-600 rounded flex items-center gap-1 shrink-0"
                >
                  <span>Abrir Meet</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Calendar & WhatsApp Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={getGoogleCalendarUrl(confirmedBooking)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 text-xs font-semibold text-neutral-200 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#1FBBA3]" />
                <span>Añadir a Google Calendar</span>
              </a>

              <button
                type="button"
                onClick={() => downloadIcsFile(confirmedBooking)}
                className="py-2.5 px-3 text-xs font-semibold text-neutral-200 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-[#E0445C]" />
                <span>Descargar Archivo .ICS</span>
              </button>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/59178298222?text=Hola,%20acabo%20de%20agendar%20una%20reuni%C3%B3n%20en%20Google%20Meet%20para%20el%20${confirmedBooking.date}%20a%20las%20${confirmedBooking.timeSlot}%20para%20la%20marca%20${encodeURIComponent(confirmedBooking.brandName)}.`}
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
