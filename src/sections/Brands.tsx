import { brands } from '../config';

/* Text wordmarks on purpose: manufacturer logos need permission to use. */
export function Brands() {
  return (
    <section aria-labelledby="brands-title" className="tone-dark panel !py-0">
      <div className="shell flex flex-col items-center gap-4 py-8 lg:flex-row lg:gap-8">
        <h2 id="brands-title" className="shrink-0 font-sans text-sm font-semibold text-soft">
          Brands we service
        </h2>
        <div className="marquee w-full min-w-0 flex-1">
          {/* the second copy only makes the loop seamless */}
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="marquee-track">
              {brands.map((b) => (
                <li key={b} className="font-display text-xl font-extrabold tracking-wide whitespace-nowrap text-ink/60 uppercase transition-colors hover:text-accent-ink">
                  {b}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
