import { CalendarCheck, KeyRound, SearchCheck, Wrench } from 'lucide-react';
import * as m from 'motion/react-m';
import { process } from '../config';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

const icons = [CalendarCheck, SearchCheck, Wrench, KeyRound];

export function Process() {
  return (
    <section id="process" className="section">
      <div className="shell">
        <SectionHeading eyebrow="How it works" title="Four steps from message to handover." />
        <div className="relative">
          {/* the line draws itself as the steps come into view */}
          <m.span aria-hidden className="absolute top-10 right-[12%] left-[12%] hidden h-1 origin-left rounded-full bg-linear-to-r from-accent via-accent/60 to-ink/80 lg:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeInOut' }} />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {process.map((p, i) => {
              const Icon = icons[i];
              return (
                <li key={p.title}>
                  <Reveal delay={i * 0.15} className="group flex flex-col items-center text-center">
                    <span aria-hidden className="relative flex size-20 items-center justify-center rounded-full border-4 border-surface bg-night text-white shadow-xl ring-1 ring-line transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-on-accent">
                      <Icon size={28} />
                    </span>
                    <span aria-hidden className="mt-4 bg-linear-to-b from-accent to-transparent bg-clip-text font-display text-7xl font-extrabold tracking-tighter text-transparent">
                      0{i + 1}
                    </span>
                    <h3 className="-mt-3 text-xl font-bold">{p.title}</h3>
                    <p className="mt-2 max-w-60 text-sm leading-relaxed text-soft">{p.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
