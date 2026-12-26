# Autocare

A modern, responsive automotive workshop website with service showcases, a project gallery, customer reviews and light/dark themes.

Static React + TypeScript + Vite + Tailwind CSS site. No backend.

```bash
npm install
npm run dev       # local preview
npm run build     # production files in dist/
```

## Make it yours

| What | Where |
| --- | --- |
| Name, owner, phone, WhatsApp, email, address, map, hours, socials, domain, figures | `src/config/business.ts` |
| Services | `src/config/services.ts` |
| Projects (incl. real before/after photos) | `src/config/projects.ts` |
| Team | `src/config/team.ts` |
| Reviews | `src/config/testimonials.ts` |
| Hero slider photos and captions | `src/config/slides.ts` |
| Offers | `src/config/promotions.ts` |
| FAQs, selling points, process, brands | `src/config/content.ts` |
| Photos | `public/images/` (keep the same names, or change the name in config). Each needs `name.webp` and a half-size `name-sm.webp`. |

The hero preload in `index.html` points to `images/hero.webp`.

## Updating content

1. Enter the business phone, WhatsApp number and email in `src/config/business.ts`.
2. Keep figures, reviews, projects, team, offers and photos up to date in `src/config/`.
3. Set `hideFromSearch: false` when the site should appear in search results.
4. `npm run build`, then upload `dist/` to any static host at the domain root.

Photo sources are listed in `public/images/CREDITS.txt` (Unsplash licence).

## Deploy to Vercel

From this folder, run `npx vercel` for a preview link and `npx vercel --prod` to publish. Or push to Git and import the repository in Vercel (set Root Directory to this folder if needed). `vercel.json` is already set up, and the live domain is picked up automatically for the canonical URL and sitemap.

The build also pre-renders the page to HTML (`scripts/prerender.mjs`).
