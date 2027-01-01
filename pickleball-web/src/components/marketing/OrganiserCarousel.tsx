'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
  const start = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  const move = (by: number) => setIndex(i => (i + by + slides.length) % slides.length);

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Club organiser screenshots"
      className="grid w-full min-w-0 justify-items-center gap-5"
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div className="[touch-action:pan-y_pinch-zoom] select-none"
        onTouchStart={event => {
          const touch = event.touches[0];
          start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={event => {
          const origin = start.current;
          start.current = null;
          if (!origin || event.touches.length) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - origin.x;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(touch.clientY - origin.y)) move(dx < 0 ? 1 : -1);
        }}>
        <PhoneMockup image={'/images/app/' + slide.file} alt={slide.alt}
          className="w-[180px] sm:w-[230px] lg:w-[258px]" />
      </div>
      <div className="relative flex items-center rounded-full bg-[#FBF6EC] p-1 text-[#101214] shadow-sm">
        <button type="button" className={control} aria-label="Previous screenshot" onClick={() => move(-1)}>
          <ChevronLeft size={20} aria-hidden />
        </button>
        <div className="w-36 text-center text-sm font-semibold" aria-live="polite" aria-atomic="true">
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
