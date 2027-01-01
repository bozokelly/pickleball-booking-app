import { getAppStoreUrl, getGooglePlayUrl } from '@/lib/publicAppMeta';
import Image from 'next/image';
import Link from 'next/link';

const contactEmail = 'support@bookadink.com';
export const mailto = (subject: string) => `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;

const navigation = [
  ['Features', '/features'],
  ['For players', '/#players'],
  ['For clubs', '/#clubs'],
  ['Pricing', '/#pricing'],
  ['Contact', '/#contact'],
] as const;

export function PublicNav({ features = false }: { features?: boolean }) {
  const waiting = getAppStoreUrl().startsWith('/') && getGooglePlayUrl().startsWith('/');
  return (
    <header className="z-50 border-b border-[#101214]/10 bg-[#FBF6EC]/95 backdrop-blur-xl md:sticky md:top-0">
      <nav aria-label="Main" className="mx-auto flex min-h-20 w-full max-w-[1216px] flex-wrap items-center justify-between gap-x-3 px-4 pt-3 text-sm font-medium sm:px-10 md:px-5 md:py-2 lg:px-14">
        <Link href="/" aria-label="Book a Dink home" className="flex min-h-11 items-center gap-2 text-lg font-semibold tracking-tight">
          <Image src="/images/app/bookadink-app-icon-192.png" alt="" width={38} height={38} className="rounded-[10px]" />
          <span className="hidden min-[360px]:inline">Book a Dink</span>
        </Link>
        <div className="order-last flex w-full flex-wrap items-center justify-between gap-x-2 text-xs min-[390px]:text-sm md:order-none md:ml-auto md:w-auto md:justify-end md:gap-x-4 lg:gap-x-9">
          {navigation.map(([label, href]) => (
            <a key={href} href={href}
              aria-current={features && href === '/features' ? 'page' : undefined}
              className="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline aria-[current]:underline aria-[current]:decoration-2">
              {label}
            </a>
          ))}
        </div>
        <Link href={waiting ? '/waitlist' : '/#download'}
          className="inline-flex min-h-11 items-center rounded-full bg-[#C8FF2E] px-4 font-semibold text-[#101214] hover:underline md:ml-1 lg:ml-6">
          {waiting ? 'Join waitlist' : 'Get the app'}
        </Link>
      </nav>
    </header>
  );
}

export function CourtBackdrop({ club = false, children }: { club?: boolean; children: React.ReactNode }) {
  return (
    <div className={`relative isolate grid place-items-center overflow-hidden rounded-[2rem] py-8 ${club ? 'bg-[#FFB092]' : 'bg-[#CBF668]'}`}>
      <div aria-hidden className="absolute -z-10 h-[76%] w-[150%] -rotate-12 border-4 border-white/65">
        <div className="mx-auto h-full w-[32%] border-x-4 border-white/65" />
        <div className="absolute inset-x-0 top-1/2 border-t-4 border-white/65" />
      </div>
      {children}
    </div>
  );
}

export { PhoneMockup } from './PhoneMockup';

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#101214]/10 bg-[#FBF6EC]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.1fr_0.9fr_0.9fr_0.9fr]">
        <div>
          <Link href="/" aria-label="Book a Dink home" className="flex items-center gap-3">
            <Image src="/images/app/bookadink-app-icon.png" alt="" width={44} height={44} className="rounded-xl" />
            <div>
              <p className="font-semibold">Book a Dink</p>
              <p className="text-sm text-[#58616D]">Pickleball, organised</p>
            </div>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#58616D]">
            A mobile-first booking, waitlist, chat, payment and club management app for pickleball players and organisers.
          </p>
        </div>

        <FooterGroup
          title="Product"
          links={[
            ['Waitlist', '/waitlist'],
            ['Features', '/features'],
            ['For Players', '/#players'],
            ['For Clubs', '/#clubs'],
            ['Pricing', '/#pricing'],
          ]}
        />
        <FooterGroup
          title="Company"
          links={[
            ['Contact', '/#contact'],
            ['Club enquiries', mailto('Book a Dink club enquiry')],
            ['Book club demo', mailto('Book a Dink club demo')],
            [contactEmail, `mailto:${contactEmail}`],
          ]}
        />
        <FooterGroup
          title="Support"
          links={[
            ['Get help', '/support'],
            ['Privacy Policy', '/privacy'],
            ['Terms of Service', '/terms'],
            ['Account deletion', '/account-deletion'],
          ]}
        />
      </div>
      <div className="border-t border-[#101214]/10 px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-[#58616D] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Book a Dink. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/waitlist" className="transition hover:text-[#101214]">Waitlist</Link>
            <Link href="/privacy" className="transition hover:text-[#101214]">Privacy</Link>
            <Link href="/terms" className="transition hover:text-[#101214]">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#58616D]">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} className="text-sm font-medium text-[#4D5662] transition hover:text-[#101214]">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
