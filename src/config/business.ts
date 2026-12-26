/**
 * ─────────────────────────────────────────────────────────────
 *  BUSINESS DETAILS — edit this file first.
 *  Everything here flows into the page, the WhatsApp/email links,
 *  the SEO tags, structured data, sitemap.xml and robots.txt.
 *  Phone and email show on the site once real values are entered.
 * ─────────────────────────────────────────────────────────────
 */
export interface DayHours {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  /** 24h "HH:MM". Use null for both on the weekly closing day. */
  open: string | null;
  close: string | null;
}

const week = (open: string, close: string): DayHours[] =>
  (['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const).map((day) => ({
    day,
    open,
    close,
  }));

export const business = {
  /** true asks search engines not to list the site. Set to false when ready to be found. */
  hideFromSearch: true,

  name: 'Torque Point Motors',
  owner: 'Muhammad Asif',
  tagline: 'Driven by trust. Tuned to last.',
  /** Path inside /public, e.g. "/images/logo.svg". Empty shows the built-in mark. */
  logo: '',
  description:
    'A Faisalabad car workshop with around 20 years of experience, offering diagnostics, servicing, repairs, body work and detailing for everyday cars.',

  city: 'Faisalabad',
  country: 'Pakistan',
  address: 'Susan Road, Madina Town, Faisalabad, Pakistan',

  /** Shown to visitors. Use +92 format, e.g. "+92 300 1234567". */
  phone: '+92 3XX XXXXXXX',
  /** Digits only with country code, no "+" or spaces, e.g. "923001234567". */
  whatsapp: '923XXXXXXXXX',
  email: 'info@example.com',

  /** "Share → Embed a map" src URL from Google Maps. Empty shows a location card. */
  mapEmbedUrl: '',
  /** Normal Google Maps share link used by "Get directions". */
  mapsUrl: '',

  hours: [...week('09:00', '19:00'), { day: 'Sunday', open: null, close: null }] as DayHours[],
  timeZone: 'Asia/Karachi',

  /** Leave a URL empty to hide that icon. */
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: '',
    tiktok: '',
  },

  /** Public site address, no trailing slash. Used for canonical URL and sitemap. */
  /** On Vercel the live domain is detected automatically; this is the fallback. */
  siteUrl: 'https://your-project.vercel.app',

  /** Headline figures shown across the site. */
  stats: {
    yearsExperience: 20,
    jobsCompleted: 12000,
    technicians: 9,
    satisfaction: 96,
  },
};

export type Business = typeof business;
