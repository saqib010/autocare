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

// listed in the order the working week runs, ending on the Friday holiday
const week = (open: string, close: string): DayHours[] =>
  (['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'] as const).map((day) => ({
    day,
    open,
    close,
  }));

export const business = {
  /** true asks search engines not to list the site. Set to false when ready to be found. */
  hideFromSearch: true,

  name: 'Bilal Motors Workshop & Car AC',
  /** Shown large in the logo, with the tagline under it. */
  shortName: 'Bilal Motors',
  owner: 'M. Bilal Mehar',
  tagline: 'Workshop & Car AC',
  /** Path inside /public, e.g. "/images/logo.svg". Empty shows the built-in mark. */
  logo: '',
  description:
    'Car workshop and AC specialist in Faisalabad with around 20 years of experience, working on EFI, hybrid and electric vehicles.',

  city: 'Faisalabad',
  country: 'Pakistan',
  address: 'Goraya Road, opposite PHA Office, Shoaib Bilal Market, Faisalabad, Pakistan',

  /** Shown to visitors. Use +92 format, e.g. "+92 300 1234567". */
  phone: '+92 321 7718007',
  /** Second line. Leave empty if there is none. */
  phone2: '+92 319 7718007',
  /** Digits only with country code, no "+" or spaces, e.g. "923001234567". */
  whatsapp: '923217718007',
  email: 'mianbilal8007@gmail.com',

  /** "Share → Embed a map" src URL from Google Maps. Empty shows a location card. */
  mapEmbedUrl: '',
  /** Normal Google Maps share link used by "Get directions". */
  mapsUrl: '',

  hours: [...week('09:00', '19:00'), { day: 'Friday', open: null, close: null }] as DayHours[],
  timeZone: 'Asia/Karachi',

  /** Leave a URL empty to hide that icon. */
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    tiktok: '',
  },

  /** Public site address, no trailing slash. Used for canonical URL and sitemap. */
  /** On Vercel the live domain is detected automatically; this is the fallback. */
  siteUrl: 'https://your-project.vercel.app',

  /** Headline figures. A figure set to 0 is not shown. */
  stats: {
    yearsExperience: 20,
    jobsCompleted: 0,
    technicians: 0,
    satisfaction: 0,
  },
};

export type Business = typeof business;
