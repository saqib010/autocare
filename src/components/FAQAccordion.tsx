import { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../config';

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`rounded-2xl border px-5 transition duration-300 sm:px-6 ${isOpen ? 'border-transparent bg-night text-white shadow-xl' : 'border-line bg-surface hover:border-ink'}`}>
            <h3>
              <button type="button" id={`faq-q${i}`} aria-expanded={isOpen} aria-controls={`faq-a${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-bold sm:text-lg">
                {f.q}
                <span aria-hidden className={`flex size-9 shrink-0 items-center justify-center rounded-full transition duration-300 ${isOpen ? 'rotate-45 bg-[#d81e2c] text-white' : 'bg-muted text-ink'}`}>
                  <Plus size={18} />
                </span>
              </button>
            </h3>
            {/* grid-rows animates to the content height; invisible keeps closed answers out of the tab order */}
            <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} className={`grid transition-all duration-300 ${isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className={`pb-5 leading-relaxed ${isOpen ? 'text-white/80' : 'text-soft'}`}>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
