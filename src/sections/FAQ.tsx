import { whatsappUrl } from '../hooks/links';
import { FAQAccordion } from '../components/FAQAccordion';
import { WhatsAppIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { Eyebrow } from '../components/SectionHeading';

export function FAQ() {
  return (
    <section id="faq" className="section">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="rounded-3xl bg-muted p-7 sm:p-9 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">Common questions.</h2>
          <p className="mt-5 text-soft">Can’t find your answer? Send us a message.</p>
          <a className="btn-outline mt-6" href={whatsappUrl('Assalam o Alaikum, I have a question: ')} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Ask a question
          </a>
        </Reveal>
        <Reveal>
          <FAQAccordion />
        </Reveal>
      </div>
    </section>
  );
}
