import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-soft">
      <span aria-hidden className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, intro, aside }: { eyebrow: string; title: string; intro?: string; aside?: ReactNode }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-6 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-5 text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl sm:leading-[1.02]">{title}</h2>
        {intro && <p className="mt-4 text-base leading-relaxed text-soft sm:text-lg">{intro}</p>}
      </div>
      {aside}
    </Reveal>
  );
}
