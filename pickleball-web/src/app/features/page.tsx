import type { Metadata } from 'next';
import {
  ArrowDown, ArrowDownRight, BellRing, CheckCircle2, Clock3, CreditCard,
  LayoutDashboard, MessageCircle, Shuffle, Trophy, XCircle, type LucideIcon,
} from 'lucide-react';
import { PhoneMockup, PublicNav, SiteFooter } from '@/components/marketing/PublicSite';

const title = 'Pickleball features for players and club organisers | Book a Dink';
const description = 'Explore pay-to-play bookings, waitlist alerts, cancellation credits, DUPR Fusion draws and match results for your pickleball club.';
const images = ['/images/app/bookadink-app-icon.png'];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://www.bookadink.com/features' },
  openGraph: { title, description, url: 'https://www.bookadink.com/features', siteName: 'Book a Dink', type: 'website', images },
  twitter: { card: 'summary', title, description, images },
};

type Feature = { icon: LucideIcon; heading: string; copy: string };

const players: Feature[] = [
  {
    icon: BellRing, heading: 'Know when a spot opens',
    copy: 'Join a full game’s waitlist. With push alerts on, we’ll send a notification as soon as a spot opens. Spots are first come, first served.',
  },
  {
    icon: CreditCard, heading: 'Book and pay upfront',
    copy: 'Book and pay in the app. If plans change, cancel your booking and get automatic club credit when eligible.',
  },
  {
    icon: Trophy, heading: 'Track your progress',
    copy: 'Log your DUPR rating on your profile, follow your rating history and see the achievements you’ve earned.',
  },
  {
    icon: MessageCircle, heading: 'Stay in the loop',
    copy: 'Read club updates, ask questions and join the conversation in Club Chat.',
  },
];

const organisers: Feature[] = [
  {
    icon: LayoutDashboard, heading: 'Run your club in one place',
    copy: 'Manage members, venues, bookings and payments. On supported plans, create weekly games in bulk and schedule publication.',
  },
  {
    icon: CreditCard, heading: 'Protect prepaid court hire',
    copy: 'Collect payment upfront to help cover court costs if players cancel. Set a deadline and automate waitlist alerts and eligible club credits.',
  },
  {
    icon: Shuffle, heading: 'Generate Play with DUPR Fusion',
    copy: 'DUPR Fusion uses player ratings and round results to balance teams, vary partners and share rest breaks fairly. You can also run Random Play, Round Robin, King of the Court or DUPR King of the Court, or list a casual Open Play session.',
  },
  {
    icon: Trophy, heading: 'Record match results',
    copy: 'Enter scores and export eligible results as a DUPR-compatible CSV for manual upload.',
  },
];

function Audience({ club = false }: { club?: boolean }) {
  return (
    <section id={club ? 'organisers' : 'players'} className="grid scroll-mt-24 items-center gap-8 md:grid-cols-2 lg:grid-cols-2 lg:gap-20">
      <div className={club ? '' : 'md:order-last'}>
        <h2 className="text-4xl font-semibold tracking-tight lg:text-5xl">{club ? 'For Club Organisers' : 'For Players'}</h2>
        <ul className="mt-8 grid gap-6">
          {(club ? organisers : players).map(({ icon: Icon, heading, copy }) => (
            <li key={heading} className="flex gap-4">
              <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${club ? 'bg-[#FFDACB]' : 'bg-[#C8FF2E]'}`}>
                <Icon aria-hidden size={21} />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{heading}</h3>
                <p className="mt-1 leading-6 text-[#505965]">{copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className={`relative isolate grid place-items-center overflow-hidden rounded-[2rem] py-8 ${club ? 'bg-[#FFB092]' : 'bg-[#CBF668]'}`}>
        <div aria-hidden className="absolute -z-10 h-[76%] w-[150%] -rotate-12 border-4 border-white/65">
          <div className="mx-auto h-full w-[32%] border-x-4 border-white/65" />
          <div className="absolute inset-x-0 top-1/2 border-t-4 border-white/65" />
        </div>
        <PhoneMockup
          image={club ? '/images/app/manage-club.png' : '/images/app/booking-confirmed.png'}
          alt={club ? 'Club menu with game, member and settings controls' : 'Player booking confirmation'}
          className="w-[180px] sm:w-[230px] lg:w-[258px]"
          priority={!club}
        />
      </div>
    </section>
  );
}

function CancellationFlow() {
  return (
    <section id="cancellations" className="scroll-mt-24 rounded-[2rem] bg-[#101214] px-5 py-10 text-white sm:p-12 lg:p-16">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">What happens if you cancel?</h2>
      <p className="mt-4 max-w-2xl leading-7 text-white/80">
        For online bookings with automatic credits, your club sets the cancellation deadline. Clubs that manage cancellations themselves decide whether to issue credit.
      </p>
      <div className="mt-9 grid gap-4 md:grid-cols-[1fr_2fr]">
        <div className="rounded-3xl bg-[#C8FF2E] p-6 text-[#101214]">
          <Clock3 aria-hidden />
          <h3 className="mt-5 text-xl font-semibold">Before the deadline</h3>
          <p className="mt-2 leading-6">You automatically receive any eligible credit to use at the same club.</p>
        </div>
        <div className="rounded-3xl bg-white/10 p-6">
          <BellRing aria-hidden className="text-[#C8FF2E]" />
          <h3 className="mt-5 text-xl font-semibold">Late cancellation</h3>
          <p className="mt-2 text-white/80">When the spot opens, Book a Dink sends a push alert to all eligible waitlisted players at once. The first to confirm gets the spot.</p>
          <div className="mt-5 grid gap-4 border-t border-white/20 pt-5 sm:grid-cols-2">
            <div>
              <h4 className="flex items-center gap-2 font-semibold"><CheckCircle2 aria-hidden size={20} className="shrink-0 text-[#C8FF2E]" />Spot filled and paid</h4>
              <p className="mt-2 text-white/80">Once another player pays for your spot, you receive any eligible club credit.</p>
            </div>
            <div>
              <h4 className="flex items-center gap-2 font-semibold"><XCircle aria-hidden size={20} className="shrink-0 text-[#FFB092]" />Spot stays open</h4>
              <p className="mt-2 text-white/80">You forfeit the booking cost and receive no credit.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function FeaturesPage() {
  return (
    <div className="bg-[#FBF6EC] text-[#101214]">
      <PublicNav features />
      <main className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="py-14 text-center sm:py-20">
          <h1 className="text-balance text-[clamp(2.25rem,12vw,3rem)] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[clamp(4rem,6.5vw,5.4rem)]">
            Less admin. More pickleball.
          </h1>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
            <a href="#players" className="inline-flex items-center gap-2 rounded-2xl bg-[#101214] px-5 py-4 text-white hover:bg-black">For Players <ArrowDown aria-hidden size={16} /></a>
            <a href="#organisers" className="inline-flex items-center gap-2 rounded-2xl bg-[#C8FF2E] px-5 py-4 hover:bg-[#B5EC1D]">For Club Organisers <ArrowDown aria-hidden size={16} /></a>
          </div>
          <a href="#cancellations" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#505965] hover:underline">
            How cancellations and waitlists work <ArrowDownRight aria-hidden size={16} />
          </a>
        </div>
        <div className="grid gap-16 lg:gap-24">
          <Audience />
          <CancellationFlow />
          <Audience club />
        </div>
        <p className="py-12 text-center text-sm text-[#505965]">Book a Dink is an independent platform and is not affiliated with or endorsed by DUPR.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
