const DEFAULT_SITE_ORIGIN = 'https://www.bookadink.com';

function normalizeOrigin(origin: string): string {
  return origin.endsWith('/') ? origin.slice(0, -1) : origin;
}

export function getSiteOrigin(): string {
  return normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_ORIGIN);
}

// Trust deployment configuration only. Never derive a link from a request Host header.
export function previewShareOrigin(): string | null {
  if (process.env.VERCEL_ENV !== 'preview') return null;
  const host = process.env.VERCEL_URL;
  if (!host || !/^[-a-z0-9]+\.vercel\.app$/.test(host)) throw new Error('Missing Preview host');
  return `https://${host}`;
}

export function requireShareBackend() {
  const staging = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '') ===
    'https://komwltpztncxkfihxlfk.supabase.co';
  if (Boolean(previewShareOrigin()) !== staging) throw new Error('Share environment mismatch');
}

export function getClubUniversalLink(clubId: string): string {
  return `${previewShareOrigin() ?? DEFAULT_SITE_ORIGIN}/c/${clubId}`;
}

export function getGameUniversalLink(gameId: string): string {
  return `${previewShareOrigin() ?? DEFAULT_SITE_ORIGIN}/games/${gameId}`;
}

export function getAppStoreId(): string | null {
  const raw = process.env.NEXT_PUBLIC_APPLE_APP_STORE_ID || process.env.APPLE_APP_STORE_ID;
  const id = raw?.trim();
  return id ? id : null;
}

export function getAppStoreUrl(): string {
  const id = getAppStoreId();
  return !previewShareOrigin() && process.env.APPLE_STORE_VERIFIED === 'true' && id && /^\d+$/.test(id)
    ? 'https://apps.apple.com/app/id' + id : '/waitlist?device=iphone';
}

export function getGooglePlayUrl(): string {
  return !previewShareOrigin() && process.env.GOOGLE_PLAY_VERIFIED === 'true'
    ? 'https://play.google.com/store/apps/details?id=com.bookadink.app' : '/waitlist?device=android';
}

export function getAppleItunesMeta(appArgumentUrl: string): string | undefined {
  const appStoreId = getAppStoreId();
  if (!appStoreId || getAppStoreUrl().startsWith('/')) return undefined;
  return `app-id=${appStoreId}, app-argument=${appArgumentUrl}`;
}
