import { clubArtwork } from '@/lib/media';
import { publicLookup } from '@/lib/publicShare';
import Link from 'next/link';
import type { Metadata } from 'next';
import { cache } from 'react';
import { createPublicServerSupabase } from '@/lib/supabaseServerPublic';
import { previewShareOrigin, requireShareBackend, getAppleItunesMeta, getAppStoreUrl, getGooglePlayUrl, getClubUniversalLink, getSiteOrigin } from '@/lib/publicAppMeta';

type ClubPublicData = {
  id: string;
  name: string;
  description: string | null;
  locationLabel: string | null;
  image_url: string | null;
};

type ClubVenueData = {
  venue_name: string | null;
  street_address: string | null;
  suburb: string | null;
  state: string | null;
  postcode: string | null;
  country: string | null;
};

async function loadClub(rawId: string): Promise<ClubPublicData | null> {
  const id = rawId.toLowerCase();
  requireShareBackend();
  const supabase = createPublicServerSupabase();
  const [{ data: club, error }, { data: venue }] = await Promise.all([
    supabase
      .from('clubs')
      .select('id, name, description, image_url, venue_name, street_address, suburb, state, postcode, country')
      .eq('id', id)
      .eq('is_published', true)
      .is('closed_at', null)
      .is('closure_state', null)
      .maybeSingle(),
    supabase
      .from('club_venues')
      .select('venue_name, street_address, suburb, state, postcode, country')
      .eq('club_id', id)
      .order('is_primary', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle(),
  ]);

  if (error) throw error;
  if (!club) return null;

  const clubRow = club as RowWithLocation;
  return {
    id: String(clubRow.id),
    name: String(clubRow.name || 'Club'),
    description: typeof clubRow.description === 'string' ? clubRow.description : null,
    image_url: typeof clubRow.image_url === 'string' ? clubRow.image_url : null,
    locationLabel: formatLocationLabel((venue as ClubVenueData | null) || clubRow),
  };
}

const fetchClub = cache((id: string) => publicLookup(id, () => loadClub(id)));

const fetchMemberCount = cache(async (rawId: string): Promise<number | null> => {
  const id = rawId.toLowerCase();
  requireShareBackend();
  const supabase = createPublicServerSupabase();
  const { data } = await supabase.rpc('public_club_member_count', { p_club_id: id });
  return typeof data === 'number' ? data : null;
});

type RowWithLocation = ClubVenueData & {
  id?: unknown;
  name?: unknown;
  description?: unknown;
  image_url?: unknown;
};

function formatLocationLabel(row: ClubVenueData | RowWithLocation | null): string | null {
  if (!row) return null;
  const lineOne = [row.venue_name, row.street_address].filter(Boolean).join(', ');
  const lineTwo = [row.suburb, row.state, row.postcode].filter(Boolean).join(' ');
  const label = [lineOne, lineTwo || row.country].filter(Boolean).join(' · ');
  return label || null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const normalizedId = id.toLowerCase();
  const { data: club } = await fetchClub(normalizedId);

  const preview = previewShareOrigin();
  const siteOrigin = preview ?? getSiteOrigin();
  const shareUrl = getClubUniversalLink(normalizedId);
  const title = club?.name ? `${club.name} — Book a Dink` : 'Club — Book a Dink';
  const description = club?.description || `View this club on Book a Dink.`;
  const imageUrl = clubArtwork(club?.image_url) || `${siteOrigin}/images/logo-wide.png`;
  const appleItunesMeta = preview ? undefined : getAppleItunesMeta(shareUrl);

  return {
    title,
    description,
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

export default async function ClubFallbackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const normalizedId = id.toLowerCase();

  const { data: club, retry } = await fetchClub(normalizedId);
  const memberCount = club ? await fetchMemberCount(normalizedId).catch(() => null) : null;

  const preview = previewShareOrigin();
  const appUrl = preview
    ? `bookadink-staging://club/${encodeURIComponent(normalizedId)}`
    : `bookadink://club/${encodeURIComponent(normalizedId)}`;
  const appStoreUrl = getAppStoreUrl();
  const googlePlayUrl = getGooglePlayUrl();

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-semibold text-primary mb-3">Book a Dink</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
            {club?.name || (retry ? 'Temporarily unavailable' : 'Club unavailable')}
          </h1>

          {club ? (
            <>
              <div className="mt-4 space-y-2 text-sm text-text-secondary">
                {club.locationLabel && <p>Location: {club.locationLabel}</p>}
                {typeof memberCount === 'number' && <p>Members: {memberCount}</p>}
                {club.description && <p>{club.description}</p>}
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
                Open the app to see club updates.{' '}
                <Link href="/" className="font-semibold text-primary hover:underline">
                  Explore Book a Dink
                </Link>
              </div>
            </>
          ) : retry ? (
            <div className="mt-6">
              <p role="status">We couldn’t load this club. Please try again.</p>
              <a className="inline-block mt-4 font-semibold text-primary underline" href={`/club/${normalizedId}`}>Try again</a>
            </div>
          ) : (
            <div className="mt-6">
              <p className="text-sm text-text-secondary">This club link may be invalid or no longer available.</p>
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
