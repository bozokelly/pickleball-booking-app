export function externalLink(raw: string): string | null {
  if (!/^https?:\/\//i.test(raw) || /[\s\\]/.test(raw)) return null;
  try {
    const url = new URL(raw);
    return url.hostname && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export function clubArtwork(raw?: string | null, origin = process.env.NEXT_PUBLIC_SUPABASE_URL) {
  if (!origin || !raw || !externalLink(raw)) return null;
  const url = new URL(raw);
  return url.origin === new URL(origin).origin &&
    url.pathname.startsWith('/storage/v1/object/public/club-images/') ? url.href : null;
}
