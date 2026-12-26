import { ArrowRight, Check } from 'lucide-react';
import { brands, business } from '../config';
import { Counter } from '../components/Counter';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { Eyebrow } from '../components/SectionHeading';

export function About() {
  const s = business.stats;
  return (
    <section id="about" className="section">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="grid grid-cols-5 items-end gap-4">
          <Photo name="about-team" alt="Technician carefully working on an engine component" width={1000} height={1100} sizes="(min-width:1024px) 28vw, 56vw" className="col-span-3 aspect-[3/4] w-full rounded-3xl object-cover" />
          <div className="col-span-2 space-y-4">
            <div className="rounded-3xl bg-linear-to-br from-[#e8323f] to-[#8f0c17] p-5 text-white shadow-xl shadow-accent/30 sm:p-6">
              <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{s.yearsExperience}+</p>
              <p className="mt-1 text-sm text-white/90">Years keeping {business.city} moving</p>
            </div>
            <Photo name="about-floor" alt="Workshop bay with tools, tool board and vehicle lift" width={800} height={600} sizes="(min-width:1024px) 18vw, 38vw" className="aspect-square w-full rounded-3xl object-cover" />
          </div>
        </Reveal>

        <Reveal>
          <Eyebrow>About us</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold tracking-[-0.03em] sm:text-5xl sm:leading-[1.08]">A workshop that explains before it repairs.</h2>
          <p className="mt-5 text-lg leading-relaxed text-soft">
            {business.name} looks after cars in {business.city}, from the daily commuter to the family SUV. We inspect first, tell you what we found in plain language, and carry out work once you have agreed to it.
          </p>
          <p className="mt-4 leading-relaxed text-soft">Led by {business.owner}, our aim is simple: honest advice, careful workmanship and a car you can rely on when you drive away.</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {['Estimate before work starts', 'Old parts shown on request', 'Updates on WhatsApp', 'Advice, not upselling'].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm font-semibold">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-ink">
                  <Check size={14} aria-hidden strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <a href="#services" className="btn-dark mt-8">
            See what we do <ArrowRight size={16} aria-hidden />
          </a>
        </Reveal>
      </div>

      <div className="shell mt-14">
        <Reveal>
          <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              { v: s.technicians, suffix: '', label: 'Skilled technicians' },
              { v: s.jobsCompleted, suffix: '+', label: 'Jobs completed' },
              { v: s.satisfaction, suffix: '%', label: 'Customer satisfaction' },
              { v: brands.length, suffix: '+', label: 'Brands serviced' },
            ].map((x) => (
              <div key={x.label} className="group flex flex-col rounded-3xl bg-muted p-5 transition duration-300 odd:bg-muted hover:-translate-y-1 hover:bg-night hover:text-white sm:p-7">
                <dt className="order-2 mt-1 text-sm text-soft group-hover:text-white/70">{x.label}</dt>
                <dd className="font-display text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                  <Counter value={x.v} suffix={x.suffix} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3">
          </p>
        </Reveal>
      </div>
    </section>
  );
}
