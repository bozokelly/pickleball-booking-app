'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { PhoneMockup } from './PhoneMockup';

const slides = [
  { title: 'Manage your club', file: 'manage-club.png', alt: 'Club menu with games, members, settings and analytics' },
  { title: 'Set up play', file: 'play-setup.webp', alt: 'Generate Play with court, round and game format choices' },
  { title: 'Score each court', file: 'play-scoring.webp', alt: 'King of the Court draw showing teams and score entry for each court' },
  { title: 'Manage players', file: 'play-roster.webp', alt: 'Player options for injuries, early departures, no-shows and substitutions' },
];

const control = 'grid size-11 shrink-0 place-items-center rounded-full hover:bg-black/10 focus-visible:outline-2';

export function OrganiserCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touching, setTouching] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  const move = (by: number) => setIndex(i => (i + by + slides.length) % slides.length);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const respectMotion = () => {
      if (motion.matches) setPaused(true);
    };
    respectMotion();
    motion.addEventListener('change', respectMotion);
    return () => motion.removeEventListener('change', respectMotion);
  }, []);

  // Restart the full reading interval after a swipe, button press or tab change.
  useEffect(() => {
    if (paused || touching) return;
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      if (!document.hidden) {
        timer = window.setTimeout(() => setIndex((index + 1) % slides.length), 5000);
      }
    };
    schedule();
    document.addEventListener('visibilitychange', schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [index, paused, touching]);

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Club organiser screenshots"
      className="relative grid w-full min-w-0 justify-items-center gap-5"
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <button type="button" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
        className="absolute -top-6 right-2 z-10 grid size-11 place-items-center rounded-full bg-[#FBF6EC] shadow-sm hover:bg-white focus-visible:outline-2 sm:right-4"
        onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={17} aria-hidden /> : <Pause size={17} aria-hidden />}
      </button>
      <div className="grid [touch-action:pan-y_pinch-zoom] select-none"
        onTouchStart={event => {
          setTouching(true);
          const touch = event.touches[0];
          start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { start.current = null; setTouching(false); }}
        onTouchEnd={event => {
          setTouching(event.touches.length > 0);
          const origin = start.current;
          start.current = null;
          if (!origin || event.touches.length) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - origin.x;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(touch.clientY - origin.y)) move(dx < 0 ? 1 : -1);
        }}>
        {slides.map((item, i) => (
          <div key={item.file} aria-hidden={i !== index}
            className="col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none aria-hidden:opacity-0">
            <PhoneMockup image={'/images/app/' + item.file} alt={item.alt}
              className="w-[180px] sm:w-[230px] lg:w-[258px]" />
          </div>
        ))}
      </div>
      <div className="relative flex items-center rounded-full bg-[#FBF6EC] p-1 text-[#101214] shadow-sm">
        <button type="button" className={control} aria-label="Previous screenshot" onClick={() => move(-1)}>
          <ChevronLeft size={20} aria-hidden />
        </button>
        <div className="w-36 text-center text-sm font-semibold" aria-live={paused ? 'polite' : 'off'} aria-atomic="true">
          <span className="sr-only">{index + 1} of {slides.length}. </span>{slide.title}
          <div aria-hidden className="mt-1 flex justify-center gap-1.5">
            {slides.map((item, i) => <span key={item.file} className={i === index ? 'h-1.5 w-4 rounded-full bg-black' : 'size-1.5 rounded-full bg-black/25'} />)}
          </div>
        </div>
        <button type="button" className={control} aria-label="Next screenshot" onClick={() => move(1)}>
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
    </div>
  );
}
