import Image from 'next/image';
import Link from 'next/link';
import type { LegalSection } from './legalContent';
import { accountDeletionSections, contactEmail, lastUpdated } from './legalContent';

type LegalPageProps = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

export function LegalPage({ title, intro, sections }: LegalPageProps) {
  return (
    <main id="top" className="[overflow-wrap:anywhere] min-h-screen bg-[#FBF6EC] text-[#101214]">
      <nav className="sticky top-0 z-10 border-b border-[#101214]/10 bg-[#FBF6EC]/86 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Book a Dink home" className="flex items-center gap-3">
            <Image src="/images/app/bookadink-app-icon.png" alt="" width={44} height={44} className="rounded-xl shadow-sm" />
            <div className="leading-tight">
              <p className="text-base font-semibold">Book a Dink</p>
              <p className="text-xs font-medium text-[#5D6470]">Pickleball, organised</p>
            </div>
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-2xl border border-[#101214]/10 bg-white px-4 text-sm font-semibold text-[#101214] shadow-sm transition hover:border-[#101214]/25"
          >
            Back home
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-3xl px-5 pb-28 pt-12 sm:px-8 sm:pt-16">
        <div className="mb-8 border-b border-[#101214]/10 pb-8 sm:mb-10 sm:pb-10">
          <p className="mb-4 text-sm font-semibold text-[#3F6500]">Review draft · v2026.12.15 · {lastUpdated}</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-[#101214] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#5D6470] sm:text-lg sm:leading-8">{intro}</p>
        </div>

        <nav aria-label="Legal documents" className="mb-6 flex flex-wrap gap-4 font-semibold underline">
          <Link href="/terms">Terms of Service</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/account-deletion">Account deletion</Link>
        </nav>
        {sections === accountDeletionSections && (
          <a className="mb-6 inline-block rounded-xl bg-[#101214] px-5 py-3 font-semibold text-white"
             href={`mailto:${contactEmail}?subject=Account%20deletion%20request`}>Request deletion by email</a>
        )}
        <details className="mb-6">
          <summary className="cursor-pointer py-3 font-semibold">On this page</summary>
          {sections.map(({ title }, i) => <a key={title} className="block py-2 underline" href={`#section-${i + 1}`}>{title}</a>)}
        </details>
        <div className="space-y-3 sm:space-y-4">
          {sections.map((section, i) => (
            <section
              key={section.title} id={`section-${i + 1}`}
              className="scroll-mt-24 rounded-2xl border border-[#101214]/10 bg-white/82 p-5 shadow-sm sm:p-6"
            >
              <h2 className="mb-3 text-lg font-semibold text-[#101214]">{section.title}</h2>
              <div className="space-y-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-6 text-[#5D6470] sm:text-base sm:leading-7">
                    {paragraph.split(/(support@bookadink\.com|\/account-deletion|oaic\.gov\.au)/).map((part, index) => {
                      if (part === contactEmail) return <a className="underline" key={index} href={`mailto:${contactEmail}`}>{part}</a>;
                      if (part === '/account-deletion') return <Link className="underline" key={index} href={part}>Account deletion</Link>;
                      if (part === 'oaic.gov.au') return <a className="underline" key={index} href="https://www.oaic.gov.au">{part}</a>;
                      return part;
                    })}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <a className="mt-6 inline-block py-3 underline" href="#top">Back to top</a>
      </section>
    </main>
  );
}
