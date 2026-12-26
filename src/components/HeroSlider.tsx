import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { slides } from '../config';
import { requestBooking } from '../hooks/booking';
import { Photo } from './Photo';

const INTERVAL = 5000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [hover, setHover] = useState(false);
  const startX = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const running = mounted && !stopped && !hover && !reduce;

  // Only the first photo is in the pre-rendered page, so the others never delay it.
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(t);
  }, [running, index]);

  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
  };

  const slide = slides[index];
  const control = 'flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-night shadow-md transition hover:scale-110 active:scale-95';

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Workshop highlights"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={onPointerUp}
      className="unveil relative aspect-[4/3.4] touch-pan-y overflow-hidden rounded-3xl bg-night lg:aspect-[1/1]"
    >
      {slides.map((s, i) =>
        i === 0 || mounted ? (
          <div key={s.image} aria-hidden={i !== index} className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0'}`}>
            <Photo
              // re-keying restarts the zoom each time a slide comes round
              key={i === index ? 'on' : 'off'}
              name={s.image}
              alt={s.alt}
              width={1400}
              height={s.image === 'hero' ? 1500 : 1400}
              priority={i === 0}
              sizes="(min-width:1024px) 45vw, 100vw"
              draggable={false}
              style={{ objectPosition: s.position }}
              className={`size-full object-cover ${i === index && mounted ? 'kenburns' : ''}`}
            />
          </div>
        ) : null,
      )}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/85 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
        <div key={index} className="rise" aria-live={running ? 'off' : 'polite'}>
          <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{slide.title}</p>
          <p className="mt-1 text-sm text-white/80 max-sm:hidden">{slide.text}</p>
          <button type="button" onClick={() => requestBooking(slide.service)} className="mt-2 inline-flex min-h-9 cursor-pointer items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline">
            Request this service <ArrowRight size={15} aria-hidden />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex flex-1 gap-1">
            {slides.map((s, i) => (
              <button key={s.image} type="button" onClick={() => go(i)} aria-label={`Show slide ${i + 1}: ${s.title}`} aria-current={i === index} className="flex h-8 max-w-12 flex-1 cursor-pointer items-center">
                <span className="relative block h-1 w-full overflow-hidden rounded-full bg-white/35">
                  {i === index && <span key={`${index}-${running}`} className="absolute inset-0 origin-left bg-white" style={running ? { animation: `fill ${INTERVAL}ms linear both` } : undefined} />}
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" className={control} onClick={() => go(index - 1)} aria-label="Previous slide"><ChevronLeft size={18} aria-hidden /></button>
            {!reduce && (
              <button type="button" className={control} onClick={() => setStopped(!stopped)} aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'}>
                {stopped ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
              </button>
            )}
            <button type="button" className={control} onClick={() => go(index + 1)} aria-label="Next slide"><ChevronRight size={18} aria-hidden /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
