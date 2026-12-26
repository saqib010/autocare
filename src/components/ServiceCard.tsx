import { Activity, ArrowRight, BatteryCharging, ClipboardCheck, Cog, Disc3, Droplets, Gauge, MoveVertical, PaintRoller, Settings, Snowflake, Sparkles, Wrench, Zap, type LucideIcon } from 'lucide-react';
import type { Service } from '../config';
import { requestBooking } from '../hooks/booking';
import { Photo } from './Photo';

const icons: Record<string, LucideIcon> = {
  'general-maintenance': Wrench, diagnostics: Activity, 'hybrid-ev': Zap, 'engine-repair': Cog, brakes: Disc3, suspension: MoveVertical,
  transmission: Settings, oil: Droplets, ac: Snowflake, battery: BatteryCharging, electrical: Zap, alignment: Gauge,
  body: PaintRoller, detailing: Sparkles, inspection: ClipboardCheck,
};

/** A compact row on phones, a tall image card from tablet up. */
export function ServiceCard({ service, number, onMore }: { service: Service; number: number; onMore: () => void }) {
  const Icon = icons[service.id] ?? Wrench;
  return (
    <article className="card lift group flex h-full gap-4 p-3 sm:flex-col sm:gap-0 sm:rounded-3xl sm:p-0">
      <div className="relative size-24 shrink-0 sm:aspect-[5/4] sm:h-auto sm:w-full">
        <div className="size-full overflow-hidden rounded-xl bg-muted sm:rounded-t-3xl sm:rounded-b-none">
          <Photo name={service.image} alt={service.alt} width={800} height={560} sizes="(min-width:1280px) 290px, (min-width:640px) 45vw, 96px" className="size-full object-cover transition duration-700 group-hover:scale-110" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden rounded-t-3xl bg-linear-to-t from-black/60 via-transparent to-transparent sm:block" />
        <span aria-hidden className="absolute top-3 right-4 hidden font-display text-3xl font-extrabold text-white/80 [text-shadow:0_2px_12px_rgb(0_0_0/0.6)] sm:block">
          {String(number).padStart(2, '0')}
        </span>
        {service.popular && <span className="absolute top-3 left-3 hidden rounded-full bg-white px-3 py-1 text-xs font-bold text-night sm:block">Popular</span>}
        <span aria-hidden className="absolute -bottom-6 left-5 hidden size-14 items-center justify-center rounded-2xl bg-accent text-on-accent shadow-lg shadow-accent/40 transition duration-300 group-hover:-rotate-12 group-hover:scale-110 sm:flex">
          <Icon size={24} />
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col sm:p-5 sm:pt-10">
        <h3 className="text-base leading-snug font-bold sm:text-xl">{service.name}</h3>
        <p className="mt-2 hidden flex-1 text-sm leading-relaxed text-soft sm:block">{service.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 sm:mt-5 sm:border-t sm:border-line sm:pt-3">
          <button type="button" className="text-link !text-ink" onClick={onMore} aria-label={`Learn more about ${service.name}`}>
            Learn More
          </button>
          <button type="button" className="text-link" onClick={() => requestBooking(service.id)} aria-label={`Request service: ${service.name}`}>
            Request Service <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}
