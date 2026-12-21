import Image from 'next/image';
import Link from 'next/link';

const contactEmail = 'support@bookadink.com';
export const mailto = (subject: string) => `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;

export function PublicNav({ features = false }: { features?: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#101214]/10 bg-[#FBF6EC]/86 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Book a Dink home" className="flex items-center gap-3">
          <Image src="/images/app/bookadink-app-icon.png" alt="" width={44} height={44} className="rounded-xl shadow-sm" priority />
          <div className="hidden leading-tight min-[460px]:block">
            <p className="text-base font-semibold">Book a Dink</p>
            <p className="text-xs font-medium text-[#58616D]">Pickleball, organised</p>
          </div>
        </Link>
        <nav className="ml-auto mr-3 flex items-center gap-7 text-sm font-semibold text-[#58616D] lg:mx-0" aria-label="Public navigation">
          <Link href="/waitlist" className="hidden transition hover:text-[#101214] lg:inline">Waitlist</Link>
          <Link
            href="/features"
            aria-current={features ? 'page' : undefined}
            className="inline-flex min-h-11 items-center transition hover:text-[#101214] aria-[current]:text-[#101214] aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-4"
          >
            Features
          </Link>
          <Link href="/#players" className="hidden transition hover:text-[#101214] lg:inline">For Players</Link>
          <Link href="/#clubs" className="hidden transition hover:text-[#101214] lg:inline">For Clubs</Link>
          <Link href="/#pricing" className="hidden transition hover:text-[#101214] lg:inline">Pricing</Link>
          <Link href="/#contact" className="hidden transition hover:text-[#101214] lg:inline">Contact</Link>
        </nav>
        <a
          href={mailto('Book a Dink club demo')}
          className="inline-flex h-11 items-center justify-center rounded-2xl bg-[#101214] px-3 sm:px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-black"
        >
          Book club demo
        </a>
      </div>
    </header>
  );
}

export function PhoneMockup({
  image,
  alt,
  className,
  priority = false,
}: {
  image: string;
  alt: string;
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={className}>
      <div className="rounded-[2.4rem] border-[10px] border-[#101214] bg-[#101214] shadow-[0_30px_90px_rgba(16,18,20,0.28)]">
        <div className="overflow-hidden rounded-[1.75rem] bg-white">
          <Image src={image} alt={alt} width={1179} height={2556} priority={priority} className="h-auto w-full" sizes="(min-width: 1024px) 300px, 55vw" />
        </div>
      </div>
    </div>
  );
}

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
            <Link href={href} className="text-sm font-medium text-[#4D5662] transition hover:text-[#101214]">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
