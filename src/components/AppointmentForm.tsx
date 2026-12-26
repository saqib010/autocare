import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { ArrowLeft, ArrowRight, Check, CircleCheck, Mail } from 'lucide-react';
import { brands, business, services } from '../config';
import { BOOK_EVENT, type Prefill } from '../hooks/booking';
import { formatTime, hasEmail, mailtoUrl, whatsappUrl } from '../hooks/links';
import { WhatsAppIcon } from './Icons';

const empty = { name: '', phone: '', email: '', make: '', model: '', year: '', service: '', date: '', time: '', message: '' };
type Values = typeof empty;
type Key = keyof Values;
type Errors = Partial<Record<Key, string>>;

const todayInWorkshop = () => new Intl.DateTimeFormat('en-CA', { timeZone: business.timeZone }).format(new Date());
const nowInWorkshop = () => new Intl.DateTimeFormat('en-GB', { timeZone: business.timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
const dayOf = (iso: string) => business.hours.find((h) => h.day === new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'UTC' }).format(new Date(iso)));

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  const phone = v.phone.replace(/[\s()-]/g, '');
  if (!phone) e.phone = 'Please enter your phone number.';
  // Pakistani mobile (03xx) or landline, local or +92 form
  else if (!/^(\+92|0092|92|0)(3\d{9}|[1-9]\d{7,9})$/.test(phone) || /^(\+92|0092|92|0)3(?!\d{9}$)/.test(phone))
    e.phone = 'Enter a valid Pakistani number, e.g. 0300 1234567 or +92 300 1234567.';
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address or leave it blank.';
  if (!v.make) e.make = 'Please choose your vehicle make.';
  if (!v.model.trim()) e.model = 'Please enter your vehicle model.';
  const nextYear = new Date().getFullYear() + 1;
  if (v.year && !(/^\d{4}$/.test(v.year) && +v.year >= 1970 && +v.year <= nextYear)) e.year = `Enter a year between 1970 and ${nextYear}.`;
  if (!v.service) e.service = 'Please choose a service.';
  if (!v.date) e.date = 'Please choose a preferred date.';
  else if (v.date < todayInWorkshop()) e.date = 'That date has passed.';
  else if (!dayOf(v.date)?.open) e.date = `We are closed on ${dayOf(v.date)?.day}s. Please choose another day.`;
  if (!v.time) e.time = 'Please choose a preferred time.';
  else if (!e.date && v.date) {
    const { open, close } = dayOf(v.date)!;
    if (v.time < open! || v.time > close!) e.time = `Choose a time between ${formatTime(open!)} and ${formatTime(close!)}.`;
    else if (v.date === todayInWorkshop() && v.time <= nowInWorkshop()) e.time = 'That time has passed today.';
  }
  return e;
}

function compose(v: Values) {
  const service = services.find((s) => s.id === v.service)?.name ?? 'Not sure / other';
  return [
    `Appointment request — ${business.name}`,
    '',
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email && `Email: ${v.email.trim()}`,
    `Vehicle: ${v.make} ${v.model.trim()}${v.year ? ` (${v.year})` : ''}`,
    `Service: ${service}`,
    `Preferred date: ${v.date}`,
    `Preferred time: ${formatTime(v.time)}`,
    v.message.trim() && `Message: ${v.message.trim()}`,
    '',
    'Please confirm availability.',
  ]
    .filter((l) => l !== '' ? Boolean(l) : true)
    .join('\n');
}

const steps: { title: string; fields: Key[] }[] = [
  { title: 'Service', fields: ['service'] },
  { title: 'Your car', fields: ['make', 'model', 'year'] },
  { title: 'Time & contact', fields: ['date', 'time', 'name', 'phone', 'email'] },
];

