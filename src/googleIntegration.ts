import { google } from 'googleapis';
import { Buffer } from 'node:buffer';
import { randomUUID } from 'node:crypto';
import process from 'node:process';
import type { QuoteSummary } from './types';

export const COMPANY_EMAIL = process.env.GOOGLE_ACCOUNT_EMAIL || 'cochabambacollegeoffashion@gmail.com';
const BOLIVIA_TIME_ZONE = 'America/La_Paz';

const getGoogleClients = () => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error('Falta configurar OAuth de Google en el entorno.');
  }

  const auth = new google.auth.OAuth2(clientId, clientSecret);
  auth.setCredentials({ refresh_token: refreshToken });
  return {
    calendar: google.calendar({ version: 'v3', auth }),
    gmail: google.gmail({ version: 'v1', auth }),
  };
};

const getStartTime = (date: string, timeSlot: string) => {
  const match = timeSlot.match(/^(\d{2}):(\d{2})\s*-\s*\d{2}:\d{2}\s*(AM|PM)$/);
  if (!match) throw new Error('El horario seleccionado no es v\u00e1lido.');

  let hour = Number(match[1]);
  const minute = Number(match[2]);
  if (match[3] === 'PM' && hour !== 12) hour += 12;
  if (match[3] === 'AM' && hour === 12) hour = 0;

  return new Date(`${date}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00-04:00`);
};

export interface NewGoogleMeeting {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  brandName: string;
  date: string;
  timeSlot: string;
}

export const summarizeGoogleError = (error: unknown) => {
  if (!error || typeof error !== 'object') return 'unknown Google API error';
  const details = error as {
    code?: string | number;
    response?: {
      status?: number;
      data?: {
        error?: {
          status?: string;
          errors?: Array<{ reason?: string }>;
        };
      };
    };
    name?: string;
    message?: string;
  };
  const status = details.response?.status;
  const reason = details.response?.data?.error?.errors?.[0]?.reason
    || details.response?.data?.error?.status
    || details.code
    || 'unknown';
  const message = (details.message || '')
    .replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[email]')
    .slice(0, 180);
  return `name=${details.name || 'Error'}, status=${status ?? 'n/a'}, reason=${reason}${message ? `, message=${message}` : ''}`;
};

export const createCalendarMeeting = async (booking: NewGoogleMeeting, eventId: string) => {
  const { calendar } = getGoogleClients();
  const start = getStartTime(booking.date, booking.timeSlot);
  const end = new Date(start.getTime() + 30 * 60 * 1000);

  const response = await calendar.events.insert({
    calendarId: 'primary',
    conferenceDataVersion: 1,
    sendUpdates: 'none',
    requestBody: {
      id: eventId,
      summary: `Consultoría Digital | ${booking.brandName}`,
      description: [
        'Sesión de diagnóstico de 30 minutos.',
        `Cliente: ${booking.clientName}`,
        `Marca: ${booking.brandName}`,
        `Correo: ${booking.clientEmail}`,
        `WhatsApp: ${booking.clientPhone}`,
      ].join(String.fromCharCode(10)),
      start: { dateTime: start.toISOString(), timeZone: BOLIVIA_TIME_ZONE },
      end: { dateTime: end.toISOString(), timeZone: BOLIVIA_TIME_ZONE },
      conferenceData: {
        createRequest: {
          requestId: randomUUID(),
          conferenceSolutionKey: { type: 'hangoutsMeet' },
        },
      },
    },
  }, { timeout: 10_000 });

  let event = response.data;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const conference = event.conferenceData;
    const meetLink = conference?.entryPoints?.find(entry => entry.entryPointType === 'video')?.uri;
    if (meetLink && conference?.createRequest?.status?.statusCode === 'success') {
      return { meetLink, calendarEventId: eventId };
    }
    if (conference?.createRequest?.status?.statusCode === 'failure') {
      throw new Error('Google Calendar no pudo generar el enlace de Meet.');
    }

    await new Promise(resolve => setTimeout(resolve, 500));
    const refreshed = await calendar.events.get({ calendarId: 'primary', eventId }, { timeout: 3_000 });
    event = refreshed.data;
  }

  throw new Error('Google Meet tardó demasiado en generar el enlace.');
};

export const deleteCalendarMeeting = async (eventId: string) => {
  const { calendar } = getGoogleClients();
  try {
    await calendar.events.delete({ calendarId: 'primary', eventId }, { timeout: 3_000 });
  } catch (error) {
    const code = typeof error === 'object' && error !== null && 'code' in error ? error.code : undefined;
    if (code !== 404) throw error;
  }
};

