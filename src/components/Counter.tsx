import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const format = (n: number) => `${Math.round(n).toLocaleString('en-PK')}${suffix}`;

  useEffect(() => {
    if (!inView || reduce || !ref.current) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = format(n);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <>
      <span aria-hidden ref={ref} className="tabular-nums">{format(value)}</span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}
