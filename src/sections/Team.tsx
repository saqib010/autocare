import { team } from '../config';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Team() {
  if (!team.length) return null;
  return (
    <section id="team" className="section">
      <div className="shell">
        <SectionHeading eyebrow="Our team" title="The people who work on your car." />
        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5" tabIndex={0} aria-label="Team members">
          {team.map((t, i) => (
            <li key={t.name} className="w-[68%] shrink-0 snap-start sm:w-auto">
              <Reveal delay={i * 0.07} className="group relative aspect-[3/4.4] overflow-hidden rounded-[2rem] bg-night">
                <Photo name={t.image} alt={`Portrait for ${t.name}, ${t.role}`} width={600} height={720} sizes="(min-width:1024px) 230px, (min-width:640px) 30vw, 68vw" className="absolute inset-0 size-full object-cover grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0" />
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="inline-block rounded-full bg-[#d81e2c] px-3 py-1 text-[0.7rem] font-bold">{t.role}</p>
                  <h3 className="mt-2 text-xl font-bold">{t.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{t.bio}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
