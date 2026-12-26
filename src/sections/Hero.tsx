import { Fragment, useState, type FormEvent } from 'react';
import { ArrowRight, CalendarCheck, Check, Star } from 'lucide-react';
import { averageRating, brands, business, services } from '../config';
import { requestBooking } from '../hooks/booking';
import { whatsappUrl } from '../hooks/links';
import { WhatsAppIcon } from '../components/Icons';
import { HeroSlider } from '../components/HeroSlider';
import { Eyebrow } from '../components/SectionHeading';

export function Hero() {
  const [service, setService] = useState('');
  const [make, setMake] = useState('');
  const s = business.stats;

  const start = (e: FormEvent) => {
    e.preventDefault();
    requestBooking({ service, make });
  };

  const select = 'mt-0.5 block min-h-9 w-full cursor-pointer bg-transparent text-base font-semibold text-ink';

  return (
    <section id="home" className="relative isolate overflow-hidden pb-10 sm:pb-14">
      <div aria-hidden className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(55%_60%_at_20%_25%,black,transparent)]" />
      <div aria-hidden className="absolute -top-40 -right-32 -z-10 size-[36rem] rounded-full bg-accent/15 blur-3xl" />
      <div className="shell">
        <div className="grid items-center gap-10 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pt-12">
          <div>
            <div className="rise">
              <Eyebrow>EFI · Hybrid · Electric · Car AC · {business.city}</Eyebrow>
            </div>
            <h1 className="mt-6 text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-6xl xl:text-[4.5rem]">
              {'Expert Car Care. Reliable Repairs. Every Time.'.split(' ').map((word, i) => (
                <Fragment key={i}>
                  <span className={`word ${i >= 5 ? 'text-accent-ink' : ''}`} style={{ animationDelay: `${80 + i * 90}ms` }}>
                    {word}
                  </span>{' '}
                </Fragment>
              ))}
            </h1>
            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-soft" style={{ animationDelay: '120ms' }}>
              From routine maintenance to complex repairs, we look after EFI, hybrid and electric cars with careful workmanship and customer-first service.
            </p>
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '180ms' }}>
              <button type="button" onClick={() => requestBooking()} className="btn-primary min-h-13 px-7 text-base">
                <CalendarCheck size={18} aria-hidden /> Book an Appointment
              </button>
              <a href="#services" className="btn-outline group min-h-13 px-7 text-base">
                Explore Our Services <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <ul className="rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium" style={{ animationDelay: '240ms' }}>
              {[`${s.yearsExperience}+ years of experience`, 'EFI, hybrid and electric', 'Estimate before work', 'Updates on WhatsApp'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check size={16} aria-hidden className="text-accent-ink" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative max-lg:order-first">
            <HeroSlider />
            {averageRating > 0 && (
            <div className="bob card float absolute top-4 right-4 flex items-center max-sm:hidden gap-3 py-2.5 pr-4 pl-2.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-on-accent">
                <Star size={18} fill="currentColor" aria-hidden />
              </span>
              <p className="text-sm leading-tight">
                <strong className="block font-display text-base">{averageRating}/5</strong>
                <span className="text-soft">Customer rating</span>
              </p>
            </div>
            )}
          </div>
        </div>

        {/* Quick start: two choices, then straight into the booking steps. */}
        <form onSubmit={start} aria-label="Quick booking" className="card float mt-8 grid items-center gap-2 p-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_auto_auto]">
          <label className="rounded-xl bg-muted px-4 py-2.5">
            <span className="text-xs font-semibold text-soft">What do you need?</span>
            <select value={service} onChange={(e) => setService(e.target.value)} className={select}>
              <option value="">Choose a service</option>
              {services.map((x) => (
                <option key={x.id} value={x.id}>{x.name}</option>
              ))}
            </select>
          </label>
          <label className="rounded-xl bg-muted px-4 py-2.5">
            <span className="text-xs font-semibold text-soft">Which car?</span>
            <select value={make} onChange={(e) => setMake(e.target.value)} className={select}>
              <option value="">Choose a make</option>
              {[...brands, 'Other'].map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-primary min-h-14 px-7">
            Start booking <ArrowRight size={17} aria-hidden />
          </button>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline min-h-14">
            <WhatsAppIcon size={18} className="text-[#1a9c4a]" /> WhatsApp
          </a>
        </form>
      </div>
    </section>
  );
}
