import { ArrowRight, Check } from 'lucide-react';
import { promotions } from '../config';
import { requestBooking } from '../hooks/booking';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Promotions() {
  if (!promotions.length) return null;
  return (
    <section id="offers" className="tone-dark panel">
      <div className="shell">
        <SectionHeading eyebrow="Packages & offers" title="Bundled care for common needs." intro="Ask us for current pricing and availability." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {promotions.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-2 ${i === 0 ? 'bg-linear-to-br from-[#e8323f] to-[#8f0c17] text-white shadow-2xl shadow-accent/30' : 'bg-white text-[#0b0e14]'}`}>
                  <span aria-hidden className={`absolute -top-10 -right-10 size-32 rounded-full border-[18px] ${i === 0 ? 'border-white/15' : 'border-[#d81e2c]/10'}`} />
                  <p className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${i === 0 ? 'bg-white text-[#b3121f]' : 'bg-[#0b0e14] text-white'}`}>{p.tag}</p>
                  <h3 className="mt-5 text-2xl leading-tight font-extrabold tracking-tight">{p.title}</h3>
                  {/* perforated "ticket" divider */}
                  <span aria-hidden className={`my-5 block border-t-2 border-dashed ${i === 0 ? 'border-white/40' : 'border-black/15'}`} />
                  <ul className="flex-1 space-y-2.5">
                    {p.points.map((x) => (
                      <li key={x} className={`flex gap-2 text-sm ${i === 0 ? 'text-white' : 'text-[#424957]'}`}>
                        <Check size={16} aria-hidden strokeWidth={3} className={`mt-0.5 shrink-0 ${i === 0 ? '' : 'text-[#c01622]'}`} />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <button type="button" className={`btn mt-6 ${i === 0 ? 'bg-white text-[#b3121f]' : 'bg-[#0b0e14] text-white hover:bg-[#d81e2c]'}`} onClick={() => requestBooking(p.service)}>
                    Enquire <span className="sr-only">about {p.title}</span> <ArrowRight size={15} aria-hidden />
                  </button>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
