import type { Metadata } from 'next';
import Link from 'next/link';
import { PublicNav, SiteFooter, mailto } from '@/components/marketing/PublicSite';

export const metadata: Metadata = {
  title: 'Support | Book a Dink',
  description: 'Get help with your Book a Dink account, bookings and payments.',
  alternates: { canonical: 'https://www.bookadink.com/support' },
};

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#101214]">
      <PublicNav />
      <main className="mx-auto max-w-3xl space-y-10 px-5 py-14 sm:px-8 sm:py-24">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">How can we help?</h1>
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Games and bookings</h2>
          <p className="text-lg leading-relaxed">For session times, cancellations or club credits, contact the organiser of your game.</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Account and payment support</h2>
          <p className="text-lg leading-relaxed">If you can’t sign in or a payment looks wrong, email us. Include your device type, what happened and, for a booking, the club and game date.</p>
          <p>Keep passwords, verification codes and card details out of your message.</p>
          <a href={mailto('Book a Dink support')} className="inline-flex min-h-12 max-w-full items-center rounded-full bg-[#CCFF38] px-5 py-3 font-semibold text-black">
            <span className="break-all">support@bookadink.com</span>
          </a>
        </section>
        <Link className="inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/account-deletion">How to delete your account</Link>
      </main>
      <SiteFooter />
    </div>
  );
}
