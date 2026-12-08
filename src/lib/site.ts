const FALLBACK_PRODUCTION_URL = 'https://rizaldev.vercel.app';

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit && explicit.trim().length > 0) {
    return normalizeUrl(explicit);
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd && vercelProd.trim().length > 0) {
    return normalizeUrl(vercelProd);
  }

  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl && vercelUrl.trim().length > 0) {
    return normalizeUrl(vercelUrl);
  }

  return FALLBACK_PRODUCTION_URL;
}

export const SITE_URL = getSiteUrl();
export const SITE_NAME = 'Arizal Winangun';
