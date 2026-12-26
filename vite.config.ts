import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';
import { business } from './src/config/business';
import { services } from './src/config/services';

/** Builds meta tags, AutoRepair structured data, sitemap.xml and robots.txt from the business config. */
function seo(): Plugin {
  const known = (v: string) => (v && !/[[\]X]/.test(v) ? v : undefined);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = (vercel ? `https://${vercel}` : business.siteUrl).replace(/\/$/, '');
  const title = `Car Workshop in ${business.city} | Repair, AC & Diagnostics | ${business.name}`;
  const description = `${business.name}: car repair services in ${business.city}, Pakistan. General maintenance, engine diagnostics, car AC repair, brakes, denting and painting. Book on WhatsApp.`;
  const meta = (key: 'name' | 'property', name: string, content: string): HtmlTagDescriptor => ({ tag: 'meta', attrs: { [key]: name, content }, injectTo: 'head' });

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: business.name,
    description: business.description,
    url: `${url}/`,
    image: `${url}/images/og-image.jpg`,
    telephone: known(business.phone),
    email: known(business.email),
    address: { '@type': 'PostalAddress', streetAddress: business.address, addressLocality: business.city, addressCountry: 'PK' },
    hasMap: business.mapsUrl || undefined,
    openingHoursSpecification: business.hours.filter((h) => h.open).map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.day, opens: h.open, closes: h.close })),
    sameAs: Object.values(business.social).filter((v) => v && !/^https:\/\/[^/]+\/?$/.test(v)),
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name } })),
    // No aggregateRating or review markup: add only for genuine, verifiable reviews.
  };

  return {
    name: 'workshop-seo',
    transformIndexHtml: () => [
      { tag: 'title', children: title, injectTo: 'head' },
      meta('name', 'description', description),
      // Keeps the site out of search results.
      ...(business.hideFromSearch ? [meta('name', 'robots', 'noindex, nofollow')] : []),
      { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' },
      meta('property', 'og:type', 'website'),
      meta('property', 'og:locale', 'en_PK'),
      meta('property', 'og:site_name', business.name),
      meta('property', 'og:title', title),
      meta('property', 'og:description', description),
      meta('property', 'og:url', `${url}/`),
      meta('property', 'og:image', `${url}/images/og-image.jpg`),
      meta('property', 'og:image:width', '1200'),
      meta('property', 'og:image:height', '630'),
      meta('name', 'twitter:card', 'summary_large_image'),
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(schema).replace(/</g, '\\u003c'), injectTo: 'head' },
    ],
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n` });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc></url>\n</urlset>\n` });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
});
