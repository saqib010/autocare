import { business } from '../config';

/** BM monogram with a red speed stripe. public/favicon.svg and public/images/logo.svg match it. */
export function LogoMark({ inverted, className = 'size-11' }: { inverted?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="100" height="100" rx="24" className={inverted ? 'fill-white' : 'fill-ink'} />
      <g fill="none" strokeWidth="9" strokeLinejoin="round" className={inverted ? 'stroke-night' : 'stroke-bg'}>
        <path d="M18 27h15q11 0 11 10.5T33 48H18h17q12 0 12 11.5T35 71H18V27" />
        <path d="M55 75V27l13.5 22L82 27v48" />
      </g>
      <path d="M18 86h44l-5 7H18z M68 86h14v7H63z" className="fill-accent" />
    </svg>
  );
}

export function Logo({ inverted }: { inverted?: boolean }) {
  const [first, ...rest] = business.shortName.split(' ');
  return (
    <a href="#home" className="flex min-w-0 items-center gap-2.5" aria-label={`${business.name} — home`}>
      {business.logo ? <img src={business.logo} alt="" width={44} height={44} className="size-11 object-contain" /> : <LogoMark inverted={inverted} />}
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-display text-[1.05rem] font-extrabold tracking-tight uppercase ${inverted ? 'text-white' : ''}`}>
          {first} <span className={inverted ? 'text-[#ff5561]' : 'text-accent-ink'}>{rest.join(' ')}</span>
        </span>
        <span className={`block truncate text-[0.6rem] font-bold tracking-[0.14em] uppercase ${inverted ? 'text-white/65' : 'text-soft'}`}>{business.tagline}</span>
      </span>
    </a>
  );
}
