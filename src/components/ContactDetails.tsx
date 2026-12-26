import { useEffect, useState } from 'react';
import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { business } from '../config';
import { directionsUrl, formatTime, hasEmail, hasPhone, mailtoUrl, openStatus, telUrl, telUrl2, whatsappUrl } from '../hooks/links';
import { WhatsAppIcon } from './Icons';

export function ContactDetails() {
  // Time-dependent, so it is filled in after mount rather than frozen at build time.
  const [status, setStatus] = useState<ReturnType<typeof openStatus> | null>(null);
  useEffect(() => setStatus(openStatus()), []);
  const items = [
    ...(hasPhone ? [{ icon: <Phone size={18} aria-hidden />, label: 'Phone', value: business.phone, href: telUrl }] : []),
    ...(telUrl2 ? [{ icon: <Phone size={18} aria-hidden />, label: 'Second phone', value: business.phone2, href: telUrl2 }] : []),
    { icon: <WhatsAppIcon size={18} />, label: 'WhatsApp', value: hasPhone ? `+${business.whatsapp.replace(/^92(...)/, '92 $1 ')}` : 'Send us a message', href: whatsappUrl(), external: true },
    ...(hasEmail ? [{ icon: <Mail size={18} aria-hidden />, label: 'Email', value: business.email, href: mailtoUrl() }] : []),
    { icon: <MapPin size={18} aria-hidden />, label: 'Address', value: business.address, href: directionsUrl, external: true },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="tone-dark rounded-3xl bg-bg p-6 text-ink sm:p-7">
        <h3 className="text-xl font-extrabold">Reach us</h3>
        <ul className="mt-5 space-y-4">
          {items.map((c) => (
            <li key={c.label}>
              <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line text-accent-ink transition-colors group-hover:border-accent">{c.icon}</span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-wider text-soft uppercase">{c.label}</span>
                  <span className="block font-semibold break-words group-hover:underline">{c.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7 w-full">
          <Navigation size={16} aria-hidden /> Get Directions
        </a>
      </div>

      <div className="rounded-3xl bg-muted p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-xl font-extrabold"><Clock size={19} aria-hidden className="text-accent-ink" /> Opening hours</h3>
          {status && (
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${status.open ? 'bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-300' : 'bg-muted text-soft'}`}>
              {status.open ? 'Open now' : 'Closed now'}
            </span>
          )}
        </div>
        <table className="mt-5 w-full text-sm">
          <caption className="sr-only">Weekly opening hours, Pakistan time</caption>
          <tbody>
            {business.hours.map((h) => (
              <tr key={h.day} className={`border-t border-line ${h.day === status?.today.day ? 'font-bold' : ''}`}>
                <th scope="row" className="py-2.5 text-left font-[inherit]">{h.day}{h.day === status?.today.day && <span className="sr-only"> (today)</span>}</th>
                <td className={`py-2.5 text-right tabular-nums ${h.open ? '' : 'text-accent-ink'}`}>
                  {h.open ? `${formatTime(h.open)} – ${formatTime(h.close!)}` : 'Weekly off'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="min-h-80 overflow-hidden rounded-3xl border border-line">
        {business.mapEmbedUrl ? (
          <iframe title={`Map showing ${business.name}`} src={business.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full min-h-80 border-0 dark:brightness-90" />
        ) : (
          <div className="flex size-full min-h-80 flex-col items-center justify-center gap-3 bg-muted p-8 text-center [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:36px_36px]">
            <span className="flex size-14 items-center justify-center rounded-full bg-accent text-on-accent"><MapPin aria-hidden /></span>
            <p className="font-display text-lg font-extrabold">Find us on the map</p>
            <p className="max-w-60 text-sm text-soft">{business.address}</p>
          </div>
        )}
      </div>
    </div>
  );
}
