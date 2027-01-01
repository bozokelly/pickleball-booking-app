import { PublicNav } from '@/components/marketing/PublicSite';
import { previewShareOrigin } from '@/lib/publicAppMeta';
import type { Metadata } from 'next';
import { WaitlistForm } from '@/components/waitlist/WaitlistForm';

export const metadata: Metadata = {
  title: 'Join the Book a Dink waitlist',
  description: 'Choose iPhone, Android or both. We’ll email you when Book a Dink is ready to download.',
  alternates: { canonical: (previewShareOrigin() ?? 'https://www.bookadink.com') + '/waitlist' },
  openGraph: {
    title: 'Join the Book a Dink waitlist',
    description: 'Find local pickleball games or organise your next club session.',
    url: (previewShareOrigin() ?? 'https://www.bookadink.com') + '/waitlist',
    images: [{ url: '/images/app/bookadink-app-icon.png', width: 1024, height: 1024 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Join the Book a Dink waitlist',
    description: 'Be first to know when Book a Dink is ready to download.',
    images: ['/images/app/bookadink-app-icon.png'],
  },
};

export default async function WaitlistPage({ searchParams }: { searchParams: Promise<{ device?: string }> }) {
  const { device } = await searchParams;
  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#101214]">
      <PublicNav />
      <section className="mx-auto grid max-w-xl items-start gap-9 px-5 py-8 sm:px-10 lg:max-w-[1120px] lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div className="lg:pt-12">
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-[-.055em] text-balance lg:text-7xl">Join the waitlist.</h1>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-[#44494e]">
            Find local pickleball games, book a spot or manage your club’s sessions and waitlists.
          </p>
          <p className="mt-4 max-w-sm text-lg leading-relaxed">
            Choose your phone and we’ll email you when Book a Dink is ready to download.
          </p>
        </div>
        <WaitlistForm initialDevice={device === 'iphone' || device === 'android' ? device : ''} />
      </section>
    </main>
  );
}
