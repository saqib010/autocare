import { useState } from 'react';
import { ArrowRight, Stethoscope } from 'lucide-react';
import { services, symptoms } from '../config';
import { requestBooking } from '../hooks/booking';
import { whatsappUrl } from '../hooks/links';
import { WhatsAppIcon } from './Icons';

/** For visitors who know the symptom but not the name of the service. */
export function SymptomFinder() {
  const [picked, setPicked] = useState(0);
  const symptom = symptoms[picked];
  const service = services.find((s) => s.id === symptom.service)!;

  return (
    <div className="card float mb-14 grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
      <div className="p-6 sm:p-9">
        <h3 className="flex items-center gap-3 text-xl font-bold sm:text-2xl">
          <Stethoscope aria-hidden className="text-accent-ink" /> What is your car doing?
        </h3>
        <p className="mt-2 text-soft">Pick the closest one and we will point you to the right service.</p>
        <div role="group" aria-label="Symptoms" className="mt-6 flex flex-wrap gap-2">
          {symptoms.map((x, i) => (
            <button
              key={x.label}
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className="btn border border-line bg-surface hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="flex flex-col justify-center bg-night p-6 text-white sm:p-9">
        <p className="text-sm font-semibold text-[#ff8a91]">We would start with</p>
        <p className="mt-2 font-display text-2xl font-bold tracking-tight">{service.name}</p>
        <p className="mt-3 leading-relaxed text-white/75">{symptom.hint}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn-primary" onClick={() => requestBooking(service.id)}>
            Book this check <ArrowRight size={16} aria-hidden />
          </button>
          <a className="btn border border-white/30 text-white hover:border-white" href={whatsappUrl(`Assalam o Alaikum, my car problem: ${symptom.label}. Can you help?`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Ask first
          </a>
        </div>
      </div>
    </div>
  );
}
