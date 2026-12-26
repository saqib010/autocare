import { CalendarCheck, Phone } from 'lucide-react';
import { requestBooking } from '../hooks/booking';
import { hasPhone, telUrl, whatsappUrl } from '../hooks/links';
import { WhatsAppIcon } from './Icons';

export function WhatsAppButton() {
  return (
    <>
      <nav aria-label="Quick contact" className={`fixed inset-x-0 bottom-0 z-30 grid ${hasPhone ? 'grid-cols-[1fr_1fr_1.4fr]' : 'grid-cols-[1fr_1.4fr]'} gap-2 border-t border-line bg-bg px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden`}>
        {hasPhone && <a href={telUrl} className="btn-outline px-2"><Phone size={16} aria-hidden /> Call</a>}
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn bg-[#177d3d] px-2 text-white"><WhatsAppIcon size={18} /> WhatsApp</a>
        <button type="button" onClick={() => requestBooking()} className="btn-primary px-2"><CalendarCheck size={16} aria-hidden /> Book Now</button>
      </nav>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="group fixed right-6 bottom-6 z-30 hidden size-14 items-center justify-center rounded-full bg-[#1faa53] text-white shadow-lg shadow-black/25 transition hover:scale-105 active:scale-95 md:flex"
      >
        <WhatsAppIcon size={28} />
        <span aria-hidden className="pointer-events-none absolute right-full mr-3 rounded-full bg-night px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition group-hover:opacity-100 group-focus-visible:opacity-100">
          Chat with us
        </span>
      </a>
    </>
  );
}
