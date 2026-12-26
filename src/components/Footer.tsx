import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { business, footerServiceLinks, navigation } from '../config';
import { directionsUrl, formatTime, hasEmail, hasPhone, mailtoUrl, telUrl, telUrl2, whatsappUrl } from '../hooks/links';
import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from './Icons';
import { Logo } from './Logo';
import { Modal } from './Modal';

const socials = [
  ['Facebook', business.social.facebook, FacebookIcon],
  ['Instagram', business.social.instagram, InstagramIcon],
  ['YouTube', business.social.youtube, YouTubeIcon],
  ['TikTok', business.social.tiktok, TikTokIcon],
] as const;

export function Footer() {
  const [privacy, setPrivacy] = useState(false);
  const open = business.hours.filter((h) => h.open);
  const off = business.hours.filter((h) => !h.open);
  const link = 'inline-block py-1.5 text-sm text-white/70 transition-colors hover:text-white';
  const title = 'mb-4 font-sans text-xs font-bold tracking-[0.18em] text-white uppercase';

  return (
    <footer className="mx-2 mt-3 overflow-hidden rounded-t-[2rem] bg-night text-white sm:mx-4 sm:rounded-t-[2.75rem]">
      <div className="shell grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.3fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">{business.description}</p>
          <ul className="mt-6 flex gap-2">
            {socials.filter(([, url]) => url).map(([name, url, Icon]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-white">
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 className={title}>Quick links</h2>
          <ul>{navigation.map((n) => <li key={n.id}><a className={link} href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <div>
          <h2 className={title}>Services</h2>
          <ul>{footerServiceLinks.map((s) => <li key={s.id}><a className={link} href={`#service-${s.id}`}>{s.label}</a></li>)}</ul>
        </div>
        <div>
          <h2 className={title}>Contact</h2>
          <ul className="break-words">
            {hasPhone && <li><a className={link} href={telUrl}>Phone: {business.phone}</a></li>}
            {telUrl2 && <li><a className={link} href={telUrl2}>Phone: {business.phone2}</a></li>}
            <li><a className={link} href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            {hasEmail && <li><a className={link} href={mailtoUrl()}>{business.email}</a></li>}
            <li><a className={link} href={directionsUrl} target="_blank" rel="noopener noreferrer">{business.address}</a></li>
          </ul>
          <p className="mt-3 text-sm text-white/70">
            {open[0] && `${open[0].day.slice(0, 3)}–${open[open.length - 1].day.slice(0, 3)}: ${formatTime(open[0].open!)} – ${formatTime(open[0].close!)}`}
            {off.length > 0 && <><br />{off.map((d) => d.day).join(', ')}: Closed</>}
          </p>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none -mb-2 bg-linear-to-b from-white/15 to-transparent bg-clip-text text-center font-display text-[11vw] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap text-transparent select-none">
        {business.shortName}
      </p>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 pb-28 text-sm text-white/65 md:flex-row md:items-center md:justify-between md:pr-28 md:pb-6">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <div className="flex shrink-0 gap-5">
            <button type="button" onClick={() => setPrivacy(true)} className="cursor-pointer py-2 hover:text-white">Privacy</button>
            <a href="#home" className="flex items-center gap-1.5 py-2 hover:text-white">Back to top <ArrowUp size={15} aria-hidden /></a>
          </div>
        </div>
      </div>

      {privacy && (
        <Modal label="Privacy information" onClose={() => setPrivacy(false)}>
          <div className="space-y-4 p-6 text-sm leading-relaxed text-soft sm:p-8">
            <h2 className="pr-12 text-2xl font-extrabold text-ink">Privacy information</h2>
            <p>This website has no user accounts, database or analytics tracking. Your light or dark theme choice is saved in your own browser.</p>
            <p>The appointment form does not send or store anything on this website. It prepares a message that you choose to send through WhatsApp or your email app, which handle it under their own privacy policies.</p>
            <p>We use the details you send only to respond to your request. To ask us to delete them, contact {hasEmail ? business.email : 'us on WhatsApp'}.</p>
            <p>If a Google map is shown, Google may collect data when it loads.</p>
          </div>
        </Modal>
      )}
    </footer>
  );
}
