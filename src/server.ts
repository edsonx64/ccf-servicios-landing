import 'dotenv/config';
import express from 'express';
import { Pool, type PoolClient } from 'pg';
import path from 'node:path';
import process from 'node:process';
import { randomUUID } from 'node:crypto';
import { createCalendarMeeting, deleteCalendarMeeting, sendBookingEmail, sendProposalEmail, summarizeGoogleError } from './googleIntegration';
import type { QuoteSummary } from './types';

const app = express();
app.set('trust proxy', 1);
const port = Number(process.env.PORT || 3001);
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required');
}

const pool = new Pool({ connectionString: databaseUrl });
const availableSlots = new Set([
  '09:00 - 09:30 AM',
  '09:30 - 10:00 AM',
  '10:00 - 10:30 AM',
  '10:30 - 11:00 AM',
  '03:00 - 03:30 PM',
  '03:30 - 04:00 PM',
  '04:00 - 04:30 PM',
  '04:30 - 05:00 PM',
  '05:00 - 05:30 PM',
  '05:30 - 06:00 PM',
]);

app.use(express.json({ limit: '40kb' }));

const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();
const rateLimit = (limit: number, windowMs: number) => (request: express.Request, response: express.Response, next: express.NextFunction) => {
  const now = Date.now();
  const key = `${request.path}:${request.ip}`;
  let bucket = rateLimitBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowMs };
    rateLimitBuckets.set(key, bucket);
  }
  bucket.count += 1;
  if (bucket.count > limit) {
    response.setHeader('Retry-After', Math.ceil((bucket.resetAt - now) / 1000));
    response.status(429).json({ error: 'Demasiadas solicitudes. Espera un momento e inténtalo nuevamente.' });
    return;
  }
  if (rateLimitBuckets.size > 10000) {
    for (const [bucketKey, value] of rateLimitBuckets) {
      if (value.resetAt <= now) rateLimitBuckets.delete(bucketKey);
    }
  }
  next();
};

const verifyTurnstile = async (token: unknown, remoteIp: string, expectedAction: 'proposal' | 'booking') => {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || typeof token !== 'string' || token.length === 0 || token.length > 2048) return false;
  try {
    const body = new URLSearchParams({ secret, response: token, idempotency_key: randomUUID() });
    if (remoteIp) body.set('remoteip', remoteIp);
    const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(5000),
    });
    if (!result.ok) return false;
    const data = await result.json() as { success?: boolean; action?: string };
    return data.success === true && data.action === expectedAction;
  } catch {
    return false;
  }
};

const requireTurnstile = (action: 'proposal' | 'booking') => async (
  request: express.Request,
  response: express.Response,
  next: express.NextFunction,
) => {
  const body = request.body as Record<string, unknown> | null;
  if (!process.env.TURNSTILE_SECRET_KEY) {
    response.status(503).json({ error: 'La verificación anti-bot no está configurada.' });
    return;
  }
  if (!await verifyTurnstile(body?.turnstileToken, request.ip || '', action)) {
    response.status(400).json({ error: 'No se pudo verificar la solicitud. Completa nuevamente la verificación anti-bot.' });
    return;
  }
  next();
};

const parseQuoteSummary = (value: unknown): QuoteSummary | null | undefined => {
  if (value === undefined || value === null) return null;
  if (!value || typeof value !== 'object') return undefined;
  const quote = value as Record<string, unknown>;
  if (!Array.isArray(quote.serviceNames) || quote.serviceNames.length === 0 || quote.serviceNames.length > 30
    || !quote.serviceNames.every(name => typeof name === 'string' && name.trim().length > 0 && name.length <= 200)
    || typeof quote.scale !== 'string' || quote.scale.length > 150
    || typeof quote.timeline !== 'string' || quote.timeline.length > 100
    || typeof quote.totalUSD !== 'number' || !Number.isFinite(quote.totalUSD) || quote.totalUSD < 0
    || typeof quote.totalBOB !== 'number' || !Number.isFinite(quote.totalBOB) || quote.totalBOB < 0) return undefined;
  return {
    serviceNames: quote.serviceNames as string[],
    scale: quote.scale,
    totalUSD: quote.totalUSD,
    totalBOB: quote.totalBOB,
    timeline: quote.timeline,
  };
};

