import type { ImgHTMLAttributes } from 'react';
import images from '../data/hero-images.json';

type HeroVariant = { srcSet: string; ratio: number; mobileSrcSet?: string };
const variants: Record<string, HeroVariant> = images;

export function HeroImage({
  src = '',
  home = false,
  sizes: requestedSizes,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { home?: boolean }) {
  const variant = variants[src];
  const sizes = requestedSizes || (home && variant ? `(max-width: 1338px) 1338px, 100vw` : '100vw');
  return (
    <picture style={{ display: 'contents' }}>
      {home && variant?.mobileSrcSet && (
        <source media="(max-width: 639px)" srcSet={variant.mobileSrcSet} sizes="640px" />
      )}
      <img {...props} src={src} srcSet={variant?.srcSet} sizes={variant ? sizes : undefined} />
    </picture>
  );
}
