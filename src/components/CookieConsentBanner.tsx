import React from 'react';
import { Cookie } from 'lucide-react';

interface CookieConsentBannerProps {
  onAccept: () => void;
  onReject: () => void;
  onOpenPrivacy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  onAccept,
  onReject,
  onOpenPrivacy,
}) => (
  <section
    role="region"
    aria-label="Preferencias de cookies"
    className="fixed inset-x-0 bottom-0 z-[45] border-t border-neutral-700 bg-[#141414] p-4 sm:p-6"
  >
    <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
      <div className="flex gap-3">
        <Cookie className="mt-1 h-5 w-5 shrink-0 text-[#1FBBA3]" aria-hidden="true" />
        <div>
          <h2 id="cookie-consent-title" className="text-sm font-bold text-white">
            Tu privacidad importa
          </h2>
          <p id="cookie-consent-description" className="mt-1 max-w-3xl text-xs leading-relaxed text-neutral-300 sm:text-sm">
            Usamos cookies de marketing de Meta para medir visitas e interacciones. El píxel solo se activa si aceptas.
            Puedes cambiar tu decisión cuando quieras desde el pie de página.{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="font-semibold text-[#1FBBA3] underline underline-offset-2 hover:text-white"
            >
              Leer política de privacidad
            </button>
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={onReject}
          className="min-h-11 border border-neutral-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
        >
          Rechazar
        </button>
        <button
          type="button"
          onClick={onAccept}
          className="min-h-11 bg-[#E0445C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c9354b]"
        >
          Aceptar cookies de marketing
        </button>
      </div>
    </div>
  </section>
);