app.get('/api/health', async (_request, response) => {
  try {
    await pool.query('SELECT 1');
    response.json({
      status: 'ok',
      googleConfigured: Boolean(
        process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REFRESH_TOKEN,
      ),
    });
  } catch {
    response.status(503).json({ error: 'Base de datos no disponible' });
  }
});

app.post('/api/proposals', rateLimit(5, 10 * 60 * 1000), requireTurnstile('proposal'), async (request, response) => {
  const body = request.body as Record<string, unknown> | null;
  if (!body || typeof body !== 'object') {
    response.status(400).json({ error: 'No se recibieron datos válidos para la solicitud.' });
    return;
  }
  const clientName = typeof body.clientName === 'string' ? body.clientName.trim() : '';
  const brandName = typeof body.brandName === 'string' ? body.brandName.trim() : '';
  const clientEmail = typeof body.clientEmail === 'string' ? body.clientEmail.trim() : '';
  const clientPhone = typeof body.clientPhone === 'string' ? body.clientPhone.trim() : '';
  const location = typeof body.location === 'string' ? body.location.trim().slice(0, 150) : '';
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 3000) : '';
  const quote = parseQuoteSummary(body.quote);
  if (!clientName || clientName.length > 150 || !brandName || brandName.length > 150
    || !clientEmail || clientEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)
    || !clientPhone || clientPhone.length > 50 || quote === undefined) {
    response.status(400).json({ error: 'Revisa los datos de contacto y la cotización e inténtalo nuevamente.' });
    return;
  }
  try {
    await sendProposalEmail({ clientName, brandName, clientEmail, clientPhone, location, message, quote });
    response.status(201).json({ emailSent: true });
  } catch (error) {
    console.error(`Gmail API error (${summarizeGoogleError(error)}); solicitud de propuesta no enviada.`);
    response.status(502).json({ error: 'No pudimos enviar tu solicitud por correo. Inténtalo nuevamente.' });
  }
});