const getGoogleCalendarUrl = (booking: NewGoogleMeeting, meetLink: string) => {
  const match = booking.timeSlot.match(/^(\d{2}):(\d{2}) - (\d{2}):(\d{2}) (AM|PM)$/);
  if (!match) throw new Error('El horario seleccionado no es v\u00e1lido.');

  const to24Hour = (hourText: string) => {
    let hour = Number(hourText);
    if (match[5] === 'PM' && hour !== 12) hour += 12;
    if (match[5] === 'AM' && hour === 12) hour = 0;
    return hour;
  };
  const [, startHour, startMinute, endHour, endMinute] = match;
  const date = booking.date.replaceAll('-', '');
  const dates = `${date}T${String(to24Hour(startHour)).padStart(2, '0')}${startMinute}00/${date}T${String(to24Hour(endHour)).padStart(2, '0')}${endMinute}00`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Consultor\u00eda Digital | ${booking.brandName} & Cochabamba College of Fashion`,
    details: `Reuni\u00f3n virtual de estrategia tecnol\u00f3gica.
Google Meet: ${meetLink}
Marca: ${booking.brandName}`,
    location: meetLink,
    dates,
    ctz: BOLIVIA_TIME_ZONE,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

const getEmailTextBody = (booking: NewGoogleMeeting, meetLink: string, calendarUrl: string) => {
  const [year, month, day] = booking.date.split('-');
  return [
    `Hola ${booking.clientName},`,
    '',
    `Tu reuni\u00f3n con Cochabamba College of Fashion qued\u00f3 agendada para el ${day}/${month}/${year}, de ${booking.timeSlot} (hora de Bolivia).`,
    `Marca: ${booking.brandName}`,
    '',
    `Enlace para unirte a Google Meet: ${meetLink}`,
    '',
    `A\u00f1adir a Google Calendar: ${calendarUrl}`,
    '',
    'Saludos,',
    'Cochabamba College of Fashion',
    COMPANY_EMAIL,
  ].join('\r\n');
};

const encodeMimeBody = (value: string) => Buffer.from(value).toString('base64').match(/.{1,76}/g)?.join('\r\n') || '';

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character] || character);

const quotePdfText = (value: string) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^\x20-\x7E]/g, '?')
  .replace(/[\\()]/g, character => `\\${character}`);

export const createQuotePdf = (quote: QuoteSummary) => {
  const lines = [
    'COCHABAMBA COLLEGE OF FASHION',
    'RESUMEN DE COTIZACION',
    '',
    `Escala: ${quote.scale}`,
    `Plazo estimado: ${quote.timeline}`,
    `Inversion estimada: $${quote.totalUSD.toLocaleString('en-US')} USD`,
    `Equivalente: ${quote.totalBOB.toLocaleString('en-US')} BOB`,
    '',
    'Servicios seleccionados:',
    ...quote.serviceNames.map(name => `- ${name}`),
    '',
    'Valores referenciales sujetos a validacion tecnica.',
  ];
  const commands = [
    'BT',
    '/F1 11 Tf',
    '50 750 Td',
    '14 TL',
    ...lines.flatMap((line, index) => [
      ...(index === 0 ? [] : ['T*']),
      `(${quotePdfText(line)}) Tj`,
    ]),
    'ET',
  ].join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${Buffer.byteLength(commands, 'ascii')} >>\nstream\n${commands}\nendstream`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, 'ascii'));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = Buffer.byteLength(pdf, 'ascii');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(offset => { pdf += `${String(offset).padStart(10, '0')} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return Buffer.from(pdf, 'ascii');
};

const attachQuotePdf = (headers: string[], textBody: string, htmlBody: string, quote: QuoteSummary, filename: string) => {
  const boundary = `ccf-mixed-${randomUUID()}`;
  const alternativeBoundary = `ccf-alt-${randomUUID()}`;
  const pdf = createQuotePdf(quote).toString('base64').match(/.{1,76}/g)?.join('\r\n') || '';
  return [
    ...headers,
    'MIME-Version: 1.0',
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    `Content-Type: multipart/alternative; boundary="${alternativeBoundary}"`,
    '',
    `--${alternativeBoundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    encodeMimeBody(textBody),
    `--${alternativeBoundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    encodeMimeBody(htmlBody),
    `--${alternativeBoundary}--`,
    `--${boundary}`,
    `Content-Type: application/pdf; name="${filename}"`,
    'Content-Transfer-Encoding: base64',
    `Content-Disposition: attachment; filename="${filename}"`,
    '',
    pdf,
    `--${boundary}--`,
  ].join('\r\n');
};

export interface ProposalEmail {
  clientName: string;
  brandName: string;
  clientEmail: string;
  clientPhone: string;
  location: string;
  message: string;
  quote: QuoteSummary | null;
}

export const sendProposalEmail = async (proposal: ProposalEmail) => {
  const { gmail } = getGoogleClients();
  const subject = Buffer.from(`Solicitud de propuesta · ${proposal.brandName}`).toString('base64');
  const quoteLines = proposal.quote ? [
    `Escala: ${proposal.quote.scale}`,
    `Servicios: ${proposal.quote.serviceNames.join(', ')}`,
    `Inversion estimada: $${proposal.quote.totalUSD.toLocaleString('en-US')} USD / ${proposal.quote.totalBOB.toLocaleString('en-US')} BOB`,
    `Plazo: ${proposal.quote.timeline}`,
  ] : ['Sin cotizacion generada desde la calculadora.'];
  const text = [
    'Nueva solicitud de propuesta',
    '',
    `Cliente: ${proposal.clientName}`,
    `Marca: ${proposal.brandName}`,
    `Correo: ${proposal.clientEmail}`,
    `Telefono: ${proposal.clientPhone}`,
    `Ubicacion: ${proposal.location || 'No especificada'}`,
    '',
    ...quoteLines,
    '',
    `Necesidad: ${proposal.message || 'No especificada'}`,
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;line-height:1.6"><h2>Nueva solicitud de propuesta</h2><p><strong>Cliente:</strong> ${escapeHtml(proposal.clientName)}<br><strong>Marca:</strong> ${escapeHtml(proposal.brandName)}<br><strong>Correo:</strong> ${escapeHtml(proposal.clientEmail)}<br><strong>Teléfono:</strong> ${escapeHtml(proposal.clientPhone)}<br><strong>Ubicación:</strong> ${escapeHtml(proposal.location || 'No especificada')}</p><p>${quoteLines.map(escapeHtml).join('<br>')}</p><p><strong>Necesidad:</strong><br>${escapeHtml(proposal.message || 'No especificada')}</p></div>`;
  const message = [
    `From: Cochabamba College of Fashion <${COMPANY_EMAIL}>`,
    `To: ${COMPANY_EMAIL}`,
    `Cc: ${proposal.clientEmail}`,
    `Reply-To: ${proposal.clientEmail}`,
    `Subject: =?UTF-8?B?${subject}?=`,
  ];
  const mime = proposal.quote
    ? attachQuotePdf(message, text, html, proposal.quote, 'resumen-cotizacion-ccf.pdf')
    : [
      ...message,
      'MIME-Version: 1.0',
      'Content-Type: multipart/alternative; boundary="ccf-proposal"',
      '',
      '--ccf-proposal',
      'Content-Type: text/plain; charset="UTF-8"',
      'Content-Transfer-Encoding: base64',
      '',
      encodeMimeBody(text),
      '--ccf-proposal',
      'Content-Type: text/html; charset="UTF-8"',
      'Content-Transfer-Encoding: base64',
      '',
      encodeMimeBody(html),
      '--ccf-proposal--',
    ].join('\r\n');
  await gmail.users.messages.send({ userId: 'me', requestBody: { raw: Buffer.from(mime).toString('base64url') } }, { timeout: 15_000 });
};

export const sendBookingEmail = async (booking: NewGoogleMeeting, meetLink: string, quote?: QuoteSummary | null) => {
  const { gmail } = getGoogleClients();
  const subject = Buffer.from('Confirmaci\u00f3n de tu reuni\u00f3n \u00b7 Cochabamba College of Fashion').toString('base64');
  const calendarUrl = getGoogleCalendarUrl(booking, meetLink);
  const [year, month, day] = booking.date.split('-');
  const dateLabel = `${day}/${month}/${year}`;
  const textBody = encodeMimeBody(getEmailTextBody(booking, meetLink, calendarUrl));
  const rawHtmlBody = `
    <div style="font-family:Arial,sans-serif;color:#222;line-height:1.6;max-width:600px">
      <p>Hola ${escapeHtml(booking.clientName)},</p>
      <p>Tu reuni\u00f3n con Cochabamba College of Fashion qued\u00f3 agendada para el <strong>${dateLabel}</strong>, de <strong>${escapeHtml(booking.timeSlot)}</strong> (hora de Bolivia).</p>
      <p>Marca: ${escapeHtml(booking.brandName)}</p>
      <p><a href="${escapeHtml(meetLink)}">Unirte a Google Meet</a></p>
      <p style="margin:24px 0"><a href="${escapeHtml(calendarUrl)}" style="display:inline-block;padding:12px 20px;background-color:#1fbba3;color:#111;text-decoration:none;border-radius:6px;font-weight:bold">A\u00f1adir a Google Calendar</a></p>
      <p>Saludos,<br>Cochabamba College of Fashion</p>
    </div>
  `;
  const htmlBody = encodeMimeBody(rawHtmlBody);
  const boundary = `ccf-${randomUUID()}`;
  const message = [
    `From: Cochabamba College of Fashion <${COMPANY_EMAIL}>`,
    `To: ${booking.clientEmail}`,
    `Cc: ${COMPANY_EMAIL}`,
    `Reply-To: ${COMPANY_EMAIL}`,
    `Subject: =?UTF-8?B?${subject}?=`,
  ];
  const bookingHtml = rawHtmlBody;
  const mime = quote
    ? attachQuotePdf(message, getEmailTextBody(booking, meetLink, calendarUrl), bookingHtml, quote, 'resumen-cotizacion-ccf.pdf')
    : [
      ...message,
      'MIME-Version: 1.0',
      `Content-Type: multipart/alternative; boundary="${boundary}"`,
      '',
      `--${boundary}`,
      'Content-Type: text/plain; charset="UTF-8"',
      'Content-Transfer-Encoding: base64',
      '',
      textBody,
      `--${boundary}`,
      'Content-Type: text/html; charset="UTF-8"',
      'Content-Transfer-Encoding: base64',
      '',
      htmlBody,
      `--${boundary}--`,
    ].join('\r\n');

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: { raw: Buffer.from(mime).toString('base64url') },
  }, { timeout: 15_000 });
};
