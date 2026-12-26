import { CalendarCheck, Clock, Package, Receipt, ScanLine, SearchCheck, Users, Wrench } from 'lucide-react';
import { reasons } from '../config';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

const icons = { wrench: Wrench, receipt: Receipt, package: Package, scan: ScanLine, users: Users, clock: Clock, search: SearchCheck, calendar: CalendarCheck };

export function WhyChooseUs() {
  return (
    <section id="why" className="tone-dark panel">
      <div aria-hidden className="absolute -top-32 right-0 -z-10 size-[30rem] rounded-full bg-accent/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-20 -z-10 size-[28rem] rounded-full bg-[#2b4bd8]/20 blur-3xl" />
      <div className="shell">
        <SectionHeading eyebrow="Why choose us" title="Straight answers and careful work." intro="The things that matter when you hand someone your keys." />
        {/* bento: one large photo tile (2×2) and eight reasons */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className="relative min-h-80 overflow-hidden rounded-3xl sm:col-span-2 lg:row-span-2">
            <Photo name="why" alt="Mechanic inspecting the underside of a car on a lift" width={1000} height={1200} sizes="(min-width:1024px) 48vw, 92vw" className="absolute inset-0 size-full object-cover" />
          </li>
          {reasons.map((r, i) => {
            const Icon = icons[r.icon];
            return (
              <li key={r.title}>
                <Reveal delay={(i % 4) * 0.05} className="h-full">
                  <div className={`group h-full rounded-3xl border p-6 transition duration-300 hover:-translate-y-1.5 ${i === 1 ? 'border-transparent bg-linear-to-br from-[#e8323f] to-[#8f0c17]' : 'border-white/10 bg-white/5 hover:border-accent/60 hover:bg-white/10'}`}>
                    <span className={`flex size-14 items-center justify-center rounded-2xl transition duration-300 group-hover:rotate-6 ${i === 1 ? 'bg-white text-[#b3121f]' : 'bg-accent/20 text-accent-ink'}`}>
                      <Icon aria-hidden size={22} />
                    </span>
                    <h3 className="mt-5 text-lg leading-snug font-bold">{r.title}</h3>
                    <p className={`mt-2 text-sm leading-relaxed ${i === 1 ? 'text-white/90' : 'text-soft'}`}>{r.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