app.post('/api/bookings', rateLimit(5, 10 * 60 * 1000), requireTurnstile('booking'), async (request, response) => {
  const body: unknown = request.body;
  if (!body || typeof body !== 'object') {
    response.status(400).json({ error: 'No se recibieron datos válidos para la reserva.' });
    return;
  }

  const input = body as Record<string, unknown>;
  const clientName = typeof input.clientName === 'string' ? input.clientName.trim() : '';
  const brandName = typeof input.brandName === 'string' ? input.brandName.trim() : '';
  const clientEmail = typeof input.clientEmail === 'string' ? input.clientEmail.trim() : '';
  const clientPhone = typeof input.clientPhone === 'string' ? input.clientPhone.trim() : '';
  const date = typeof input.date === 'string' ? input.date : '';
  const timeSlot = typeof input.timeSlot === 'string' ? input.timeSlot : '';
  const quote = parseQuoteSummary(input.quote);
  const errors: Partial<Record<'clientName' | 'brandName' | 'clientEmail' | 'clientPhone' | 'date' | 'timeSlot', string>> = {};

  if (!clientName) errors.clientName = 'Ingresa tu nombre completo.';
  else if (clientName.length > 150) errors.clientName = 'El nombre no puede superar los 150 caracteres.';

  if (!brandName) errors.brandName = 'Ingresa el nombre de tu marca o empresa.';
  else if (brandName.length > 150) errors.brandName = 'La marca no puede superar los 150 caracteres.';

  if (!clientEmail) errors.clientEmail = 'Ingresa tu correo electrónico.';
  else if (clientEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
    errors.clientEmail = 'Ingresa un correo válido con dominio completo, por ejemplo nombre@marca.com.';
  }

  if (!clientPhone) errors.clientPhone = 'Ingresa tu teléfono o WhatsApp.';
  else if (clientPhone.length > 50) errors.clientPhone = 'El teléfono no puede superar los 50 caracteres.';

  let parsedDate: Date | null = null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.date = 'Selecciona una fecha válida.';
  } else {
    parsedDate = new Date(`${date}T00:00:00Z`);
    if (Number.isNaN(parsedDate.valueOf()) || parsedDate.toISOString().slice(0, 10) !== date) {
      errors.date = 'La fecha seleccionada no es válida.';
    } else if (date < new Date().toISOString().slice(0, 10)) {
      errors.date = 'La fecha ya pasó. Selecciona una fecha futura.';
    } else if (parsedDate.getUTCDay() === 0) {
      errors.date = 'No hay citas disponibles los domingos. Selecciona otro día.';
    }
  }

  if (!availableSlots.has(timeSlot)) {
    errors.timeSlot = 'Selecciona uno de los horarios disponibles.';
  }
  if (quote === undefined) {
    response.status(400).json({ error: 'El resumen de cotización no es válido.' });
    return;
  }

  if (Object.keys(errors).length > 0) {
    response.status(400).json({ errors });
    return;
  }

  let client: PoolClient | undefined;
  let bookingId = '';
  let calendarEventId = '';
  let meetLink = '';
  let createdAt = '';
  let calendarError = false;

  try {
    client = await pool.connect();
    await client.query('BEGIN');
    const result = await client.query(
      `INSERT INTO meet_bookings
        (client_name, brand_name, client_email, client_phone, appointment_date, time_slot, status, email_status)
       VALUES ($1, $2, $3, $4, $5, $6, 'pending_calendar', 'pending')
       RETURNING id, created_at`,
      [clientName, brandName, clientEmail, clientPhone, date, timeSlot],
    );
    bookingId = result.rows[0].id;
    createdAt = result.rows[0].created_at.toISOString();
    calendarEventId = bookingId.replaceAll('-', '');
    await client.query(
      'UPDATE meet_bookings SET calendar_event_id = $1 WHERE id = $2',
      [calendarEventId, bookingId],
    );

    try {
      const meeting = await createCalendarMeeting({
        id: bookingId,
        clientName,
        clientEmail,
        clientPhone,
        brandName,
        date,
        timeSlot,
      }, calendarEventId);
      meetLink = meeting.meetLink;
    } catch (error) {
      calendarError = true;
      console.error(`Google Calendar/Meet error: ${summarizeGoogleError(error)}`);
      await deleteCalendarMeeting(calendarEventId).catch(cleanupError => {
        console.error(`No se pudo limpiar un evento parcial de Google Calendar (${summarizeGoogleError(cleanupError)}).`);
      });
      throw error;
    }

    await client.query(
      `UPDATE meet_bookings
       SET meet_link = $1, status = 'confirmed'
       WHERE id = $2`,
      [meetLink, bookingId],
    );
    await client.query('COMMIT');
  } catch (error) {
    await client?.query('ROLLBACK').catch(() => undefined);
    if (calendarEventId && !calendarError) {
      await deleteCalendarMeeting(calendarEventId).catch(cleanupError => {
        console.error(`No se pudo limpiar el evento de Google Calendar (${summarizeGoogleError(cleanupError)}).`);
      });
    }
    client?.release();

    if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
      response.status(409).json({ error: 'La fecha y el horario seleccionados ya están ocupados. Elige otro turno.' });
      return;
    }
    if (calendarError) {
      console.error('Google Calendar no pudo crear el evento o el enlace Meet.');
      response.status(502).json({ error: 'No pudimos crear la reunión de Google Meet. El turno quedó libre; intenta nuevamente.' });
      return;
    }

    console.error('No se pudo guardar la reserva en PostgreSQL.');
    response.status(503).json({ error: 'No pudimos guardar la reserva. Inténtalo nuevamente.' });
    return;
  }
  client?.release();

  const booking = {
    id: bookingId,
    clientName,
    brandName,
    clientEmail,
    clientPhone,
    date,
    timeSlot,
    durationMinutes: 30,
    meetLink,
    status: 'confirmed' as const,
    createdAt,
  };

  let emailSent = false;
  try {
    await sendBookingEmail(booking, meetLink, quote);
    emailSent = true;
    await pool.query("UPDATE meet_bookings SET email_status = 'sent' WHERE id = $1", [bookingId]);
  } catch (error) {
    if (!emailSent) {
      await pool.query("UPDATE meet_bookings SET email_status = 'failed' WHERE id = $1", [bookingId]).catch(() => undefined);
      console.error(`Gmail API error (${summarizeGoogleError(error)}); cita guardada, correo no enviado.`);
    } else {
      console.error('Se envió el correo, pero no se pudo actualizar su estado en PostgreSQL.');
    }
  }

  response.status(201).json({
    booking,
    emailSent,
    warning: emailSent ? undefined : 'La cita quedó confirmada, pero no pudimos enviar el correo. Nos pondremos en contacto contigo.',
  });
});

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'Endpoint no encontrado' });
});

