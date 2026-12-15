import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#FBF6EC] p-6 text-[#101214]">
      <section className="max-w-lg">
        <p className="text-sm font-semibold">Book a Dink</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">We couldn’t find that page.</h1>
        <p className="my-6">Check the link or ask the organiser for a new invitation.</p>
        <Link className="inline-block rounded-2xl bg-[#101214] px-6 py-4 text-white" href="/">Back to Book a Dink</Link>
      </section>
    </main>
  );
}
