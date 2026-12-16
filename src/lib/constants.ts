const normalizeUrl = (url: string): string => url.replace(/\/+$/, '');

const API_BASE_URL = normalizeUrl(
  process.env.NEXT_PUBLIC_API_URL ?? 'https://api.usepayton.com'
);

const WS_BASE_URL = normalizeUrl(
  process.env.NEXT_PUBLIC_WS_URL ?? API_BASE_URL
);

export const BRAND = {
  name: 'Payton',
  legalName: 'P-TON Technologies Limited',
  domain: 'https://usepayton.com',
  tagline: 'Instant Crypto-to-Naira Settlement',
  description:
    'Convert BTC, USDT, USDC, ETH, and SOL to Naira with transparent rates and direct Nigerian bank payouts.',
  country: 'Nigeria',
  supportedAssets: ['BTC', 'USDT', 'USDC', 'ETH', 'SOL'] as const,
  fiatCurrency: 'NGN',
} as const;

export type SupportedAsset = (typeof BRAND.supportedAssets)[number];

const SUPPORT_EMAIL = 'hello@usepayton.com';
const PHONE_LOCAL = '09049619987';
const PHONE_DIGITS = '2349049619987';

export const CONTACT = {
  supportEmail: SUPPORT_EMAIL,
  phoneDisplay: PHONE_LOCAL,
  phoneE164: `+${PHONE_DIGITS}`,
  phoneDigits: PHONE_DIGITS,
  mailtoUrl: `mailto:${SUPPORT_EMAIL}`,
  telUrl: `tel:+${PHONE_DIGITS}`,
} as const;

export function buildWhatsAppUrl(
  message = 'Hello Payton, I would like to check your current crypto-to-NGN rate.'
): string {
  const params = new URLSearchParams({
    phone: CONTACT.phoneDigits,
    text: message,
  });
  return `https://api.whatsapp.com/send?${params.toString()}`;
}

export const WHATSAPP_URLS = {
  support: buildWhatsAppUrl(
    'Hello Payton Support, I need help with my account or a recent transaction.'
  ),
  trading: buildWhatsAppUrl(
    'Hello Payton, I would like to check your current crypto-to-NGN rate.'
  ),
  partnerships: buildWhatsAppUrl(
    'Hello Payton Team, I would like to discuss a business partnership or integration.'
  ),
} as const;

export const STORE_URLS = {
  ios:
    process.env.NEXT_PUBLIC_IOS_STORE_URL ??
    'https://apps.apple.com/ng/app/payton/id0000000000',
  android:
    process.env.NEXT_PUBLIC_ANDROID_STORE_URL ??
    'https://play.google.com/store/apps/details?id=com.usepayton.app',
} as const;

export const API_ENDPOINTS = {
  baseUrl: API_BASE_URL,
  wsUrl: WS_BASE_URL,
  health: `${API_BASE_URL}/health`,
  contact: `${API_BASE_URL}/contact`,
  marketRates: `${API_BASE_URL}/markets/rates`,
} as const;

export const SOCIAL_LINKS = {
  x: 'https://x.com/UsePayton',
  instagram: 'https://www.instagram.com/usepayton',
  linkedin: 'https://www.linkedin.com/company/paytontechnolohiesltd/',
  tiktok: 'https://www.tiktok.com/@usepayton',
} as const;

export const ROUTES = {
  home: '/',
  about: '/about',
  contact: '/contact',
  download: '/download',
  terms: '/terms-and-conditions',
  privacy: '/privacy-policy',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];