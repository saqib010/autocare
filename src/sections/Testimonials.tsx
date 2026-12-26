import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { ChevronDown, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { averageRating, testimonials } from '../config';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Avatar, Stars, TestimonialCard, reviewDate } from '../components/TestimonialCard';

/** Reviewers with a picture are featured in the large slider. */
const featured = testimonials.filter((t) => t.avatar);
const others = testimonials.filter((t) => !t.avatar);
const wall = [...others, ...featured];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [all, setAll] = useState(false);
  if (!testimonials.length) return null;
  const t = featured[index];
  const go = (i: number) => setIndex((i + featured.length) % featured.length);

  return (
    <section id="reviews" className="tone-soft panel">
      <div className="shell">
        <SectionHeading eyebrow="Reviews" title="What drivers say." />

        <div className="grid gap-5 lg:grid-cols-[0.75fr_1.6fr]">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-3xl bg-night p-7 text-white sm:p-8">
              <p className="font-display text-7xl font-extrabold tracking-[-0.05em]">{averageRating}</p>
              <div className="mt-2"><Stars rating={averageRating} size={22} /></div>
              <p className="mt-2 text-sm text-white/70">
                Customer satisfaction · {testimonials.length} reviews
              </p>
              <ul className="mt-auto space-y-2.5 pt-8">
                {[5, 4, 3, 2, 1].map((n) => {
                  const count = testimonials.filter((x) => x.rating === n).length;
                  return (
                    <li key={n} className="flex items-center gap-3 text-sm text-white/70">
                      <span className="w-12">{n} star</span>
                      <span aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                        <m.span className="block h-full origin-left rounded-full bg-[#f5a524]" style={{ width: `${(count / testimonials.length) * 100}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: (5 - n) * 0.1 }} />
                      </span>
                      <span className="w-4 text-right tabular-nums">{count}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div role="region" aria-roledescription="carousel" aria-label="Featured reviews" className="card float relative flex h-full flex-col overflow-hidden p-6 sm:p-9">
              <Quote aria-hidden size={120} className="absolute -top-3 right-5 text-accent/10" fill="currentColor" />
              <div aria-live="polite" className="relative flex min-h-[21rem] flex-1 items-center sm:min-h-64">
                <AnimatePresence mode="wait" initial={false}>
                  <m.figure key={t.name} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="flex w-full flex-col gap-6 sm:flex-row sm:items-center sm:gap-9">
                    <Avatar t={t} className="size-28 ring-4 ring-accent/15 sm:size-44" />
                    <div>
                      <Stars rating={t.rating} size={19} />
                      <blockquote className="mt-4 font-display text-lg leading-relaxed font-semibold sm:text-2xl sm:leading-snug">“{t.text}”</blockquote>
                      <figcaption className="mt-5 text-sm">
                        <strong className="block text-base">{t.name}</strong>
                        <span className="text-soft">{t.vehicle} · {t.service} · <time dateTime={t.date}>{reviewDate(t.date)}</time></span>
                      </figcaption>
                    </div>
                  </m.figure>
                </AnimatePresence>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <div className="flex gap-1.5">
                  {featured.map((f, i) => (
                    <button key={f.name} type="button" onClick={() => go(i)} aria-label={`Show review by ${f.name}`} aria-current={i === index} className="cursor-pointer rounded-full p-0.5 ring-2 ring-transparent transition hover:scale-110 aria-[current=true]:ring-accent">
                      <Avatar t={f} className={`size-9 transition sm:size-11 ${i === index ? '' : 'opacity-55 grayscale'}`} />
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button type="button" className="icon-btn" onClick={() => go(index - 1)} aria-label="Previous review"><ChevronLeft size={18} aria-hidden /></button>
                  <button type="button" className="icon-btn" onClick={() => go(index + 1)} aria-label="Next review"><ChevronRight size={18} aria-hidden /></button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="mt-5 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {wall.map((r, i) => (
            <li key={r.name} className={!all && i >= others.length ? 'hidden' : ''}>
              <Reveal delay={(i % 3) * 0.08}>
                <TestimonialCard t={r} />
              </Reveal>
            </li>
          ))}
        </ul>
        {!all && (
          <div className="mt-8 text-center">
            <button type="button" className="btn-outline" onClick={() => setAll(true)}>
              Show all {testimonials.length} reviews <ChevronDown size={16} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
