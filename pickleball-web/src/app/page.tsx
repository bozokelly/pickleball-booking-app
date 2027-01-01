import { playerBenefits } from '@/components/marketing/playerBenefits';
import { CourtBackdrop, PhoneMockup, PublicNav } from '@/components/marketing/PublicSite';
import Image from 'next/image';
import Link from 'next/link';
import { ProductFilm } from '@/components/ProductFilm';
import { getAppStoreUrl, getGooglePlayUrl, previewShareOrigin } from '@/lib/publicAppMeta';

export const metadata = { alternates: { canonical: previewShareOrigin() ?? 'https://www.bookadink.com' } };

const plans = [
  {
    name: 'Free', price: 'A$0', limits: '3 active sessions · 20 members',
    detail: 'Take bookings, manage waitlists and chat with members. Record payments manually.',
  },
  {
    name: 'Starter', price: 'A$29', limits: '10 active sessions · 100 members',
    detail: 'Everything in Free, plus card payments in the app once you’ve set up payouts. Manage club credits and prompt players to pay when they move off the waitlist.',
  },
  {
    name: 'Pro', price: 'A$59', limits: 'Unlimited sessions and members',
    detail: 'Everything in Starter, plus recurring sessions, scheduled publishing and reports on attendance, demand and revenue.',
  },
];

const guide = [
  ['Set up a game', 'Choose a venue, start time and player limit. Open bookings to everyone or give club members first pick.'],
  ['Fill the courts', 'Share the game link or QR code. Check who’s booked, who’s waiting and who’s paid before the first serve.'],
  ['Run the session', 'Mark players as they arrive. Use Generate Play to organise courts and enter scores as each round finishes.'],
  ['Plan the next one', 'On Pro, compare fill rates and waitlists across sessions. See which time slots could use another court.'],
];

const wrap = 'mx-auto w-full max-w-[1216px] px-5 sm:px-10 lg:px-14';
const heading = 'text-[clamp(2.1rem,4.5vw,4rem)] leading-[1.03] font-semibold tracking-[-0.055em] text-balance';
const underline = 'underline underline-offset-4 decoration-current/40 hover:decoration-current';
const button = 'inline-flex items-center justify-center rounded-full bg-[#101214] text-white px-5 min-h-13 font-semibold hover:bg-[#303438]';

function Screen({ name, alt }: { name: string; alt: string }) {
  return (
    <Image src={'/images/app/' + name + '.png'} alt={alt} width={1179} height={2556}
      sizes="(min-width: 768px) 300px, 64vw"
      className="relative h-auto w-[min(64vw,17rem)] rounded-[14%/6.5%] border-[5px] border-[#101214] shadow-[0_22px_48px_-16px_rgba(0,0,0,.27)]" />
  );
}

