import type { SVGProps } from 'react';

const Base = ({ size = 20, children, ...p }: SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...p}>
    {children}
  </svg>
);
type P = SVGProps<SVGSVGElement> & { size?: number };

export const WhatsAppIcon = (p: P) => (
  <Base fill="currentColor" {...p}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.15-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.05.89.9-2.98-.2-.3a8.2 8.2 0 1 1 6.83 3.72Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.73 6.73 0 0 1-3.36-2.94c-.26-.43.25-.4.72-1.34.08-.16.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42l-.48-.01c-.16 0-.43.06-.65.31s-.86.84-.86 2.05c0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.19 3.7 1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.18-.06-.1-.23-.16-.48-.28Z" />
  </Base>
);
export const FacebookIcon = (p: P) => (
  <Base fill="currentColor" {...p}>
    <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.6V14h2.7v8h3.2Z" />
  </Base>
);
export const InstagramIcon = (p: P) => (
  <Base fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </Base>
);
export const YouTubeIcon = (p: P) => (
  <Base fill="currentColor" {...p}>
    <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12c0 1.3.1 2.6.4 3.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8ZM10 15V9l5.2 3L10 15Z" />
  </Base>
);
export const TikTokIcon = (p: P) => (
  <Base fill="currentColor" {...p}>
    <path d="M16.5 3c.3 2.3 1.7 3.8 4 4v3a7 7 0 0 1-4-1.3v6.1a5.8 5.8 0 1 1-5-5.8v3.1a2.8 2.8 0 1 0 2 2.7V3h3Z" />
  </Base>
);
