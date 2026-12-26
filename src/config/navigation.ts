import { projects } from './projects';
import { team } from './team';
import { testimonials } from './testimonials';

const all = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'team', label: 'Our Team' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'offers', label: 'Offers' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
] as const;

// sections with nothing to show are left out of the menu
const empty: Record<string, boolean> = { work: !projects.length, team: !team.length, reviews: !testimonials.length };
export const navigation = all.filter((n) => !empty[n.id]);

export const footerServiceLinks = [
  { id: 'engine-repair', label: 'Engine Repair' },
  { id: 'general-maintenance', label: 'General Maintenance' },
  { id: 'ac', label: 'AC Services' },
  { id: 'brakes', label: 'Brake Repair' },
  { id: 'diagnostics', label: 'Diagnostics' },
];