export default function MarketingHomePage() {
  const apple = getAppStoreUrl();
  const android = getGooglePlayUrl();
  const waiting = apple.startsWith('/') && android.startsWith('/');
  return (
    <main className="bg-[#FBF6EC] text-[#101214] [&_section]:scroll-mt-6 md:[&_section]:scroll-mt-24">
      <PublicNav />

      <section className={wrap + ' grid items-center gap-12 pt-12 pb-16 md:grid-cols-[1.15fr_1fr] md:gap-6 md:py-20'}>
        <div>
          <h1 className="text-[clamp(3rem,9.9vw,5.75rem)] leading-[.98] font-semibold tracking-[-.065em] md:text-[clamp(3rem,7.35vw,5.75rem)]">
            Pickleball,<br />organised.
          </h1>
          <p className="mt-6 max-w-[24rem] text-lg leading-relaxed text-[#44494e] lg:text-xl">
            Book a game, keep up with your club or run a session of your own. All in the Book a Dink app.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4 text-sm sm:gap-x-6 sm:text-base">
            <Link className={button} href={waiting ? '/waitlist' : '#download'}>{waiting ? 'Join the waitlist' : 'Get the app'}</Link>
            <a className={underline + ' font-medium'} href="#features">How it works</a>
          </div>
        </div>
        <Image id="showcase" src="/images/app/home-hero.png"
          alt="Book a Dink — Find and book pickleball games. The app shows your next game and pinned clubs."
          width={1024} height={1536} priority
          sizes="(min-width: 1024px) 416px, (min-width: 768px) 42vw, (min-width: 456px) 416px, calc(100vw - 40px)"
          className="h-auto w-full max-w-[26rem] justify-self-center rounded-3xl" />
      </section>

      <section id="players" aria-labelledby="players-card" className="bg-white">
        <div className={wrap + ' grid items-center gap-10 py-12 md:grid-cols-[1fr_1.2fr] md:gap-12 lg:gap-20 lg:py-20'}>
          <div className="md:order-last">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#52682B]">For players</p>
            <h2 id="players-card" className={heading}>Find your next game.</h2>
            <ul className="mt-8 grid gap-6">
              {playerBenefits.map(({ icon: Icon, heading: title, copy }) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#C8FF2E]">
                    <Icon aria-hidden size={21} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-1 leading-6 text-[#44494e]">{copy}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a href="/features#cancellations" className={underline + ' mt-6 inline-flex min-h-11 items-center font-medium'}>
              How cancellations and waitlists work
            </a>
          </div>
          <CourtBackdrop>
            <PhoneMockup image="/images/app/games-map.webp" alt="Explore Nearby showing game pins around Baldivis and available spots at Mike Barnett Sports Complex" className="w-[min(62vw,16rem)]" />
          </CourtBackdrop>
        </div>
      </section>

      <section id="clubs" className={wrap + ' grid items-center gap-10 py-12 md:grid-cols-[1.2fr_1fr] md:gap-12 lg:gap-20 lg:py-20'}>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#52682B]">For clubs</p>
          <h2 className={heading}>Less admin. More pickleball.</h2>
          <div className="mt-6 max-w-lg space-y-5 text-lg leading-relaxed text-[#44494e]">
            <p><strong className="font-semibold text-[#101214]">Put your club on the map.</strong> Locals and visiting players can find your club in Explore Map, see where you play and browse your upcoming games.</p>
            <p>Run a weekly social or a one-off game. Set booking rules, approve members and share the work with other club admins.</p>
            <p>When someone cancels, the waitlist moves on automatically. Check attendance, payments and credits without chasing replies in a group chat.</p>
            <p>Let everyone know about a wet weather cancellation or share a photo from the weekend in your club feed.</p>
            <a href="#pricing" className={underline + ' inline-block font-semibold text-[#101214]'}>Compare club plans</a>
          </div>
        </div>
        <CourtBackdrop club>
          <PhoneMockup image="/images/app/club-map.webp" alt="South Metro Pickleball on the Warnbro map with directions and a link to view the club" className="w-[min(62vw,16rem)]" />
        </CourtBackdrop>
      </section>

      <section id="features" className="bg-[#101214] text-white">
        <div id="how-it-works" className={wrap + ' scroll-mt-24 grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-28'}>
          <div>
            <h2 className={heading}>Your club, at a glance.</h2>
            <ol className="mt-9 space-y-6">
              {guide.map(([title, copy], index) => (
                <li className="flex gap-5" key={title}>
                  <span aria-hidden="true" className="pt-1 text-sm font-medium text-[#C8FF2E]">0{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                    <p className="mt-1 max-w-lg leading-7 text-[#ced0d1]">{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mx-auto flex max-w-[34rem] items-start justify-center">
            <div className="w-[54%] [&_img]:w-full"><Screen name="manage-club" alt="Club menu with Add Game, members and club settings" /></div>
            <div className="mt-[16%] -ml-[8%] w-[54%] [&_img]:w-full"><Screen name="club-analytics" alt="Pro club report comparing fill rates, cancellations and waitlists" /></div>
          </div>
        </div>
        <ProductFilm />
      </section>

      <section id="pricing" className={wrap + ' py-16 lg:py-28'}>
        <h2 className={heading}>Club plans at launch</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#44494e]">
          Every plan includes a club profile, member and venue management, bookings, automatic waitlists, chat, reminders and announcements.
        </p>
        <div className="mt-12 grid gap-9 md:grid-cols-3">
          {plans.map(plan => (
            <article key={plan.name} className="border-t border-black/25 pt-6">
              <h3 className="text-2xl font-semibold tracking-tight">{plan.name}</h3>
              <p className="mt-4"><span className="text-4xl font-semibold tracking-tight">{plan.price}</span> /month</p>
              <p className="mt-6 font-semibold">{plan.limits}</p>
              <p className="mt-2 leading-7 text-[#44494e]">{plan.detail}</p>
            </article>
          ))}
        </div>
        <div id="contact" className="scroll-mt-24 mt-12 border-t border-black/15 pt-6 leading-8">
          Moving an existing club? <a href="mailto:support@bookadink.com?subject=I%20run%20a%20pickleball%20club" className={underline}>Ask us about getting started</a> or{' '}
          <a href="mailto:support@bookadink.com?subject=Book%20a%20Dink%20sales%20enquiry" className={underline}>contact sales</a>.
        </div>
      </section>

      <section id="download" className="bg-[#C8FF2E] px-5 py-16 text-center lg:py-24">
        <h2 className={heading}>{waiting ? 'Ready to play?' : 'Get Book a Dink'}</h2>
        {waiting && <p className="mt-4 text-lg">We’ll email you when Book a Dink is available for your phone.</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={apple} className={button}>{apple.startsWith('/') ? 'Join the iPhone waitlist' : 'Download for iPhone'}</a>
          <a href={android} className={button}>{android.startsWith('/') ? 'Join the Android waitlist' : 'Download for Android'}</a>
        </div>
      </section>

      <footer className={wrap + ' pt-12 pb-6 text-sm leading-7 [&_a:hover]:underline'}>
        <div className="flex flex-wrap justify-between gap-6">
          <p className="font-semibold">© {new Date().getFullYear()} Book a Dink</p>
          <nav aria-label="Product" className="grid">
            <a href="#players">For players</a><a href="#clubs">For clubs</a>
            <Link href="/features">Features</Link><a href="#features">How it works</a><Link href="/#pricing">Pricing</Link><Link href="/waitlist">Waitlist</Link>
          </nav>
          <div className="grid content-start">
            <a href="mailto:support@bookadink.com">support@bookadink.com</a>
            <a href="mailto:support@bookadink.com?subject=Club%20administration">Club administration</a>
          </div>
          <nav aria-label="Policies" className="grid content-start">
            <Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link>
            <Link href="/account-deletion">Account deletion</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
