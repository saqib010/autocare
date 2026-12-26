/**
 * Customer reviews. Use a customer's words or photo only with their permission.
 * `avatar` is a file in public/images/avatars (without .svg).
 */
export interface Testimonial {
  name: string;
  avatar?: string;
  vehicle: string;
  service: string;
  rating: number;
  date: string;
  text: string;
}

/** The reviews section appears once this list has entries. */
export const testimonials: Testimonial[] = [];

export const averageRating = testimonials.length
  ? Math.round((testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length) * 10) / 10
  : 0;
