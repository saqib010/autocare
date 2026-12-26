import { useEffect, useState } from 'react';
import { AnimatePresence, useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import { Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { business, navigation } from '../config';
import { requestBooking } from '../hooks/booking';
import { hasPhone, telUrl, whatsappUrl } from '../hooks/links';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import { WhatsAppIcon } from './Icons';
import { Logo } from './Logo';

// Booking has its own button rather than a menu entry; it sits just before Contact on the page.
const ids = navigation.flatMap((n) => (n.id === 'contact' ? ['book', n.id] : [n.id]));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);
  const { theme, toggle } = useTheme();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const wide = window.matchMedia('(min-width: 1280px)');
    const onWide = () => wide.matches && setOpen(false);
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const themeButton = (
    <button type="button" onClick={toggle} className="icon-btn" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
      {theme === 'dark' ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );

  return (
    <header className={`sticky top-0 z-40 border-b bg-bg/95 backdrop-blur-sm transition-shadow ${scrolled || open ? 'border-line shadow-[0_8px_30px_-20px_rgb(11_14_20/0.35)]' : 'border-transparent'}`}>
      <div className="shell flex h-[4.5rem] items-center justify-between gap-3">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5 rounded-full border border-line bg-surface p-1">
            {navigation.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'location' : undefined}
                  className={`block rounded-full px-3 py-2 text-[0.82rem] font-semibold whitespace-nowrap transition-colors ${active === n.id ? 'bg-ink text-bg' : 'text-soft hover:bg-muted hover:text-ink'}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {themeButton}
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="icon-btn hidden sm:inline-flex" aria-label="Chat on WhatsApp">
            <WhatsAppIcon size={18} />
          </a>
          <button type="button" onClick={() => requestBooking()} aria-current={active === 'book' ? 'location' : undefined} className={`btn-primary hidden md:inline-flex ${active === 'book' ? 'ring-2 ring-accent ring-offset-2 ring-offset-bg' : ''}`}>
            Book Now
          </button>
          <button type="button" className="icon-btn xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      <m.div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-bg xl:hidden"
          >
            <ul className="shell pt-3">
              {navigation.map((n) => (
                <li key={n.id} className="border-b border-line">
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === n.id ? 'location' : undefined}
                    className={`flex items-center justify-between py-4 font-display text-xl font-bold ${active === n.id ? 'text-accent-ink' : ''}`}
                  >
                    {n.label}
                    {active === n.id && <span aria-hidden className="size-2 rounded-full bg-accent" />}
                  </a>
                </li>
              ))}
            </ul>
            <div className="shell grid gap-3 py-6 sm:grid-cols-3">
              <button type="button" className="btn-primary" onClick={() => { setOpen(false); requestAnimationFrame(() => requestBooking()); }}>
                Book an Appointment
              </button>
              <a className="btn-outline" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
              {hasPhone && <a className="btn-outline" href={telUrl}>
                <Phone size={16} aria-hidden /> {business.phone}
              </a>}
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
