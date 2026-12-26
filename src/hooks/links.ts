import { business } from '../config';

const isBlank = (value: string) => !value || /[[\]X]|@example\./.test(value);
/** Phone and email appear on the site only once real values are in src/config/business.ts. */
export const hasPhone = !isBlank(business.phone);
export const hasEmail = !isBlank(business.email);

export const whatsappUrl = (message = `Assalam o Alaikum, I would like to ask about your car services.`) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

export const mailtoUrl = (subject = 'Service enquiry', body = '') =>
  `mailto:${business.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

const dial = (n: string) => `tel:${n.replace(/[^\d+X]/g, '')}`;
export const telUrl = dial(business.phone);
export const telUrl2 = business.phone2 ? dial(business.phone2) : '';

export const directionsUrl =
  business.mapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`;

export const formatTime = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

/** Open/closed right now in the workshop's own time zone. */
export function openStatus(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: business.timeZone,
      weekday: 'long',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const today = business.hours.find((h) => h.day === parts.weekday)!;
  const time = `${parts.hour}:${parts.minute}`;
  const open = !!today.open && !!today.close && time >= today.open && time < today.close;
  return { open, today };
}
