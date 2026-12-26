import { useState, type ImgHTMLAttributes } from 'react';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  /** File name in /public/images without extension. */
  name: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
}

/** Local responsive image with lazy loading and a graceful fallback. */
export function Photo({ name, alt, width, height, priority, sizes = '100vw', ...rest }: Props) {
  const [failed, setFailed] = useState(false);
  const base = `${import.meta.env.BASE_URL}images/`;
  return (
    <img
      {...rest}
      // An error can fire before React attaches the handler on pre-rendered pages.
      ref={(el) => {
        if (el?.complete && !el.naturalWidth && el.loading !== 'lazy') setFailed(true);
      }}
      src={failed ? `${base}fallback.svg` : `${base}${name}.webp`}
      srcSet={failed ? undefined : `${base}${name}-sm.webp ${Math.round(width * 0.6)}w, ${base}${name}.webp ${width}w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
    />
  );
}
