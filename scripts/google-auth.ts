import 'dotenv/config';
import { google } from 'googleapis';
import { randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const clientId = process.env.GOOGLE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
const expectedEmail = process.env.GOOGLE_ACCOUNT_EMAIL || 'cochabambacollegeoffashion@gmail.com';
const redirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI || 'http://localhost:4321/oauth2callback';
const redirect = new URL(redirectUri);

if (!clientId || !clientSecret) {
  throw new Error('Configura GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET en .env antes de continuar.');
}
if (redirect.protocol !== 'http:' || !['localhost', '127.0.0.1'].includes(redirect.hostname)) {
  throw new Error('La autorización inicial solo se permite mediante una redirección local HTTP.');
}

const oauth = new google.auth.OAuth2(clientId, clientSecret, redirectUri);
const state = randomBytes(32).toString('hex');
const authorizationUrl = oauth.generateAuthUrl({
  access_type: 'offline',
  prompt: 'consent',
  include_granted_scopes: true,
  scope: [
    'openid',
    'https://www.googleapis.com/auth/userinfo.email',
    'https://www.googleapis.com/auth/calendar.events',
    'https://www.googleapis.com/auth/gmail.send',
  ],
  state,
});

const server = createServer(async (request, response) => {
  const url = new URL(request.url || '/', redirect);
  if (url.pathname !== redirect.pathname) {
    response.writeHead(404).end('Not found');
    return;
  }

  if (url.searchParams.get('state') !== state) {
    response.writeHead(400).end('OAuth state validation failed. You may close this page.');
    server.close();
    return;
  }

  const code = url.searchParams.get('code');
  if (!code) {
    response.writeHead(400).end('Google authorization was not completed. You may close this page.');
    server.close();
    return;
  }

  try {
    const { tokens } = await oauth.getToken(code);
    oauth.setCredentials(tokens);
    const userInfo = await google.oauth2({ version: 'v2', auth: oauth }).userinfo.get();
    const authorizedEmail = userInfo.data.email?.toLowerCase();
    if (authorizedEmail !== expectedEmail.toLowerCase()) {
      throw new Error(`Autorizaste ${userInfo.data.email || 'una cuenta desconocida'}; se esperaba ${expectedEmail}.`);
    }
    if (!tokens.refresh_token) {
      throw new Error('Google no entregó un refresh token. Revoca el permiso anterior de la app y vuelve a ejecutar pnpm run google:auth.');
    }

    const envPath = path.resolve('.env');
    const existingEnv = await readFile(envPath, 'utf8').catch(() => '');
    const tokenLine = `GOOGLE_REFRESH_TOKEN="${tokens.refresh_token}"`;
    const tokenPattern = /^GOOGLE_REFRESH_TOKEN=.*$/m;
    const updatedEnv = tokenPattern.test(existingEnv)
      ? existingEnv.replace(tokenPattern, tokenLine)
      : `${existingEnv}${existingEnv && !existingEnv.endsWith('\n') ? '\n' : ''}${tokenLine}\n`;
    await writeFile(envPath, updatedEnv, { encoding: 'utf8', mode: 0o600 });

    response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(`Google quedó conectado como ${expectedEmail}. Puedes cerrar esta ventana.`);
    console.log(`OAuth completado para ${expectedEmail}; el refresh token se guardó en .env.`);
  } catch (error) {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(error instanceof Error ? error.message : 'No se pudo completar la autorización.');
    console.error(error instanceof Error ? error.message : 'Error durante OAuth.');
  } finally {
    server.close();
  }
});

server.listen(Number(redirect.port || 80), redirect.hostname, () => {
  console.log('Abre esta URL e inicia sesión con la cuenta empresarial:');
  console.log(authorizationUrl);
  console.log(`Esperando el retorno local en ${redirectUri}`);
});
