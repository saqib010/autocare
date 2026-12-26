import { business } from '../config';

/** Original mark: a hex nut (the workshop) around a tachometer needle reaching its point. */
export function LogoMark({ inverted, className = 'size-10' }: { inverted?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="12" className={inverted ? 'fill-white' : 'fill-ink'} />
      <path d="M11.5 25a10 10 0 1 1 17 0" fill="none" strokeWidth="2.6" strokeLinecap="round" className={inverted ? 'stroke-night' : 'stroke-bg'} />
      <path d="M20 22.5 27.5 13" strokeWidth="3" strokeLinecap="round" className="stroke-accent" />
      <circle cx="20" cy="22.5" r="3.2" className="fill-accent" />
    </svg>
  );
}

export function Logo({ inverted }: { inverted?: boolean }) {
  const [first, ...rest] = business.name.split(' ');
  return (
    <a href="#home" className="flex min-w-0 items-center gap-2.5" aria-label={`${business.name} — home`}>
      {business.logo ? <img src={business.logo} alt="" width={40} height={40} className="size-10 object-contain" /> : <LogoMark inverted={inverted} />}
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-display text-[1.02rem] font-extrabold tracking-tight ${inverted ? 'text-white' : ''}`}>
          {first} <span className={inverted ? 'text-[#ff5561]' : 'text-accent-ink'}>{rest.join(' ')}</span>
        </span>
        <span className={`block truncate text-[0.68rem] font-medium tracking-wide ${inverted ? 'text-white/65' : 'text-soft'}`}>{business.tagline}</span>
      </span>
    </a>
  );
}
