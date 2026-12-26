import { Star } from 'lucide-react';
import type { Testimonial } from '../config';

export const Stars = ({ rating, size = 16 }: { rating: number; size?: number }) => (
  <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5 text-[#f5a524]">
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} size={size} aria-hidden fill={n <= Math.round(rating) ? 'currentColor' : 'none'} />
    ))}
  </span>
);

export function Avatar({ t, className = 'size-12' }: { t: Testimonial; className?: string }) {
  return t.avatar ? (
    <img src={`${import.meta.env.BASE_URL}images/avatars/${t.avatar}.svg`} alt="" width={96} height={96} loading="lazy" className={`shrink-0 rounded-full object-cover ${className}`} />
  ) : (
    <span aria-hidden className={`flex shrink-0 items-center justify-center rounded-full bg-muted font-display text-sm font-extrabold ${className}`}>
      {t.name.split(' ').map((w) => w[0]).join('')}
    </span>
  );
}

const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const reviewDate = (iso: string) => date.format(new Date(iso));

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="card lift flex flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <Stars rating={t.rating} />
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-soft">{t.service}</span>
      </div>
      <blockquote className="mt-4 leading-relaxed">“{t.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <Avatar t={t} />
        <span className="text-sm leading-snug">
          <strong className="block">{t.name}</strong>
          <span className="text-soft">{t.vehicle} · <time dateTime={t.date}>{reviewDate(t.date)}</time></span>
        </span>
      </figcaption>
    </figure>
  );
}
