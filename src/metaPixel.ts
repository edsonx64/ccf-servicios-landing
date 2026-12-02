const META_PIXEL_ID = '1828407354947766';

type PixelCommand = 'init' | 'track' | 'trackCustom' | 'consent';
type PixelCall = [PixelCommand, string, Record<string, string>?];

interface MetaPixelFunction {
  (...args: PixelCall): void;
  callMethod?: (...args: PixelCall) => void;
  queue: PixelCall[];
  push: MetaPixelFunction;
  loaded: boolean;
  version: string;
}

interface MetaPixelWindow extends Window {
  fbq?: MetaPixelFunction;
  _fbq?: MetaPixelFunction;
}

let consentGranted = false;
let pixelInitialized = false;
let pageViewSent = false;
let pixelConsentRevoked = false;

const getPixelWindow = () => window as MetaPixelWindow;

const createPixelQueue = () => {
  const pixelWindow = getPixelWindow();
  if (pixelWindow.fbq) return pixelWindow.fbq;

  const fbq = function (...args: PixelCall) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue.push(args);
    }
  } as MetaPixelFunction;

  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  pixelWindow.fbq = fbq;
  pixelWindow._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  return fbq;
};

export const grantMetaPixelConsent = () => {
  consentGranted = true;
  const fbq = createPixelQueue();

  if (!pixelInitialized) {
    fbq('init', META_PIXEL_ID);
    pixelInitialized = true;
  } else if (pixelConsentRevoked) {
    fbq('consent', 'grant');
    pixelConsentRevoked = false;
  }

  if (!pageViewSent) {
    fbq('track', 'PageView');
    pageViewSent = true;
  }
};

export const revokeMetaPixelConsent = () => {
  consentGranted = false;
  const fbq = getPixelWindow().fbq;
  if (pixelInitialized && fbq) {
    fbq('consent', 'revoke');
    pixelConsentRevoked = true;
  }

  document.cookie = '_fbp=; Max-Age=0; path=/; SameSite=Lax';
  document.cookie = '_fbc=; Max-Age=0; path=/; SameSite=Lax';
};

export const trackMetaPixelEvent = (eventName: string, custom = false) => {
  if (!consentGranted) return;
  const fbq = getPixelWindow().fbq;
  if (!fbq) return;

  fbq(custom ? 'trackCustom' : 'track', eventName);
};
