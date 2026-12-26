/** Lets any button on the page pre-fill the booking form and jump to it. */
export const BOOK_EVENT = 'workshop:book';

export interface Prefill {
  service?: string;
  make?: string;
}

export function requestBooking(prefill?: string | Prefill) {
  const detail = typeof prefill === 'string' ? { service: prefill } : (prefill ?? {});
  window.dispatchEvent(new CustomEvent<Prefill>(BOOK_EVENT, { detail }));
  document.getElementById('book')?.scrollIntoView();
}
