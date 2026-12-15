import { existsSync } from 'node:fs';
import { join } from 'node:path';

export function ProductFilm() {
  const files = ['demo.mp4', 'demo.en.vtt', 'poster.webp'];
  if (process.env.LAUNCH_FILM_APPROVED !== 'true' ||
      !files.every(file => existsSync(join(process.cwd(), 'public', 'film', file)))) return null;
  return (
    <section className="mx-auto max-w-5xl px-5 py-12" aria-labelledby="film-heading">
      <h2 id="film-heading" className="mb-5 text-3xl font-semibold tracking-tight">A game night with Book a Dink</h2>
      <video controls playsInline preload="none" poster="/film/poster.webp"
        className="aspect-video w-full rounded-3xl bg-black" aria-labelledby="film-heading">
        <source src="/film/demo.mp4" type="video/mp4" />
        <track kind="captions" srcLang="en" label="English" src="/film/demo.en.vtt" default />
        <a href="/film/demo.mp4">Download the demonstration</a>
      </video>
    </section>
  );
}
