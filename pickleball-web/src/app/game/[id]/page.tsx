import { clubArtwork } from '@/lib/media';
import { publicLookup, availableSpots, venueTime } from '@/lib/publicShare';
import Link from 'next/link';
import type { Metadata } from 'next';
import { cache } from 'react';
import { createPublicServerSupabase } from '@/lib/supabaseServerPublic';
import { previewShareOrigin, requireShareBackend, getAppleItunesMeta, getAppStoreUrl, getGooglePlayUrl, getGameUniversalLink, getSiteOrigin } from '@/lib/publicAppMeta';

type GamePublicData = {
  id: string;
  title: string;
  date_time: string;
  game_format: string;
  club_name: string;
  image_url: string | null;
  timezone: string | null;
  spots_remaining: number | null;
};

const fetchGame = cache((id: string) => publicLookup<GamePublicData>(id, async () => {
  requireShareBackend();
  const { data, error } = await createPublicServerSupabase()
    .rpc('public_game_summary', { p_game_id: id })
    .maybeSingle<GamePublicData>();
  if (error) throw error;
  if (data && (data.id !== id || !data.title || !data.club_name || !data.game_format)) {
    throw new Error('Invalid public game response');
  }
  return data;
}));

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const normalizedId = id.toLowerCase();
  const { data: game } = await fetchGame(normalizedId);
  const time = game && venueTime(game.date_time, game.timezone);

  const preview = previewShareOrigin();
  const siteOrigin = preview ?? getSiteOrigin();
  const shareUrl = getGameUniversalLink(normalizedId);
  const title = game ? `${game.title} at ${game.club_name} — Book a Dink` : 'Game — Book a Dink';
  const description = game
    ? `${game.game_format.replace(/_/g, ' ')} game${time ? ' on ' + time : ''} at ${game.club_name}.`
    : 'View this game on Book a Dink.';
  const imageUrl = clubArtwork(game?.image_url) || `${siteOrigin}/images/logo-wide.png`;
  const appleItunesMeta = preview ? undefined : getAppleItunesMeta(shareUrl);

  return {
    title,
    description,
    alternates: { canonical: shareUrl },
    openGraph: {
      title,
      description,
      url: shareUrl,
      type: 'website',
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    ...(appleItunesMeta ? { other: { 'apple-itunes-app': appleItunesMeta } } : {}),
  };
}

export default async function GameFallbackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const normalizedId = id.toLowerCase();

  const { data: game, retry } = await fetchGame(normalizedId);
  const spotsRemaining = availableSpots(game?.spots_remaining);

  const preview = previewShareOrigin();
  const appUrl = preview
    ? `bookadink-staging://game/${encodeURIComponent(normalizedId)}`
    : `bookadink://game/${encodeURIComponent(normalizedId)}`;
  const appStoreUrl = getAppStoreUrl();
  const googlePlayUrl = getGooglePlayUrl();

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-semibold text-primary mb-3">Book a Dink</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
            {game?.title || (retry ? 'Temporarily unavailable' : 'Game unavailable')}
          </h1>

          {game ? (
            <>
              <div className="mt-4 space-y-2 text-sm text-text-secondary">
                <p>Date: {venueTime(game.date_time, game.timezone) ?? 'Venue time unavailable'}</p>
                <p>Format: {game.game_format.replace(/_/g, ' ')}</p>
                <p>Club: {game.club_name}</p>
                {typeof spotsRemaining === 'number' && <p>Spots remaining: {spotsRemaining}{spotsRemaining === 0 && ' · Fully booked'}</p>}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={appUrl}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-colors"
                >
                  Open in App
                </a>
                {preview ? <Link href="/waitlist" className="underline">Join the launch waitlist</Link> : (
                  <>
                    <a
                      href={appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-primary/20 text-primary font-semibold hover:bg-primary/5 transition-colors"
                    >
                      {appStoreUrl.startsWith('/') ? 'iPhone waitlist' : 'Download for iPhone'}
                    </a>
                    <a
                      href={googlePlayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-primary/20 text-primary font-semibold hover:bg-primary/5 transition-colors"
                    >
                      {googlePlayUrl.startsWith('/') ? 'Android waitlist' : 'Download for Android'}
                    </a>
                  </>
                )}
              </div>

              <div className="mt-4 text-sm text-text-secondary">
                Book your spot in the app.{' '}
                <Link href="/" className="font-semibold text-primary hover:underline">
                  Explore Book a Dink
                </Link>
              </div>
            </>
          ) : retry ? (
            <div className="mt-6">
              <p role="status">We couldn’t load this game. Please try again.</p>
              <a className="inline-block mt-4 font-semibold text-primary underline" href={`/game/${normalizedId}`}>Try again</a>
            </div>
          ) : (
            <div className="mt-6">
              <p className="text-sm text-text-secondary">This game link may be invalid or no longer available.</p>
              <Link href="/" className="inline-block mt-4 text-sm text-primary hover:underline">
                Explore Book a Dink
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
