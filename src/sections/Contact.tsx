import { Phone } from 'lucide-react';
import { business } from '../config';
import { hasPhone, telUrl, whatsappUrl } from '../hooks/links';
import { AppointmentForm } from '../components/AppointmentForm';
import { ContactDetails } from '../components/ContactDetails';
import { WhatsAppIcon } from '../components/Icons';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Contact() {
  return (
    <>
      <section id="book" className="tone-red panel">
        <div aria-hidden className="dot-grid absolute inset-0 -z-10 opacity-60" />
        <div className="shell grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <SectionHeading eyebrow="Book an appointment" title="Request a slot in three quick steps." intro="Pick a service, your car and a time. It opens as a ready-to-send WhatsApp message. No account needed." />
            <p className="-mt-3 text-sm font-semibold">Prefer to talk?</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {hasPhone && <a href={telUrl} className="btn-outline"><Phone size={17} aria-hidden /> {business.phone}</a>}
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline"><WhatsAppIcon size={18} className="text-[#1a9c4a]" /> Chat on WhatsApp</a>
            </div>
            <Photo name="tools" alt="Set of workshop spanners" width={1600} height={800} sizes="(min-width:1024px) 40vw, 92vw" className="mt-10 hidden aspect-[2/1] w-full rounded-3xl object-cover lg:block" />
          </Reveal>
          <AppointmentForm />
        </div>
      </section>
      <section id="contact" className="section">
        <div className="shell">
          <SectionHeading eyebrow="Contact & location" title="Visit the workshop." intro="Drop in during opening hours, or message ahead so we can set aside time for you." />
          <ContactDetails />
        </div>
      </section>
    </>
  );
}