/** The next few days the workshop is open. */
function upcomingDays(count = 6) {
  const days: string[] = [];
  const d = new Date(`${todayInWorkshop()}T00:00:00Z`);
  for (let i = 0; days.length < count && i < 21; i++, d.setUTCDate(d.getUTCDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    const hours = dayOf(iso);
    if (hours?.open && !(i === 0 && nowInWorkshop() >= lastSlot(hours.close!))) days.push(iso);
  }
  return days;
}

const lastSlot = (close: string) => `${String(Number(close.slice(0, 2)) - 1).padStart(2, '0')}:00`;

/** Hourly slots from opening until an hour before closing. */
function slots(date: string) {
  const hours = (date && dayOf(date)) || business.hours.find((h) => h.open)!;
  if (!hours.open) return [];
  const list: string[] = [];
  for (let h = Number(hours.open.slice(0, 2)); h < Number(hours.close!.slice(0, 2)); h++) list.push(`${String(h).padStart(2, '0')}:00`);
  return list;
}

const dayLabel = (iso: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(new Date(iso));

export function AppointmentForm() {
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState(0);
  const [days, setDays] = useState<string[]>([]);
  const [sent, setSent] = useState<{ url: string; via: 'WhatsApp' | 'email'; blocked: boolean } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  // Set when the visitor (not the first render) changes step, so focus only moves then.
  const focusNext = useRef<string | null>(null);

  useEffect(() => setDays(upcomingDays()), []);

  useEffect(() => {
    if (!focusNext.current) return;
    const el = form.current?.querySelector<HTMLElement>(focusNext.current);
    el?.focus({ preventScroll: true });
    focusNext.current = null;
  });

  const set = (k: Key, value: string) => {
    setV((s) => ({ ...s, [k]: value, ...(k === 'date' ? { time: '' } : {}) }));
    setErrors((e) => ({ ...e, [k]: undefined }));
    setSent(null);
  };

  useEffect(() => {
    const onBook = (e: Event) => {
      const { service, make } = (e as CustomEvent<Prefill>).detail;
      setV((s) => ({ ...s, service: service || s.service, make: make || s.make }));
      setErrors({});
      setSent(null);
      if (service) setStep(1);
      else setStep(0);
      focusNext.current = '[data-step-title]';
    };
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  const go = (n: number) => {
    setStep(n);
    focusNext.current = '[data-step-title]';
  };

  /** Validates the given fields; on failure shows the first problem's step. */
  const check = (fields: Key[]) => {
    const all = validate(v);
    const found = Object.fromEntries(fields.filter((k) => all[k]).map((k) => [k, all[k]])) as Errors;
    setErrors(found);
    const first = fields.find((k) => found[k]);
    if (!first) return true;
    setStep(steps.findIndex((s) => s.fields.includes(first)));
    focusNext.current = `[name="${first}"]:not(:disabled)`;
    return false;
  };
  const everything = steps.flatMap((s) => s.fields);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (step < steps.length - 1) {
      if (check(steps[step].fields)) go(step + 1);
      return;
    }
    if (!check(everything)) return setSent(null);
    const url = whatsappUrl(compose(v));
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    setSent({ url, via: 'WhatsApp', blocked: !win });
  };

  const email = () => {
    if (!check(everything)) return setSent(null);
    const url = mailtoUrl(`Appointment request: ${v.make} ${v.model}`, compose(v));
    window.location.href = url;
    setSent({ url, via: 'email', blocked: false });
  };

  const a11y = (k: Key) => ({
    id: `f-${k}`,
    name: k,
    value: v[k],
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `e-${k}` : undefined,
    onChange: (e: { target: { value: string } }) => set(k, e.target.value),
    className: 'field',
  });
  const error = (k: Key) => errors[k] && <p id={`e-${k}`} role="alert" className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">{errors[k]}</p>;
  const label = (k: Key, text: string, optional?: boolean) => (
    <label htmlFor={`f-${k}`} className="text-sm font-semibold">
      {text} {optional && <span className="font-normal text-soft">(optional)</span>}
    </label>
  );
  const input = (k: Key, text: string, props: InputHTMLAttributes<HTMLInputElement>, optional?: boolean) => (
    <div>
      {label(k, text, optional)}
      <input {...props} {...a11y(k)} required={!optional} />
      {error(k)}
    </div>
  );
  const chip = (k: Key, value: string, content: React.ReactNode, disabled?: boolean) => (
    <label key={value} className="relative block">
      <input type="radio" name={k} value={value} checked={v[k] === value} disabled={disabled} onChange={() => set(k, value)} className="peer sr-only" aria-describedby={errors[k] ? `e-${k}` : undefined} />
      <span className="chip h-full">{content}</span>
    </label>
  );
  const serviceName = services.find((s) => s.id === v.service)?.name ?? (v.service === 'other' ? 'Not sure yet' : '');
  const pickedDay = v.date && days.includes(v.date);

  return (
    <form ref={form} noValidate onSubmit={submit} className="tone-reset card float rounded-3xl p-5 text-ink sm:p-8">
      <ol className="grid grid-cols-3 gap-2" aria-label="Booking steps">
        {steps.map((s, i) => (
          <li key={s.title}>
            <button type="button" disabled={i > step} onClick={() => go(i)} aria-current={i === step ? 'step' : undefined} className="block w-full cursor-pointer text-left disabled:cursor-default">
              <span className={`block h-1.5 rounded-full transition-colors ${i <= step ? 'bg-accent' : 'bg-muted'}`} />
              <span className={`mt-2 flex items-center gap-1 text-xs font-semibold sm:text-sm ${i === step ? '' : 'text-soft'}`}>
                {i < step && <Check size={14} aria-hidden />} {i + 1}. {s.title}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <h3 data-step-title tabIndex={-1} className="mt-7 text-xl font-bold outline-none sm:text-2xl">
        {['What do you need?', 'Tell us about your car', 'When suits you?'][step]}
      </h3>

      {step === 0 && (
        <fieldset className="mt-4">
          <legend className="sr-only">Required service</legend>
          <div className="grid grid-cols-2 gap-2 max-sm:[&_.chip]:rounded-2xl max-sm:[&_.chip]:px-2 max-sm:[&_.chip]:text-[0.8rem]">
            {services.map((s) => chip('service', s.id, s.name))}
            {chip('service', 'other', 'Not sure / other')}
          </div>
          {error('service')}
        </fieldset>
      )}

      {step === 1 && (
        <div className="mt-4 space-y-5">
          {serviceName && <p className="text-sm text-soft">Service: <strong className="text-ink">{serviceName}</strong></p>}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Vehicle make</legend>
            <div className="flex flex-wrap gap-2">{[...brands, 'Other'].map((b) => chip('make', b, b))}</div>
            {error('make')}
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            {input('model', 'Vehicle model', { placeholder: 'e.g. Corolla GLi' })}
            {input('year', 'Vehicle year', { inputMode: 'numeric', maxLength: 4, placeholder: 'e.g. 2019' }, true)}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-4 space-y-5">
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Preferred day</legend>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {days.map((d) =>
                chip('date', d, (
                  <span className="leading-tight">
                    <span className="block text-xs font-medium opacity-75">{dayLabel(d, { weekday: 'short' })}</span>
                    {dayLabel(d, { day: 'numeric', month: 'short' })}
                  </span>
                )),
              )}
            </div>
            <label className="mt-3 flex flex-wrap items-center gap-3 text-sm text-soft">
              Another date
              <input type="date" name="date" min={days[0]} value={pickedDay ? '' : v.date} onChange={(e) => set('date', e.target.value)} className="field !mt-0 !w-auto" />
            </label>
            {error('date')}
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Preferred time</legend>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {slots(v.date).map((t) => chip('time', t, formatTime(t), v.date === todayInWorkshop() && t <= nowInWorkshop()))}
            </div>
            {error('time')}
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            {input('name', 'Your name', { autoComplete: 'name' })}
            {input('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', placeholder: '03XX XXXXXXX' })}
          </div>
          {input('email', 'Email address', { type: 'email', autoComplete: 'email' }, true)}
          <div>
            {label('message', 'Additional message', true)}
            <textarea {...a11y('message')} rows={3} maxLength={600} placeholder="Describe the problem, noise or warning light" />
          </div>
          <p className="rounded-xl bg-muted px-4 py-3 text-sm">
            <strong>{serviceName || 'Service'}</strong> · {v.make} {v.model}
            {v.date && ` · ${dayLabel(v.date, { weekday: 'short', day: 'numeric', month: 'short' })}`}
            {v.time && `, ${formatTime(v.time)}`}
          </p>
        </div>
      )}

      <div className="mt-7 flex flex-wrap gap-3">
        {step > 0 && (
          <button type="button" onClick={() => go(step - 1)} className="btn-outline min-h-13">
            <ArrowLeft size={17} aria-hidden /> Back
          </button>
        )}
        {step < 2 ? (
          <button key="next" type="submit" className="btn-dark min-h-13 flex-1 text-base">
            Continue <ArrowRight size={17} aria-hidden />
          </button>
        ) : (
          <>
            <button key="send" type="submit" className="btn-primary min-h-13 flex-1 text-base">
              <WhatsAppIcon size={19} /> Send on WhatsApp
            </button>
            {hasEmail && (
              <button type="button" onClick={email} className="btn-outline min-h-13 max-sm:w-full">
              <Mail size={17} aria-hidden /> Send by email
            </button>
              )}
          </>
        )}
      </div>
      <p className="mt-4 text-sm text-soft">This is a request, not a confirmed booking. We will reply to confirm the date and time.</p>

      <div aria-live="polite">
        {sent && (
          <div className="mt-4 flex gap-3 rounded-xl border border-line bg-muted p-4 text-sm">
            <CircleCheck aria-hidden className="shrink-0 text-accent-ink" />
            <div>
              <p className="font-bold">
                {sent.blocked ? 'Your browser blocked the new tab.' : `Your message is prepared in ${sent.via}.`}
              </p>
              <p className="mt-1">
                Press send there to deliver it. Your appointment is confirmed only when we reply.{' '}
                <a href={sent.url} target={sent.via === 'WhatsApp' ? '_blank' : undefined} rel="noopener noreferrer" className="font-bold text-accent-ink underline">
                  Open {sent.via} again
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
