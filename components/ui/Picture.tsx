import { getImageProps } from "next/image";

/**
 * AVIF with WebP fallback through next/image's srcset machinery.
 * `base` is a path under /img without extension, e.g. "/img/hero-poster".
 */
export function Picture({ base, alt, width, height, sizes, priority, className = "", imgClassName = "" }: { base: string; alt: string; width: number; height: number; sizes: string; priority?: boolean; className?: string; imgClassName?: string }) {
  const common = { alt, width, height, sizes, priority, quality: 80 };
  const avif = getImageProps({ ...common, src: `${base}.avif` }).props;
  const { props: webp } = getImageProps({ ...common, src: `${base}.webp` });
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avif.srcSet} sizes={sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element */}
      <img {...webp} className={imgClassName} />
    </picture>
  );
}
