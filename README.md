# CCF Servicios Landing

## Desarrollo local sin Docker

Requisitos: Node.js 22+, pnpm y PostgreSQL local activo.

1. Copia `.env.example` como `.env`. Configura `DATABASE_URL` con el usuario y la base PostgreSQL local.
2. En Cloudflare crea un widget Turnstile en modo **Managed** y autoriza los hostnames que uses, incluido `localhost` para desarrollo. Pon la site key en `VITE_TURNSTILE_SITE_KEY` y la secret key en `TURNSTILE_SECRET_KEY`. La site key se incorpora al frontend; la secret key solo se usa en el servidor. Para compilar con Docker, vuelve a ejecutar `docker compose up --build -d` después de cambiar la site key.
3. En Google Cloud Console crea un proyecto de desarrollo, habilita **Google Calendar API** y **Gmail API**, configura la pantalla de consentimiento OAuth y añade `cochabambacollegeoffashion@gmail.com` como usuario de prueba.
4. Crea un cliente OAuth de tipo **Web application** con este URI de redirección autorizado: `http://localhost:4321/oauth2callback`. Copia su Client ID y Client Secret en `.env`; mantén `GOOGLE_ACCOUNT_EMAIL` como `cochabambacollegeoffashion@gmail.com`.
5. Ejecuta `pnpm run google:auth` y abre la URL que aparece en la terminal. Autoriza con la cuenta empresarial. El script verifica la cuenta y escribe el refresh token en `.env` sin imprimirlo.
6. En dos terminales ejecuta `pnpm run dev:server` y `pnpm run dev`. Vite reenvía `/api` al backend Express.

La primera autorización solicita acceso de escritura a eventos de Calendar y permiso para enviar correo con Gmail. La API crea el evento en el calendario de la cuenta empresarial, solicita un Meet único, espera a que Google lo genere y guarda el ID del evento y el enlace Meet en PostgreSQL. Después manda el correo al cliente con copia a la cuenta empresarial.

Si Calendar no puede crear el evento o el Meet, la reserva provisional se revierte y el turno queda libre. Si Gmail falla, la reunión se conserva y la página muestra un aviso.

Google limita a siete días los refresh tokens de aplicaciones OAuth externas que siguen en estado **Testing**. Para pruebas locales puede ser necesario volver a autorizar la cuenta con `pnpm run google:auth`. La verificación de permisos sensibles puede ser necesaria antes de publicar la integración para usuarios externos. Consulta [el comportamiento de tokens en Testing](https://developers.google.com/identity/protocols/oauth2) y [la verificación OAuth para producción](https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification).

## Producción con Docker Compose

Usa un proyecto OAuth de producción y configura el consentimiento, los permisos aprobados y los secretos de producción en `.env` o en el gestor de secretos del VPS. Configura `DATABASE_URL` mediante las variables PostgreSQL de Compose, las claves Turnstile y `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` y `GOOGLE_REFRESH_TOKEN`. No publiques secretos en Git. Los endpoints de formularios aplican un límite de cinco solicitudes por IP cada diez minutos en cada instancia del servidor.

Ejecuta `docker compose up --build -d`. Express sirve la landing y la API; PostgreSQL queda en la red interna y conserva los datos en el volumen `postgres_data`. Para detener los contenedores sin borrar reservas, ejecuta `docker compose down` (no agregues `-v`).

## Compilar y ejecutar el monolito

`pnpm run build`, `pnpm run build:server` y `pnpm start` compilan y ejecutan la app monolítica fuera del modo Vite de desarrollo.