const distPath = path.resolve(process.cwd(), 'dist');
app.use(express.static(distPath));
app.get('*', (_request, response) => response.sendFile(path.join(distPath, 'index.html')));

const start = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS meet_bookings (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      client_name VARCHAR(150) NOT NULL,
      brand_name VARCHAR(150) NOT NULL,
      client_email VARCHAR(254) NOT NULL,
      client_phone VARCHAR(50) NOT NULL,
      appointment_date DATE NOT NULL,
      time_slot VARCHAR(32) NOT NULL,
      calendar_event_id TEXT,
      meet_link TEXT,
      status VARCHAR(20) NOT NULL DEFAULT 'confirmed'
        CHECK (status IN ('pending_calendar', 'confirmed', 'cancelled')),
      email_status VARCHAR(20) NOT NULL DEFAULT 'not_applicable'
        CHECK (email_status IN ('not_applicable', 'pending', 'sent', 'failed')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (appointment_date, time_slot)
    )
  `);

  await pool.query('ALTER TABLE meet_bookings ADD COLUMN IF NOT EXISTS calendar_event_id TEXT');
  await pool.query('ALTER TABLE meet_bookings ADD COLUMN IF NOT EXISTS meet_link TEXT');
  await pool.query("ALTER TABLE meet_bookings ADD COLUMN IF NOT EXISTS email_status VARCHAR(20) NOT NULL DEFAULT 'not_applicable'");
  await pool.query('ALTER TABLE meet_bookings DROP CONSTRAINT IF EXISTS meet_bookings_status_check');
  await pool.query(`
    ALTER TABLE meet_bookings
    ADD CONSTRAINT meet_bookings_status_check
    CHECK (status IN ('pending_calendar', 'confirmed', 'cancelled'))
  `);
  await pool.query('ALTER TABLE meet_bookings DROP CONSTRAINT IF EXISTS meet_bookings_email_status_check');
  await pool.query(`
    ALTER TABLE meet_bookings
    ADD CONSTRAINT meet_bookings_email_status_check
    CHECK (email_status IN ('not_applicable', 'pending', 'sent', 'failed'))
  `);
  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS meet_bookings_calendar_event_id_key
    ON meet_bookings (calendar_event_id)
    WHERE calendar_event_id IS NOT NULL
  `);

  app.listen(port, '0.0.0.0', () => {
    console.log(`CCF monolith listening on port ${port}`);
  });
};

start().catch(error => {
  console.error('No se pudo iniciar la aplicación', error);
  process.exit(1);
});
