import { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronDown, PhoneCall } from 'lucide-react';
import { serviceCategories, services, type Service } from '../config';
import { requestBooking } from '../hooks/booking';
import { whatsappUrl } from '../hooks/links';
import { Modal } from '../components/Modal';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { SymptomFinder } from '../components/SymptomFinder';
import { WhatsAppIcon } from '../components/Icons';

/** Footer and other links can open a service with #service-<id>. */
const fromHash = () => services.find((s) => `#service-${s.id}` === window.location.hash) ?? null;

export function Services() {
  const [all, setAll] = useState(false);
  const [category, setCategory] = useState<(typeof serviceCategories)[number]>('All');
  const [selected, setSelected] = useState<Service | null>(null);

  useEffect(() => {
    const onHash = () => setSelected(fromHash());
    onHash();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const close = () => {
    setSelected(null);
    if (window.location.hash.startsWith('#service-')) history.replaceState(null, '', '#services');
  };

  return (
    <section id="services" className="tone-soft panel">
      <div className="shell">
        <SectionHeading eyebrow="Services" title="Everything your car needs, under one roof." intro="Choose a service to see what is included, or request it directly. Not sure what is wrong? Start with the symptom." />
        <SymptomFinder />
        <div role="group" aria-label="Filter services by category" className="tabs mb-7">
          {serviceCategories.map((c) => (
            <button key={c} type="button" className="tab" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        {/* On phones the list is shortened until asked for; all cards stay in the DOM for search engines. */}
        <ul className="grid gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.id} className={category !== 'All' ? (s.category === category ? '' : 'hidden') : !all && i >= 6 ? 'max-sm:hidden' : ''}>
              <Reveal delay={(i % 4) * 0.05} className="h-full">
                <ServiceCard number={i + 1} service={s} onMore={() => setSelected(s)} />
              </Reveal>
            </li>
          ))}
          <li className={category === 'All' ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-linear-to-br from-[#e8323f] to-[#8f0c17] p-7 text-white">
              <PhoneCall aria-hidden size={34} />
              <div>
                <h3 className="text-2xl font-extrabold">Not sure what your car needs?</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">Describe the sound, light or symptom and we will suggest where to start.</p>
              </div>
              <a className="btn w-fit bg-white text-night hover:bg-white/90" href={whatsappUrl('Assalam o Alaikum, my car has a problem and I need advice: ')} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Ask on WhatsApp
              </a>
            </div>
          </li>
        </ul>
        {!all && category === 'All' && (
          <button type="button" className="btn-outline mt-6 w-full sm:hidden" onClick={() => setAll(true)}>
            Show all {services.length} services <ChevronDown size={16} aria-hidden />
          </button>
        )}
      </div>

      {selected && (
        <Modal label={selected.name} onClose={close}>
          <Photo name={selected.image} alt={selected.alt} width={800} height={560} sizes="672px" className="aspect-[16/8] w-full object-cover" />
          <div className="p-6 sm:p-8">
            <h3 className="text-2xl font-extrabold">{selected.name}</h3>
            <p className="mt-2 text-soft">{selected.summary}</p>
            <h4 className="mt-6 text-sm font-bold tracking-wide uppercase">What is included</h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {selected.includes.map((t) => (
                <li key={t} className="flex gap-2 text-sm">
                  <Check size={17} aria-hidden className="shrink-0 text-accent-ink" /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-lg bg-muted p-4 text-sm">
              <strong>Book this if: </strong>
              {selected.signs}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" className="btn-primary" onClick={() => { const id = selected.id; close(); setTimeout(() => requestBooking(id), 50); }}>
                Request Service <ArrowRight size={16} aria-hidden />
              </button>
              <a className="btn-outline" href={whatsappUrl(`Assalam o Alaikum, I would like an estimate for: ${selected.name}.`)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Ask for an estimate
              </a>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
